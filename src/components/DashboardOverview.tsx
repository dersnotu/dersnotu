import React from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpenCheck,
  BookOpenText,
  Calculator,
  CheckCircle2,
  Gauge,
  GraduationCap,
  PenTool,
  Play,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  ALL_UNITS,
  getOverallSuccessStats,
  getSubjectInfo,
  getSubjectSuccessStats,
  getUnitsBySubject,
} from '../data/curriculum';
import { SUBJECTS } from '../data/subjects';
import { QuizScoreRecord, SubjectId, TopicUnit } from '../types/curriculum';
import { LgsExamSection } from '../types/pastExams';
import { SkillToolTabId } from './SkillsToolsHub';
import { SubjectIcon } from './SubjectIcons';

interface DashboardOverviewProps {
  completedTopicIds: string[];
  favoriteTopicIds: string[];
  quizScores: Record<string, QuizScoreRecord>;
  subjectMixedScores?: Partial<Record<SubjectId, QuizScoreRecord>>;
  generalMixedScore?: QuizScoreRecord;
  studentName?: string;
  onSelectSubject: (subject: SubjectId) => void;
  onSelectTopic: (topic: TopicUnit) => void;
  onStartMixedQuiz: (subjectId?: SubjectId) => void;
  onOpenWhiteboard: () => void;
  onOpenPastExams: (section?: LgsExamSection | 'all') => void;
  onOpenParagraphStation: (subtopicId?: string | null) => void;
  onOpenSkillsTools: (tab?: SkillToolTabId) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  completedTopicIds,
  favoriteTopicIds,
  quizScores,
  subjectMixedScores,
  generalMixedScore,
  studentName,
  onSelectSubject,
  onSelectTopic,
  onStartMixedQuiz,
  onOpenWhiteboard,
  onOpenPastExams,
  onOpenParagraphStation,
  onOpenSkillsTools,
}) => {
  const totalTopics = ALL_UNITS.length;
  const completedCount = completedTopicIds.length;
  const overallPct = Math.round((completedCount / Math.max(1, totalTopics)) * 100);

  const favoriteTopics = ALL_UNITS.filter((u) => favoriteTopicIds.includes(u.id));
  const overallStats = getOverallSuccessStats(quizScores, subjectMixedScores, generalMixedScore);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Summary Card */}
      <section className="rounded-3xl liquid-glass p-5 sm:p-7 lg:p-8 ambient-accent-glow">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-2.5 sm:space-y-3 max-w-4xl">
            <div className="text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]">
              8. Sınıf LGS Çalışma Merkezi · 6 Ana Ders · {totalTopics} Ünite ·{' '}
              {ALL_UNITS.reduce((a, b) => a + b.questions.length, 0)} Çözümlü Soru
            </div>
            <h1 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              {studentName?.trim()
                ? `Merhaba ${studentName.trim()}, Tüm LGS Konuları, Özgün Notlar ve Etkileşimli Quizler Tek Yerde`
                : 'Tüm LGS Konuları, Özgün Notlar ve Etkileşimli Quizler Tek Yerde'}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              İster ders bazında ünite özetlerini ve altın anahtar ipuçlarını incele, ister her konunun ardından 15
              soruluk çözümlü testlerle bilgini ölç.
            </p>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                data-tour="quiz-start"
                onClick={() => onStartMixedQuiz()}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold accent-bg hover:opacity-95 transition-opacity shadow-sm whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Genel Karma LGS Denemesi (15 Soru)</span>
              </button>
              <button
                type="button"
                onClick={onOpenWhiteboard}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
              >
                <PenTool className="w-4 h-4 accent-text" />
                <span>Tahta Modu</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl liquid-glass-subtle text-xs text-[var(--text-secondary)] tabular-nums">
              <span>
                Tamamlanan:{' '}
                <strong className="text-[var(--text-primary)]">
                  {completedCount}/{totalTopics}
                </strong>{' '}
                (%{overallPct})
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Başarı Ortalaması:{' '}
                <strong className="accent-text">
                  {overallStats.averagePct !== null ? `%${overallStats.averagePct}` : '—'}
                </strong>
                {overallStats.total > 0 && ` (${overallStats.correct}/${overallStats.total})`}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured LGS Çıkmış Sorular Section */}
      <section className="rounded-3xl liquid-glass p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-[var(--accent)]/30">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            LGS Çıkmış Sorular · 2021–2026 Hazır (540 Soru) · Yapay Zeka Çözümlü
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            LGS Çıkmış Sorular ve Adım Adım AI Çözümleri
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            2021’den 2026’ya kadar tüm yılların Sayısal (Matematik, Fen Bilimleri) ve Sözel (Türkçe,
            İnkılap, Din Kültürü, İngilizce) bölümlerinden toplam 540 özgün soruyu çöz, takıldığın
            her sorunun altında yapay zeka çözümünü incele.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenPastExams('all')}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold accent-bg shadow-sm whitespace-nowrap"
          >
            <BookOpenCheck className="w-4 h-4 shrink-0" />
            <span>LGS Çıkmış Sorular Çöz</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenPastExams('sayisal')}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
          >
            <span>Sayısal (40/Yıl)</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenPastExams('sozel')}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
          >
            <span>Sözel (50/Yıl)</span>
          </button>
        </div>
      </section>

      {/* Featured Paragraf Çözme İstasyonu & Beceri Araçları */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-3xl liquid-glass p-5 sm:p-6 flex flex-col justify-between gap-4 border border-[var(--accent)]/30">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold accent-text">
              <BookOpenText className="w-4 h-4 shrink-0" />
              <span>Türkçe · 4 Ana Grup · 20 Alt Konu · 1000+ Soru Kapasitesi</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              Paragraf Çözme İstasyonu
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              4 ana grup ve 20 alt konuya dengeli dağıtılmış 1.000 hazır LGS sorusu, metin üzerinde
              sarı/yeşil/mavi fosforlu kalemle işaretleme ve otomatik WPM okuma hızı ölçümü.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenParagraphStation()}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold accent-bg shadow-sm whitespace-nowrap"
            >
              <BookOpenText className="w-4 h-4 shrink-0" />
              <span>Paragraf İstasyonunu Aç</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenSkillsTools('speed-reading')}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <Gauge className="w-3.5 h-3.5 accent-text" />
              <span>Hızlı Okuma &amp; WPM</span>
            </button>
          </div>
        </section>

        <section className="rounded-3xl liquid-glass p-5 sm:p-6 flex flex-col justify-between gap-4 border border-[var(--glass-border-outer)]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold accent-text">
              <Wrench className="w-4 h-4 shrink-0" />
              <span>3 Etkileşimli LGS Beceri &amp; Takip Aracı</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              Beceri &amp; Araçlar Merkezi
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              MEB uyumlu karne &amp; sınav hedefi hesaplayıcı, yazılı konu kontrolü, LGS net takibi ve tam hikayeli hızlı okuma.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { id: 'grade-tracker', label: 'Not & Hedef Takibi', icon: GraduationCap },
                { id: 'lgs-calculator', label: 'LGS Puan / Net', icon: Calculator },
                { id: 'speed-reading', label: 'Hızlı Okuma', icon: Gauge },
                { id: 'wrong-notebook', label: 'Yanlış Defteri', icon: BookmarkCheck },
              ] as Array<{
                id: SkillToolTabId;
                label: string;
                icon: React.FC<{ className?: string }>;
              }>
            ).map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onOpenSkillsTools(tool.id)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors truncate"
                >
                  <Icon className="w-3.5 h-3.5 accent-text shrink-0" />
                  <span className="truncate">{tool.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* 6 Subject Cards Grid */}
      <section data-tour="lessons" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
            Dersler ve Başarı Ortalamaları
          </h2>
          <span className="text-xs text-[var(--text-secondary)]">
            Çalışmaya başlamak için bir ders seç
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
          {SUBJECTS.map((subject) => {
            const subjectUnits = getUnitsBySubject(subject.id);
            const doneInSubject = subjectUnits.filter((u) => completedTopicIds.includes(u.id)).length;
            const pct = Math.round((doneInSubject / Math.max(1, subjectUnits.length)) * 100);
            const questionCount = subjectUnits.reduce((sum, u) => sum + u.questions.length, 0);
            const subjStats = getSubjectSuccessStats(subject.id, quizScores, subjectMixedScores);

            return (
              <div
                key={subject.id}
                className="rounded-2xl liquid-glass perf-card p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent)] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 glass-icon-box"
                        style={{
                          backgroundColor: `${subject.badgeColor}22`,
                          color: subject.badgeColor,
                          boxShadow: `0 4px 14px -4px ${subject.badgeColor}45`,
                        }}
                      >
                        <SubjectIcon subjectId={subject.id} className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-[var(--text-primary)] leading-snug">
                          {subject.shortName}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                          {subject.unitCount} Ünite · {questionCount} Soru
                        </p>
                      </div>
                    </div>

                    {subjStats.averagePct !== null && (
                      <div className="text-right shrink-0 tabular-nums">
                        <div className="text-[10px] font-medium text-[var(--text-secondary)]">
                          Ortalama
                        </div>
                        <div className="text-sm font-bold accent-text">
                          %{subjStats.averagePct}
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {subject.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2.5 border-t border-[var(--glass-border-outer)]">
                  {/* Ders Başarı Ortalaması */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs tabular-nums gap-2">
                      <span className="text-[var(--text-secondary)]">Ders Başarı Ortalaması</span>
                      <span className="font-semibold text-[var(--text-primary)] text-right">
                        {subjStats.averagePct !== null
                          ? `%${subjStats.averagePct} (${subjStats.correct}/${subjStats.total} doğru)`
                          : 'Henüz test çözülmedi'}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full accent-bg transition-all duration-300"
                        style={{ width: `${subjStats.averagePct ?? 0}%` }}
                      />
                    </div>
                  </div>

                  {/* Ünite İlerlemesi */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="text-[var(--text-secondary)]">Ünite İlerlemesi</span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {doneInSubject} / {subjectUnits.length} (%{pct})
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full accent-bg transition-all duration-300 opacity-85"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onSelectSubject(subject.id)}
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                    >
                      <span>Notlara Git</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartMixedQuiz(subject.id)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold accent-soft-bg hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Karma Test (15)</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bookmarked / Favorite Topics */}
      {favoriteTopics.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 accent-text" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Favorilere Eklediğin Konular
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {favoriteTopics.map((topic) => {
              const subj = getSubjectInfo(topic.subjectId);
              const done = completedTopicIds.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onSelectTopic(topic)}
                  className="min-h-[60px] text-left rounded-2xl liquid-glass perf-card p-4 hover:border-[var(--accent)] transition-colors flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                      {subj.shortName} · {topic.unitTitle}
                    </div>
                    <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {topic.topicTitle}
                    </div>
                  </div>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />}
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
