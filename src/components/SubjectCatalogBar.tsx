import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Layers,
  Play,
  RotateCcw,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { getSubjectInfo } from '../data/curriculum';
import { QuizScoreRecord, SubjectId, TopicUnit } from '../types/curriculum';

type SubjectFilterMode = 'all' | 'pending' | 'completed' | 'favorites' | 'notes';

interface SubjectCatalogBarProps {
  subjectId: SubjectId;
  units: TopicUnit[];
  selectedTopicId: string | null;
  completedTopicIds: string[];
  favoriteTopicIds: string[];
  personalNotes: Record<string, string>;
  quizScores: Record<string, QuizScoreRecord>;
  catalogViewOpen: boolean;
  onToggleCatalogView: (open: boolean) => void;
  onSelectTopic: (topic: TopicUnit) => void;
  onStartTopicQuiz: (topic: TopicUnit) => void;
}

export const SubjectCatalogBar: React.FC<SubjectCatalogBarProps> = ({
  subjectId,
  units,
  selectedTopicId,
  completedTopicIds,
  favoriteTopicIds,
  personalNotes,
  quizScores,
  catalogViewOpen,
  onToggleCatalogView,
  onSelectTopic,
  onStartTopicQuiz,
}) => {
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<SubjectFilterMode>('all');
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);

  const subject = getSubjectInfo(subjectId);

  const topKeywords = useMemo(() => {
    const counts = new Map<string, number>();
    for (const u of units) {
      for (const kw of u.keywords.slice(0, 4)) {
        counts.set(kw, (counts.get(kw) ?? 0) + 1);
      }
    }
    return Array.from(counts.keys()).slice(0, 10);
  }, [units]);

  const filteredUnits = useMemo(() => {
    return units.filter((u) => {
      const isDone = completedTopicIds.includes(u.id);
      const isFav = favoriteTopicIds.includes(u.id);
      const hasNote = Boolean(personalNotes[u.id]?.trim());

      if (filterMode === 'pending' && isDone) return false;
      if (filterMode === 'completed' && !isDone) return false;
      if (filterMode === 'favorites' && !isFav) return false;
      if (filterMode === 'notes' && !hasNote) return false;

      if (activeKeyword) {
        const hay = `${u.unitTitle} ${u.topicTitle} ${u.keywords.join(' ')} ${u.concepts
          .map((c) => c.title)
          .join(' ')}`.toLocaleLowerCase('tr-TR');
        if (!hay.includes(activeKeyword.toLocaleLowerCase('tr-TR'))) return false;
      }

      if (query.trim()) {
        const q = query.trim().toLocaleLowerCase('tr-TR');
        const hay = `${u.unitNumber}. ünite ${u.unitTitle} ${u.topicTitle} ${u.keywords.join(
          ' '
        )} ${u.concepts.map((c) => `${c.title} ${c.detail}`).join(' ')}`.toLocaleLowerCase(
          'tr-TR'
        );
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [units, completedTopicIds, favoriteTopicIds, personalNotes, filterMode, activeKeyword, query]);

  const hasFilters = query.trim() !== '' || filterMode !== 'all' || activeKeyword !== null;

  return (
    <section className="w-full mb-4 sm:mb-5">
      {/* Compact Seamless Toggle Row: Üniteler [arrow] */}
      <button
        type="button"
        onClick={() => onToggleCatalogView(!catalogViewOpen)}
        aria-expanded={catalogViewOpen}
        className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition-all border ${
          catalogViewOpen
            ? 'liquid-glass-elevated border-[var(--accent)]/45'
            : 'liquid-glass-subtle hover:border-[var(--accent)]/50'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 glass-icon-box"
            style={{
              backgroundColor: `${subject.badgeColor}20`,
              color: subject.badgeColor,
            }}
          >
            <Layers className="w-4 h-4" />
          </span>
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-display text-sm font-bold text-[var(--text-primary)]">
              Üniteler
            </span>
            <span className="text-xs text-[var(--text-secondary)] truncate tabular-nums">
              · {subject.shortName} ({units.length})
            </span>
          </div>
        </div>

        <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] shrink-0">
          <span className="hidden xs:inline">{catalogViewOpen ? 'Gizle' : 'Listeyi Aç'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1.4,0.36,1)] ${
              catalogViewOpen ? 'rotate-180 accent-text' : ''
            }`}
          />
        </span>
      </button>

      {/* Expandable Inline Units & Filters Dropdown */}
      <AnimatePresence initial={false}>
        {catalogViewOpen && (
          <motion.div
            key="units-dropdown-panel"
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-2.5 rounded-3xl liquid-glass p-4 sm:p-5 space-y-3.5">
              {/* Filter Controls Row */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-[var(--text-secondary)] opacity-75 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={`${subject.shortName} içinde ünite, konu veya kavram ara...`}
                    className="w-full h-10 pl-9 pr-8 rounded-xl text-xs liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Konu aramasını temizle"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl liquid-glass-subtle overflow-x-auto no-scrollbar">
                  {(
                    [
                      { id: 'all', label: 'Tümü' },
                      { id: 'pending', label: 'Kalan' },
                      { id: 'completed', label: 'Biten' },
                      { id: 'favorites', label: 'Favori' },
                      { id: 'notes', label: 'Notlu' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilterMode(tab.id)}
                      className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        filterMode === tab.id
                          ? 'glass-active-pill shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Concept Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] shrink-0 mr-1">
                  <Tag className="w-3 h-3" />
                  <span>Konular:</span>
                </span>
                {topKeywords.map((kw) => {
                  const isActive = activeKeyword === kw;
                  return (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setActiveKeyword(isActive ? null : kw)}
                      className={`min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'accent-bg'
                          : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {kw}
                    </button>
                  );
                })}
                {hasFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setFilterMode('all');
                      setActiveKeyword(null);
                    }}
                    className="min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold accent-text hover:underline shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Temizle</span>
                  </button>
                )}
              </div>

              {/* Filtered Units Grid */}
              <div className="pt-2 border-t border-[var(--glass-border-outer)]">
                {filteredUnits.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {filteredUnits.map((unit) => {
                      const isSelected = unit.id === selectedTopicId;
                      const isDone = completedTopicIds.includes(unit.id);
                      const isFav = favoriteTopicIds.includes(unit.id);
                      const scoreRec = quizScores[unit.id];
                      const scorePct = scoreRec
                        ? Math.round((scoreRec.score / Math.max(1, scoreRec.total)) * 100)
                        : null;

                      return (
                        <div
                          key={unit.id}
                          className={`rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all border ${
                            isSelected
                              ? 'liquid-glass-elevated border-[var(--accent)]/60 ambient-accent-glow'
                              : 'liquid-glass-subtle hover:border-[var(--accent)]/50'
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="text-[11px] font-semibold accent-text">
                                  {unit.unitTitle}
                                </div>
                                <h3 className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                                  {unit.topicTitle}
                                </h3>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {isFav && <Bookmark className="w-3.5 h-3.5 accent-text fill-current" />}
                                {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                              </div>
                            </div>

                            <div className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                              {unit.concepts.map((c) => c.title).join(' · ')}
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--glass-border-outer)]">
                            <span className="text-[11px] font-medium text-[var(--text-secondary)] tabular-nums">
                              {unit.questions.length} soru
                              {scorePct !== null ? ` · Başarı %${scorePct}` : ''}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onStartTopicQuiz(unit)}
                                className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold accent-soft-bg hover:opacity-90"
                              >
                                <Play className="w-3 h-3 fill-current" />
                                <span>Test</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectTopic(unit);
                                  onToggleCatalogView(false);
                                }}
                                className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-semibold accent-bg hover:opacity-95"
                              >
                                <span>Konuyu Aç</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-[var(--text-secondary)]">
                    Seçili filtrelere uygun ünite veya alt konu bulunamadı.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
