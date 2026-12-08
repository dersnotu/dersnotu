import { useEffect, useState } from 'react';
import { getSubjectInfo } from '../data/curriculum';
import { LgsPastQuestion } from '../types/pastExams';

const DEVICE_ID_STORAGE_KEY = 'dersnotu_ai_device_id_v1';
const DEVICE_UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const AI_REQUEST_COOLDOWN_MS = 3000;
export const AI_BUSY_ERROR_MESSAGE =
  'Sistemde şu an yoğunluk var, lütfen birkaç saniye sonra tekrar deneyin.';

// Global FIFO request queue + 3-second cooldown state
let requestQueue: Promise<unknown> = Promise.resolve();
let cooldownUntilMs = 0;
let cooldownTicker: ReturnType<typeof setInterval> | null = null;
const cooldownListeners = new Set<(remainingSeconds: number) => void>();

export function getAiCooldownRemainingMs(): number {
  return Math.max(0, cooldownUntilMs - Date.now());
}

export function getAiCooldownRemainingSeconds(): number {
  const rem = getAiCooldownRemainingMs();
  return rem > 0 ? Math.ceil(rem / 1000) : 0;
}

function notifyCooldownListeners() {
  const sec = getAiCooldownRemainingSeconds();
  cooldownListeners.forEach((listener) => {
    try {
      listener(sec);
    } catch {
      // ignore listener errors
    }
  });
  if (sec <= 0 && cooldownTicker !== null) {
    clearInterval(cooldownTicker);
    cooldownTicker = null;
  }
}

function triggerAiCooldown() {
  cooldownUntilMs = Date.now() + AI_REQUEST_COOLDOWN_MS;
  notifyCooldownListeners();
  if (cooldownTicker === null && typeof window !== 'undefined') {
    cooldownTicker = setInterval(notifyCooldownListeners, 250);
  }
}

export function subscribeAiCooldown(
  listener: (remainingSeconds: number) => void
): () => void {
  cooldownListeners.add(listener);
  listener(getAiCooldownRemainingSeconds());
  return () => {
    cooldownListeners.delete(listener);
  };
}

/**
 * React hook returning remaining cooldown seconds (3 -> 2 -> 1 -> 0)
 * after an AI request finishes so buttons stay guarded against rapid clicks.
 */
export function useAiCooldownSeconds(): number {
  const [seconds, setSeconds] = useState<number>(() => getAiCooldownRemainingSeconds());

  useEffect(() => {
    return subscribeAiCooldown(setSeconds);
  }, []);

  return seconds;
}

/**
 * Enqueues AI requests sequentially and enforces a minimum 3-second gap
 * between completed requests to prevent concurrent burst spam.
 */
export function enqueueAiRequest<T>(task: () => Promise<T>): Promise<T> {
  const run = async (): Promise<T> => {
    const waitMs = getAiCooldownRemainingMs();
    if (waitMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
    try {
      return await task();
    } finally {
      triggerAiCooldown();
    }
  };

  const next = requestQueue.catch(() => undefined).then(run);
  requestQueue = next.catch(() => undefined);
  return next;
}

function mapFriendlyHttpError(status: number, serverError?: string): string {
  if (status === 429 || status === 503 || status === 502 || status === 504) {
    return serverError || AI_BUSY_ERROR_MESSAGE;
  }
  return serverError || AI_BUSY_ERROR_MESSAGE;
}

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
    `${q.year} LGS ${subjectName} S${q.questionNumber}`,
    q.kazanim ? `Kazanım: ${q.kazanim}` : '',
    q.passage ? `Metin: ${q.passage}` : '',
    q.visual ? `Görsel: ${q.visual.aiDescription}` : '',
    `Soru: ${q.question}`,
    ...q.options.map((opt, idx) => `${LETTERS[idx]}) ${opt}`),
  ].filter(Boolean);

  return parts.join('\n');
}

export async function solveLgsQuestionWithAi(
  q: LgsPastQuestion,
  onPartialChunk?: (partialText: string) => void
): Promise<string> {
  return enqueueAiRequest(async () => {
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
        throw new Error(streamErr || AI_BUSY_ERROR_MESSAGE);
      }

      if (!accumulated.trim()) {
        throw new Error(AI_BUSY_ERROR_MESSAGE);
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
      throw new Error(mapFriendlyHttpError(response.status, data.error));
    }

    return data.reply.trim();
  });
}

