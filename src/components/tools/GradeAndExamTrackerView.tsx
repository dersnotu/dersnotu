import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  ListTodo,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  TrendingDown,
  TrendingUp,
  X,
  XCircle,
} from 'lucide-react';

export interface SubjectGradeRecord {
  id: string;
  name: string;
  hours: number;
  color: string;
  isSkillBased?: boolean; // Türkçe / İngilizce has listening & speaking
  // Skills component for exam 1
  written1Exam?: number | null;
  listening1?: number | null;
  speaking1?: number | null;
  // Standard exam 1 computed or input
  exam1: number | null;
  exam2: number | null;
  perf1: number | null;
  perf2: number | null;
}

export type TopicReadiness = 'ready' | 'unsure' | 'missing';

export interface SubjectChecklistTopic {
  id: string;
  name: string;
  unit: string;
  status: TopicReadiness;
}

const DEFAULT_SUBJECTS: SubjectGradeRecord[] = [
  {
    id: 'turkce',
    name: 'Türkçe',
    hours: 5,
    color: '#3b82f6',
    isSkillBased: true,
    written1Exam: null,
    listening1: null,
    speaking1: null,
    exam1: null,
    exam2: null,
    perf1: null,
    perf2: null,
  },
  {
    id: 'matematik',
    name: 'Matematik',
    hours: 5,
    color: '#f59e0b',
    exam1: null,
    exam2: null,
    perf1: null,
    perf2: null,
  },
  {
    id: 'fen',
    name: 'Fen Bilimleri',
    hours: 4,
    color: '#10b981',
    exam1: null,
    exam2: null,
    perf1: null,
    perf2: null,
  },
  {
    id: 'inkilap',
    name: 'T.C. İnkılap Tarihi',
    hours: 2,
    color: '#8b5cf6',
    exam1: null,
    exam2: null,
    perf1: null,
    perf2: null,
  },
  {
    id: 'din',
    name: 'Din Kültürü',
    hours: 2,
    color: '#06b6d4',
    exam1: null,
    exam2: null,
    perf1: null,
    perf2: null,
  },
  {
    id: 'ingilizce',
    name: 'Yabancı Dil (İngilizce)',
    hours: 4,
    color: '#ec4899',
    isSkillBased: true,
    written1Exam: null,
    listening1: null,
    speaking1: null,
    exam1: null,
    exam2: null,
    perf1: null,
    perf2: null,
  },
  {
    id: 'diger',
    name: 'Görsel / Müzik / Beden',
    hours: 6,
    color: '#64748b',
    exam1: null,
    exam2: null,
    perf1: null,
    perf2: null,
  },
];

