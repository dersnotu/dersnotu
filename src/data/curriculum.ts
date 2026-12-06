import { DIN_UNITS } from './din';
import { DIN_ENRICHMENT } from './enrichment/dinEnrichment';
import { FEN_ENRICHMENT } from './enrichment/fenEnrichment';
import { INGILIZCE_ENRICHMENT } from './enrichment/ingilizceEnrichment';
import { INKILAP_ENRICHMENT } from './enrichment/inkilapEnrichment';
import { MATEMATIK_ENRICHMENT } from './enrichment/matematikEnrichment';
import { TURKCE_ENRICHMENT } from './enrichment/turkceEnrichment';
import { DIN_EXTRA_QUESTIONS } from './extra/dinExtra';
import { FEN_EXTRA_QUESTIONS } from './extra/fenExtra';
import { INGILIZCE_EXTRA_QUESTIONS } from './extra/ingilizceExtra';
import { INGILIZCE_VOCABULARY, INGILIZCE_VOCAB_QUIZ } from './extra/ingilizceVocab';
import { INKILAP_EXTRA_QUESTIONS } from './extra/inkilapExtra';
import { MATEMATIK_EXTRA_QUESTIONS } from './extra/matematikExtra';
import { TURKCE_EXTRA_QUESTIONS } from './extra/turkceExtra';
import { FEN_UNITS } from './fen';
import { INGILIZCE_UNITS } from './ingilizce';
import { INKILAP_UNITS } from './inkilap';
import { MATEMATIK_UNITS } from './matematik';
import { SUBJECTS } from './subjects';
import { TURKCE_UNITS } from './turkce';
import {
  QuizQuestion,
  QuizScoreRecord,
  SubjectId,
  TopicEnrichment,
  TopicUnit,
} from '../types/curriculum';

const ALL_EXTRA_QUESTIONS: Record<string, QuizQuestion[]> = {
  ...INKILAP_EXTRA_QUESTIONS,
  ...MATEMATIK_EXTRA_QUESTIONS,
  ...FEN_EXTRA_QUESTIONS,
  ...TURKCE_EXTRA_QUESTIONS,
  ...DIN_EXTRA_QUESTIONS,
  ...INGILIZCE_EXTRA_QUESTIONS,
};

const ALL_ENRICHMENTS: Record<string, TopicEnrichment> = {
  ...FEN_ENRICHMENT,
  ...MATEMATIK_ENRICHMENT,
  ...TURKCE_ENRICHMENT,
  ...INKILAP_ENRICHMENT,
  ...DIN_ENRICHMENT,
  ...INGILIZCE_ENRICHMENT,
};

const RAW_UNITS: TopicUnit[] = [
  ...INKILAP_UNITS,
  ...MATEMATIK_UNITS,
  ...FEN_UNITS,
  ...TURKCE_UNITS,
  ...DIN_UNITS,
  ...INGILIZCE_UNITS,
];

function mergeTopicWithEnrichment(unit: TopicUnit): TopicUnit {
  const enrich = ALL_ENRICHMENTS[unit.id];
  const mergedQuestions = [...unit.questions, ...(ALL_EXTRA_QUESTIONS[unit.id] ?? [])];
  const vocabulary = INGILIZCE_VOCABULARY[unit.id];
  const vocabQuiz = INGILIZCE_VOCAB_QUIZ[unit.id];

  if (!enrich) {
    return {
      ...unit,
      questions: mergedQuestions,
      workedExamples: [{ title: 'Örnek 1 · Çözümlü LGS Örneği', level: 'Orta', ...unit.workedExample }],
      vocabulary,
      vocabQuiz,
    };
  }

  const enhancedBaseConcepts = unit.concepts.map((c, idx) => {
    const patch = enrich.conceptDetails?.[idx];
    return patch ? { ...c, ...patch } : c;
  });

  const combinedConcepts = [
    ...enhancedBaseConcepts,
    ...(enrich.extraConcepts ?? []),
  ];

  const combinedRules = [
    ...unit.rules,
    ...(enrich.extraRules ?? []),
  ];

  const combinedExamples = [
    {
      title: 'Örnek 1 · Temel LGS Örneği',
      level: 'Temel' as const,
      ...unit.workedExample,
    },
    ...(enrich.workedExamples ?? []),
  ];

  return {
    ...unit,
    introStory: enrich.introStory,
    concepts: combinedConcepts,
    rules: combinedRules,
    workedExamples: combinedExamples,
    comparisonTable: enrich.comparisonTable,
    pitfalls: enrich.pitfalls,
    miniChecks: enrich.miniChecks,
    studyChecklist: enrich.studyChecklist,
    questions: mergedQuestions,
    vocabulary,
    vocabQuiz,
  };
}