export interface ExplainQuizQuestionInput {
  title?: string;
  subjectName?: string;
  question: string;
  options: string[];
  correctIndex: number;
  userSelectedIndex?: number | null;
  isVocabQuiz?: boolean;
  builtinExplanation?: string;
}

export async function explainQuizQuestionWithAi(
  input: ExplainQuizQuestionInput,
  onPartialChunk?: (partialText: string) => void
): Promise<string> {
  return enqueueAiRequest(async () => {
    const deviceId = getOrCreateDeviceId();
    const response = await fetch('/api/ai-explain-question', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream, application/json',
        'X-Device-Id': deviceId,
      },
      body: JSON.stringify({
        ...input,
        stream: true,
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
            // ignore malformed frame
          }
        }
      }

      if (streamErr && !accumulated.trim()) {
        throw new Error(streamErr || AI_BUSY_ERROR_MESSAGE);
      }

      if (!accumulated.trim()) {
        throw new Error(AI_BUSY_ERROR_MESSAGE);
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
      throw new Error(mapFriendlyHttpError(response.status, data.error));
    }

    return data.reply.trim();
  });
}

export interface AiScheduleRequestPayload {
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
}

export interface AiScheduleResponseItem {
  date: string;
  topicId: string;
  activityType: 'topic' | 'quiz';
  targetMinutes: number;
  startTimeLabel: string;
  priority: 'high' | 'normal';
}

export interface AiScheduleResponse {
  coachNote: string;
  events: AiScheduleResponseItem[];
}

export async function generateAiScheduleWithGemini(
  payload: AiScheduleRequestPayload
): Promise<AiScheduleResponse> {
  return enqueueAiRequest(async () => {
    const deviceId = getOrCreateDeviceId();
    const response = await fetch('/api/ai-schedule', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Device-Id': deviceId,
      },
      body: JSON.stringify(payload),
    });

    const rawText = await response.text();
    let data: Partial<AiScheduleResponse> & { error?: string } = {};
    try {
      data = JSON.parse(rawText) as Partial<AiScheduleResponse> & { error?: string };
    } catch {
      // ignore non-JSON
    }

    if (!response.ok || !Array.isArray(data.events) || data.events.length === 0) {
      throw new Error(mapFriendlyHttpError(response.status, data.error));
    }

    return {
      coachNote:
        data.coachNote || 'Güncel müfredat ve programına göre en verimli plan oluşturuldu.',
      events: data.events,
    };
  });
}

export interface GenerateParagraphQuestionsInput {
  subtopicId: string;
  subtopicTitle: string;
  groupId: string;
  difficulty: 'kolay' | 'orta' | 'lgs-zor';
  count: number;
  batchIndex?: number;
}

async function fetchParagraphBatch(
  deviceId: string,
  input: GenerateParagraphQuestionsInput
): Promise<unknown[]> {
  const response = await fetch('/api/ai-generate-paragraphs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Device-Id': deviceId,
    },
    body: JSON.stringify(input),
  });

  const rawText = await response.text();
  let data: { questions?: unknown[]; error?: string } = {};
  try {
    data = JSON.parse(rawText) as { questions?: unknown[]; error?: string };
  } catch {
    // ignore
  }

  if (!response.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
    throw new Error(mapFriendlyHttpError(response.status, data.error));
  }

  return data.questions;
}

export async function generateParagraphQuestionsWithAi(
  input: GenerateParagraphQuestionsInput
): Promise<unknown[]> {
  return enqueueAiRequest(async () => {
    const deviceId = getOrCreateDeviceId();
    return fetchParagraphBatch(deviceId, input);
  });
}

export async function generate50ParagraphQuestionsWithAi(
  input: Omit<GenerateParagraphQuestionsInput, 'count' | 'batchIndex'>,
  onBatchComplete?: (batchQuestions: unknown[], totalGeneratedSoFar: number, targetTotal: number) => Promise<void> | void
): Promise<{ totalGenerated: number }> {
  return enqueueAiRequest(async () => {
    const deviceId = getOrCreateDeviceId();
    const totalTarget = 50;
    const batchCount = 5;
    const perBatch = 10;
    let totalGenerated = 0;

    for (let b = 1; b <= batchCount; b += 1) {
      const batch = await fetchParagraphBatch(deviceId, {
        ...input,
        count: perBatch,
        batchIndex: b,
      });
      totalGenerated += batch.length;
      if (onBatchComplete) {
        await onBatchComplete(batch, totalGenerated, totalTarget);
      }
      if (b < batchCount) {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
    }

    return { totalGenerated };
  });
}

