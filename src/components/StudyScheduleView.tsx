import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenText,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  FileQuestion,
  GraduationCap,
  Loader2,
  Pencil,
  Play,
  Plus,
  School,
  Sparkles,
  Target,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import {
  DailyDurationConfig,
  DiagnosticAnalysis,
  FullWeekDayKey,
  ScheduleActivityType,
  SchoolLessonSlot,
  SchoolTimetable,
  StudyEvent,
  WeekdayKey,
  WeeklyDurationMap,
} from '../types/studySchedule';
import { SubjectId, TopicUnit } from '../types/curriculum';
import { getSubjectInfo, ALL_UNITS, getUnitsBySubject } from '../data/curriculum';
import {
  formatTurkishDateFull,
  getAcademicCalendarSummary,
  getCoveredUnitsUpToDate,
  getCurrentFocusUnits,
} from '../data/mebCurriculumCalendar';
import { generateAiScheduleWithGemini, useAiCooldownSeconds } from '../utils/lgsAiSolver';
import { PARAGRAPH_SUBTOPICS, getParagraphSubtopic } from '../data/paragraphCategories';
import { DiagnosticQuizModal } from './DiagnosticQuizModal';
import { GlassCheckbox } from './GlassCheckbox';
import { GlassSelect } from './GlassSelect';

type ScheduleWorkspaceTab = 'schedule' | 'preset' | 'school-ai' | 'diagnostic';

interface StudyScheduleViewProps {
  onGoHome: () => void;
  onStartEvent?: (event: StudyEvent, topic: TopicUnit) => void;
  onOpenWhiteboard?: () => void;
}

export const STUDY_SCHEDULE_STORAGE_KEY = 'dersnotu_lgs_study_schedule_v1';
export const STUDY_SCHEDULE_EVENT_NAME = 'study-schedule-updated';
export const SCHOOL_TIMETABLE_STORAGE_KEY = 'dersnotu_lgs_school_timetable_v1';
export const DIAGNOSTIC_ANALYSIS_STORAGE_KEY = 'dersnotu_lgs_diagnostic_v1';

const SUBJECT_COLORS: Record<SubjectId, string> = {
  matematik: '#f59e0b', // Amber
  fen: '#10b981',       // Green
  turkce: '#3b82f6',    // Blue
  inkilap: '#8b5cf6',   // Purple
  din: '#06b6d4',       // Cyan
  ingilizce: '#ec4899', // Pink
};

const SUBJECT_LIST: SubjectId[] = [
  'matematik',
  'fen',
  'turkce',
  'inkilap',
  'din',
  'ingilizce',
];

const WEEKDAY_ROWS: { key: WeekdayKey; label: string }[] = [
  { key: 'mon', label: 'Pazartesi' },
  { key: 'tue', label: 'Salı' },
  { key: 'wed', label: 'Çarşamba' },
  { key: 'thu', label: 'Perşembe' },
  { key: 'fri', label: 'Cuma' },
];

const FULL_WEEK_DAYS: { key: FullWeekDayKey; label: string; short: string }[] = [
  { key: 'mon', label: 'Pazartesi', short: 'Pzt' },
  { key: 'tue', label: 'Salı', short: 'Sal' },
  { key: 'wed', label: 'Çarşamba', short: 'Çar' },
  { key: 'thu', label: 'Perşembe', short: 'Per' },
  { key: 'fri', label: 'Cuma', short: 'Cum' },
  { key: 'sat', label: 'Cumartesi', short: 'Cmt' },
  { key: 'sun', label: 'Pazar', short: 'Paz' },
];

const DEFAULT_WEEKLY_DURATIONS: WeeklyDurationMap = {
  mon: { hours: 2, minutes: 0 },
  tue: { hours: 2, minutes: 0 },
  wed: { hours: 2, minutes: 0 },
  thu: { hours: 2, minutes: 0 },
  fri: { hours: 2, minutes: 0 },
  sat: { hours: 3, minutes: 0 },
  sun: { hours: 3, minutes: 0 },
};

function createDefaultSchoolTimetable(): SchoolTimetable {
  const emptyRow = (): SchoolLessonSlot[] => Array(8).fill('');
  return {
    lessonCount: 7,
    studyStartTime: '16:30',
    days: {
      mon: emptyRow(),
      tue: emptyRow(),
      wed: emptyRow(),
      thu: emptyRow(),
      fri: emptyRow(),
    },
  };
}

function formatLocalYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseLocalYmd(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function shiftDateString(dateStr: string, deltaDays: number): string {
  const d = parseLocalYmd(dateStr);
  d.setDate(d.getDate() + deltaDays);
  return formatLocalYmd(d);
}

function getFullWeekDayKeyFromDate(dateStr: string): FullWeekDayKey {
  const d = parseLocalYmd(dateStr);
  const map: FullWeekDayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  return map[d.getDay()];
}

function formatMinutes(mins: number): string {
  const safe = Math.max(0, Math.round(mins));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  if (h > 0 && m > 0) return `${h} saat ${m} dakika`;
  if (h > 0) return `${h} saat`;
  return `${m} dakika`;
}

function formatShortMinutes(mins: number): string {
  const safe = Math.max(0, Math.round(mins));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  if (h > 0 && m > 0) return `${h} sa ${m} dk`;
  if (h > 0) return `${h} sa`;
  return `${m} dk`;
}

function getDayName(dateStr: string): string {
  const dateObj = parseLocalYmd(dateStr);
  const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  return `${dateObj.getDate()} ${days[dateObj.getDay()]}`;
}

function getDayOfWeekShort(dateStr: string): string {
  const dateObj = parseLocalYmd(dateStr);
  const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  return days[dateObj.getDay()];
}

function getMonthYearTitle(dateStr: string): string {
  const dateObj = parseLocalYmd(dateStr);
  const months = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
  ];
  return `${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

export const StudyScheduleView: React.FC<StudyScheduleViewProps> = ({
  onGoHome,
  onStartEvent,
  onOpenWhiteboard,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [events, setEvents] = useState<StudyEvent[]>(() => {
    try {
      const saved = localStorage.getItem(STUDY_SCHEDULE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StudyEvent[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [schoolTimetable, setSchoolTimetable] = useState<SchoolTimetable>(() => {
    try {
      const raw = localStorage.getItem(SCHOOL_TIMETABLE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SchoolTimetable;
        if (parsed && parsed.days && parsed.lessonCount) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return createDefaultSchoolTimetable();
  });

  const [lastDiagnostic, setLastDiagnostic] = useState<DiagnosticAnalysis | null>(() => {
    try {
      const raw = localStorage.getItem(DIAGNOSTIC_ANALYSIS_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as DiagnosticAnalysis;
    } catch {
      // ignore
    }
    return null;
  });

  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const [addModalDate, setAddModalDate] = useState<string | null>(null);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [moveNotice, setMoveNotice] = useState<{ text: string; targetDate: string } | null>(null);
  const [coachNoteBanner, setCoachNoteBanner] = useState<string | null>(null);

  // Active workspace tab (keeps all schedule builders inside the unified Liquid Glass canvas)
  const [activeTab, setActiveTab] = useState<ScheduleWorkspaceTab>('schedule');

  // Requirement 1: Hazır Program Oluştur state
  const [weeklyDurations, setWeeklyDurations] = useState<WeeklyDurationMap>(
    DEFAULT_WEEKLY_DURATIONS
  );
  const [presetReplaceWeek, setPresetReplaceWeek] = useState(true);
  const [showCoveredPreview, setShowCoveredPreview] = useState(false);

  // Requirement 2: Okul Ders Programına Göre AI ile Oluştur state
  const [schoolAiReplaceWeek, setSchoolAiReplaceWeek] = useState(true);
  const [schoolAiLoading, setSchoolAiLoading] = useState(false);
  const [schoolAiError, setSchoolAiError] = useState<string | null>(null);
  const cooldownSec = useAiCooldownSeconds();

  // Cascading form state for Add Event Modal
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('matematik');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [selectedActivityType, setSelectedActivityType] = useState<ScheduleActivityType>('topic');
  const [selectedParagraphSubtopicId, setSelectedParagraphSubtopicId] = useState<string>(
    PARAGRAPH_SUBTOPICS[0].id
  );
  const [targetHours, setTargetHours] = useState<number>(1);
  const [targetMinutes, setTargetMinutes] = useState<number>(30);

  // Sync events with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STUDY_SCHEDULE_STORAGE_KEY, JSON.stringify(events));
    } catch {
      // ignore
    }
  }, [events]);

  // Sync school timetable with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SCHOOL_TIMETABLE_STORAGE_KEY, JSON.stringify(schoolTimetable));
    } catch {
      // ignore
    }
  }, [schoolTimetable]);

  // Listen to external updates from App.tsx (e.g. running timer decrements)
  useEffect(() => {
    const handleStorageUpdate = () => {
      try {
        const raw = localStorage.getItem(STUDY_SCHEDULE_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setEvents((prev) => (JSON.stringify(prev) === raw ? prev : parsed));
          }
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener(STUDY_SCHEDULE_EVENT_NAME, handleStorageUpdate);
    return () => window.removeEventListener(STUDY_SCHEDULE_EVENT_NAME, handleStorageUpdate);
  }, []);

  // Academic calendar summary based on current device date
  const calendarSummary = useMemo(() => getAcademicCalendarSummary(new Date()), []);

  // Compute available units for selectedSubject
  const subjectUnits = useMemo(() => {
    return getUnitsBySubject(selectedSubject);
  }, [selectedSubject]);

  useEffect(() => {
    if (subjectUnits.length > 0) {
      setSelectedUnitId(subjectUnits[0].id);
      setSelectedTopicId(subjectUnits[0].id);
    }
  }, [selectedSubject, subjectUnits]);

  useEffect(() => {
    if (selectedUnitId) {
      setSelectedTopicId(selectedUnitId);
    }
  }, [selectedUnitId]);

  const activeModalTopic = useMemo(() => {
    return ALL_UNITS.find((u) => u.id === selectedTopicId) || subjectUnits[0] || ALL_UNITS[0];
  }, [selectedTopicId, subjectUnits]);

  // Generate 7 days for current week offset using local dates
  const weekDays = useMemo(() => {
    const list: string[] = [];
    const base = new Date();
    base.setDate(base.getDate() + currentWeekOffset * 7);
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      list.push(formatLocalYmd(d));
    }
    return list;
  }, [currentWeekOffset]);

  // Overall stats
  const totalEventsCount = events.length;
  const completedEventsCount = events.filter((e) => e.completed).length;
  const progressPct =
    totalEventsCount > 0 ? Math.round((completedEventsCount / totalEventsCount) * 100) : 0;

  const handleToggleComplete = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== id) return ev;
        const nextCompleted = !ev.completed;
        return {
          ...ev,
          completed: nextCompleted,
          remainingMinutes: nextCompleted ? 0 : ev.targetMinutes,
        };
      })
    );
  };

  const handleDeleteEvent = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (editingCardId === id) {
      setEditingCardId(null);
    }
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
  };

  // Requirement 3: Shift an event -1 or +1 day
  const handleShiftEventDay = (id: string, deltaDays: -1 | 1, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    let movedToDate = '';
    let movedTopicTitle = '';

    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== id) return ev;
        movedToDate = shiftDateString(ev.date, deltaDays);
        movedTopicTitle = ev.topicTitle;
        return {
          ...ev,
          date: movedToDate,
        };
      })
    );

    if (movedToDate && !weekDays.includes(movedToDate)) {
      setMoveNotice({
        text: `"${movedTopicTitle}" etkinliği ${getDayName(movedToDate)} gününe taşındı.`,
        targetDate: movedToDate,
      });
    } else {
      setMoveNotice(null);
    }
  };

  const handleJumpToDateWeek = (targetDateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = parseLocalYmd(targetDateStr);
    target.setHours(0, 0, 0, 0);
    const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const offset = Math.floor(diffDays / 7);
    setCurrentWeekOffset(offset);
    setMoveNotice(null);
  };

  const handleOpenAddModal = (dateStr: string) => {
    setAddModalDate(dateStr);
    setSelectedSubject('matematik');
    const mathUnits = getUnitsBySubject('matematik');
    if (mathUnits.length > 0) {
      setSelectedUnitId(mathUnits[0].id);
      setSelectedTopicId(mathUnits[0].id);
    }
    setSelectedActivityType('topic');
    setSelectedParagraphSubtopicId(PARAGRAPH_SUBTOPICS[0].id);
    setTargetHours(1);
    setTargetMinutes(0);
  };

  const handleAddEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addModalDate) return;
    const totalMins = targetHours * 60 + targetMinutes;
    if (totalMins <= 0) return;

    if (selectedActivityType === 'paragraph') {
      const sub = getParagraphSubtopic(selectedParagraphSubtopicId) ?? PARAGRAPH_SUBTOPICS[0];
      const newEv: StudyEvent = {
        id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        date: addModalDate,
        subjectId: 'turkce',
        unitTitle: `Paragraf İstasyonu · Grup ${sub.groupId}`,
        topicId: `para:${sub.id}`,
        topicTitle: sub.title,
        activityType: 'paragraph',
        targetMinutes: totalMins,
        remainingMinutes: totalMins,
        completed: false,
        color: SUBJECT_COLORS.turkce,
        source: 'manual',
      };
      setEvents((prev) => [...prev, newEv]);
      setAddModalDate(null);
      return;
    }

    if (!activeModalTopic) return;

    const newEv: StudyEvent = {
      id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: addModalDate,
      subjectId: selectedSubject,
      unitNumber: activeModalTopic.unitNumber,
      unitTitle: activeModalTopic.unitTitle,
      topicId: activeModalTopic.id,
      topicTitle: activeModalTopic.topicTitle,
      activityType: selectedActivityType,
      targetMinutes: totalMins,
      remainingMinutes: totalMins,
      completed: false,
      color: SUBJECT_COLORS[selectedSubject],
      source: 'manual',
    };

    setEvents((prev) => [...prev, newEv]);
    setAddModalDate(null);
  };

  const handleCardStart = (ev: StudyEvent) => {
    const topic =
      ALL_UNITS.find((u) => u.id === ev.topicId) ||
      ALL_UNITS.find((u) => u.subjectId === ev.subjectId) ||
      ALL_UNITS[0];

    if (onStartEvent) {
      onStartEvent(ev, topic);
    }
  };

  // Requirement 1: Generate Preset Schedule from MEB Curriculum & Per-Day Durations
  const handleGeneratePresetSchedule = () => {
    const now = new Date();
    const covered = getCoveredUnitsUpToDate(now);
    const recent = getCurrentFocusUnits(now);
    const recentIds = new Set(recent.map((u) => u.id));

    // Order pool: recent active focus units first, then earlier covered units interleaved by subject
    const recentUnits = covered.filter((u) => recentIds.has(u.id));
    const earlierUnits = covered.filter((u) => !recentIds.has(u.id));

    const interleaveBySubject = (units: TopicUnit[]): TopicUnit[] => {
      const buckets: Record<SubjectId, TopicUnit[]> = {
        matematik: [],
        fen: [],
        turkce: [],
        inkilap: [],
        din: [],
        ingilizce: [],
      };
      units.forEach((u) => buckets[u.subjectId].push(u));
      const result: TopicUnit[] = [];
      let added = true;
      while (added) {
        added = false;
        for (const sid of SUBJECT_LIST) {
          const item = buckets[sid].pop(); // pick latest unit per subject first
          if (item) {
            result.push(item);
            added = true;
          }
        }
      }
      return result;
    };

    const topicPool = [
      ...interleaveBySubject(recentUnits),
      ...interleaveBySubject(earlierUnits),
    ];
    if (topicPool.length === 0) return;

    const created: StudyEvent[] = [];
    let poolIdx = 0;

    weekDays.forEach((dayStr) => {
      const dayKey = getFullWeekDayKeyFromDate(dayStr);
      const cfg = weeklyDurations[dayKey];
      let remainingBudget = (cfg?.hours || 0) * 60 + (cfg?.minutes || 0);

      let slotIndex = 0;
      while (remainingBudget > 0) {
        const chunk =
          remainingBudget >= 85
            ? 45
            : remainingBudget >= 55
            ? 40
            : remainingBudget >= 40
            ? remainingBudget
            : remainingBudget;

        const unit = topicPool[poolIdx % topicPool.length];
        poolIdx += 1;

        const actType: ScheduleActivityType =
          slotIndex % 2 === 1 ? 'quiz' : 'topic';

        created.push({
          id: `ev-preset-${Date.now()}-${dayStr}-${slotIndex}-${Math.random()
            .toString(36)
            .slice(2, 5)}`,
          date: dayStr,
          subjectId: unit.subjectId,
          unitNumber: unit.unitNumber,
          unitTitle: unit.unitTitle,
          topicId: unit.id,
          topicTitle: unit.topicTitle,
          activityType: actType,
          targetMinutes: chunk,
          remainingMinutes: chunk,
          completed: false,
          color: SUBJECT_COLORS[unit.subjectId],
          priority: recentIds.has(unit.id) ? 'high' : 'normal',
          source: 'preset',
        });

        remainingBudget -= chunk;
        slotIndex += 1;
      }
    });

    if (created.length === 0) return;

    setEvents((prev) => {
      const kept = presetReplaceWeek
        ? prev.filter((ev) => !weekDays.includes(ev.date))
        : prev;
      return [...kept, ...created];
    });
    setCoachNoteBanner(
      `${calendarSummary.formattedDate} tarihi itibarıyla MEB müfredatında işlenen ${covered.length} konu seçtiğin günlük sürelere göre dağıtıldı.`
    );
    setActiveTab('schedule');
  };

  // Requirement 2: School Timetable Helpers & AI Generation
  const handleUpdateSchoolSlot = (
    dayKey: WeekdayKey,
    slotIndex: number,
    value: SchoolLessonSlot
  ) => {
    setSchoolTimetable((prev) => {
      const nextRow = [...(prev.days[dayKey] || [])];
      while (nextRow.length < prev.lessonCount) {
        nextRow.push('');
      }
      nextRow[slotIndex] = value;
      return {
        ...prev,
        days: {
          ...prev.days,
          [dayKey]: nextRow,
        },
      };
    });
  };

  const handleFillSampleTimetable = () => {
    const sampleMon: SchoolLessonSlot[] = [
      'turkce', 'turkce', 'matematik', 'matematik', 'fen', 'fen', 'ingilizce', 'inkilap',
    ];
    const sampleTue: SchoolLessonSlot[] = [
      'matematik', 'matematik', 'fen', 'inkilap', 'turkce', 'din', 'ingilizce', 'other',
    ];
    const sampleWed: SchoolLessonSlot[] = [
      'fen', 'fen', 'turkce', 'turkce', 'matematik', 'ingilizce', 'other', 'din',
    ];
    const sampleThu: SchoolLessonSlot[] = [
      'matematik', 'matematik', 'turkce', 'fen', 'din', 'inkilap', 'ingilizce', 'other',
    ];
    const sampleFri: SchoolLessonSlot[] = [
      'ingilizce', 'ingilizce', 'matematik', 'fen', 'turkce', 'inkilap', 'other', 'other',
    ];
    setSchoolTimetable((prev) => ({
      ...prev,
      days: {
        mon: sampleMon,
        tue: sampleTue,
        wed: sampleWed,
        thu: sampleThu,
        fri: sampleFri,
      },
    }));
  };

  const handleGenerateSchoolAiSchedule = async () => {
    setSchoolAiLoading(true);
    setSchoolAiError(null);

    try {
      const now = new Date();
      const covered = getCoveredUnitsUpToDate(now);
      const recentIds = new Set(getCurrentFocusUnits(now).map((u) => u.id));

      const response = await generateAiScheduleWithGemini({
        mode: 'school',
        currentDateText: `${formatTurkishDateFull(now)} (${calendarSummary.academicWeek}. Öğretim Haftası)`,
        weekDates: weekDays,
        studyStartTime: schoolTimetable.studyStartTime,
        schoolTimetable: {
          lessonCount: schoolTimetable.lessonCount,
          studyStartTime: schoolTimetable.studyStartTime,
          days: schoolTimetable.days,
        },
        coveredTopics: covered.map((u) => ({
          topicId: u.id,
          subjectId: u.subjectId,
          subjectName: getSubjectInfo(u.subjectId).shortName,
          unitTitle: u.unitTitle,
          topicTitle: u.topicTitle,
          isRecent: recentIds.has(u.id),
        })),
      });

      const created: StudyEvent[] = response.events.map((item, idx) => {
        const validDate = weekDays.includes(item.date)
          ? item.date
          : weekDays[idx % weekDays.length];
        const unit =
          ALL_UNITS.find((u) => u.id === item.topicId) ||
          covered[idx % covered.length] ||
          ALL_UNITS[0];
        const targetMins = Math.max(15, Math.min(180, Number(item.targetMinutes) || 40));

        return {
          id: `ev-aischool-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
          date: validDate,
          subjectId: unit.subjectId,
          unitNumber: unit.unitNumber,
          unitTitle: unit.unitTitle,
          topicId: unit.id,
          topicTitle: unit.topicTitle,
          activityType: item.activityType === 'quiz' ? 'quiz' : 'topic',
          targetMinutes: targetMins,
          remainingMinutes: targetMins,
          completed: false,
          color: SUBJECT_COLORS[unit.subjectId],
          startTimeLabel: item.startTimeLabel || undefined,
          priority: item.priority === 'high' ? 'high' : 'normal',
          source: 'ai-school',
        };
      });

      setEvents((prev) => {
        const kept = schoolAiReplaceWeek
          ? prev.filter((ev) => !weekDays.includes(ev.date))
          : prev;
        return [...kept, ...created];
      });
      setCoachNoteBanner(response.coachNote);
      setActiveTab('schedule');
    } catch (err) {
      setSchoolAiError(
        err instanceof Error
          ? err.message
          : 'Okul programına göre AI planı oluşturulurken hata oluştu.'
      );
    } finally {
      setSchoolAiLoading(false);
    }
  };

  const handleApplyDiagnosticSchedule = (
    createdEvents: StudyEvent[],
    coachNote: string,
    replaceWeek: boolean
  ) => {
    setEvents((prev) => {
      const kept = replaceWeek
        ? prev.filter((ev) => !weekDays.includes(ev.date))
        : prev;
      return [...kept, ...createdEvents];
    });
    setCoachNoteBanner(coachNote);
  };

  const handleSaveDiagnosticAnalysis = (analysis: DiagnosticAnalysis) => {
    setLastDiagnostic(analysis);
    try {
      localStorage.setItem(DIAGNOSTIC_ANALYSIS_STORAGE_KEY, JSON.stringify(analysis));
    } catch {
      // ignore
    }
  };

  const handleUpdateDayDuration = (
    dayKey: FullWeekDayKey,
    patch: Partial<DailyDurationConfig>
  ) => {
    setWeeklyDurations((prev) => ({
      ...prev,
      [dayKey]: {
        ...prev[dayKey],
        ...patch,
      },
    }));
  };

  const scrollDays = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const offset = direction === 'left' ? -320 : 320;
    scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const scrollToDay = (dayStr: string) => {
    const el = document.getElementById(`schedule-day-${dayStr}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const todayStr = formatLocalYmd(new Date());

  const totalPresetMinutes = useMemo(() => {
    return FULL_WEEK_DAYS.reduce((sum, d) => {
      const cfg = weeklyDurations[d.key];
      return sum + (cfg.hours * 60 + cfg.minutes);
    }, 0);
  }, [weeklyDurations]);

  return (
    <div className="space-y-6">
      {/* Top Header & Navigation Banner */}
      <section className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5 ambient-accent-glow">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Ana Sayfa</span>
              </button>
              <span aria-hidden="true">·</span>
              <span>Ders Programı Merkezi</span>
              <span aria-hidden="true">·</span>
              <span>{calendarSummary.formattedDate} ({calendarSummary.academicWeek}. Hafta)</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] flex items-center gap-2.5">
              <CalendarCheck className="w-7 h-7 accent-text shrink-0" />
              <span>Etkileşimli Ders Programı</span>
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              MEB yıllık müfredatına göre otomatik hazır program oluşturabilir, okul ders
              programını girerek yapay zekaya en verimli planı hazırlatabilir veya seviye tarama
              testiyle eksik konularına özel program çıkartabilirsin.
            </p>
          </div>

          {/* Quick Info & Stats */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="liquid-glass-subtle rounded-2xl px-4 py-2.5 flex items-center gap-3.5 w-full sm:w-auto">
              <div className="w-9 h-9 rounded-xl accent-bg flex items-center justify-center shrink-0 shadow-xs">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1 sm:flex-initial">
                <div className="flex items-center justify-between gap-3 text-[10px] text-[var(--text-secondary)] uppercase font-bold tracking-wider">
                  <span>Haftalık Tamamlanma Oranı</span>
                  <span className="accent-text tabular-nums font-extrabold text-xs">
                    %{progressPct}
                  </span>
                </div>
                <div className="w-full sm:w-44 h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden mt-1.5 mb-1">
                  <div
                    className="h-full accent-bg transition-all duration-300 rounded-full"
                    style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
                  />
                </div>
                <div className="text-[11px] font-semibold text-[var(--text-primary)] tabular-nums">
                  {completedEventsCount} / {totalEventsCount} Seans Tamamlandı
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Liquid Glass Schedule Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setActiveTab('schedule')}
            className={`min-h-[52px] px-4 py-2.5 rounded-2xl border text-left transition-all flex items-center gap-3 group ${
              activeTab === 'schedule'
                ? 'accent-bg border-transparent shadow-sm'
                : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                activeTab === 'schedule' ? 'bg-white/20' : 'accent-soft-bg glass-icon-box'
              }`}
            >
              <CalendarCheck
                className={`w-4 h-4 ${activeTab === 'schedule' ? '' : 'accent-text'}`}
              />
            </div>
            <div className="min-w-0">
              <div
                className={`text-xs sm:text-[13px] font-bold truncate ${
                  activeTab === 'schedule'
                    ? ''
                    : 'text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors'
                }`}
              >
                Haftalık Program
              </div>
              <div
                className={`text-[11px] truncate ${
                  activeTab === 'schedule' ? 'opacity-90' : 'text-[var(--text-secondary)]'
                }`}
              >
                {totalEventsCount > 0
                  ? `${totalEventsCount} seans · %${progressPct} tamamlandı`
                  : '7 günlük planlama panosu'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('preset')}
            className={`min-h-[52px] px-4 py-2.5 rounded-2xl border text-left transition-all flex items-center gap-3 group ${
              activeTab === 'preset'
                ? 'accent-bg border-transparent shadow-sm'
                : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                activeTab === 'preset' ? 'bg-white/20' : 'accent-soft-bg glass-icon-box'
              }`}
            >
              <Wand2 className={`w-4 h-4 ${activeTab === 'preset' ? '' : 'accent-text'}`} />
            </div>
            <div className="min-w-0">
              <div
                className={`text-xs sm:text-[13px] font-bold truncate ${
                  activeTab === 'preset'
                    ? ''
                    : 'text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors'
                }`}
              >
                Hazır Program Oluştur
              </div>
              <div
                className={`text-[11px] truncate ${
                  activeTab === 'preset' ? 'opacity-90' : 'text-[var(--text-secondary)]'
                }`}
              >
                Bugüne kadar {calendarSummary.coveredCount} MEB konusu hazır
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setSchoolAiError(null);
              setActiveTab('school-ai');
            }}
            className={`min-h-[52px] px-4 py-2.5 rounded-2xl border text-left transition-all flex items-center gap-3 group ${
              activeTab === 'school-ai'
                ? 'accent-bg border-transparent shadow-sm'
                : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                activeTab === 'school-ai' ? 'bg-white/20' : 'accent-soft-bg glass-icon-box'
              }`}
            >
              <School
                className={`w-4 h-4 ${activeTab === 'school-ai' ? '' : 'accent-text'}`}
              />
            </div>
            <div className="min-w-0">
              <div
                className={`text-xs sm:text-[13px] font-bold truncate ${
                  activeTab === 'school-ai'
                    ? ''
                    : 'text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors'
                }`}
              >
                Okul Ders Programına Göre AI
              </div>
              <div
                className={`text-[11px] truncate ${
                  activeTab === 'school-ai' ? 'opacity-90' : 'text-[var(--text-secondary)]'
                }`}
              >
                {schoolTimetable.lessonCount} ders · Başlangıç {schoolTimetable.studyStartTime}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('diagnostic')}
            className={`min-h-[52px] px-4 py-2.5 rounded-2xl border text-left transition-all flex items-center gap-3 group ${
              activeTab === 'diagnostic'
                ? 'accent-bg border-transparent shadow-sm'
                : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                activeTab === 'diagnostic' ? 'bg-white/20' : 'accent-soft-bg glass-icon-box'
              }`}
            >
              <Target
                className={`w-4 h-4 ${activeTab === 'diagnostic' ? '' : 'accent-text'}`}
              />
            </div>
            <div className="min-w-0">
              <div
                className={`text-xs sm:text-[13px] font-bold truncate ${
                  activeTab === 'diagnostic'
                    ? ''
                    : 'text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors'
                }`}
              >
                Kendini Test Et &amp; Eksik Analizi
              </div>
              <div
                className={`text-[11px] truncate ${
                  activeTab === 'diagnostic' ? 'opacity-90' : 'text-[var(--text-secondary)]'
                }`}
              >
                {lastDiagnostic
                  ? `Son tarama: %${lastDiagnostic.overallPct} (${lastDiagnostic.weakTopics.length} eksik)`
                  : `${calendarSummary.coveredCount} soruluk akıllı eksik tespiti`}
              </div>
            </div>
          </button>
        </div>

        {/* AI Coach Note / Move Feedback Banner */}
        {(coachNoteBanner || moveNotice) && (
          <div className="space-y-2">
            {coachNoteBanner && (
              <div className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--accent)]/40 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs text-[var(--text-primary)]">
                  <Sparkles className="w-4 h-4 accent-text shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{coachNoteBanner}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCoachNoteBanner(null)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {moveNotice && (
              <div className="rounded-2xl liquid-glass-subtle p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-primary)]">
                <span>{moveNotice.text}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleJumpToDateWeek(moveNotice.targetDate)}
                    className="px-3 py-1 rounded-lg accent-bg font-bold text-[11px]"
                  >
                    O Haftaya Git
                  </button>
                  <button
                    type="button"
                    onClick={() => setMoveNotice(null)}
                    className="w-6 h-6 rounded-lg flex items-center justify-center text-[var(--text-secondary)]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Month Navigation, Week Shift & Day Fast Jump Bar (shown on Weekly Schedule tab) */}
        {activeTab === 'schedule' && (
          <div className="pt-4 border-t border-[var(--glass-border-outer)] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Week Stepper */}
              <div className="inline-flex items-center gap-1 liquid-glass-subtle rounded-2xl p-1">
                <button
                  type="button"
                  onClick={() => setCurrentWeekOffset((prev) => prev - 1)}
                  aria-label="Önceki hafta"
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-3 text-xs sm:text-sm font-bold text-[var(--text-primary)] tabular-nums">
                  {getMonthYearTitle(weekDays[0])}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentWeekOffset((prev) => prev + 1)}
                  aria-label="Sonraki hafta"
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {currentWeekOffset !== 0 && (
                <button
                  type="button"
                  onClick={() => setCurrentWeekOffset(0)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  Bugüne Dön
                </button>
              )}

              {/* Quick Horizontal Scroll Controls */}
              <div className="hidden sm:inline-flex items-center gap-1 liquid-glass-subtle rounded-2xl p-1">
                <button
                  type="button"
                  onClick={() => scrollDays('left')}
                  title="Sütunları sola kaydır"
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollDays('right')}
                  title="Sütunları sağa kaydır"
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Day Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
              {weekDays.map((dayStr) => {
                const isToday = dayStr === todayStr;
                const dayEvs = events.filter((e) => e.date === dayStr);
                return (
                  <button
                    key={dayStr}
                    type="button"
                    onClick={() => scrollToDay(dayStr)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 border ${
                      isToday
                        ? 'accent-bg border-transparent shadow-sm'
                        : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] border-[var(--glass-border-outer)]'
                    }`}
                  >
                    <span>{getDayOfWeekShort(dayStr)}</span>
                    {dayEvs.length > 0 && (
                      <span
                        className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                          isToday
                            ? 'bg-white/20 text-[var(--accent-contrast)]'
                            : 'bg-black/10 dark:bg-white/15 text-[var(--text-primary)]'
                        }`}
                      >
                        {dayEvs.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Active Workspace View: Weekly Schedule Columns */}
      {activeTab === 'schedule' && (
      <div
        ref={scrollContainerRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto pb-6 pt-1 snap-x snap-mandatory scrollbar-thin px-1"
      >
        {weekDays.map((dayStr) => {
          const dayEvents = events.filter((e) => e.date === dayStr);
          const totalDayMinutes = dayEvents.reduce((acc, ev) => acc + ev.targetMinutes, 0);
          const remainingDayMinutes = dayEvents.reduce(
            (acc, ev) => acc + (ev.completed ? 0 : ev.remainingMinutes),
            0
          );
          const isToday = dayStr === todayStr;

          return (
            <div
              key={dayStr}
              id={`schedule-day-${dayStr}`}
              className={`w-[290px] sm:w-[320px] min-w-[285px] sm:min-w-[310px] shrink-0 snap-start rounded-3xl liquid-glass p-4 sm:p-5 flex flex-col justify-between gap-4 border transition-all ${
                isToday
                  ? 'border-[var(--accent)] shadow-[0_0_24px_-6px_var(--accent-glow)]'
                  : 'border-[var(--glass-border-outer)]'
              }`}
            >
              {/* Day Column Header */}
              <div className="space-y-2.5 pb-3.5 border-b border-[var(--glass-border-outer)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs sm:text-sm font-bold px-3 py-1 rounded-xl ${
                        isToday
                          ? 'accent-bg shadow-xs'
                          : 'liquid-glass-subtle text-[var(--text-primary)] border border-[var(--glass-border-outer)]'
                      }`}
                    >
                      {getDayName(dayStr)}
                    </span>
                    {isToday && (
                      <span className="text-[10px] font-bold accent-text uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--accent)]/15">
                        Bugün
                      </span>
                    )}
                  </div>

                  <span className="text-[11px] font-semibold text-[var(--text-secondary)] tabular-nums">
                    {dayEvents.length} Etkinlik
                  </span>
                </div>

                {/* Summary Bar with Stopwatch Icon */}
                <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] tabular-nums pt-0.5">
                  <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                    <Clock className="w-3.5 h-3.5 accent-text shrink-0" />
                    <span>{formatMinutes(totalDayMinutes)}</span>
                  </div>
                  {totalDayMinutes > 0 && (
                    <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                      {remainingDayMinutes > 0
                        ? `${formatShortMinutes(remainingDayMinutes)} kaldı`
                        : 'Tamamı bitti 🎉'}
                    </span>
                  )}
                </div>
              </div>

              {/* Study Cards Stack */}
              <div className="space-y-3 flex-1 min-h-[140px]">
                {dayEvents.length > 0 ? (
                  dayEvents.map((ev) => {
                    const subjInfo = getSubjectInfo(ev.subjectId);
                    const isEditing = editingCardId === ev.id;
                    return (
                      <motion.div
                        key={ev.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`group relative rounded-2xl p-4 space-y-3 border transition-all duration-200 select-text ${
                          ev.completed
                            ? 'bg-emerald-500/10 border-emerald-500/40 ring-1 ring-emerald-500/20'
                            : isEditing
                            ? 'liquid-glass-subtle border-[var(--accent)] ring-2 ring-[var(--accent)]/25 shadow-lg'
                            : 'liquid-glass-subtle hover:border-[var(--accent)]/60 hover:shadow-lg'
                        }`}
                      >
                        {/* Day-Shift Controls shown when Pencil edit mode is active */}
                        {isEditing && (
                          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--glass-border-outer)] relative z-30">
                            <button
                              type="button"
                              onClick={(e) => handleShiftEventDay(ev.id, -1, e)}
                              aria-label="Bir önceki güne taşı"
                              title="Bir önceki güne taşı"
                              className="h-8 px-2.5 rounded-xl accent-soft-bg border border-[var(--accent)]/40 hover:border-[var(--accent)] text-[var(--text-primary)] flex items-center gap-1 text-[11px] font-bold cursor-pointer active:scale-95 transition-transform"
                            >
                              <ChevronLeft className="w-4 h-4 accent-text" />
                              <span>Önceki Gün</span>
                            </button>

                            <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                              {getDayName(ev.date)}
                            </span>

                            <button
                              type="button"
                              onClick={(e) => handleShiftEventDay(ev.id, 1, e)}
                              aria-label="Bir sonraki güne taşı"
                              title="Bir sonraki güne taşı"
                              className="h-8 px-2.5 rounded-xl accent-soft-bg border border-[var(--accent)]/40 hover:border-[var(--accent)] text-[var(--text-primary)] flex items-center gap-1 text-[11px] font-bold cursor-pointer active:scale-95 transition-transform"
                            >
                              <span>Sonraki Gün</span>
                              <ChevronRight className="w-4 h-4 accent-text" />
                            </button>
                          </div>
                        )}

                        {/* 1. Konu Başlığı & Eylem Butonları */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1 space-y-1">
                            {(ev.startTimeLabel || ev.priority === 'high') && (
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                {ev.startTimeLabel && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md accent-soft-bg text-[var(--text-primary)] tabular-nums">
                                    <Clock className="w-2.5 h-2.5 accent-text" />
                                    {ev.startTimeLabel}
                                  </span>
                                )}
                                {ev.priority === 'high' && (
                                  <span className="inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300">
                                    Öncelikli
                                  </span>
                                )}
                              </div>
                            )}

                            <h3
                              className={`text-sm sm:text-base font-bold leading-snug break-words ${
                                ev.completed
                                  ? 'line-through text-[var(--text-secondary)] opacity-75'
                                  : 'text-[var(--text-primary)]'
                              }`}
                            >
                              {ev.topicTitle}
                            </h3>
                            {ev.unitTitle && (
                              <p className="text-[11px] text-[var(--text-secondary)] line-clamp-1">
                                {ev.unitTitle}
                              </p>
                            )}
                          </div>

                          {/* Action Buttons: Pencil (Edit/Move Day), Checkmark & Trash */}
                          <div className="flex items-center gap-1 shrink-0 pt-0.5 relative z-20 pointer-events-auto">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setEditingCardId((prev) => (prev === ev.id ? null : ev.id));
                              }}
                              aria-label="Etkinliği günler arasında taşı"
                              title="Etkinliği diğer güne taşı"
                              className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
                                isEditing
                                  ? 'accent-bg shadow-sm'
                                  : 'bg-black/5 dark:bg-white/10 text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent)]/15'
                              }`}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => handleToggleComplete(ev.id, e)}
                              aria-label={
                                ev.completed
                                  ? 'Tamamlandı işaretini kaldır'
                                  : 'Etkinliği tamamlandı olarak işaretle'
                              }
                              title={
                                ev.completed ? 'Tamamlanmadı yap' : 'Tamamlandı olarak işaretle'
                              }
                              className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                                ev.completed
                                  ? 'bg-emerald-500 text-white shadow-md ring-2 ring-emerald-400/40 hover:scale-105 active:scale-95'
                                  : 'bg-black/5 dark:bg-white/10 text-[var(--text-secondary)] hover:text-emerald-500 hover:bg-emerald-500/15 active:scale-95'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => handleDeleteEvent(ev.id, e)}
                              aria-label="Etkinliği takvimden sil"
                              title="Etkinliği takvimden sil"
                              className="w-7 h-7 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-rose-500 hover:bg-rose-500/15 active:scale-95 transition-all cursor-pointer bg-black/5 dark:bg-white/10"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* 2. Toplam Süre & 3. Kalan Süre */}
                        <div className="space-y-1.5 text-xs tabular-nums liquid-glass-subtle rounded-xl p-2.5 border border-[var(--glass-border-outer)]">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-[var(--text-secondary)] font-medium">
                              <Clock className="w-3.5 h-3.5 accent-text shrink-0" />
                              <span>Toplam Hedef:</span>
                            </span>
                            <span className="font-bold text-[var(--text-primary)]">
                              {formatMinutes(ev.targetMinutes)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-1 border-t border-[var(--glass-border-outer)]">
                            <span className="text-[var(--text-secondary)] font-medium">
                              Kalan Süre:
                            </span>
                            {ev.completed ? (
                              <span className="text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Tamamlandı 🎉</span>
                              </span>
                            ) : (
                              <span className="font-bold accent-text">
                                {formatShortMinutes(ev.remainingMinutes)} kaldı
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Badges: Ders Adı & Etkinlik Türü */}
                        <div className="pt-1 border-t border-[var(--glass-border-outer)] flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-primary)]">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: ev.color }}
                              />
                              <span className="truncate">{subjInfo.shortName}</span>
                            </span>

                            <span className="text-[var(--text-secondary)] text-[10px]">·</span>

                            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[var(--text-secondary)]">
                              {ev.activityType === 'paragraph' ? (
                                <>
                                  <BookOpenText className="w-3 h-3 text-blue-500 shrink-0" />
                                  <span>Paragraf İstasyonu</span>
                                </>
                              ) : ev.activityType === 'quiz' ? (
                                <>
                                  <FileQuestion className="w-3 h-3 text-amber-500 shrink-0" />
                                  <span>Konu Testi</span>
                                </>
                              ) : ev.activityType === 'vocab' ? (
                                <>
                                  <Sparkles className="w-3 h-3 text-pink-500 shrink-0" />
                                  <span>Kelime Quizi</span>
                                </>
                              ) : (
                                <>
                                  <BookOpen className="w-3 h-3 text-indigo-500 shrink-0" />
                                  <span>Konu Notları</span>
                                </>
                              )}
                            </span>
                          </div>
                        </div>

                        {/* Prominent Start Button (Only Clicking This Starts Timer & Navigates) */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleCardStart(ev);
                          }}
                          title="Çalışmayı Başlat ve Konuya Git"
                          className="w-full min-h-[38px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm hover:opacity-95 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 relative z-20 pointer-events-auto cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>
                            {ev.completed
                              ? 'Tekrar Başlat'
                              : ev.remainingMinutes < ev.targetMinutes
                              ? 'Çalışmaya Devam Et'
                              : 'Çalışmayı Başlat'}
                          </span>
                        </button>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="py-10 text-center space-y-2.5 liquid-glass-subtle rounded-2xl border border-dashed border-[var(--glass-border-outer)]">
                    <BookOpen className="w-8 h-8 mx-auto text-[var(--text-secondary)] opacity-40" />
                    <p className="text-xs font-medium text-[var(--text-secondary)]">
                      Bu güne henüz ders eklenmemiş
                    </p>
                  </div>
                )}
              </div>

              {/* Add Event Button for this day */}
              <button
                type="button"
                onClick={() => handleOpenAddModal(dayStr)}
                className="w-full min-h-[42px] rounded-2xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all flex items-center justify-center gap-2 mt-2 shadow-xs active:scale-[0.99]"
              >
                <Plus className="w-4 h-4" />
                <span>Etkinlik Ekle</span>
              </button>
            </div>
          );
        })}
      </div>
      )}

      {/* Active Workspace View: Requirement 1 - Hazır Program Oluştur */}
      {activeTab === 'preset' && (
        <section className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5 ambient-accent-glow animate-glass-enter">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--glass-border-outer)]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold accent-text uppercase tracking-wider">
                <Wand2 className="w-3.5 h-3.5" />
                <span>8. Sınıf MEB Yıllık Müfredat Takibi</span>
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                Hazır Program Oluştur
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Cihaz tarihi: <strong className="text-[var(--text-primary)]">{calendarSummary.formattedDate}</strong>{' '}
                &middot; {calendarSummary.termLabel} ({calendarSummary.academicWeek}. Hafta)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className="min-h-[36px] px-3 py-1.5 rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Programa Dön</span>
            </button>
          </div>

          {/* MEB Detected Covered Topics Banner */}
          <div className="rounded-2xl liquid-glass-subtle p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-[var(--text-primary)]">
                Bugüne kadar işlenmiş kabul edilen konular:{' '}
                <span className="accent-text">
                  {calendarSummary.coveredCount} / {calendarSummary.totalCount} Konu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowCoveredPreview((v) => !v)}
                className="text-[11px] font-bold accent-text inline-flex items-center gap-1"
              >
                <span>{showCoveredPreview ? 'Listeyi Gizle' : 'Konuları İncele'}</span>
                {showCoveredPreview ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {showCoveredPreview && (
              <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pt-1">
                {calendarSummary.coveredUnits.map((u) => (
                  <span
                    key={u.id}
                    className="text-[11px] px-2.5 py-1 rounded-lg liquid-glass-subtle text-[var(--text-primary)]"
                  >
                    <strong>{getSubjectInfo(u.subjectId).shortName}:</strong> {u.topicTitle}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Per-day Hours & Minutes Selector */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-[var(--text-primary)]">
                Her Gün İçin Çalışma Süreni Seç (Saat &amp; Dakika)
              </label>
              <span className="text-xs font-bold accent-text tabular-nums">
                Haftalık Toplam: {formatMinutes(totalPresetMinutes)}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {FULL_WEEK_DAYS.map((day) => {
                const cfg = weeklyDurations[day.key];
                const dayTotal = cfg.hours * 60 + cfg.minutes;
                return (
                  <div
                    key={day.key}
                    className="rounded-2xl liquid-glass-subtle p-3 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        {day.label}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                        {dayTotal > 0 ? formatShortMinutes(dayTotal) : 'Dinlenme günü'}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <div className="w-20">
                        <GlassSelect
                          ariaLabel={`${day.label} saat`}
                          compact
                          floating
                          minMenuWidth={92}
                          value={String(cfg.hours)}
                          options={[0, 1, 2, 3, 4, 5, 6, 7, 8].map((h) => ({
                            value: String(h),
                            label: `${h} sa`,
                          }))}
                          onChange={(val) =>
                            handleUpdateDayDuration(day.key, {
                              hours: Number(val),
                            })
                          }
                        />
                      </div>

                      <div className="w-20">
                        <GlassSelect
                          ariaLabel={`${day.label} dakika`}
                          compact
                          floating
                          minMenuWidth={92}
                          value={String(cfg.minutes)}
                          options={[0, 15, 30, 45].map((m) => ({
                            value: String(m),
                            label: `${m} dk`,
                          }))}
                          onChange={(val) =>
                            handleUpdateDayDuration(day.key, {
                              minutes: Number(val),
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <GlassCheckbox
            checked={presetReplaceWeek}
            onChange={setPresetReplaceWeek}
            label="Bu haftadaki mevcut program etkinliklerini yeni planla değiştir"
          />

          <div className="pt-3 border-t border-[var(--glass-border-outer)] flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className="min-h-[42px] px-4 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
            >
              İptal
            </button>
            <button
              type="button"
              disabled={totalPresetMinutes <= 0}
              onClick={handleGeneratePresetSchedule}
              className="min-h-[42px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm hover:opacity-95 disabled:opacity-50 flex items-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              <span>Oluştur ve Programa Ekle</span>
            </button>
          </div>
        </section>
      )}

      {/* Active Workspace View: Requirement 2 - Okul Ders Programına Göre AI ile Oluştur */}
      {activeTab === 'school-ai' && (
        <section className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5 ambient-accent-glow animate-glass-enter">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--glass-border-outer)]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold accent-text uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Yapay Zeka Okul Entegrasyonu</span>
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                Okul Ders Programına Göre AI ile Program Oluştur
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Okulundaki günlük ders sayısını, Pazartesi–Cuma okul programını ve çalışmaya
                başlama saatini gir; AI o gün okulda gördüğün dersleri güncel MEB konularıyla
                tekrar ettirsin.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className="min-h-[36px] px-3 py-1.5 rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Programa Dön</span>
            </button>
          </div>

          {/* Daily Lesson Count & Study Start Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl liquid-glass-subtle p-4 space-y-2.5">
              <label className="text-xs font-bold text-[var(--text-primary)] block">
                1. Okulda Günlük Ders Sayısı
              </label>
              <div className="grid grid-cols-3 gap-2">
                {([6, 7, 8] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() =>
                      setSchoolTimetable((prev) => ({ ...prev, lessonCount: cnt }))
                    }
                    className={`min-h-[40px] rounded-xl text-xs font-bold border transition-all ${
                      schoolTimetable.lessonCount === cnt
                        ? 'accent-bg border-transparent shadow-xs'
                        : 'liquid-glass-subtle text-[var(--text-primary)] border-[var(--glass-border-outer)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {cnt} Ders
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl liquid-glass-subtle p-4 space-y-2.5">
              <label className="text-xs font-bold text-[var(--text-primary)] flex items-center justify-between">
                <span>2. Okuldan Geliş / Çalışmaya Başlama Saati</span>
                <Clock className="w-3.5 h-3.5 accent-text" />
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="time"
                  value={schoolTimetable.studyStartTime}
                  onChange={(e) =>
                    setSchoolTimetable((prev) => ({
                      ...prev,
                      studyStartTime: e.target.value || '16:30',
                    }))
                  }
                  className="h-10 px-3 rounded-xl liquid-glass-subtle text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] [color-scheme:light] dark:[color-scheme:dark] tabular-nums"
                />
                {['15:30', '16:00', '16:30', '17:00', '18:00'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() =>
                      setSchoolTimetable((prev) => ({ ...prev, studyStartTime: t }))
                    }
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      schoolTimetable.studyStartTime === t
                        ? 'accent-bg border-transparent'
                        : 'liquid-glass-subtle text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-[var(--glass-border-outer)]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Monday - Friday Lesson Dropdown Grid */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                3. Haftalık Okul Ders Programı (Pazartesi – Cuma)
              </span>
              <button
                type="button"
                onClick={handleFillSampleTimetable}
                className="text-[11px] font-bold accent-text hover:underline"
              >
                Örnek Okul Programı Doldur
              </button>
            </div>

            <div className="rounded-2xl liquid-glass-subtle overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[var(--glass-border-outer)]">
                    <th className="p-2.5 text-left font-bold text-[var(--text-secondary)]">
                      Gün
                    </th>
                    {Array.from({ length: schoolTimetable.lessonCount }, (_, idx) => (
                      <th
                        key={idx}
                        className="p-2 text-center font-bold text-[var(--text-secondary)] whitespace-nowrap"
                      >
                        {idx + 1}. Ders
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {WEEKDAY_ROWS.map((row) => (
                    <tr
                      key={row.key}
                      className="border-t border-[var(--glass-border-outer)]"
                    >
                      <td className="p-2.5 font-bold text-[var(--text-primary)] whitespace-nowrap">
                        {row.label}
                      </td>
                      {Array.from({ length: schoolTimetable.lessonCount }, (_, idx) => {
                        const val = schoolTimetable.days[row.key]?.[idx] ?? '';
                        return (
                          <td key={idx} className="p-1.5 min-w-[106px]">
                            <GlassSelect
                              ariaLabel={`${row.label} ${idx + 1}. Ders`}
                              compact
                              floating
                              minMenuWidth={155}
                              value={val}
                              options={[
                                { value: '', label: '— Seç —' },
                                ...SUBJECT_LIST.map((sid) => ({
                                  value: sid,
                                  label: getSubjectInfo(sid).shortName,
                                })),
                                { value: 'other', label: 'Diğer / Rehberlik' },
                              ]}
                              onChange={(nextVal) =>
                                handleUpdateSchoolSlot(
                                  row.key,
                                  idx,
                                  nextVal as SchoolLessonSlot
                                )
                              }
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <GlassCheckbox
            checked={schoolAiReplaceWeek}
            onChange={setSchoolAiReplaceWeek}
            label="Bu haftadaki mevcut program etkinliklerini AI planıyla değiştir"
          />

          {schoolAiError && (
            <div className="rounded-xl bg-rose-500/12 border border-rose-500/30 p-3 flex items-center gap-2 text-xs text-rose-700 dark:text-rose-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{schoolAiError}</span>
            </div>
          )}

          <div className="pt-3 border-t border-[var(--glass-border-outer)] flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className="min-h-[42px] px-4 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
            >
              İptal
            </button>
            <button
              type="button"
              disabled={schoolAiLoading || cooldownSec > 0}
              onClick={() => void handleGenerateSchoolAiSchedule()}
              className="min-h-[42px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm hover:opacity-95 disabled:opacity-60 flex items-center gap-2"
            >
              {schoolAiLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>AI En Verimli Programı Hazırlıyor...</span>
                </>
              ) : cooldownSec > 0 ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Bekleyin ({cooldownSec} sn)</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>AI ile Programı Oluştur</span>
                </>
              )}
            </button>
          </div>
        </section>
      )}

      {/* Active Workspace View: Requirement 4 - Kendini Test Et & Eksik Analizi */}
      {activeTab === 'diagnostic' && (
        <DiagnosticQuizModal
          inline
          isOpen
          onClose={() => setActiveTab('schedule')}
          weekDays={weekDays}
          schoolTimetable={schoolTimetable}
          onSaveSchoolTimetable={setSchoolTimetable}
          onApplySchedule={(created, note, replace) => {
            handleApplyDiagnosticSchedule(created, note, replace);
            setActiveTab('schedule');
          }}
          onOpenWhiteboard={onOpenWhiteboard}
          onSaveAnalysis={handleSaveDiagnosticAnalysis}
        />
      )}

      {/* Cascading Add Event Modal */}
      <AnimatePresence>
        {addModalDate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/[0.04] dark:bg-black/20 overflow-y-auto"
          >
            <div
              className="fixed inset-0"
              onClick={() => setAddModalDate(null)}
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full sm:max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl liquid-glass-panel p-5 sm:p-7 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[var(--glass-border-outer)]">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
                    <CalendarCheck className="w-5 h-5 accent-text" />
                    <span>Programa Ders & Etkinlik Ekle</span>
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Tarih: <strong className="text-[var(--text-primary)]">{getDayName(addModalDate)}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAddModalDate(null)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddEventSubmit} className="space-y-4">
                {/* 1. Ders Seçimi */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[var(--text-primary)] flex items-center justify-between">
                    <span>1. LGS Dersi Seçin</span>
                    <span className="text-[10px] text-[var(--text-secondary)]">Zorunlu</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SUBJECT_LIST.map((subj) => {
                      const info = getSubjectInfo(subj);
                      const isSelected = selectedSubject === subj;
                      return (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => setSelectedSubject(subj)}
                          className={`p-2.5 rounded-xl text-left border transition-all flex items-center gap-2 ${
                            isSelected
                              ? 'border-[var(--accent)] bg-[var(--accent)]/15 shadow-xs'
                              : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)]/50'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: SUBJECT_COLORS[subj] }}
                          />
                          <span className="text-xs font-bold truncate text-[var(--text-primary)]">
                            {info.shortName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Ünite Seçimi */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[var(--text-primary)] flex items-center justify-between">
                    <span>2. Ünite Seçin</span>
                    <span className="text-[10px] text-[var(--text-secondary)]">
                      {subjectUnits.length} Ünite Mevcut
                    </span>
                  </label>
                  <GlassSelect
                    ariaLabel="Ünite seçin"
                    floating
                    value={selectedUnitId}
                    options={subjectUnits.map((u) => ({
                      value: u.id,
                      label: u.unitTitle,
                      meta: `${u.questions.length} soru`,
                    }))}
                    onChange={(val) => setSelectedUnitId(val)}
                  />
                </div>

                {/* 3. Konu Seçimi */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[var(--text-primary)] flex items-center justify-between">
                    <span>3. Konu Başlığı</span>
                    <span className="text-[10px] text-[var(--text-secondary)]">Müfredat Konusu</span>
                  </label>
                  <div className="p-3 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 accent-text shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                        {activeModalTopic?.topicTitle || 'Seçili Konu'}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                        {activeModalTopic?.concepts?.length || 0} Temel Kavram ·{' '}
                        {activeModalTopic?.questions?.length || 0} LGS Sorusu
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Etkinlik / Test Türü */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[var(--text-primary)]">
                    4. Etkinlik Türü &amp; Hedef
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedActivityType('topic')}
                      className={`p-3 rounded-xl text-left border transition-all flex items-center gap-2 ${
                        selectedActivityType === 'topic'
                          ? 'border-[var(--accent)] bg-[var(--accent)]/15 shadow-xs'
                          : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)]/50'
                      }`}
                    >
                      <BookOpen className="w-4 h-4 accent-text shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          Konu Çalışması
                        </div>
                        <div className="text-[10px] text-[var(--text-secondary)]">
                          Özet ve kavramlar
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedActivityType('quiz')}
                      className={`p-3 rounded-xl text-left border transition-all flex items-center gap-2 ${
                        selectedActivityType === 'quiz'
                          ? 'border-[var(--accent)] bg-[var(--accent)]/15 shadow-xs'
                          : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)]/50'
                      }`}
                    >
                      <FileQuestion className="w-4 h-4 text-amber-500 shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          Konu Testi Çöz
                        </div>
                        <div className="text-[10px] text-[var(--text-secondary)]">
                          {activeModalTopic?.questions?.length || 10} LGS Sorusu
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSubject('turkce');
                        setSelectedActivityType('paragraph');
                      }}
                      className={`p-3 rounded-xl text-left border transition-all flex items-center gap-2 ${
                        selectedActivityType === 'paragraph'
                          ? 'border-[var(--accent)] bg-[var(--accent)]/15 shadow-xs'
                          : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)]/50'
                      }`}
                    >
                      <BookOpenText className="w-4 h-4 text-blue-500 shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          Paragraf İstasyonu
                        </div>
                        <div className="text-[10px] text-[var(--text-secondary)]">
                          20 Alt Konudan Seç
                        </div>
                      </div>
                    </button>
                  </div>

                  {selectedActivityType === 'paragraph' && (
                    <div className="space-y-1 pt-1">
                      <label className="text-[11px] font-bold text-[var(--text-secondary)]">
                        Paragraf Alt Konusu Seçin
                      </label>
                      <GlassSelect
                        ariaLabel="Paragraf alt konusu seçin"
                        floating
                        value={selectedParagraphSubtopicId}
                        options={PARAGRAPH_SUBTOPICS.map((sub) => ({
                          value: sub.id,
                          label: sub.title,
                          subtitle: `Grup ${sub.groupId}`,
                        }))}
                        onChange={(val) => setSelectedParagraphSubtopicId(val)}
                      />
                    </div>
                  )}
                </div>

                {/* 5. Hedef Süre Belirleme (Saat & Dakika) */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[var(--text-primary)] flex items-center justify-between">
                    <span>5. Hedef Çalışma Süresi</span>
                    <span className="text-xs font-bold accent-text tabular-nums">
                      {formatMinutes(targetHours * 60 + targetMinutes)}
                    </span>
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[var(--text-secondary)]">
                        Saat
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={12}
                        value={targetHours}
                        onChange={(e) =>
                          setTargetHours(Math.max(0, Math.min(12, Number(e.target.value))))
                        }
                        className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle text-xs sm:text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] [color-scheme:light] dark:[color-scheme:dark] tabular-nums"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[var(--text-secondary)]">
                        Dakika
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={55}
                        step={5}
                        value={targetMinutes}
                        onChange={(e) =>
                          setTargetMinutes(Math.max(0, Math.min(55, Number(e.target.value))))
                        }
                        className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle text-xs sm:text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] [color-scheme:light] dark:[color-scheme:dark] tabular-nums"
                      />
                    </div>
                  </div>

                  {/* Fast Duration Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {[
                      { label: '25 dk', h: 0, m: 25 },
                      { label: '40 dk (LGS)', h: 0, m: 40 },
                      { label: '1 saat', h: 1, m: 0 },
                      { label: '1.5 saat', h: 1, m: 30 },
                      { label: '2 saat', h: 2, m: 0 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setTargetHours(preset.h);
                          setTargetMinutes(preset.m);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                          targetHours === preset.h && targetMinutes === preset.m
                            ? 'accent-bg border-transparent shadow-xs'
                            : 'liquid-glass-subtle text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-[var(--glass-border-outer)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="pt-3 border-t border-[var(--glass-border-outer)] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setAddModalDate(null)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    disabled={targetHours * 60 + targetMinutes <= 0}
                    className="min-h-[42px] px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm hover:opacity-95 disabled:opacity-50 transition-opacity flex items-center gap-2"
                  >
                    <span>Etkinliği Kaydet</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
