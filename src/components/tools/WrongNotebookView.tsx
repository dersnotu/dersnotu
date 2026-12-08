import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BellRing,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { ErrorReason, WrongNotebookEntry } from '../../types/paragraph';
import {
  PARAGRAPH_DB_UPDATED_EVENT,
  deleteWrongEntry,
  getAllWrongEntries,
  markWrongEntryReviewed,
} from '../../utils/paragraphDb';

const LETTERS = ['A', 'B', 'C', 'D'] as const;
const REASONS: Array<'Tümü' | ErrorReason | 'due'> = [
  'Tümü',
  'due',
  'Dikkat',
  'Bilgi Eksiği',
  'Süre',
  'Yorum',
];

export const WrongNotebookView: React.FC = () => {
  const [entries, setEntries] = useState<WrongNotebookEntry[]>([]);
  const [filter, setFilter] = useState<'Tümü' | ErrorReason | 'due'>('Tümü');
  const [reSolveId, setReSolveId] = useState<string | null>(null);
  const [reSolvePicked, setReSolvePicked] = useState<number | null>(null);

  const loadEntries = useCallback(async () => {
    const all = await getAllWrongEntries();
    setEntries(all);
  }, []);

  useEffect(() => {
    void loadEntries();
    const onUpdated = () => void loadEntries();
    window.addEventListener(PARAGRAPH_DB_UPDATED_EVENT, onUpdated);
    return () => window.removeEventListener(PARAGRAPH_DB_UPDATED_EVENT, onUpdated);
  }, [loadEntries]);

  const nowMs = Date.now();

  const isReviewDue = (entry: WrongNotebookEntry) => {
    if (entry.resolved) return false;
    const twoDaysMs = new Date(entry.nextReview2DaysAt).getTime();
    const sevenDaysMs = new Date(entry.nextReview7DaysAt).getTime();
    return nowMs >= twoDaysMs || nowMs >= sevenDaysMs;
  };

  const dueCount = useMemo(() => entries.filter(isReviewDue).length, [entries]);

  const filtered = useMemo(() => {
    return entries.filter((item) => {
      if (filter === 'Tümü') return true;
      if (filter === 'due') return isReviewDue(item);
      return item.reason === filter;
    });
  }, [entries, filter]);

  const handleDelete = async (id: string) => {
    await deleteWrongEntry(id);
    await loadEntries();
  };

  const handleAnswerReSolve = async (entry: WrongNotebookEntry, idx: number) => {
    if (reSolvePicked !== null) return;
    setReSolvePicked(idx);
    const isCorrect = idx === entry.correctIndex;
    await markWrongEntryReviewed(entry.id, isCorrect);
    await loadEntries();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            Yanlış Defteri (Hata Kumbarası)
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Paragraf İstasyonu ve testlerden kaydettiğin hatalı soruları 2–3 gün ve 7 gün aralıklarla tekrar çöz.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl accent-soft-bg border border-[var(--accent)]/35 text-xs font-bold text-[var(--text-primary)]">
          <BellRing className="w-4 h-4 accent-text" />
          <span>Tekrar Zamanı Gelen: {dueCount} Soru</span>
        </div>
      </div>

      {/* Reason Filters */}
      <div className="flex flex-wrap items-center gap-1.5">
        {REASONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setFilter(r)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              filter === r
                ? 'accent-bg border-transparent'
                : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)]'
            }`}
          >
            {r === 'due' ? `Tekrar Bekleyen (${dueCount})` : r}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl liquid-glass p-8 text-center space-y-2 border border-dashed border-[var(--glass-border-outer)]">
          <BookmarkCheck className="w-10 h-10 accent-text mx-auto opacity-75" />
          <div className="text-sm font-bold text-[var(--text-primary)]">
            Bu filtrede kayıtlı soru yok
          </div>
          <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
            Paragraf İstasyonu, Konu Testleri veya LGS Çıkmış Sorular içinde yanlış yaptığın soruların altında yer alan &ldquo;Yanlış Defterine Ekle&rdquo; butonunu kullanabilirsin.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((entry) => {
            const isSolvingThis = reSolveId === entry.id;
            const due2Date = new Date(entry.nextReview2DaysAt).toLocaleDateString('tr-TR');
            const due7Date = new Date(entry.nextReview7DaysAt).toLocaleDateString('tr-TR');

            return (
              <article
                key={entry.id}
                className="rounded-3xl liquid-glass p-5 space-y-3.5 border border-[var(--glass-border-outer)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-[var(--text-primary)]">
                      {entry.subjectLabel}
                    </span>
                    <span className="text-[var(--text-secondary)]">·</span>
                    <span className="font-semibold accent-text">{entry.topicLabel}</span>
                    <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold text-[11px]">
                      Neden: {entry.reason}
                    </span>
                    {entry.resolved && (
                      <span className="px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
                        ✓ Telafi Edildi
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (isSolvingThis) {
                          setReSolveId(null);
                          setReSolvePicked(null);
                        } else {
                          setReSolveId(entry.id);
                          setReSolvePicked(null);
                        }
                      }}
                      className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold accent-bg"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isSolvingThis ? 'Kapat' : 'Tekrar Çöz'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleDelete(entry.id)}
                      title="Defterden Sil"
                      className="w-8 h-8 rounded-xl flex items-center justify-center liquid-glass-subtle text-[var(--text-secondary)] hover:text-rose-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Spaced Repetition Reminder Dates */}
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 accent-text" />
                    <span>1. Tekrar (2–3 Gün): {due2Date}</span>
                  </span>
                  <span>·</span>
                  <span>2. Tekrar (7 Gün): {due7Date}</span>
                  <span>·</span>
                  <span>Tekrar Sayısı: {entry.reviewCount}</span>
                </div>

                {entry.passage && (
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 text-xs text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                    {entry.passage}
                  </div>
                )}

                <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  {entry.question}
                </p>

                {isSolvingThis ? (
                  <div className="space-y-2 pt-1">
                    {entry.options.map((opt, idx) => {
                      const answered = reSolvePicked !== null;
                      const isRight = idx === entry.correctIndex;
                      const isChosen = reSolvePicked === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={answered}
                          onClick={() => void handleAnswerReSolve(entry, idx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                            answered
                              ? isRight
                                ? 'bg-emerald-500/15 border-emerald-500 text-[var(--text-primary)] font-semibold'
                                : isChosen
                                ? 'bg-rose-500/15 border-rose-500 text-[var(--text-primary)]'
                                : 'opacity-60 border-[var(--glass-border-outer)] text-[var(--text-secondary)]'
                              : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)] text-[var(--text-primary)]'
                          }`}
                        >
                          <span>
                            <strong>{LETTERS[idx]})</strong> {opt}
                          </span>
                          {answered && isRight && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                          {answered && isChosen && !isRight && (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                    {reSolvePicked !== null && (
                      <div className="rounded-xl liquid-glass-subtle p-3 text-xs text-[var(--text-secondary)]">
                        <strong className="text-[var(--text-primary)]">Çözüm: </strong>
                        {entry.explanation}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Doğru Cevap: </strong>
                    {LETTERS[entry.correctIndex]}) {entry.options[entry.correctIndex]}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
