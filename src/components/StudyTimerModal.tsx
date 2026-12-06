import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Timer,
  X,
} from 'lucide-react';
import { playTimerChime, stopTimerChime, TimerSoundId } from '../utils/timerSounds';

export { playTimerChime, stopTimerChime };
export type { TimerSoundId };

export type TimerMode = 'countdown' | 'stopwatch';

export interface StudyTimerState {
  mode: TimerMode;
  presetMinutes: number;
  secondsLeft: number;
  elapsedSeconds: number;
  isRunning: boolean;
  soundEnabled: boolean;
  todayFocusedMinutes: number;
  justFinished: boolean;
}

const PRESET_OPTIONS = [
  { label: '15 dk', minutes: 15, desc: 'Hızlı Tekrar' },
  { label: '25 dk', minutes: 25, desc: 'Pomodoro' },
  { label: '40 dk', minutes: 40, desc: 'LGS Etüt' },
  { label: '50 dk', minutes: 50, desc: 'Tam Odak' },
  { label: '5 dk', minutes: 5, desc: 'Kısa Mola' },
];

export function formatTimerClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface StudyTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  timer: StudyTimerState;
  onSelectMode: (mode: TimerMode) => void;
  onSelectPreset: (minutes: number) => void;
  onToggleRun: () => void;
  onReset: () => void;
  onToggleSound: () => void;
  onDismissFinished: () => void;
}

