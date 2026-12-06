import { SubjectId } from './curriculum';

export type ScheduleActivityType = 'topic' | 'quiz' | 'vocab';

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
}

export interface StudyScheduleSettings {
  dailyTargetHours: number;
  selectedSubjects: SubjectId[];
}

