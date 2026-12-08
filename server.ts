import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PRIMARY_FAST_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_FAST_MODEL = 'gemini-3.1-flash-lite';
const RETRY_DELAYS_MS = [1000, 2000, 4000] as const;
const BUSY_ERROR_MESSAGE = 'Sistemde şu an yoğunluk var, lütfen birkaç saniye sonra tekrar deneyin.';

const DAILY_AI_QUESTION_LIMIT = 25;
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

function buildLgsSolveSystemInstruction(ctx?: LgsQuestionContextInput): string {
  const base =
    '8. sınıf LGS öğretmenisin. Soruyu sade Türkçe ile en fazla 3-4 kısa adımda çöz. Düz matematik yazımı kullan (√25=5, a²), LaTeX kullanma. Sonda doğru şıkkı ve elenen şıkları 1 kısa cümlede belirt.';
  if (!ctx) return base;
  return `${base}\n${ctx.year} LGS · ${ctx.subjectName} · S${ctx.questionNumber}${ctx.kazanim ? ` (${ctx.kazanim})` : ''}`;
}

function buildSystemInstruction(topicContext?: TopicContextInput): string {
  const base =
    '8. sınıf LGS asistanısın. Cevaplarını kısa, net Türkçe maddelerle ver; gereksiz uzatma. Düz matematik yazımı kullan (a², √16=4), LaTeX kullanma. Yalnızca LGS müfredatına odaklan.';

  if (!topicContext) return base;

  const lines = [
    base,
    `Konu: ${topicContext.subjectName} > ${topicContext.topicTitle}`,
    `Özet: ${topicContext.summary}`,
    `Altın Kural: ${topicContext.goldenRule}`,
  ];
  if (topicContext.concepts.length > 0) {
    lines.push(`Kavramlar: ${topicContext.concepts.slice(0, 6).join(', ')}`);
  }
  if (topicContext.formulas && topicContext.formulas.length > 0) {
    lines.push(`Formüller: ${topicContext.formulas.slice(0, 4).join(' | ')}`);
  }
  return lines.join('\n');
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

  if (
    status === 429 ||
    status === 503 ||
    lower.includes('resource_exhausted') ||
    lower.includes('too many requests') ||
    lower.includes('quota') ||
    lower.includes('unavailable') ||
    lower.includes('overloaded')
  ) {
    return {
      status: status === 429 ? 429 : 503,
      message: BUSY_ERROR_MESSAGE,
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
      message: BUSY_ERROR_MESSAGE,
      raw,
    };
  }

  if (status === 400 || lower.includes('invalid_argument')) {
    return {
      status: 400,
      message: 'Gönderilen istek işlenemedi. Lütfen sorunuzu daha kısa yazıp tekrar deneyin.',
      raw,
    };
  }

  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: BUSY_ERROR_MESSAGE,
    raw,
  };
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Per-device queue so rapid/concurrent requests from the same device serialize cleanly
const deviceRequestQueues = new Map<string, Promise<unknown>>();

function enqueueDeviceRequest<T>(deviceKey: string, task: () => Promise<T>): Promise<T> {
  const prev = deviceRequestQueues.get(deviceKey) ?? Promise.resolve();
  const next = prev.catch(() => undefined).then(() => task());
  const tracked = next.finally(() => {
    if (deviceRequestQueues.get(deviceKey) === tracked) {
      deviceRequestQueues.delete(deviceKey);
    }
  });
  deviceRequestQueues.set(deviceKey, tracked);
  return next;
}

function isRetryableOverload(info: { status: number; raw: string }): boolean {
  const lower = info.raw.toLowerCase();
  return (
    info.status === 429 ||
    info.status === 503 ||
    lower.includes('resource_exhausted') ||
    lower.includes('too many requests') ||
    lower.includes('unavailable') ||
    lower.includes('overloaded')
  );
}

