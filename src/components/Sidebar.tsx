import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BookmarkCheck,
  BookOpenCheck,
  BookOpenText,
  CalendarCheck,
  CheckCircle2,
  Filter,
  Rocket,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Wrench,
  X,
} from 'lucide-react';
import {
  getOverallSuccessStats,
  getSubjectInfo,
  getSubjectSuccessStats,
} from '../data/curriculum';
import { SUBJECTS } from '../data/subjects';
import { QuizScoreRecord, SubjectId, TopicUnit } from '../types/curriculum';
import { GlassCheckbox } from './GlassCheckbox';
import { GlassSelect, GlassSelectOption } from './GlassSelect';

export interface ConceptFilters {
  onlyIncomplete: boolean;
  onlyBookmarked: boolean;
  onlyWithNotes: boolean;
  keyword: string;
}

type UnitStatusFilter = 'all' | 'completed' | 'pending';

interface SidebarProps {
  activeSubject: SubjectId | 'all';
  onSelectSubject: (subject: SubjectId | 'all') => void;
  selectedTopicId: string | null;
  pastExamsOpen?: boolean;
  onOpenPastExams: () => void;
  studyScheduleOpen?: boolean;
  onOpenStudySchedule: () => void;
  paragraphStationOpen?: boolean;
  onOpenParagraphStation: () => void;
  skillsToolsOpen?: boolean;
  onOpenSkillsTools: () => void;
  units: TopicUnit[];
  completedTopicIds: string[];
  favoriteTopicIds: string[];
  personalNotes: Record<string, string>;
  quizScores: Record<string, QuizScoreRecord>;
  subjectMixedScores?: Partial<Record<SubjectId, QuizScoreRecord>>;
  generalMixedScore?: QuizScoreRecord;
  unitFilter: string;
  onUnitFilterChange: (unitId: string) => void;
  conceptFilters: ConceptFilters;
  onConceptFiltersChange: (next: ConceptFilters) => void;
  onSelectTopic: (topic: TopicUnit) => void;
  dailyCompleted: number;
  dailyGoal: number;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSubject,
  onSelectSubject,
  selectedTopicId,
  pastExamsOpen,
  onOpenPastExams,
  studyScheduleOpen,
  onOpenStudySchedule,
  paragraphStationOpen,
  onOpenParagraphStation,
  skillsToolsOpen,
  onOpenSkillsTools,
  units,
  completedTopicIds,
  favoriteTopicIds,
  personalNotes,
  quizScores,
  subjectMixedScores,
  generalMixedScore,
  unitFilter,
  onUnitFilterChange,
  conceptFilters,
  onConceptFiltersChange,
  onSelectTopic,
  dailyCompleted,
  dailyGoal,
  isOpen,
  onClose,
}) => {
  const [unitSearch, setUnitSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<UnitStatusFilter>('all');
  const [subjectScopeFilter, setSubjectScopeFilter] = useState<SubjectId | 'all'>('all');

  const goalPct = Math.min(100, Math.round((dailyCompleted / Math.max(1, dailyGoal)) * 100));
  const effectiveSubjectFilter = activeSubject === 'all' ? subjectScopeFilter : 'all';

  const scopedUnits = !isOpen
    ? []
    : effectiveSubjectFilter === 'all'
    ? units
    : units.filter((u) => u.subjectId === effectiveSubjectFilter);

  const filteredUnits = !isOpen
    ? []
    : scopedUnits.filter((u) => {
        if (unitFilter !== 'all' && u.id !== unitFilter) return false;
        const isDone = completedTopicIds.includes(u.id);
        if (statusFilter === 'completed' && !isDone) return false;
        if (statusFilter === 'pending' && isDone) return false;
        if (conceptFilters.onlyIncomplete && isDone) return false;
        if (conceptFilters.onlyBookmarked && !favoriteTopicIds.includes(u.id)) return false;
        if (conceptFilters.onlyWithNotes && !personalNotes[u.id]?.trim()) return false;

        if (unitSearch.trim()) {
          const q = unitSearch.trim().toLocaleLowerCase('tr-TR');
          const subjName = getSubjectInfo(u.subjectId).shortName;
          const unitHay = `${u.unitNumber}. ünite ${u.unitTitle} ${u.topicTitle} ${subjName}`.toLocaleLowerCase('tr-TR');
          if (!unitHay.includes(q)) return false;
        }

        if (conceptFilters.keyword.trim()) {
          const q = conceptFilters.keyword.trim().toLocaleLowerCase('tr-TR');
          const hay = `${u.unitTitle} ${u.topicTitle} ${u.keywords.join(' ')} ${u.concepts
            .map((c) => c.title)
            .join(' ')}`.toLocaleLowerCase('tr-TR');
          if (!hay.includes(q)) return false;
        }
        return true;
      });

  const hasActiveFilters =
    unitFilter !== 'all' ||
    unitSearch.trim() !== '' ||
    statusFilter !== 'all' ||
    (activeSubject === 'all' && subjectScopeFilter !== 'all') ||
    conceptFilters.onlyIncomplete ||
    conceptFilters.onlyBookmarked ||
    conceptFilters.onlyWithNotes ||
    conceptFilters.keyword.trim() !== '';

  const resetAllFilters = () => {
    onUnitFilterChange('all');
    setUnitSearch('');
    setStatusFilter('all');
    setSubjectScopeFilter('all');
    onConceptFiltersChange({
      onlyIncomplete: false,
      onlyBookmarked: false,
      onlyWithNotes: false,
      keyword: '',
    });
  };

  const successStats =
    activeSubject !== 'all'
      ? getSubjectSuccessStats(activeSubject, quizScores, subjectMixedScores)
      : getOverallSuccessStats(quizScores, subjectMixedScores, generalMixedScore);

  const activeSubjectInfo = activeSubject !== 'all' ? getSubjectInfo(activeSubject) : null;

  const subjectOptions: GlassSelectOption[] = useMemo(
    () => [
      { value: 'all', label: 'Ders: Tüm Dersler', meta: `${units.length}` },
      ...SUBJECTS.map((subj) => ({
        value: subj.id,
        label: subj.shortName,
        meta: `${subj.unitCount} Ünite`,
      })),
    ],
    [units.length]
  );

  const unitQuickOptions: GlassSelectOption[] = useMemo(
    () => [
      { value: 'all', label: `Tüm Üniteler (${scopedUnits.length})` },
      ...scopedUnits.map((u) => ({
        value: u.id,
        label: u.unitTitle,
        subtitle:
          activeSubject === 'all' && effectiveSubjectFilter === 'all'
            ? getSubjectInfo(u.subjectId).shortName
            : undefined,
        meta: `${u.questions.length} soru`,
      })),
    ],
    [scopedUnits, activeSubject, effectiveSubjectFilter]
  );

  const renderSidebarContent = () => (
    <div className="flex flex-col gap-5 p-4 flex-1 min-h-0 overflow-y-auto">
      {/* Gelişmiş Ünite Filtresi */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 accent-text" />
            <span className="text-xs font-semibold text-[var(--text-primary)]">
              Ünite Filtresi
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-medium text-[var(--text-secondary)] tabular-nums">
              {filteredUnits.length}/{scopedUnits.length}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                title="Filtreleri sıfırla"
                className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Sol paneli kapat"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2026 LGS Çıkmış Sorular Hızlı Erişim */}
        <button
          type="button"
          onClick={() => {
            onOpenPastExams();
            onClose();
          }}
          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 transition-colors whitespace-nowrap ${
            pastExamsOpen
              ? 'accent-bg border-transparent shadow-sm'
              : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <BookOpenCheck className="w-4 h-4 shrink-0" />
            <span>LGS Çıkmış Sorular</span>
          </span>
          <span className={`text-[10px] tabular-nums ${pastExamsOpen ? 'opacity-90' : 'text-[var(--text-secondary)]'}`}>
            2021–2026 · 540 Soru
          </span>
        </button>

        {/* Ders Programı Hızlı Erişim */}
        <button
          type="button"
          data-tour="sidebar-study-schedule"
          onClick={() => {
            onOpenStudySchedule?.();
            onClose();
          }}
          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 transition-colors whitespace-nowrap ${
            studyScheduleOpen
              ? 'accent-bg border-transparent shadow-sm'
              : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>Ders Programı</span>
          </span>
          <span className={`text-[10px] tabular-nums ${studyScheduleOpen ? 'opacity-90' : 'text-[var(--text-secondary)]'}`}>
            Haftalık Plan
          </span>
        </button>

        {/* Paragraf Çözme İstasyonu Hızlı Erişim */}
        <button
          type="button"
          onClick={() => {
            onOpenParagraphStation();
            onClose();
          }}
          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 transition-colors whitespace-nowrap ${
            paragraphStationOpen
              ? 'accent-bg border-transparent shadow-sm'
              : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <BookOpenText className="w-4 h-4 shrink-0" />
            <span>Paragraf İstasyonu</span>
          </span>
          <span className={`text-[10px] tabular-nums ${paragraphStationOpen ? 'opacity-90' : 'text-[var(--text-secondary)]'}`}>
            1000+ Soru
          </span>
        </button>

        {/* Beceri & Araçlar Merkezi Hızlı Erişim */}
        <button
          type="button"
          onClick={() => {
            onOpenSkillsTools();
            onClose();
          }}
          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 transition-colors whitespace-nowrap ${
            skillsToolsOpen
              ? 'accent-bg border-transparent shadow-sm'
              : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Wrench className="w-4 h-4 shrink-0" />
            <span>Beceri &amp; Araçlar</span>
          </span>
          <span className={`text-[10px] tabular-nums ${skillsToolsOpen ? 'opacity-90' : 'text-[var(--text-secondary)]'}`}>
            4 Modül
          </span>
        </button>

        {/* Ders Seçici (Üst ders çubuğu kaldırıldığı için her zaman erişilebilir) */}
        <GlassSelect
          ariaLabel="Ders seç"
          value={activeSubject === 'all' ? subjectScopeFilter : activeSubject}
          options={subjectOptions}
          onChange={(nextVal) => {
            const val = nextVal as SubjectId | 'all';
            setSubjectScopeFilter('all');
            onSelectSubject(val);
            onUnitFilterChange('all');
          }}
        />

        {/* Ünite Arama Kutusu */}
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-[var(--text-secondary)] opacity-75 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={unitSearch}
            onChange={(e) => setUnitSearch(e.target.value)}
            placeholder="Ünite adı veya no ara..."
            className="w-full h-10 pl-8.5 pr-8 rounded-xl text-xs liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
          />
          {unitSearch && (
            <button
              type="button"
              onClick={() => setUnitSearch('')}
              aria-label="Ünite aramasını temizle"
              className="absolute right-1.5 p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Durum Sekmeleri */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl liquid-glass-subtle">
          {(
            [
              { id: 'all', label: 'Tümü' },
              { id: 'pending', label: 'Kalanlar' },
              { id: 'completed', label: 'Bitenler' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`min-h-[34px] py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap ${
                statusFilter === tab.id
                  ? 'glass-active-pill shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Hızlı Ünite Açılır Listesi */}
        <GlassSelect
          id="unit-filter-select"
          ariaLabel="Hızlı ünite seçimi"
          value={unitFilter}
          options={unitQuickOptions}
          maxListHeightClass="max-h-64"
          onChange={(val) => {
            onUnitFilterChange(val);
            if (val !== 'all') {
              const found = scopedUnits.find((u) => u.id === val);
              if (found) onSelectTopic(found);
            }
          }}
        />

        {/* Tıklanabilir Ünite Listesi */}
        <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
          {filteredUnits.length > 0 ? (
            filteredUnits.map((unit) => {
              const isSelected = selectedTopicId === unit.id;
              const isDone = completedTopicIds.includes(unit.id);
              const isFav = favoriteTopicIds.includes(unit.id);
              const scoreRec = quizScores[unit.id];
              const scorePct = scoreRec
                ? Math.round((scoreRec.score / Math.max(1, scoreRec.total)) * 100)
                : null;
              const subjInfo = getSubjectInfo(unit.subjectId);

              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => {
                    onSelectTopic(unit);
                    onClose();
                  }}
                  className={`w-full min-h-[48px] text-left px-3 py-2.5 rounded-xl text-xs transition-all flex items-start justify-between gap-2 border ${
                    isSelected
                      ? 'accent-bg border-transparent font-semibold shadow-sm'
                      : 'border-transparent hover:border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:bg-white/50 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    {activeSubject === 'all' && effectiveSubjectFilter === 'all' && (
                      <div
                        className={`text-[10px] font-medium ${
                          isSelected ? 'opacity-85' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {subjInfo.shortName}
                      </div>
                    )}
                    <div className="line-clamp-2 leading-snug">{unit.unitTitle}</div>
                    <div
                      className={`text-[10px] tabular-nums ${
                        isSelected ? 'opacity-90' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {unit.questions.length} soru
                      {scorePct !== null && ` · Başarı %${scorePct}`}
                    </div>
                  </div>
                  <span className="flex items-center gap-1 shrink-0 mt-0.5">
                    {isFav && <BookmarkCheck className="w-3.5 h-3.5 opacity-85" />}
                    {isDone && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${isSelected ? 'opacity-95' : 'text-emerald-500'}`}
                      />
                    )}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="rounded-xl border border-dashed border-[var(--glass-border-outer)] p-3 text-center space-y-2">
              <p className="text-xs text-[var(--text-secondary)]">
                Filtreye uygun ünite bulunamadı.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-[11px] font-semibold accent-text hover:underline"
                >
                  Filtreleri Temizle
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <hr className="border-[var(--glass-border-outer)]" />

      {/* Kavram Filtresi */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
          <Filter className="w-3.5 h-3.5" />
          <span>Kavram Filtresi</span>
        </div>

        <input
          type="text"
          value={conceptFilters.keyword}
          onChange={(e) =>
            onConceptFiltersChange({ ...conceptFilters, keyword: e.target.value })
          }
          placeholder="Anahtar kavram süz..."
          className="w-full h-9 px-3 rounded-xl text-xs liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
        />

        <div className="space-y-1.5">
          <GlassCheckbox
            checked={conceptFilters.onlyBookmarked}
            onChange={(checked) =>
              onConceptFiltersChange({ ...conceptFilters, onlyBookmarked: checked })
            }
            label="Favori konularım"
          />
          <GlassCheckbox
            checked={conceptFilters.onlyWithNotes}
            onChange={(checked) =>
              onConceptFiltersChange({ ...conceptFilters, onlyWithNotes: checked })
            }
            label="Not eklediklerim"
          />
        </div>
      </div>

      {/* Alt Özet Kartları: Ders Başarı Ortalaması & Günlük Hedefin */}
      <div className="mt-auto space-y-3">
        <div className="rounded-2xl liquid-glass p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs gap-2">
            <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 accent-text shrink-0" />
              <span>
                {activeSubjectInfo ? `${activeSubjectInfo.shortName} Ortalaması` : 'Başarı Ortalaması'}
              </span>
            </span>
            <span className="font-bold accent-text tabular-nums">
              {successStats.averagePct !== null ? `%${successStats.averagePct}` : '—'}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full accent-bg transition-all duration-300"
              style={{ width: `${successStats.averagePct ?? 0}%` }}
            />
          </div>
          <p className="text-[11px] text-[var(--text-secondary)] tabular-nums">
            {successStats.total > 0
              ? `${successStats.correct} / ${successStats.total} doğru (${successStats.solvedTests} test)`
              : 'Doğru sayına göre ortalama için test çöz.'}
          </p>
        </div>

        <div className="rounded-2xl liquid-glass p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                Günlük Hedefin
              </div>
              <div className="text-xs font-bold accent-text tabular-nums">
                {dailyCompleted} / {dailyGoal} konu
              </div>
            </div>
            <span className="w-9 h-9 rounded-xl accent-soft-bg flex items-center justify-center shrink-0">
              <Rocket className="w-4 h-4" />
            </span>
          </div>
          <div className="h-2 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full accent-bg transition-all duration-300"
              style={{ width: `${goalPct}%` }}
            />
          </div>
          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
            {dailyCompleted >= dailyGoal
              ? 'Harika! Bugünkü çalışma hedefini tamamladın.'
              : `Hedefine ulaşmak için ${dailyGoal - dailyCompleted} konu daha tamamla.`}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-900/[0.04] dark:bg-black/20"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            data-tour="sidebar"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36, mass: 0.9 }}
            className="relative w-80 max-w-[88vw] rounded-r-3xl liquid-glass-panel h-full z-10 overflow-hidden flex flex-col shadow-2xl"
          >
            {renderSidebarContent()}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
