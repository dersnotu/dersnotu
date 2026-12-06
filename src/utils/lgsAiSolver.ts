import { getSubjectInfo } from '../data/curriculum';
import { LgsPastQuestion } from '../types/pastExams';

const DEVICE_ID_STORAGE_KEY = 'dersnotu_ai_device_id_v1';
const DEVICE_UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LETTERS = ['A', 'B', 'C', 'D'] as const;

function getOrCreateDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY)?.trim();
    if (existing && DEVICE_UUID_REGEX.test(existing)) {
      return existing.toLowerCase();
    }
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().toLowerCase()
        : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0;
            const v = c === 'x' ? r : (r & 0x3) | 0x8;
            return v.toString(16);
          });
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, generated);
    return generated;
  } catch {
    return '00000000-0000-4000-8000-000000000000';
  }
}

function buildSolvePrompt(q: LgsPastQuestion): string {
  const subjectName = getSubjectInfo(q.subjectId).name;
  const parts: string[] = [
    `${q.year} LGS ${subjectName} - Soru ${q.questionNumber}`,
    `Kazanım: ${q.kazanim}`,
  ];

  if (q.passage) {
    parts.push('', 'Metin / Öncül:', q.passage);
  }

  if (q.visual) {
    parts.push('', 'Görsel / Tablo Verisi:', q.visual.aiDescription);
  }

  parts.push(
    '',
    'Soru:',
    q.question,
    '',
    'Seçenekler:',
    ...q.options.map((opt, idx) => `${LETTERS[idx]}) ${opt}`),
    '',
    'Lütfen bu 8. sınıf LGS sorusunu kısa, net ve anlaşılır adımlarla çözerek hangi seçeneğin doğru olduğunu açıkla.'
  );

  return parts.join('\n');
}

export async function solveLgsQuestionWithAi(
  q: LgsPastQuestion,
  onPartialChunk?: (partialText: string) => void
): Promise<string> {
  const subjectName = getSubjectInfo(q.subjectId).name;
  const deviceId = getOrCreateDeviceId();
  const prompt = buildSolvePrompt(q);

  const response = await fetch('/api/ai-tutor', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream, application/json',
      'X-Device-Id': deviceId,
    },
    body: JSON.stringify({
      purpose: 'lgs-solve',
      stream: true,
      lgsContext: {
        year: q.year,
        subjectName,
        questionNumber: q.questionNumber,
        kazanim: q.kazanim,
        passage: q.passage,
        visualDescription: q.visual?.aiDescription,
        question: q.question,
        options: q.options,
      },
      messages: [{ role: 'user', text: prompt }],
    }),
  });

  const contentType = response.headers.get('content-type') ?? '';

  if (response.ok && contentType.includes('text/event-stream') && response.body) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let accumulated = '';
    let streamErr: string | null = null;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith(':') || !line.startsWith('data:')) continue;
        const payloadStr = line.slice(5).trim();
        if (!payloadStr) continue;

        try {
          const payload = JSON.parse(payloadStr) as {
            chunk?: string;
            done?: boolean;
            error?: string;
          };
          if (payload.chunk) {
            accumulated += payload.chunk;
            onPartialChunk?.(accumulated);
          }
          if (payload.error) {
            streamErr = payload.error;
          }
        } catch {
          // ignore malformed partial frame
        }
      }
    }

    if (streamErr && !accumulated.trim()) {
      throw new Error(streamErr);
    }

    if (!accumulated.trim()) {
      throw new Error('Yapay zeka çözüm üretemedi. Lütfen tekrar deneyin.');
    }

    return accumulated.trim();
  }

  const rawText = await response.text();
  let data: { reply?: string; error?: string } = {};
  try {
    data = JSON.parse(rawText) as { reply?: string; error?: string };
  } catch {
    // ignore non-JSON
  }

  if (!response.ok || !data.reply) {
    if (response.status === 404) {
      throw new Error('Yapay zeka servisine şu an ulaşılamıyor. Lütfen tekrar deneyin.');
    }
    throw new Error(data.error || `Çözüm alınamadı (${response.status}). Lütfen tekrar deneyin.`);
  }

  return data.reply.trim();
}