/**
 * Exponential backoff retry wrapper:
 * - Primary model: gemini-3.5-flash-lite (switches to gemini-3.1-flash-lite only if 404 NOT_FOUND)
 * - Retries 429 / 503 up to 3 times with 1s, 2s, 4s intervals
 */
async function callGeminiWithBackoff<T>(
  runner: (model: string) => Promise<T>,
  options?: { shouldCancel?: () => boolean; logLabel?: string }
): Promise<T> {
  let activeModel = PRIMARY_FAST_MODEL;
  let switchedToFallback = false;
  let retryCount = 0;

  while (true) {
    if (options?.shouldCancel?.()) {
      throw new Error('İstek iptal edildi.');
    }
    try {
      return await runner(activeModel);
    } catch (err: unknown) {
      const info = extractApiErrorInfo(err);
      console.warn(
        `[${options?.logLabel ?? 'gemini'}] model=${activeModel} status=${info.status} retry=${retryCount}`
      );

      if (info.status === 404 && !switchedToFallback) {
        switchedToFallback = true;
        activeModel = FALLBACK_FAST_MODEL;
        continue;
      }

      if (isRetryableOverload(info) && retryCount < RETRY_DELAYS_MS.length) {
        const waitMs = RETRY_DELAYS_MS[retryCount];
        retryCount += 1;
        await sleep(waitMs);
        continue;
      }

      throw err;
    }
  }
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

    if (!isLgsSolve) {
      const reservation = reserveDeviceQuota(deviceId);
      if (!reservation.allowed) {
        res.status(429).json({
          error:
            'Bu cihaz için günlük 25 yapay zeka soru hakkın doldu. Yarın yeni 25 soru hakkıyla devam edebilirsin.',
          quotaExceeded: true,
          quota: reservation.quota,
        });
        return;
      }
    }

    const refundActiveQuota = (): DeviceQuotaStatus => {
      if (isLgsSolve) {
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

      let activeModel = PRIMARY_FAST_MODEL;
      let switchedToFallback = false;
      let retryCount = 0;
      let lastErr: unknown = null;

      try {
        await enqueueDeviceRequest(deviceId, async () => {
          while (!clientClosed) {
            const controller = new AbortController();
            const onResClose = () => {
              if (!res.writableEnded) {
                controller.abort();
              }
            };
            res.once('close', onResClose);

            let gotFirstChunk = false;
            let timer = setTimeout(() => controller.abort(), 22000);
            let accumulated = '';

            try {
              const stream = await ai.models.generateContentStream({
                model: activeModel,
                contents,
                config: {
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
              break;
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

              if (accumulated.trim().length > 0) {
                res.write(
                  `data: ${JSON.stringify({ done: true, quota: getDeviceQuota(deviceId) })}\n\n`
                );
                res.end();
                return;
              }

              const info = extractApiErrorInfo(err);
              console.warn(
                `[/api/ai-tutor stream] model=${activeModel} status=${info.status} retry=${retryCount}`
              );

              if (info.status === 404 && !switchedToFallback) {
                switchedToFallback = true;
                activeModel = FALLBACK_FAST_MODEL;
                continue;
              }

              if (isRetryableOverload(info) && retryCount < RETRY_DELAYS_MS.length) {
                const waitMs = RETRY_DELAYS_MS[retryCount];
                retryCount += 1;
                await sleep(waitMs);
                continue;
              }

              const updatedQuota = refundActiveQuota();
              const isAbort =
                (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) ||
                info.raw.toLowerCase().includes('abort') ||
                info.raw.toLowerCase().includes('timeout');
              res.write(
                `data: ${JSON.stringify({
                  error: isAbort ? BUSY_ERROR_MESSAGE : info.message,
                  quota: updatedQuota,
                })}\n\n`
              );
              res.end();
              return;
            }
          }
        });

        if (!res.writableEnded && !clientClosed) {
          const updatedQuota = refundActiveQuota();
          const fallbackInfo = extractApiErrorInfo(lastErr);
          res.write(
            `data: ${JSON.stringify({ error: fallbackInfo.message, quota: updatedQuota })}\n\n`
          );
          res.end();
        }
      } finally {
        clearInterval(heartbeat);
      }
      return;
    }

    // Standard non-streaming JSON mode with exponential backoff (1s, 2s, 4s)
    try {
      const response = await enqueueDeviceRequest(deviceId, () =>
        callGeminiWithBackoff(
          (model) =>
            ai.models.generateContent({
              model,
              contents,
              config: {
                systemInstruction,
                abortSignal: AbortSignal.timeout(18000),
              },
            }),
          { logLabel: '/api/ai-tutor' }
        )
      );

      const reply = response.text?.trim();
      if (!reply) {
        const updatedQuota = refundActiveQuota();
        res.status(502).json({
          error: BUSY_ERROR_MESSAGE,
          quota: updatedQuota,
        });
        return;
      }

      res.json({ reply, quota: getDeviceQuota(deviceId) });
    } catch (err: unknown) {
      const updatedQuota = refundActiveQuota();
      const info = extractApiErrorInfo(err);
      res.status(info.status).json({
        error: info.message,
        quota: updatedQuota,
      });
    }
  });

  // Unlimited AI Step-by-Step Question Explanation Endpoint (independent of chat quota)
  app.post('/api/ai-explain-question', async (req, res) => {
    const deviceId = resolveDeviceId(req, res);
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error:
          'Yapay zeka çözümleme için GEMINI_API_KEY tanımlı değil. Lütfen Settings > Secrets panelinden API anahtarınızı ekleyin.',
      });
      return;
    }

    const body = req.body as {
      title?: string;
      subjectName?: string;
      question?: string;
      options?: string[];
      correctIndex?: number;
      userSelectedIndex?: number | null;
      isVocabQuiz?: boolean;
      builtinExplanation?: string;
      stream?: boolean;
    };

    if (!body?.question || !Array.isArray(body?.options) || body.options.length === 0) {
      res.status(400).json({ error: 'Geçerli bir soru ve seçenek listesi gönderilmelidir.' });
      return;
    }

    const LETTERS = ['A', 'B', 'C', 'D'];
    const correctLetter =
      typeof body.correctIndex === 'number' && LETTERS[body.correctIndex]
        ? LETTERS[body.correctIndex]
        : '';
    const userLetter =
      typeof body.userSelectedIndex === 'number' && LETTERS[body.userSelectedIndex]
        ? LETTERS[body.userSelectedIndex]
        : null;

    // Token-optimized crisp system instruction
    const systemInstruction = body.isVocabQuiz
      ? 'LGS İngilizce uzmanısın. Kelime anlamını, doğru şıkkın cümleye uyumunu ve diğer şıkların neden uymadığını sade Türkçe ile en fazla 3 kısa maddede açıkla.'
      : 'LGS soru çözüm uzmanısın. Soruyu sade Türkçe ile en fazla 3-4 kısa maddede çöz, gereksiz uzatma. Düz matematik yazımı kullan (√25=5, a²), LaTeX kullanma. Doğru şıkkı kanıtla ve yanlış seçildiyse hatayı 1 cümleyle belirt.';

    const promptLines = [
      body.subjectName ? `${body.subjectName}${body.title ? ` · ${body.title}` : ''}` : body.title || '',
      `Soru: ${body.question}`,
      ...body.options.map((opt, idx) => `${LETTERS[idx] ?? idx + 1}) ${opt}`),
      correctLetter ? `Doğru: ${correctLetter}` : '',
      userLetter ? `Seçilen: ${userLetter}` : '',
      body.builtinExplanation ? `İpucu: ${body.builtinExplanation}` : '',
    ].filter(Boolean);

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const compactPrompt = promptLines.join('\n').slice(0, 3500);

    if (body.stream) {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      res.flushHeaders?.();
      res.write(': connected\n\n');

      let clientClosed = false;
      res.on('close', () => {
        if (!res.writableEnded) clientClosed = true;
      });

      let activeModel = PRIMARY_FAST_MODEL;
      let switchedToFallback = false;
      let retryCount = 0;
      let lastErr: unknown = null;

      await enqueueDeviceRequest(deviceId, async () => {
        while (!clientClosed) {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 20000);
          let accumulated = '';
          try {
            const stream = await ai.models.generateContentStream({
              model: activeModel,
              contents: compactPrompt,
              config: {
                systemInstruction,
                abortSignal: controller.signal,
              },
            });
            for await (const chunk of stream) {
              if (clientClosed) break;
              const txt = chunk.text ?? '';
              if (txt) {
                accumulated += txt;
                res.write(`data: ${JSON.stringify({ chunk: txt })}\n\n`);
              }
            }
            clearTimeout(timer);
            if (clientClosed) return;
            if (accumulated.trim().length > 0) {
              res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
              res.end();
              return;
            }
            lastErr = new Error('Boş yanıt döndü');
            break;
          } catch (err) {
            clearTimeout(timer);
            lastErr = err;
            if (clientClosed) return;
            if (accumulated.trim().length > 0) {
              res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
              res.end();
              return;
            }

            const info = extractApiErrorInfo(err);
            console.warn(
              `[/api/ai-explain-question stream] model=${activeModel} status=${info.status} retry=${retryCount}`
            );

            if (info.status === 404 && !switchedToFallback) {
              switchedToFallback = true;
              activeModel = FALLBACK_FAST_MODEL;
              continue;
            }

            if (isRetryableOverload(info) && retryCount < RETRY_DELAYS_MS.length) {
              const waitMs = RETRY_DELAYS_MS[retryCount];
              retryCount += 1;
              await sleep(waitMs);
              continue;
            }

            res.write(`data: ${JSON.stringify({ error: info.message })}\n\n`);
            res.end();
            return;
          }
        }
      });

      if (!res.writableEnded && !clientClosed) {
        const errInfo = extractApiErrorInfo(lastErr);
        res.write(`data: ${JSON.stringify({ error: errInfo.message })}\n\n`);
        res.end();
      }
      return;
    }

    try {
      const response = await enqueueDeviceRequest(deviceId, () =>
        callGeminiWithBackoff(
          (model) =>
            ai.models.generateContent({
              model,
              contents: compactPrompt,
              config: {
                systemInstruction,
                abortSignal: AbortSignal.timeout(18000),
              },
            }),
          { logLabel: '/api/ai-explain-question' }
        )
      );
      res.json({ reply: response.text?.trim() || 'Açıklama üretilemedi.' });
    } catch (err) {
      const info = extractApiErrorInfo(err);
      res.status(info.status).json({ error: info.message });
    }
  });

  // Unlimited AI Study Schedule Generator Endpoint (School Timetable + Diagnostic Analysis + Current Date)
  app.post('/api/ai-schedule', async (req, res) => {
    const deviceId = resolveDeviceId(req, res);
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error:
          'AI program oluşturma için GEMINI_API_KEY tanımlı değil. Lütfen Settings > Secrets panelinden API anahtarınızı ekleyin.',
      });
      return;
    }

    const body = req.body as {
      mode: 'school' | 'diagnostic';
      currentDateText: string;
      weekDates: string[];
      studyStartTime?: string;
      schoolTimetable?: {
        lessonCount: number;
        studyStartTime: string;
        days: Record<string, string[]>;
      };
      coveredTopics: Array<{
        topicId: string;
        subjectId: string;
        subjectName: string;
        unitTitle: string;
        topicTitle: string;
        isRecent: boolean;
      }>;
      diagnosticSummary?: {
        overallPct: number;
        weakTopics: Array<{ topicId: string; subjectId: string; topicTitle: string }>;
        strongTopics: Array<{ topicId: string; subjectId: string; topicTitle: string }>;
        weakSubjects: string[];
      };
    };

    if (!Array.isArray(body?.weekDates) || body.weekDates.length === 0 || !Array.isArray(body?.coveredTopics)) {
      res.status(400).json({ error: 'Geçersiz program verisi gönderildi.' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const systemInstruction = [
      'LGS eğitim koçusun. Verilen tarih, coveredTopics, okul programı ve varsa analiz verisine göre 7 günlük JSON program üret.',
      '1. Yalnızca coveredTopics içindeki topicId değerlerini kullan.',
      '2. Okul programı varsa hafta içi o günkü dersleri studyStartTime sonrası mola aralıklarıyla tekrar ettir.',
      '3. Analizde zayıf konulara 50-60 dk ve priority:"high", güçlü konulara 30 dk ve quiz ver.',
      '4. Hafta sonuna genel tekrar ve quiz ekle (toplam 14-20 etkinlik).',
    ].join('\n');

    const promptPayload = {
      mode: body.mode,
      currentDateText: body.currentDateText,
      weekDates: body.weekDates,
      studyStartTime: body.studyStartTime || body.schoolTimetable?.studyStartTime || '16:30',
      schoolTimetable: body.schoolTimetable || null,
      diagnosticSummary: body.diagnosticSummary || null,
      coveredTopics: body.coveredTopics,
    };

    const scheduleSchema = {
      type: Type.OBJECT,
      properties: {
        coachNote: {
          type: Type.STRING,
          description: 'Kısa Türkçe haftalık strateji notu.',
        },
        events: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING, description: 'weekDates içinden YYYY-MM-DD' },
              topicId: { type: Type.STRING, description: 'coveredTopics içindeki topicId' },
              activityType: { type: Type.STRING, description: '"topic" veya "quiz"' },
              targetMinutes: { type: Type.INTEGER, description: '30-90 dk' },
              startTimeLabel: { type: Type.STRING, description: 'Örn: "16:30 - 17:15"' },
              priority: { type: Type.STRING, description: '"high" veya "normal"' },
            },
            required: ['date', 'topicId', 'activityType', 'targetMinutes', 'startTimeLabel', 'priority'],
          },
        },
      },
      required: ['coachNote', 'events'],
    };

    try {
      const response = await enqueueDeviceRequest(deviceId, () =>
        callGeminiWithBackoff(
          (model) =>
            ai.models.generateContent({
              model,
              contents: JSON.stringify(promptPayload),
              config: {
                systemInstruction,
                responseMimeType: 'application/json',
                responseSchema: scheduleSchema,
                abortSignal: AbortSignal.timeout(22000),
              },
            }),
          { logLabel: '/api/ai-schedule' }
        )
      );
      const text = (response.text ?? '{}').trim();
      const parsed = JSON.parse(text) as { coachNote?: string; events?: unknown[] };
      if (Array.isArray(parsed?.events) && parsed.events.length > 0) {
        res.json(parsed);
        return;
      }
      res.status(502).json({ error: BUSY_ERROR_MESSAGE });
    } catch (err) {
      const info = extractApiErrorInfo(err);
      res.status(info.status).json({ error: info.message });
    }
  });

  // Unlimited AI Paragraph Question Generator for Paragraf Çözme İstasyonu
  app.post('/api/ai-generate-paragraphs', async (req, res) => {
    const deviceId = resolveDeviceId(req, res);
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error:
          'Paragraf sorusu üretmek için GEMINI_API_KEY tanımlı değil. Lütfen Settings > Secrets panelinden API anahtarınızı ekleyin.',
      });
      return;
    }

    const body = req.body as {
      subtopicId?: string;
      subtopicTitle?: string;
      groupId?: string;
      difficulty?: 'kolay' | 'orta' | 'lgs-zor';
      count?: number;
      batchIndex?: number;
    };

    const subtopicId = typeof body?.subtopicId === 'string' && body.subtopicId ? body.subtopicId : 'ana-dusunce';
    const subtopicTitle =
      typeof body?.subtopicTitle === 'string' && body.subtopicTitle
        ? body.subtopicTitle
        : 'Ana Düşünce & İleti';
    const groupId = typeof body?.groupId === 'string' && body.groupId ? body.groupId : 'A';
    const difficulty =
      body?.difficulty === 'kolay' || body?.difficulty === 'lgs-zor' ? body.difficulty : 'orta';
    const count = Math.min(10, Math.max(1, Number(body?.count) || 5));
    const batchIndex = Math.max(1, Number(body?.batchIndex) || 1);

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const difficultyLabel =
      difficulty === 'kolay' ? 'Kolay' : difficulty === 'lgs-zor' ? 'LGS Zor' : 'Orta';

    const themeSeeds = [
      'bilim tarihi, çevre bilinci, okuma kültürü, şehirleşme',
      'sanat, teknoloji etiği, empati, yerel zanaatlar',
      'uzay gözlemi, mimari miras, yapay zeka, zaman yönetimi',
      'ekoloji, klasik müzik, toplumsal dayanışma, dil zenginliği',
      'denizcilik, tarım tarihi, yaratıcı düşünme, gönüllülük',
    ];
    const themeHint = themeSeeds[(batchIndex - 1) % themeSeeds.length];

    const systemInstruction = [
      'MEB 8. sınıf LGS Türkçe ölçme-değerlendirme uzmanısın.',
      `Konu: "${subtopicTitle}", Zorluk: ${difficultyLabel}, Seri: #${batchIndex}.`,
      `Tam ${count} adet özgün, telifsiz, 75-130 kelimelik akıcı paragraf sorusu üret.`,
      `Temalar: ${themeHint}.`,
      subtopicId === 'coklu-metin'
        ? 'Bu konu için ikinci metni (secondPassage) de doldur.'
        : 'Tek metin üret, secondPassage boş bırak.',
      'Her soruda 4 güçlü seçenek, kesin tek doğru (correctIndex 0-3) ve kısa adım adım explanation yaz.',
    ].join('\n');

    const questionSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          passage: { type: Type.STRING, description: '75-130 kelimelik özgün Türkçe paragraf metni' },
          secondPassage: { type: Type.STRING, description: 'Çoklu metin sorularında II. Metin (diğerlerinde boş)' },
          question: { type: Type.STRING, description: 'LGS Türkçe soru kökü' },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Tam 4 şık (A, B, C, D içerikleri)',
          },
          correctIndex: { type: Type.INTEGER, description: 'Doğru şık indeksi 0, 1, 2 veya 3' },
          explanation: { type: Type.STRING, description: 'Doğru cevabın ve çeldirici elemesinin kısa açıklaması' },
        },
        required: ['passage', 'question', 'options', 'correctIndex', 'explanation'],
      },
    };

    try {
      const response = await enqueueDeviceRequest(deviceId, () =>
        callGeminiWithBackoff(
          (model) =>
            ai.models.generateContent({
              model,
              contents: `Konu: ${subtopicTitle} (Grup ${groupId}), Zorluk: ${difficultyLabel}, Paket: ${batchIndex}, Adet: ${count}`,
              config: {
                systemInstruction,
                responseMimeType: 'application/json',
                responseSchema: questionSchema,
                abortSignal: AbortSignal.timeout(35000),
              },
            }),
          { logLabel: '/api/ai-generate-paragraphs' }
        )
      );

      const text = (response.text ?? '[]').trim();
      const parsed = JSON.parse(text) as unknown[];
      if (!Array.isArray(parsed) || parsed.length === 0) {
        res.status(502).json({ error: BUSY_ERROR_MESSAGE });
        return;
      }

      const stamp = Date.now().toString(36);
      const items = parsed.map((q, idx) => ({
        ...(typeof q === 'object' && q !== null ? q : {}),
        id: `prg-ai-${subtopicId}-b${batchIndex}-${idx + 1}-${stamp}`,
        subtopicId,
        groupId,
        difficulty,
        source: 'ai',
      }));

      res.json({ questions: items });
    } catch (err) {
      const info = extractApiErrorInfo(err);
      res.status(info.status).json({ error: info.message });
    }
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
