import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Sparkles,
  CheckCircle2,
  Trash2,
  RotateCcw,
  BookOpen,
  ArrowLeft,
  X,
  Play,
  Check,
} from 'lucide-react';
import { StudyEvent } from '../types/studySchedule';
import { SubjectId, TopicUnit } from '../types/curriculum';
import { getSubjectInfo, ALL_UNITS } from '../data/curriculum';

interface StudyScheduleViewProps {
  onGoHome: () => void;
  onSelectTopic?: (topic: TopicUnit) => void;
}

const STORAGE_KEY = 'dersnotu_lgs_study_schedule_v1';

const SUBJECT_COLORS: Record<SubjectId, string> = {
  matematik: '#f59e0b', // Amber/Yellow
  fen: '#10b981',       // Green
  turkce: '#3b82f6',    // Blue
  inkilap: '#8b5cf6',   // Purple
  din: '#06b6d4',       // Cyan
  ingilizce: '#ec4899', // Pink
};

function formatMinutes(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h} saat ${m} dakika`;
  if (h > 0) return `${h} saat`;
  return `${m} dakika`;
}

function formatShortMinutes(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h} sa ${m} dk`;
  if (h > 0) return `${h} sa`;
  return `${m} dk`;
}

function getDayName(dateStr: string): string {
  const d = new Date(dateStr);
  const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  return `${d.getDate()} ${days[d.getDay()]}`;
}

function getMonthYearTitle(dateStr: string): string {
  const d = new Date(dateStr);
  const months = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
  ];
  return `${months[d.getMonth()]} ${d.getFullYear()}`;
}

