import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  BookOpen,
  Lightbulb,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { getSubjectInfo } from '../data/curriculum';
import { TopicUnit } from '../types/curriculum';
import {
  AI_BUSY_ERROR_MESSAGE,
  enqueueAiRequest,
  useAiCooldownSeconds,
} from '../utils/lgsAiSolver';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface DeviceQuotaStatus {
  limit: number;
  used: number;
  remaining: number;
  resetDate: string;
}

interface AiTutorWidgetProps {
  topic: TopicUnit | null;
}

const DAILY_AI_LIMIT = 25;
const DEVICE_ID_STORAGE_KEY = 'dersnotu_ai_device_id_v1';
const AI_QUOTA_STORAGE_KEY = 'dersnotu_ai_daily_quota_v1';
const DEVICE_UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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

function readLocalDailyQuota(): DeviceQuotaStatus {
  const today = getTurkeyDateString();
  try {
    const raw = localStorage.getItem(AI_QUOTA_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { date?: string; used?: number };
      if (parsed.date === today && typeof parsed.used === 'number' && parsed.used >= 0) {
        const used = Math.min(DAILY_AI_LIMIT, Math.floor(parsed.used));
        return {
          limit: DAILY_AI_LIMIT,
          used,
          remaining: Math.max(0, DAILY_AI_LIMIT - used),
          resetDate: today,
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    limit: DAILY_AI_LIMIT,
    used: 0,
    remaining: DAILY_AI_LIMIT,
    resetDate: today,
  };
}

function writeLocalDailyQuota(usedCount: number, dateStr?: string): DeviceQuotaStatus {
  const today = dateStr || getTurkeyDateString();
  const used = Math.min(DAILY_AI_LIMIT, Math.max(0, Math.floor(usedCount)));
  const status: DeviceQuotaStatus = {
    limit: DAILY_AI_LIMIT,
    used,
    remaining: Math.max(0, DAILY_AI_LIMIT - used),
    resetDate: today,
  };
  try {
    localStorage.setItem(AI_QUOTA_STORAGE_KEY, JSON.stringify({ date: today, used }));
  } catch {
    // ignore storage errors
  }
  return status;
}

function renderFormattedLine(line: string, lineKey: number) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span key={lineKey}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-[var(--text-primary)]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}

function renderReplyContent(text: string) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-[13px] leading-relaxed">
      {lines.map((rawLine, i) => {
        const line = rawLine.trimEnd();
        if (!line.trim()) {
          return <div key={i} className="h-1" />;
        }
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          const clean = line.trim().slice(2);
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
              <span>{renderFormattedLine(clean, i)}</span>
            </div>
          );
        }
        return <p key={i}>{renderFormattedLine(line, i)}</p>;
      })}
    </div>
  );
}

