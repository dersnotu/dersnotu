import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookmarkPlus,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eraser,
  EyeOff,
  Filter,
  Gauge,
  Highlighter,
  ListChecks,
  Loader2,
  PenTool,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Underline,
  X,
  XCircle,
} from 'lucide-react';
import {
  PARAGRAPH_GROUPS,
  PARAGRAPH_SUBTOPICS,
  PARAGRAPH_TARGET_TOTAL,
  getParagraphSubtopic,
} from '../data/paragraphCategories';
import {
  ErrorReason,
  ParagraphDifficulty,
  ParagraphGroupId,
  ParagraphQuestion,
  ParagraphSolvedRecord,
} from '../types/paragraph';
import {
  PARAGRAPH_DB_UPDATED_EVENT,
  countWordsInPassage,
  getAllSolvedRecords,
  getFilteredParagraphQuestions,
  getParagraphQuestionsPaginated,
  getParagraphSubtopicCounts,
  saveSolvedRecords,
  saveWrongEntry,
} from '../utils/paragraphDb';
import {
  explainQuizQuestionWithAi,
  useAiCooldownSeconds,
} from '../utils/lgsAiSolver';
import { ParagraphSvgChart } from './ParagraphSvgChart';
import { GlassSelect } from './GlassSelect';

interface ParagraphStationViewProps {
  initialSubtopicId?: string | null;
  initialNonce?: number;
  onGoHome: () => void;
  onOpenWhiteboard?: () => void;
  onOpenWrongNotebook?: () => void;
}

type HighlightStyle = 'yellow' | 'green' | 'blue' | 'underline';

interface PassageHighlight {
  start: number;
  end: number;
  style: HighlightStyle;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;
const ERROR_REASONS: ErrorReason[] = ['Dikkat', 'Bilgi Eksiği', 'Süre', 'Yorum'];

function difficultyLabel(diff: ParagraphDifficulty): string {
  if (diff === 'kolay') return 'Kolay';
  if (diff === 'lgs-zor') return 'LGS Zor';
  return 'Orta';
}

function difficultyBadgeClass(diff: ParagraphDifficulty): string {
  if (diff === 'kolay') {
    return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
  }
  if (diff === 'lgs-zor') {
    return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30';
  }
  return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
}

function getSelectionOffsetsWithin(containerEl: HTMLElement): { start: number; end: number } | null {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return null;
  const range = selection.getRangeAt(0);
  if (!containerEl.contains(range.commonAncestorContainer)) return null;

  try {
    const preRange = document.createRange();
    preRange.selectNodeContents(containerEl);
    preRange.setEnd(range.startContainer, range.startOffset);
    const start = preRange.toString().length;
    const selectedLen = range.toString().length;
    if (selectedLen <= 0) return null;
    return { start, end: start + selectedLen };
  } catch {
    return null;
  }
}

function renderHighlightedText(text: string, highlights: PassageHighlight[]) {
  if (!highlights || highlights.length === 0) {
    return <>{text}</>;
  }

  // Merge/flatten highlight spans deterministically by latest applied highlight per character boundary
  const boundaries = new Set<number>([0, text.length]);
  for (const h of highlights) {
    const s = Math.max(0, Math.min(text.length, h.start));
    const e = Math.max(0, Math.min(text.length, h.end));
    if (e > s) {
      boundaries.add(s);
      boundaries.add(e);
    }
  }
  const sorted = Array.from(boundaries).sort((a, b) => a - b);

  return (
    <>
      {sorted.slice(0, -1).map((segStart, idx) => {
        const segEnd = sorted[idx + 1];
        const slice = text.slice(segStart, segEnd);
        if (!slice) return null;

        let activeStyle: HighlightStyle | null = null;
        for (const h of highlights) {
          if (h.start <= segStart && h.end >= segEnd) {
            activeStyle = h.style;
          }
        }

        if (!activeStyle) {
          return <React.Fragment key={idx}>{slice}</React.Fragment>;
        }
        if (activeStyle === 'underline') {
          return (
            <u
              key={idx}
              className="decoration-2 decoration-[var(--accent)] underline-offset-4 font-semibold"
            >
              {slice}
            </u>
          );
        }
        const cls =
          activeStyle === 'yellow'
            ? 'bg-yellow-300/70 dark:bg-yellow-400/35 text-inherit rounded px-0.5'
            : activeStyle === 'green'
            ? 'bg-emerald-300/70 dark:bg-emerald-400/35 text-inherit rounded px-0.5'
            : 'bg-sky-300/70 dark:bg-sky-400/35 text-inherit rounded px-0.5';

        return (
          <mark key={idx} className={cls}>
            {slice}
          </mark>
        );
      })}
    </>
  );
}

function renderAiExplanationText(text: string) {
  return (
    <div className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-[var(--text-primary)]">
      {text.split('\n').map((raw, i) => {
        const line = raw.trimEnd();
        if (!line.trim()) return <div key={i} className="h-1" />;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        const nodes = parts.map((p, idx) =>
          p.startsWith('**') && p.endsWith('**') && p.length > 4 ? (
            <strong key={idx} className="font-bold">
              {p.slice(2, -2)}
            </strong>
          ) : (
            <React.Fragment key={idx}>{p}</React.Fragment>
          )
        );
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
              <span>{nodes}</span>
            </div>
          );
        }
        return <p key={i}>{nodes}</p>;
      })}
    </div>
  );
}

