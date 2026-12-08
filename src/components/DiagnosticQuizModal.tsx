import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookmarkPlus,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  EyeOff,
  Loader2,
  PenTool,
  RotateCcw,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  X,
  XCircle,
} from 'lucide-react';
import { ALL_UNITS, getSubjectInfo } from '../data/curriculum';
import {
  buildDiagnosticAssessmentQuestions,
  DiagnosticQuestionEntry,
  formatTurkishDateFull,
  getAcademicCalendarSummary,
  getCoveredUnitsUpToDate,
  getCurrentFocusUnits,
} from '../data/mebCurriculumCalendar';
import { SubjectId } from '../types/curriculum';
import {
  DiagnosticAnalysis,
  DiagnosticSubjectStat,
  DiagnosticTopicStat,
  SchoolLessonSlot,
  SchoolTimetable,
  StudyEvent,
  WeekdayKey,
} from '../types/studySchedule';
import {
  explainQuizQuestionWithAi,
  generateAiScheduleWithGemini,
  useAiCooldownSeconds,
} from '../utils/lgsAiSolver';
import { ErrorReason } from '../types/paragraph';
import { saveWrongEntry } from '../utils/paragraphDb';
import { GlassCheckbox } from './GlassCheckbox';
import { GlassSelect } from './GlassSelect';

interface DiagnosticQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  inline?: boolean;
  weekDays: string[];
  schoolTimetable: SchoolTimetable;
  onSaveSchoolTimetable: (next: SchoolTimetable) => void;
  onApplySchedule: (events: StudyEvent[], coachNote: string, replaceWeek: boolean) => void;
  onOpenWhiteboard?: () => void;
  onSaveAnalysis?: (analysis: DiagnosticAnalysis) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

const SUBJECT_COLORS: Record<SubjectId, string> = {
  matematik: '#f59e0b',
  fen: '#10b981',
  turkce: '#3b82f6',
  inkilap: '#8b5cf6',
  din: '#06b6d4',
  ingilizce: '#ec4899',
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

function renderAiText(text: string) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-[var(--text-primary)]">
      {lines.map((rawLine, i) => {
        const line = rawLine.trimEnd();
        if (!line.trim()) return <div key={i} className="h-1" />;

        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        const content = parts.map((part, idx) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
              <strong key={idx} className="font-bold text-[var(--text-primary)]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        });

        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
              <span>{content}</span>
            </div>
          );
        }
        return <p key={i}>{content}</p>;
      })}
    </div>
  );
}

