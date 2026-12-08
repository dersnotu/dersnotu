import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { SPEED_READING_STORY } from '../../data/speedReadingStory';

const SPEED_TEST_PASSAGE =
  'Bilimsel keşiflerin çoğu, herkesin sıradan görüp geçtiği ayrıntılara merakla bakan insanların sorularıyla başlar. Örneğin bir bitkinin ışığa doğru yönelmesi ya da su damlasının yaprak üzerinde küre biçimini alması, dikkatli bir gözlemci için doğanın temel yasalarına açılan bir penceredir. Ancak yalnızca merak etmek yeterli değildir; merakın sistemli bir gözlemle, ölçümle ve sınanabilir hipotezlerle birleşmesi gerekir. Deney sonuçları beklentiyi doğrulamasa bile başarısızlık sayılmaz; çünkü yanlışlanan her varsayım, gerçeğe yaklaşan yolu biraz daha netleştirir. Bu nedenle bilim tarihinde sabır ve esneklik, en az parlak fikirler kadar belirleyici bir rol oynamıştır.';

const SPEED_TEST_QUESTIONS = [
  {
    q: 'Metne göre bilimsel keşiflerin başlangıç noktası nedir?',
    options: [
      'Büyük laboratuvarların kurulması',
      'Sıradan görünen ayrıntılara merakla soru sormak',
      'Sadece eski kitapları ezberlemek',
      'Deneyleri her zaman ilk seferde doğru yapmak',
    ],
    correctIndex: 1,
  },
  {
    q: 'Yanlışlanan varsayımların bilimdeki işlevi metinde nasıl açıklanmıştır?',
    options: [
      'Bilim insanını araştırmadan vazgeçirir.',
      'Başarısızlık olarak görülüp gizlenir.',
      'Gerçeğe yaklaşan yolu daha da netleştirir.',
      'Merak duygusunu tamamen ortadan kaldırır.',
    ],
    correctIndex: 2,
  },
];

const STEP_PRESETS = [25, 50, 100, 250, 500, 750, 1000] as const;
const WPM_PRESETS = [160, 220, 300, 420] as const;
const STATS_STORAGE_KEY = 'dersnotu_speed_reading_stats_v1';

interface SpeedReadingStats {
  bestWpm: number;
  lastWpm: number;
  completedSessions: number;
  totalWordsRead: number;
}

const DEFAULT_STATS: SpeedReadingStats = {
  bestWpm: 0,
  lastWpm: 0,
  completedSessions: 0,
  totalWordsRead: 0,
};

const loadStats = (): SpeedReadingStats => {
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as Partial<SpeedReadingStats>;
    return {
      bestWpm: Number(parsed.bestWpm) || 0,
      lastWpm: Number(parsed.lastWpm) || 0,
      completedSessions: Number(parsed.completedSessions) || 0,
      totalWordsRead: Number(parsed.totalWordsRead) || 0,
    };
  } catch {
    return DEFAULT_STATS;
  }
};

const formatDuration = (ms: number): string => {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};