const DEFAULT_TOPIC_CHECKLISTS: Record<string, SubjectChecklistTopic[]> = {
  turkce: [
    { id: 't1', name: 'Fiilimsiler (İsim-fiil, Sıfat-fiil, Zarf-fiil)', unit: '1. Ünite', status: 'ready' },
    { id: 't2', name: 'Sözcükte ve Söz Öbeklerinde Anlam', unit: '1. Ünite', status: 'ready' },
    { id: 't3', name: 'Cümlenin Ögeleri (Temel ve Yardımcı Ögeler)', unit: '2. Ünite', status: 'unsure' },
    { id: 't4', name: 'Metinde Ana Fikir ve Yardımcı Fikirler', unit: '2. Ünite', status: 'ready' },
    { id: 't5', name: 'Yazım Kuralları & Noktalama İşaretleri', unit: '3. Ünite', status: 'unsure' },
    { id: 't6', name: 'Cümle Türleri ve Anlatım Bozuklukları', unit: '4. Ünite', status: 'missing' },
  ],
  matematik: [
    { id: 'm1', name: 'Çarpanlar ve Katlar (EBOB - EKOK Problemleri)', unit: '1. Ünite', status: 'ready' },
    { id: 'm2', name: 'Üslü İfadeler ve Bilimsel Gösterim', unit: '1. Ünite', status: 'ready' },
    { id: 'm3', name: 'Kareköklü İfadelerde Çarpma, Bölme, Toplama', unit: '2. Ünite', status: 'unsure' },
    { id: 'm4', name: 'Veri Analizi (Daire, Çizgi ve Sütun Grafikleri)', unit: '2. Ünite', status: 'ready' },
    { id: 'm5', name: 'Basit Olayların Olma Olasılığı', unit: '3. Ünite', status: 'unsure' },
    { id: 'm6', name: 'Cebirsel İfadeler ve Özdeşlikler', unit: '3. Ünite', status: 'missing' },
  ],
  fen: [
    { id: 'f1', name: 'Mevsimlerin Oluşumu ve Eksen Eğikliği', unit: '1. Ünite', status: 'ready' },
    { id: 'f2', name: 'İklim ve Hava Hareketleri', unit: '1. Ünite', status: 'ready' },
    { id: 'f3', name: 'DNA ve Genetik Kod (Eşlenme, Nükleotidler)', unit: '2. Ünite', status: 'ready' },
    { id: 'f4', name: 'Kalıtım (Çaprazlamalar, Akraba Evliliği)', unit: '2. Ünite', status: 'unsure' },
    { id: 'f5', name: 'Mutasyon, Modifikasyon, Adaptasyon', unit: '2. Ünite', status: 'ready' },
    { id: 'f6', name: 'Katı, Sıvı ve Gaz Basıncı İlkeleri', unit: '3. Ünite', status: 'unsure' },
  ],
  inkilap: [
    { id: 'i1', name: 'Uyanan Avrupa ve Sarsılan Osmanlı', unit: '1. Ünite', status: 'ready' },
    { id: 'i2', name: 'Mustafa Kemal’in Öğrenim ve Askerlik Hayatı', unit: '1. Ünite', status: 'ready' },
    { id: 'i3', name: 'I. Dünya Savaşı ve Çanakkale Cephesi', unit: '2. Ünite', status: 'ready' },
    { id: 'i4', name: 'Mondros Ateşkesi ve İşgaller', unit: '2. Ünite', status: 'unsure' },
    { id: 'i5', name: 'Genelgeler ve Kongreler Dönemi', unit: '2. Ünite', status: 'unsure' },
  ],
  din: [
    { id: 'd1', name: 'Kader ve Kaza İnancı İlkeleri', unit: '1. Ünite', status: 'ready' },
    { id: 'd2', name: 'İnsanın İradesi ve Kader İlişkisi', unit: '1. Ünite', status: 'ready' },
    { id: 'd3', name: 'Zekât ve Sadaka İbadeti Oranları', unit: '2. Ünite', status: 'ready' },
    { id: 'd4', name: 'Din ve Hayat (Temel Hakların Korunması)', unit: '3. Ünite', status: 'unsure' },
  ],
  ingilizce: [
    { id: 'e1', name: 'Unit 1: Friendship (Accepting, Refusing, Inviting)', unit: 'Unit 1', status: 'ready' },
    { id: 'e2', name: 'Unit 2: Teen Life (Daily Routines, Preferences)', unit: 'Unit 2', status: 'ready' },
    { id: 'e3', name: 'Unit 3: In the Kitchen (Cooking Steps, Recipes)', unit: 'Unit 3', status: 'unsure' },
    { id: 'e4', name: 'Unit 4: On the Phone (Phone Conversations)', unit: 'Unit 4', status: 'unsure' },
    { id: 'e5', name: 'Unit 5: The Internet (Internet Safety & Terms)', unit: 'Unit 5', status: 'missing' },
  ],
};

const GRADES_STORAGE_KEY = 'dersnotu_school_grades_v2';
const CHECKLIST_STORAGE_KEY = 'dersnotu_exam_checklists_v2';

