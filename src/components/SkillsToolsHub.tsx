import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookmarkCheck,
  Calculator,
  Gauge,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { SpeedReadingLab } from './tools/SpeedReadingLab';
import { WrongNotebookView } from './tools/WrongNotebookView';
import { LgsScoreCalculatorView } from './tools/LgsScoreCalculatorView';
import { GradeAndExamTrackerView } from './tools/GradeAndExamTrackerView';

export type SkillToolTabId =
  | 'speed-reading'
  | 'wrong-notebook'
  | 'lgs-calculator'
  | 'grade-tracker';

interface SkillsToolsHubProps {
  initialTab?: SkillToolTabId;
  initialNonce?: number;
  onGoHome: () => void;
}

const TABS: Array<{
  id: SkillToolTabId;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'grade-tracker', label: 'Not Takibi & Sınav Hedefleri', shortLabel: 'Not Takibi', icon: GraduationCap },
  { id: 'lgs-calculator', label: 'LGS Puan & Deneme Takibi', shortLabel: 'LGS Puan', icon: Calculator },
  { id: 'speed-reading', label: 'Hızlı Okuma & WPM', shortLabel: 'Hızlı Okuma', icon: Gauge },
  { id: 'wrong-notebook', label: 'Yanlış Defteri', shortLabel: 'Yanlış Defteri', icon: BookmarkCheck },
];

export const SkillsToolsHub: React.FC<SkillsToolsHubProps> = ({
  initialTab = 'grade-tracker',
  initialNonce,
  onGoHome,
}) => {
  const [activeTab, setActiveTab] = useState<SkillToolTabId>(initialTab);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab, initialNonce]);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <section className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-4 ambient-accent-glow">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Ana Sayfa</span>
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Sparkles className="w-6 h-6 accent-text shrink-0" />
              <span>Beceri &amp; Araçlar Merkezi</span>
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              MEB uyumlu karne &amp; sınav hedefi hesaplayıcı, yazılı konu kontrolü, LGS net takibi ve tam hikayeli hızlı okuma tek çatı altında.
            </p>
          </div>
        </div>

        {/* 4 Tool Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--glass-border-outer)]">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  active
                    ? 'accent-bg border-transparent shadow-sm'
                    : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? '' : 'accent-text'}`} />
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Tool View */}
      <div>
        {activeTab === 'grade-tracker' && <GradeAndExamTrackerView />}
        {activeTab === 'lgs-calculator' && <LgsScoreCalculatorView />}
        {activeTab === 'speed-reading' && <SpeedReadingLab />}
        {activeTab === 'wrong-notebook' && <WrongNotebookView />}
      </div>
    </div>
  );
};
