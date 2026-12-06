import { TimerSoundId } from '../utils/timerSounds';

export type SubjectId =
  | 'inkilap'
  | 'matematik'
  | 'fen'
  | 'turkce'
  | 'din'
  | 'ingilizce';

export type DiagramType =
  | 'math-ebob-ekok'
  | 'math-exponents'
  | 'math-roots'
  | 'math-data'
  | 'math-probability'
  | 'math-algebra'
  | 'math-linear'
  | 'math-inequality'
  | 'math-triangles'
  | 'math-similarity'
  | 'math-transform'
  | 'math-solids'
  | 'fen-seasons'
  | 'fen-dna'
  | 'fen-pressure'
  | 'fen-matter'
  | 'fen-machines'
  | 'fen-energy'
  | 'fen-electric'
  | 'turkce-meaning'
  | 'turkce-syntax'
  | 'turkce-visual'
  | 'turkce-logic'
  | 'ingilizce-tenses'
  | 'ingilizce-vocab'
  | 'inkilap-timeline'
  | 'inkilap-map'
  | 'din-pillars';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  unitCount: number;
  badgeColor: string;
}

export interface ConceptBlock {
  title: string;
  detail: string;
  analogy?: string;
  examTip?: string;
}

export interface RuleCard {
  title: string;
  expression?: string;
  description: string;
}

export interface WorkedExample {
  title?: string;
  level?: 'Temel' | 'Orta' | 'LGS Yeni Nesil';
  question: string;
  steps: string[];
  answer: string;
}

export interface PitfallItem {
  mistake: string;
  correction: string;
}

export interface ComparisonTableData {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface MiniCheckItem {
  prompt: string;
  answer: string;
  why: string;
}

export interface TopicEnrichment {
  introStory?: string;
  conceptDetails?: Record<number, { detail?: string; analogy?: string; examTip?: string }>;
  extraConcepts?: ConceptBlock[];
  extraRules?: RuleCard[];
  workedExamples?: WorkedExample[];
  comparisonTable?: ComparisonTableData;
  pitfalls?: PitfallItem[];
  miniChecks?: MiniCheckItem[];
  studyChecklist?: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface VocabItem {
  en: string;
  tr: string;
  type?: 'isim' | 'fiil' | 'sıfat' | 'zarf' | 'kalıp';
}

export interface TopicUnit {
  id: string;
  subjectId: SubjectId;
  unitNumber: number;
  unitTitle: string;
  topicTitle: string;
  summary: string;
  introStory?: string;
  goldenKey: string;
  keywords: string[];
  concepts: ConceptBlock[];
  rules: RuleCard[];
  workedExample: WorkedExample;
  workedExamples?: WorkedExample[];
  comparisonTable?: ComparisonTableData;
  pitfalls?: PitfallItem[];
  miniChecks?: MiniCheckItem[];
  studyChecklist?: string[];
  diagramType: DiagramType;
  diagramCaption: string;
  questions: QuizQuestion[];
  vocabulary?: VocabItem[];
  vocabQuiz?: QuizQuestion[];
}

export interface QuizScoreRecord {
  score: number;
  total: number;
  date: string;
}

export interface UserProgress {
  completedTopicIds: string[];
  favoriteTopicIds: string[];
  personalNotes: Record<string, string>;
  quizScores: Record<string, QuizScoreRecord>;
  subjectMixedScores?: Partial<Record<SubjectId, QuizScoreRecord>>;
  generalMixedScore?: QuizScoreRecord;
  dailyGoal: number;
  todayCompletedCount: number;
  lastActiveDate: string;
}

export interface CustomWallpaper {
  id: string;
  name: string;
  imageUrl: string;
  isDarkSurface: boolean;
  suggestedAccent?: string;
}

export interface ThemeSettings {
  mode: 'system' | 'light' | 'dark';
  accent: string;
  autoAccentFromBg?: boolean;
  translucency?: number;
  blurLevel?: number;
  pureGlass?: boolean;
  lowSystemMode?: 'auto' | 'on' | 'off';
  timerSoundId?: TimerSoundId;
  backgroundId?: string;
  customBgColor?: string;
  customGlassColor?: string;
  patternColor?: string;
  patternOpacity?: number;
  animatedBg?: boolean;
  customWallpapers?: CustomWallpaper[];
}

export type AmbientTrackMode =
  | 'lofi-warm'
  | 'jazz-night'
  | 'classical-piano'
  | 'guitar-chill'
  | 'space-ambient'
  | 'tibetan-zen'
  | 'rain'
  | 'ocean'
  | 'forest'
  | 'cafe'
  | 'pink-noise'
  | 'brown-focus';

export interface PomodoroTrack {
  id: string;
  title: string;
  subtitle: string;
  kind: 'ambient' | 'youtube';
  ambientMode?: AmbientTrackMode;
  youtubeId?: string;
  youtubeUrl?: string;
}

export interface UserOnboardingState {
  completed: boolean;
  studentName: string;
  discoverySource?: string;
  tourCompleted?: boolean;
}