export const AiTutorWidget: React.FC<AiTutorWidgetProps> = ({ topic }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastContextId, setLastContextId] = useState<string | null>(null);
  const cooldownSec = useAiCooldownSeconds();

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const subject = topic ? getSubjectInfo(topic.subjectId) : null;
  const activeContextId = topic?.id ?? 'general';

  // Reset conversation neatly when user switches to a different topic
  useEffect(() => {
    if (lastContextId !== null && lastContextId !== activeContextId) {
      setMessages([]);
      setErrorMsg(null);
    }
    setLastContextId(activeContextId);
  }, [activeContextId, lastContextId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [streamingText, setStreamingText] = useState('');
  const [deviceId] = useState<string>(() => getOrCreateDeviceId());
  const [quota, setQuota] = useState<DeviceQuotaStatus>(() => readLocalDailyQuota());

  // Keep daily quota synced with server (and reset cleanly on new day)
  useEffect(() => {
    const localNow = readLocalDailyQuota();
    setQuota(localNow);

    let cancelled = false;
    fetch('/api/ai-tutor/quota', {
      headers: { 'X-Device-Id': deviceId },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((serverQuota: Partial<DeviceQuotaStatus> | null) => {
        if (cancelled || !serverQuota || typeof serverQuota.used !== 'number') return;
        const today = getTurkeyDateString();
        const latestLocal = readLocalDailyQuota();
        const serverSameDay = serverQuota.resetDate === today ? serverQuota.used : 0;
        const syncedUsed = Math.max(latestLocal.used, serverSameDay);
        setQuota(writeLocalDailyQuota(syncedUsed, today));
      })
      .catch(() => {
        // ignore offline quota check
      });

    return () => {
      cancelled = true;
    };
  }, [deviceId, isOpen]);

  const sendPrompt = async (promptText: string, isRetry = false) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading || cooldownSec > 0) return;

    const currentQuota = readLocalDailyQuota();
    if (currentQuota.remaining <= 0) {
      setQuota(currentQuota);
      setErrorMsg(
        'Bu cihaz için günlük 25 soru hakkın doldu. Yarın yeni 25 soru hakkıyla tekrar sorabilirsin.'
      );
      return;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = isRetry ? messages : [...messages, userMsg];
    if (!isRetry) {
      setMessages(nextHistory);
      setInput('');
    }
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setStreamingText('');
    setLoading(true);

    try {
      await enqueueAiRequest(async () => {
        const response = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream, application/json',
          'X-Device-Id': deviceId,
        },
        body: JSON.stringify({
          stream: true,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          topicContext: topic && subject
            ? {
                subjectName: subject.name,
                unitTitle: topic.unitTitle,
                topicTitle: topic.topicTitle,
                summary: topic.summary,
                goldenRule: topic.goldenKey,
                concepts: topic.concepts.map((c) => c.title),
                formulas: topic.rules.map((r) =>
                  r.expression ? `${r.title}: ${r.expression}` : `${r.title}: ${r.description}`
                ),
              }
            : undefined,
        }),
        });

      const contentType = response.headers.get('content-type') ?? '';

      if (response.ok && contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';
        let streamErr: string | null = null;
        let streamQuota: DeviceQuotaStatus | null = null;

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line || line.startsWith(':')) continue;
            if (!line.startsWith('data:')) continue;
            const payloadStr = line.slice(5).trim();
            if (!payloadStr) continue;

            try {
              const payload = JSON.parse(payloadStr) as {
                chunk?: string;
                done?: boolean;
                error?: string;
                quota?: DeviceQuotaStatus;
              };
              if (payload.chunk) {
                accumulated += payload.chunk;
                setStreamingText(accumulated);
              }
              if (payload.error) {
                streamErr = payload.error;
              }
              if (payload.quota && typeof payload.quota.used === 'number') {
                streamQuota = payload.quota;
              }
            } catch {
              // ignore partial/malformed frame
            }
          }
        }

        if (streamErr && !accumulated.trim()) {
          if (streamQuota) {
            setQuota(writeLocalDailyQuota(Math.max(readLocalDailyQuota().used, streamQuota.used), streamQuota.resetDate));
          }
          throw new Error(streamErr);
        }

        if (!accumulated.trim()) {
          throw new Error('Yapay zeka yanıt üretemedi. Lütfen tekrar deneyin.');
        }

        const latestLocal = readLocalDailyQuota();
        const nextUsed = Math.max(latestLocal.used + 1, streamQuota?.used ?? 0);
        setQuota(writeLocalDailyQuota(nextUsed, streamQuota?.resetDate));

        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: accumulated,
          },
        ]);
        setStreamingText('');
        return;
      }

      const rawText = await response.text();
      let data: {
        reply?: string;
        error?: string;
        quotaExceeded?: boolean;
        quota?: DeviceQuotaStatus;
      } = {};
      try {
        data = JSON.parse(rawText) as {
          reply?: string;
          error?: string;
          quotaExceeded?: boolean;
          quota?: DeviceQuotaStatus;
        };
      } catch {
        // Non-JSON response (e.g. proxy 502/504 or 404)
      }

      if (data.quota && typeof data.quota.used === 'number') {
        const nextUsed = data.quotaExceeded
          ? DAILY_AI_LIMIT
          : Math.max(readLocalDailyQuota().used, data.quota.used);
        setQuota(writeLocalDailyQuota(nextUsed, data.quota.resetDate));
      } else if (response.status === 429 && data.quotaExceeded) {
        setQuota(writeLocalDailyQuota(DAILY_AI_LIMIT));
      }

      if (!response.ok || !data.reply) {
        if (response.status === 404) {
          throw new Error(AI_BUSY_ERROR_MESSAGE);
        }
        if (response.status === 429 || response.status === 503 || response.status === 502 || response.status === 504) {
          throw new Error(data.error || AI_BUSY_ERROR_MESSAGE);
        }
        throw new Error(data.error || AI_BUSY_ERROR_MESSAGE);
      }

      const latestLocal = readLocalDailyQuota();
      const nextUsed = Math.max(latestLocal.used + 1, data.quota?.used ?? 0);
      setQuota(writeLocalDailyQuota(nextUsed, data.quota?.resetDate));

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
        },
      ]);
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Bağlantı hatası oluştu. Lütfen tekrar deneyin.';
      setErrorMsg(msg);
      if (readLocalDailyQuota().remaining > 0) {
        setLastFailedPrompt(trimmed);
      } else {
        setLastFailedPrompt(null);
      }
      setStreamingText('');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  const quickActions = topic
    ? [
        {
          label: 'Bu Konuyu Kısaca Özetle',
          prompt: `${topic.topicTitle} konusunu 8. sınıf LGS düzeyinde kısaca, maddeler halinde ve 1 mini örnekle özetler misin?`,
          icon: Sparkles,
        },
        {
          label: 'Altın Anahtarı Örnekle Açıkla',
          prompt: `Bu konudaki altın anahtarı ("${topic.goldenKey}") somut bir örnekle adım adım açıklar mısın?`,
          icon: Lightbulb,
        },
        {
          label: 'LGS’de Nasıl Çıkar?',
          prompt: `${topic.topicTitle} konusundan LGS sınavında ne tür sorular gelir ve çözerken nelere dikkat etmeliyim?`,
          icon: Target,
        },
      ]
    : [
        {
          label: 'LGS Konularına Nasıl Çalışmalıyım?',
          prompt: '8. sınıf LGS sınavına hazırlanırken dersnotu üzerinden günlük nasıl tekrar ve test planı yapmalıyım?',
          icon: Sparkles,
        },
        {
          label: 'Yeni Nesil Soru Çözme İpuçları',
          prompt: 'LGS yeni nesil soruları daha hızlı anlamak ve çözmek için 4 pratik taktik verir misin?',
          icon: Target,
        },
      ];

  return (
    <>
      {/* Chat Drawer / Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="ai-tutor-drawer"
            role="dialog"
            aria-modal="false"
            aria-label="dersnotu Yapay Zeka Konu Asistanı"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-3 sm:right-6 z-40 w-[calc(100vw-1.5rem)] sm:w-[400px] max-h-[75dvh] rounded-3xl liquid-glass-elevated flex flex-col overflow-hidden origin-bottom-right"
          >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-[var(--glass-border-outer)] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl accent-bg flex items-center justify-center gap-0.5 shadow-sm shrink-0">
                <BookOpen className="w-4 h-4" />
                <span className="font-display font-extrabold text-sm leading-none">?</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                    dersnotu Asistan
                  </span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md accent-soft-bg">
                    AI
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/35">
                    Beta
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] truncate">
                  {topic && subject
                    ? `${subject.shortName} · ${topic.topicTitle}`
                    : 'LGS 8. Sınıf Genel Yardımcı'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setErrorMsg(null);
                  }}
                  title="Sohbeti temizle"
                  aria-label="Sohbeti temizle"
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Asistanı kapat"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Per-Device Daily Question Allowance Strip */}
          <div className="px-4 py-2 border-b border-[var(--glass-border-outer)] flex items-center justify-between gap-3 text-[11px] shrink-0">
            <span className="text-[var(--text-secondary)] font-medium truncate">
              Bu cihaza özel günlük hak
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-16 h-1.5 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    quota.remaining === 0
                      ? 'bg-rose-500'
                      : quota.remaining <= 3
                      ? 'bg-amber-500'
                      : 'accent-bg'
                  }`}
                  style={{ width: `${Math.round((quota.remaining / quota.limit) * 100)}%` }}
                />
              </div>
              <span
                className={`font-bold tabular-nums ${
                  quota.remaining === 0
                    ? 'text-rose-600 dark:text-rose-400'
                    : quota.remaining <= 3
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'accent-text'
                }`}
              >
                {quota.remaining}/{quota.limit} soru
              </span>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px]">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="rounded-2xl liquid-glass-subtle p-3.5 text-xs text-[var(--text-primary)] leading-relaxed">
                  {topic && subject ? (
                    <>
                      Merhaba! Şu an{' '}
                      <strong className="font-semibold text-[var(--text-primary)]">
                        {subject.shortName} — {topic.topicTitle}
                      </strong>{' '}
                      konusundasın. Anlamadığın yeri yazarak sorabilir veya tek dokunuşla kısa
                      özet isteyebilirsin.
                    </>
                  ) : (
                    <>
                      Merhaba! Ben <strong className="font-semibold">dersnotu</strong> çalışma
                      asistanın. Bir konu seçebilir ya da aklına takılan herhangi bir LGS
                      sorusunu aşağıya yazabilirsin.
                    </>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-[var(--text-secondary)] px-0.5">
                    Hızlı Sorular
                  </div>
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={action.label}
                        type="button"
                        disabled={loading || cooldownSec > 0 || quota.remaining <= 0}
                        onClick={() => void sendPrompt(action.prompt)}
                        className="w-full min-h-[42px] px-3 py-2 rounded-xl liquid-glass-subtle hover:border-[var(--accent)] disabled:opacity-45 disabled:cursor-not-allowed text-left text-xs font-semibold text-[var(--text-primary)] flex items-center gap-2 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 accent-text shrink-0" />
                        <span>{action.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                        msg.role === 'user'
                          ? 'accent-bg text-[13px] leading-relaxed shadow-sm'
                          : 'liquid-glass-subtle text-[var(--text-primary)]'
                      }`}
                    >
                      {msg.role === 'user' ? msg.text : renderReplyContent(msg.text)}
                    </div>
                  </div>
                ))}

                {loading && streamingText && (
                  <div className="flex justify-start">
                    <div className="max-w-[88%] rounded-2xl px-3.5 py-2.5 liquid-glass-subtle text-[var(--text-primary)]">
                      {renderReplyContent(streamingText)}
                    </div>
                  </div>
                )}

                {loading && !streamingText && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl liquid-glass-subtle px-3.5 py-2.5 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <Loader2 className="w-3.5 h-3.5 animate-spin accent-text" />
                      <span>Konu özetleniyor...</span>
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div className="rounded-2xl bg-rose-500/12 border border-rose-500/30 p-3 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="space-y-2 flex-1">
                      <p>{errorMsg}</p>
                      {lastFailedPrompt && (
                        <button
                          type="button"
                          disabled={loading || cooldownSec > 0}
                          onClick={() => void sendPrompt(lastFailedPrompt, true)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-semibold hover:bg-rose-700 disabled:opacity-55 transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>{cooldownSec > 0 ? `Bekleyin (${cooldownSec} sn)` : 'Tekrar Dene'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Quick Re-ask strip when chat already has messages */}
          {messages.length > 0 && topic && !loading && quota.remaining > 0 && (
            <div className="px-3.5 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  disabled={loading || cooldownSec > 0}
                  onClick={() => void sendPrompt(action.prompt)}
                  className="px-2.5 py-1 rounded-lg liquid-glass-subtle text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}

          {/* Daily Limit Reached Notice */}
          {quota.remaining <= 0 && (
            <div className="mx-3 mb-2 rounded-xl bg-amber-500/12 border border-amber-500/35 px-3 py-2 text-[11px] font-medium text-amber-800 dark:text-amber-200 shrink-0">
              Bu cihaz için günlük 25 soru hakkın doldu. Yarın saat 00:00’da hakkın yenilenecek.
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-[var(--glass-border-outer)] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading || quota.remaining <= 0}
              placeholder={
                quota.remaining <= 0
                  ? 'Bugünkü 25 soru hakkın doldu...'
                  : cooldownSec > 0
                  ? `Yeni soru için ${cooldownSec} sn bekleyin...`
                  : topic
                  ? `${topic.topicTitle} hakkında sor...`
                  : 'Konu veya soru yaz...'
              }
              className="flex-1 h-11 px-3.5 rounded-xl text-xs sm:text-sm liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)] disabled:opacity-55"
            />
            <button
              type="submit"
              disabled={loading || cooldownSec > 0 || !input.trim() || quota.remaining <= 0}
              aria-label="Soruyu gönder"
              className="w-11 h-11 rounded-xl accent-bg flex items-center justify-center shrink-0 disabled:opacity-45 transition-opacity"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : cooldownSec > 0 ? (
                <span className="text-xs font-bold tabular-nums">{cooldownSec}</span>
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Square Trigger Button: dersnotu logo + ? */}
      <motion.button
        type="button"
        data-tour="ai"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => {
          setIsOpen((prev) => {
            const next = !prev;
            if (next) {
              setTimeout(() => inputRef.current?.focus(), 60);
            }
            return next;
          });
        }}
        aria-label={isOpen ? 'Konu Asistanını Kapat' : 'Konu Özet ve Soru Asistanını Aç'}
        title="dersnotu Yapay Zeka (Beta) — Konuyu Özetle & Soru Sor"
        className="fixed bottom-3.5 right-3.5 sm:bottom-6 sm:right-6 z-40 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl liquid-glass-elevated ambient-accent-glow flex flex-col items-center justify-center gap-0.5 transition-shadow group"
      >
        <div className="flex items-center justify-center gap-1">
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg accent-bg flex items-center justify-center shadow-xs">
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>
          <span className="font-display text-lg sm:text-xl font-black leading-none accent-text drop-shadow-xs">
            ?
          </span>
        </div>
        <span className="text-[9px] font-bold tracking-tight text-[var(--text-primary)] leading-none">
          dersnotu
        </span>
      </motion.button>
    </>
  );
};
