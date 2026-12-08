export type ParagraphGroupId = 'A' | 'B' | 'C' | 'D';

export type ParagraphDifficulty = 'kolay' | 'orta' | 'lgs-zor';

export interface ParagraphCategoryGroup {
  id: ParagraphGroupId;
  title: string;
  shortTitle: string;
  targetCount: number;
  description: string;
}

export interface ParagraphSubtopic {
  id: string;
  groupId: ParagraphGroupId;
  title: string;
  targetCount: number;
  hint: string;
}

export interface ParagraphSvgDataPoint {
  label: string;
  value: number;
  secondaryValue?: number;
  unit?: string;
  note?: string;
  color?: string;
}

export interface ParagraphSvgChart {
  kind: 'bar' | 'pie' | 'line' | 'table' | 'infographic';
  title: string;
  subtitle?: string;
  xLabel?: string;
  yLabel?: string;
  columns?: string[];
  data: ParagraphSvgDataPoint[];
}

export interface ParagraphQuestion {
  id: string;
  groupId: ParagraphGroupId;
  subtopicId: string;
  difficulty: ParagraphDifficulty;
  passage: string;
  secondPassage?: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  svgChart?: ParagraphSvgChart;
  wordCount?: number;
  source?: 'seed' | 'import' | 'ai';
  createdAt?: string;
}

export interface ParagraphSolvedRecord {
  questionId: string;
  correct: boolean;
  userIndex: number;
  wpm: number;
  secondsSpent: number;
  solvedAt: string;
}

export type ErrorReason = 'Dikkat' | 'Bilgi Eksiği' | 'Süre' | 'Yorum';

export interface WrongNotebookEntry {
  id: string;
  questionId: string;
  sourceType: 'paragraph' | 'topic' | 'mixed' | 'past' | 'diagnostic' | 'vocab';
  subjectLabel: string;
  topicLabel: string;
  passage?: string;
  question: string;
  options: string[];
  correctIndex: number;
  userSelectedIndex: number | null;
  explanation: string;
  reason: ErrorReason;
  createdAt: string;
  nextReview2DaysAt: string;
  nextReview7DaysAt: string;
  reviewCount: number;
  lastReviewedAt?: string;
  resolved?: boolean;
}

export interface MockExamSubjectScore {
  correct: number;
  wrong: number;
}

export interface MockExamRecord {
  id: string;
  title: string;
  date: string;
  subjects: {
    turkce: MockExamSubjectScore;
    matematik: MockExamSubjectScore;
    fen: MockExamSubjectScore;
    inkilap: MockExamSubjectScore;
    din: MockExamSubjectScore;
    ingilizce: MockExamSubjectScore;
  };
  totalNet: number;
  estimatedScore: number;
  estimatedPercentile: number;
}
