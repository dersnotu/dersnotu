import { useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutModal } from './components/AboutModal';
import { AiTutorWidget } from './components/AiTutorWidget';
import { DashboardOverview } from './components/DashboardOverview';
import { GuidedTour } from './components/GuidedTour';
import { Clock, Pause, Play, X } from 'lucide-react';
import { LgsPastExamsView } from './components/LgsPastExamsView';
import {
  StudyScheduleView,
  STUDY_SCHEDULE_STORAGE_KEY,
  STUDY_SCHEDULE_EVENT_NAME,
} from './components/StudyScheduleView';
import { StudyEvent } from './types/studySchedule';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ParagraphStationView } from './components/ParagraphStationView';
import { resetPomodoroStorage } from './components/PomodoroPlayer';
import { ActiveQuizSession, QuizCompletionMeta, QuizModal } from './components/QuizModal';
import { SettingsPopover } from './components/SettingsPopover';
import { ConceptFilters, Sidebar } from './components/Sidebar';
import { SkillsToolsHub, SkillToolTabId } from './components/SkillsToolsHub';
import { SubjectCatalogBar } from './components/SubjectCatalogBar';
import {
  formatTimerClock,
  playTimerChime,
  stopTimerChime,
  StudyTimerModal,
  StudyTimerState,
  TimerDynamicIsland,
  TimerMode,
} from './components/StudyTimerModal';
import { TopicContent } from './components/TopicContent';
import { TopBar } from './components/TopBar';
import { BoardElement, WhiteboardModal } from './components/WhiteboardModal';
import { BACKGROUNDS, buildPatternSvgDataUrl } from './data/backgrounds';
import {
  ALL_UNITS,
  getSubjectInfo,
  getSubjectSuccessStats,
  getUnitsBySubject,
} from './data/curriculum';
import { buildFullVocabMarathonQuiz } from './data/extra/ingilizceVocab';
import {
  SubjectId,
  ThemeSettings,
  TopicUnit,
  UserOnboardingState,
  UserProgress,
} from './types/curriculum';
import { LgsExamSection } from './types/pastExams';
import {
  clearFirstVisitFpsResult,
  detectHardwareCapabilities,
  FirstVisitFpsResult,
  HardwareCapabilities,
  probeFirstVisitFps,
  readFirstVisitFpsResult,
} from './utils/gpuPerformance';
import { initButtonPointerEffects } from './utils/buttonGlowTracker';
import { renderLiquidGlassToCanvas } from './utils/liquidGlassRenderer';
import { ensureParagraphSeeded } from './utils/paragraphDb';
import { getWallpaperMatchedAccent } from './utils/wallpaperUtils';

const THEME_STORAGE_KEY = 'dersnotu_lgs_theme_v1';
const PROGRESS_STORAGE_KEY = 'dersnotu_lgs_progress_v1';
const TIMER_STORAGE_KEY = 'dersnotu_lgs_timer_v1';
const ONBOARDING_STORAGE_KEY = 'dersnotu_lgs_onboarding_v1';
const SESSION_CHECKPOINT_KEY = 'dersnotu_session_checkpoint_v1';

interface SessionCheckpointData {
  activeSubject: SubjectId | 'all';
  selectedTopicId: string | null;
  pastExamsOpen: boolean;
  studyScheduleOpen: boolean;
  paragraphStationOpen: boolean;
  skillsToolsOpen: boolean;
  skillsInitialTab: SkillToolTabId;
  quizSession: ActiveQuizSession | null;
  timerRunning: boolean;
  timerSecondsLeft: number;
}

const SUBJECT_CHECKPOINT_PREFIX = 'dersnotu_subject_cp_';

const SUBJECT_NAMES_MAP: Record<SubjectId, string> = {
  turkce: 'Türkçe',
  matematik: 'Matematik',
  fen: 'Fen Bilimleri',
  inkilap: 'T.C. İnkılap Tarihi',
  din: 'Din Kültürü',
  ingilizce: 'Yabancı Dil (İngilizce)',
};

