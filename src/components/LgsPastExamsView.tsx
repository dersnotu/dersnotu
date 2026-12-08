import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BookmarkPlus,
  BookOpenCheck,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  EyeOff,
  Loader2,
  PenTool,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { getSubjectInfo } from '../data/curriculum';
import { getLgsQuestionsByYear, LGS_EXAM_YEARS } from '../data/pastExams';
import { SUBJECTS } from '../data/subjects';
import { SubjectId } from '../types/curriculum';
import { LgsExamSection, LgsExamYear, LgsPastQuestion } from '../types/pastExams';
import { ErrorReason } from '../types/paragraph';
import { solveLgsQuestionWithAi, useAiCooldownSeconds } from '../utils/lgsAiSolver';
import { saveWrongEntry } from '../utils/paragraphDb';
import { LgsVisualRenderer } from './LgsVisualRenderer';

interface LgsPastExamsViewProps {
  initialSection?: LgsExamSection | 'all';
  onGoHome: () => void;
  onOpenWhiteboard: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;
const ANSWERS_STORAGE_KEY = 'dersnotu_lgs_past_answers_v1';
const AI_CACHE_STORAGE_KEY = 'dersnotu_lgs_ai_solutions_v1';
const PAGE_SIZE = 10;

const SAYISAL_SUBJECTS: SubjectId[] = ['matematik', 'fen'];
const SOZEL_SUBJECTS: SubjectId[] = ['turkce', 'inkilap', 'din', 'ingilizce'];

function renderFormattedSolutionText(text: string) {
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

export const LgsPastExamsView: React.FC<LgsPastExamsViewProps> = ({
  initialSection = 'all',
  onGoHome,
  onOpenWhiteboard,
}) => {
  const [selectedYear, setSelectedYear] = useState<LgsExamYear>(2026);
  const [sectionFilter, setSectionFilter] = useState<LgsExamSection | 'all'>(initialSection);
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [page, setPage] = useState(1);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(ANSWERS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  const [aiSolutions, setAiSolutions] = useState<Record<string, string>>(() => {
    try {
      const raw = sessionStorage.getItem(AI_CACHE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  const [aiOpenMap, setAiOpenMap] = useState<Record<string, boolean>>({});
  const [aiLoadingMap, setAiLoadingMap] = useState<Record<string, boolean>>({});
  const [aiStreamingMap, setAiStreamingMap] = useState<Record<string, string>>({});
  const [aiErrorMap, setAiErrorMap] = useState<Record<string, string>>({});
  const [wrongSavedMap, setWrongSavedMap] = useState<Record<string, boolean>>({});
  const cooldownSec = useAiCooldownSeconds();
  const anyAiLoading = Object.values(aiLoadingMap).some(Boolean);

  useEffect(() => {
    setSectionFilter(initialSection);
    setSubjectFilter('all');
    setPage(1);
  }, [initialSection]);

  useEffect(() => {
    try {
      localStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(selectedAnswers));
    } catch {
      // ignore storage errors
    }
  }, [selectedAnswers]);

  useEffect(() => {
    try {
      sessionStorage.setItem(AI_CACHE_STORAGE_KEY, JSON.stringify(aiSolutions));
    } catch {
      // ignore session storage errors
    }
  }, [aiSolutions]);

  const activeYearMeta = useMemo(
    () => LGS_EXAM_YEARS.find((y) => y.year === selectedYear) ?? LGS_EXAM_YEARS[0],
    [selectedYear]
  );

  const yearQuestions = useMemo(
    () => getLgsQuestionsByYear(selectedYear),
    [selectedYear]
  );

  const visibleSubjects = useMemo(() => {
    if (sectionFilter === 'sayisal') {
      return SUBJECTS.filter((s) => SAYISAL_SUBJECTS.includes(s.id));
    }
    if (sectionFilter === 'sozel') {
      return SUBJECTS.filter((s) => SOZEL_SUBJECTS.includes(s.id));
    }
    return SUBJECTS;
  }, [sectionFilter]);

  const filteredQuestions = useMemo(() => {
    return yearQuestions.filter((q) => {
      if (sectionFilter !== 'all' && q.section !== sectionFilter) return false;
      if (subjectFilter !== 'all' && q.subjectId !== subjectFilter) return false;
      return true;
    });
  }, [yearQuestions, sectionFilter, subjectFilter]);

  // Show all 10-20 questions at once when a specific subject is picked, otherwise paginate by 10
  const usePagination = subjectFilter === 'all' && filteredQuestions.length > PAGE_SIZE;
  const totalPages = usePagination
    ? Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE))
    : 1;
  const safePage = Math.min(page, totalPages);
  const displayedQuestions = useMemo(() => {
    if (!usePagination) return filteredQuestions;
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, usePagination, safePage]);

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of filteredQuestions) {
      const picked = selectedAnswers[q.id];
      if (typeof picked === 'number') {
        answered += 1;
        if (picked === q.correctIndex) correct += 1;
      }
    }
    const pct = answered > 0 ? Math.round((correct / answered) * 100) : null;
    return { total: filteredQuestions.length, answered, correct, pct };
  }, [filteredQuestions, selectedAnswers]);

  const handleSelectSection = (nextSection: LgsExamSection | 'all') => {
    setSectionFilter(nextSection);
    setPage(1);
    if (
      nextSection === 'sayisal' &&
      subjectFilter !== 'all' &&
      !SAYISAL_SUBJECTS.includes(subjectFilter)
    ) {
      setSubjectFilter('all');
    } else if (
      nextSection === 'sozel' &&
      subjectFilter !== 'all' &&
      !SOZEL_SUBJECTS.includes(subjectFilter)
    ) {
      setSubjectFilter('all');
    }
  };

  const handleSelectSubject = (nextSubj: SubjectId | 'all') => {
    setSubjectFilter(nextSubj);
    setPage(1);
    if (nextSubj !== 'all') {
      setSectionFilter(SAYISAL_SUBJECTS.includes(nextSubj) ? 'sayisal' : 'sozel');
    }
  };

  const handlePickOption = (questionId: string, optionIdx: number) => {
    setSelectedAnswers((prev) => {
      if (typeof prev[questionId] === 'number') return prev;
      return { ...prev, [questionId]: optionIdx };
    });
  };

  const handleResetFilteredAnswers = () => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      for (const q of filteredQuestions) {
        delete next[q.id];
      }
      return next;
    });
  };

  const handleSaveToWrongNotebook = async (
    q: LgsPastQuestion,
    pickedIdx: number | null,
    reason: ErrorReason
  ) => {
    const subj = getSubjectInfo(q.subjectId);
    await saveWrongEntry({
      questionId: q.id,
      sourceType: 'past',
      subjectLabel: `${q.year} LGS · ${subj.shortName}`,
      topicLabel: q.kazanim || `Soru ${q.questionNumber}`,
      passage: q.passage,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      userSelectedIndex: pickedIdx,
      explanation: aiSolutions[q.id] || q.kazanim || 'LGS Çıkmış Soru',
      reason,
    });
    setWrongSavedMap((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleRequestAiSolution = async (q: LgsPastQuestion, forceRefresh = false) => {
    const currentlyOpen = Boolean(aiOpenMap[q.id]);
    const hasCached = Boolean(aiSolutions[q.id]);

    if (!forceRefresh && currentlyOpen && hasCached) {
      setAiOpenMap((prev) => ({ ...prev, [q.id]: false }));
      return;
    }

    setAiOpenMap((prev) => ({ ...prev, [q.id]: true }));
    if (!forceRefresh && hasCached) {
      return;
    }

    if (aiLoadingMap[q.id] || anyAiLoading || cooldownSec > 0) return;

    setAiErrorMap((prev) => {
      const next = { ...prev };
      delete next[q.id];
      return next;
    });
    setAiStreamingMap((prev) => ({ ...prev, [q.id]: '' }));
    setAiLoadingMap((prev) => ({ ...prev, [q.id]: true }));

    try {
      const solution = await solveLgsQuestionWithAi(q, (partial) => {
        setAiStreamingMap((prev) => ({ ...prev, [q.id]: partial }));
      });
      setAiSolutions((prev) => ({ ...prev, [q.id]: solution }));
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Çözüm açıklaması alınırken bir hata oluştu. Lütfen tekrar deneyin.';
      setAiErrorMap((prev) => ({ ...prev, [q.id]: msg }));
    } finally {
      setAiLoadingMap((prev) => ({ ...prev, [q.id]: false }));
      setAiStreamingMap((prev) => {
        const next = { ...prev };
        delete next[q.id];
        return next;
      });
    }
  };

  const scrollToQuestion = (qId: string) => {
    const el = document.getElementById(`lgs-q-${qId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Hero & Filter Control Panel */}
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
              <span>LGS Çıkmış Sorular Merkezi</span>
              <span aria-hidden="true">·</span>
              <span>Yapay Zeka Çözümlü</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {selectedYear} LGS Çıkmış Sorular Çöz
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {activeYearMeta.subtitle}. Her sorunun altındaki{' '}
              <strong className="text-[var(--text-primary)]">Çözüm Açıklamasını Göster</strong>{' '}
              butonuyla site içi yapay zekadan adım adım net çözüm alabilirsin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenWhiteboard}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <PenTool className="w-4 h-4 accent-text" />
              <span>İşlem Tahtası</span>
            </button>
            {stats.answered > 0 && (
              <button
                type="button"
                onClick={handleResetFilteredAnswers}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-rose-500/60 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Yanıtları Sıfırla</span>
              </button>
            )}
          </div>
        </div>

        {/* Year Selection Bar (Extensible for 2024, 2025, 2026+) */}
        <div className="space-y-2 pt-2 border-t border-[var(--glass-border-outer)]">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <Calendar className="w-3.5 h-3.5 accent-text" />
            <span>Sınav Yılı Seçimi</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {LGS_EXAM_YEARS.map((item) => {
              const isSelected = selectedYear === item.year;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => {
                    setSelectedYear(item.year);
                    setPage(1);
                  }}
                  className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'accent-bg border-transparent shadow-sm'
                      : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                  }`}
                >
                  <BookOpenCheck className="w-4 h-4 shrink-0" />
                  <span>{item.year} LGS</span>
                  <span className={`text-[11px] tabular-nums ${isSelected ? 'opacity-90' : 'text-[var(--text-secondary)]'}`}>
                    {item.available ? `(${item.totalQuestions} Soru)` : '(Yakında)'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section & Subject Filters */}
        {activeYearMeta.available && (
          <div className="space-y-3 pt-2 border-t border-[var(--glass-border-outer)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Sayısal / Sözel Section Tabs */}
              <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl liquid-glass-subtle self-start">
                {(
                  [
                    { id: 'all', label: `Tüm Bölümler (${activeYearMeta.totalQuestions})` },
                    { id: 'sayisal', label: `Sayısal (${activeYearMeta.sayisalCount})` },
                    { id: 'sozel', label: `Sözel (${activeYearMeta.sozelCount})` },
                  ] as const
                ).map((tab) => {
                  const active = sectionFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectSection(tab.id)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'glass-active-pill shadow-xs'
                          : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Filtered Progress Summary */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-secondary)] tabular-nums">
                <Award className="w-4 h-4 accent-text shrink-0" />
                <span>
                  Çözülen:{' '}
                  <strong className="text-[var(--text-primary)]">
                    {stats.answered}/{stats.total}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Doğru:{' '}
                  <strong className="text-emerald-600 dark:text-emerald-400">
                    {stats.correct}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Başarı:{' '}
                  <strong className="accent-text">
                    {stats.pct !== null ? `%${stats.pct}` : '—'}
                  </strong>
                </span>
              </div>
            </div>

            {/* Subject Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelectSubject('all')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  subjectFilter === 'all'
                    ? 'accent-bg border-transparent shadow-xs'
                    : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                }`}
              >
                Tüm Dersler
              </button>
              {visibleSubjects.map((subj) => {
                const count = yearQuestions.filter((q) => q.subjectId === subj.id).length;
                const active = subjectFilter === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => handleSelectSubject(subj.id)}
                    className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? 'accent-bg border-transparent shadow-xs'
                        : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    <span>{subj.shortName}</span>
                    <span className={`text-[11px] tabular-nums ${active ? 'opacity-90' : 'text-[var(--text-secondary)]'}`}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Question Jump Strip when viewing a single subject */}
            {subjectFilter !== 'all' && filteredQuestions.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-semibold text-[var(--text-secondary)] mr-1">
                  Hızlı Geçiş:
                </span>
                {filteredQuestions.map((q) => {
                  const picked = selectedAnswers[q.id];
                  const answered = typeof picked === 'number';
                  const isRight = answered && picked === q.correctIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => scrollToQuestion(q.id)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold tabular-nums border transition-colors ${
                        answered
                          ? isRight
                            ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-rose-500/20 border-rose-500/60 text-rose-700 dark:text-rose-300'
                          : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {q.questionNumber}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Unavailable Year Placeholder (Extensible slot for 2024 / 2025) */}
      {!activeYearMeta.available ? (
        <section className="rounded-3xl liquid-glass p-8 sm:p-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl accent-soft-bg mx-auto flex items-center justify-center">
            <Calendar className="w-7 h-7 accent-text" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {selectedYear} LGS Soruları İçin Hazır
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {selectedYear} yılı Sayısal ve Sözel kitapçık PDF dosyalarını yüklediğinde bu
              bölüm otomatik olarak sorularla doldurulacaktır.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedYear(2026)}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold accent-bg shadow-sm whitespace-nowrap"
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>2026 LGS Sorularına Dön</span>
          </button>
        </section>
      ) : (
        <>
          {/* Questions List */}
          <div className="space-y-4">
            {displayedQuestions.map((q) => {
              const subj = getSubjectInfo(q.subjectId);
              const picked = selectedAnswers[q.id];
              const isAnswered = typeof picked === 'number';
              const isCorrect = isAnswered && picked === q.correctIndex;

              const isAiOpen = Boolean(aiOpenMap[q.id]);
              const isAiLoading = Boolean(aiLoadingMap[q.id]);
              const aiPartial = aiStreamingMap[q.id] ?? '';
              const aiSolution = aiSolutions[q.id];
              const aiError = aiErrorMap[q.id];

              return (
                <article
                  key={q.id}
                  id={`lgs-q-${q.id}`}
                  className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-4 scroll-mt-20"
                >
                  {/* Clean Unboxed Metadata Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-[var(--text-primary)] tabular-nums">
                        Soru {q.questionNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold" style={{ color: subj.badgeColor }}>
                        {subj.shortName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.section === 'sayisal' ? 'Sayısal Bölüm' : 'Sözel Bölüm'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.kazanim}</span>
                    </div>

                    {isAnswered && (
                      <span
                        className={`inline-flex items-center gap-1 font-bold ${
                          isCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Doğru</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>Yanlış (Doğru: {LETTERS[q.correctIndex]})</span>
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  {/* Optional Passage */}
                  {q.passage && (
                    <div className="rounded-2xl liquid-glass-subtle p-4 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                      {q.passage}
                    </div>
                  )}

                  {/* Optional Table / Chart / SVG Diagram */}
                  {q.visual && <LgsVisualRenderer visual={q.visual} />}

                  {/* Question Stem */}
                  <h2 className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
                    {q.question}
                  </h2>

                  {/* 4 Choices (A, B, C, D) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {q.options.map((opt, idx) => {
                      const isThisSelected = picked === idx;
                      const isThisCorrect = idx === q.correctIndex;

                      let btnStyle =
                        'liquid-glass-subtle hover:border-[var(--accent)] text-[var(--text-primary)]';
                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle =
                            'border border-emerald-500 bg-emerald-500/15 text-[var(--text-primary)]';
                        } else if (isThisSelected && !isThisCorrect) {
                          btnStyle =
                            'border border-rose-500 bg-rose-500/15 text-[var(--text-primary)]';
                        } else {
                          btnStyle =
                            'border border-[var(--glass-border-outer)] opacity-65 text-[var(--text-secondary)]';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handlePickOption(q.id, idx)}
                          className={`w-full min-h-[50px] text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-center justify-between gap-3 ${btnStyle}`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 tabular-nums ${
                                isAnswered && isThisCorrect
                                  ? 'bg-emerald-500 text-white'
                                  : isAnswered && isThisSelected && !isThisCorrect
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-black/10 dark:bg-white/15 text-[var(--text-primary)]'
                              }`}
                            >
                              {LETTERS[idx]}
                            </span>
                            <span className="text-xs sm:text-sm leading-snug pt-0.5 break-words">
                              {opt}
                            </span>
                          </div>

                          {isAnswered && isThisCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                          {isAnswered && isThisSelected && !isThisCorrect && (
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* AI Solution Trigger & Output */}
                  <div className="pt-2 border-t border-[var(--glass-border-outer)] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => void handleRequestAiSolution(q)}
                        disabled={
                          isAiLoading ||
                          (!aiSolution && (anyAiLoading || cooldownSec > 0))
                        }
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold accent-soft-bg border border-[var(--accent)]/35 hover:border-[var(--accent)] text-[var(--text-primary)] transition-colors whitespace-nowrap disabled:opacity-65"
                      >
                        {isAiLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin accent-text shrink-0" />
                            <span>AI Çözümlüyor...</span>
                          </>
                        ) : isAiOpen && aiSolution ? (
                          <>
                            <EyeOff className="w-4 h-4 accent-text shrink-0" />
                            <span>AI Soru Çözümlemeyi Gizle</span>
                            <ChevronUp className="w-3.5 h-3.5 opacity-75" />
                          </>
                        ) : !aiSolution && cooldownSec > 0 ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin accent-text shrink-0" />
                            <span>Bekleyin ({cooldownSec} sn)</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 accent-text shrink-0" />
                            <span>AI Soru Çözümleme</span>
                            <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                          </>
                        )}
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        {isAiOpen && aiSolution && !isAiLoading && (
                          <button
                            type="button"
                            disabled={anyAiLoading || cooldownSec > 0}
                            onClick={() => void handleRequestAiSolution(q, true)}
                            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap disabled:opacity-55"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>{cooldownSec > 0 ? `Bekleyin (${cooldownSec} sn)` : 'Yeniden Çöz'}</span>
                          </button>
                        )}

                        {!wrongSavedMap[q.id] ? (
                          <div className="flex flex-wrap items-center gap-1">
                            <BookmarkPlus className="w-3.5 h-3.5 accent-text" />
                            <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                              Yanlış Defterine Ekle:
                            </span>
                            {(['Dikkat', 'Bilgi Eksiği', 'Süre', 'Yorum'] as ErrorReason[]).map(
                              (reason) => (
                                <button
                                  key={reason}
                                  type="button"
                                  onClick={() =>
                                    void handleSaveToWrongNotebook(
                                      q,
                                      typeof picked === 'number' ? picked : null,
                                      reason
                                    )
                                  }
                                  className="px-2 py-1 rounded-lg text-[10px] font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]"
                                >
                                  {reason}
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
                    </div>

                    {isAiOpen && (isAiLoading || aiPartial || aiSolution || aiError) && (
                      <div className="rounded-2xl liquid-glass-subtle p-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                          <Sparkles className="w-3.5 h-3.5 accent-text shrink-0" />
                          <span>Yapay Zeka Çözüm Açıklaması</span>
                        </div>

                        {isAiLoading && !aiPartial && (
                          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] py-1">
                            <Loader2 className="w-4 h-4 animate-spin accent-text shrink-0" />
                            <span>Çözümleniyor...</span>
                          </div>
                        )}

                        {(aiPartial || aiSolution) &&
                          renderFormattedSolutionText(aiPartial || aiSolution || '')}

                        {aiError && !isAiLoading && (
                          <div className="rounded-xl bg-rose-500/12 border border-rose-500/30 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-rose-700 dark:text-rose-300">
                            <div className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{aiError}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => void handleRequestAiSolution(q, true)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-[11px] font-semibold hover:bg-rose-700 transition-colors self-start sm:self-auto shrink-0"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Tekrar Dene</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination Footer when viewing multiple subjects */}
          {usePagination && (
            <div className="rounded-2xl liquid-glass p-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[var(--text-secondary)] tabular-nums">
                Sayfa <strong className="text-[var(--text-primary)]">{safePage}</strong> / {totalPages}{' '}
                ({filteredQuestions.length} soru)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] disabled:opacity-40 whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Önceki</span>
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold accent-bg disabled:opacity-40 whitespace-nowrap"
                >
                  <span>Sonraki</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
