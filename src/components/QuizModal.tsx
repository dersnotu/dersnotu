import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileDown,
  Loader2,
  PenTool,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { QuizQuestion, SubjectId, TopicUnit } from '../types/curriculum';
import { exportQuizToPdf } from '../utils/pdfExport';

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
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);

  useEffect(() => {
    if (!session) return;
    setCurrentIndex(0);
    setSelectedIndex(null);
    setCorrectCount(0);
    setFinished(false);
  }, [session]);

  useEffect(() => {
    if (!session) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [session, onClose]);

  const hasQuiz = Boolean(session && session.questions.length > 0);
  const currentQuestion = session?.questions[currentIndex];
  const isAnswered = selectedIndex !== null;
  const isCorrect = currentQuestion ? selectedIndex === currentQuestion.correctIndex : false;
  const total = session?.questions.length ?? 1;

  const handleSelectOption = (idx: number) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedIndex(idx);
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

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setCorrectCount(0);
    setFinished(false);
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
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/[0.04] dark:bg-black/20"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quiz-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl liquid-glass-panel shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]"
          >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--glass-border-outer)] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-medium text-[var(--text-secondary)] truncate">
              {session.subtitle}
            </div>
            <h2 id="quiz-modal-title" className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] truncate">
              {session.title}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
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

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {!finished ? (
            <>
              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                  <span>Soru {currentIndex + 1} / {total}</span>
                  <span>Doğru Sayısı: {correctCount}</span>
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

              {/* 4 Choices */}
              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isThisSelected = selectedIndex === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let btnClasses =
                    'liquid-glass-subtle hover:border-[var(--accent)] text-[var(--text-primary)]';
                  if (isAnswered) {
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
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full min-h-[52px] text-left px-3.5 sm:px-4 py-3 rounded-xl transition-all flex items-center justify-between gap-3 ${btnClasses}`}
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
                  );
                })}
              </div>

              {/* Instant Explanation */}
              {isAnswered && (
                <div className="rounded-xl liquid-glass-subtle p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    {isCorrect ? (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Tebrikler! Doğru yanıt verdin.
                      </span>
                    ) : (
                      <span className="text-rose-600 dark:text-rose-400">
                        Doğru cevap: {LETTERS[currentQuestion.correctIndex]} seçeneği
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}
            </>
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
              <button
                type="button"
                onClick={handleRetry}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tekrar Çöz</span>
              </button>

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
        </motion.div>
      )}
    </AnimatePresence>
  );
};
