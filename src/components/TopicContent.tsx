import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  ClipboardList,
  FileDown,
  FunctionSquare,
  KeyRound,
  Lightbulb,
  Loader2,
  NotebookPen,
  PenTool,
  Play,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import { SuccessStats, getSubjectInfo } from '../data/curriculum';
import { QuizScoreRecord, SubjectId, TopicUnit } from '../types/curriculum';
import { exportTopicToPdf } from '../utils/pdfExport';
import { EnglishVocabSection } from './EnglishVocabSection';
import { TopicDiagram } from './TopicDiagrams';

interface TopicContentProps {
  topic: TopicUnit;
  subjectUnits: TopicUnit[];
  isCompleted: boolean;
  isFavorite: boolean;
  personalNote: string;
  lastQuizScore?: QuizScoreRecord;
  subjectStats: SuccessStats;
  accentHex?: string;
  studentName?: string;
  onToggleComplete: (topicId: string) => void;
  onToggleFavorite: (topicId: string) => void;
  onSaveNote: (topicId: string, text: string) => void;
  onStartTopicQuiz: (topic: TopicUnit) => void;
  onStartVocabQuiz: (topic: TopicUnit) => void;
  onStartFullVocabMarathon: (topic: TopicUnit) => void;
  onStartMixedQuiz: (subjectId: SubjectId) => void;
  onSelectTopic: (topic: TopicUnit) => void;
  onOpenUnitDrawer: () => void;
  onOpenWhiteboard: () => void;
  onGoHome: () => void;
}