export const DiagnosticQuizModal: React.FC<DiagnosticQuizModalProps> = ({
  isOpen,
  onClose,
  inline = false,
  weekDays,
  schoolTimetable,
  onSaveSchoolTimetable,
  onApplySchedule,
  onOpenWhiteboard,
  onSaveAnalysis,
}) => {
  const [entries, setEntries] = useState<DiagnosticQuestionEntry[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  // Per-question AI explanation in review mode
  const [aiSolutions, setAiSolutions] = useState<Record<string, string>>({});
  const [aiStreaming, setAiStreaming] = useState<Record<string, string>>({});
  const [aiLoading, setAiLoading] = useState<Record<string, boolean>>({});
  const [aiOpen, setAiOpen] = useState<Record<string, boolean>>({});
  const [aiError, setAiError] = useState<Record<string, string>>({});

  // School timetable inclusion & AI schedule generation
  const [includeSchoolTimetable, setIncludeSchoolTimetable] = useState(true);
  const [showSchoolEditor, setShowSchoolEditor] = useState(false);
  const [replaceWeek, setReplaceWeek] = useState(true);
  const [generatingSchedule, setGeneratingSchedule] = useState(false);
  const [scheduleError, setScheduleError] = useState<string | null>(null);
  const [wrongSavedKeys, setWrongSavedKeys] = useState<Record<string, boolean>>({});
  const cooldownSec = useAiCooldownSeconds();
  const anyAiLoading = generatingSchedule || Object.values(aiLoading).some(Boolean);

  const calendarSummary = useMemo(() => getAcademicCalendarSummary(new Date()), []);

  const initDiagnosticTest = () => {
    const generated = buildDiagnosticAssessmentQuestions(new Date());
    setEntries(generated);
    setCurrentIndex(0);
    setUserAnswers({});
    setFinished(false);
    setReviewMode(false);
    setAiSolutions({});
    setAiStreaming({});
    setAiLoading({});
    setAiOpen({});
    setAiError({});
    setScheduleError(null);
  };

  useEffect(() => {
    if (isOpen) {
      initDiagnosticTest();
    }
  }, [isOpen]);

  const analysis = useMemo<DiagnosticAnalysis | null>(() => {
    if (!finished || entries.length === 0) return null;

    const subjectMap: Record<SubjectId, { correct: number; total: number }> = {
      matematik: { correct: 0, total: 0 },
      fen: { correct: 0, total: 0 },
      turkce: { correct: 0, total: 0 },
      inkilap: { correct: 0, total: 0 },
      din: { correct: 0, total: 0 },
      ingilizce: { correct: 0, total: 0 },
    };

    const topicStats: DiagnosticTopicStat[] = [];
    let totalCorrect = 0;

    entries.forEach((entry, idx) => {
      const picked = userAnswers[idx];
      const isCorrect = picked !== undefined && picked === entry.question.correctIndex;
      if (isCorrect) totalCorrect += 1;

      subjectMap[entry.subjectId].total += 1;
      if (isCorrect) subjectMap[entry.subjectId].correct += 1;

      const pct = isCorrect ? 100 : 0;
      topicStats.push({
        topicId: entry.topicId,
        topicTitle: entry.topicTitle,
        unitTitle: entry.unitTitle,
        subjectId: entry.subjectId,
        correct: isCorrect ? 1 : 0,
        total: 1,
        pct,
        status: isCorrect ? 'strong' : 'weak',
      });
    });

    const subjectStats: DiagnosticSubjectStat[] = SUBJECT_LIST.map((sid) => {
      const item = subjectMap[sid];
      return {
        subjectId: sid,
        correct: item.correct,
        total: item.total,
        pct: item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0,
      };
    }).filter((s) => s.total > 0);

    const weakTopics = topicStats.filter((t) => t.status === 'weak');
    const strongTopics = topicStats.filter((t) => t.status === 'strong');
    const overallPct = Math.round((totalCorrect / entries.length) * 100);

    return {
      completedAt: new Date().toISOString(),
      totalCorrect,
      totalQuestions: entries.length,
      overallPct,
      subjectStats,
      topicStats,
      weakTopics,
      strongTopics,
    };
  }, [finished, entries, userAnswers]);

  useEffect(() => {
    if (analysis && onSaveAnalysis) {
      onSaveAnalysis(analysis);
    }
  }, [analysis, onSaveAnalysis]);

  if (!isOpen) return null;

  const currentEntry = entries[currentIndex];
  const answeredCount = Object.keys(userAnswers).length;
  const currentSelected = userAnswers[currentIndex] ?? null;

  const handleSelectOption = (optIdx: number) => {
    if (userAnswers[currentIndex] !== undefined) return;
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: optIdx,
    }));
  };

  const handleFinishTest = () => {
    setFinished(true);
    setReviewMode(false);
  };

  const handleRequestAiExplain = async (
    entry: DiagnosticQuestionEntry,
    qIdx: number,
    forceRefresh = false
  ) => {
    const key = `${entry.id}-${qIdx}`;
    if (!forceRefresh && aiSolutions[key]) {
      setAiOpen((prev) => ({ ...prev, [key]: !prev[key] }));
      return;
    }
    if (aiLoading[key] || anyAiLoading || cooldownSec > 0) return;

    setAiOpen((prev) => ({ ...prev, [key]: true }));
    setAiError((prev) => ({ ...prev, [key]: '' }));
    setAiLoading((prev) => ({ ...prev, [key]: true }));
    setAiStreaming((prev) => ({ ...prev, [key]: '' }));

    try {
      const subjInfo = getSubjectInfo(entry.subjectId);
      const result = await explainQuizQuestionWithAi(
        {
          title: `Kendini Test Et — ${entry.topicTitle}`,
          subjectName: subjInfo.name,
          question: entry.question.question,
          options: entry.question.options,
          correctIndex: entry.question.correctIndex,
          userSelectedIndex: userAnswers[qIdx] ?? null,
          builtinExplanation: entry.question.explanation,
        },
        (partial) => {
          setAiStreaming((prev) => ({ ...prev, [key]: partial }));
        }
      );

      setAiSolutions((prev) => ({ ...prev, [key]: result }));
      setAiStreaming((prev) => ({ ...prev, [key]: '' }));
    } catch (err) {
      setAiError((prev) => ({
        ...prev,
        [key]: err instanceof Error ? err.message : 'AI soru çözümleme alınamadı.',
      }));
    } finally {
      setAiLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleUpdateSchoolSlot = (
    dayKey: WeekdayKey,
    slotIndex: number,
    value: SchoolLessonSlot
  ) => {
    const daySlots = [...(schoolTimetable.days[dayKey] || [])];
    while (daySlots.length < schoolTimetable.lessonCount) {
      daySlots.push('');
    }
    daySlots[slotIndex] = value;
    onSaveSchoolTimetable({
      ...schoolTimetable,
      days: {
        ...schoolTimetable.days,
        [dayKey]: daySlots,
      },
    });
  };

  const handleGenerateAiDiagnosticSchedule = async () => {
    if (!analysis) return;
    setGeneratingSchedule(true);
    setScheduleError(null);

    try {
      const now = new Date();
      const covered = getCoveredUnitsUpToDate(now);
      const recentIds = new Set(getCurrentFocusUnits(now).map((u) => u.id));

      const weakSubjects = analysis.subjectStats
        .filter((s) => s.pct < 70)
        .map((s) => getSubjectInfo(s.subjectId).name);

      const response = await generateAiScheduleWithGemini({
        mode: 'diagnostic',
        currentDateText: `${formatTurkishDateFull(now)} (${calendarSummary.academicWeek}. Öğretim Haftası)`,
        weekDates: weekDays,
        studyStartTime: schoolTimetable.studyStartTime,
        schoolTimetable: includeSchoolTimetable
          ? {
              lessonCount: schoolTimetable.lessonCount,
              studyStartTime: schoolTimetable.studyStartTime,
              days: schoolTimetable.days,
            }
          : undefined,
        coveredTopics: covered.map((u) => ({
          topicId: u.id,
          subjectId: u.subjectId,
          subjectName: getSubjectInfo(u.subjectId).shortName,
          unitTitle: u.unitTitle,
          topicTitle: u.topicTitle,
          isRecent: recentIds.has(u.id),
        })),
        diagnosticSummary: {
          overallPct: analysis.overallPct,
          weakTopics: analysis.weakTopics.map((t) => ({
            topicId: t.topicId,
            subjectId: t.subjectId,
            topicTitle: t.topicTitle,
          })),
          strongTopics: analysis.strongTopics.map((t) => ({
            topicId: t.topicId,
            subjectId: t.subjectId,
            topicTitle: t.topicTitle,
          })),
          weakSubjects,
        },
      });

      const createdEvents: StudyEvent[] = response.events.map((item, idx) => {
        const validDate = weekDays.includes(item.date)
          ? item.date
          : weekDays[idx % weekDays.length];
        const unit =
          ALL_UNITS.find((u) => u.id === item.topicId) ||
          covered[idx % covered.length] ||
          ALL_UNITS[0];
        const targetMins = Math.max(15, Math.min(180, Number(item.targetMinutes) || 40));

        return {
          id: `ev-aidiag-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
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
          source: 'ai-diagnostic',
        };
      });

      onApplySchedule(createdEvents, response.coachNote, replaceWeek);
      onClose();
    } catch (err) {
      setScheduleError(
        err instanceof Error
          ? err.message
          : 'Analiz programına bağlanılırken hata oluştu. Lütfen tekrar deneyin.'
      );
    } finally {
      setGeneratingSchedule(false);
    }
  };

  const panelBody = (
    <>
      {/* Modal / Section Header */}
      <div className="flex items-start justify-between gap-4 pb-3 border-b border-[var(--glass-border-outer)]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold accent-text uppercase tracking-wider">
            <Target className="w-3.5 h-3.5" />
            <span>Güncel MEB Müfredatı Tarama Testi</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            Kendini Test Et &amp; Eksik Analizi
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {calendarSummary.formattedDate} itibarıyla işlenmiş{' '}
            <strong className="text-[var(--text-primary)]">
              {entries.length} konudan
            </strong>{' '}
            her biri için 1&apos;er adet soru seçildi.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onOpenWhiteboard && !finished && (
            <button
              type="button"
              onClick={onOpenWhiteboard}
              className="min-h-[36px] px-3 py-1.5 rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] flex items-center gap-1.5"
            >
              <PenTool className="w-3.5 h-3.5 accent-text" />
              <span className="hidden sm:inline">Çözüm Tahtası</span>
            </button>
          )}
          {inline ? (
            <button
              type="button"
              onClick={onClose}
              className="min-h-[36px] px-3 py-1.5 rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Programa Dön</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="w-9 h-9 rounded-xl liquid-glass-subtle flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

          {/* 1. Active Diagnostic Question View */}
          {!finished && currentEntry && (
            <div className="space-y-4">
              {/* Top Progress & Question Strip */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: SUBJECT_COLORS[currentEntry.subjectId] }}
                    />
                    <span className="font-bold text-[var(--text-primary)]">
                      {getSubjectInfo(currentEntry.subjectId).shortName}
                    </span>
                    <span className="text-[var(--text-secondary)]">·</span>
                    <span className="text-[var(--text-secondary)] truncate max-w-[240px] sm:max-w-md">
                      {currentEntry.topicTitle}
                    </span>
                  </div>
                  <span className="font-bold tabular-nums text-[var(--text-primary)]">
                    Soru {currentIndex + 1} / {entries.length} ({answeredCount} cevaplandı)
                  </span>
                </div>

                <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full accent-bg transition-all duration-300"
                    style={{
                      width: `${Math.round(((currentIndex + 1) / entries.length) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Question Card */}
              <div className="rounded-2xl liquid-glass-subtle p-4 sm:p-5 border border-[var(--glass-border-outer)] space-y-4">
                <p className="text-sm sm:text-base font-semibold leading-relaxed text-[var(--text-primary)]">
                  {currentEntry.question.question}
                </p>

                <div className="space-y-2">
                  {currentEntry.question.options.map((opt, idx) => {
                    const isAnswered = currentSelected !== null;
                    const isChosen = currentSelected === idx;
                    const isCorrect = idx === currentEntry.question.correctIndex;

                    let cardCls =
                      'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]';
                    if (isAnswered) {
                      if (isCorrect) {
                        cardCls =
                          'bg-emerald-500/15 border-emerald-500/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (isChosen) {
                        cardCls =
                          'bg-rose-500/15 border-rose-500/60 text-rose-900 dark:text-rose-200';
                      } else {
                        cardCls =
                          'liquid-glass-subtle border-[var(--glass-border-outer)] opacity-60 text-[var(--text-secondary)]';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${cardCls}`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                              isAnswered && isCorrect
                                ? 'bg-emerald-500 text-white'
                                : isAnswered && isChosen && !isCorrect
                                ? 'bg-rose-500 text-white'
                                : 'bg-black/10 dark:bg-white/15 text-[var(--text-primary)]'
                            }`}
                          >
                            {LETTERS[idx]}
                          </span>
                          <span className="text-xs sm:text-sm leading-snug">{opt}</span>
                        </div>

                        {isAnswered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                        {isAnswered && isChosen && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {currentSelected !== null && (
                  <div className="rounded-xl liquid-glass p-3 text-xs text-[var(--text-primary)] border border-[var(--glass-border-outer)]">
                    <span className="font-bold">Açıklama: </span>
                    {currentEntry.question.explanation}
                  </div>
                )}
              </div>

              {/* Navigation & Quick Finish */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] disabled:opacity-40 flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Önceki</span>
                  </button>

                  {currentIndex < entries.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentIndex((i) => Math.min(entries.length - 1, i + 1))}
                      className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold accent-bg shadow-xs flex items-center gap-1.5"
                    >
                      <span>{currentSelected !== null ? 'Sonraki Soru' : 'Soruyu Geç'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleFinishTest}
                  disabled={answeredCount === 0}
                  className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-40 transition-colors flex items-center gap-1.5"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Testi Bitir & Analizi Gör</span>
                </button>
              </div>
            </div>
          )}

          {/* 2. Diagnostic Analysis Summary OR "Sorulara Dön" Review View */}
          {finished && analysis && !reviewMode && (
            <div className="space-y-5">
              {/* Top Score Banner */}
              <div className="rounded-2xl liquid-glass-subtle p-4 sm:p-5 border border-[var(--glass-border-outer)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl accent-bg flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                      Tarama Testi Sonucu
                    </div>
                    <div className="font-display text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                      {analysis.totalCorrect} / {analysis.totalQuestions} Doğru (%{analysis.overallPct})
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      {analysis.strongTopics.length} güçlü konu · {analysis.weakTopics.length} geliştirilmesi gereken konu
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReviewMode(true)}
                    className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold accent-soft-bg border border-[var(--accent)]/40 text-[var(--text-primary)] hover:border-[var(--accent)] flex items-center gap-1.5"
                  >
                    <BookOpen className="w-4 h-4 accent-text" />
                    <span>Sorulara Dön ({entries.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={initDiagnosticTest}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Yeni Tarama</span>
                  </button>
                </div>
              </div>

              {/* Subject Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {analysis.subjectStats.map((st) => {
                  const info = getSubjectInfo(st.subjectId);
                  return (
                    <div
                      key={st.subjectId}
                      className="rounded-2xl liquid-glass-subtle p-3 border border-[var(--glass-border-outer)] space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[var(--text-primary)]">
                        <span className="flex items-center gap-1.5 truncate">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: SUBJECT_COLORS[st.subjectId] }}
                          />
                          <span className="truncate">{info.shortName}</span>
                        </span>
                        <span className="tabular-nums">%{st.pct}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            st.pct >= 70
                              ? 'bg-emerald-500'
                              : st.pct >= 45
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${st.pct}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                        {st.correct} / {st.total} doğru
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Weak vs Strong Topics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-2xl liquid-glass-subtle p-4 border border-rose-500/30 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-rose-600 dark:text-rose-400">
                    <TrendingDown className="w-4 h-4" />
                    <span>Eksik / Öncelikli Konular ({analysis.weakTopics.length})</span>
                  </div>
                  {analysis.weakTopics.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                      {analysis.weakTopics.map((wt) => (
                        <span
                          key={wt.topicId}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-rose-500/12 text-rose-800 dark:text-rose-200 border border-rose-500/25"
                        >
                          {getSubjectInfo(wt.subjectId).shortName}: {wt.topicTitle}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--text-secondary)]">
                      Tebrikler! Tüm soruları doğru yanıtladın.
                    </p>
                  )}
                </div>

                <div className="rounded-2xl liquid-glass-subtle p-4 border border-emerald-500/30 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <TrendingUp className="w-4 h-4" />
                    <span>Güçlü Olduğun Konular ({analysis.strongTopics.length})</span>
                  </div>
                  {analysis.strongTopics.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                      {analysis.strongTopics.map((st) => (
                        <span
                          key={st.topicId}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-emerald-500/12 text-emerald-800 dark:text-emerald-200 border border-emerald-500/25"
                        >
                          {getSubjectInfo(st.subjectId).shortName}: {st.topicTitle}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--text-secondary)]">
                      Henüz güçlü konu tespit edilmedi; AI programı seni hızlıca toparlayacak.
                    </p>
                  )}
                </div>
              </div>

              {/* AI Personalized Schedule Generator Section */}
              <div className="rounded-2xl liquid-glass p-4 sm:p-5 border border-[var(--accent)]/40 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 accent-text" />
                      <span>Analize Göre AI Çalışma Programı Oluştur</span>
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Yapay zeka eksik konularına daha uzun süre, güçlü konularına kısa pekiştirme ayırır.
                    </p>
                  </div>
                </div>

                {/* School Timetable Inclusion Toggle */}
                <div className="rounded-xl liquid-glass-subtle p-3 border border-[var(--glass-border-outer)] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex-1 min-w-[220px]">
                      <GlassCheckbox
                        checked={includeSchoolTimetable}
                        onChange={setIncludeSchoolTimetable}
                        label={`Okul ders programımı ve başlangıç saatimi (${schoolTimetable.studyStartTime}) dahil et`}
                      />
                    </div>

                    {includeSchoolTimetable && (
                      <button
                        type="button"
                        onClick={() => setShowSchoolEditor((v) => !v)}
                        className="text-[11px] font-bold accent-text hover:underline inline-flex items-center gap-1"
                      >
                        <span>{showSchoolEditor ? 'Programı Gizle' : 'Okul Programını Düzenle'}</span>
                        {showSchoolEditor ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  {includeSchoolTimetable && showSchoolEditor && (
                    <div className="space-y-3 pt-2 border-t border-[var(--glass-border-outer)]">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                            Günlük Ders:
                          </span>
                          {([6, 7, 8] as const).map((cnt) => (
                            <button
                              key={cnt}
                              type="button"
                              onClick={() =>
                                onSaveSchoolTimetable({ ...schoolTimetable, lessonCount: cnt })
                              }
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                                schoolTimetable.lessonCount === cnt
                                  ? 'accent-bg'
                                  : 'liquid-glass-subtle text-[var(--text-primary)] border-[var(--glass-border-outer)]'
                              }`}
                            >
                              {cnt} Ders
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 accent-text" />
                          <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                            Başlangıç Saati:
                          </span>
                          <input
                            type="time"
                            value={schoolTimetable.studyStartTime}
                            onChange={(e) =>
                              onSaveSchoolTimetable({
                                ...schoolTimetable,
                                studyStartTime: e.target.value || '16:30',
                              })
                            }
                            className="px-2.5 py-1.5 rounded-xl liquid-glass-subtle text-xs font-bold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] [color-scheme:light] dark:[color-scheme:dark] tabular-nums"
                          />
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-[11px] border-collapse">
                          <thead>
                            <tr>
                              <th className="p-1.5 text-left text-[var(--text-secondary)]">Gün</th>
                              {Array.from({ length: schoolTimetable.lessonCount }, (_, idx) => (
                                <th
                                  key={idx}
                                  className="p-1.5 text-center text-[var(--text-secondary)] font-semibold"
                                >
                                  {idx + 1}. Ders
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {WEEKDAY_ROWS.map((row) => (
                              <tr key={row.key} className="border-t border-[var(--glass-border-outer)]">
                                <td className="p-1.5 font-bold text-[var(--text-primary)] whitespace-nowrap">
                                  {row.label}
                                </td>
                                {Array.from({ length: schoolTimetable.lessonCount }, (_, idx) => {
                                  const val = schoolTimetable.days[row.key]?.[idx] ?? '';
                                  return (
                                    <td key={idx} className="p-1 min-w-[92px]">
                                      <GlassSelect
                                        ariaLabel={`${row.label} ${idx + 1}. Ders`}
                                        compact
                                        floating
                                        minMenuWidth={145}
                                        value={val}
                                        options={[
                                          { value: '', label: 'Boş' },
                                          ...SUBJECT_LIST.map((sid) => ({
                                            value: sid,
                                            label: getSubjectInfo(sid).shortName,
                                          })),
                                          { value: 'other', label: 'Diğer' },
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
                  )}
                </div>

                {/* Replace / Append Option */}
                <GlassCheckbox
                  checked={replaceWeek}
                  onChange={setReplaceWeek}
                  label="Bu haftaki mevcut program etkinliklerini yeni planla değiştir"
                />

                {scheduleError && (
                  <div className="rounded-xl bg-rose-500/12 border border-rose-500/30 p-3 flex items-center gap-2 text-xs text-rose-700 dark:text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{scheduleError}</span>
                  </div>
                )}

                <button
                  type="button"
                  disabled={generatingSchedule || anyAiLoading || cooldownSec > 0}
                  onClick={() => void handleGenerateAiDiagnosticSchedule()}
                  className="w-full min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm hover:opacity-95 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {generatingSchedule ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Yapay Zeka Eksik Analizine Göre Program Oluşturuyor...</span>
                    </>
                  ) : cooldownSec > 0 ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Bekleyin ({cooldownSec} sn)...</span>
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="w-4 h-4" />
                      <span>Analize Göre AI ile Program Oluştur</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* 3. "Sorulara Dön" Full Review Mode with Per-Question AI Soru Çözümleme */}
          {finished && reviewMode && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--glass-border-outer)]">
                <button
                  type="button"
                  onClick={() => setReviewMode(false)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)] flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Analiz Özetine Dön</span>
                </button>
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  Çözdüğün {entries.length} Soru İnceleniyor
                </span>
              </div>

              <div className="space-y-4 max-h-[58vh] overflow-y-auto pr-1">
                {entries.map((entry, idx) => {
                  const picked = userAnswers[idx];
                  const isCorrect = picked !== undefined && picked === entry.question.correctIndex;
                  const key = `${entry.id}-${idx}`;
                  const isAiLoading = !!aiLoading[key];
                  const isAiOpen = !!aiOpen[key];
                  const aiText = aiStreaming[key] || aiSolutions[key] || '';
                  const errText = aiError[key];

                  return (
                    <div
                      key={entry.id}
                      className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                          <span className="px-2 py-0.5 rounded-lg bg-black/10 dark:bg-white/10">
                            Soru {idx + 1}
                          </span>
                          <span>{getSubjectInfo(entry.subjectId).shortName}</span>
                          <span className="text-[var(--text-secondary)] font-normal">
                            · {entry.topicTitle}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${
                            picked === undefined
                              ? 'bg-slate-500/15 text-[var(--text-secondary)]'
                              : isCorrect
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          {picked === undefined
                            ? 'Boş Bırakıldı'
                            : isCorrect
                            ? 'Doğru'
                            : 'Yanlış'}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                        {entry.question.question}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {entry.question.options.map((opt, optIdx) => {
                          const isThisCorrect = optIdx === entry.question.correctIndex;
                          const isThisPicked = optIdx === picked;
                          return (
                            <div
                              key={optIdx}
                              className={`px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                                isThisCorrect
                                  ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-900 dark:text-emerald-200 font-semibold'
                                  : isThisPicked
                                  ? 'bg-rose-500/15 border-rose-500/50 text-rose-900 dark:text-rose-200'
                                  : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-secondary)]'
                              }`}
                            >
                              <span>
                                <strong>{LETTERS[optIdx]})</strong> {opt}
                              </span>
                              {isThisCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                              {isThisPicked && !isThisCorrect && (
                                <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <div className="text-xs text-[var(--text-secondary)] bg-black/5 dark:bg-white/5 rounded-xl p-2.5">
                        <strong className="text-[var(--text-primary)]">Kısa Açıklama: </strong>
                        {entry.question.explanation}
                      </div>

                      {/* Unlimited AI Soru Çözümleme Button */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={isAiLoading || (!aiSolutions[key] && (anyAiLoading || cooldownSec > 0))}
                            onClick={() => void handleRequestAiExplain(entry, idx)}
                            className="min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold accent-soft-bg border border-[var(--accent)]/40 hover:border-[var(--accent)] text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-60"
                          >
                            {isAiLoading ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin accent-text" />
                                <span>AI Çözümlüyor...</span>
                              </>
                            ) : isAiOpen && aiSolutions[key] ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5 accent-text" />
                                <span>Çözümlemeyi Gizle</span>
                              </>
                            ) : !aiSolutions[key] && cooldownSec > 0 ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin accent-text" />
                                <span>Bekleyin ({cooldownSec} sn)</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-3.5 h-3.5 accent-text" />
                                <span>AI Soru Çözümleme</span>
                              </>
                            )}
                          </button>

                          {isAiOpen && aiSolutions[key] && !isAiLoading && (
                            <button
                              type="button"
                              disabled={anyAiLoading || cooldownSec > 0}
                              onClick={() => void handleRequestAiExplain(entry, idx, true)}
                              className="text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 px-2 py-1 rounded-lg disabled:opacity-55"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>{cooldownSec > 0 ? `Bekleyin (${cooldownSec}s)` : 'Yeniden Çözümle'}</span>
                            </button>
                          )}

                          {!wrongSavedKeys[key] ? (
                            <div className="flex flex-wrap items-center gap-1">
                              <BookmarkPlus className="w-3.5 h-3.5 accent-text" />
                              {(['Dikkat', 'Bilgi Eksiği', 'Süre', 'Yorum'] as ErrorReason[]).map(
                                (reason) => (
                                  <button
                                    key={reason}
                                    type="button"
                                    onClick={() => {
                                      void saveWrongEntry({
                                        questionId: entry.id,
                                        sourceType: 'diagnostic',
                                        subjectLabel: getSubjectInfo(entry.subjectId).shortName,
                                        topicLabel: entry.topicTitle,
                                        question: entry.question.question,
                                        options: entry.question.options,
                                        correctIndex: entry.question.correctIndex,
                                        userSelectedIndex: picked ?? null,
                                        explanation: entry.question.explanation,
                                        reason,
                                      }).then(() =>
                                        setWrongSavedKeys((prev) => ({ ...prev, [key]: true }))
                                      );
                                    }}
                                    className="px-2 py-1 rounded-lg text-[10px] font-semibold liquid-glass border border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]"
                                  >
                                    + {reason}
                                  </button>
                                )
                              )}
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                              <Check className="w-3.5 h-3.5" />
                              <span>Yanlış Defterinde</span>
                            </span>
                          )}
                        </div>

                        {isAiOpen && (isAiLoading || aiText || errText) && (
                          <div className="rounded-xl liquid-glass p-3.5 border border-[var(--glass-border-outer)] space-y-2">
                            {isAiLoading && !aiText && (
                              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                                <Loader2 className="w-3.5 h-3.5 animate-spin accent-text" />
                                <span>Adım adım çözüm hazırlanıyor...</span>
                              </div>
                            )}
                            {aiText && renderAiText(aiText)}
                            {errText && !isAiLoading && (
                              <div className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{errText}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
    </>
  );

  if (inline) {
    return (
      <section className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5 ambient-accent-glow animate-glass-enter">
        {panelBody}
      </section>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/[0.04] dark:bg-black/20 overflow-y-auto"
      >
        <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl liquid-glass-panel p-5 sm:p-7 space-y-5 shadow-2xl"
        >
          {panelBody}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
