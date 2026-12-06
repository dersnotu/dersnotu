import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Trash2,
  BookOpen,
  ArrowLeft,
  X,
  Play,
  Check,
  CheckCircle2,
  FileQuestion,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { StudyEvent, ScheduleActivityType } from '../types/studySchedule';
import { SubjectId, TopicUnit } from '../types/curriculum';
import { getSubjectInfo, ALL_UNITS, getUnitsBySubject } from '../data/curriculum';

interface StudyScheduleViewProps {
  onGoHome: () => void;
  onStartEvent?: (event: StudyEvent, topic: TopicUnit) => void;
}

export const STUDY_SCHEDULE_STORAGE_KEY = 'dersnotu_lgs_study_schedule_v1';
export const STUDY_SCHEDULE_EVENT_NAME = 'study-schedule-updated';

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
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  return `${dateObj.getDate()} ${days[dateObj.getDay()]}`;
}

function getDayOfWeekShort(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  return days[dateObj.getDay()];
}

function getMonthYearTitle(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const months = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
  ];
  return `${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

export const StudyScheduleView: React.FC<StudyScheduleViewProps> = ({
  onGoHome,
  onStartEvent,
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
    // Default initial sample events with real curriculum mapping
    const today = new Date();
    const formatDate = (offset: number) => {
      const d = new Date(today);
      d.setDate(d.getDate() + offset);
      return d.toISOString().slice(0, 10);
    };

    const mathTopic = ALL_UNITS.find((u) => u.subjectId === 'matematik') || ALL_UNITS[0];
    const fenTopic = ALL_UNITS.find((u) => u.subjectId === 'fen') || ALL_UNITS[1];
    const turkceTopic = ALL_UNITS.find((u) => u.subjectId === 'turkce') || ALL_UNITS[2];
    const inkilapTopic = ALL_UNITS.find((u) => u.subjectId === 'inkilap') || ALL_UNITS[3];

    return [
      {
        id: 'ev-1',
        date: formatDate(0),
        subjectId: 'matematik',
        unitNumber: mathTopic.unitNumber,
        unitTitle: mathTopic.unitTitle,
        topicId: mathTopic.id,
        topicTitle: mathTopic.topicTitle,
        activityType: 'topic',
        targetMinutes: 90,
        remainingMinutes: 30,
        completed: false,
        color: SUBJECT_COLORS.matematik,
      },
      {
        id: 'ev-2',
        date: formatDate(0),
        subjectId: 'fen',
        unitNumber: fenTopic.unitNumber,
        unitTitle: fenTopic.unitTitle,
        topicId: fenTopic.id,
        topicTitle: fenTopic.topicTitle,
        activityType: 'quiz',
        targetMinutes: 60,
        remainingMinutes: 0,
        completed: true,
        color: SUBJECT_COLORS.fen,
      },
      {
        id: 'ev-3',
        date: formatDate(1),
        subjectId: 'turkce',
        unitNumber: turkceTopic.unitNumber,
        unitTitle: turkceTopic.unitTitle,
        topicId: turkceTopic.id,
        topicTitle: turkceTopic.topicTitle,
        activityType: 'topic',
        targetMinutes: 75,
        remainingMinutes: 75,
        completed: false,
        color: SUBJECT_COLORS.turkce,
      },
      {
        id: 'ev-4',
        date: formatDate(2),
        subjectId: 'inkilap',
        unitNumber: inkilapTopic.unitNumber,
        unitTitle: inkilapTopic.unitTitle,
        topicId: inkilapTopic.id,
        topicTitle: inkilapTopic.topicTitle,
        activityType: 'quiz',
        targetMinutes: 50,
        remainingMinutes: 50,
        completed: false,
        color: SUBJECT_COLORS.inkilap,
      },
    ];
  });

  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const [addModalDate, setAddModalDate] = useState<string | null>(null);

  // Cascading form state for Add Event Modal
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('matematik');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [selectedActivityType, setSelectedActivityType] = useState<ScheduleActivityType>('topic');
  const [targetHours, setTargetHours] = useState<number>(1);
  const [targetMinutes, setTargetMinutes] = useState<number>(30);

  // Sync events with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STUDY_SCHEDULE_STORAGE_KEY, JSON.stringify(events));
      window.dispatchEvent(new Event(STUDY_SCHEDULE_EVENT_NAME));
    } catch {
      // ignore
    }
  }, [events]);

  // Listen to external updates from App.tsx (e.g. running timer decrements)
  useEffect(() => {
    const handleStorageUpdate = () => {
      try {
        const raw = localStorage.getItem(STUDY_SCHEDULE_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setEvents(parsed);
          }
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener(STUDY_SCHEDULE_EVENT_NAME, handleStorageUpdate);
    return () => window.removeEventListener(STUDY_SCHEDULE_EVENT_NAME, handleStorageUpdate);
  }, []);

  // Compute available units for selectedSubject
  const subjectUnits = useMemo(() => {
    return getUnitsBySubject(selectedSubject);
  }, [selectedSubject]);

  // When subject changes, set initial unit and topic
  useEffect(() => {
    if (subjectUnits.length > 0) {
      setSelectedUnitId(subjectUnits[0].id);
      setSelectedTopicId(subjectUnits[0].id);
    }
  }, [selectedSubject, subjectUnits]);

  // When unit changes, update topic
  useEffect(() => {
    if (selectedUnitId) {
      setSelectedTopicId(selectedUnitId);
    }
  }, [selectedUnitId]);

  // Active topic object for modal preview
  const activeModalTopic = useMemo(() => {
    return ALL_UNITS.find((u) => u.id === selectedTopicId) || subjectUnits[0] || ALL_UNITS[0];
  }, [selectedTopicId, subjectUnits]);

  // Generate 7 days for current week offset
  const weekDays = useMemo(() => {
    const list: string[] = [];
    const base = new Date();
    base.setDate(base.getDate() + currentWeekOffset * 7);
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      list.push(d.toISOString().slice(0, 10));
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
    setEvents((prev) => {
      const next = prev.map((ev) => {
        if (ev.id !== id) return ev;
        const nextCompleted = !ev.completed;
        return {
          ...ev,
          completed: nextCompleted,
          remainingMinutes: nextCompleted ? 0 : ev.targetMinutes,
        };
      });
      try {
        localStorage.setItem(STUDY_SCHEDULE_STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(STUDY_SCHEDULE_EVENT_NAME));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleDeleteEvent = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setEvents((prev) => {
      const next = prev.filter((ev) => ev.id !== id);
      try {
        localStorage.setItem(STUDY_SCHEDULE_STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(STUDY_SCHEDULE_EVENT_NAME));
      } catch {
        // ignore
      }
      return next;
    });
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
    setTargetHours(1);
    setTargetMinutes(0);
  };

  const handleAddEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addModalDate || !activeModalTopic) return;
    const totalMins = targetHours * 60 + targetMinutes;
    if (totalMins <= 0) return;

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
    };

    setEvents((prev) => [...prev, newEv]);
    setAddModalDate(null);
  };

  const handleCardClick = (ev: StudyEvent) => {
    const topic = ALL_UNITS.find((u) => u.id === ev.topicId) ||
      ALL_UNITS.find((u) => u.subjectId === ev.subjectId) ||
      ALL_UNITS[0];

    if (onStartEvent) {
      onStartEvent(ev, topic);
    }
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

  const todayStr = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-6">
      {/* Top Header & Navigation Banner */}
      <section className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5 ambient-accent-glow border border-[var(--glass-border-outer)]">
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
              <span>Kişiselleştirilmiş LGS Takvimi</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] flex items-center gap-2.5">
              <CalendarCheck className="w-7 h-7 accent-text shrink-0" />
              <span>Etkileşimli Ders Programı</span>
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Derslerine göre ünite, konu ve testlerini planla. İstediğin etkinliğe tıkladığında
              otomatik geri sayım başlasın ve doğrudan ilgili konuya ya da teste yönlenerek odaklan.
            </p>
          </div>

          {/* Quick Info & Stats */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="liquid-glass-subtle rounded-2xl px-4 py-2.5 border border-[var(--glass-border-outer)] flex items-center gap-3.5 w-full sm:w-auto">
              <div className="w-9 h-9 rounded-xl accent-bg flex items-center justify-center shrink-0 shadow-xs">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1 sm:flex-initial">
                <div className="flex items-center justify-between gap-3 text-[10px] text-[var(--text-secondary)] uppercase font-bold tracking-wider">
                  <span>Haftalık Tamamlanma Oranı</span>
                  <span className="accent-text tabular-nums font-extrabold text-xs">%{progressPct}</span>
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

        {/* Month Navigation, Week Shift & Day Fast Jump Bar */}
        <div className="pt-4 border-t border-[var(--glass-border-outer)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Week Stepper */}
            <div className="inline-flex items-center gap-1 liquid-glass-subtle rounded-2xl p-1 border border-[var(--glass-border-outer)]">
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
                className="px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors border border-[var(--glass-border-outer)]"
              >
                Bugüne Dön
              </button>
            )}

            {/* Quick Horizontal Scroll Controls */}
            <div className="hidden sm:inline-flex items-center gap-1 liquid-glass-subtle rounded-2xl p-1 border border-[var(--glass-border-outer)]">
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
                      ? 'accent-bg shadow-sm'
                      : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] border-[var(--glass-border-outer)]'
                  }`}
                >
                  <span>{getDayOfWeekShort(dayStr)}</span>
                  {dayEvs.length > 0 && (
                    <span
                      className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                        isToday ? 'bg-black/20 text-white' : 'bg-black/10 dark:bg-white/15 text-[var(--text-primary)]'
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
      </section>

      {/* Horizontally Scrollable Daily Columns (Spacious, Roomy, Non-Squished) */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto pb-6 pt-1 snap-x snap-mandatory scrollbar-thin px-1"
      >
        {weekDays.map((dayStr) => {
          const dayEvents = events.filter((e) => e.date === dayStr);
          const totalDayMinutes = dayEvents.reduce((acc, ev) => acc + ev.targetMinutes, 0);
          const remainingDayMinutes = dayEvents.reduce((acc, ev) => acc + (ev.completed ? 0 : ev.remainingMinutes), 0);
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
                      {remainingDayMinutes > 0 ? `${formatShortMinutes(remainingDayMinutes)} kaldı` : 'Tamamı bitti 🎉'}
                    </span>
                  )}
                </div>
              </div>

              {/* Study Cards Stack */}
              <div className="space-y-3 flex-1 min-h-[140px]">
                {dayEvents.length > 0 ? (
                  dayEvents.map((ev) => {
                    const subjInfo = getSubjectInfo(ev.subjectId);
                    return (
                      <motion.div
                        key={ev.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`group relative rounded-2xl p-4 space-y-3 border transition-all duration-200 select-text ${
                          ev.completed
                            ? 'bg-emerald-500/10 border-emerald-500/40 ring-1 ring-emerald-500/20'
                            : 'liquid-glass-subtle hover:border-[var(--accent)]/60 hover:shadow-lg'
                        }`}
                      >
                        {/* 1. Konu Başlığı & Eylem Butonları */}
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="min-w-0 flex-1 space-y-1">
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

                          {/* Action Buttons: Checkmark & Trash */}
                          <div className="flex items-center gap-1.5 shrink-0 pt-0.5 relative z-20 pointer-events-auto">
                            <button
                              type="button"
                              onClick={(e) => handleToggleComplete(ev.id, e)}
                              aria-label={
                                ev.completed
                                  ? 'Tamamlandı işaretini kaldır'
                                  : 'Etkinliği tamamlandı olarak işaretle'
                              }
                              title={ev.completed ? 'Tamamlanmadı yap' : 'Tamamlandı olarak işaretle'}
                              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                                ev.completed
                                  ? 'bg-emerald-500 text-white shadow-md ring-2 ring-emerald-400/40 hover:scale-105 active:scale-95'
                                  : 'bg-black/5 dark:bg-white/10 text-[var(--text-secondary)] hover:text-emerald-500 hover:bg-emerald-500/15 active:scale-95'
                              }`}
                            >
                              <Check className="w-4 h-4 stroke-[3]" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => handleDeleteEvent(ev.id, e)}
                              aria-label="Etkinliği takvimden sil"
                              title="Etkinliği takvimden sil"
                              className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-rose-500 hover:bg-rose-500/15 active:scale-95 transition-all cursor-pointer bg-black/5 dark:bg-white/10"
                            >
                              <Trash2 className="w-4 h-4" />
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
                            {/* Subject Badge */}
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-primary)]">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: ev.color }}
                              />
                              <span className="truncate">{subjInfo.shortName}</span>
                            </span>

                            <span className="text-[var(--text-secondary)] text-[10px]">·</span>

                            {/* Activity Type Badge */}
                            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[var(--text-secondary)]">
                              {ev.activityType === 'quiz' ? (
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
                            handleCardClick(ev);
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

      {/* Cascading Add Event Modal */}
      <AnimatePresence>
        {addModalDate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="w-full max-w-lg rounded-3xl liquid-glass-elevated p-6 sm:p-7 space-y-5 border border-[var(--glass-border-outer)] shadow-2xl my-8"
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
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-transparent focus:outline-none focus:border-[var(--accent)]"
                  >
                    {subjectUnits.map((u) => (
                      <option
                        key={u.id}
                        value={u.id}
                        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      >
                        {u.unitTitle}
                      </option>
                    ))}
                  </select>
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
                        {activeModalTopic?.concepts?.length || 0} Temel Kavram · {activeModalTopic?.questions?.length || 0} LGS Sorusu
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Etkinlik / Test Türü */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[var(--text-primary)]">
                    4. Etkinlik Türü & Hedef
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedActivityType('topic')}
                      className={`p-3 rounded-xl text-left border transition-all flex items-center gap-2.5 ${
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
                          Özet, kavramlar ve formüller
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedActivityType('quiz')}
                      className={`p-3 rounded-xl text-left border transition-all flex items-center gap-2.5 ${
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
                  </div>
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
                      <label className="text-[11px] font-semibold text-[var(--text-secondary)]">Saat</label>
                      <input
                        type="number"
                        min={0}
                        max={12}
                        value={targetHours}
                        onChange={(e) => setTargetHours(Math.max(0, Math.min(12, Number(e.target.value))))}
                        className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs sm:text-sm font-bold text-[var(--text-primary)] bg-transparent focus:outline-none focus:border-[var(--accent)] tabular-nums"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[var(--text-secondary)]">Dakika</label>
                      <input
                        type="number"
                        min={0}
                        max={55}
                        step={5}
                        value={targetMinutes}
                        onChange={(e) => setTargetMinutes(Math.max(0, Math.min(55, Number(e.target.value))))}
                        className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs sm:text-sm font-bold text-[var(--text-primary)] bg-transparent focus:outline-none focus:border-[var(--accent)] tabular-nums"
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
                            ? 'accent-bg shadow-xs'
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
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors border border-[var(--glass-border-outer)]"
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
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