export const ALL_UNITS: TopicUnit[] = RAW_UNITS.map(mergeTopicWithEnrichment);

export function getUnitsBySubject(subjectId: SubjectId): TopicUnit[] {
  return ALL_UNITS.filter((unit) => unit.subjectId === subjectId);
}

export function getSubjectInfo(subjectId: SubjectId) {
  return SUBJECTS.find((s) => s.id === subjectId) ?? SUBJECTS[0];
}

export function getTopicById(topicId: string): TopicUnit | undefined {
  return ALL_UNITS.find((unit) => unit.id === topicId);
}

export interface SuccessStats {
  correct: number;
  total: number;
  solvedTests: number;
  averagePct: number | null;
}

export function getSubjectSuccessStats(
  subjectId: SubjectId,
  quizScores: Record<string, QuizScoreRecord>,
  subjectMixedScores?: Partial<Record<SubjectId, QuizScoreRecord>>
): SuccessStats {
  const units = getUnitsBySubject(subjectId);
  let correct = 0;
  let total = 0;
  let solvedTests = 0;

  for (const unit of units) {
    const rec = quizScores[unit.id];
    if (rec && rec.total > 0) {
      correct += rec.score;
      total += rec.total;
      solvedTests += 1;
    }
  }

  const mixed = subjectMixedScores?.[subjectId];
  if (mixed && mixed.total > 0) {
    correct += mixed.score;
    total += mixed.total;
    solvedTests += 1;
  }

  return {
    correct,
    total,
    solvedTests,
    averagePct: total > 0 ? Math.round((correct / total) * 100) : null,
  };
}

export function getOverallSuccessStats(
  quizScores: Record<string, QuizScoreRecord>,
  subjectMixedScores?: Partial<Record<SubjectId, QuizScoreRecord>>,
  generalMixedScore?: QuizScoreRecord
): SuccessStats {
  let correct = 0;
  let total = 0;
  let solvedTests = 0;

  for (const rec of Object.values(quizScores)) {
    if (rec && rec.total > 0) {
      correct += rec.score;
      total += rec.total;
      solvedTests += 1;
    }
  }

  if (subjectMixedScores) {
    for (const rec of Object.values(subjectMixedScores)) {
      if (rec && rec.total > 0) {
        correct += rec.score;
        total += rec.total;
        solvedTests += 1;
      }
    }
  }

  if (generalMixedScore && generalMixedScore.total > 0) {
    correct += generalMixedScore.score;
    total += generalMixedScore.total;
    solvedTests += 1;
  }

  return {
    correct,
    total,
    solvedTests,
    averagePct: total > 0 ? Math.round((correct / total) * 100) : null,
  };
}

export function searchCurriculum(query: string): TopicUnit[] {
  const normalized = query.trim().toLocaleLowerCase('tr-TR');
  if (!normalized) return [];

  return ALL_UNITS.filter((unit) => {
    const haystack = [
      unit.unitTitle,
      unit.topicTitle,
      unit.summary,
      unit.introStory ?? '',
      unit.goldenKey,
      ...unit.keywords,
      ...unit.concepts.map((c) => `${c.title} ${c.detail} ${c.analogy ?? ''} ${c.examTip ?? ''}`),
      ...unit.rules.map((r) => `${r.title} ${r.expression ?? ''} ${r.description}`),
      ...(unit.vocabulary ? unit.vocabulary.map((v) => `${v.en} ${v.tr}`) : []),
    ]
      .join(' ')
      .toLocaleLowerCase('tr-TR');

    return haystack.includes(normalized);
  });
}