export const TopicContent: React.FC<TopicContentProps> = ({
  topic,
  subjectUnits,
  isCompleted,
  isFavorite,
  personalNote,
  lastQuizScore,
  subjectStats,
  accentHex,
  studentName,
  onToggleComplete,
  onToggleFavorite,
  onSaveNote,
  onStartTopicQuiz,
  onStartVocabQuiz,
  onStartFullVocabMarathon,
  onStartMixedQuiz,
  onSelectTopic,
  onOpenUnitDrawer,
  onOpenWhiteboard,
  onGoHome,
}) => {
  const [noteDrawerOpen, setNoteDrawerOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState(personalNote);
  const [noteSavedToast, setNoteSavedToast] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const diagramContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setNoteDraft(personalNote);
    setNoteSavedToast(false);
  }, [topic.id, personalNote]);

  const subject = getSubjectInfo(topic.subjectId);
  const currentIdx = subjectUnits.findIndex((u) => u.id === topic.id);
  const prevTopic = currentIdx > 0 ? subjectUnits[currentIdx - 1] : null;
  const nextTopic =
    currentIdx >= 0 && currentIdx < subjectUnits.length - 1 ? subjectUnits[currentIdx + 1] : null;

  const handleSaveNote = () => {
    onSaveNote(topic.id, noteDraft);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2000);
  };

  const handleDownloadPdf = async () => {
    if (pdfDownloading) return;
    setPdfDownloading(true);
    try {
      const svgEl = diagramContainerRef.current?.querySelector('svg') ?? null;
      await exportTopicToPdf({
        topic,
        subjectName: subject.shortName,
        accentHex: accentHex ?? subject.badgeColor,
        studentName,
        personalNote: noteDraft || personalNote,
        diagramSvgEl: svgEl,
      });
    } finally {
      setPdfDownloading(false);
    }
  };

  return (
    <article className="w-full space-y-6 sm:space-y-7">
      {/* Mobile Quick Unit Switcher Bar */}
      <div className="lg:hidden flex items-center justify-between gap-3 rounded-2xl liquid-glass px-3.5 py-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-medium text-[var(--text-secondary)]">
            {subject.shortName} · Ünite {topic.unitNumber}/{subjectUnits.length}
          </div>
          <div className="text-xs font-bold text-[var(--text-primary)] truncate">
            {topic.unitTitle}
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenUnitDrawer}
          className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold accent-soft-bg shrink-0 whitespace-nowrap"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filtreler</span>
        </button>
      </div>

      {/* Breadcrumb */}
      <nav
        aria-label="İçerik yolu"
        className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]"
      >
        <button
          type="button"
          onClick={onGoHome}
          className="hover:text-[var(--accent-text)] transition-colors font-medium"
        >
          Tüm Dersler
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[var(--text-primary)]">{subject.shortName}</span>
        <span aria-hidden="true">/</span>
        <span className="font-semibold accent-text">{topic.unitTitle}</span>
      </nav>

      {/* Topic Hero Header & Action Buttons */}
      <header data-tour="lessons" className="rounded-3xl liquid-glass p-5 sm:p-7 space-y-5">
        <div className="space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">
              {topic.unitTitle}
            </span>
            <span aria-hidden="true">·</span>
            <span>{subject.name}</span>
            {lastQuizScore && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  Ünite Skoru: {lastQuizScore.score}/{lastQuizScore.total} (%
                  {Math.round((lastQuizScore.score / Math.max(1, lastQuizScore.total)) * 100)})
                </span>
              </>
            )}
            {subjectStats.averagePct !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold accent-text tabular-nums">
                  {subject.shortName} Ortalaması: %{subjectStats.averagePct} (
                  {subjectStats.correct}/{subjectStats.total})
                </span>
              </>
            )}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
            {topic.topicTitle}
          </h1>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-5xl">
            {topic.summary}
          </p>
        </div>

        {/* Hatırla / Altın Anahtar Frosted Callout inside Hero */}
        <div className="rounded-2xl liquid-glass-subtle p-4 flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl accent-soft-bg glass-icon-box flex items-center justify-center shrink-0">
            <KeyRound className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <h2 className="text-xs sm:text-sm font-bold accent-text">Hatırla · Altın Anahtar</h2>
            <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
              {topic.goldenKey}
            </p>
          </div>
        </div>

        {/* Action Bar (44px+ Mobile Touch Targets) */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onToggleComplete(topic.id)}
            className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
              isCompleted
                ? 'accent-bg border-transparent shadow-sm'
                : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
            }`}
          >
            {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            <span>{isCompleted ? 'Konu Tamamlandı' : 'Tamamlandı İşaretle'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(topic.id)}
            className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
              isFavorite
                ? 'accent-bg border-transparent shadow-sm'
                : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
            }`}
          >
            {isFavorite ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            <span>{isFavorite ? 'Favorilerde' : 'Favoriye Ekle'}</span>
          </button>

          <button
            type="button"
            onClick={() => setNoteDrawerOpen((v) => !v)}
            className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
              noteDrawerOpen || personalNote.trim()
                ? 'accent-bg border-transparent shadow-sm'
                : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
            }`}
          >
            <NotebookPen className="w-4 h-4" />
            <span>{personalNote.trim() ? 'Notumu Düzenle' : 'Not Ekle'}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleDownloadPdf()}
            disabled={pdfDownloading}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold accent-soft-bg border border-[var(--accent)]/35 hover:opacity-95 transition-opacity whitespace-nowrap disabled:opacity-60"
          >
            {pdfDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <FileDown className="w-4 h-4" />
            )}
            <span>{pdfDownloading ? 'PDF Hazırlanıyor...' : 'PDF Olarak İndir'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenWhiteboard}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
          >
            <PenTool className="w-4 h-4 accent-text" />
            <span>Tahta Modu</span>
          </button>
        </div>

        {/* Inline Personal Note Editor */}
        {noteDrawerOpen && (
          <div className="rounded-2xl liquid-glass-subtle p-4 space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="personal-note-box"
                className="text-xs font-semibold text-[var(--text-primary)]"
              >
                Kişisel Çalışma Notun (Tarayıcında saklanır)
              </label>
              {noteSavedToast && (
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Kaydedildi!
                </span>
              )}
            </div>
            <textarea
              id="personal-note-box"
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Bu üniteyle ilgili kendi hatırlatmalarını, formül kısayollarını veya dikkat etmen gereken noktaları buraya yaz..."
              className="w-full rounded-xl border border-[var(--glass-border-outer)] bg-white/70 dark:bg-slate-950/60 p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setNoteDrawerOpen(false)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-medium text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10"
              >
                Kapat
              </button>
              <button
                type="button"
                onClick={handleSaveNote}
                className="min-h-[40px] px-4 py-1.5 rounded-xl text-xs font-semibold accent-bg hover:opacity-95"
              >
                Notu Kaydet
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Temel Kavramlar & Alt Başlıklar */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
            Temel Kavramlar ve Konu Anlatımı
          </h2>
          <span className="text-xs text-[var(--text-secondary)]">
            {topic.keywords.slice(0, 5).join(' · ')}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-stretch">
          {topic.concepts.map((concept, idx) => {
            const isOddLast =
              topic.concepts.length % 2 === 1 && idx === topic.concepts.length - 1;
            return (
              <div
                key={concept.title}
                className={`rounded-2xl liquid-glass perf-card p-4 sm:p-5 space-y-1.5 h-full ${
                  isOddLast ? 'lg:col-span-2' : ''
                }`}
              >
                <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {String(idx + 1).padStart(2, '0')}. {concept.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {concept.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Özellikler, Formüller ve Kurallar Grid */}
      <section className="space-y-3.5">
        <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
          Özellikler, Formüller ve Kurallar
        </h2>
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            topic.rules.length === 4 ? '' : 'xl:grid-cols-3'
          } gap-3 sm:gap-3.5 items-stretch`}
        >
          {topic.rules.map((rule) => (
            <div
              key={rule.title}
              className="rounded-2xl liquid-glass perf-card p-4 flex items-start gap-3.5 hover:border-[var(--accent)]/50 transition-colors h-full"
            >
              <span className="w-10 h-10 rounded-xl accent-soft-bg flex items-center justify-center shrink-0 mt-0.5">
                <FunctionSquare className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <div className="min-w-0 space-y-1.5 flex-1">
                <div className="text-xs font-semibold text-[var(--text-secondary)] leading-snug">
                  {rule.title}
                </div>
                {rule.expression && (
                  <div className="font-math text-sm font-bold text-[var(--text-primary)] tabular-nums break-words leading-snug">
                    {rule.expression}
                  </div>
                )}
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {rule.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Çözümlü LGS Örneği */}
      <section className="rounded-2xl liquid-glass perf-card p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
          <Lightbulb className="w-4 h-4 accent-text" />
          <span>Çözümlü LGS Örneği</span>
        </div>
        <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">
          {topic.workedExample.question}
        </p>
        <div className="space-y-2 pt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
          {topic.workedExample.steps.map((step, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <span className="font-math font-bold accent-text tabular-nums w-6 shrink-0 text-right leading-relaxed">
                {i + 1}.
              </span>
              <span className="flex-1 min-w-0 leading-relaxed">{step}</span>
            </div>
          ))}
        </div>
        <div className="pt-2.5 border-t border-[var(--glass-border-outer)] text-xs sm:text-sm">
          <span className="font-semibold text-[var(--text-secondary)]">Sonuç: </span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {topic.workedExample.answer}
          </span>
        </div>
      </section>

      {/* English Unit Vocabulary & 115-Question Quiz Section */}
      {topic.vocabulary && topic.vocabulary.length > 0 && (
        <EnglishVocabSection
          topic={topic}
          accentHex={accentHex ?? subject.badgeColor}
          studentName={studentName}
          onStartVocabQuiz={onStartVocabQuiz}
          onStartFullVocabMarathon={onStartFullVocabMarathon}
        />
      )}

      {/* Custom Code-Drawn SVG Visual Diagram Card */}
      <div ref={diagramContainerRef} className="perf-card">
        <TopicDiagram type={topic.diagramType} caption={topic.diagramCaption} />
      </div>

      {/* Prominent Liquid Glass CTA Card: Öğrendiklerini Test Et! — Teste Başla -> */}
      <section
        className="rounded-3xl liquid-glass-elevated perf-card p-5 sm:p-6 ambient-accent-glow flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sm:gap-5 border-[var(--accent)]/40"
        style={{
          backgroundImage:
            'linear-gradient(135deg, var(--accent-soft), rgba(255,255,255,0.03) 65%)',
        }}
      >
        <div className="flex items-start gap-3.5">
          <span className="w-11 h-11 rounded-2xl accent-bg flex items-center justify-center shrink-0 shadow-sm">
            <ClipboardList className="w-5 h-5" />
          </span>
          <div className="space-y-1">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              Öğrendiklerini Test Et!
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {topic.unitTitle} için hazırlanmış {topic.questions.length} adet çözümlü LGS sorusuyla bilgini ölç.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <button
            type="button"
            data-tour="quiz-start"
            onClick={() => onStartTopicQuiz(topic)}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold accent-bg hover:opacity-95 transition-opacity shadow-sm whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Teste Başla →</span>
          </button>
          <button
            type="button"
            onClick={() => onStartMixedQuiz(topic.subjectId)}
            className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Karışık {subject.shortName} (15 Soru)</span>
          </button>
        </div>
      </section>

      {/* Prev / Next Topic Footer Navigation (Mobile Full-Width Stack) */}
      <footer className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => onSelectTopic(prevTopic)}
            className="min-h-[56px] inline-flex items-center gap-3 px-4 py-3 rounded-2xl liquid-glass text-left hover:border-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-[var(--text-secondary)]" />
            <div className="min-w-0">
              <div className="text-[11px] text-[var(--text-secondary)]">Önceki Ünite</div>
              <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                {prevTopic.unitTitle}
              </div>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic(nextTopic)}
            className="min-h-[56px] inline-flex items-center justify-between sm:justify-end gap-3 px-4 py-3 rounded-2xl liquid-glass text-left sm:text-right hover:border-[var(--accent)] transition-colors"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-[var(--text-secondary)]">Sonraki Ünite</div>
              <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                {nextTopic.unitTitle}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0 text-[var(--text-secondary)]" />
          </button>
        )}
      </footer>
    </article>
  );
};
