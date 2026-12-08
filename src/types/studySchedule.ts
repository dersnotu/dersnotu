import { SubjectId } from './curriculum';

export type ScheduleActivityType = 'topic' | 'quiz' | 'vocab' | 'paragraph';

export interface StudyEvent {
  id: string;
  date: string; // 'YYYY-MM-DD'
  subjectId: SubjectId;
  unitNumber?: number;
  unitTitle?: string;
  topicId: string;
  topicTitle: string;
  activityType: ScheduleActivityType;
  targetMinutes: number;
  remainingMinutes: number;
  completed: boolean;
  color: string;
  startTimeLabel?: string; // e.g. '16:30 - 17:15'
  priority?: 'high' | 'normal';
  source?: 'manual' | 'preset' | 'ai-school' | 'ai-diagnostic';
}

export interface StudyScheduleSettings {
  dailyTargetHours: number;
  selectedSubjects: SubjectId[];
}

export type WeekdayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri';
export type FullWeekDayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type SchoolLessonSlot = SubjectId | 'other' | '';

export interface SchoolTimetable {
  lessonCount: 6 | 7 | 8;
  studyStartTime: string; // 'HH:mm', e.g. '16:30'
  days: Record<WeekdayKey, SchoolLessonSlot[]>;
}

export interface DailyDurationConfig {
  hours: number;
  minutes: number;
}

export type WeeklyDurationMap = Record<FullWeekDayKey, DailyDurationConfig>;

export interface DiagnosticTopicStat {
  topicId: string;
  topicTitle: string;
  unitTitle: string;
  subjectId: SubjectId;
  correct: number;
  total: number;
  pct: number;
  status: 'strong' | 'weak';
}

export interface DiagnosticSubjectStat {
  subjectId: SubjectId;
  correct: number;
  total: number;
  pct: number;
}

export interface DiagnosticAnalysis {
  completedAt: string;
  totalCorrect: number;
  totalQuestions: number;
  overallPct: number;
  subjectStats: DiagnosticSubjectStat[];
  topicStats: DiagnosticTopicStat[];
  weakTopics: DiagnosticTopicStat[];
  strongTopics: DiagnosticTopicStat[];
}
