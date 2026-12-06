import { SubjectId } from './curriculum';

export interface StudyEvent {
  id: string;
  date: string; // 'YYYY-MM-DD'
  subjectId: SubjectId;
  topicTitle: string;
  targetMinutes: number;
  remainingMinutes: number;
  completed: boolean;
  color: string;
}

export interface StudyScheduleSettings {
  dailyTargetHours: number;
  selectedSubjects: SubjectId[];
}
