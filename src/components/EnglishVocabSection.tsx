import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookA,
  Eye,
  EyeOff,
  FileDown,
  Layers,
  List,
  Loader2,
  Play,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { TopicUnit, VocabItem } from '../types/curriculum';
import { exportVocabToPdf } from '../utils/pdfExport';

interface EnglishVocabSectionProps {
  topic: TopicUnit;
  accentHex?: string;
  studentName?: string;
  onStartVocabQuiz: (topic: TopicUnit) => void;
  onStartFullVocabMarathon: (topic: TopicUnit) => void;
}

type WordTypeFilter = 'all' | 'isim' | 'fiil' | 'sıfat' | 'zarf' | 'kalıp';
type ViewMode = 'list' | 'flashcard';

const PAGE_SIZE = 24;

export const EnglishVocabSection: React.FC<EnglishVocabSectionProps> = ({
  topic,
  accentHex,
  studentName,
  onStartVocabQuiz,
  onStartFullVocabMarathon,
}) => {
  const vocabulary = useMemo(() => topic.vocabulary ?? [], [topic.vocabulary]);
  const vocabQuizCount = topic.vocabQuiz?.length ?? 0;

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<WordTypeFilter>('all');
  const [hideMeanings, setHideMeanings] = useState(false);
  const [revealedWords, setRevealedWords] = useState<Record<string, boolean>>({});
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);

  useEffect(() => {
    setSearch('');
    setTypeFilter('all');
    setRevealedWords({});
    setPage(1);
    setShowAll(false);
    setCardIndex(0);
    setCardFlipped(false);
  }, [topic.id]);

  const filteredWords = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR');
    return vocabulary.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (!q) return true;
      return (
        item.en.toLocaleLowerCase('en-US').includes(q) ||
        item.tr.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [vocabulary, search, typeFilter]);

  useEffect(() => {
    setPage(1);
    setCardIndex(0);
    setCardFlipped(false);
  }, [search, typeFilter]);

  if (vocabulary.length === 0) return null;

  const totalPages = Math.max(1, Math.ceil(filteredWords.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleWords = showAll
    ? filteredWords
    : filteredWords.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const safeCardIndex = Math.min(cardIndex, Math.max(0, filteredWords.length - 1));
  const activeCard: VocabItem | undefined = filteredWords[safeCardIndex];

  const speakWord = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.split('/')[0].trim());
      utterance.lang = 'en-US';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    } catch {
      // ignore speech synthesis failures
    }
  };

  const toggleWordReveal = (en: string) => {
    setRevealedWords((prev) => ({ ...prev, [en]: !prev[en] }));
  };

  const handleDownloadVocabPdf = async () => {
    if (pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await exportVocabToPdf({
        topic,
        subjectName: 'İngilizce',
        accentHex,
        studentName,
      });
    } finally {
      setPdfDownloading(false);
    }
  };

  return (
    <section className="space-y-4">
      {/* Header + Quiz Launchers */}
      <div className="rounded-3xl liquid-glass p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl accent-soft-bg glass-icon-box flex items-center justify-center shrink-0">
                <BookA className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <div>
                <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Ünite Kelime Hazinesi &amp; Kelime Quizi
                </h2>
                <div className="text-xs text-[var(--text-secondary)] tabular-nums">
                  {vocabulary.length} Ünite Kelimesi · {vocabQuizCount} Kelime Quizi · Toplam{' '}
                  {vocabulary.length + vocabQuizCount} Soruluk Pratik
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onStartVocabQuiz(topic)}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold accent-bg hover:opacity-95 shadow-sm whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Kelime Quizi ({vocabQuizCount} Soru)</span>
            </button>

            <button
              type="button"
              onClick={() => onStartFullVocabMarathon(topic)}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold accent-soft-bg border border-[var(--accent)]/40 hover:opacity-95 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tam Kelime Testi ({vocabulary.length + vocabQuizCount} Soru)</span>
            </button>

            <button
              type="button"
              onClick={() => void handleDownloadVocabPdf()}
              disabled={pdfDownloading}
              aria-busy={pdfDownloading}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle border border-[var(--glass-border)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0 disabled:opacity-75"
            >
              {pdfDownloading ? (
                <>
                  <span>PDF Hazırlanıyor...</span>
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                </>
              ) : (
                <>
                  <FileDown className="w-3.5 h-3.5 accent-text shrink-0" />
                  <span>Kelime PDF İndir</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Search + Filter + Mode Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1 border-t border-[var(--glass-border-outer)]">
          <div className="relative flex-1 flex items-center">
            <Search className="w-3.5 h-3.5 text-[var(--text-secondary)] opacity-75 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Kelime veya Türkçe anlam ara..."
              className="w-full h-10 pl-8.5 pr-8 rounded-xl text-xs liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Kelime aramasını temizle"
                className="absolute right-1.5 p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setHideMeanings((v) => !v);
                setRevealedWords({});
              }}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                hideMeanings
                  ? 'accent-bg border-transparent shadow-sm'
                  : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              {hideMeanings ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{hideMeanings ? 'Anlamları Göster' : 'Anlamları Gizle'}</span>
            </button>

            <div className="flex items-center gap-1 p-1 rounded-xl liquid-glass-subtle shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap ${
                  viewMode === 'list'
                    ? 'accent-bg'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Liste</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('flashcard')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap ${
                  viewMode === 'flashcard'
                    ? 'accent-bg'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Kart</span>
              </button>
            </div>
          </div>
        </div>

        {/* Word Type Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all', label: `Tümü (${vocabulary.length})` },
              { id: 'isim', label: 'İsim' },
              { id: 'fiil', label: 'Fiil' },
              { id: 'sıfat', label: 'Sıfat' },
              { id: 'zarf', label: 'Zarf' },
              { id: 'kalıp', label: 'Kalıp / İfade' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`min-h-[32px] px-3 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                typeFilter === tab.id
                  ? 'accent-bg'
                  : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content: Flashcard or Paginated List */}
        {filteredWords.length === 0 ? (
          <div className="rounded-2xl liquid-glass-subtle py-10 px-4 text-center space-y-2">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              Aradığın ifadeyle eşleşen kelime bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setTypeFilter('all');
              }}
              className="text-xs font-semibold accent-text hover:underline"
            >
              Filtreyi Temizle
            </button>
          </div>
        ) : viewMode === 'flashcard' && activeCard ? (
          <div className="space-y-3 pt-1">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setCardFlipped((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setCardFlipped((v) => !v);
                }
              }}
              className="rounded-2xl liquid-glass-subtle border border-[var(--glass-border)] p-6 sm:p-8 min-h-[190px] flex flex-col items-center justify-center text-center gap-3 cursor-pointer hover:border-[var(--accent)]/60 transition-colors select-none"
            >
              <div className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                Kelime Kartı {safeCardIndex + 1} / {filteredWords.length}
                {activeCard.type ? ` · ${activeCard.type}` : ''}
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                {activeCard.en}
              </div>
              {cardFlipped ? (
                <div className="text-base sm:text-lg font-semibold accent-text">
                  {activeCard.tr}
                </div>
              ) : (
                <div className="text-xs text-[var(--text-secondary)]">
                  Türkçe karşılığını görmek için karta dokun
                </div>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakWord(activeCard.en);
                }}
                aria-label={`${activeCard.en} telaffuzunu dinle`}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold accent-soft-bg"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Telaffuz Dinle</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={safeCardIndex === 0}
                onClick={() => {
                  setCardIndex((i) => Math.max(0, i - 1));
                  setCardFlipped(false);
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle inline-flex items-center gap-1.5 disabled:opacity-40"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Önceki</span>
              </button>
              <button
                type="button"
                onClick={() => setCardFlipped((v) => !v)}
                className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold accent-soft-bg"
              >
                {cardFlipped ? 'Anlamı Gizle' : 'Anlamı Göster'}
              </button>
              <button
                type="button"
                disabled={safeCardIndex >= filteredWords.length - 1}
                onClick={() => {
                  setCardIndex((i) => Math.min(filteredWords.length - 1, i + 1));
                  setCardFlipped(false);
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold accent-bg inline-flex items-center gap-1.5 disabled:opacity-40"
              >
                <span>Sonraki</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
              {visibleWords.map((item, idx) => {
                const globalIndex = showAll
                  ? idx + 1
                  : (safePage - 1) * PAGE_SIZE + idx + 1;
                const isMeaningVisible = !hideMeanings || Boolean(revealedWords[item.en]);
                return (
                  <div
                    key={item.en}
                    onClick={() => hideMeanings && toggleWordReveal(item.en)}
                    className={`rounded-xl liquid-glass-subtle perf-vocab-card px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                      hideMeanings ? 'cursor-pointer hover:border-[var(--accent)]/50' : ''
                    }`}
                  >
                    <div className="min-w-0 flex items-baseline gap-2.5 flex-1">
                      <span className="font-math text-[11px] text-[var(--text-secondary)] tabular-nums w-6 shrink-0">
                        {String(globalIndex).padStart(2, '0')}.
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            {item.en}
                          </span>
                          {item.type && (
                            <span className="text-[11px] text-[var(--text-secondary)]">
                              {item.type}
                            </span>
                          )}
                        </div>
                        <div
                          className={`text-xs mt-0.5 transition-all ${
                            isMeaningVisible
                              ? 'text-[var(--text-secondary)]'
                              : 'text-[var(--text-secondary)] opacity-75 italic'
                          }`}
                        >
                          {isMeaningVisible ? item.tr : 'Görmek için dokun'}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(item.en);
                      }}
                      aria-label={`${item.en} sesli oku`}
                      title="Sesli oku"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent)] hover:bg-black/5 dark:hover:bg-white/10 shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Pagination Footer */}
            {filteredWords.length > PAGE_SIZE && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--glass-border-outer)]">
                <div className="flex items-center gap-1.5">
                  {!showAll &&
                    Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg text-xs font-math font-semibold tabular-nums transition-colors ${
                          safePage === p
                            ? 'accent-bg'
                            : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold accent-soft-bg whitespace-nowrap"
                >
                  {showAll
                    ? `Sayfalı Görünüm (${PAGE_SIZE} kelime)`
                    : `Tümünü Göster (${filteredWords.length})`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