export const StudyScheduleView: React.FC<StudyScheduleViewProps> = ({ onGoHome }) => {
  const [events, setEvents] = useState<StudyEvent[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as StudyEvent[];
      }
    } catch {
      // ignore
    }
    // Default initial sample events for current week
    const today = new Date();
    const formatDate = (offset: number) => {
      const d = new Date(today);
      d.setDate(d.getDate() + offset);
      return d.toISOString().slice(0, 10);
    };

    return [
      {
        id: 'ev-1',
        date: formatDate(0),
        subjectId: 'matematik',
        topicTitle: 'Üslü İfadeler ve EBOB-EKOK',
        targetMinutes: 90,
        remainingMinutes: 30,
        completed: false,
        color: SUBJECT_COLORS.matematik,
      },
      {
        id: 'ev-2',
        date: formatDate(0),
        subjectId: 'fen',
        topicTitle: 'DNA ve Genetik Kod',
        targetMinutes: 60,
        remainingMinutes: 0,
        completed: true,
        color: SUBJECT_COLORS.fen,
      },
      {
        id: 'ev-3',
        date: formatDate(1),
        subjectId: 'turkce',
        topicTitle: 'Sözcükte Anlam ve Cümle Yorumu',
        targetMinutes: 75,
        remainingMinutes: 75,
        completed: false,
        color: SUBJECT_COLORS.turkce,
      },
      {
        id: 'ev-4',
        date: formatDate(2),
        subjectId: 'inkilap',
        topicTitle: 'Bir Kahraman Doğuyor (1. Ünite)',
        targetMinutes: 50,
        remainingMinutes: 50,
        completed: false,
        color: SUBJECT_COLORS.inkilap,
      },
    ];
  });

  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const [addModalDate, setAddModalDate] = useState<string | null>(null);
  const [generatorModalOpen, setGeneratorModalOpen] = useState(false);
  const [activeTimerEventId, setActiveTimerEventId] = useState<string | null>(null);

  // Add event form state
  const [newSubject, setNewSubject] = useState<SubjectId>('matematik');
  const [newTopic, setNewTopic] = useState('');
  const [newHours, setNewHours] = useState(1);
  const [newMinutes, setNewMinutes] = useState(30);

  // Generator form state
  const [genDailyHours, setGenDailyHours] = useState(3);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch {
      // ignore
    }
  }, [events]);

  // Generate 7 days for current week offset
  const weekDays = React.useMemo(() => {
    const list: string[] = [];
    const base = new Date();
    base.setDate(base.getDate() + currentWeekOffset * 7);
    // Find Monday or start from today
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
  const progressPct = totalEventsCount > 0 ? Math.round((completedEventsCount / totalEventsCount) * 100) : 0;

  const handleToggleComplete = (id: string) => {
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

  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
  };

  const handleAddEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addModalDate) return;
    const totalMins = newHours * 60 + newMinutes;
    if (totalMins <= 0) return;

    const newEv: StudyEvent = {
      id: `ev-${Date.now()}`,
      date: addModalDate,
      subjectId: newSubject,
      topicTitle: newTopic.trim() || 'Özel Çalışma Seansı',
      targetMinutes: totalMins,
      remainingMinutes: totalMins,
      completed: false,
      color: SUBJECT_COLORS[newSubject],
    };

    setEvents((prev) => [...prev, newEv]);
    setAddModalDate(null);
    setNewTopic('');
    setNewHours(1);
    setNewMinutes(30);
  };

  const handleAutoGenerate = () => {
    // Generate events across the 7 days based on genDailyHours
    const generated: StudyEvent[] = [];
    const subjectList: SubjectId[] = ['matematik', 'fen', 'turkce', 'inkilap', 'din', 'ingilizce'];
    
    weekDays.forEach((dayStr, dIdx) => {
      // Allocate 2-3 sessions per day
      const dayMins = genDailyHours * 60;
      const partMins = Math.round(dayMins / 2);
      const subj1 = subjectList[dIdx % subjectList.length];
      const subj2 = subjectList[(dIdx + 2) % subjectList.length];

      const topics1 = ALL_UNITS.filter((u) => u.subjectId === subj1);
      const topics2 = ALL_UNITS.filter((u) => u.subjectId === subj2);

      const t1 = topics1.length > 0 ? topics1[dIdx % topics1.length].topicTitle : 'Konu Çalışması';
      const t2 = topics2.length > 0 ? topics2[(dIdx + 1) % topics2.length].topicTitle : 'Soru Çözüm Kampı';

      generated.push({
        id: `auto-${dIdx}-1`,
        date: dayStr,
        subjectId: subj1,
        topicTitle: t1,
        targetMinutes: partMins,
        remainingMinutes: partMins,
        completed: false,
        color: SUBJECT_COLORS[subj1],
      });

      generated.push({
        id: `auto-${dIdx}-2`,
        date: dayStr,
        subjectId: subj2,
        topicTitle: t2,
        targetMinutes: partMins,
        remainingMinutes: partMins,
        completed: false,
        color: SUBJECT_COLORS[subj2],
      });
    });

    setEvents(generated);
    setGeneratorModalOpen(false);
  };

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
              <span>Kişiselleştirilmiş LGS Takvimi</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] flex items-center gap-2.5">
              <CalendarCheck className="w-7 h-7 accent-text shrink-0" />
              <span>Etkileşimli Ders Programı</span>
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Haftalık çalışma planını yönet, otomatik LGS programı oluştur ve her ders için kalan
              süreleri takip ederek hedefine emin adımlarla ilerle.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setGeneratorModalOpen(true)}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold accent-bg shadow-sm whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Otomatik LGS Programı Oluştur</span>
            </button>
          </div>
        </div>

        {/* Month Navigation & Overall Progress Bar */}
        <div className="pt-3 border-t border-[var(--glass-border-outer)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1 liquid-glass-subtle rounded-xl p-1">
              <button
                type="button"
                onClick={() => setCurrentWeekOffset((prev) => prev - 1)}
                aria-label="Önceki hafta"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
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
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {currentWeekOffset !== 0 && (
              <button
                type="button"
                onClick={() => setCurrentWeekOffset(0)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                Bugüne Dön
              </button>
            )}
          </div>

          {/* Overall Progress Indicator */}
          <div className="flex items-center gap-3 w-full sm:w-64">
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[var(--text-secondary)]">Haftalık Tamamlanma</span>
                <span className="accent-text tabular-nums">%{progressPct}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full accent-bg transition-all duration-500 rounded-full"
                  style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
                />
              </div>
            </div>
            <span className="text-xs font-bold text-[var(--text-primary)] tabular-nums shrink-0">
              {completedEventsCount}/{totalEventsCount} Ders
            </span>
          </div>
        </div>
      </section>

      {/* Horizontally Scrollable Daily Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 pb-6">
        {weekDays.map((dayStr) => {
          const dayEvents = events.filter((e) => e.date === dayStr);
          const totalDayMinutes = dayEvents.reduce((acc, ev) => acc + ev.targetMinutes, 0);
          const isToday = dayStr === new Date().toISOString().slice(0, 10);

          return (
            <div
              key={dayStr}
              className={`rounded-3xl liquid-glass p-4 flex flex-col justify-between gap-4 border ${
                isToday ? 'border-[var(--accent)] shadow-[0_0_20px_-6px_var(--accent-glow)]' : 'border-[var(--glass-border-outer)]'
              }`}
            >
              {/* Day Column Header */}
              <div className="space-y-2 pb-3 border-b border-[var(--glass-border-outer)]">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${isToday ? 'accent-bg shadow-xs' : 'liquid-glass-subtle text-[var(--text-primary)]'}`}>
                    {getDayName(dayStr)}
                  </span>
                  {isToday && (
                    <span className="text-[10px] font-semibold accent-text uppercase tracking-wider">
                      Bugün
                    </span>
                  )}
                </div>

                {/* Summary Bar with stopwatch */}
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-secondary)] tabular-nums pt-1">
                  <Clock className="w-3.5 h-3.5 accent-text shrink-0" />
                  <span>{formatMinutes(totalDayMinutes)}</span>
                </div>
              </div>

              {/* Study Cards Stack */}
              <div className="space-y-3 flex-1">
                {dayEvents.length > 0 ? (
                  dayEvents.map((ev) => {
                    const subjInfo = getSubjectInfo(ev.subjectId);
                    return (
                      <motion.div
                        key={ev.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`rounded-2xl p-3.5 space-y-2.5 border transition-all ${
                          ev.completed
                            ? 'bg-emerald-500/10 border-emerald-500/40 opacity-85'
                            : 'liquid-glass-subtle hover:border-[var(--accent)]'
                        }`}
                      >
                        {/* Topic Title */}
                        <div className="flex items-start justify-between gap-2">
                          <h3 className={`text-xs sm:text-[13px] font-bold leading-snug ${ev.completed ? 'line-through text-[var(--text-secondary)]' : 'text-[var(--text-primary)]'}`}>
                            {ev.topicTitle}
                          </h3>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleToggleComplete(ev.id)}
                              aria-label={ev.completed ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
                              className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                                ev.completed
                                  ? 'bg-emerald-500 text-white'
                                  : 'bg-black/5 dark:bg-white/10 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteEvent(ev.id)}
                              aria-label="Etkinliği sil"
                              className="w-6 h-6 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        {/* Total Duration & Remaining Duration */}
                        <div className="space-y-1 text-[11px] tabular-nums">
                          <div className="flex items-center gap-1.5 text-[var(--text-primary)] font-semibold">
                            <Clock className="w-3 h-3 text-[var(--text-secondary)] shrink-0" />
                            <span>Hedef: {formatMinutes(ev.targetMinutes)}</span>
                          </div>
                          <div className="text-[var(--text-secondary)] font-medium pl-4">
                            {ev.completed ? (
                              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Tamamlandı 🎉</span>
                            ) : (
                              <span>{formatShortMinutes(ev.remainingMinutes)} kaldı</span>
                            )}
                          </div>
                        </div>

                        {/* Lesson Badge & Tag */}
                        <div className="pt-2 border-t border-[var(--glass-border-outer)] flex items-center justify-between text-[11px]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                            <span
                              className="w-3 h-3 rounded-xs shrink-0"
                              style={{ backgroundColor: ev.color }}
                            />
                            <span>LGS {subjInfo.name}</span>
                          </span>
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="py-8 text-center space-y-2">
                    <BookOpen className="w-7 h-7 mx-auto text-[var(--text-secondary)] opacity-40" />
                    <p className="text-xs text-[var(--text-secondary)]">Bu güne ders eklenmemiş</p>
                  </div>
                )}
              </div>

              {/* Add Event Button */}
              <button
                type="button"
                onClick={() => setAddModalDate(dayStr)}
                className="w-full min-h-[38px] rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors flex items-center justify-center gap-1.5 mt-2"
              >
                <Plus className="w-4 h-4" />
                <span>Etkinlik Ekle</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Add Custom Event Modal */}
      <AnimatePresence>
        {addModalDate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="w-full max-w-md rounded-3xl liquid-glass-elevated p-6 space-y-5 border border-[var(--glass-border-outer)] shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Yeni Ders / Etkinlik Ekle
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
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--text-primary)]">Ders Seçin</label>
                  <select
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value as SubjectId)}
                    className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-transparent focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option value="matematik" className="bg-white dark:bg-slate-900">LGS Matematik</option>
                    <option value="fen" className="bg-white dark:bg-slate-900">LGS Fen Bilimleri</option>
                    <option value="turkce" className="bg-white dark:bg-slate-900">LGS Türkçe</option>
                    <option value="inkilap" className="bg-white dark:bg-slate-900">LGS T.C. İnkılap Tarihi</option>
                    <option value="din" className="bg-white dark:bg-slate-900">LGS Din Kültürü</option>
                    <option value="ingilizce" className="bg-white dark:bg-slate-900">LGS İngilizce</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--text-primary)]">Konu Başlığı</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Kareköklü İfadeler"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-transparent focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[var(--text-primary)]">Hedef Saat</label>
                    <input
                      type="number"
                      min={0}
                      max={12}
                      value={newHours}
                      onChange={(e) => setNewHours(Number(e.target.value))}
                      className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-transparent focus:outline-none focus:border-[var(--accent)] tabular-nums"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[var(--text-primary)]">Hedef Dakika</label>
                    <input
                      type="number"
                      min={0}
                      max={59}
                      step={5}
                      value={newMinutes}
                      onChange={(e) => setNewMinutes(Number(e.target.value))}
                      className="w-full h-11 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-transparent focus:outline-none focus:border-[var(--accent)] tabular-nums"
                    />
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setAddModalDate(null)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold accent-bg shadow-sm"
                  >
                    Etkinliği Kaydet
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Auto LGS Schedule Generator Modal */}
      <AnimatePresence>
        {generatorModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="w-full max-w-md rounded-3xl liquid-glass-elevated p-6 space-y-5 border border-[var(--glass-border-outer)] shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                    <Sparkles className="w-5 h-5 accent-text" />
                    <span>Otomatik LGS Programı</span>
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Müfredat ve eksik konuların analiz edilerek haftalık plan oluşturulsun.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setGeneratorModalOpen(false)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--text-primary)]">
                    Günlük Hedef Çalışma Süresi (Saat)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={6}
                      step={0.5}
                      value={genDailyHours}
                      onChange={(e) => setGenDailyHours(Number(e.target.value))}
                      className="flex-1 accent-indigo-500"
                    />
                    <span className="text-sm font-bold accent-text tabular-nums shrink-0">
                      {genDailyHours} Saat / Gün
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl liquid-glass-subtle space-y-2 text-xs text-[var(--text-secondary)]">
                  <div className="font-bold text-[var(--text-primary)]">AI Analiz Kapsamı:</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Sayısal ve Sözel tüm LGS dersleri dengeli dağıtılır.</li>
                    <li>Matematik ve Fen Bilimleri ağırlıklı planlama yapılır.</li>
                    <li>Eski çıkmış soruların kazanımları programa entegre edilir.</li>
                  </ul>
                </div>

                <div className="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setGeneratorModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                  >
                    İptal
                  </button>
                  <button
                    type="button"
                    onClick={handleAutoGenerate}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold accent-bg shadow-sm"
                  >
                    Programı Oluştur
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