export const SpeedReadingLab: React.FC = () => {
  const [tab, setTab] = useState<'pacer' | 'test'>('pacer');

  // Story words prepared once
  const storyWords = useMemo(
    () => SPEED_READING_STORY.fullText.split(/\s+/).filter(Boolean),
    []
  );

  // Story Pacer & Step State
  const [targetWpm, setTargetWpm] = useState(240);
  const [blockSize, setBlockSize] = useState<1 | 2 | 3 | 4>(4);
  const [stepCount, setStepCount] = useState<number>(100);
  const [stepInput, setStepInput] = useState<string>('100');
  const [running, setRunning] = useState(false);
  const [chunkIdx, setChunkIdx] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [showFullStory, setShowFullStory] = useState(false);
  const [orpEnabled, setOrpEnabled] = useState(true);
  const [stats, setStats] = useState<SpeedReadingStats>(() => loadStats());

  const renderOrpText = (text: string) => {
    if (!orpEnabled) return <span>{text}</span>;
    const words = text.split(/\s+/);
    return words.map((w, wIdx) => {
      if (!w) return <span key={wIdx}> </span>;
      const orpIdx = Math.max(0, Math.min(w.length - 1, Math.floor((w.length - 1) * 0.35)));
      const prefix = w.slice(0, orpIdx);
      const orpChar = w[orpIdx];
      const suffix = w.slice(orpIdx + 1);
      return (
        <span key={wIdx} className="inline-block whitespace-nowrap mx-1">
          <span>{prefix}</span>
          <span className="accent-text font-extrabold underline decoration-2 decoration-[var(--accent)]">{orpChar}</span>
          <span>{suffix}</span>
        </span>
      );
    });
  };

  const chunkIdxRef = useRef(chunkIdx);
  chunkIdxRef.current = chunkIdx;

  const elapsedMsRef = useRef(elapsedMs);
  elapsedMsRef.current = elapsedMs;

  // Build exactly `stepCount` steps (1..1000) of `blockSize` words from the full story
  const chunks = useMemo(() => {
    const safeSteps = Math.min(1000, Math.max(1, stepCount));
    const totalWords = storyWords.length;
    if (totalWords === 0) return [''];
    const out: string[] = [];
    for (let s = 0; s < safeSteps; s += 1) {
      const start = s * blockSize;
      const sliceWords: string[] = [];
      for (let k = 0; k < blockSize; k += 1) {
        sliceWords.push(storyWords[(start + k) % totalWords]);
      }
      out.push(sliceWords.join(' '));
    }
    return out;
  }, [storyWords, stepCount, blockSize]);

  const recordCompletedRun = useCallback(
    (wordsCovered: number, durationMs: number) => {
      const secs = Math.max(1, durationMs / 1000);
      const realized = Math.round((wordsCovered / secs) * 60);
      setStats((prev) => {
        const next: SpeedReadingStats = {
          bestWpm: Math.max(prev.bestWpm, realized),
          lastWpm: realized,
          completedSessions: prev.completedSessions + 1,
          totalWordsRead: prev.totalWordsRead + wordsCovered,
        };
        try {
          window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
        return next;
      });
    },
    []
  );

  // Elapsed reading clock while running
  useEffect(() => {
    if (!running) return;
    let lastTick = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const delta = now - lastTick;
      lastTick = now;
      setElapsedMs((prev) => prev + delta);
    }, 150);
    return () => window.clearInterval(id);
  }, [running]);

  // Step pacing timer
  useEffect(() => {
    if (!running) return;
    const msPerChunk = Math.max(110, Math.round((blockSize / targetWpm) * 60 * 1000));
    const timer = window.setInterval(() => {
      const next = chunkIdxRef.current + 1;
      if (next >= chunks.length) {
        chunkIdxRef.current = chunks.length - 1;
        setChunkIdx(chunks.length - 1);
        setRunning(false);
        setSessionCompleted(true);
        recordCompletedRun(chunks.length * blockSize, elapsedMsRef.current + msPerChunk);
        return;
      }
      chunkIdxRef.current = next;
      setChunkIdx(next);
    }, msPerChunk);
    return () => window.clearInterval(timer);
  }, [running, targetWpm, blockSize, chunks.length, recordCompletedRun]);

  // Spacebar play/pause convenience when on pacer tab
  useEffect(() => {
    if (tab !== 'pacer') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'BUTTON' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      if (sessionCompleted) {
        setChunkIdx(0);
        setElapsedMs(0);
        setSessionCompleted(false);
        setRunning(true);
      } else {
        setRunning((r) => !r);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tab, sessionCompleted]);

  const applyStepCount = (val: number) => {
    const clamped = Math.min(1000, Math.max(1, Math.round(val)));
    setStepCount(clamped);
    setStepInput(String(clamped));
    setChunkIdx(0);
    setElapsedMs(0);
    setSessionCompleted(false);
    setRunning(false);
  };

  const handleToggleRun = () => {
    if (sessionCompleted) {
      setChunkIdx(0);
      setElapsedMs(0);
      setSessionCompleted(false);
      setRunning(true);
      return;
    }
    setRunning((r) => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setChunkIdx(0);
    setElapsedMs(0);
    setSessionCompleted(false);
  };

  const handlePrevStep = () => {
    setRunning(false);
    setSessionCompleted(false);
    setChunkIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNextStep = () => {
    setRunning(false);
    setChunkIdx((prev) => {
      if (prev + 1 >= chunks.length) {
        setSessionCompleted(true);
        return chunks.length - 1;
      }
      return prev + 1;
    });
  };

  const totalPlannedWords = chunks.length * blockSize;
  const wordsRead = Math.min(totalPlannedWords, (chunkIdx + 1) * blockSize);
  const progressPct = Math.round(((chunkIdx + 1) / chunks.length) * 100);
  const elapsedSec = elapsedMs / 1000;
  const realizedWpm =
    elapsedSec >= 1 ? Math.round((wordsRead / elapsedSec) * 60) : targetWpm;
  const remainingWords = Math.max(0, totalPlannedWords - wordsRead);
  const estRemainingSec = Math.round((remainingWords / Math.max(60, targetWpm)) * 60);

  // 1-Minute Comprehension Test State
  const [testPhase, setTestPhase] = useState<'ready' | 'reading' | 'quiz' | 'done'>('ready');
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [readSeconds, setReadSeconds] = useState(0);
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});

  const wordCount = useMemo(
    () => SPEED_TEST_PASSAGE.split(/\s+/).filter(Boolean).length,
    []
  );

  useEffect(() => {
    if (testPhase !== 'reading') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setReadSeconds(60);
          setTestPhase('quiz');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [testPhase]);

  const finishReadingEarly = () => {
    const spent = Math.max(5, 60 - secondsLeft);
    setReadSeconds(spent);
    setTestPhase('quiz');
  };

  const correctAnsCount = SPEED_TEST_QUESTIONS.filter(
    (q, i) => testAnswers[i] === q.correctIndex
  ).length;
  const measuredWpm = readSeconds > 0 ? Math.round((wordCount / readSeconds) * 60) : 0;
  const comprehensionPct = Math.round((correctAnsCount / SPEED_TEST_QUESTIONS.length) * 100);
  const effectiveWpm = Math.round(measuredWpm * (comprehensionPct / 100));

  return (
    <div className="space-y-5">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            Hızlı Okuma &amp; WPM Egzersizleri
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Tam hikâye metnini 1.000 adıma kadar böl, göz sıçramalarını hızlandır ve okuma hızını canlı takip et.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] gap-1">
          <button
            type="button"
            onClick={() => setTab('pacer')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              tab === 'pacer' ? 'accent-bg' : 'text-[var(--text-primary)]'
            }`}
          >
            Hikâye &amp; Adımlı Okuma
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setTab('test');
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              tab === 'test' ? 'accent-bg' : 'text-[var(--text-primary)]'
            }`}
          >
            1 Dakikalık Anlama Testi
          </button>
        </div>
      </div>

      {tab === 'pacer' ? (
        <div className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5 border border-[var(--glass-border-outer)] animate-glass-enter">
          {/* Story Info Banner */}
          <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl accent-soft-bg border border-[var(--accent)]/30 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 accent-text" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                    {SPEED_READING_STORY.title}
                  </h3>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg accent-soft-bg accent-text border border-[var(--accent)]/30 tabular-nums">
                    {storyWords.length.toLocaleString('tr-TR')} Kelimelik Tam Hikâye
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  {SPEED_READING_STORY.subtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowFullStory((s) => !s)}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold liquid-glass border border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]/40 transition-colors"
            >
              <span>{showFullStory ? 'Tam Hikâyeyi Gizle' : 'Tam Hikâyeyi Oku'}</span>
              {showFullStory ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Collapsible Full Story Panel */}
          {showFullStory && (
            <div className="rounded-2xl liquid-glass-subtle p-4 sm:p-5 border border-[var(--glass-border-outer)] max-h-72 overflow-y-auto space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)] pb-2 border-b border-[var(--glass-border-outer)]">
                <span>Tam Hikâye Metni ({SPEED_READING_STORY.paragraphs.length} Paragraf)</span>
                <span className="tabular-nums">{storyWords.length.toLocaleString('tr-TR')} Kelime</span>
              </div>
              <div className="space-y-3 text-xs sm:text-sm leading-6 text-[var(--text-primary)]">
                {SPEED_READING_STORY.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}

          {/* Controls Grid: Target Speed + Block Size + Step Count (up to 1000) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Target WPM */}
            <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-primary)]">
                <span>Hedef Okuma Hızı</span>
                <span className="accent-text tabular-nums">{targetWpm} kelime / dk</span>
              </div>
              <input
                type="range"
                min={120}
                max={600}
                step={20}
                value={targetWpm}
                onChange={(e) => setTargetWpm(Number(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
              <div className="grid grid-cols-4 gap-1.5">
                {WPM_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTargetWpm(preset)}
                    className={`py-1.5 rounded-lg text-[11px] font-bold border transition-colors tabular-nums ${
                      targetWpm === preset
                        ? 'accent-bg border-transparent'
                        : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-primary)]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Words per Step */}
            <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-primary)]">
                <span>Adım Başına Kelime</span>
                <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                  Blok Genişliği
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {([1, 2, 3, 4] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setBlockSize(sz);
                      setChunkIdx(0);
                      setElapsedMs(0);
                      setSessionCompleted(false);
                      setRunning(false);
                    }}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                      blockSize === sz
                        ? 'accent-bg border-transparent'
                        : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-primary)]'
                    }`}
                  >
                    {sz} Kelime
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)]">
                4 kelimelik okumalarda dahi <strong className="text-[var(--text-primary)]">1.000 adıma</strong> kadar tam hikâye desteği aktiftir.
              </p>
            </div>

            {/* Step Count up to 1000 */}
            <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-primary)]">
                <span>Adım Sayısı (1 – 1.000)</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={1000}
                    value={stepInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setStepInput(raw);
                      const parsed = Number(raw);
                      if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 1000) {
                        setStepCount(Math.round(parsed));
                        setChunkIdx(0);
                        setElapsedMs(0);
                        setSessionCompleted(false);
                        setRunning(false);
                      }
                    }}
                    onBlur={() => {
                      const parsed = Number(stepInput);
                      applyStepCount(Number.isNaN(parsed) ? stepCount : parsed);
                    }}
                    className="w-20 px-2.5 py-1 rounded-lg text-xs font-bold text-right tabular-nums liquid-glass border border-[var(--glass-border-outer)] text-[var(--text-primary)] [color-scheme:light] dark:[color-scheme:dark] focus:outline-none focus:border-[var(--accent)]"
                    aria-label="Adım sayısı"
                  />
                  <span className="text-[11px] text-[var(--text-secondary)]">Adım</span>
                </div>
              </div>

              <input
                type="range"
                min={10}
                max={1000}
                step={10}
                value={Math.max(10, Math.min(1000, stepCount))}
                onChange={(e) => applyStepCount(Number(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />

              <div className="flex flex-wrap gap-1.5">
                {STEP_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => applyStepCount(preset)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors tabular-nums ${
                      stepCount === preset
                        ? 'accent-bg border-transparent'
                        : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-primary)]'
                    }`}
                  >
                    {preset.toLocaleString('tr-TR')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Reading Speed Telemetry Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)]">
              <div className="text-[11px] text-[var(--text-secondary)] font-semibold">
                Adım Konumu
              </div>
              <div className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5">
                {(chunkIdx + 1).toLocaleString('tr-TR')} / {chunks.length.toLocaleString('tr-TR')}
              </div>
              <div className="text-[11px] accent-text font-bold tabular-nums">
                %{progressPct} tamamlandı
              </div>
            </div>

            <div className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)]">
              <div className="text-[11px] text-[var(--text-secondary)] font-semibold">
                Okunan Kelime
              </div>
              <div className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5">
                {wordsRead.toLocaleString('tr-TR')} / {totalPlannedWords.toLocaleString('tr-TR')}
              </div>
              <div className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                Adım başı {blockSize} kelime
              </div>
            </div>

            <div className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)]">
              <div className="text-[11px] text-[var(--text-secondary)] font-semibold flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>Okuma Süresi</span>
              </div>
              <div className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5">
                {formatDuration(elapsedMs)}
              </div>
              <div className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                Tahmini kalan: {formatDuration(estRemainingSec * 1000)}
              </div>
            </div>

            <div className="rounded-2xl accent-soft-bg p-3.5 border border-[var(--accent)]/40">
              <div className="text-[11px] text-[var(--text-primary)] font-bold flex items-center gap-1">
                <Gauge className="w-3.5 h-3.5 accent-text" />
                <span>Okuma Hızı Takibi</span>
              </div>
              <div className="text-base sm:text-lg font-extrabold accent-text tabular-nums mt-0.5">
                {realizedWpm} WPM
              </div>
              <div className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                Hedef: {targetWpm} kelime/dk
              </div>
            </div>
          </div>

          {/* Focal Reading Stage */}
          <div className="rounded-3xl liquid-glass-subtle border border-[var(--accent)]/40 min-h-[168px] flex flex-col items-center justify-center p-6 text-center space-y-3">
            <div className="flex flex-wrap items-center justify-between w-full max-w-2xl px-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] tabular-nums">
                Adım {chunkIdx + 1} · {SPEED_READING_STORY.title}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-[var(--text-secondary)]">ORP Odak Vurgusu</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={orpEnabled}
                  onClick={() => setOrpEnabled((v) => !v)}
                  className={`w-9 h-5 rounded-full transition-colors p-0.5 ${orpEnabled ? 'accent-bg' : 'bg-black/20 dark:bg-white/25'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${orpEnabled ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
              </div>
            </div>
            <span className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-snug max-w-2xl">
              {renderOrpText(chunks[chunkIdx] ?? chunks[0])}
            </span>
            {/* Step progress bar */}
            <div className="w-full max-w-md pt-2 space-y-1.5">
              <div className="h-2 w-full rounded-full liquid-glass border border-[var(--glass-border-outer)] overflow-hidden">
                <div
                  className="h-full accent-bg transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Completion Banner */}
          {sessionCompleted && (
            <div className="rounded-2xl accent-soft-bg border border-[var(--accent)]/40 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                    {chunks.length.toLocaleString('tr-TR')} adımlık hikâye okuması tamamlandı!
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] tabular-nums">
                    Toplam {totalPlannedWords.toLocaleString('tr-TR')} kelime · Süre:{' '}
                    {formatDuration(elapsedMs)} · Ortalama Hız: {realizedWpm} WPM
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleToggleRun}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold accent-bg"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Yeniden Başlat</span>
              </button>
            </div>
          )}

          {/* Action Controls & Personal Tracking Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 accent-text" />
                <span>
                  En Yüksek:{' '}
                  <strong className="text-[var(--text-primary)] tabular-nums">
                    {stats.bestWpm > 0 ? `${stats.bestWpm} WPM` : '—'}
                  </strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 accent-text" />
                <span>
                  Son Seans:{' '}
                  <strong className="text-[var(--text-primary)] tabular-nums">
                    {stats.lastWpm > 0 ? `${stats.lastWpm} WPM` : '—'}
                  </strong>
                </span>
              </span>
              <span className="tabular-nums">
                Tamamlanan Seans:{' '}
                <strong className="text-[var(--text-primary)]">{stats.completedSessions}</strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={chunkIdx === 0}
                className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] disabled:opacity-40"
                title="Önceki Adım"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Önceki</span>
              </button>

              <button
                type="button"
                onClick={handleNextStep}
                disabled={chunkIdx >= chunks.length - 1 && sessionCompleted}
                className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] disabled:opacity-40"
                title="Sonraki Adım"
              >
                <span className="hidden sm:inline">Sonraki</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Başa Al</span>
              </button>

              <button
                type="button"
                onClick={handleToggleRun}
                className="min-h-[40px] inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold accent-bg"
              >
                {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>
                  {running ? 'Durdur' : sessionCompleted ? 'Baştan Başlat' : 'Akışı Başlat'}
                </span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5 border border-[var(--glass-border-outer)]">
          {testPhase === 'ready' && (
            <div className="text-center space-y-4 py-4">
              <Gauge className="w-10 h-10 accent-text mx-auto" />
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                1 Dakikalık Hız &amp; Anlama Ölçümü ({wordCount} Kelime)
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
                Başlat butonuna bastığında 60 saniyelik sayaç başlar. Metni okuyup bitirdiğinde
                &ldquo;Okumayı Bitirdim&rdquo; butonuna basarak anlama sorularını yanıtla.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSecondsLeft(60);
                  setReadSeconds(0);
                  setTestAnswers({});
                  setTestPhase('reading');
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Ölçümü Başlat</span>
              </button>
            </div>
          )}

          {testPhase === 'reading' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[var(--text-secondary)]">{wordCount} Kelimelik Metin</span>
                <span className="accent-text tabular-nums text-sm">Kalan: {secondsLeft} sn</span>
              </div>
              <div className="rounded-2xl liquid-glass-subtle p-5 text-sm sm:text-base leading-7 text-[var(--text-primary)] border border-[var(--glass-border-outer)]">
                {SPEED_TEST_PASSAGE}
              </div>
              <button
                type="button"
                onClick={finishReadingEarly}
                className="w-full min-h-[44px] rounded-xl text-xs sm:text-sm font-bold accent-bg"
              >
                Okumayı Bitirdim · Sorulara Geç
              </button>
            </div>
          )}

          {testPhase === 'quiz' && (
            <div className="space-y-4">
              <div className="text-xs font-bold accent-text">
                Okuma Süren: {readSeconds} sn · Tahmini Hız: {measuredWpm} kelime/dk
              </div>
              {SPEED_TEST_QUESTIONS.map((item, qIdx) => (
                <div
                  key={qIdx}
                  className="rounded-2xl liquid-glass-subtle p-4 space-y-2.5 border border-[var(--glass-border-outer)]"
                >
                  <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                    {qIdx + 1}. {item.q}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setTestAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                        }
                        className={`text-left px-3 py-2 rounded-xl text-xs border ${
                          testAnswers[qIdx] === oIdx
                            ? 'accent-bg border-transparent font-bold'
                            : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-primary)]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="button"
                disabled={Object.keys(testAnswers).length < SPEED_TEST_QUESTIONS.length}
                onClick={() => setTestPhase('done')}
                className="w-full min-h-[44px] rounded-xl text-xs sm:text-sm font-bold accent-bg disabled:opacity-45"
              >
                Sonucu Hesapla
              </button>
            </div>
          )}

          {testPhase === 'done' && (
            <div className="space-y-4 text-center py-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
                <div className="rounded-2xl liquid-glass-subtle p-3 border border-[var(--glass-border-outer)]">
                  <div className="text-[11px] text-[var(--text-secondary)]">Okuma Hızı</div>
                  <div className="text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                    {measuredWpm} WPM
                  </div>
                </div>
                <div className="rounded-2xl liquid-glass-subtle p-3 border border-[var(--glass-border-outer)]">
                  <div className="text-[11px] text-[var(--text-secondary)]">Anlama Oranı</div>
                  <div className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    %{comprehensionPct}
                  </div>
                </div>
                <div className="rounded-2xl accent-soft-bg p-3 border border-[var(--accent)]/40">
                  <div className="text-[11px] font-bold text-[var(--text-primary)]">
                    Etkili Hız
                  </div>
                  <div className="text-lg font-extrabold accent-text tabular-nums">
                    {effectiveWpm} WPM
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTestPhase('ready')}
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold accent-bg"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tekrar Dene</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