export const StudyTimerModal: React.FC<StudyTimerModalProps> = ({
  isOpen,
  onClose,
  timer,
  onSelectMode,
  onSelectPreset,
  onToggleRun,
  onReset,
  onToggleSound,
  onDismissFinished,
}) => {
  const [customMinutes, setCustomMinutes] = useState(String(timer.presetMinutes));

  useEffect(() => {
    setCustomMinutes(String(timer.presetMinutes));
  }, [timer.presetMinutes]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const totalPresetSeconds = Math.max(60, timer.presetMinutes * 60);
  const progressRatio =
    timer.mode === 'countdown'
      ? Math.min(1, Math.max(0, (totalPresetSeconds - timer.secondsLeft) / totalPresetSeconds))
      : Math.min(1, (timer.elapsedSeconds % 3600) / 3600);

  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progressRatio);

  const displayedSeconds =
    timer.mode === 'countdown' ? timer.secondsLeft : timer.elapsedSeconds;

  const handleApplyCustomMinutes = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Math.min(180, Math.max(1, Math.round(Number(customMinutes) || 25)));
    setCustomMinutes(String(parsed));
    onSelectPreset(parsed);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-start justify-center sm:justify-end p-0 sm:p-6 bg-slate-900/[0.04] dark:bg-black/20"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="study-timer-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 sm:mt-14 w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl liquid-glass-panel shadow-2xl p-5 space-y-5 max-h-[90dvh] overflow-y-auto"
          >
            {/* Mobile grab handle */}
            <div className="sm:hidden w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto -mt-1" />

            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[var(--glass-border-outer)]">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl accent-soft-bg flex items-center justify-center shrink-0">
                  <Timer className="w-4 h-4" />
                </span>
                <div>
                  <h2
                    id="study-timer-title"
                    className="font-display text-base font-bold text-[var(--text-primary)]"
                  >
                    Çalışma Zamanlayıcısı
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                    Bugün odaklanılan: {timer.todayFocusedMinutes} dk
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onToggleSound}
                  title={timer.soundEnabled ? 'Bitiş sesini kapat' : 'Bitiş sesini aç'}
                  aria-label={timer.soundEnabled ? 'Bitiş sesini kapat' : 'Bitiş sesini aç'}
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  {timer.soundEnabled ? (
                    <Bell className="w-4 h-4 accent-text" />
                  ) : (
                    <BellOff className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Zamanlayıcıyı kapat"
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl liquid-glass-subtle">
              <button
                type="button"
                onClick={() => onSelectMode('countdown')}
                className={`min-h-[38px] flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-all ${
                  timer.mode === 'countdown'
                    ? 'glass-active-pill shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                <span>Geri Sayım</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectMode('stopwatch')}
                className={`min-h-[38px] flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-all ${
                  timer.mode === 'stopwatch'
                    ? 'glass-active-pill shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Kronometre</span>
              </button>
            </div>

            {/* Circular Liquid Glass Dial */}
            <div className="flex flex-col items-center justify-center py-2">
              <div className="relative w-48 h-48 flex items-center justify-center rounded-full liquid-glass-subtle">
                <svg className="w-44 h-44 -rotate-90" viewBox="0 0 180 180">
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-200/60 dark:text-white/10"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-math text-4xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
                    {formatTimerClock(displayedSeconds)}
                  </span>
                  <span className="text-[11px] font-medium text-[var(--text-secondary)] mt-1">
                    {timer.justFinished
                      ? 'Süre tamamlandı!'
                      : timer.isRunning
                        ? timer.mode === 'countdown'
                          ? 'Odaklanma sürüyor'
                          : 'Süre sayılıyor'
                        : 'Hazır'}
                  </span>
                </div>
              </div>
            </div>

            {/* Completion Notice */}
            {timer.justFinished && (
              <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/30 p-3 flex items-center justify-between gap-2 text-xs text-emerald-700 dark:text-emerald-300">
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Harika! Çalışma süren tamamlandı.</span>
                </div>
                <button
                  type="button"
                  onClick={onDismissFinished}
                  className="text-[11px] font-semibold underline shrink-0"
                >
                  Tamam
                </button>
              </div>
            )}

            {/* Controls */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onToggleRun}
                className="min-h-[46px] flex items-center justify-center gap-2 rounded-xl text-sm font-semibold accent-bg hover:opacity-95 transition-opacity shadow-sm"
              >
                {timer.isRunning ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>Duraklat</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Başlat</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onReset}
                className="min-h-[46px] flex items-center justify-center gap-2 rounded-xl text-sm font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Sıfırla</span>
              </button>
            </div>

            {/* Presets & Custom Input (Countdown mode) */}
            {timer.mode === 'countdown' && (
              <div className="space-y-3 pt-2 border-t border-[var(--glass-border-outer)]">
                <div className="text-xs font-semibold text-[var(--text-primary)]">
                  Hazır Çalışma Süreleri
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {PRESET_OPTIONS.map((opt) => {
                    const active = timer.presetMinutes === opt.minutes;
                    return (
                      <button
                        key={opt.minutes}
                        type="button"
                        onClick={() => onSelectPreset(opt.minutes)}
                        className={`min-h-[48px] px-2 py-1.5 rounded-xl text-center transition-all border ${
                          active
                            ? 'accent-bg border-transparent font-bold shadow-xs'
                            : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                        }`}
                      >
                        <div className="text-xs font-bold tabular-nums">{opt.label}</div>
                        <div className="text-[10px] opacity-85 truncate">{opt.desc}</div>
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleApplyCustomMinutes} className="flex items-center gap-2">
                  <label className="text-xs text-[var(--text-secondary)] whitespace-nowrap">
                    Özel dakika:
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(e.target.value)}
                    className="w-20 h-10 px-3 rounded-xl text-xs font-math tabular-nums liquid-glass-subtle text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] px-3.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                  >
                    Ayarla
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface TimerDynamicIslandProps {
  visible: boolean;
  presetMinutes: number;
  onClose: () => void;
}

export const TimerDynamicIsland: React.FC<TimerDynamicIslandProps> = ({
  visible,
  presetMinutes,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-20 sm:hidden inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
          <motion.div
            key="timer-dynamic-island"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 48, scale: 0.72 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.78 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.85 }}
            className="pointer-events-auto w-full max-w-sm rounded-[28px] liquid-glass-elevated ambient-accent-glow px-4 py-3 flex items-center justify-between gap-3 border border-[var(--accent)]/45"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-full accent-bg flex items-center justify-center shrink-0 shadow-sm">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-[var(--text-primary)] leading-tight">
                  Süre Doldu!
                </div>
                <div className="text-xs text-[var(--text-secondary)] truncate tabular-nums">
                  {presetMinutes} dk odaklanma tamamlandı
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] px-4 py-1.5 rounded-full text-xs font-bold accent-bg hover:opacity-95 transition-opacity shrink-0"
            >
              Kapat
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