interface SubjectCheckpointData {
  subjectId: SubjectId;
  subjectTitle: string;
  topicId: string | null;
  topicTitle: string | null;
  activeQuizSession?: ActiveQuizSession | null;
  pastExamsOpen?: boolean;
  pastExamsSection?: LgsExamSection | 'all';
  timestamp: number;
}

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function getDevicePrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(99, 102, 241, ${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [99, 102, 241];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mixHex(hex: string, target: [number, number, number], ratio: number): string {
  const [r, g, b] = parseHexRgb(hex);
  const mr = Math.round(r + (target[0] - r) * ratio);
  const mg = Math.round(g + (target[1] - g) * ratio);
  const mb = Math.round(b + (target[2] - b) * ratio);
  return `rgb(${mr}, ${mg}, ${mb})`;
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHexRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function isHexColorDark(hex: string): boolean {
  return relativeLuminance(hex) < 0.34;
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return [h, s, l];
}

function hslToHex(h: number, s: number, l: number): string {
  const hue2rgb = (p: number, q: number, t: number) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };

  let r: number;
  let g: number;
  let b: number;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  const toHex = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v * 255)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function adjustAccentForMode(baseHex: string, effectiveDark: boolean) {
  const [r, g, b] = parseHexRgb(baseHex);
  const [h, s, l] = rgbToHsl(r, g, b);

  // Rule 2: 12%-18% lighter/brighter in dark mode, 12%-18% darker/more saturated in light mode
  const shiftedL = effectiveDark
    ? Math.min(0.84, Math.max(0.54, l + 0.15))
    : Math.max(0.24, Math.min(0.56, l - 0.15));
  const shiftedS = effectiveDark
    ? s > 0.04
      ? Math.min(0.98, s + 0.06)
      : s
    : s > 0.04
    ? Math.min(1, s + 0.14)
    : s;

  const hoverL = effectiveDark
    ? Math.min(0.90, shiftedL + 0.06)
    : Math.max(0.18, shiftedL - 0.06);

  const accent = hslToHex(h, shiftedS, shiftedL);
  const accentHover = hslToHex(h, shiftedS, hoverL);
  const lum = relativeLuminance(accent);
  const accentContrast = lum > 0.36 ? '#0a0a0a' : '#ffffff';

  let accentText = accent;
  if (effectiveDark && lum < 0.28) {
    accentText = mixHex(accent, [255, 255, 255], 0.35);
  } else if (!effectiveDark && lum > 0.24) {
    accentText = mixHex(accent, [10, 10, 10], 0.32);
  }

  return { accent, accentHover, accentContrast, accentText };
}

const DEFAULT_THEME: ThemeSettings = {
  mode: 'system',
  accent: '#6366f1',
  autoAccentFromBg: true,
  translucency: 28,
  blurLevel: 18,
  pureGlass: false,
  lowSystemMode: 'auto',
  timerSoundId: 'crystal',
  backgroundId: 'liquid-auto',
  patternOpacity: 26,
  animatedBg: true,
  customWallpapers: [],
};

const createDefaultProgress = (): UserProgress => ({
  completedTopicIds: [],
  favoriteTopicIds: [],
  personalNotes: {},
  quizScores: {},
  subjectMixedScores: {},
  dailyGoal: 5,
  todayCompletedCount: 0,
  lastActiveDate: getTodayDateString(),
});

export default function App() {
  const [theme, setTheme] = useState<ThemeSettings>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) {
        const parsed = { ...DEFAULT_THEME, ...JSON.parse(saved) } as ThemeSettings;
        const autoSync = parsed.autoAccentFromBg !== false;
        const resolvedAccent = autoSync
          ? getWallpaperMatchedAccent(
              parsed.backgroundId,
              parsed.customWallpapers,
              parsed.customBgColor,
              parsed.customGlassColor
            )
          : parsed.accent || DEFAULT_THEME.accent;
        const lowMode =
          parsed.lowSystemMode === 'on' || parsed.lowSystemMode === 'off'
            ? parsed.lowSystemMode
            : 'auto';
        return {
          ...parsed,
          blurLevel: 18,
          translucency: 28,
          animatedBg: true,
          autoAccentFromBg: autoSync,
          lowSystemMode: lowMode,
          accent: resolvedAccent,
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_THEME;
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(getDevicePrefersDark);
  const [hardwareCapabilities] = useState<HardwareCapabilities>(() =>
    detectHardwareCapabilities()
  );
  const [firstVisitFps, setFirstVisitFps] = useState<FirstVisitFpsResult | null>(() =>
    readFirstVisitFpsResult()
  );
  const [setupIntroDone, setSetupIntroDone] = useState(false);

  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UserProgress;
        const today = getTodayDateString();
        return {
          ...createDefaultProgress(),
          ...parsed,
          todayCompletedCount: parsed.lastActiveDate === today ? parsed.todayCompletedCount : 0,
          lastActiveDate: today,
        };
      }
    } catch {
      // ignore storage errors
    }
    return createDefaultProgress();
  });

  const [activeSubject, setActiveSubject] = useState<SubjectId | 'all'>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [pastExamsOpen, setPastExamsOpen] = useState(false);
  const [studyScheduleOpen, setStudyScheduleOpen] = useState(false);
  const [paragraphStationOpen, setParagraphStationOpen] = useState(false);
  const [paragraphInitialSubtopic, setParagraphInitialSubtopic] = useState<string | null>(null);
  const [paragraphLaunchNonce, setParagraphLaunchNonce] = useState(0);
  const [skillsToolsOpen, setSkillsToolsOpen] = useState(false);
  const [skillsInitialTab, setSkillsInitialTab] = useState<SkillToolTabId>('speed-reading');
  const [skillsLaunchNonce, setSkillsLaunchNonce] = useState(0);

  const [activeScheduleEvent, setActiveScheduleEvent] = useState<{
    id: string;
    topicTitle: string;
    subjectId: SubjectId;
  } | null>(() => {
    try {
      const saved = localStorage.getItem('dersnotu_active_schedule_event');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  useEffect(() => {
    try {
      if (activeScheduleEvent) {
        localStorage.setItem(
          'dersnotu_active_schedule_event',
          JSON.stringify(activeScheduleEvent)
        );
      } else {
        localStorage.removeItem('dersnotu_active_schedule_event');
      }
    } catch {
      // ignore
    }
  }, [activeScheduleEvent]);

  useEffect(() => {
    void ensureParagraphSeeded();
  }, []);
  const [pastExamsSection, setPastExamsSection] = useState<LgsExamSection | 'all'>('all');
  const [catalogViewOpen, setCatalogViewOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState('all');
  const [conceptFilters, setConceptFilters] = useState<ConceptFilters>({
    onlyIncomplete: false,
    onlyBookmarked: false,
    onlyWithNotes: false,
    keyword: '',
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [timerOpen, setTimerOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [timer, setTimer] = useState<StudyTimerState>(() => {
    const today = getTodayDateString();
    try {
      const saved = localStorage.getItem(TIMER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StudyTimerState> & { lastActiveDate?: string };
        const presetMinutes = Math.min(180, Math.max(1, Number(parsed.presetMinutes) || 25));
        const mode: TimerMode = parsed.mode === 'stopwatch' ? 'stopwatch' : 'countdown';
        return {
          mode,
          presetMinutes,
          secondsLeft: presetMinutes * 60,
          elapsedSeconds: 0,
          isRunning: false,
          soundEnabled: parsed.soundEnabled !== false,
          todayFocusedMinutes:
            parsed.lastActiveDate === today ? Number(parsed.todayFocusedMinutes) || 0 : 0,
          justFinished: false,
        };
      }
    } catch {
      // ignore storage errors
    }
    return {
      mode: 'countdown',
      presetMinutes: 25,
      secondsLeft: 25 * 60,
      elapsedSeconds: 0,
      isRunning: false,
      soundEnabled: true,
      todayFocusedMinutes: 0,
      justFinished: false,
    };
  });
  const [onboarding, setOnboarding] = useState<UserOnboardingState>(() => {
    try {
      const saved = localStorage.getItem(ONBOARDING_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<UserOnboardingState>;
        return {
          completed: Boolean(parsed.completed),
          studentName: parsed.studentName ?? '',
          discoverySource: parsed.discoverySource,
          tourCompleted: parsed.tourCompleted,
        };
      }
    } catch {
      // ignore
    }
    return { completed: false, studentName: '' };
  });
  const [setupOpen, setSetupOpen] = useState<boolean>(() => !onboarding.completed);
  const [tourOpen, setTourOpen] = useState(false);
  const [whiteboardOpen, setWhiteboardOpen] = useState(false);
  const [boardElements, setBoardElements] = useState<BoardElement[]>([]);
  const [boardRedoStack, setBoardRedoStack] = useState<BoardElement[]>([]);

  const [quizSession, setQuizSession] = useState<ActiveQuizSession | null>(null);

  const [pendingCheckpoint, setPendingCheckpoint] = useState<SessionCheckpointData | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_CHECKPOINT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SessionCheckpointData;
        if (
          parsed.selectedTopicId !== null ||
          parsed.pastExamsOpen ||
          parsed.studyScheduleOpen ||
          parsed.paragraphStationOpen ||
          parsed.skillsToolsOpen ||
          parsed.quizSession !== null ||
          parsed.timerRunning
        ) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return null;
  });

  const [showRecoveryModal, setShowRecoveryModal] = useState<boolean>(() => pendingCheckpoint !== null);
  const [pendingSubjectCheckpoint, setPendingSubjectCheckpoint] = useState<SubjectCheckpointData | null>(null);

  useEffect(() => {
    const isNonTrivial =
      selectedTopicId !== null ||
      pastExamsOpen ||
      studyScheduleOpen ||
      paragraphStationOpen ||
      skillsToolsOpen ||
      quizSession !== null ||
      timer.isRunning;

    if (isNonTrivial) {
      const data: SessionCheckpointData = {
        activeSubject,
        selectedTopicId,
        pastExamsOpen,
        studyScheduleOpen,
        paragraphStationOpen,
        skillsToolsOpen,
        skillsInitialTab,
        quizSession,
        timerRunning: timer.isRunning,
        timerSecondsLeft: timer.secondsLeft,
      };
      try {
        localStorage.setItem(SESSION_CHECKPOINT_KEY, JSON.stringify(data));
      } catch {
        // ignore
      }

      // Per-subject checkpoint save
      if (activeSubject !== 'all' && (selectedTopicId !== null || quizSession !== null)) {
        const topicObj = ALL_UNITS.find((u) => u.id === selectedTopicId);
        const subjData: SubjectCheckpointData = {
          subjectId: activeSubject,
          subjectTitle: SUBJECT_NAMES_MAP[activeSubject] || activeSubject,
          topicId: selectedTopicId,
          topicTitle: topicObj ? `${topicObj.unitNumber}. Ünite: ${topicObj.topicTitle}` : null,
          activeQuizSession: quizSession,
          pastExamsOpen,
          pastExamsSection,
          timestamp: Date.now(),
        };
        try {
          localStorage.setItem(SUBJECT_CHECKPOINT_PREFIX + activeSubject, JSON.stringify(subjData));
        } catch {
          // ignore
        }
      }
    } else {
      try {
        localStorage.removeItem(SESSION_CHECKPOINT_KEY);
      } catch {
        // ignore
      }
    }
  }, [
    activeSubject,
    selectedTopicId,
    pastExamsOpen,
    studyScheduleOpen,
    paragraphStationOpen,
    skillsToolsOpen,
    skillsInitialTab,
    quizSession,
    timer.isRunning,
    timer.secondsLeft,
  ]);
  const timerSoundRef = useRef(theme.timerSoundId ?? 'crystal');

  useEffect(() => {
    timerSoundRef.current = theme.timerSoundId ?? 'crystal';
  }, [theme.timerSoundId]);

  // Measure FPS once on first entry / initial setup for phones & tablets (<50 FPS -> Low System Mode)
  useEffect(() => {
    if (!hardwareCapabilities.isMobileOrTablet) return;
    if (hardwareCapabilities.shouldAutoLowSystem || theme.lowSystemMode !== 'auto') return;
    if (firstVisitFps !== null) return;
    if (setupOpen && !setupIntroDone) return;

    return probeFirstVisitFps((result) => {
      setFirstVisitFps(result);
    });
  }, [
    hardwareCapabilities.isMobileOrTablet,
    hardwareCapabilities.shouldAutoLowSystem,
    theme.lowSystemMode,
    firstVisitFps,
    setupOpen,
    setupIntroDone,
  ]);

  const autoLowSystem =
    hardwareCapabilities.shouldAutoLowSystem || Boolean(firstVisitFps?.lowSystemTriggered);
  const effectiveLowSystemMode =
    theme.lowSystemMode === 'on'
      ? true
      : theme.lowSystemMode === 'off'
      ? false
      : autoLowSystem;

  // Track real mouse pointer proximity for button edge glow & input-device gating
  useEffect(() => {
    return initButtonPointerEffects(() => effectiveLowSystemMode);
  }, [effectiveLowSystemMode]);

  // Listen to device color-scheme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    setSystemPrefersDark(media.matches);
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const activeCustomWallpaper = useMemo(() => {
    const id = theme.backgroundId ?? 'liquid-auto';
    return (theme.customWallpapers ?? []).find((w) => w.id === id) ?? null;
  }, [theme.backgroundId, theme.customWallpapers]);

  const activeBgPreset = useMemo(() => {
    const id = theme.backgroundId ?? 'liquid-auto';
    return BACKGROUNDS.find((b) => b.id === id) ?? BACKGROUNDS[0];
  }, [theme.backgroundId]);

  const resolvedDark =
    theme.mode === 'dark' || (theme.mode === 'system' && systemPrefersDark);

  const effectiveDark = useMemo(() => {
    if (theme.customBgColor) {
      return isHexColorDark(theme.customBgColor);
    }
    if (activeCustomWallpaper) {
      return activeCustomWallpaper.isDarkSurface;
    }
    if (activeBgPreset.isDarkSurface === true) return true;
    if (activeBgPreset.isDarkSurface === false) return false;
    return resolvedDark;
  }, [theme.customBgColor, activeCustomWallpaper, activeBgPreset.isDarkSurface, resolvedDark]);

  const handleChangeTheme = (next: ThemeSettings) => {
    let updated = { ...next };

    if (updated.mode !== theme.mode) {
      const preset = BACKGROUNDS.find((b) => b.id === (updated.backgroundId ?? 'liquid-auto'));
      const targetDark =
        updated.mode === 'dark' || (updated.mode === 'system' && systemPrefersDark);
      if (updated.customBgColor && isHexColorDark(updated.customBgColor) !== targetDark) {
        updated = { ...updated, customBgColor: undefined };
      }
      if (preset && preset.isDarkSurface !== 'auto' && preset.isDarkSurface !== targetDark) {
        updated = { ...updated, backgroundId: 'liquid-auto', customBgColor: undefined };
      }
    }

    const bgChanged =
      updated.backgroundId !== theme.backgroundId ||
      updated.customBgColor !== theme.customBgColor ||
      updated.customGlassColor !== theme.customGlassColor;
    const accentChangedManually =
      updated.accent.toLowerCase() !== theme.accent.toLowerCase() &&
      updated.autoAccentFromBg === theme.autoAccentFromBg &&
      !bgChanged;

    if (accentChangedManually) {
      updated.autoAccentFromBg = false;
    } else if (updated.autoAccentFromBg !== false && (bgChanged || updated.autoAccentFromBg === true)) {
      updated.accent = getWallpaperMatchedAccent(
        updated.backgroundId,
        updated.customWallpapers,
        updated.customBgColor,
        updated.customGlassColor
      );
    }

    setTheme({
      ...updated,
      blurLevel: 18,
      translucency: 28,
      animatedBg: !effectiveLowSystemMode,
    });
  };

  // Sync theme, adaptive accent colors, contrast text colors, GPU / Low System Mode & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (effectiveDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.classList.toggle('pure-glass', Boolean(theme.pureGlass));
    root.classList.toggle('low-system-mode', effectiveLowSystemMode);
    root.classList.toggle(
      'perf-lite',
      !effectiveLowSystemMode && hardwareCapabilities.lowHardwareSpecs
    );

    const alpha = 0.28;
    const elevatedAlpha = 0.36;
    const subtleAlpha = 0.20;
    const panelAlpha = 0.14;
    const isPureBlack = activeBgPreset.id === 'pure-black' && !theme.customBgColor;

    const { accent, accentHover, accentContrast, accentText } = adjustAccentForMode(
      theme.accent,
      effectiveDark
    );

    const bgPrimary = isPureBlack
      ? '#000000'
      : effectiveDark
      ? '#070a14'
      : '#eef2fa';

    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-hover', accentHover);
    root.style.setProperty('--accent-text', accentText);
    root.style.setProperty('--accent-contrast', accentContrast);
    root.style.setProperty('--accent-soft', hexToRgba(accent, effectiveDark ? 0.22 : 0.15));
    root.style.setProperty('--accent-glow', hexToRgba(accent, effectiveDark ? 0.34 : 0.25));
    root.style.setProperty('--text-primary', effectiveDark ? '#ffffff' : '#0a0a0a');
    root.style.setProperty('--text-secondary', effectiveDark ? '#f8fafc' : '#111111');
    root.style.setProperty('--text-muted', effectiveDark ? '#f8fafc' : '#111111');
    root.style.setProperty('--bg-primary', bgPrimary);
    root.style.setProperty('--bg-canvas', bgPrimary);
    root.style.removeProperty('--glass-blur');

    if (effectiveDark) {
      if (isPureBlack) {
        root.style.setProperty('--glass-bg', `rgba(18, 19, 24, ${alpha.toFixed(2)})`);
        root.style.setProperty('--glass-bg-elevated', `rgba(24, 26, 33, ${elevatedAlpha.toFixed(2)})`);
        root.style.setProperty('--glass-bg-subtle', `rgba(14, 15, 20, ${subtleAlpha.toFixed(2)})`);
        root.style.setProperty('--glass-bg-panel', `rgba(14, 15, 20, ${panelAlpha.toFixed(2)})`);
      } else {
        root.style.setProperty('--glass-bg', `rgba(17, 23, 41, ${alpha.toFixed(2)})`);
        root.style.setProperty('--glass-bg-elevated', `rgba(22, 29, 50, ${elevatedAlpha.toFixed(2)})`);
        root.style.setProperty('--glass-bg-subtle', `rgba(14, 19, 34, ${subtleAlpha.toFixed(2)})`);
        root.style.setProperty('--glass-bg-panel', `rgba(17, 23, 41, ${panelAlpha.toFixed(2)})`);
      }
    } else {
      root.style.setProperty('--glass-bg', `rgba(255, 255, 255, ${alpha.toFixed(2)})`);
      root.style.setProperty('--glass-bg-elevated', `rgba(255, 255, 255, ${elevatedAlpha.toFixed(2)})`);
      root.style.setProperty('--glass-bg-subtle', `rgba(255, 255, 255, ${subtleAlpha.toFixed(2)})`);
      root.style.setProperty('--glass-bg-panel', `rgba(255, 255, 255, ${panelAlpha.toFixed(2)})`);
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
    } catch {
      // ignore storage errors
    }
  }, [
    theme,
    effectiveDark,
    activeBgPreset.id,
    effectiveLowSystemMode,
    hardwareCapabilities.lowHardwareSpecs,
  ]);

  // Sync progress to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  // Sync onboarding state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(onboarding));
    } catch {
      // ignore storage errors
    }
  }, [onboarding]);



  // Sync timer preferences & daily focus minutes
  useEffect(() => {
    try {
      localStorage.setItem(
        TIMER_STORAGE_KEY,
        JSON.stringify({
          mode: timer.mode,
          presetMinutes: timer.presetMinutes,
          soundEnabled: timer.soundEnabled,
          todayFocusedMinutes: timer.todayFocusedMinutes,
          lastActiveDate: getTodayDateString(),
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [timer.mode, timer.presetMinutes, timer.soundEnabled, timer.todayFocusedMinutes]);

  function updateScheduleEventRemaining(
    eventId: string,
    remainingMins: number,
    markCompleted: boolean
  ) {
    try {
      const raw = localStorage.getItem(STUDY_SCHEDULE_STORAGE_KEY);
      if (!raw) return;
      const evs = JSON.parse(raw);
      if (!Array.isArray(evs)) return;
      let changed = false;
      const updated = evs.map((ev: StudyEvent) => {
        if (ev.id === eventId) {
          changed = true;
          const comp = markCompleted || remainingMins <= 0;
          return {
            ...ev,
            remainingMinutes: Math.max(0, remainingMins),
            completed: comp ? true : ev.completed,
          };
        }
        return ev;
      });
      if (changed) {
        localStorage.setItem(STUDY_SCHEDULE_STORAGE_KEY, JSON.stringify(updated));
        window.dispatchEvent(new Event(STUDY_SCHEDULE_EVENT_NAME));
      }
    } catch {
      // ignore
    }
  }

  // Background 1-second study timer ticker
  useEffect(() => {
    if (!timer.isRunning) return;
    const intervalId = window.setInterval(() => {
      setTimer((prev) => {
        if (!prev.isRunning) return prev;
        if (prev.mode === 'countdown') {
          if (prev.secondsLeft <= 1) {
            if (activeScheduleEvent) {
              updateScheduleEventRemaining(activeScheduleEvent.id, 0, true);
            }
            return {
              ...prev,
              secondsLeft: 0,
              isRunning: false,
              justFinished: true,
              todayFocusedMinutes: prev.todayFocusedMinutes + prev.presetMinutes,
            };
          }

          const nextSeconds = prev.secondsLeft - 1;
          if (activeScheduleEvent && nextSeconds % 60 === 0) {
            const remainingMins = Math.ceil(nextSeconds / 60);
            updateScheduleEventRemaining(activeScheduleEvent.id, remainingMins, false);
          }

          return {
            ...prev,
            secondsLeft: nextSeconds,
          };
        }
        const nextElapsed = prev.elapsedSeconds + 1;
        return {
          ...prev,
          elapsedSeconds: nextElapsed,
          todayFocusedMinutes:
            nextElapsed % 60 === 0 ? prev.todayFocusedMinutes + 1 : prev.todayFocusedMinutes,
        };
      });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [timer.isRunning, activeScheduleEvent]);

  // Continuous alarm loop once countdown finishes until user clicks Kapat
  useEffect(() => {
    if (!timer.justFinished || !timer.soundEnabled) {
      stopTimerChime();
      return;
    }

    playTimerChime(timerSoundRef.current);
    const alarmLoopId = window.setInterval(() => {
      playTimerChime(timerSoundRef.current);
    }, 1750);

    return () => {
      window.clearInterval(alarmLoopId);
      stopTimerChime();
    };
  }, [timer.justFinished, timer.soundEnabled]);

  const backdropConfig = useMemo(() => {
    const customColor = theme.customBgColor;
    const isAutoPhoto = activeBgPreset.id === 'liquid-auto' && !activeCustomWallpaper;
    const photoUrl = activeCustomWallpaper
      ? activeCustomWallpaper.imageUrl
      : isAutoPhoto
      ? effectiveDark
        ? '/src/assets/images/liquid_glass_aurora_1796325884066.jpg'
        : '/src/assets/images/liquid_glass_prism_1796325885098.jpg'
      : activeBgPreset.imageUrl;

    let baseStyle: React.CSSProperties;
    if (customColor) {
      baseStyle = { backgroundColor: customColor };
    } else if (photoUrl) {
      baseStyle = {
        backgroundImage: `url(${photoUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: effectiveDark ? '#070a14' : '#eef2fa',
      };
    } else if (activeBgPreset.gradientCss) {
      baseStyle = { background: activeBgPreset.gradientCss };
    } else if (activeBgPreset.solidColor) {
      baseStyle = { backgroundColor: activeBgPreset.solidColor };
    } else {
      const baseColor = effectiveDark
        ? activeBgPreset.defaultBgDark ?? '#070a14'
        : activeBgPreset.defaultBgLight ?? '#eef2fa';
      baseStyle = { backgroundColor: baseColor };
    }

    const patternStyle: React.CSSProperties | null =
      !activeCustomWallpaper && activeBgPreset.patternKind
        ? {
            backgroundImage: buildPatternSvgDataUrl(
              activeBgPreset.patternKind,
              theme.patternColor ?? activeBgPreset.defaultPatternColor ?? theme.accent,
              theme.patternOpacity ?? 26
            ),
            backgroundRepeat: 'repeat',
          }
        : null;

    const showOrbs =
      activeBgPreset.id !== 'pure-black' &&
      customColor?.toLowerCase() !== '#000000';

    return {
      baseStyle,
      patternStyle,
      hasPhoto: Boolean(photoUrl) && !customColor,
      showOrbs,
    };
  }, [
    activeBgPreset,
    activeCustomWallpaper,
    effectiveDark,
    theme.customBgColor,
    theme.patternColor,
    theme.patternOpacity,
    theme.accent,
  ]);

  const glassCanvasRef = useRef<HTMLCanvasElement>(null);
  const activeGlassDesign =
    !theme.customBgColor && !activeCustomWallpaper ? activeBgPreset.glassDesign : undefined;
  const activeGlassColor =
    theme.customGlassColor ?? activeGlassDesign?.defaultColor ?? theme.accent;

  // Render procedural 3D Liquid Glass shader once per change/resize (0% idle CPU/GPU)
  useEffect(() => {
    if (!activeGlassDesign) return;
    const canvas = glassCanvasRef.current;
    if (!canvas) return;

    let rafId = 0;
    let resizeTimer: number | undefined;

    const draw = () => {
      const scale = effectiveLowSystemMode
        ? 0.5
        : hardwareCapabilities.hasHardwareGpu
        ? Math.min(window.devicePixelRatio || 1, 1.5)
        : 0.75;
      const w = Math.max(320, Math.round(window.innerWidth * scale));
      const h = Math.max(240, Math.round(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      renderLiquidGlassToCanvas(
        canvas,
        activeGlassDesign.id,
        activeGlassColor,
        effectiveDark
      );
    };

    rafId = window.requestAnimationFrame(draw);

    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        rafId = window.requestAnimationFrame(draw);
      }, 140);
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [
    activeGlassDesign,
    activeGlassColor,
    effectiveDark,
    effectiveLowSystemMode,
    hardwareCapabilities.hasHardwareGpu,
  ]);

  const sidebarUnits = useMemo(() => {
    return activeSubject === 'all' ? ALL_UNITS : getUnitsBySubject(activeSubject);
  }, [activeSubject]);

  const selectedTopic = useMemo(() => {
    if (!selectedTopicId) return null;
    return ALL_UNITS.find((u) => u.id === selectedTopicId) ?? null;
  }, [selectedTopicId]);

  const proceedSelectSubject = (subject: SubjectId, targetTopicId: string | null = null) => {
    setPastExamsOpen(false);
    setStudyScheduleOpen(false);
    setParagraphStationOpen(false);
    setSkillsToolsOpen(false);
    setActiveSubject(subject);
    setUnitFilter('all');
    setCatalogViewOpen(false);
    if (targetTopicId) {
      setSelectedTopicId(targetTopicId);
    } else {
      const units = getUnitsBySubject(subject);
      if (units.length > 0) {
        setSelectedTopicId(units[0].id);
      }
    }
    window.scrollTo({ top: 0, behavior: effectiveLowSystemMode ? 'auto' : 'smooth' });
  };

  const handleSelectSubject = (subject: SubjectId | 'all', bypassPrompt = false) => {
    if (subject === 'all') {
      setPastExamsOpen(false);
      setStudyScheduleOpen(false);
      setParagraphStationOpen(false);
      setSkillsToolsOpen(false);
      setActiveSubject('all');
      setSelectedTopicId(null);
      setUnitFilter('all');
      setCatalogViewOpen(false);
      window.scrollTo({ top: 0, behavior: effectiveLowSystemMode ? 'auto' : 'smooth' });
      return;
    }

    if (!bypassPrompt) {
      try {
        const raw = localStorage.getItem(SUBJECT_CHECKPOINT_PREFIX + subject);
        if (raw) {
          const parsed = JSON.parse(raw) as SubjectCheckpointData;
          if (parsed && (parsed.topicId !== null || parsed.activeQuizSession)) {
            setPendingSubjectCheckpoint(parsed);
            return;
          }
        }
      } catch {
        // ignore
      }
    }

    proceedSelectSubject(subject);
  };

  const handleSelectTopic = (topic: TopicUnit) => {
    setPastExamsOpen(false);
    setStudyScheduleOpen(false);
    setParagraphStationOpen(false);
    setSkillsToolsOpen(false);
    setActiveSubject(topic.subjectId);
    setSelectedTopicId(topic.id);
    setUnitFilter('all');
    setCatalogViewOpen(false);
    window.scrollTo({ top: 0, behavior: effectiveLowSystemMode ? 'auto' : 'smooth' });
  };

  const handleOpenPastExams = (section: LgsExamSection | 'all' = 'all') => {
    setPastExamsSection(section);
    setPastExamsOpen(true);
    setStudyScheduleOpen(false);
    setParagraphStationOpen(false);
    setSkillsToolsOpen(false);
    setActiveSubject('all');
    setSelectedTopicId(null);
    setCatalogViewOpen(false);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: effectiveLowSystemMode ? 'auto' : 'smooth' });
  };

  const handleOpenStudySchedule = () => {
    setStudyScheduleOpen(true);
    setPastExamsOpen(false);
    setParagraphStationOpen(false);
    setSkillsToolsOpen(false);
    setActiveSubject('all');
    setSelectedTopicId(null);
    setCatalogViewOpen(false);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: effectiveLowSystemMode ? 'auto' : 'smooth' });
  };

  const handleOpenParagraphStation = (subtopicId: string | null = null) => {
    setParagraphInitialSubtopic(subtopicId);
    setParagraphLaunchNonce((n) => n + 1);
    setParagraphStationOpen(true);
    setSkillsToolsOpen(false);
    setStudyScheduleOpen(false);
    setPastExamsOpen(false);
    setActiveSubject('all');
    setSelectedTopicId(null);
    setCatalogViewOpen(false);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: effectiveLowSystemMode ? 'auto' : 'smooth' });
  };

  const handleOpenSkillsTools = (tab: SkillToolTabId = 'speed-reading') => {
    setSkillsInitialTab(tab);
    setSkillsLaunchNonce((n) => n + 1);
    setSkillsToolsOpen(true);
    setParagraphStationOpen(false);
    setStudyScheduleOpen(false);
    setPastExamsOpen(false);
    setActiveSubject('all');
    setSelectedTopicId(null);
    setCatalogViewOpen(false);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: effectiveLowSystemMode ? 'auto' : 'smooth' });
  };

  const handleToggleComplete = (topicId: string) => {
    setProgress((prev) => {
      const today = getTodayDateString();
      const exists = prev.completedTopicIds.includes(topicId);
      const nextCompleted = exists
        ? prev.completedTopicIds.filter((id) => id !== topicId)
        : [...prev.completedTopicIds, topicId];
      const delta = exists ? -1 : 1;
      const baseToday = prev.lastActiveDate === today ? prev.todayCompletedCount : 0;

      return {
        ...prev,
        completedTopicIds: nextCompleted,
        todayCompletedCount: Math.max(0, baseToday + delta),
        lastActiveDate: today,
      };
    });
  };

  const handleToggleFavorite = (topicId: string) => {
    setProgress((prev) => {
      const exists = prev.favoriteTopicIds.includes(topicId);
      return {
        ...prev,
        favoriteTopicIds: exists
          ? prev.favoriteTopicIds.filter((id) => id !== topicId)
          : [...prev.favoriteTopicIds, topicId],
      };
    });
  };

  const handleSaveNote = (topicId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      personalNotes: {
        ...prev.personalNotes,
        [topicId]: text,
      },
    }));
  };

  const handleStartTopicQuiz = (topic: TopicUnit) => {
    const subj = getSubjectInfo(topic.subjectId);
    setQuizSession({
      title: topic.topicTitle,
      subtitle: `${subj.shortName} · ${topic.unitTitle} (${topic.questions.length} Soru)`,
      topicId: topic.id,
      subjectId: topic.subjectId,
      isMixed: false,
      questions: topic.questions,
    });
  };

  const handleStartVocabQuiz = (topic: TopicUnit) => {
    const vocabQuestions = topic.vocabQuiz ?? [];
    if (vocabQuestions.length === 0) return;
    setQuizSession({
      title: `${topic.unitTitle} · Kelime Quizi`,
      subtitle: `İngilizce · ${vocabQuestions.length} Seçkin Kelime Sorusu`,
      topicId: topic.id,
      subjectId: topic.subjectId,
      isMixed: false,
      isVocabQuiz: true,
      questions: vocabQuestions,
    });
  };

  const handleStartFullVocabMarathon = (topic: TopicUnit) => {
    const marathon = buildFullVocabMarathonQuiz(topic);
    if (marathon.length === 0) return;
    const vocabCount = topic.vocabulary?.length ?? 0;
    const quizCount = topic.vocabQuiz?.length ?? 0;
    setQuizSession({
      title: `${topic.unitTitle} · ${marathon.length} Soruluk Kelime Maratonu`,
      subtitle: `İngilizce · ${vocabCount} Ünite Kelimesi + ${quizCount} Kelime Quizi`,
      topicId: topic.id,
      subjectId: topic.subjectId,
      isMixed: false,
      isVocabQuiz: true,
      questions: marathon,
    });
  };

  const handleStartMixedQuiz = (subjectId?: SubjectId) => {
    const pool = subjectId ? getUnitsBySubject(subjectId) : ALL_UNITS;
    const allQuestions = pool.flatMap((u) => u.questions);
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 15);

    if (subjectId) {
      const subj = getSubjectInfo(subjectId);
      setQuizSession({
        title: `${subj.shortName} Karışık Ünite Testi`,
        subtitle: `${subj.unitCount} Üniteden Derlenmiş 15 LGS Sorusu`,
        subjectId,
        isMixed: true,
        questions: shuffled,
      });
    } else {
      setQuizSession({
        title: 'Genel Karma LGS Deneme Testi',
        subtitle: 'Tüm 8. Sınıf Derslerinden Seçilmiş 15 Soru',
        isMixed: true,
        questions: shuffled,
      });
    }
  };

  const handleCompleteQuiz = (meta: QuizCompletionMeta, score: number, total: number) => {
    const today = getTodayDateString();
    setProgress((prev) => {
      if (meta.isVocabQuiz) {
        return {
          ...prev,
          lastActiveDate: today,
        };
      }

      if (meta.topicId) {
        const shouldMarkDone =
          score / Math.max(1, total) >= 0.5 && !prev.completedTopicIds.includes(meta.topicId);
        const baseToday = prev.lastActiveDate === today ? prev.todayCompletedCount : 0;

        return {
          ...prev,
          completedTopicIds: shouldMarkDone
            ? [...prev.completedTopicIds, meta.topicId]
            : prev.completedTopicIds,
          todayCompletedCount: shouldMarkDone ? baseToday + 1 : baseToday,
          lastActiveDate: today,
          quizScores: {
            ...prev.quizScores,
            [meta.topicId]: { score, total, date: today },
          },
        };
      }

      if (meta.subjectId) {
        return {
          ...prev,
          lastActiveDate: today,
          subjectMixedScores: {
            ...(prev.subjectMixedScores ?? {}),
            [meta.subjectId]: { score, total, date: today },
          },
        };
      }

      return {
        ...prev,
        lastActiveDate: today,
        generalMixedScore: { score, total, date: today },
      };
    });
  };

  const nextTopicForModal = useMemo(() => {
    if (!quizSession?.topicId) return null;
    const current = ALL_UNITS.find((u) => u.id === quizSession.topicId);
    if (!current) return null;
    const subjectUnits = getUnitsBySubject(current.subjectId);
    const idx = subjectUnits.findIndex((u) => u.id === current.id);
    return idx >= 0 && idx + 1 < subjectUnits.length ? subjectUnits[idx + 1] : null;
  }, [quizSession]);

  const handleTimerSelectMode = (mode: TimerMode) => {
    setTimer((prev) => ({
      ...prev,
      mode,
      isRunning: false,
      justFinished: false,
    }));
  };

  const handleTimerSelectPreset = (minutes: number) => {
    setTimer((prev) => ({
      ...prev,
      mode: 'countdown',
      presetMinutes: minutes,
      secondsLeft: minutes * 60,
      isRunning: false,
      justFinished: false,
    }));
  };

  const handleTimerToggleRun = () => {
    setTimer((prev) => {
      if (prev.mode === 'countdown' && prev.secondsLeft <= 0) {
        return {
          ...prev,
          secondsLeft: prev.presetMinutes * 60,
          isRunning: true,
          justFinished: false,
        };
      }
      return {
        ...prev,
        isRunning: !prev.isRunning,
        justFinished: false,
      };
    });
  };

  const handleTimerReset = () => {
    setTimer((prev) => ({
      ...prev,
      isRunning: false,
      justFinished: false,
      secondsLeft: prev.mode === 'countdown' ? prev.presetMinutes * 60 : prev.secondsLeft,
      elapsedSeconds: prev.mode === 'stopwatch' ? 0 : prev.elapsedSeconds,
    }));
  };

  const handleStartScheduleEvent = (event: StudyEvent, topic: TopicUnit) => {
    const minsToRun = event.remainingMinutes > 0 ? event.remainingMinutes : event.targetMinutes;

    setTimer((prev) => ({
      ...prev,
      mode: 'countdown',
      presetMinutes: minsToRun,
      secondsLeft: minsToRun * 60,
      isRunning: true,
      justFinished: false,
    }));

    setActiveScheduleEvent({
      id: event.id,
      topicTitle: event.topicTitle,
      subjectId: event.subjectId,
    });

    setStudyScheduleOpen(false);
    setPastExamsOpen(false);
    setSkillsToolsOpen(false);

    if (event.activityType === 'paragraph' || event.topicId.startsWith('para:')) {
      const subId = event.topicId.startsWith('para:') ? event.topicId.slice(5) : null;
      handleOpenParagraphStation(subId);
      return;
    }

    if (event.activityType === 'quiz') {
      handleSelectTopic(topic);
      handleStartTopicQuiz(topic);
    } else if (event.activityType === 'vocab') {
      handleSelectTopic(topic);
      handleStartVocabQuiz(topic);
    } else {
      handleSelectTopic(topic);
    }
  };

  const timerHasActiveTime =
    !timer.justFinished &&
    (timer.isRunning ||
      (timer.mode === 'countdown'
        ? timer.secondsLeft > 0 && timer.secondsLeft !== timer.presetMinutes * 60
        : timer.elapsedSeconds > 0));
  const timerDisplay = formatTimerClock(
    timer.mode === 'countdown' ? timer.secondsLeft : timer.elapsedSeconds
  );

  return (
    <MotionConfig reducedMotion={effectiveLowSystemMode ? 'always' : 'user'}>
    <div className="relative min-h-screen flex flex-col text-[var(--text-primary)] overflow-x-clip">
      {/* Static GPU-cached Liquid Glass / Pattern / Solid / Photo Backdrop (zero idle 60fps GPU repaints) */}
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        style={{ contain: 'strict', transform: 'translate3d(0, 0, 0)' }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={backdropConfig.baseStyle}
        />
        {activeGlassDesign && (
          <canvas
            ref={glassCanvasRef}
            className="absolute inset-0 w-full h-full"
          />
        )}
        {theme.customGlassColor &&
          !activeGlassDesign &&
          !theme.customBgColor &&
          activeBgPreset.id !== 'pure-black' && (
            <>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundColor: theme.customGlassColor,
                  mixBlendMode: 'color',
                  opacity: 0.85,
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 28% 24%, ${hexToRgba(
                    theme.customGlassColor,
                    effectiveDark ? 0.24 : 0.18
                  )} 0%, transparent 62%)`,
                }}
              />
            </>
          )}
        {backdropConfig.hasPhoto && (
          <div
            className={`absolute inset-0 ${
              effectiveDark ? 'bg-slate-950/25' : 'bg-white/20'
            }`}
          />
        )}
        {backdropConfig.patternStyle && (
          <div className="absolute inset-0" style={backdropConfig.patternStyle} />
        )}
        {backdropConfig.showOrbs && !effectiveLowSystemMode && !activeGlassDesign && (
          <>
            <div
              className="absolute -top-36 -left-32 w-[540px] h-[540px] rounded-full opacity-45"
              style={{
                background:
                  'radial-gradient(circle, var(--accent-glow) 0%, var(--accent-soft) 32%, transparent 68%)',
              }}
            />
            <div
              className="absolute -bottom-40 -right-32 w-[580px] h-[580px] rounded-full opacity-35"
              style={{
                background: effectiveDark
                  ? 'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0.08) 38%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(167, 139, 250, 0.30) 0%, rgba(167, 139, 250, 0.10) 38%, transparent 70%)',
              }}
            />
          </>
        )}
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectTopic={handleSelectTopic}
          sidebarOpen={drawerOpen}
          onToggleSidebar={() => setDrawerOpen((v) => !v)}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenAbout={() => setAboutOpen(true)}
          onOpenTimer={() => setTimerOpen(true)}
          onOpenWhiteboard={() => setWhiteboardOpen(true)}
          studyScheduleOpen={studyScheduleOpen}
          onOpenStudySchedule={handleOpenStudySchedule}
          timerRunning={timer.isRunning}
          timerHasActiveTime={timerHasActiveTime}
          timerFinished={timer.justFinished}
          onDismissTimerFinished={() =>
            setTimer((prev) => ({
              ...prev,
              justFinished: false,
              secondsLeft: prev.presetMinutes * 60,
            }))
          }
          timerDisplay={timerDisplay}
          onGoHome={() => handleSelectSubject('all')}
        />

      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        <Sidebar
          activeSubject={activeSubject}
          onSelectSubject={handleSelectSubject}
          selectedTopicId={selectedTopicId}
          pastExamsOpen={pastExamsOpen}
          onOpenPastExams={() => handleOpenPastExams('all')}
          studyScheduleOpen={studyScheduleOpen}
          onOpenStudySchedule={handleOpenStudySchedule}
          paragraphStationOpen={paragraphStationOpen}
          onOpenParagraphStation={() => handleOpenParagraphStation(null)}
          skillsToolsOpen={skillsToolsOpen}
          onOpenSkillsTools={() => handleOpenSkillsTools('speed-reading')}
          units={sidebarUnits}
          completedTopicIds={progress.completedTopicIds}
          favoriteTopicIds={progress.favoriteTopicIds}
          personalNotes={progress.personalNotes}
          quizScores={progress.quizScores}
          subjectMixedScores={progress.subjectMixedScores}
          generalMixedScore={progress.generalMixedScore}
          unitFilter={unitFilter}
          onUnitFilterChange={setUnitFilter}
          conceptFilters={conceptFilters}
          onConceptFiltersChange={setConceptFilters}
          onSelectTopic={handleSelectTopic}
          dailyCompleted={progress.todayCompletedCount}
          dailyGoal={progress.dailyGoal}
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
        />

        <main className="flex-1 min-w-0 px-3 sm:px-6 lg:px-10 py-4 sm:py-8 pb-24 sm:pb-16 flex flex-col">
          <div className="flex-1">
            {!pastExamsOpen &&
              !studyScheduleOpen &&
              !paragraphStationOpen &&
              !skillsToolsOpen &&
              activeSubject !== 'all' &&
              selectedTopic && (
              <SubjectCatalogBar
                subjectId={activeSubject}
                units={getUnitsBySubject(activeSubject)}
                selectedTopicId={selectedTopicId}
                completedTopicIds={progress.completedTopicIds}
                favoriteTopicIds={progress.favoriteTopicIds}
                personalNotes={progress.personalNotes}
                quizScores={progress.quizScores}
                catalogViewOpen={catalogViewOpen}
                onToggleCatalogView={setCatalogViewOpen}
                onSelectTopic={handleSelectTopic}
                onStartTopicQuiz={handleStartTopicQuiz}
              />
            )}

            {studyScheduleOpen ? (
              <StudyScheduleView
                onGoHome={() => setStudyScheduleOpen(false)}
                onStartEvent={handleStartScheduleEvent}
                onOpenWhiteboard={() => setWhiteboardOpen(true)}
              />
            ) : paragraphStationOpen ? (
              <ParagraphStationView
                initialSubtopicId={paragraphInitialSubtopic}
                initialNonce={paragraphLaunchNonce}
                onGoHome={() => handleSelectSubject('all')}
                onOpenWhiteboard={() => setWhiteboardOpen(true)}
                onOpenWrongNotebook={() => handleOpenSkillsTools('wrong-notebook')}
              />
            ) : skillsToolsOpen ? (
              <SkillsToolsHub
                initialTab={skillsInitialTab}
                initialNonce={skillsLaunchNonce}
                onGoHome={() => handleSelectSubject('all')}
              />
            ) : pastExamsOpen ? (
              <LgsPastExamsView
                initialSection={pastExamsSection}
                onGoHome={() => handleSelectSubject('all')}
                onOpenWhiteboard={() => setWhiteboardOpen(true)}
              />
            ) : selectedTopic ? (
              <TopicContent
                topic={selectedTopic}
                subjectUnits={getUnitsBySubject(selectedTopic.subjectId)}
                isCompleted={progress.completedTopicIds.includes(selectedTopic.id)}
                isFavorite={progress.favoriteTopicIds.includes(selectedTopic.id)}
                personalNote={progress.personalNotes[selectedTopic.id] ?? ''}
                lastQuizScore={progress.quizScores[selectedTopic.id]}
                subjectStats={getSubjectSuccessStats(
                  selectedTopic.subjectId,
                  progress.quizScores,
                  progress.subjectMixedScores
                )}
                accentHex={theme.accent}
                studentName={onboarding.studentName}
                onToggleComplete={handleToggleComplete}
                onToggleFavorite={handleToggleFavorite}
                onSaveNote={handleSaveNote}
                onStartTopicQuiz={handleStartTopicQuiz}
                onStartVocabQuiz={handleStartVocabQuiz}
                onStartFullVocabMarathon={handleStartFullVocabMarathon}
                onStartMixedQuiz={handleStartMixedQuiz}
                onSelectTopic={handleSelectTopic}
                onOpenUnitDrawer={() => setDrawerOpen(true)}
                onOpenWhiteboard={() => setWhiteboardOpen(true)}
                onOpenParagraphStation={() => handleOpenParagraphStation(null)}
                onGoHome={() => handleSelectSubject('all')}
              />
            ) : (
              <DashboardOverview
                completedTopicIds={progress.completedTopicIds}
                favoriteTopicIds={progress.favoriteTopicIds}
                quizScores={progress.quizScores}
                subjectMixedScores={progress.subjectMixedScores}
                generalMixedScore={progress.generalMixedScore}
                studentName={onboarding.studentName}
                onSelectSubject={(subj) => handleSelectSubject(subj)}
                onSelectTopic={handleSelectTopic}
                onStartMixedQuiz={handleStartMixedQuiz}
                onOpenWhiteboard={() => setWhiteboardOpen(true)}
                onOpenPastExams={handleOpenPastExams}
                onOpenParagraphStation={handleOpenParagraphStation}
                onOpenSkillsTools={handleOpenSkillsTools}
              />
            )}
          </div>

          <footer className="mt-10 sm:mt-12 pt-5 border-t border-[var(--glass-border-outer)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[var(--text-primary)]">dersnotu</span>
              <span aria-hidden="true">·</span>
              <span>Hazırlayan: Ahmet Güllü</span>
              <span aria-hidden="true">·</span>
              <a
                href="mailto:ahmetgullu0038@gmail.com"
                className="accent-text hover:underline font-medium"
              >
                ahmetgullu0038@gmail.com
              </a>
            </div>
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="min-h-[36px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              Hakkımızda →
            </button>
          </footer>
        </main>
      </div>
      </div>

      <AiTutorWidget topic={selectedTopic} />

      <QuizModal
        session={quizSession}
        nextTopic={nextTopicForModal}
        accentHex={theme.accent}
        studentName={onboarding.studentName}
        onClose={() => setQuizSession(null)}
        onOpenWhiteboard={() => setWhiteboardOpen(true)}
        onCompleteQuiz={handleCompleteQuiz}
        onSelectTopic={handleSelectTopic}
      />

      <WhiteboardModal
        isOpen={whiteboardOpen}
        onClose={() => setWhiteboardOpen(false)}
        resolvedDark={effectiveDark}
        accentHex={theme.accent}
        lowSystemMode={effectiveLowSystemMode}
        elements={boardElements}
        redoStack={boardRedoStack}
        onChangeElements={(next, nextRedo) => {
          setBoardElements(next);
          if (nextRedo !== undefined) {
            setBoardRedoStack(nextRedo);
          }
        }}
      />

      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />

      <StudyTimerModal
        isOpen={timerOpen}
        onClose={() => setTimerOpen(false)}
        timer={timer}
        onSelectMode={handleTimerSelectMode}
        onSelectPreset={handleTimerSelectPreset}
        onToggleRun={handleTimerToggleRun}
        onReset={handleTimerReset}
        onToggleSound={() =>
          setTimer((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
        }
        onDismissFinished={() =>
          setTimer((prev) => ({
            ...prev,
            justFinished: false,
            secondsLeft: prev.presetMinutes * 60,
          }))
        }
      />

      <TimerDynamicIsland
        visible={timer.justFinished}
        presetMinutes={timer.presetMinutes}
        onClose={() =>
          setTimer((prev) => ({
            ...prev,
            justFinished: false,
            secondsLeft: prev.presetMinutes * 60,
          }))
        }
      />

      <SettingsPopover
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        theme={theme}
        resolvedDark={effectiveDark}
        hardwareCapabilities={hardwareCapabilities}
        firstVisitFps={firstVisitFps}
        autoLowSystem={autoLowSystem}
        effectiveLowSystemMode={effectiveLowSystemMode}
        onChangeTheme={handleChangeTheme}
        dailyGoal={progress.dailyGoal}
        onChangeDailyGoal={(goal) =>
          setProgress((prev) => ({ ...prev, dailyGoal: goal }))
        }
        onResetProgress={() => setProgress(createDefaultProgress())}
        onFactoryReset={() => {
          try {
            localStorage.removeItem(THEME_STORAGE_KEY);
            localStorage.removeItem(PROGRESS_STORAGE_KEY);
            localStorage.removeItem(TIMER_STORAGE_KEY);
            localStorage.removeItem(ONBOARDING_STORAGE_KEY);
            resetPomodoroStorage();
            clearFirstVisitFpsResult();
          } catch {
            // ignore
          }
          setTheme(DEFAULT_THEME);
          setProgress(createDefaultProgress());
          setFirstVisitFps(null);
          setSetupIntroDone(false);
          setActiveSubject('all');
          setSelectedTopicId(null);
          setPastExamsOpen(false);
          setStudyScheduleOpen(false);
          setParagraphStationOpen(false);
          setSkillsToolsOpen(false);
          setDrawerOpen(false);
          setTourOpen(false);
          setOnboarding({ completed: false, studentName: '' });
          setSetupOpen(true);
        }}
        onReplayTour={() => setTourOpen(true)}
        onReplaySetup={() => {
          setSetupIntroDone(false);
          setSetupOpen(true);
        }}
      />

      <OnboardingFlow
        isOpen={setupOpen}
        theme={theme}
        resolvedDark={effectiveDark}
        dailyGoal={progress.dailyGoal}
        initialName={onboarding.studentName}
        onIntroComplete={() => setSetupIntroDone(true)}
        onChangeTheme={handleChangeTheme}
        onChangeDailyGoal={(goal) =>
          setProgress((prev) => ({ ...prev, dailyGoal: goal }))
        }
        onFinish={({ studentName, discoverySource, startTour }) => {
          setOnboarding({
            completed: true,
            studentName,
            discoverySource,
            tourCompleted: !startTour,
          });
          setSetupOpen(false);
          if (startTour) {
            window.setTimeout(() => setTourOpen(true), 220);
          }
        }}
      />

      <GuidedTour
        isOpen={tourOpen}
        onClose={() => {
          setTourOpen(false);
          setOnboarding((prev) => ({ ...prev, tourCompleted: true }));
        }}
      />

      {/* Floating Active Study Schedule Session Tracker */}
      {activeScheduleEvent && (
        <aside
          aria-label="Aktif Ders Programı Çalışma Takibi"
          className="fixed bottom-20 sm:bottom-6 right-3 sm:right-6 z-40 max-w-sm w-[calc(100vw-1.5rem)] sm:w-auto rounded-2xl liquid-glass-elevated border border-[var(--accent)] shadow-2xl p-3 flex items-center justify-between gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl accent-bg flex items-center justify-center shrink-0 shadow-xs">
              <Clock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase font-bold text-[var(--text-secondary)] truncate">
                Ders Programı Takibi
              </div>
              <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                {activeScheduleEvent.topicTitle}
              </div>
              <div className="text-[11px] font-mono font-bold accent-text tabular-nums">
                {timerDisplay} {timer.mode === 'countdown' ? 'kaldı' : ''}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleTimerToggleRun}
              title={timer.isRunning ? 'Durdur' : 'Devam Et'}
              className="w-8 h-8 rounded-xl flex items-center justify-center liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors border border-[var(--glass-border-outer)]"
            >
              {timer.isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={() => setTimerOpen(true)}
              title="Zamanlayıcıyı Aç"
              className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold accent-bg hover:opacity-95 transition-opacity"
            >
              Aç
            </button>
            <button
              type="button"
              onClick={() => setActiveScheduleEvent(null)}
              title="Takibi Kapat"
              className="w-7 h-7 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>
      )}
      {/* Session Recovery Prompt Modal */}
      {showRecoveryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-glass-enter">
          <div className="w-full max-w-md rounded-3xl liquid-glass-elevated p-6 sm:p-7 space-y-5 border border-[var(--glass-border)] shadow-2xl">
            <div className="w-12 h-12 rounded-2xl accent-soft-bg border border-[var(--accent)]/30 flex items-center justify-center mx-auto shadow-sm">
              <Clock className="w-6 h-6 accent-text" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                Kaldığın yerden devam edilsin mi?
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Daha önceki oturumunda yarım kalan bir test, açık ders notu, program veya sayaç etkinliği tespit ettik. Kaldığın yerden anında devam edebilirsin.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (pendingCheckpoint) {
                    setActiveSubject(pendingCheckpoint.activeSubject);
                    setSelectedTopicId(pendingCheckpoint.selectedTopicId);
                    setPastExamsOpen(pendingCheckpoint.pastExamsOpen);
                    setStudyScheduleOpen(pendingCheckpoint.studyScheduleOpen);
                    setParagraphStationOpen(pendingCheckpoint.paragraphStationOpen);
                    setSkillsToolsOpen(pendingCheckpoint.skillsToolsOpen);
                    setSkillsInitialTab(pendingCheckpoint.skillsInitialTab);
                    if (pendingCheckpoint.quizSession) {
                      setQuizSession(pendingCheckpoint.quizSession);
                    }
                    if (pendingCheckpoint.timerRunning) {
                      setTimer((prev) => ({ ...prev, isRunning: true }));
                    }
                  }
                  setShowRecoveryModal(false);
                  setPendingCheckpoint(null);
                  try {
                    localStorage.removeItem(SESSION_CHECKPOINT_KEY);
                  } catch {
                    // ignore
                  }
                }}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm"
              >
                <span>Evet, Devam Et</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowRecoveryModal(false);
                  setPendingCheckpoint(null);
                  try {
                    localStorage.removeItem(SESSION_CHECKPOINT_KEY);
                  } catch {
                    // ignore
                  }
                }}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <span>Hayır, Ana Sayfa</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subject-Specific Resume Prompt Modal */}
      {pendingSubjectCheckpoint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-glass-enter">
          <div className="w-full max-w-md rounded-3xl liquid-glass-elevated p-6 sm:p-7 space-y-5 border border-[var(--glass-border)] shadow-2xl">
            <div className="w-12 h-12 rounded-2xl accent-soft-bg border border-[var(--accent)]/30 flex items-center justify-center mx-auto shadow-sm">
              <Clock className="w-6 h-6 accent-text" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {pendingSubjectCheckpoint.subjectTitle} Dersinde Kaldığın Yerden Devam Edilsin mi?
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Bu derste daha önce{' '}
                <span className="font-semibold text-[var(--text-primary)]">
                  {pendingSubjectCheckpoint.topicTitle || 'Konu / Test'}
                </span>{' '}
                üzerinde çalışıyordun. Kaldığın konuya ve teste anında dönebilir veya üniteyi baştan açabilirsin.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  proceedSelectSubject(
                    pendingSubjectCheckpoint.subjectId,
                    pendingSubjectCheckpoint.topicId
                  );
                  if (pendingSubjectCheckpoint.activeQuizSession) {
                    setQuizSession(pendingSubjectCheckpoint.activeQuizSession);
                  }
                  if (pendingSubjectCheckpoint.pastExamsOpen) {
                    setPastExamsOpen(true);
                    setPastExamsSection(pendingSubjectCheckpoint.pastExamsSection || 'all');
                  }
                  setPendingSubjectCheckpoint(null);
                }}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm"
              >
                <span>Evet, Kaldığım Yerden</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem(
                      SUBJECT_CHECKPOINT_PREFIX + pendingSubjectCheckpoint.subjectId
                    );
                  } catch {
                    // ignore
                  }
                  proceedSelectSubject(pendingSubjectCheckpoint.subjectId, null);
                  setPendingSubjectCheckpoint(null);
                }}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <span>1. Üniteden Başla</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </MotionConfig>
  );
}
