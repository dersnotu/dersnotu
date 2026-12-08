import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Calculator, Info, Plus, TrendingUp, Trash2 } from 'lucide-react';
import { MockExamRecord } from '../../types/paragraph';
import {
  PARAGRAPH_DB_UPDATED_EVENT,
  deleteMockExam,
  getAllMockExams,
  saveMockExam,
} from '../../utils/paragraphDb';

const SUBJECT_DEFS = [
  { key: 'turkce', label: 'Türkçe', maxQ: 20, weight: 4, color: '#3b82f6' },
  { key: 'matematik', label: 'Matematik', maxQ: 20, weight: 4, color: '#f59e0b' },
  { key: 'fen', label: 'Fen Bilimleri', maxQ: 20, weight: 4, color: '#10b981' },
  { key: 'inkilap', label: 'T.C. İnkılap Tarihi', maxQ: 10, weight: 1, color: '#8b5cf6' },
  { key: 'din', label: 'Din Kültürü', maxQ: 10, weight: 1, color: '#06b6d4' },
  { key: 'ingilizce', label: 'Yabancı Dil (İngilizce)', maxQ: 10, weight: 1, color: '#ec4899' },
] as const;

type SubjectKey = (typeof SUBJECT_DEFS)[number]['key'];

function calcSubjectNet(correct: number, wrong: number, maxQ: number): number {
  const c = Math.max(0, Math.min(maxQ, correct));
  const w = Math.max(0, Math.min(maxQ - c, wrong));
  return Math.max(0, Number((c - w / 3).toFixed(2)));
}

function estimateLgsScoreAndPercentile(nets: Record<SubjectKey, number>) {
  // Weighted LGS approximation anchored between 100 and 500 points (max weighted sum = 20*4*3 + 10*1*3 = 270)
  const weightedSum = SUBJECT_DEFS.reduce((acc, s) => acc + nets[s.key] * s.weight, 0);
  const rawScore = 100 + (weightedSum / 270) * 400;
  const estimatedScore = Math.max(100, Math.min(500, Number(rawScore.toFixed(2))));

  // Approximate percentile curve based on typical MEB LGS distributions
  let percentile = 95;
  if (estimatedScore >= 485) percentile = 0.2;
  else if (estimatedScore >= 470) percentile = 0.8;
  else if (estimatedScore >= 450) percentile = 2.4;
  else if (estimatedScore >= 430) percentile = 4.9;
  else if (estimatedScore >= 400) percentile = 9.5;
  else if (estimatedScore >= 360) percentile = 18.0;
  else if (estimatedScore >= 320) percentile = 31.0;
  else if (estimatedScore >= 260) percentile = 54.0;
  else percentile = Math.min(98, Number((100 - ((estimatedScore - 100) / 400) * 90).toFixed(1)));

  return { estimatedScore, estimatedPercentile: percentile };
}

