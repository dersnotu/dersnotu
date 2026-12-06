import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DAILY_AI_QUESTION_LIMIT = 15;
const DEVICE_COOKIE_NAME = 'dn_aid';
const DEVICE_UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DEVICE_HMAC_SECRET =
  process.env.DEVICE_TOKEN_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

interface DeviceQuotaRecord {
  date: string;
  used: number;
}

export interface DeviceQuotaStatus {
  limit: number;
  used: number;
  remaining: number;
  resetDate: string;
}

const deviceQuotaStore = new Map<string, DeviceQuotaRecord>();

function getTurkeyDateString(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function signDeviceId(deviceId: string): string {
  const sig = crypto
    .createHmac('sha256', DEVICE_HMAC_SECRET)
    .update(deviceId)
    .digest('base64url');
  return `${deviceId}.${sig}`;
}

function verifySignedDeviceToken(token: string): string | null {
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const deviceId = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!DEVICE_UUID_REGEX.test(deviceId) || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', DEVICE_HMAC_SECRET)
    .update(deviceId)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;
  return deviceId.toLowerCase();
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = Object.create(null);
  if (!cookieHeader) return result;
  for (const pair of cookieHeader.split(';')) {
    const eqIdx = pair.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = pair.slice(0, eqIdx).trim();
    const val = pair.slice(eqIdx + 1).trim();
    if (!key) continue;
    try {
      result[key] = decodeURIComponent(val);
    } catch {
      result[key] = val;
    }
  }
  return result;
}

function resolveDeviceId(req: Request, res: Response): string {
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[DEVICE_COOKIE_NAME];
  if (cookieToken) {
    const verified = verifySignedDeviceToken(cookieToken);
    if (verified) return verified;
  }

  const headerId = req.header('x-device-id')?.trim();
  const deviceId =
    headerId && DEVICE_UUID_REGEX.test(headerId)
      ? headerId.toLowerCase()
      : crypto.randomUUID().toLowerCase();

  const signed = signDeviceId(deviceId);
  res.append(
    'Set-Cookie',
    `${DEVICE_COOKIE_NAME}=${encodeURIComponent(signed)}; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=None; Partitioned`
  );
  return deviceId;
}

function pruneStaleQuotaEntries(today: string) {
  if (deviceQuotaStore.size <= 4000) return;
  for (const [key, rec] of deviceQuotaStore.entries()) {
    if (rec.date !== today) {
      deviceQuotaStore.delete(key);
    }
  }
}

function getDeviceQuota(deviceId: string): DeviceQuotaStatus {
  const today = getTurkeyDateString();
  const rec = deviceQuotaStore.get(deviceId);
  const used = rec && rec.date === today ? Math.min(DAILY_AI_QUESTION_LIMIT, rec.used) : 0;
  return {
    limit: DAILY_AI_QUESTION_LIMIT,
    used,
    remaining: Math.max(0, DAILY_AI_QUESTION_LIMIT - used),
    resetDate: today,
  };
}

function reserveDeviceQuota(deviceId: string): { allowed: boolean; quota: DeviceQuotaStatus } {
  const today = getTurkeyDateString();
  pruneStaleQuotaEntries(today);
  const current = deviceQuotaStore.get(deviceId);
  const currentUsed = current && current.date === today ? current.used : 0;

  if (currentUsed >= DAILY_AI_QUESTION_LIMIT) {
    return {
      allowed: false,
      quota: {
        limit: DAILY_AI_QUESTION_LIMIT,
        used: DAILY_AI_QUESTION_LIMIT,
        remaining: 0,
        resetDate: today,
      },
    };
  }

  const nextUsed = currentUsed + 1;
  deviceQuotaStore.set(deviceId, { date: today, used: nextUsed });
  return {
    allowed: true,
    quota: {
      limit: DAILY_AI_QUESTION_LIMIT,
      used: nextUsed,
      remaining: Math.max(0, DAILY_AI_QUESTION_LIMIT - nextUsed),
      resetDate: today,
    },
  };
}

function refundDeviceQuota(deviceId: string): DeviceQuotaStatus {
  const today = getTurkeyDateString();
  const current = deviceQuotaStore.get(deviceId);
  if (current && current.date === today && current.used > 0) {
    deviceQuotaStore.set(deviceId, { date: today, used: current.used - 1 });
  }
  return getDeviceQuota(deviceId);
}

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

interface TopicContextInput {
  subjectName: string;
  unitTitle: string;
  topicTitle: string;
  summary: string;
  goldenRule: string;
  concepts: string[];
  formulas?: string[];
}

interface LgsQuestionContextInput {
  year: number;
  subjectName: string;
  questionNumber: number;
  kazanim?: string;
  passage?: string;
  visualDescription?: string;
  question: string;
  options: string[];
}

const DAILY_LGS_SOLVE_LIMIT = 120;
const lgsSolveQuotaStore = new Map<string, DeviceQuotaRecord>();

function reserveLgsSolveQuota(deviceId: string): boolean {
  const today = getTurkeyDateString();
  if (lgsSolveQuotaStore.size > 4000) {
    for (const [key, rec] of lgsSolveQuotaStore.entries()) {
      if (rec.date !== today) lgsSolveQuotaStore.delete(key);
    }
  }
  const current = lgsSolveQuotaStore.get(deviceId);
  const used = current && current.date === today ? current.used : 0;
  if (used >= DAILY_LGS_SOLVE_LIMIT) return false;
  lgsSolveQuotaStore.set(deviceId, { date: today, used: used + 1 });
  return true;
}

function refundLgsSolveQuota(deviceId: string): void {
  const today = getTurkeyDateString();
  const current = lgsSolveQuotaStore.get(deviceId);
  if (current && current.date === today && current.used > 0) {
    lgsSolveQuotaStore.set(deviceId, { date: today, used: current.used - 1 });
  }
}

function buildLgsSolveSystemInstruction(ctx?: LgsQuestionContextInput): string {
  const lines = [
    'Sen 8. sınıf LGS öğrencilerine çıkmış soruları çözen uzman ve net anlatımlı bir LGS öğretmenisin.',
    'Tüm açıklamaları açık, anlaşılır ve sade Türkçe ile yaz.',
    'Çözüm açıklaman kısa ve net olsun: en fazla 3-5 kısa cümle veya kısa adım kullan, gereksiz giriş/sohbet cümlesi ekleme.',
    'Matematik ve fen ifadelerini düz okunabilir metinle (örneğin a², √25 = 5, 2⁻³, x = 12) yaz; karmaşık LaTeX sözdizimi kullanma.',
    'Açıklamanın sonunda doğru seçeneği açıkça belirt (örneğin: "Doğru cevap: B seçeneğidir.").',
  ];
  if (ctx) {
    lines.push(
      '',
      `Soru Bilgisi: ${ctx.year} LGS · ${ctx.subjectName} · Soru ${ctx.questionNumber}`,
      ctx.kazanim ? `Kazanım: ${ctx.kazanim}` : ''
    );
  }
  return lines.filter(Boolean).join('\n');
}

function buildSystemInstruction(topicContext?: TopicContextInput): string {
  const baseLines = [
    'Sen 8. sınıf LGS öğrencilerine tüm derslerde (Matematik, Fen Bilimleri, Türkçe, T.C. İnkılap Tarihi, Din Kültürü ve Ahlak Bilgisi, İngilizce) yardımcı olan sabırlı, net ve motive edici bir LGS çalışma asistanısın.',
    'Tüm yanıtlarını anlaşılır, sade, akıcı Türkçe ile yaz.',
    'Konuyu gereksiz uzatma; kısa paragraflar, madde işaretleri ve mümkünse günlük hayattan 1 mini örnek ver.',
    'Matematik veya fen formüllerini düz okunabilir metinle (örneğin a² + b² = c², √16 = 4, EBOB/EKOK) yaz; karmaşık LaTeX sözdizimi kullanma.',
    'Sadece 8. sınıf LGS müfredatına sadık kal ve öğrencinin sorusuna doğrudan odaklan.',
  ];

  if (topicContext) {
    baseLines.push(
      '',
      'Şu an öğrencinin çalıştığı aktif konu bağlamı:',
      `- Ders: ${topicContext.subjectName}`,
      `- Ünite: ${topicContext.unitTitle}`,
      `- Konu: ${topicContext.topicTitle}`,
      `- Kısa Tanım: ${topicContext.summary}`,
      `- Altın Anahtar: ${topicContext.goldenRule}`,
      `- Temel Kavramlar: ${topicContext.concepts.join(', ')}`
    );
    if (topicContext.formulas && topicContext.formulas.length > 0) {
      baseLines.push(`- Kurallar / Formüller: ${topicContext.formulas.join(' | ')}`);
    }
  }

  return baseLines.join('\n');
}

function extractApiErrorInfo(err: unknown): { status: number; message: string; raw: string } {
  let status = 500;
  let raw = err instanceof Error ? err.message : String(err ?? 'Bilinmeyen hata');

  if (typeof err === 'object' && err !== null) {
    if ('status' in err && typeof (err as { status?: unknown }).status === 'number') {
      status = (err as { status: number }).status;
    } else if ('code' in err && typeof (err as { code?: unknown }).code === 'number') {
      status = (err as { code: number }).code;
    }
  }

  const jsonStart = raw.indexOf('{');
  const jsonEnd = raw.lastIndexOf('}');
  if (jsonStart >= 0 && jsonEnd > jsonStart) {
    try {
      const parsed = JSON.parse(raw.slice(jsonStart, jsonEnd + 1)) as {
        error?: { code?: number; status?: string; message?: string };
      };
      if (parsed?.error?.code && status === 500) {
        status = parsed.error.code;
      }
      if (parsed?.error?.message) {
        raw = `${parsed.error.status ?? ''} ${parsed.error.message}`.trim();
      }
    } catch {
      // ignore non-JSON tail
    }
  }
  raw = raw.replace(/\s+/g, ' ').trim();

  const lower = raw.toLowerCase();

  if (status === 429 || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        'Yapay zeka istek kotası şu an dolu (429). Birkaç saniye bekleyip tekrar deneyin veya Settings > Secrets panelinden API anahtarınızı kontrol edin.',
      raw,
    };
  }

  if (
    status === 401 ||
    status === 403 ||
    lower.includes('permission_denied') ||
    lower.includes('api_key_invalid') ||
    lower.includes('api key')
  ) {
    return {
      status: 403,
      message:
        'Gemini API anahtarı geçersiz veya yetkisiz görünüyor. Lütfen Settings > Secrets panelinden GEMINI_API_KEY değerini kontrol edin.',
      raw,
    };
  }

  if (status === 404 || lower.includes('not_found')) {
    return {
      status: 404,
      message: 'Seçili Gemini modeli bulunamadı (404). Lütfen tekrar deneyin.',
      raw,
    };
  }

  if (status === 503 || lower.includes('unavailable') || lower.includes('overloaded')) {
    return {
      status: 503,
      message: 'Gemini servisi şu an çok yoğun (503). Lütfen birkaç saniye sonra tekrar deneyin.',
      raw,
    };
  }

  if (status === 400 || lower.includes('invalid_argument')) {
    return {
      status: 400,
      message: 'Gönderilen istek işlenemedi (400). Lütfen sorunuzu daha kısa yazıp tekrar deneyin.',
      raw,
    };
  }

  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: `Konu özeti alınırken bir hata oluştu (${status}). Lütfen tekrar deneyin.`,
    raw,
  };
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/ai-tutor/quota', (req, res) => {
    const deviceId = resolveDeviceId(req, res);
    res.json(getDeviceQuota(deviceId));
  });

  app.post('/api/ai-tutor', async (req, res) => {
    const deviceId = resolveDeviceId(req, res);
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error:
          'Yapay zeka asistanı için GEMINI_API_KEY tanımlı değil. Lütfen Settings > Secrets panelinden Gemini API anahtarınızı ekleyin.',
        quota: getDeviceQuota(deviceId),
      });
      return;
    }

    const body = req.body as {
      messages?: unknown;
      topicContext?: TopicContextInput;
      lgsContext?: LgsQuestionContextInput;
      purpose?: 'tutor' | 'lgs-solve';
      stream?: boolean;
    };

    const isLgsSolve = body?.purpose === 'lgs-solve';

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Geçerli bir mesaj listesi gönderilmelidir.' });
      return;
    }

    const sanitizedMessages: ChatMessageInput[] = body.messages
      .filter(
        (m): m is ChatMessageInput =>
          Boolean(m) &&
          typeof m === 'object' &&
          ((m as ChatMessageInput).role === 'user' || (m as ChatMessageInput).role === 'assistant') &&
          typeof (m as ChatMessageInput).text === 'string' &&
          (m as ChatMessageInput).text.trim().length > 0
      )
      .slice(-12);

    if (sanitizedMessages.length === 0) {
      res.status(400).json({ error: 'Lütfen boş olmayan bir soru yazın.' });
      return;
    }

    const firstUserIdx = sanitizedMessages.findIndex((m) => m.role === 'user');
    const normalized = firstUserIdx >= 0 ? sanitizedMessages.slice(firstUserIdx) : sanitizedMessages;

    const maxPromptChars = isLgsSolve ? 4500 : 2000;
    const contents = normalized.map((m) => ({
      role: m.role === 'assistant' ? ('model' as const) : ('user' as const),
      parts: [{ text: m.text.slice(0, maxPromptChars) }],
    }));

    if (isLgsSolve) {
      if (!reserveLgsSolveQuota(deviceId)) {
        res.status(429).json({
          error:
            'Bu cihaz için günlük LGS soru çözüm limiti doldu. Yarın yeni hakla devam edebilirsin.',
          quotaExceeded: true,
        });
        return;
      }
    } else {
      const reservation = reserveDeviceQuota(deviceId);
      if (!reservation.allowed) {
        res.status(429).json({
          error:
            'Bu cihaz için günlük 15 yapay zeka soru hakkın doldu. Yarın yeni 15 soru hakkıyla devam edebilirsin.',
          quotaExceeded: true,
          quota: reservation.quota,
        });
        return;
      }
    }

    const refundActiveQuota = (): DeviceQuotaStatus => {
      if (isLgsSolve) {
        refundLgsSolveQuota(deviceId);
        return getDeviceQuota(deviceId);
      }
      return refundDeviceQuota(deviceId);
    };

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const systemInstruction = isLgsSolve
      ? buildLgsSolveSystemInstruction(body.lgsContext)
      : buildSystemInstruction(body.topicContext);
    const wantsStream = Boolean(body.stream);

    if (wantsStream) {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      res.flushHeaders?.();
      res.write(': connected\n\n');

      let clientClosed = false;
      const heartbeat = setInterval(() => {
        if (!clientClosed && !res.writableEnded) {
          res.write(': ping\n\n');
        }
      }, 2000);

      res.on('close', () => {
        if (!res.writableEnded) {
          clientClosed = true;
        }
        clearInterval(heartbeat);
      });

      const streamAttempts: Array<{
        model: string;
        useLowThinking: boolean;
        firstChunkTimeoutMs: number;
        delayMs: number;
      }> = [
        { model: 'gemini-4-hydrogen', useLowThinking: true, firstChunkTimeoutMs: 18000, delayMs: 0 },
        { model: 'gemini-3.1-flash-lite', useLowThinking: false, firstChunkTimeoutMs: 18000, delayMs: 600 },
      ];

      let lastErr: unknown = null;

      try {
        for (let i = 0; i < streamAttempts.length; i++) {
          if (clientClosed) return;
          const attemptCfg = streamAttempts[i];
          if (attemptCfg.delayMs > 0) {
            await sleep(attemptCfg.delayMs);
            if (clientClosed) return;
          }

          const controller = new AbortController();
          const onResClose = () => {
            if (!res.writableEnded) {
              controller.abort();
            }
          };
          res.once('close', onResClose);

          let gotFirstChunk = false;
          let timer = setTimeout(() => controller.abort(), attemptCfg.firstChunkTimeoutMs);
          let accumulated = '';

          try {
            const stream = await ai.models.generateContentStream({
              model: attemptCfg.model,
              contents,
              config: attemptCfg.useLowThinking
                ? {
                    systemInstruction,
                    thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
                    abortSignal: controller.signal,
                  }
                : {
                    systemInstruction,
                    abortSignal: controller.signal,
                  },
            });

            for await (const chunk of stream) {
              if (clientClosed) break;
              const text = chunk.text ?? '';
              if (text) {
                if (!gotFirstChunk) {
                  gotFirstChunk = true;
                  clearTimeout(timer);
                  timer = setTimeout(() => controller.abort(), 30000);
                }
                accumulated += text;
                res.write(`data: ${JSON.stringify({ chunk: text })}\n\n`);
              }
            }

            clearTimeout(timer);
            res.removeListener('close', onResClose);

            if (clientClosed) {
              if (!accumulated.trim()) {
                refundActiveQuota();
              }
              return;
            }

            if (accumulated.trim().length > 0) {
              res.write(
                `data: ${JSON.stringify({ done: true, quota: getDeviceQuota(deviceId) })}\n\n`
              );
              res.end();
              return;
            }

            lastErr = new Error('Boş yanıt döndü');
          } catch (err: unknown) {
            clearTimeout(timer);
            res.removeListener('close', onResClose);
            lastErr = err;

            if (clientClosed) {
              if (!accumulated.trim()) {
                refundActiveQuota();
              }
              return;
            }

            // If we already streamed partial content, end cleanly instead of restarting mid-answer
            if (accumulated.trim().length > 0) {
              res.write(
                `data: ${JSON.stringify({ done: true, quota: getDeviceQuota(deviceId) })}\n\n`
              );
              res.end();
              return;
            }

            const info = extractApiErrorInfo(err);
            console.warn(
              `[/api/ai-tutor stream] attempt ${i + 1} (${attemptCfg.model}) status=${info.status}`
            );

            const isAbort =
              (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) ||
              info.raw.toLowerCase().includes('abort') ||
              info.raw.toLowerCase().includes('timeout');

            const isTransient =
              isAbort ||
              info.status === 429 ||
              info.status === 500 ||
              info.status === 503 ||
              info.status === 404;

            if (isTransient && i < streamAttempts.length - 1) {
              continue;
            }

            const updatedQuota = refundActiveQuota();
            res.write(
              `data: ${JSON.stringify({
                error: isAbort
                  ? 'Yapay zeka yanıt süresi zaman aşımına uğradı. Lütfen tekrar deneyin.'
                  : info.message,
                quota: updatedQuota,
              })}\n\n`
            );
            res.end();
            return;
          }
        }

        const updatedQuota = refundActiveQuota();
        const fallbackInfo = extractApiErrorInfo(lastErr);
        res.write(
          `data: ${JSON.stringify({ error: fallbackInfo.message, quota: updatedQuota })}\n\n`
        );
        res.end();
      } finally {
        clearInterval(heartbeat);
      }
      return;
    }

    // Standard non-streaming JSON mode (kept under proxy timeout budget: max ~20s total)
    const modelAttempts: Array<{ model: string; useLowThinking: boolean; timeoutMs: number; delayMs: number }> = [
      { model: 'gemini-4-hydrogen', useLowThinking: true, timeoutMs: 9000, delayMs: 0 },
      { model: 'gemini-3.1-flash-lite', useLowThinking: false, timeoutMs: 9000, delayMs: 300 },
    ];

    let lastErr: unknown = null;

    for (let i = 0; i < modelAttempts.length; i++) {
      const attemptCfg = modelAttempts[i];
      if (attemptCfg.delayMs > 0) {
        await sleep(attemptCfg.delayMs);
      }

      try {
        const response = await ai.models.generateContent({
          model: attemptCfg.model,
          contents,
          config: attemptCfg.useLowThinking
            ? {
                systemInstruction,
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
                abortSignal: AbortSignal.timeout(attemptCfg.timeoutMs),
              }
            : {
                systemInstruction,
                abortSignal: AbortSignal.timeout(attemptCfg.timeoutMs),
              },
        });

        const reply = response.text?.trim();
        if (!reply) {
          const updatedQuota = refundActiveQuota();
          res.status(502).json({
            error: 'Yapay zeka boş yanıt döndürdü. Lütfen sorunuzu farklı şekilde tekrar sorun.',
            quota: updatedQuota,
          });
          return;
        }

        res.json({ reply, quota: getDeviceQuota(deviceId) });
        return;
      } catch (err: unknown) {
        lastErr = err;
        const info = extractApiErrorInfo(err);
        console.warn(
          `[/api/ai-tutor] attempt ${i + 1} (${attemptCfg.model}) status=${info.status}`
        );

        const isAbort =
          (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) ||
          info.raw.toLowerCase().includes('abort') ||
          info.raw.toLowerCase().includes('timeout');

        const isTransient =
          isAbort ||
          info.status === 429 ||
          info.status === 500 ||
          info.status === 503 ||
          info.status === 404;

        if (isTransient && i < modelAttempts.length - 1) {
          continue;
        }

        const updatedQuota = refundActiveQuota();
        res.status(isAbort ? 504 : info.status).json({
          error: isAbort
            ? 'Yapay zeka yanıt süresi zaman aşımına uğradı. Lütfen tekrar deneyin.'
            : info.message,
          quota: updatedQuota,
        });
        return;
      }
    }

    const updatedQuota = refundActiveQuota();
    const fallbackInfo = extractApiErrorInfo(lastErr);
    res.status(fallbackInfo.status).json({ error: fallbackInfo.message, quota: updatedQuota });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build bulunamadı. Lütfen önce npm run build çalıştırın.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`dersnotu server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