export const GradeAndExamTrackerView: React.FC = () => {
  const [subjects, setSubjects] = useState<SubjectGradeRecord[]>(() => {
    try {
      const saved = localStorage.getItem(GRADES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_SUBJECTS;
  });

  const [checklists, setChecklists] = useState<Record<string, SubjectChecklistTopic[]>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_TOPIC_CHECKLISTS;
  });

  // Target Calculator State
  const [targetType, setTargetType] = useState<'subject' | 'gpa'>('subject');
  const [targetSubjectId, setTargetSubjectId] = useState<string>('matematik');
  const [targetScore, setTargetScore] = useState<number>(85);
  const [targetGpa, setTargetGpa] = useState<number>(85);

  // Active section in view
  const [activeSection, setActiveSection] = useState<'calculator' | 'comparator' | 'checklist' | 'grades'>('calculator');

  // Checklist selected subject
  const [checklistSubjectId, setChecklistSubjectId] = useState<string>('matematik');
  const [newTopicName, setNewTopicName] = useState('');
  const [newTopicUnit, setNewTopicUnit] = useState('');

  // Persist grades
  useEffect(() => {
    try {
      localStorage.setItem(GRADES_STORAGE_KEY, JSON.stringify(subjects));
    } catch {}
  }, [subjects]);

  // Persist checklists
  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklists));
    } catch {}
  }, [checklists]);

  // Calculate subject average
  const calcSubjectAvg = (s: SubjectGradeRecord): { avg: number; count: number } => {
    const validScores: number[] = [];
    if (typeof s.exam1 === 'number') validScores.push(s.exam1);
    if (typeof s.exam2 === 'number') validScores.push(s.exam2);
    if (typeof s.perf1 === 'number') validScores.push(s.perf1);
    if (typeof s.perf2 === 'number') validScores.push(s.perf2);

    if (validScores.length === 0) return { avg: 0, count: 0 };
    const sum = validScores.reduce((a, b) => a + b, 0);
    return { avg: Number((sum / validScores.length).toFixed(2)), count: validScores.length };
  };

  // Overall Weighted GPA
  const overallStats = useMemo(() => {
    let totalWeighted = 0;
    let totalHours = 0;
    for (const s of subjects) {
      const { avg, count } = calcSubjectAvg(s);
      if (count > 0) {
        totalWeighted += avg * s.hours;
        totalHours += s.hours;
      }
    }
    const gpa = totalHours > 0 ? Number((totalWeighted / totalHours).toFixed(2)) : 0;
    let statusText = 'Normal';
    let badgeColor = 'text-slate-500';
    if (gpa >= 85) {
      statusText = '🏆 Takdir Belgesi';
      badgeColor = 'text-amber-500 dark:text-amber-400';
    } else if (gpa >= 70) {
      statusText = '🎖️ Teşekkür Belgesi';
      badgeColor = 'text-indigo-500 dark:text-indigo-400';
    } else if (gpa >= 50) {
      statusText = 'Geçer (Belgesiz)';
      badgeColor = 'text-emerald-500';
    } else if (gpa > 0) {
      statusText = 'Sorumlu / Kaldı';
      badgeColor = 'text-rose-500';
    }
    return { gpa, totalHours, statusText, badgeColor };
  }, [subjects]);

  // Update specific subject grade
  const handleUpdateGrade = (
    subjId: string,
    field: keyof SubjectGradeRecord,
    val: number | null
  ) => {
    const clampedVal = val === null ? null : Math.max(0, Math.min(100, Math.round(val)));
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== subjId) return s;
        const updated = { ...s, [field]: clampedVal };
        // If skill-based exam 1 updated, recalculate exam1
        if (
          s.isSkillBased &&
          (field === 'written1Exam' || field === 'listening1' || field === 'speaking1')
        ) {
          const w = typeof updated.written1Exam === 'number' ? updated.written1Exam : (updated.exam1 ?? 0);
          const l = typeof updated.listening1 === 'number' ? updated.listening1 : w;
          const sp = typeof updated.speaking1 === 'number' ? updated.speaking1 : w;
          updated.exam1 = Math.min(100, Math.round(w * 0.5 + l * 0.25 + sp * 0.25));
        }
        return updated;
      })
    );
  };

  // Exam Target Calculation
  const targetCalculationResult = useMemo(() => {
    if (targetType === 'subject') {
      const subj = subjects.find((s) => s.id === targetSubjectId);
      if (!subj) return null;

      // Available current scores
      const e1 = subj.exam1;
      const p1 = subj.perf1;
      const p2 = subj.perf2;
      const scoresGiven: number[] = [];
      if (typeof e1 === 'number') scoresGiven.push(e1);
      if (typeof p1 === 'number') scoresGiven.push(p1);
      if (typeof p2 === 'number') scoresGiven.push(p2);

      const totalSlots = 4; // Exam1, Exam2, Perf1, Perf2
      const slotsFilled = scoresGiven.length;
      const currentSum = scoresGiven.reduce((a, b) => a + b, 0);

      // Remaining slots to achieve target
      const slotsRemaining = totalSlots - slotsFilled;
      if (slotsRemaining <= 0) {
        const { avg } = calcSubjectAvg(subj);
        return {
          subjectName: subj.name,
          currentAvg: avg,
          neededScore: 0,
          status: avg >= targetScore ? 'achieved' : 'cannot_change',
          message:
            avg >= targetScore
              ? `Tebrikler! ${subj.name} dersinde tüm notlar girilmiş ve ${avg} ortalama ile hedefine zaten ulaştın!`
              : `Bu derste tüm notlar (2 yazılı + 2 sözlü) girilmiş. Mevcut ortalaman ${avg}.`,
          isSkillBased: subj.isSkillBased,
        };
      }

      // Required points for remaining slots
      const requiredTotal = targetScore * totalSlots;
      const deficit = requiredTotal - currentSum;
      const neededAverage = Math.ceil(deficit / slotsRemaining);

      let status: 'easy' | 'moderate' | 'challenging' | 'perfect' | 'impossible' = 'moderate';
      let message = '';

      if (neededAverage <= 0) {
        status = 'easy';
        message = `Harika durumdasın! Kalan sınavdan 0 bile alsan ortalaman ${targetScore} hedefini aşacaktır.`;
      } else if (neededAverage <= 70) {
        status = 'easy';
        message = `2. Yazılıdan en az ${neededAverage} alman ${targetScore} ders ortalaması hedefin için fazlasıyla yeterli!`;
      } else if (neededAverage <= 85) {
        status = 'moderate';
        message = `Düzenli konu tekrarı ve çözümlü soru pratikleriyle 2. Yazılıdan en az ${neededAverage} alarak hedefini yakalayabilirsin.`;
      } else if (neededAverage <= 99) {
        status = 'challenging';
        message = `Yüksek konsantrasyon gerekli! 2. Yazılıdan en az ${neededAverage} almalısın; eksik konulara öncelik vermelisin.`;
      } else if (neededAverage === 100) {
        status = 'perfect';
        message = `Hedefine ulaşmak için 2. Yazılıdan tam 100 puan alman gerekiyor!`;
      } else {
        status = 'impossible';
        const maxPossible = Number(
          ((currentSum + slotsRemaining * 100) / totalSlots).toFixed(2)
        );
        message = `Kalan sınavdan 100 tam puan alsan dahi bu dersteki maksimum ortalaman ${maxPossible} olabilir. Hedefini gözden geçirebilirsin.`;
      }

      return {
        subjectName: subj.name,
        neededScore: neededAverage,
        status,
        message,
        isSkillBased: subj.isSkillBased,
      };
    } else {
      // GPA Target Mode
      const totalHours = subjects.reduce((a, b) => a + b.hours, 0);
      const targetWeightedTotal = targetGpa * totalHours;

      // Calculate current weighted points and remaining slots
      let currentWeightedSum = 0;
      let remainingWeightTotal = 0;
      const remainingBySubject: Array<{
        name: string;
        hours: number;
        currentAvg: number;
        hasExam2: boolean;
      }> = [];

      for (const s of subjects) {
        const { avg } = calcSubjectAvg(s);
        if (typeof s.exam2 === 'number') {
          currentWeightedSum += avg * s.hours;
        } else {
          // Exam 2 is missing
          const partialScores: number[] = [];
          if (typeof s.exam1 === 'number') partialScores.push(s.exam1);
          if (typeof s.perf1 === 'number') partialScores.push(s.perf1);
          if (typeof s.perf2 === 'number') partialScores.push(s.perf2);
          const partialAvg = partialScores.length > 0 ? partialScores.reduce((a, b) => a + b, 0) / partialScores.length : 0;
          currentWeightedSum += (partialAvg * 0.75) * s.hours;
          remainingWeightTotal += (s.hours * 0.25);
          remainingBySubject.push({
            name: s.name,
            hours: s.hours,
            currentAvg: partialAvg,
            hasExam2: false,
          });
        }
      }

      const neededWeightedDiff = targetWeightedTotal - currentWeightedSum;
      const avgNeededInRemaining = remainingWeightTotal > 0 ? Math.ceil(neededWeightedDiff / remainingWeightTotal) : 0;

      return {
        subjectName: 'Genel Dönem Ortalaması',
        neededScore: avgNeededInRemaining,
        status: avgNeededInRemaining <= 70 ? 'easy' : avgNeededInRemaining <= 85 ? 'moderate' : avgNeededInRemaining <= 100 ? 'challenging' : 'impossible',
        message:
          avgNeededInRemaining <= 100
            ? `Hedeflediğin ${targetGpa} dönem ortalamasına ulaşmak için kalan 2. yazılı sınavlarının genelinden ortalama en az ${Math.max(0, avgNeededInRemaining)} puan almalısın.`
            : `Tüm kalan yazılılardan 100 tam puan alsan bile hedeflenen genel ortalamaya ulaşmak için not desteği yetersiz kalıyor.`,
        remainingSubjects: remainingBySubject,
      };
    }
  }, [targetType, targetSubjectId, targetScore, targetGpa, subjects]);

  // Checklist status toggles
  const handleToggleTopicStatus = (
    subjectId: string,
    topicId: string,
    nextStatus: TopicReadiness
  ) => {
    setChecklists((prev) => ({
      ...prev,
      [subjectId]: (prev[subjectId] || []).map((t) =>
        t.id === topicId ? { ...t, status: nextStatus } : t
      ),
    }));
  };

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicName.trim()) return;
    const newTopic: SubjectChecklistTopic = {
      id: `custom-topic-${Date.now()}`,
      name: newTopicName.trim(),
      unit: newTopicUnit.trim() || 'Yazılı Konusu',
      status: 'unsure',
    };
    setChecklists((prev) => ({
      ...prev,
      [checklistSubjectId]: [...(prev[checklistSubjectId] || []), newTopic],
    }));
    setNewTopicName('');
    setNewTopicUnit('');
  };

  const handleDeleteTopic = (subjectId: string, topicId: string) => {
    setChecklists((prev) => ({
      ...prev,
      [subjectId]: (prev[subjectId] || []).filter((t) => t.id !== topicId),
    }));
  };

  // Readiness percentage for active checklist subject
  const activeChecklistMetrics = useMemo(() => {
    const list = checklists[checklistSubjectId] || [];
    if (list.length === 0) return { pct: 0, ready: 0, unsure: 0, missing: 0, total: 0 };
    const ready = list.filter((t) => t.status === 'ready').length;
    const unsure = list.filter((t) => t.status === 'unsure').length;
    const missing = list.filter((t) => t.status === 'missing').length;
    const score = ready * 1.0 + unsure * 0.5;
    const pct = Math.round((score / list.length) * 100);
    return { pct, ready, unsure, missing, total: list.length };
  }, [checklists, checklistSubjectId]);

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <section className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-4 border border-[var(--glass-border-outer)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg accent-soft-bg text-xs font-bold accent-text">
              <Award className="w-3.5 h-3.5" />
              <span>MEB 8. Sınıf Uyumlu Karne &amp; Sınav Hazırlık</span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              Not Takibi, Hedef Not Hesaplayıcı &amp; Konu Listesi
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Yazılı, sözlü ve Türkçe/İngilizce konuşma-dinleme beceri sınavlarını takip et, hedef notunu hesapla ve yazılı öncesi konuları kontrol et.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-3 shrink-0 p-3 rounded-2xl liquid-glass-subtle border border-[var(--glass-border-outer)]">
            <div className="text-right">
              <div className="text-[10px] text-[var(--text-secondary)] font-medium">Dönem Ortalaması</div>
              <div className="text-2xl font-black accent-text tabular-nums">{overallStats.gpa}</div>
            </div>
            <div className="h-9 w-px bg-[var(--glass-border-outer)]" />
            <div className="space-y-0.5">
              <div className={`text-xs font-bold ${overallStats.badgeColor}`}>
                {overallStats.statusText}
              </div>
              <div className="text-[10px] text-[var(--text-secondary)]">
                {overallStats.totalHours} Haftalık Ders Saati
              </div>
            </div>
          </div>
        </div>

        {/* 4 Feature Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--glass-border-outer)]">
          {[
            { id: 'calculator', label: 'Sınav Hedef Notu Hesaplayıcı', icon: Target },
            { id: 'comparator', label: 'Geçmiş Yazılı Karşılaştırıcı', icon: TrendingUp },
            { id: 'checklist', label: 'Yazılı Konu Kontrol Listesi', icon: ListTodo },
            { id: 'grades', label: 'Ders Notları & Beceri Sınavları', icon: BookOpen },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id as typeof activeSection)}
                className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  active
                    ? 'accent-bg border-transparent shadow-sm'
                    : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? '' : 'accent-text'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 1: Sınav Hedef Notu Hesaplayıcı */}
      {activeSection === 'calculator' && (
        <section className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-6 border border-[var(--glass-border-outer)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Target className="w-5 h-5 accent-text" />
                <span>Sınav Hedef Notu Hesaplayıcı</span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Hedeflediğin ders veya genel ortalama için kalan 2. yazılı sınavından en az kaç alman gerektiğini öğren.
              </p>
            </div>

            {/* Target Type Toggle */}
            <div className="inline-flex p-1 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setTargetType('subject')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  targetType === 'subject'
                    ? 'accent-bg text-white shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Ders Bazlı Hedef
              </button>
              <button
                type="button"
                onClick={() => setTargetType('gpa')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  targetType === 'gpa'
                    ? 'accent-bg text-white shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Genel Ortalama / Belge
              </button>
            </div>
          </div>

          {/* Calculator Controls Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {targetType === 'subject' ? (
              <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3">
                <label className="text-xs font-bold text-[var(--text-primary)] block">
                  Hedeflemek İstediğin Dersi Seç:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {subjects.map((s) => {
                    const isSelected = targetSubjectId === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setTargetSubjectId(s.id)}
                        className={`p-2 rounded-xl text-xs font-semibold border transition-all text-left flex items-center gap-2 ${
                          isSelected
                            ? 'accent-bg border-transparent text-white shadow-xs'
                            : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: s.color }}
                        />
                        <span className="truncate">{s.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[var(--text-secondary)]">Hedef Ders Ortalaman (Maks 100):</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={targetScore}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setTargetScore(Math.min(100, Math.max(0, val)));
                        }}
                        className="w-16 h-8 px-2 rounded-lg liquid-glass border border-[var(--glass-border-outer)] text-center font-black accent-text text-sm tabular-nums"
                      />
                      <span className="text-xs text-[var(--text-secondary)]">/ 100</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={targetScore}
                    onChange={(e) => setTargetScore(Math.min(100, Math.max(0, Number(e.target.value))))}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {[
                      { label: '60 Geçme', val: 60 },
                      { label: '70 Teşekkür', val: 70 },
                      { label: '85 Takdir', val: 85 },
                      { label: '100 Maksimum', val: 100 },
                    ].map((btn) => (
                      <button
                        key={btn.val}
                        type="button"
                        onClick={() => setTargetScore(btn.val)}
                        className={`py-1 px-1.5 rounded-lg text-[10px] font-bold border transition-colors ${
                          targetScore === btn.val
                            ? 'accent-bg border-transparent text-white'
                            : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--text-secondary)]">
                    Hedef Genel Dönem Ortalaması (Maks 100):
                  </span>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={targetGpa}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setTargetGpa(Math.min(100, Math.max(0, val)));
                      }}
                      className="w-16 h-8 px-2 rounded-lg liquid-glass border border-[var(--glass-border-outer)] text-center font-black accent-text text-sm tabular-nums"
                    />
                    <span className="text-xs text-[var(--text-secondary)]">/ 100</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={targetGpa}
                  onChange={(e) => setTargetGpa(Math.min(100, Math.max(0, Number(e.target.value))))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
                <div className="grid grid-cols-4 gap-1.5 pt-1">
                  {[
                    { label: '70 Teşekkür', val: 70 },
                    { label: '85 Takdir', val: 85 },
                    { label: '95 Üstün', val: 95 },
                    { label: '100 Maksimum', val: 100 },
                  ].map((btn) => (
                    <button
                      key={btn.val}
                      type="button"
                      onClick={() => setTargetGpa(btn.val)}
                      className={`py-1 px-1.5 rounded-lg text-[10px] font-bold border transition-colors ${
                        targetGpa === btn.val
                          ? 'accent-bg border-transparent text-white'
                          : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Target Result Visual Box */}
            <div className="rounded-2xl liquid-glass-subtle p-5 border border-[var(--glass-border-outer)] flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs text-[var(--text-secondary)] font-semibold block">
                  Hesaplanan Sonuç &amp; Yol Haritası:
                </span>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="text-4xl font-black accent-text tabular-nums">
                    {targetCalculationResult?.neededScore !== undefined
                      ? targetCalculationResult.neededScore > 100
                        ? '>100'
                        : targetCalculationResult.neededScore > 0
                        ? `${targetCalculationResult.neededScore}`
                        : '0'
                      : '--'}
                  </span>
                  <span className="text-xs font-bold text-[var(--text-secondary)]">
                    {targetCalculationResult?.neededScore !== undefined && targetCalculationResult.neededScore > 100
                      ? '100 Tam Puan Alsan Bile Yetmiyor'
                      : 'En Az Alınması Gereken Sınav Notu (0–100)'}
                  </span>
                </div>
              </div>

              <div
                className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                  targetCalculationResult?.status === 'easy'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : targetCalculationResult?.status === 'moderate'
                    ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                    : targetCalculationResult?.status === 'challenging'
                    ? 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                }`}
              >
                {targetCalculationResult?.message}
              </div>

              {targetCalculationResult?.isSkillBased && (
                <div className="text-[11px] text-[var(--text-secondary)] bg-black/[0.02] dark:bg-white/[0.02] p-2.5 rounded-xl border border-[var(--glass-border-outer)]">
                  💡 <strong>MEB Yönetmeliği Notu:</strong> Bu derste 1. sınav notu %50 Yazılı, %25 Dinleme ve %25 Konuşma ağırlıklarıyla birleştirilmiştir. 2. sınav hazırlığında beceri temelli değerlendirmelere de dikkat ediniz.
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: Geçmiş Yazılı Karşılaştırıcı */}
      {activeSection === 'comparator' && (
        <section className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-5 border border-[var(--glass-border-outer)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <TrendingUp className="w-5 h-5 accent-text" />
                <span>Geçmiş Yazılı Karşılaştırıcı (1. Yazılı vs 2. Yazılı)</span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Ders bazında 1. ve 2. yazılı notlarını yan yana kıyasla, artış/düşüş trendini puan farkıyla gör.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {subjects.map((s) => {
              const e1 = s.exam1;
              const e2 = s.exam2;
              const hasBoth = typeof e1 === 'number' && typeof e2 === 'number';
              const diff = hasBoth ? (e2 as number) - (e1 as number) : null;
              const isUp = diff !== null && diff > 0;
              const isDown = diff !== null && diff < 0;
              const isSame = diff !== null && diff === 0;

              return (
                <div
                  key={s.id}
                  className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[var(--text-primary)] flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                      <span>{s.name}</span>
                    </span>
                    {hasBoth ? (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-black tabular-nums ${
                          isUp
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : isDown
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            : 'bg-black/5 dark:bg-white/10 text-[var(--text-secondary)]'
                        }`}
                      >
                        {isUp && <TrendingUp className="w-3.5 h-3.5" />}
                        {isDown && <TrendingDown className="w-3.5 h-3.5" />}
                        {isSame && <Minus className="w-3.5 h-3.5" />}
                        <span>
                          {diff !== null && diff > 0 ? `+${diff}` : diff} Puan
                        </span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-[var(--text-secondary)]">
                        2. Yazılı Bekleniyor
                      </span>
                    )}
                  </div>

                  {/* 2 Exam Cards Side by Side */}
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="p-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)]">
                      <div className="text-[10px] text-[var(--text-secondary)] font-semibold">1. Yazılı</div>
                      <div className="text-lg font-black text-[var(--text-primary)] tabular-nums mt-0.5">
                        {typeof e1 === 'number' ? e1 : '--'}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)]">
                      <div className="text-[10px] text-[var(--text-secondary)] font-semibold">2. Yazılı</div>
                      <div className="text-lg font-black accent-text tabular-nums mt-0.5">
                        {typeof e2 === 'number' ? e2 : '--'}
                      </div>
                    </div>
                  </div>

                  {/* Progress Line */}
                  {hasBoth && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-[var(--text-secondary)] font-medium">
                        <span>Gelişim Oranı</span>
                        <span className="font-bold">
                          {isUp ? 'Yükseliş Trendi 🚀' : isDown ? 'Gözden Geçirilmeli ⚠️' : 'İstikrarlı'}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isUp ? 'bg-emerald-500' : isDown ? 'bg-rose-500' : 'bg-indigo-500'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(0, e2 as number))}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 3: Yazılı Konu Kontrol Listesi */}
      {activeSection === 'checklist' && (
        <section className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-6 border border-[var(--glass-border-outer)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <ListTodo className="w-5 h-5 accent-text" />
                <span>Yazılı Konu Kontrol Listesi &amp; Hazır Olma Takibi</span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Yazılı öncesi her dersin konularını tek tıkla işaretle (Tamam / Emin Değil / Eksik), hazır olma yüzdeni canlı izle.
              </p>
            </div>

            {/* Overall Subject Readiness Meter */}
            <div className="flex items-center gap-3 p-2.5 px-3 rounded-2xl liquid-glass-subtle border border-[var(--glass-border-outer)]">
              <div className="text-right">
                <div className="text-[10px] text-[var(--text-secondary)] font-medium">Sınava Hazır Olma</div>
                <div className="text-xl font-black accent-text tabular-nums">
                  %{activeChecklistMetrics.pct}
                </div>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-[var(--accent)] accent-soft-bg font-bold text-xs">
                {activeChecklistMetrics.pct >= 80 ? '🔥' : activeChecklistMetrics.pct >= 50 ? '⚡' : '🌱'}
              </div>
            </div>
          </div>

          {/* Subject Pills */}
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(checklists).map((key) => {
              const subj = subjects.find((s) => s.id === key);
              const name = subj?.name || key.toUpperCase();
              const isSelected = checklistSubjectId === key;
              const topics = checklists[key] || [];
              const readyCount = topics.filter((t) => t.status === 'ready').length;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setChecklistSubjectId(key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'accent-bg border-transparent text-white shadow-xs'
                      : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                  }`}
                >
                  <span>{name}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-md text-[10px] ${
                      isSelected ? 'bg-white/20 text-white' : 'accent-soft-bg accent-text'
                    }`}
                  >
                    {readyCount}/{topics.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Topic List */}
          <div className="space-y-2">
            {(checklists[checklistSubjectId] || []).map((topic) => (
              <div
                key={topic.id}
                className="rounded-2xl liquid-glass-subtle p-3 sm:p-4 border border-[var(--glass-border-outer)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[var(--accent)]/40 transition-colors"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-[var(--text-secondary)]">
                      {topic.unit}
                    </span>
                    <h3 className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                      {topic.name}
                    </h3>
                  </div>
                </div>

                {/* Status Toggles: Tamam / Emin Değil / Eksik */}
                <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => handleToggleTopicStatus(checklistSubjectId, topic.id, 'ready')}
                    className={`min-h-[34px] px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 border transition-all ${
                      topic.status === 'ready'
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-xs'
                        : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-emerald-500 hover:border-emerald-500/50'
                    }`}
                    title="Tamam (Konuyu iyice öğrendim)"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Tamam</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleTopicStatus(checklistSubjectId, topic.id, 'unsure')}
                    className={`min-h-[34px] px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 border transition-all ${
                      topic.status === 'unsure'
                        ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                        : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-purple-500 hover:border-purple-500/50'
                    }`}
                    title="Emin Değilim (Tekrar etmem gerekiyor)"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Emin Değil</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleTopicStatus(checklistSubjectId, topic.id, 'missing')}
                    className={`min-h-[34px] px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 border transition-all ${
                      topic.status === 'missing'
                        ? 'bg-rose-600 border-rose-600 text-white shadow-xs'
                        : 'liquid-glass border-[var(--glass-border-outer)] text-[var(--text-secondary)] hover:text-rose-500 hover:border-rose-500/50'
                    }`}
                    title="Eksik (Henüz çalışmadım)"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Eksik</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteTopic(checklistSubjectId, topic.id)}
                    className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-rose-500"
                    title="Konuyu Sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Custom Topic Form */}
          <form
            onSubmit={handleAddTopic}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-[var(--glass-border-outer)]"
          >
            <input
              type="text"
              value={newTopicName}
              onChange={(e) => setNewTopicName(e.target.value)}
              placeholder="Yeni sınav konusu ekle (ör. Olasılık Problemleri)..."
              className="flex-1 h-10 px-3.5 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs text-[var(--text-primary)]"
            />
            <input
              type="text"
              value={newTopicUnit}
              onChange={(e) => setNewTopicUnit(e.target.value)}
              placeholder="Ünite No (ör. 3. Ünite)"
              className="w-full sm:w-36 h-10 px-3 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs text-[var(--text-primary)]"
            />
            <button
              type="submit"
              className="min-h-[40px] px-4 rounded-xl text-xs font-bold accent-bg inline-flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Konu Ekle</span>
            </button>
          </form>
        </section>
      )}

      {/* SECTION 4: Ders Notları & Beceri Sınavları Tablosu */}
      {activeSection === 'grades' && (
        <section className="rounded-3xl liquid-glass p-5 sm:p-6 space-y-5 border border-[var(--glass-border-outer)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <BookOpen className="w-5 h-5 accent-text" />
                <span>Ders Notları &amp; MEB Beceri Sınavları</span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Yazılı ve sözlü notlarını gir; Türkçe ve İngilizce için MEB konuşma-dinleme bileşenlerini düzenle.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {subjects.map((subj) => {
              const { avg } = calcSubjectAvg(subj);

              return (
                <div
                  key={subj.id}
                  className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: subj.color }}
                      />
                      <span className="font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                        {subj.name}
                      </span>
                      <span className="text-[10px] text-[var(--text-secondary)] font-semibold px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                        {subj.hours} Saat/Hafta
                      </span>
                      {subj.isSkillBased && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded accent-soft-bg accent-text">
                          Beceri Sınavı (%50 Yazılı + %25 Dinleme + %25 Konuşma)
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[var(--text-secondary)]">Ortalama:</span>
                      <span className="text-sm font-black accent-text tabular-nums">{avg}</span>
                    </div>
                  </div>

                  {/* If skill based (Türkçe/İngilizce), show 3 skill inputs for Exam 1 */}
                  {subj.isSkillBased ? (
                    <div className="p-3 rounded-xl bg-black/[0.02] dark:bg-white/[0.02] border border-[var(--glass-border-outer)] space-y-2">
                      <div className="text-[11px] font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 accent-text" />
                        <span>1. Sınav MEB Beceri Ağırlıkları:</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                        <div>
                          <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                            Yazılı Sınav (%50)
                          </label>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={subj.written1Exam ?? ''}
                            onChange={(e) =>
                              handleUpdateGrade(
                                subj.id,
                                'written1Exam',
                                e.target.value === '' ? null : Number(e.target.value)
                              )
                            }
                            className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                            placeholder="85"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                            Dinleme Sınavı (%25)
                          </label>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={subj.listening1 ?? ''}
                            onChange={(e) =>
                              handleUpdateGrade(
                                subj.id,
                                'listening1',
                                e.target.value === '' ? null : Number(e.target.value)
                              )
                            }
                            className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                            placeholder="90"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                            Konuşma Sınavı (%25)
                          </label>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={subj.speaking1 ?? ''}
                            onChange={(e) =>
                              handleUpdateGrade(
                                subj.id,
                                'speaking1',
                                e.target.value === '' ? null : Number(e.target.value)
                              )
                            }
                            className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                            placeholder="85"
                          />
                        </div>
                        <div className="flex flex-col justify-end">
                          <div className="text-[10px] text-[var(--text-secondary)] font-semibold mb-1">
                            Hesaplanan 1. Yazılı
                          </div>
                          <div className="h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] flex items-center font-black accent-text text-sm tabular-nums">
                            {subj.exam1 ?? '--'}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <div>
                        <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                          1. Yazılı Sınav
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={subj.exam1 ?? ''}
                          onChange={(e) =>
                            handleUpdateGrade(
                              subj.id,
                              'exam1',
                              e.target.value === '' ? null : Number(e.target.value)
                            )
                          }
                          className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                          placeholder="80"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                          2. Yazılı Sınav
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={subj.exam2 ?? ''}
                          onChange={(e) =>
                            handleUpdateGrade(
                              subj.id,
                              'exam2',
                              e.target.value === '' ? null : Number(e.target.value)
                            )
                          }
                          className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                          placeholder="Bekleniyor"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                          1. Ders İçi Katılım
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={subj.perf1 ?? ''}
                          onChange={(e) =>
                            handleUpdateGrade(
                              subj.id,
                              'perf1',
                              e.target.value === '' ? null : Number(e.target.value)
                            )
                          }
                          className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                          placeholder="90"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                          2. Ders İçi Katılım
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={subj.perf2 ?? ''}
                          onChange={(e) =>
                            handleUpdateGrade(
                              subj.id,
                              'perf2',
                              e.target.value === '' ? null : Number(e.target.value)
                            )
                          }
                          className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                          placeholder="95"
                        />
                      </div>
                    </div>
                  )}

                  {/* Standard remaining row for skill-based subjects */}
                  {subj.isSkillBased && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                          2. Yazılı Sınav
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={subj.exam2 ?? ''}
                          onChange={(e) =>
                            handleUpdateGrade(
                              subj.id,
                              'exam2',
                              e.target.value === '' ? null : Number(e.target.value)
                            )
                          }
                          className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                          placeholder="Bekleniyor"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                          1. Ders İçi Katılım
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={subj.perf1 ?? ''}
                          onChange={(e) =>
                            handleUpdateGrade(
                              subj.id,
                              'perf1',
                              e.target.value === '' ? null : Number(e.target.value)
                            )
                          }
                          className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                          placeholder="90"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[var(--text-secondary)] font-semibold block mb-1">
                          2. Ders İçi Katılım
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={subj.perf2 ?? ''}
                          onChange={(e) =>
                            handleUpdateGrade(
                              subj.id,
                              'perf2',
                              e.target.value === '' ? null : Number(e.target.value)
                            )
                          }
                          className="w-full h-9 px-2.5 rounded-xl liquid-glass border border-[var(--glass-border-outer)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                          placeholder="95"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
