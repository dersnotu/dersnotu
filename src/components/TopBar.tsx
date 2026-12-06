import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Home,
  Info,
  Maximize2,
  Menu,
  Minimize2,
  PenTool,
  Search,
  Settings,
  Timer,
  X,
} from 'lucide-react';
import { searchCurriculum, getSubjectInfo } from '../data/curriculum';
import { TopicUnit } from '../types/curriculum';
import { PomodoroPlayer } from './PomodoroPlayer';

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectTopic: (topic: TopicUnit) => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenSettings: () => void;
  onOpenAbout: () => void;
  onOpenTimer: () => void;
  onOpenWhiteboard: () => void;
  studyScheduleOpen?: boolean;
  onOpenStudySchedule: () => void;
  timerRunning: boolean;
  timerHasActiveTime: boolean;
  timerFinished: boolean;
  onDismissTimerFinished: () => void;
  timerDisplay: string;
  onGoHome: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  searchQuery,
  onSearchChange,
  onSelectTopic,
  sidebarOpen,
  onToggleSidebar,
  onOpenSettings,
  onOpenAbout,
  onOpenTimer,
  onOpenWhiteboard,
  studyScheduleOpen,
  onOpenStudySchedule,
  timerRunning,
  timerHasActiveTime,
  timerFinished,
  onDismissTimerFinished,
  timerDisplay,
  onGoHome,
}) => {
  const [focused, setFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const results = searchQuery.trim() ? searchCurriculum(searchQuery).slice(0, 8) : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktop = containerRef.current?.contains(target);
      const inMobile = mobileContainerRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setFocused(false);
      }
    };
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (window.innerWidth < 640) {
          setMobileSearchOpen(true);
          setTimeout(() => mobileInputRef.current?.focus(), 40);
        } else {
          inputRef.current?.focus();
        }
      }
    };
    const syncFullscreen = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      setIsFullscreen(Boolean(document.fullscreenElement || doc.webkitFullscreenElement));
    };
    syncFullscreen();
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    window.addEventListener('keydown', handleShortcut);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  const handleToggleFullscreen = async () => {
    try {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
        webkitExitFullscreen?: () => Promise<void> | void;
      };
      const el = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
      };
      const activeEl = document.fullscreenElement || doc.webkitFullscreenElement;
      if (!activeEl) {
        if (el.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
          await el.webkitRequestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      }
    } catch {
      // ignore unsupported/blocked fullscreen requests
    }
  };

  const renderSearchDropdown = () => {
    if (!focused || searchQuery.trim().length === 0) return null;
    return (
      <div className="absolute left-0 right-0 mt-2 rounded-2xl liquid-glass-elevated overflow-hidden z-50">
        {results.length > 0 ? (
          <div className="divide-y divide-slate-200/60 dark:divide-white/10 max-h-80 overflow-y-auto">
            {results.map((item) => {
              const subj = getSubjectInfo(item.subjectId);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTopic(item);
                    setFocused(false);
                    setMobileSearchOpen(false);
                  }}
                  className="w-full px-4 py-3 min-h-[48px] text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[var(--text-secondary)] truncate">
                      {subj.shortName} · {item.unitTitle}
                    </div>
                    <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {item.topicTitle}
                    </div>
                  </div>
                  <span className="text-xs font-semibold accent-text whitespace-nowrap shrink-0">
                    Konuya Git →
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="px-4 py-6 text-center text-sm text-[var(--text-secondary)]">
            "{searchQuery}" için eşleşen konu veya kavram bulunamadı.
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.06] dark:border-white/[0.08] bg-transparent glass-blur">
      <div className="max-w-[1440px] mx-auto px-2 sm:px-5 lg:px-6 h-14 sm:h-16 flex items-center justify-between gap-1 sm:gap-4 lg:gap-6">
        {/* Left: Unified 3-bar Drawer Toggle + Brand Icon (PC hover reveals dersnotu · Tüm Dersler) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 min-w-0">
          <button
            type="button"
            data-tour="mobile-menu"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? 'Sol paneli kapat' : 'Ünite ve filtre panelini aç'}
            title={sidebarOpen ? 'Sol Paneli Kapat' : 'Ünite ve Filtre Panelini Aç'}
            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center glass-control border transition-colors shrink-0 ${
              sidebarOpen
                ? 'accent-bg border-transparent shadow-sm'
                : 'bg-black/[0.04] dark:bg-white/[0.06] border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            type="button"
            data-tour="logo"
            onClick={onGoHome}
            title="Ana Sayfaya Dön"
            aria-label="dersnotu — Ana Sayfaya Dön"
            className="flex items-center text-left group whitespace-nowrap shrink-0 min-h-[36px] sm:min-h-[40px] rounded-xl"
          >
            <span className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
              <span className="absolute inset-0 rounded-xl accent-bg transition-all duration-300 group-hover:opacity-0 group-hover:scale-90 flex items-center justify-center shadow-sm">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span
                className="absolute inset-0 rounded-xl flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-[cubic-bezier(0.22,1.4,0.36,1)] border border-white/25 dark:border-white/20 shadow-[0_0_20px_-4px_var(--accent-glow)]"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
              >
                <Home className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
            </span>
            <span className="hidden lg:grid grid-cols-[0fr] group-hover:grid-cols-[1fr] transition-[grid-template-columns] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden">
              <span className="min-w-0 flex items-center gap-1.5 pl-2.5 pr-1 -translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                <span className="font-display font-bold text-base text-[var(--text-primary)] tracking-tight">
                  dersnotu
                </span>
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  · Tüm Dersler
                </span>
              </span>
            </span>
          </button>
        </div>

        {/* Center: Desktop/Tablet Search Bar */}
        <div ref={containerRef} data-tour="search" className="hidden sm:block relative flex-1 max-w-xl">
          <div
            data-glow-box="true"
            className="relative flex items-center rounded-xl no-hover-scale bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.12] focus-within:border-[var(--accent)] transition-colors"
          >
            <Search className="w-4 h-4 text-[var(--text-secondary)] opacity-75 absolute left-3.5 pointer-events-none z-10" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onFocus={() => setFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setFocused(true);
              }}
              placeholder="Ara: konu, kavram, formül, test..."
              className="w-full h-10 pl-10 pr-14 rounded-xl text-sm bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Aramayı temizle"
                className="capsule-inner-btn absolute right-2.5 p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-math text-[var(--text-secondary)] border border-black/15 dark:border-white/20 absolute right-3 pointer-events-none">
                ⌘K
              </span>
            )}
          </div>
          {renderSearchDropdown()}
        </div>

        {/* Right: Utility Controls, Mobile Search Toggle, Pomodoro, Timer, Hakkımızda & Settings */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            data-tour="mobile-search"
            onClick={() => {
              const next = !mobileSearchOpen;
              setMobileSearchOpen(next);
              if (next) {
                setFocused(true);
                setTimeout(() => mobileInputRef.current?.focus(), 40);
              }
            }}
            aria-label="Konu veya test ara"
            className={`sm:hidden w-8 h-8 rounded-xl flex items-center justify-center transition-colors border glass-control ${
              mobileSearchOpen
                ? 'accent-bg border-transparent shadow-sm'
                : 'bg-black/[0.04] dark:bg-white/[0.06] border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)]'
            }`}
          >
            {mobileSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <button
            type="button"
            data-tour="whiteboard"
            onClick={onOpenWhiteboard}
            aria-label="Tahta Modu"
            title="Tahta Modu (Çizim & İşlem)"
            className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl glass-control bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            <PenTool className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-tour="study-schedule"
            onClick={onOpenStudySchedule}
            aria-label="Ders Programı"
            title="Etkileşimli Ders Programı"
            className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl glass-control border transition-colors shrink-0 ${
              studyScheduleOpen
                ? 'accent-bg border-transparent shadow-sm'
                : 'bg-black/[0.04] dark:bg-white/[0.06] border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
              <path d="M9 15l2 2 4-4" />
            </svg>
          </button>

          <PomodoroPlayer />

          <div
            data-tour="timer"
            data-glow-box="true"
            className={`relative flex items-center h-8 sm:h-10 rounded-xl shrink-0 border glass-control overflow-hidden ${
              timerFinished
                ? 'border-rose-500/80 bg-rose-500/15 shadow-[0_0_20px_-4px_rgba(244,63,94,0.55)]'
                : timerRunning
                ? 'accent-soft-bg border-[var(--accent)]/60 shadow-[0_0_18px_-6px_var(--accent-glow)]'
                : 'bg-black/[0.04] dark:bg-white/[0.06] border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            <button
              type="button"
              onClick={onOpenTimer}
              aria-label={
                timerFinished
                  ? 'Süre doldu - Zamanlayıcıyı aç'
                  : timerHasActiveTime
                  ? `Çalışma Zamanlayıcısı (${timerDisplay})`
                  : 'Çalışma Zamanlayıcısı'
              }
              title={
                timerFinished
                  ? 'Süre doldu!'
                  : timerHasActiveTime
                  ? `Çalışma Zamanlayıcısı · ${timerDisplay}`
                  : 'Çalışma Zamanlayıcısı (Pomodoro / Kronometre)'
              }
              className={`capsule-inner-btn rounded-[11px] flex items-center justify-center h-full shrink-0 ${
                timerHasActiveTime && !timerFinished ? 'px-2 sm:px-3' : 'w-[30px] sm:w-[38px]'
              }`}
            >
              <Timer
                className={`w-4 h-4 shrink-0 ${
                  timerFinished
                    ? 'text-rose-500 dark:text-rose-400'
                    : timerRunning
                    ? 'accent-text'
                    : ''
                }`}
              />
              <AnimatePresence initial={false}>
                {timerHasActiveTime && !timerFinished && (
                  <motion.span
                    key="topbar-timer-clock"
                    initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                    animate={{ width: 'auto', opacity: 1, marginLeft: 5 }}
                    exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="font-math text-[11px] sm:text-xs font-bold tabular-nums whitespace-nowrap overflow-hidden"
                  >
                    {timerDisplay}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <AnimatePresence initial={false}>
              {timerFinished && (
                <motion.button
                  key="topbar-timer-dismiss"
                  type="button"
                  onClick={onDismissTimerFinished}
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  title="Süre doldu alarmını kapat"
                  aria-label="Süre doldu alarmını kapat"
                  className="capsule-inner-btn rounded-[11px] flex items-center gap-1.5 pr-1 sm:pr-1.5 h-8 sm:h-10 overflow-hidden whitespace-nowrap"
                >
                  <span className="hidden sm:inline text-[11px] font-bold text-rose-600 dark:text-rose-300">
                    Süre Doldu
                  </span>
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center shadow-sm shrink-0">
                    <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            data-tour="fullscreen"
            onClick={() => void handleToggleFullscreen()}
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            title={isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran'}
            className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl glass-control border transition-colors shrink-0 ${
              isFullscreen
                ? 'accent-bg border-transparent shadow-sm'
                : 'bg-black/[0.04] dark:bg-white/[0.06] border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            data-tour="about"
            onClick={onOpenAbout}
            aria-label="Hakkımızda"
            title="Hakkımızda ve İletişim"
            className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl glass-control bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            <Info className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-tour="settings"
            onClick={onOpenSettings}
            aria-label="Ayarlar"
            title="Görünüm ve Duvar Kağıtları"
            className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl glass-control bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expandable Animated Mobile Search Bar */}
      <AnimatePresence>
        {mobileSearchOpen && (
          <motion.div
            ref={mobileContainerRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="sm:hidden overflow-hidden border-t border-[var(--glass-border-outer)]"
          >
            <div className="px-3 pb-3 pt-2">
              <div className="relative">
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 text-[var(--text-secondary)] opacity-75 absolute left-3.5 pointer-events-none" />
                  <input
                    ref={mobileInputRef}
                    type="text"
                    value={searchQuery}
                    onFocus={() => setFocused(true)}
                    onChange={(e) => {
                      onSearchChange(e.target.value);
                      setFocused(true);
                    }}
                    placeholder="Ara: konu, kavram, formül..."
                    className="w-full h-11 pl-10 pr-10 rounded-xl text-sm liquid-glass text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Aramayı temizle"
                      className="absolute right-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {renderSearchDropdown()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
