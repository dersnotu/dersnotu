import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookmarkPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  EyeOff,
  FileDown,
  ListChecks,
  Loader2,
  PenTool,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { getSubjectInfo } from '../data/curriculum';
import { QuizQuestion, SubjectId, TopicUnit } from '../types/curriculum';
import { ErrorReason } from '../types/paragraph';
import { explainQuizQuestionWithAi, useAiCooldownSeconds } from '../utils/lgsAiSolver';
import { exportQuizToPdf } from '../utils/pdfExport';
import { saveWrongEntry } from '../utils/paragraphDb';
import { GlassCheckbox } from './GlassCheckbox';

export interface ActiveQuizSession {
  title: string;
  subtitle: string;
  topicId?: string;
  subjectId?: SubjectId;
  isMixed?: boolean;
  isVocabQuiz?: boolean;
  questions: QuizQuestion[];
}

export interface QuizCompletionMeta {
  topicId?: string;
  subjectId?: SubjectId;
  isMixed?: boolean;
  isVocabQuiz?: boolean;
}

interface QuizModalProps {
  session: ActiveQuizSession | null;
  nextTopic: TopicUnit | null;
  accentHex?: string;
  studentName?: string;
  onClose: () => void;
  onOpenWhiteboard?: () => void;
  onCompleteQuiz: (meta: QuizCompletionMeta, score: number, total: number) => void;
  onSelectTopic: (topic: TopicUnit) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function renderAiSolutionText(text: string) {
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

export const QuizModal: React.FC<QuizModalProps> = ({
  session,
  nextTopic,
  accentHex,
  studentName,
  onClose,
  onOpenWhiteboard,
  onCompleteQuiz,
  onSelectTopic,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);

  // Per-question AI explanation state in review mode (or instant explanation)
  const [aiSolutions, setAiSolutions] = useState<Record<string, string>>({});
  const [aiStreaming, setAiStreaming] = useState<Record<string, string>>({});
  const [aiLoading, setAiLoading] = useState<Record<string, boolean>>({});
  const [aiOpen, setAiOpen] = useState<Record<string, boolean>>({});
  const [aiError, setAiError] = useState<Record<string, string>>({});
  const [wrongSavedKeys, setWrongSavedKeys] = useState<Record<string, boolean>>({});
  const cooldownSec = useAiCooldownSeconds();
  const anyAiLoading = Object.values(aiLoading).some(Boolean);

  const [eliminatedOptions, setEliminatedOptions] = useState<Record<string, boolean>>({});
  const [blankQuestions, setBlankQuestions] = useState<Record<number, boolean>>({});
  const [unsureMarks, setUnsureMarks] = useState<Record<number, boolean>>({});
  const [showOpticalSheet, setShowOpticalSheet] = useState(false);
  const [questionSeconds, setQuestionSeconds] = useState(0);

  const hasQuiz = Boolean(session && session.questions.length > 0);
  const currentQuestion = session?.questions[currentIndex];
  const isAnswered = selectedIndex !== null;
  const isCorrect = currentQuestion ? selectedIndex === currentQuestion.correctIndex : false;
  const total = session?.questions.length ?? 1;

  const handleSelectOption = (idx: number) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedIndex(idx);
    setUserAnswers((prev) => ({ ...prev, [currentIndex]: idx }));
    if (idx === currentQuestion.correctIndex) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!session) return;
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
    } else {
      setFinished(true);
      setReviewMode(false);
      onCompleteQuiz(
        {
          topicId: session.topicId,
          subjectId: session.subjectId,
          isMixed: session.isMixed,
          isVocabQuiz: session.isVocabQuiz,
        },
        correctCount,
        total
      );
    }
  };

  useEffect(() => {
    setQuestionSeconds(0);
    const timer = window.setInterval(() => setQuestionSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [currentIndex]);

  useEffect(() => {
    if (!session) return;
    setCurrentIndex(0);
    setSelectedIndex(null);
    setUserAnswers({});
    setCorrectCount(0);
    setFinished(false);
    setReviewMode(false);
    setAiSolutions({});
    setAiStreaming({});
    setAiLoading({});
    setAiOpen({});
    setAiError({});
    setWrongSavedKeys({});
    setEliminatedOptions({});
    setBlankQuestions({});
    setUnsureMarks({});
    setShowOpticalSheet(false);
  }, [session]);

  useEffect(() => {
    if (!session || finished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'Escape') onClose();
      if (!isAnswered) {
        if (['1', 'a', 'A'].includes(e.key)) handleSelectOption(0);
        if (['2', 'b', 'B'].includes(e.key) && e.key.toUpperCase() !== 'B') handleSelectOption(1);
        if (['3', 'c', 'C'].includes(e.key)) handleSelectOption(2);
        if (['4', 'd', 'D'].includes(e.key)) handleSelectOption(3);
        if (e.key === 'b' || e.key === 'B') {
          setBlankQuestions((prev) => ({ ...prev, [currentIndex]: true }));
          setUserAnswers((prev) => {
            const next = { ...prev };
            delete next[currentIndex];
            return next;
          });
          handleNext();
        }
        if (e.key === 'u' || e.key === 'U' || e.key === 'e' || e.key === 'E') {
          setUnsureMarks((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
        }
      }
      if (e.key === 'Enter' || e.key === 'ArrowRight') {
        handleNext();
      }
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
        const prevAns = userAnswers[currentIndex - 1];
        setSelectedIndex(typeof prevAns === 'number' ? prevAns : null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [session, finished, isAnswered, currentIndex, userAnswers, onClose]);

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setUserAnswers({});
    setCorrectCount(0);
    setFinished(false);
    setReviewMode(false);
    setAiOpen({});
    setAiError({});
  };

  const handleDownloadPdf = async () => {
    if (!session || pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await exportQuizToPdf({
        title: session.title,
        subtitle: session.subtitle,
        questions: session.questions,
        accentHex,
        studentName,
      });
    } finally {
      setPdfDownloading(false);
    }
  };

  const handleSaveToWrongNotebook = async (
    q: QuizQuestion,
    qIdx: number,
    pickedIdx: number | null,
    reason: ErrorReason
  ) => {
    if (!session) return;
    const key = `${q.id}-${qIdx}`;
    const subjectLabel = session.subjectId
      ? getSubjectInfo(session.subjectId).shortName
      : 'LGS Karma';
    await saveWrongEntry({
      questionId: q.id,
      sourceType: session.isVocabQuiz ? 'vocab' : session.isMixed ? 'mixed' : 'topic',
      subjectLabel,
      topicLabel: session.title,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      userSelectedIndex: pickedIdx,
      explanation: q.explanation,
      reason,
    });
    setWrongSavedKeys((prev) => ({ ...prev, [key]: true }));
  };

  const handleRequestAiExplain = async (
    q: QuizQuestion,
    qIdx: number,
    forceRefresh = false
  ) => {
    if (!session) return;
    const key = `${q.id}-${qIdx}`;
    const currentlyOpen = Boolean(aiOpen[key]);
    const hasCached = Boolean(aiSolutions[key]);

    if (!forceRefresh && currentlyOpen && hasCached) {
      setAiOpen((prev) => ({ ...prev, [key]: false }));
      return;
    }

    setAiOpen((prev) => ({ ...prev, [key]: true }));
    if (!forceRefresh && hasCached) return;
    if (aiLoading[key] || anyAiLoading || cooldownSec > 0) return;

    setAiError((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setAiStreaming((prev) => ({ ...prev, [key]: '' }));
    setAiLoading((prev) => ({ ...prev, [key]: true }));

    try {
      const subjectName = session.subjectId ? getSubjectInfo(session.subjectId).name : 'LGS Karma';
      const picked = typeof userAnswers[qIdx] === 'number' ? userAnswers[qIdx] : null;
      const result = await explainQuizQuestionWithAi(
        {
          title: session.title,
          subjectName,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          userSelectedIndex: picked,
          isVocabQuiz: session.isVocabQuiz,
          builtinExplanation: q.explanation,
        },
        (partial) => {
          setAiStreaming((prev) => ({ ...prev, [key]: partial }));
        }
      );
      setAiSolutions((prev) => ({ ...prev, [key]: result }));
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'AI soru çözümlemesi alınırken bir hata oluştu. Lütfen tekrar deneyin.';
      setAiError((prev) => ({ ...prev, [key]: msg }));
    } finally {
      setAiLoading((prev) => ({ ...prev, [key]: false }));
      setAiStreaming((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const pct = Math.round((correctCount / total) * 100);

  return (
    <AnimatePresence>
      {hasQuiz && session && currentQuestion && (
        <motion.div
          key="quiz-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 lg:p-6 bg-slate-900/[0.04] dark:bg-black/20 overflow-y-auto overflow-x-hidden"
        >
          <div className="w-full max-w-7xl flex flex-col lg:flex-row items-stretch lg:items-center justify-center gap-4 sm:gap-6 my-auto">
            <motion.div
              layout
              role="dialog"
              aria-modal="true"
              aria-labelledby="quiz-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 30,
                mass: 0.85,
                layout: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
              }}
              className="w-full sm:max-w-2xl rounded-2xl liquid-glass-panel shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] shrink-0"
            >
              {/* Modal Header */}
              <div className="px-5 sm:px-6 py-4 border-b border-[var(--glass-border-outer)] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--text-secondary)] truncate">
                    {reviewMode ? 'Sorulara Dön · Detaylı İnceleme & AI Çözümleme' : session.subtitle}
                  </div>
                  <h2 id="quiz-modal-title" className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] truncate">
                    {session.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowOpticalSheet((v) => !v)}
                    title="Optik kağıt panelini aç/kapat"
                    className={`min-h-[38px] inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${
                      showOpticalSheet
                        ? 'accent-bg border-[var(--accent)] shadow-sm text-white'
                        : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    <ListChecks className="w-4 h-4" />
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                        showOpticalSheet ? 'bg-white/25 text-white' : 'accent-soft-bg accent-text'
                      }`}
                    >
                      {Object.keys(userAnswers).length}/{total}
                    </span>
                  </button>

                  {onOpenWhiteboard && (
                    <button
                      type="button"
                      onClick={onOpenWhiteboard}
                      title="Test üzerinde çizim ve işlem yapmak için Tahta Modunu aç"
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                    >
                      <PenTool className="w-3.5 h-3.5 accent-text" />
                      <span className="hidden xs:inline">Tahta</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleDownloadPdf()}
                    disabled={pdfDownloading}
                    aria-busy={pdfDownloading}
                    title="Testi cevap anahtarıyla birlikte beyaz kağıt PDF olarak indir"
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold accent-soft-bg border border-[var(--accent)]/35 hover:opacity-95 transition-opacity whitespace-nowrap disabled:opacity-75"
                  >
                    {pdfDownloading ? (
                      <>
                        <span>PDF Hazırlanıyor...</span>
                        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                      </>
                    ) : (
                      <>
                        <FileDown className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden xs:inline">PDF İndir</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Testi kapat"
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
                {!finished ? (
                <>
                  {/* Timer Heatmap Line */}
                  <div className="space-y-1.5">
                    <div className="w-full h-1 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-1000 ${
                          questionSeconds < 20
                            ? 'bg-emerald-500'
                            : questionSeconds < 40
                            ? 'bg-amber-500'
                            : questionSeconds < 60
                            ? 'bg-orange-500'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${Math.min(100, (questionSeconds / 90) * 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                      <span>Soru {currentIndex + 1} / {total}</span>
                      <span className="flex items-center gap-2">
                        {unsureMarks[currentIndex] && (
                          <span className="text-purple-600 dark:text-purple-400 font-bold">Emin Değilsin (?)</span>
                        )}
                        <span>Doğru Sayısı: {correctCount}</span>
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full accent-bg transition-all duration-300"
                        style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Question Text */}
                  <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
                    {currentQuestion.question}
                  </p>

                  {/* 4 Choices with Elimination Buttons */}
                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const isThisSelected = selectedIndex === idx;
                      const isThisCorrect = idx === currentQuestion.correctIndex;
                      const elKey = `${currentIndex}-${idx}`;
                      const isEliminated = Boolean(eliminatedOptions[elKey]);

                      let btnClasses =
                        'liquid-glass-subtle hover:border-[var(--accent)] text-[var(--text-primary)]';
                      if (isEliminated) {
                        btnClasses = 'opacity-40 line-through pointer-events-none bg-black/[0.03] dark:bg-white/[0.03] border-[var(--glass-border-outer)] text-[var(--text-secondary)]';
                      } else if (isAnswered) {
                        if (isThisCorrect) {
                          btnClasses =
                            'border border-emerald-500 bg-emerald-500/15 text-[var(--text-primary)]';
                        } else if (isThisSelected && !isThisCorrect) {
                          btnClasses =
                            'border border-rose-500 bg-rose-500/15 text-[var(--text-primary)]';
                        } else {
                          btnClasses =
                            'border border-[var(--glass-border-outer)] bg-black/[0.02] dark:bg-white/[0.02] text-[var(--text-secondary)] opacity-65';
                        }
                      }

                      return (
                        <div key={idx} className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isAnswered || isEliminated}
                            onClick={() => handleSelectOption(idx)}
                            className={`flex-1 min-h-[52px] text-left px-3.5 sm:px-4 py-3 rounded-xl transition-all flex items-center justify-between gap-3 ${btnClasses}`}
                          >
                            <div className="flex items-start gap-3">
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
                              <span className="text-sm leading-snug pt-0.5">{opt}</span>
                            </div>

                            {isAnswered && isThisCorrect && (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                                <CheckCircle2 className="w-4 h-4" />
                                <span className="hidden xs:inline">Doğru</span>
                              </span>
                            )}
                            {isAnswered && isThisSelected && !isThisCorrect && (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 shrink-0">
                                <XCircle className="w-4 h-4" />
                                <span className="hidden xs:inline">Yanlış</span>
                              </span>
                            )}
                          </button>

                          {/* Elimination Button (Ø) */}
                          <button
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              setEliminatedOptions((prev) => ({
                                ...prev,
                                [elKey]: !prev[elKey],
                              }))
                            }
                            title={isEliminated ? 'Elemeyi Kaldır' : 'Şıkkı Ele'}
                            className={`w-9 h-11 rounded-xl border text-xs font-bold flex items-center justify-center transition-all shrink-0 ${
                              isEliminated
                                ? 'bg-rose-500/20 border-rose-500 text-rose-500 line-through'
                                : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:border-rose-500 hover:text-rose-500'
                            }`}
                          >
                            Ø
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Blank & Unsure Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      disabled={isAnswered}
                      onClick={() => {
                        setBlankQuestions((prev) => ({ ...prev, [currentIndex]: true }));
                        setUserAnswers((prev) => {
                          const next = { ...prev };
                          delete next[currentIndex];
                          return next;
                        });
                        handleNext();
                      }}
                      className="min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]"
                    >
                      <span>Boş Bırak &amp; Geç (B)</span>
                    </button>

                    <GlassCheckbox
                      checked={Boolean(unsureMarks[currentIndex])}
                      onChange={(checked) =>
                        setUnsureMarks((prev) => ({
                          ...prev,
                          [currentIndex]: checked,
                        }))
                      }
                      label="Emin Değilim (?)"
                      className={`inline-flex items-center gap-2.5 px-3 py-1.5 min-h-[38px] rounded-xl text-xs font-semibold transition-colors border cursor-pointer ${
                        unsureMarks[currentIndex]
                          ? 'liquid-glass-subtle border-[var(--accent)]/50 text-[var(--text-primary)]'
                          : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]/40'
                      }`}
                    />
                  </div>

                  {/* Instant Explanation */}
                  {isAnswered && (
                    <div className="rounded-xl liquid-glass-subtle p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        {isCorrect ? (
                          <span className="text-emerald-600 dark:text-emerald-400">
                            Tebrikler! Doğru yanıt verdin.
                          </span>
                        ) : (
                          <span className="text-rose-600 dark:text-rose-400">
                            Doğru cevap: {LETTERS[currentQuestion.correctIndex]} seçeneği
                          </span>
                        )}

                        {!wrongSavedKeys[`${currentQuestion.id}-${currentIndex}`] ? (
                          <div className="flex flex-wrap items-center gap-1">
                            <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                              Yanlış Defterine Ekle:
                            </span>
                            {(['Dikkat', 'Bilgi Eksiği', 'Süre', 'Yorum'] as ErrorReason[]).map(
                              (reason) => (
                                <button
                                  key={reason}
                                  type="button"
                                  onClick={() =>
                                    void handleSaveToWrongNotebook(
                                      currentQuestion,
                                      currentIndex,
                                      selectedIndex,
                                      reason
                                    )
                                  }
                                  className="px-2 py-0.5 rounded-md text-[10px] font-semibold accent-soft-bg text-[var(--text-primary)] hover:opacity-90"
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
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  )}
                </>
              ) : reviewMode ? (
                /* Question-by-Question Review & AI Explanation Mode */
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-2 border-b border-[var(--glass-border-outer)]">
                    <div className="text-xs text-[var(--text-secondary)] font-medium">
                      Toplam <strong className="text-[var(--text-primary)]">{total}</strong> sorudan{' '}
                      <strong className="text-emerald-600 dark:text-emerald-400">{correctCount}</strong> doğru
                    </div>
                    <button
                      type="button"
                      onClick={() => setReviewMode(false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Sonuç Özetine Dön</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {session.questions.map((q, qIdx) => {
                      const picked = userAnswers[qIdx];
                      const answered = typeof picked === 'number';
                      const qCorrect = answered && picked === q.correctIndex;
                      const key = `${q.id}-${qIdx}`;
                      const isAiOpen = Boolean(aiOpen[key]);
                      const isAiLoading = Boolean(aiLoading[key]);
                      const partial = aiStreaming[key] ?? '';
                      const solution = aiSolutions[key];
                      const err = aiError[key];

                      return (
                        <article
                          key={key}
                          className="rounded-2xl liquid-glass-subtle p-4 space-y-3 border border-[var(--glass-border-outer)]"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-[var(--text-primary)] tabular-nums">
                              Soru {qIdx + 1}
                            </span>
                            {answered ? (
                              qCorrect ? (
                                <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Doğru İşaretledin ({LETTERS[picked]})</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400">
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>Senin: {LETTERS[picked]} · Doğru: {LETTERS[q.correctIndex]}</span>
                                </span>
                              )
                            ) : (
                              <span className="text-[var(--text-secondary)]">
                                Boş · Doğru: {LETTERS[q.correctIndex]}
                              </span>
                            )}
                          </div>

                          <p className="text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                            {q.question}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const isPicked = picked === optIdx;
                              const isRight = q.correctIndex === optIdx;
                              let cls =
                                'border border-[var(--glass-border-outer)] text-[var(--text-secondary)] opacity-75';
                              if (isRight) {
                                cls =
                                  'border border-emerald-500 bg-emerald-500/15 text-[var(--text-primary)] font-semibold';
                              } else if (isPicked && !isRight) {
                                cls =
                                  'border border-rose-500 bg-rose-500/15 text-[var(--text-primary)]';
                              }
                              return (
                                <div
                                  key={optIdx}
                                  className={`px-3 py-2 rounded-xl text-xs flex items-start gap-2 ${cls}`}
                                >
                                  <span
                                    className={`w-5 h-5 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 ${
                                      isRight
                                        ? 'bg-emerald-500 text-white'
                                        : isPicked
                                        ? 'bg-rose-500 text-white'
                                        : 'bg-black/10 dark:bg-white/15 text-[var(--text-primary)]'
                                    }`}
                                  >
                                    {LETTERS[optIdx]}
                                  </span>
                                  <span className="leading-snug pt-0.5">{opt}</span>
                                </div>
                              );
                            })}
                          </div>

                          <div className="text-xs text-[var(--text-secondary)] bg-black/[0.03] dark:bg-white/[0.04] rounded-xl p-2.5">
                            <strong className="text-[var(--text-primary)]">Kısa Açıklama:</strong>{' '}
                            {q.explanation}
                          </div>

                          {/* AI Soru Çözümleme Button & Output */}
                          <div className="pt-2 border-t border-[var(--glass-border-outer)] space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => void handleRequestAiExplain(q, qIdx)}
                                disabled={
                                  isAiLoading ||
                                  (!solution && (anyAiLoading || cooldownSec > 0))
                                }
                                className="min-h-[38px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold accent-soft-bg border border-[var(--accent)]/40 hover:border-[var(--accent)] text-[var(--text-primary)] transition-colors disabled:opacity-65"
                              >
                                {isAiLoading ? (
                                  <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin accent-text shrink-0" />
                                    <span>AI Çözümlüyor...</span>
                                  </>
                                ) : isAiOpen && solution ? (
                                  <>
                                    <EyeOff className="w-3.5 h-3.5 accent-text shrink-0" />
                                    <span>AI Çözümlemeyi Gizle</span>
                                    <ChevronUp className="w-3.5 h-3.5 opacity-75" />
                                  </>
                                ) : !solution && cooldownSec > 0 ? (
                                  <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin accent-text shrink-0" />
                                    <span>Bekleyin ({cooldownSec} sn)</span>
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="w-3.5 h-3.5 accent-text shrink-0" />
                                    <span>AI Soru Çözümleme</span>
                                    <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                                  </>
                                )}
                              </button>

                              {isAiOpen && solution && !isAiLoading && (
                                <button
                                  type="button"
                                  disabled={anyAiLoading || cooldownSec > 0}
                                  onClick={() => void handleRequestAiExplain(q, qIdx, true)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors disabled:opacity-55"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  <span>{cooldownSec > 0 ? `Bekleyin (${cooldownSec} sn)` : 'Yeniden Çöz'}</span>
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
                                        onClick={() =>
                                          void handleSaveToWrongNotebook(
                                            q,
                                            qIdx,
                                            typeof picked === 'number' ? picked : null,
                                            reason
                                          )
                                        }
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
                                  <span>Yanlış Defterine Eklendi</span>
                                </span>
                              )}
                            </div>

                            {isAiOpen && (isAiLoading || partial || solution || err) && (
                              <div className="rounded-xl liquid-glass p-3.5 space-y-2 border border-[var(--accent)]/30">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                                  <Sparkles className="w-3.5 h-3.5 accent-text shrink-0" />
                                  <span>Yapay Zeka Adım Adım Çözüm</span>
                                </div>

                                {isAiLoading && !partial && (
                                  <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] py-1">
                                    <Loader2 className="w-3.5 h-3.5 animate-spin accent-text shrink-0" />
                                    <span>Soru inceleniyor...</span>
                                  </div>
                                )}

                                {(partial || solution) && renderAiSolutionText(partial || solution || '')}

                                {err && !isAiLoading && (
                                  <div className="rounded-lg bg-rose-500/12 border border-rose-500/30 p-2.5 flex items-center justify-between gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <span className="flex items-center gap-1.5">
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                      <span>{err}</span>
                                    </span>
                                    <button
                                      type="button"
                                      disabled={anyAiLoading || cooldownSec > 0}
                                      onClick={() => void handleRequestAiExplain(q, qIdx, true)}
                                      className="px-2.5 py-1 rounded-md bg-rose-600 text-white text-[11px] font-semibold shrink-0 disabled:opacity-55"
                                    >
                                      {cooldownSec > 0 ? `Bekleyin (${cooldownSec}s)` : 'Tekrar Dene'}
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
                </div>
              ) : (
                /* Quiz Finished Summary */
                <div className="py-4 text-center space-y-5">
                  <div className="w-16 h-16 rounded-2xl accent-soft-bg mx-auto flex items-center justify-center">
                    <Award className="w-8 h-8" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      Test Tamamlandı!
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {pct >= 75
                        ? 'Harika bir performans! Konuyu çok iyi kavramışsın.'
                        : pct >= 50
                        ? 'Güzel başlangıç! Altın anahtar ve kuralları tekrar edip tekrar deneyebilirsin.'
                        : 'Konu özetini ve çözümlü örneği yeniden inceleyip testi tekrar çözmeni öneririz.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-md mx-auto">
                    <div className="rounded-xl liquid-glass-subtle p-3">
                      <div className="text-xs text-[var(--text-secondary)]">Doğru</div>
                      <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {correctCount}
                      </div>
                    </div>
                    <div className="rounded-xl liquid-glass-subtle p-3">
                      <div className="text-xs text-[var(--text-secondary)]">Yanlış</div>
                      <div className="text-xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                        {total - correctCount}
                      </div>
                    </div>
                    <div className="rounded-xl liquid-glass-subtle p-3">
                      <div className="text-xs text-[var(--text-secondary)]">Başarı</div>
                      <div className="text-xl font-bold accent-text tabular-nums">%{pct}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-6 py-4 border-t border-[var(--glass-border-outer)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {!finished ? (
                <>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAnswered ? 'Devam etmek için sonraki soruya geç.' : 'Bir seçenek işaretle.'}
                  </span>
                  <button
                    type="button"
                    disabled={!isAnswered}
                    onClick={handleNext}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold accent-bg disabled:opacity-40 disabled:cursor-not-allowed transition-opacity whitespace-nowrap"
                  >
                    <span>{currentIndex + 1 < total ? 'Sonraki Soru' : 'Sonucu Gör'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="flex-1 sm:flex-initial min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Tekrar Çöz</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setReviewMode((prev) => !prev)}
                      className="flex-1 sm:flex-initial min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold accent-soft-bg border border-[var(--accent)]/45 text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                    >
                      <ListChecks className="w-4 h-4 accent-text" />
                      <span>{reviewMode ? 'Sonuç Özetine Dön' : 'Sorulara Dön'}</span>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      Nota Dön
                    </button>
                    {nextTopic && (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectTopic(nextTopic);
                          onClose();
                        }}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold accent-bg whitespace-nowrap"
                      >
                        <span>Sonraki Ünite: {nextTopic.unitNumber}. Ünite</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Card 2: Independent Floating Optical Sheet Card (Never attached to Card 1) */}
          <AnimatePresence>
            {showOpticalSheet && (
              <motion.div
                key="independent-optical-card"
                layout
                role="region"
                aria-label="LGS Optik Cevap Kağıdı"
                initial={{ opacity: 0, x: 80, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 80, scale: 0.95 }}
                transition={{
                  type: 'spring',
                  stiffness: 350,
                  damping: 30,
                  mass: 0.85,
                  layout: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                }}
                className="w-full sm:max-w-md lg:w-96 rounded-2xl liquid-glass-panel shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] shrink-0 border border-[var(--glass-border-outer)]"
              >
                {/* Header of Optical Sheet */}
                <div className="px-5 py-4 border-b border-[var(--glass-border-outer)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl accent-soft-bg flex items-center justify-center shrink-0">
                      <ListChecks className="w-4 h-4 accent-text" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[var(--text-primary)] truncate">
                        Optik Cevap Kağıdı
                      </h3>
                      <p className="text-[11px] text-[var(--text-secondary)] truncate">
                        Bağımsız LGS Cevap Formu
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOpticalSheet(false)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0"
                    title="Optik Paneli Kapat"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Optical Stats Summary */}
                <div className="px-4 py-2.5 bg-black/[0.02] dark:bg-white/[0.02] border-b border-[var(--glass-border-outer)] grid grid-cols-4 gap-2 text-center shrink-0">
                  <div className="p-1.5 rounded-lg liquid-glass-subtle">
                    <div className="text-[10px] text-[var(--text-secondary)]">Toplam</div>
                    <div className="text-xs font-bold text-[var(--text-primary)] tabular-nums">{total}</div>
                  </div>
                  <div className="p-1.5 rounded-lg liquid-glass-subtle">
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400">Dolu</div>
                    <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {Object.keys(userAnswers).length}
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg liquid-glass-subtle">
                    <div className="text-[10px] text-amber-500">Boş</div>
                    <div className="text-xs font-bold text-amber-500 tabular-nums">
                      {Object.keys(blankQuestions).length}
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg liquid-glass-subtle">
                    <div className="text-[10px] text-purple-500">?</div>
                    <div className="text-xs font-bold text-purple-500 tabular-nums">
                      {Object.values(unsureMarks).filter(Boolean).length}
                    </div>
                  </div>
                </div>

                {/* Optical Bubbles Table */}
                <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-2 divide-y divide-[var(--glass-border-outer)]/30">
                  {session.questions.map((_, qIdx) => {
                    const picked = userAnswers[qIdx];
                    const isBlank = blankQuestions[qIdx];
                    const isUnsure = unsureMarks[qIdx];
                    const isCurrent = currentIndex === qIdx;
                    const isAnsweredRow = typeof picked === 'number';

                    return (
                      <div
                        key={qIdx}
                        className={`pt-2 first:pt-0 flex items-center justify-between gap-2 p-2 rounded-xl transition-all ${
                          isCurrent
                            ? 'accent-soft-bg border border-[var(--accent)]/50 shadow-xs'
                            : 'hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                        }`}
                      >
                        {/* Question Number Button (Clicking jumps safely to that question without marking) */}
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentIndex(qIdx);
                            const p = userAnswers[qIdx];
                            setSelectedIndex(typeof p === 'number' ? p : null);
                          }}
                          className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 tabular-nums transition-colors ${
                            isCurrent
                              ? 'accent-bg text-white shadow-xs'
                              : isAnsweredRow
                              ? 'bg-black/10 dark:bg-white/15 text-[var(--text-primary)]'
                              : 'liquid-glass-subtle text-[var(--text-secondary)]'
                          }`}
                          title={`Soru ${qIdx + 1}'e git`}
                        >
                          {qIdx + 1}
                        </button>

                        {/* Optical Bubbles (A, B, C, D) - Interactive & Clickable */}
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          {LETTERS.map((letChar, lIdx) => {
                            const isFilled = picked === lIdx;
                            return (
                              <button
                                key={lIdx}
                                type="button"
                                onClick={() => {
                                  // Mark answer for this question
                                  setUserAnswers((prev) => ({ ...prev, [qIdx]: lIdx }));
                                  setBlankQuestions((prev) => {
                                    const next = { ...prev };
                                    delete next[qIdx];
                                    return next;
                                  });
                                  if (qIdx === currentIndex) {
                                    setSelectedIndex(lIdx);
                                    if (lIdx === session.questions[qIdx].correctIndex) {
                                      setCorrectCount((prev) => prev + 1);
                                    }
                                  } else {
                                    setCurrentIndex(qIdx);
                                    setSelectedIndex(lIdx);
                                  }
                                }}
                                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border text-xs font-bold flex items-center justify-center transition-all ${
                                  isFilled
                                    ? 'accent-bg border-[var(--accent)] text-white shadow-xs scale-105 ring-2 ring-[var(--accent)]/40 font-black'
                                    : 'border-slate-400/40 dark:border-white/25 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                                }`}
                                title={`${qIdx + 1}. soru için ${letChar} şıkkını kodla`}
                              >
                                {letChar}
                              </button>
                            );
                          })}
                        </div>

                        {/* Status Flags & Clear Action */}
                        <div className="flex items-center gap-1 min-w-[34px] justify-end">
                          {isUnsure && (
                            <span
                              className="w-4 h-4 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-300 text-[10px] font-bold flex items-center justify-center"
                              title="Emin değilim olarak işaretlendi"
                            >
                              ?
                            </span>
                          )}
                          {isBlank && (
                            <span
                              className="text-[10px] font-bold text-amber-500 px-1 py-0.5 rounded bg-amber-500/10"
                              title="Boş bırakıldı"
                            >
                              Boş
                            </span>
                          )}
                          {isAnsweredRow && (
                            <button
                              type="button"
                              onClick={() => {
                                setUserAnswers((prev) => {
                                  const next = { ...prev };
                                  delete next[qIdx];
                                  return next;
                                });
                                setBlankQuestions((prev) => ({ ...prev, [qIdx]: true }));
                                if (qIdx === currentIndex) {
                                  setSelectedIndex(null);
                                }
                              }}
                              className="w-5 h-5 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-rose-500 text-sm font-bold"
                              title="İşareti sil (Boş bırak)"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Optical Panel Footer */}
                <div className="p-3.5 border-t border-[var(--glass-border-outer)] bg-black/[0.02] dark:bg-white/[0.02] shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowOpticalSheet(false)}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors text-center"
                  >
                    Optik Kağıdı Gizle
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
  );
};