export const ParagraphStationView: React.FC<ParagraphStationViewProps> = ({
  initialSubtopicId,
  initialNonce,
  onGoHome,
  onOpenWhiteboard,
  onOpenWrongNotebook,
}) => {
  const cooldownSec = useAiCooldownSeconds();

  // Stats & DB state
  const [totalLoaded, setTotalLoaded] = useState(0);
  const [countsBySubtopic, setCountsBySubtopic] = useState<Record<string, number>>({});
  const [countsByGroup, setCountsByGroup] = useState<Record<ParagraphGroupId, number>>({
    A: 0,
    B: 0,
    C: 0,
    D: 0,
  });
  const [solvedMap, setSolvedMap] = useState<Record<string, ParagraphSolvedRecord>>({});
  const [loadingDb, setLoadingDb] = useState(true);

  // Filters & Topic selection
  const [selectedGroup, setSelectedGroup] = useState<ParagraphGroupId | 'all'>('all');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<ParagraphDifficulty | 'all'>('all');
  const [solvedFilter, setSolvedFilter] = useState<'all' | 'unsolved' | 'solved'>('all');
  const [questionCountOpt, setQuestionCountOpt] = useState<number>(10);
  const [customCountInput, setCustomCountInput] = useState<string>('12');
  const [useCustomCount, setUseCustomCount] = useState(false);

  // Paginated question bank preview (visible on screen with pagination)
  const [showBankBrowser, setShowBankBrowser] = useState(true);
  const [bankSearch, setBankSearch] = useState('');
  const [bankPage, setBankPage] = useState(1);
  const [bankData, setBankData] = useState<{
    items: ParagraphQuestion[];
    total: number;
    totalPages: number;
  }>({ items: [], total: 0, totalPages: 1 });

  const [stationNotice, setStationNotice] = useState<string | null>(null);

  // Active Quiz Runner State
  const [quizQuestions, setQuizQuestions] = useState<ParagraphQuestion[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timings, setTimings] = useState<Record<string, { seconds: number; wpm: number }>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [liveElapsedSec, setLiveElapsedSec] = useState(0);
  const questionStartMsRef = useRef<number>(Date.now());

  // Highlighter / Underline Tool
  const [activeTool, setActiveTool] = useState<HighlightStyle | null>('yellow');
  const [highlightsMap, setHighlightsMap] = useState<Record<string, PassageHighlight[]>>({});
  const primaryPassageRef = useRef<HTMLDivElement>(null);
  const secondPassageRef = useRef<HTMLDivElement>(null);

  // Wrong Notebook Quick Save inside quiz/review
  const [wrongSaveReasonMap, setWrongSaveReasonMap] = useState<Record<string, ErrorReason>>({});
  const [wrongSavedIds, setWrongSavedIds] = useState<Record<string, boolean>>({});
  const [wrongPickerOpenId, setWrongPickerOpenId] = useState<string | null>(null);

  // Per-question AI Explanation in Review & Instant check
  const [aiExplainOpen, setAiExplainOpen] = useState<Record<string, boolean>>({});
  const [aiExplainLoading, setAiExplainLoading] = useState<Record<string, boolean>>({});
  const [aiExplainStream, setAiExplainStream] = useState<Record<string, string>>({});
  const [aiExplainText, setAiExplainText] = useState<Record<string, string>>({});
  const [aiExplainError, setAiExplainError] = useState<Record<string, string>>({});

  const refreshCountsAndSolved = useCallback(async () => {
    setLoadingDb(true);
    try {
      const [counts, solved] = await Promise.all([
        getParagraphSubtopicCounts(),
        getAllSolvedRecords(),
      ]);
      setTotalLoaded(counts.total);
      setCountsBySubtopic(counts.bySubtopic);
      setCountsByGroup(counts.byGroup);
      setSolvedMap(solved);
    } finally {
      setLoadingDb(false);
    }
  }, []);

  useEffect(() => {
    void refreshCountsAndSolved();
    const onUpdated = () => void refreshCountsAndSolved();
    window.addEventListener(PARAGRAPH_DB_UPDATED_EVENT, onUpdated);
    return () => window.removeEventListener(PARAGRAPH_DB_UPDATED_EVENT, onUpdated);
  }, [refreshCountsAndSolved]);

  // Apply initialSubtopicId when opened from Ders Programı or Türkçe shortcut
  useEffect(() => {
    if (initialSubtopicId) {
      const found = getParagraphSubtopic(initialSubtopicId);
      if (found) {
        setSelectedGroup(found.groupId);
        setSelectedSubtopic(found.id);
      }
    }
  }, [initialSubtopicId, initialNonce]);

  // Refresh paginated browser when open or filter/page changes
  useEffect(() => {
    if (!showBankBrowser) return;
    let active = true;
    void getParagraphQuestionsPaginated({
      groupId: selectedGroup,
      subtopicId: selectedSubtopic,
      difficulty: selectedDifficulty,
      solvedStatus: solvedFilter,
      search: bankSearch,
      page: bankPage,
      pageSize: 10,
    }).then((res) => {
      if (active) setBankData(res);
    });
    return () => {
      active = false;
    };
  }, [
    showBankBrowser,
    selectedGroup,
    selectedSubtopic,
    selectedDifficulty,
    solvedFilter,
    bankSearch,
    bankPage,
    totalLoaded,
    solvedMap,
  ]);

  // Live question timer tick while running
  useEffect(() => {
    if (!quizQuestions || quizFinished) return;
    const currentQ = quizQuestions[currentIdx];
    if (!currentQ) return;

    const alreadyAnswered = answers[currentQ.id] !== undefined;
    if (alreadyAnswered) return;

    const id = window.setInterval(() => {
      const secs = Math.max(0, Math.round((Date.now() - questionStartMsRef.current) / 1000));
      setLiveElapsedSec(secs);
    }, 500);
    return () => window.clearInterval(id);
  }, [quizQuestions, quizFinished, currentIdx, answers]);

  const solvedSummary = useMemo(() => {
    const records = Object.values(solvedMap);
    const count = records.length;
    if (count === 0) {
      return { count: 0, accuracy: 0, avgWpm: 0, effectiveWpm: 0 };
    }
    const correctCount = records.filter((r) => r.correct).length;
    const avgWpm = Math.round(records.reduce((s, r) => s + (r.wpm || 0), 0) / count);
    const accuracy = Math.round((correctCount / count) * 100);
    const effectiveWpm = Math.round(avgWpm * (accuracy / 100));
    return { count, accuracy, avgWpm, effectiveWpm };
  }, [solvedMap]);

  const visibleSubtopics = useMemo(() => {
    return selectedGroup === 'all'
      ? PARAGRAPH_SUBTOPICS
      : PARAGRAPH_SUBTOPICS.filter((s) => s.groupId === selectedGroup);
  }, [selectedGroup]);

  const desiredQuestionCount = useMemo(() => {
    if (useCustomCount) {
      const parsed = parseInt(customCountInput, 10);
      return Number.isFinite(parsed) && parsed > 0 ? Math.min(100, parsed) : 10;
    }
    return questionCountOpt;
  }, [useCustomCount, customCountInput, questionCountOpt]);

  const handleStartTest = async (overrideSubtopicId?: string) => {
    const subtopicTarget = overrideSubtopicId ?? selectedSubtopic;
    const pool = await getFilteredParagraphQuestions({
      groupId: overrideSubtopicId ? 'all' : selectedGroup,
      subtopicId: subtopicTarget,
      difficulty: selectedDifficulty,
      solvedStatus: solvedFilter,
    });

    if (pool.length === 0) {
      setStationNotice(
        'Seçili filtrelere uygun soru bulunamadı. Filtreleri genişleterek hazır soru havuzundan test başlatabilirsin.'
      );
      return;
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(desiredQuestionCount, shuffled.length));

    setStationNotice(null);
    setQuizQuestions(selected);
    setCurrentIdx(0);
    setAnswers({});
    setTimings({});
    setQuizFinished(false);
    setReviewMode(false);
    setHighlightsMap({});
    setWrongSavedIds({});
    setWrongPickerOpenId(null);
    setAiExplainOpen({});
    setAiExplainText({});
    setAiExplainError({});
    setLiveElapsedSec(0);
    questionStartMsRef.current = Date.now();
  };

  const handleSelectOption = (question: ParagraphQuestion, optIdx: number) => {
    if (answers[question.id] !== undefined) return;
    const elapsedSec = Math.max(2, Math.round((Date.now() - questionStartMsRef.current) / 1000));
    const words = question.wordCount ?? countWordsInPassage(question.passage, question.secondPassage);
    const rawWpm = Math.round((words / elapsedSec) * 60);
    const clampedWpm = Math.max(30, Math.min(550, rawWpm));

    setAnswers((prev) => ({ ...prev, [question.id]: optIdx }));
    setTimings((prev) => ({
      ...prev,
      [question.id]: { seconds: elapsedSec, wpm: clampedWpm },
    }));
    setLiveElapsedSec(elapsedSec);
  };

  const handleNextOrFinish = async () => {
    if (!quizQuestions) return;
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setLiveElapsedSec(0);
      questionStartMsRef.current = Date.now();
    } else {
      // Save solved records to IndexedDB
      const nowIso = new Date().toISOString();
      const recordsToSave: ParagraphSolvedRecord[] = quizQuestions
        .filter((q) => answers[q.id] !== undefined)
        .map((q) => {
          const picked = answers[q.id];
          const timing = timings[q.id] ?? { seconds: 30, wpm: 120 };
          return {
            questionId: q.id,
            correct: picked === q.correctIndex,
            userIndex: picked,
            wpm: timing.wpm,
            secondsSpent: timing.seconds,
            solvedAt: nowIso,
          };
        });
      await saveSolvedRecords(recordsToSave);
      setQuizFinished(true);
      setReviewMode(false);
    }
  };

  const applyHighlightFromSelection = (passageKey: string, containerEl: HTMLElement | null) => {
    if (!containerEl || !activeTool) return;
    const range = getSelectionOffsetsWithin(containerEl);
    if (!range) return;

    setHighlightsMap((prev) => ({
      ...prev,
      [passageKey]: [...(prev[passageKey] ?? []), { ...range, style: activeTool }],
    }));

    window.getSelection()?.removeAllRanges();
  };

  const clearQuestionHighlights = (qId: string) => {
    setHighlightsMap((prev) => {
      const next = { ...prev };
      delete next[`${qId}-p1`];
      delete next[`${qId}-p2`];
      return next;
    });
  };

  const handleSaveToWrongNotebook = async (q: ParagraphQuestion, reason: ErrorReason) => {
    const subtopic = getParagraphSubtopic(q.subtopicId);
    const picked = answers[q.id] ?? null;
    await saveWrongEntry({
      questionId: q.id,
      sourceType: 'paragraph',
      subjectLabel: 'Türkçe (Paragraf)',
      topicLabel: subtopic?.title ?? q.subtopicId,
      passage: q.secondPassage ? `${q.passage}\n\n---\n\n${q.secondPassage}` : q.passage,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      userSelectedIndex: picked,
      explanation: q.explanation,
      reason,
    });
    setWrongSavedIds((prev) => ({ ...prev, [q.id]: true }));
    setWrongPickerOpenId(null);
  };

  const anyAiExplainLoading = Object.values(aiExplainLoading).some(Boolean);

  const handleRequestAiExplain = async (q: ParagraphQuestion, forceRefresh = false) => {
    const id = q.id;
    if (!forceRefresh && aiExplainOpen[id] && aiExplainText[id]) {
      setAiExplainOpen((prev) => ({ ...prev, [id]: false }));
      return;
    }
    setAiExplainOpen((prev) => ({ ...prev, [id]: true }));
    if (!forceRefresh && aiExplainText[id]) return;
    if (aiExplainLoading[id] || anyAiExplainLoading || cooldownSec > 0) return;

    setAiExplainError((prev) => ({ ...prev, [id]: '' }));
    setAiExplainStream((prev) => ({ ...prev, [id]: '' }));
    setAiExplainLoading((prev) => ({ ...prev, [id]: true }));

    try {
      const subtopic = getParagraphSubtopic(q.subtopicId);
      const picked = answers[id] ?? null;
      const fullPromptQuestion = q.secondPassage
        ? `I. Metin:\n${q.passage}\n\nII. Metin:\n${q.secondPassage}\n\nSoru: ${q.question}`
        : `Metin:\n${q.passage}\n\nSoru: ${q.question}`;

      const result = await explainQuizQuestionWithAi(
        {
          title: `Paragraf İstasyonu · ${subtopic?.title ?? q.subtopicId}`,
          subjectName: 'LGS Türkçe Paragraf',
          question: fullPromptQuestion,
          options: q.options,
          correctIndex: q.correctIndex,
          userSelectedIndex: picked,
          builtinExplanation: q.explanation,
        },
        (partial) => setAiExplainStream((prev) => ({ ...prev, [id]: partial }))
      );
      setAiExplainText((prev) => ({ ...prev, [id]: result }));
    } catch (err) {
      setAiExplainError((prev) => ({
        ...prev,
        [id]:
          err instanceof Error
            ? err.message
            : 'Sistemde şu an yoğunluk var, lütfen birkaç saniye sonra tekrar deneyin.',
      }));
    } finally {
      setAiExplainLoading((prev) => ({ ...prev, [id]: false }));
      setAiExplainStream((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  // Quiz Results Metrics
  const quizResults = useMemo(() => {
    if (!quizQuestions || quizQuestions.length === 0) {
      return { total: 0, correct: 0, wrong: 0, accuracyPct: 0, avgWpm: 0, effectiveWpm: 0 };
    }
    const total = quizQuestions.length;
    let correct = 0;
    let totalWpm = 0;
    let answered = 0;

    for (const q of quizQuestions) {
      const picked = answers[q.id];
      if (picked !== undefined) {
        answered += 1;
        if (picked === q.correctIndex) correct += 1;
        totalWpm += timings[q.id]?.wpm ?? 120;
      }
    }

    const accuracyPct = Math.round((correct / total) * 100);
    const avgWpm = answered > 0 ? Math.round(totalWpm / answered) : 0;
    const effectiveWpm = Math.round(avgWpm * (accuracyPct / 100));

    return {
      total,
      correct,
      wrong: total - correct,
      accuracyPct,
      avgWpm,
      effectiveWpm,
    };
  }, [quizQuestions, answers, timings]);

  // =========================================================================
  // RENDER ACTIVE QUIZ RUNNER / RESULTS / REVIEW
  // =========================================================================
  if (quizQuestions && quizQuestions.length > 0) {
    const activeQ = quizQuestions[currentIdx];
    const pickedOpt = activeQ ? answers[activeQ.id] : undefined;
    const isAnswered = pickedOpt !== undefined;
    const isRight = activeQ && isAnswered ? pickedOpt === activeQ.correctIndex : false;
    const subInfo = activeQ ? getParagraphSubtopic(activeQ.subtopicId) : undefined;
    const qTiming = activeQ ? timings[activeQ.id] : undefined;
    const wordCount = activeQ
      ? activeQ.wordCount ?? countWordsInPassage(activeQ.passage, activeQ.secondPassage)
      : 0;

    if (quizFinished && !reviewMode) {
      return (
        <div className="space-y-6">
          <section className="rounded-3xl liquid-glass p-6 sm:p-8 text-center space-y-6 ambient-accent-glow">
            <div className="w-16 h-16 rounded-2xl accent-soft-bg mx-auto flex items-center justify-center">
              <Award className="w-8 h-8 accent-text" />
            </div>

            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Paragraf Oturumu Tamamlandı!
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Okuma hızın ve doğruluk oranın birleştirilerek Etkili Okuma Hızın hesaplandı.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
              <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)]">
                <div className="text-xs text-[var(--text-secondary)]">Doğru / Yanlış</div>
                <div className="text-xl font-extrabold tabular-nums text-[var(--text-primary)] mt-1">
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {quizResults.correct}
                  </span>{' '}
                  /{' '}
                  <span className="text-rose-600 dark:text-rose-400">{quizResults.wrong}</span>
                </div>
              </div>

              <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)]">
                <div className="text-xs text-[var(--text-secondary)]">Doğruluk Oranı</div>
                <div className="text-xl font-extrabold tabular-nums accent-text mt-1">
                  %{quizResults.accuracyPct}
                </div>
              </div>

              <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)]">
                <div className="text-xs text-[var(--text-secondary)]">Ortalama Okuma Hızı</div>
                <div className="text-xl font-extrabold tabular-nums text-[var(--text-primary)] mt-1">
                  {quizResults.avgWpm} <span className="text-xs font-semibold">kelime/dk</span>
                </div>
              </div>

              <div className="rounded-2xl accent-soft-bg p-4 border border-[var(--accent)]/40">
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  Etkili Okuma Hızı
                </div>
                <div className="text-xl font-extrabold tabular-nums accent-text mt-1">
                  {quizResults.effectiveWpm} <span className="text-xs font-semibold">WPM×Doğruluk</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setReviewMode(true)}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm"
              >
                <ListChecks className="w-4 h-4" />
                <span>Sorulara Dön & AI Çözümleme</span>
              </button>

              <button
                type="button"
                onClick={() => void handleStartTest()}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Yeni Test Başlat</span>
              </button>

              {onOpenWrongNotebook && (
                <button
                  type="button"
                  onClick={onOpenWrongNotebook}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]"
                >
                  <BookmarkPlus className="w-4 h-4 accent-text" />
                  <span>Yanlış Defterim</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setQuizQuestions(null);
                  setQuizFinished(false);
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>İstasyon Ana Ekranı</span>
              </button>
            </div>
          </section>
        </div>
      );
    }

    if (quizFinished && reviewMode) {
      return (
        <div className="space-y-5">
          <div className="rounded-2xl liquid-glass p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                Paragraf Detaylı İnceleme · Etkili Okuma Hızı: {quizResults.effectiveWpm} WPM
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                Sorulara Dön ({quizResults.correct}/{quizResults.total} Doğru)
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewMode(false)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Sonuç Özetine Dön</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuizQuestions(null);
                  setQuizFinished(false);
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold accent-bg"
              >
                <span>İstasyona Dön</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {quizQuestions.map((q, idx) => {
              const picked = answers[q.id];
              const qRight = picked !== undefined && picked === q.correctIndex;
              const sub = getParagraphSubtopic(q.subtopicId);
              const isAiOpen = Boolean(aiExplainOpen[q.id]);
              const isAiLoading = Boolean(aiExplainLoading[q.id]);
              const partial = aiExplainStream[q.id] ?? '';
              const aiText = aiExplainText[q.id];
              const aiErr = aiExplainError[q.id];

              return (
                <article
                  key={q.id}
                  className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-4 border border-[var(--glass-border-outer)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-[var(--text-primary)]">Soru {idx + 1}</span>
                      <span className="text-[var(--text-secondary)]">·</span>
                      <span className="font-semibold accent-text">{sub?.title ?? q.subtopicId}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${difficultyBadgeClass(
                          q.difficulty
                        )}`}
                      >
                        {difficultyLabel(q.difficulty)}
                      </span>
                      {timings[q.id] && (
                        <span className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                          {timings[q.id].seconds} sn · {timings[q.id].wpm} WPM
                        </span>
                      )}
                    </div>
                    <span
                      className={`font-bold inline-flex items-center gap-1 ${
                        qRight
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {qRight ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Doğru ({LETTERS[picked]})</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>
                            {picked !== undefined ? `Senin: ${LETTERS[picked]} · ` : ''}Doğru:{' '}
                            {LETTERS[q.correctIndex]}
                          </span>
                        </>
                      )}
                    </span>
                  </div>

                  <div className="rounded-2xl liquid-glass-subtle p-4 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                    {q.passage}
                  </div>
                  {q.secondPassage && (
                    <div className="rounded-2xl liquid-glass-subtle p-4 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-line border-l-4 border-[var(--accent)]">
                      <div className="text-[11px] font-bold accent-text mb-1">II. Metin</div>
                      {q.secondPassage}
                    </div>
                  )}
                  {q.svgChart && <ParagraphSvgChart chart={q.svgChart} />}

                  <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                    {q.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isRightOpt = optIdx === q.correctIndex;
                      const isPickedOpt = optIdx === picked;
                      return (
                        <div
                          key={optIdx}
                          className={`px-3 py-2.5 rounded-xl border text-xs flex items-start gap-2 ${
                            isRightOpt
                              ? 'border-emerald-500 bg-emerald-500/15 text-[var(--text-primary)] font-semibold'
                              : isPickedOpt
                              ? 'border-rose-500 bg-rose-500/15 text-[var(--text-primary)]'
                              : 'border-[var(--glass-border-outer)] text-[var(--text-secondary)] opacity-75'
                          }`}
                        >
                          <span className="font-bold">{LETTERS[optIdx]})</span>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl liquid-glass-subtle p-3 text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Çözüm: </strong>
                    {q.explanation}
                  </div>

                  {/* AI Çözümleme & Yanlış Defterine Ekle */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--glass-border-outer)]">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleRequestAiExplain(q)}
                        disabled={
                          isAiLoading || (!aiText && (anyAiExplainLoading || cooldownSec > 0))
                        }
                        className="min-h-[38px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold accent-soft-bg border border-[var(--accent)]/40 text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-60"
                      >
                        {isAiLoading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin accent-text" />
                            <span>AI Çözümlüyor...</span>
                          </>
                        ) : isAiOpen && aiText ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5 accent-text" />
                            <span>AI Çözümlemeyi Gizle</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : !aiText && cooldownSec > 0 ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin accent-text" />
                            <span>Bekleyin ({cooldownSec} sn)</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 accent-text" />
                            <span>AI Soru Çözümleme</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>

                      {!wrongSavedIds[q.id] ? (
                        <div className="relative inline-flex flex-wrap items-center gap-1.5">
                          {wrongPickerOpenId === q.id ? (
                            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl liquid-glass-subtle border border-[var(--accent)]/40">
                              <span className="text-[11px] font-bold text-[var(--text-primary)] px-1.5">
                                Hata Nedeni:
                              </span>
                              {ERROR_REASONS.map((r) => (
                                <button
                                  key={r}
                                  type="button"
                                  onClick={() => void handleSaveToWrongNotebook(q, r)}
                                  className="px-2 py-1 rounded-lg text-[11px] font-semibold accent-soft-bg hover:opacity-90 text-[var(--text-primary)]"
                                >
                                  {r}
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={() => setWrongPickerOpenId(null)}
                                className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setWrongPickerOpenId(q.id)}
                              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                            >
                              <BookmarkPlus className="w-3.5 h-3.5 accent-text" />
                              <span>Yanlış Defterine Ekle</span>
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 px-2">
                          <Check className="w-3.5 h-3.5" />
                          <span>Yanlış Defterine Eklendi</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {isAiOpen && (isAiLoading || partial || aiText || aiErr) && (
                    <div className="rounded-2xl liquid-glass-subtle p-4 space-y-2 border border-[var(--accent)]/35">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                        <Sparkles className="w-3.5 h-3.5 accent-text" />
                        <span>Yapay Zeka Adım Adım Çözüm</span>
                      </div>
                      {isAiLoading && !partial && (
                        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                          <Loader2 className="w-3.5 h-3.5 animate-spin accent-text" />
                          <span>Paragraf ve şıklar analiz ediliyor...</span>
                        </div>
                      )}
                      {(partial || aiText) && renderAiExplanationText(partial || aiText || '')}
                      {aiErr && !isAiLoading && (
                        <div className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{aiErr}</span>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      );
    }

    // Active Question Solving Screen
    return (
      <div className="space-y-5">
        {/* Top Quiz Header */}
        <div className="rounded-2xl liquid-glass p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span className="font-bold text-[var(--text-primary)]">
                Soru {currentIdx + 1} / {quizQuestions.length}
              </span>
              <span>·</span>
              <span className="font-semibold accent-text">{subInfo?.title ?? activeQ.subtopicId}</span>
              <span
                className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${difficultyBadgeClass(
                  activeQ.difficulty
                )}`}
              >
                {difficultyLabel(activeQ.difficulty)}
              </span>
            </div>
            <div className="text-[11px] text-[var(--text-secondary)] tabular-nums flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3 accent-text" />
                {isAnswered && qTiming ? `${qTiming.seconds} sn` : `${liveElapsedSec} sn`}
              </span>
              <span>·</span>
              <span>{wordCount} kelime</span>
              {isAnswered && qTiming && (
                <>
                  <span>·</span>
                  <span className="font-bold accent-text">{qTiming.wpm} kelime/dk</span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenWhiteboard && (
              <button
                type="button"
                onClick={onOpenWhiteboard}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <PenTool className="w-3.5 h-3.5 accent-text" />
                <span>Tahta</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setQuizQuestions(null);
                setQuizFinished(false);
              }}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-rose-500/60"
            >
              <X className="w-3.5 h-3.5" />
              <span>Testten Çık</span>
            </button>
          </div>
        </div>

        {/* Interactive Passage Highlighter Toolbar */}
        <div className="rounded-2xl liquid-glass-subtle p-3 border border-[var(--glass-border-outer)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-[var(--text-secondary)] mr-1 flex items-center gap-1">
              <Highlighter className="w-3.5 h-3.5 accent-text" />
              <span>Metin İşaretleme (Seç &amp; Boya):</span>
            </span>
            {(
              [
                { id: 'yellow', label: 'Sarı', swatch: 'bg-yellow-300' },
                { id: 'green', label: 'Yeşil', swatch: 'bg-emerald-300' },
                { id: 'blue', label: 'Mavi', swatch: 'bg-sky-300' },
              ] as const
            ).map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTool((prev) => (prev === tool.id ? null : tool.id))}
                className={`min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                  activeTool === tool.id
                    ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text-primary)]'
                    : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${tool.swatch} border border-black/20`} />
                <span>{tool.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActiveTool((prev) => (prev === 'underline' ? null : 'underline'))}
              className={`min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                activeTool === 'underline'
                  ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text-primary)]'
                  : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Underline className="w-3.5 h-3.5" />
              <span>Altını Çiz</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => clearQuestionHighlights(activeQ.id)}
            className="min-h-[32px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-rose-500/60"
          >
            <Eraser className="w-3.5 h-3.5 text-rose-500" />
            <span>İşaretleri Temizle</span>
          </button>
        </div>

        {/* Main Question Card */}
        <article className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5 border border-[var(--glass-border-outer)]">
          {/* Primary Passage */}
          <div className="space-y-2">
            {activeQ.secondPassage && (
              <div className="text-[11px] font-bold uppercase tracking-wider accent-text">
                I. Metin
              </div>
            )}
            <div
              ref={primaryPassageRef}
              onMouseUp={() =>
                applyHighlightFromSelection(`${activeQ.id}-p1`, primaryPassageRef.current)
              }
              onTouchEnd={() =>
                applyHighlightFromSelection(`${activeQ.id}-p1`, primaryPassageRef.current)
              }
              className="rounded-2xl liquid-glass-subtle p-4 sm:p-5 text-sm sm:text-[15px] leading-7 text-[var(--text-primary)] whitespace-pre-line select-text border border-[var(--glass-border-outer)] cursor-text"
            >
              {renderHighlightedText(
                activeQ.passage,
                highlightsMap[`${activeQ.id}-p1`] ?? []
              )}
            </div>
          </div>

          {/* Optional Second Passage */}
          {activeQ.secondPassage && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider accent-text">
                II. Metin
              </div>
              <div
                ref={secondPassageRef}
                onMouseUp={() =>
                  applyHighlightFromSelection(`${activeQ.id}-p2`, secondPassageRef.current)
                }
                onTouchEnd={() =>
                  applyHighlightFromSelection(`${activeQ.id}-p2`, secondPassageRef.current)
                }
                className="rounded-2xl liquid-glass-subtle p-4 sm:p-5 text-sm sm:text-[15px] leading-7 text-[var(--text-primary)] whitespace-pre-line select-text border border-[var(--accent)]/40 cursor-text"
              >
                {renderHighlightedText(
                  activeQ.secondPassage,
                  highlightsMap[`${activeQ.id}-p2`] ?? []
                )}
              </div>
            </div>
          )}

          {/* Optional SVG Chart / Table / Infographic */}
          {activeQ.svgChart && <ParagraphSvgChart chart={activeQ.svgChart} />}

          {/* Question Stem */}
          <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
            {activeQ.question}
          </h3>

          {/* 4 Choices */}
          <div className="space-y-2.5">
            {activeQ.options.map((opt, idx) => {
              const isChosen = pickedOpt === idx;
              const isCorrectOpt = idx === activeQ.correctIndex;
              let cls =
                'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]';
              if (isAnswered) {
                if (isCorrectOpt) {
                  cls = 'border-emerald-500 bg-emerald-500/15 text-[var(--text-primary)]';
                } else if (isChosen) {
                  cls = 'border-rose-500 bg-rose-500/15 text-[var(--text-primary)]';
                } else {
                  cls =
                    'border-[var(--glass-border-outer)] text-[var(--text-secondary)] opacity-65';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(activeQ, idx)}
                  className={`w-full min-h-[50px] text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${cls}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                        isAnswered && isCorrectOpt
                          ? 'bg-emerald-500 text-white'
                          : isAnswered && isChosen && !isCorrectOpt
                          ? 'bg-rose-500 text-white'
                          : 'bg-black/10 dark:bg-white/15 text-[var(--text-primary)]'
                      }`}
                    >
                      {LETTERS[idx]}
                    </span>
                    <span className="text-sm leading-snug pt-0.5">{opt}</span>
                  </div>
                  {isAnswered && isCorrectOpt && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                  {isAnswered && isChosen && !isCorrectOpt && (
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback + Wrong Notebook Save + Next */}
          {isAnswered && (
            <div className="rounded-2xl liquid-glass-subtle p-4 space-y-3 border border-[var(--glass-border-outer)]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                {isRight ? (
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Harika! Doğru yanıt verdin ({qTiming?.wpm ?? 120} kelime/dk).
                  </span>
                ) : (
                  <span className="text-rose-600 dark:text-rose-400">
                    Doğru cevap: {LETTERS[activeQ.correctIndex]} seçeneği
                  </span>
                )}

                {!wrongSavedIds[activeQ.id] ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                      Yanlış Defterine Ekle:
                    </span>
                    {ERROR_REASONS.map((reason) => (
                      <button
                        key={reason}
                        type="button"
                        onClick={() => void handleSaveToWrongNotebook(activeQ, reason)}
                        className="px-2 py-1 rounded-lg text-[11px] font-semibold accent-soft-bg text-[var(--text-primary)] hover:opacity-90"
                      >
                        {reason}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                    <span>Yanlış Defterine Kaydedildi</span>
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeQ.explanation}
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-[var(--glass-border-outer)] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[var(--text-secondary)]">
              {isAnswered
                ? 'Devam etmek için sonraki soruya geçebilirsin.'
                : 'Doğru şıkkı seçtiğinde okuma hızın otomatik hesaplanır.'}
            </span>
            <button
              type="button"
              disabled={!isAnswered}
              onClick={() => void handleNextOrFinish()}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg disabled:opacity-40 shadow-sm"
            >
              <span>
                {currentIdx + 1 < quizQuestions.length ? 'Sonraki Soru' : 'Sonucu ve Hızı Gör'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  // =========================================================================
  // RENDER STATION HUB (4 GROUPS, 20 SUBTOPICS, IMPORT/EXPORT/AI, TEST LAUNCHER)
  // =========================================================================
  const totalPct = Math.min(100, Math.round((totalLoaded / PARAGRAPH_TARGET_TOTAL) * 100));

  return (
    <div className="space-y-6">
      {/* Top Hero Header */}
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
              <span>·</span>
              <span>Türkçe · MEB 8. Sınıf LGS</span>
              <span>·</span>
              <span>IndexedDB Ölçeklenebilir Soru Bankası</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] flex items-center gap-2.5">
              <BookOpenText className="w-7 h-7 accent-text shrink-0" />
              <span>Paragraf Çözme İstasyonu</span>
            </h1>

            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              4 ana grup ve 20 LGS alt konusunda 1.000 hazır soru ile sıfır donma sunan,
              fosforlu kalem araçlı ve WPM etkili okuma hızı takipli paragraf çalışma merkezi.
            </p>
          </div>
        </div>

        {/* Live Progress & WPM Stats Strip */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2 border-t border-[var(--glass-border-outer)]">
          <div className="md:col-span-2 rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--text-primary)]">
                Hazır Paragraf Soru Havuzu
              </span>
              <span className="font-extrabold accent-text tabular-nums">
                {loadingDb ? '...' : `${totalLoaded} / ${PARAGRAPH_TARGET_TOTAL}`} (%{totalPct})
              </span>
            </div>
            <div className="h-2 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full accent-bg transition-all duration-300"
                style={{ width: `${Math.max(4, totalPct)}%` }}
              />
            </div>
            <div className="text-[11px] text-[var(--text-secondary)]">
              20 alt konuda {PARAGRAPH_TARGET_TOTAL} hazır LGS paragraf sorusu · İstatistiklerin
              tarayıcında otomatik saklanır.
            </div>
          </div>

          <div className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)] flex items-center justify-between">
            <div>
              <div className="text-[11px] text-[var(--text-secondary)]">Çözülen Soru &amp; Doğruluk</div>
              <div className="text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                {solvedSummary.count} Soru{' '}
                <span className="text-xs font-bold accent-text">
                  {solvedSummary.count > 0 ? `(%${solvedSummary.accuracy})` : ''}
                </span>
              </div>
            </div>
            <Target className="w-5 h-5 accent-text shrink-0" />
          </div>

          <div className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)] flex items-center justify-between">
            <div>
              <div className="text-[11px] text-[var(--text-secondary)]">
                Etkili Okuma Hızı (WPM×Doğruluk)
              </div>
              <div className="text-lg font-extrabold accent-text tabular-nums">
                {solvedSummary.count > 0 ? `${solvedSummary.effectiveWpm} WPM` : 'Henüz Ölçülmedi'}
              </div>
            </div>
            <Gauge className="w-5 h-5 accent-text shrink-0" />
          </div>
        </div>

        {stationNotice && (
          <div className="rounded-xl accent-soft-bg border border-[var(--accent)]/40 p-3 flex items-center justify-between gap-2 text-xs font-semibold text-[var(--text-primary)]">
            <span>{stationNotice}</span>
            <button
              type="button"
              onClick={() => setStationNotice(null)}
              className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* Test Configuration & Quick Launch Bar */}
      <section className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 accent-text" />
            <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
              Test Oluştur &amp; Filtrele
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowBankBrowser((v) => !v);
              setBankPage(1);
            }}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]"
          >
            <BookOpenText className="w-3.5 h-3.5 accent-text" />
            <span>{showBankBrowser ? 'Soru Listesini Gizle' : `Soru Bankasına Göz At (${totalLoaded})`}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Subtopic Select */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-[var(--text-secondary)]">
              Konu / Alt Konu
            </label>
            <GlassSelect
              ariaLabel="Konu veya alt konu seç"
              floating
              value={selectedSubtopic}
              options={[
                { value: 'all', label: 'Tüm Alt Konular', meta: `${totalLoaded}` },
                ...visibleSubtopics.map((s) => ({
                  value: s.id,
                  label: s.title,
                  subtitle: `Grup ${s.groupId}`,
                  meta: `${countsBySubtopic[s.id] || 0}/${s.targetCount}`,
                })),
              ]}
              onChange={(val) => {
                setSelectedSubtopic(val);
                setBankPage(1);
              }}
            />
          </div>

          {/* Difficulty Select */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-[var(--text-secondary)]">Zorluk</label>
            <GlassSelect
              ariaLabel="Zorluk seç"
              floating
              value={selectedDifficulty}
              options={[
                { value: 'all', label: 'Tüm Zorluklar' },
                { value: 'kolay', label: 'Kolay' },
                { value: 'orta', label: 'Orta' },
                { value: 'lgs-zor', label: 'LGS Zor' },
              ]}
              onChange={(val) => {
                setSelectedDifficulty(val as ParagraphDifficulty | 'all');
                setBankPage(1);
              }}
            />
          </div>

          {/* Solved Status Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-[var(--text-secondary)]">
              Çözüm Durumu
            </label>
            <GlassSelect
              ariaLabel="Çözüm durumu seç"
              floating
              value={solvedFilter}
              options={[
                { value: 'all', label: 'Tümü' },
                { value: 'unsolved', label: 'Sadece Çözülmemişler' },
                { value: 'solved', label: 'Sadece Çözülenler' },
              ]}
              onChange={(val) => {
                setSolvedFilter(val as 'all' | 'unsolved' | 'solved');
                setBankPage(1);
              }}
            />
          </div>

          {/* Question Count Picker */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-[var(--text-secondary)]">
              Soru Sayısı
            </label>
            <div className="flex items-center gap-1.5">
              {[10, 15, 20].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => {
                    setUseCustomCount(false);
                    setQuestionCountOpt(cnt);
                  }}
                  className={`flex-1 h-10 rounded-xl text-xs font-bold border transition-colors ${
                    !useCustomCount && questionCountOpt === cnt
                      ? 'accent-bg border-transparent'
                      : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)]'
                  }`}
                >
                  {cnt}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setUseCustomCount(true)}
                className={`px-2.5 h-10 rounded-xl text-xs font-bold border transition-colors ${
                  useCustomCount
                    ? 'accent-bg border-transparent'
                    : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)]'
                }`}
              >
                Özel
              </button>
              {useCustomCount && (
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={customCountInput}
                  onChange={(e) => setCustomCountInput(e.target.value)}
                  className="w-16 h-10 px-2 rounded-xl liquid-glass-subtle border border-[var(--accent)] text-xs font-bold text-center text-[var(--text-primary)] bg-transparent tabular-nums"
                />
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="text-xs text-[var(--text-secondary)]">
            {selectedSubtopic !== 'all'
              ? `Seçili Konu: ${getParagraphSubtopic(selectedSubtopic)?.title ?? selectedSubtopic}`
              : 'Tüm paragraf alt konularından karma veya filtreli test başlatabilirsin.'}
          </div>
          <button
            type="button"
            onClick={() => void handleStartTest()}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold accent-bg shadow-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Testi Başlat ({desiredQuestionCount} Soru)</span>
          </button>
        </div>
      </section>

      {/* Optional Paginated Question Bank Browser */}
      {showBankBrowser && (
        <section className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
              Soru Bankası Listesi ({bankData.total} Eşleşen Soru)
            </h3>
            <div className="relative flex items-center w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[var(--text-secondary)] absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={bankSearch}
                onChange={(e) => {
                  setBankSearch(e.target.value);
                  setBankPage(1);
                }}
                placeholder="Metin veya soru ara..."
                className="w-full h-9 pl-8.5 pr-3 rounded-xl text-xs liquid-glass-subtle border border-[var(--glass-border-outer)] text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {bankData.items.map((item) => {
              const sub = getParagraphSubtopic(item.subtopicId);
              const isSolved = Boolean(solvedMap[item.id]);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-bold text-[var(--text-secondary)]">{item.id}</span>
                      <span className="font-bold accent-text">{sub?.title ?? item.subtopicId}</span>
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] font-bold ${difficultyBadgeClass(
                          item.difficulty
                        )}`}
                      >
                        {difficultyLabel(item.difficulty)}
                      </span>
                      {isSolved && (
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                          ✓ Çözüldü
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[var(--text-primary)] line-clamp-2">
                      {item.question}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizQuestions([item]);
                      setCurrentIdx(0);
                      setAnswers({});
                      setTimings({});
                      setQuizFinished(false);
                      setReviewMode(false);
                      questionStartMsRef.current = Date.now();
                    }}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-bold accent-soft-bg border border-[var(--accent)]/40 text-[var(--text-primary)] shrink-0"
                  >
                    Tek Soruyu Çöz
                  </button>
                </div>
              );
            })}
          </div>

          {bankData.totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-[var(--text-secondary)] tabular-nums">
                Sayfa {bankPage} / {bankData.totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={bankPage <= 1}
                  onClick={() => setBankPage((p) => Math.max(1, p - 1))}
                  className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Önceki</span>
                </button>
                <button
                  type="button"
                  disabled={bankPage >= bankData.totalPages}
                  onClick={() => setBankPage((p) => Math.min(bankData.totalPages, p + 1))}
                  className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold accent-bg disabled:opacity-40"
                >
                  <span>Sonraki</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 4 Groups Selector */}
      <section className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {PARAGRAPH_GROUPS.map((g) => {
            const loaded = countsByGroup[g.id] || 0;
            const pct = Math.min(100, Math.round((loaded / g.targetCount) * 100));
            const isSelected = selectedGroup === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setSelectedGroup((prev) => (prev === g.id ? 'all' : g.id));
                  setSelectedSubtopic('all');
                  setBankPage(1);
                }}
                className={`text-left rounded-2xl p-4 border transition-all space-y-2.5 ${
                  isSelected
                    ? 'liquid-glass-elevated border-[var(--accent)] ring-2 ring-[var(--accent)]/25'
                    : 'liquid-glass border-[var(--glass-border-outer)] hover:border-[var(--accent)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold accent-text uppercase">
                    Grup {g.id}
                  </span>
                  <span className="text-xs font-bold tabular-nums text-[var(--text-primary)]">
                    {loaded} / {g.targetCount}
                  </span>
                </div>
                <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {g.shortTitle}
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                  {g.description}
                </p>
                <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                  <div className="h-full rounded-full accent-bg" style={{ width: `${pct}%` }} />
                </div>
              </button>
            );
          })}
        </div>

        {/* 20 Subtopics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {visibleSubtopics.map((sub) => {
            const loaded = countsBySubtopic[sub.id] || 0;
            const pct = Math.min(100, Math.round((loaded / sub.targetCount) * 100));
            const isSelected = selectedSubtopic === sub.id;

            return (
              <div
                key={sub.id}
                className={`rounded-2xl p-4 border flex flex-col justify-between gap-3 transition-all ${
                  isSelected
                    ? 'liquid-glass-elevated border-[var(--accent)]'
                    : 'liquid-glass border-[var(--glass-border-outer)] hover:border-[var(--accent)]/60'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[var(--text-secondary)]">
                      Grup {sub.groupId}
                    </span>
                    <span className="font-extrabold accent-text tabular-nums">
                      {loaded} / {sub.targetCount}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
                    {sub.title}
                  </h3>
                  <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2">
                    {sub.hint}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                    <div className="h-full rounded-full accent-bg" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleStartTest(sub.id)}
                      className="flex-1 min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold accent-bg"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Testi Başlat</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