export const LgsScoreCalculatorView: React.FC = () => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [scores, setScores] = useState<
    Record<SubjectKey, { correct: number; wrong: number }>
  >({
    turkce: { correct: 17, wrong: 2 },
    matematik: { correct: 15, wrong: 3 },
    fen: { correct: 16, wrong: 2 },
    inkilap: { correct: 9, wrong: 1 },
    din: { correct: 9, wrong: 0 },
    ingilizce: { correct: 9, wrong: 1 },
  });

  const [savedExams, setSavedExams] = useState<MockExamRecord[]>([]);
  const [saveToast, setSaveToast] = useState(false);

  const loadExams = useCallback(async () => {
    const items = await getAllMockExams();
    setSavedExams(items);
  }, []);

  useEffect(() => {
    void loadExams();
    const onUpdated = () => void loadExams();
    window.addEventListener(PARAGRAPH_DB_UPDATED_EVENT, onUpdated);
    return () => window.removeEventListener(PARAGRAPH_DB_UPDATED_EVENT, onUpdated);
  }, [loadExams]);

  const nets = useMemo(() => {
    const out = {} as Record<SubjectKey, number>;
    for (const s of SUBJECT_DEFS) {
      out[s.key] = calcSubjectNet(scores[s.key].correct, scores[s.key].wrong, s.maxQ);
    }
    return out;
  }, [scores]);

  const totalNet = useMemo(
    () => Number(Object.values(nets).reduce((a, b) => a + b, 0).toFixed(2)),
    [nets]
  );

  const { estimatedScore, estimatedPercentile } = useMemo(
    () => estimateLgsScoreAndPercentile(nets),
    [nets]
  );

  const handleUpdateScore = (
    key: SubjectKey,
    field: 'correct' | 'wrong',
    val: number,
    maxQ: number
  ) => {
    const clean = Math.max(0, Math.min(maxQ, Math.floor(Number(val) || 0)));
    setScores((prev) => {
      const other = field === 'correct' ? prev[key].wrong : prev[key].correct;
      const clampedOther = Math.min(other, maxQ - clean);
      return {
        ...prev,
        [key]: {
          correct: field === 'correct' ? clean : clampedOther,
          wrong: field === 'wrong' ? clean : clampedOther,
        },
      };
    });
  };

  const handleSaveExam = async (e: React.FormEvent) => {
    e.preventDefault();
    const record: MockExamRecord = {
      id: `exam-${Date.now()}`,
      title: title.trim() || `Deneme Sınavı (${date})`,
      date,
      subjects: { ...scores },
      totalNet,
      estimatedScore,
      estimatedPercentile,
    };
    await saveMockExam(record);
    await loadExams();
    setTitle('');
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  const handleDeleteExam = async (id: string) => {
    await deleteMockExam(id);
    await loadExams();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          LGS Net, Puan &amp; Yüzdelik Dilim Hesaplayıcı + Deneme Takibi
        </h2>
        <p className="text-xs text-[var(--text-secondary)]">
          6 derste 3 yanlış 1 doğruyu götürür (Doğru - Yanlış / 3). Denemelerini kaydet, gelişimini grafikte izle.
        </p>
      </div>

      {/* Calculator Inputs & Live Score Banner */}
      <form
        onSubmit={handleSaveExam}
        className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-5 border border-[var(--glass-border-outer)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {SUBJECT_DEFS.map((subj) => {
            const st = scores[subj.key];
            const net = nets[subj.key];
            return (
              <div
                key={subj.key}
                className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)] space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: subj.color }}
                    />
                    <span>
                      {subj.label} ({subj.maxQ})
                    </span>
                  </span>
                  <span className="font-extrabold accent-text tabular-nums">{net} Net</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-semibold text-[var(--text-secondary)] block mb-1">
                      Doğru
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={subj.maxQ}
                      value={st.correct}
                      onChange={(e) =>
                        handleUpdateScore(subj.key, 'correct', Number(e.target.value), subj.maxQ)
                      }
                      className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-[var(--text-secondary)] block mb-1">
                      Yanlış
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={subj.maxQ}
                      value={st.wrong}
                      onChange={(e) =>
                        handleUpdateScore(subj.key, 'wrong', Number(e.target.value), subj.maxQ)
                      }
                      className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)]">
            <div className="text-xs text-[var(--text-secondary)]">Toplam LGS Neti (90 Soru)</div>
            <div className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums mt-1">
              {totalNet} <span className="text-xs font-semibold">/ 90</span>
            </div>
          </div>

          <div className="rounded-2xl accent-soft-bg p-4 border border-[var(--accent)]/40">
            <div className="text-xs font-bold text-[var(--text-primary)]">
              Tahmini LGS Puanı (100–500)
            </div>
            <div className="text-2xl font-extrabold accent-text tabular-nums mt-1">
              {estimatedScore}
            </div>
          </div>

          <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)]">
            <div className="text-xs text-[var(--text-secondary)]">Tahmini Yüzdelik Dilim</div>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
              %{estimatedPercentile}
            </div>
          </div>
        </div>

        <div className="rounded-xl liquid-glass-subtle p-3 text-[11px] text-[var(--text-secondary)] flex items-start gap-2 border border-[var(--glass-border-outer)]">
          <Info className="w-4 h-4 accent-text shrink-0 mt-0.5" />
          <span>
            Not: Puan ve yüzdelik dilim MEB katsayılarına dayalı yaklaşımdır; resmi yerleştirme
            sonuçları her yılın sınav ortalaması ve standart sapmasına göre farklılık gösterebilir.
          </span>
        </div>

        {/* Save Exam Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2 border-t border-[var(--glass-border-outer)]">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Deneme Adı (ör. Türkiye Geneli Deneme 4)"
            className="flex-1 h-10 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs text-[var(--text-primary)]"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-10 px-3 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs font-semibold text-[var(--text-primary)]"
          />
          <button
            type="submit"
            className="min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl text-xs font-bold accent-bg shadow-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>{saveToast ? 'Kaydedildi ✓' : 'Denemeyi Kaydet'}</span>
          </button>
        </div>
      </form>

      {/* Progress SVG Chart & History */}
      {savedExams.length > 0 && (
        <div className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-4 border border-[var(--glass-border-outer)]">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 accent-text" />
            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
              Deneme Gelişim Grafiği ({savedExams.length} Deneme)
            </h3>
          </div>

          <svg viewBox="0 0 560 190" className="w-full h-auto" role="img" aria-label="Deneme Net Gelişimi">
            {[0, 30, 60, 90].map((v) => {
              const y = 150 - (v / 90) * 125;
              return (
                <g key={v}>
                  <line
                    x1={38}
                    x2={540}
                    y1={y}
                    y2={y}
                    stroke="currentColor"
                    strokeOpacity={0.12}
                    strokeDasharray="3 3"
                  />
                  <text x={30} y={y + 3} textAnchor="end" fontSize="10" fill="currentColor" opacity={0.7}>
                    {v}
                  </text>
                </g>
              );
            })}

            {savedExams.length > 1 && (
              <polyline
                fill="none"
                stroke="var(--accent)"
                strokeWidth={2.5}
                points={savedExams
                  .map((ex, i) => {
                    const x = 55 + (i * 470) / Math.max(1, savedExams.length - 1);
                    const y = 150 - (ex.totalNet / 90) * 125;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
            )}

            {savedExams.map((ex, i) => {
              const x =
                savedExams.length === 1
                  ? 290
                  : 55 + (i * 470) / Math.max(1, savedExams.length - 1);
              const y = 150 - (ex.totalNet / 90) * 125;
              return (
                <g key={ex.id}>
                  <circle cx={x} cy={y} r={5} fill="var(--accent)" />
                  <text x={x} y={y - 9} textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">
                    {ex.totalNet}
                  </text>
                  <text x={x} y={172} textAnchor="middle" fontSize="9" fill="currentColor" opacity={0.8}>
                    {ex.title.length > 12 ? `${ex.title.slice(0, 11)}…` : ex.title}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="space-y-2">
            {savedExams
              .slice()
              .reverse()
              .map((ex) => (
                <div
                  key={ex.id}
                  className="rounded-2xl liquid-glass-subtle p-3.5 border border-[var(--glass-border-outer)] flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">{ex.title}</div>
                    <div className="text-[11px] text-[var(--text-secondary)]">{ex.date}</div>
                  </div>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="font-bold text-[var(--text-primary)]">{ex.totalNet} Net</span>
                    <span className="font-extrabold accent-text">{ex.estimatedScore} Puan</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      %{ex.estimatedPercentile}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleDeleteExam(ex.id)}
                      className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-rose-500"
                      title="Kaydı Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
