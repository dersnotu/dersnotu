import { QuizQuestion, TopicUnit, VocabItem } from '../../types/curriculum';
import { INGILIZCE_VOCAB_1_5, INGILIZCE_VOCAB_QUIZ_1_5 } from './ingilizceVocabUnits1_5';
import { INGILIZCE_VOCAB_6_10, INGILIZCE_VOCAB_QUIZ_6_10 } from './ingilizceVocabUnits6_10';

export const INGILIZCE_VOCABULARY: Record<string, VocabItem[]> = {
  ...INGILIZCE_VOCAB_1_5,
  ...INGILIZCE_VOCAB_6_10,
};

export const INGILIZCE_VOCAB_QUIZ: Record<string, QuizQuestion[]> = {
  ...INGILIZCE_VOCAB_QUIZ_1_5,
  ...INGILIZCE_VOCAB_QUIZ_6_10,
};

/**
 * Generates deterministic 4-choice quiz questions from every word in the unit's
 * 100-word vocabulary list and combines them with the unit's 15 curated vocab
 * quiz questions to produce a 115-question comprehensive vocabulary marathon.
 */
export function buildVocabWordQuestions(
  unitId: string,
  vocab: VocabItem[]
): QuizQuestion[] {
  return vocab.map((item, idx) => {
    const askTrToEn = idx % 2 === 1;
    // Pick 3 distinct distractor indices deterministically
    const distractors: VocabItem[] = [];
    const total = vocab.length;
    let step = 7;
    while (distractors.length < 3 && step < total * 3) {
      const candidate = vocab[(idx + step) % total];
      if (
        candidate.en !== item.en &&
        candidate.tr !== item.tr &&
        !distractors.some((d) => d.en === candidate.en || d.tr === candidate.tr)
      ) {
        distractors.push(candidate);
      }
      step += 13;
    }

    const rawOptions = askTrToEn
      ? [item.en, ...distractors.map((d) => d.en)]
      : [item.tr, ...distractors.map((d) => d.tr)];

    const correctPos = (idx * 3 + (askTrToEn ? 1 : 2)) % 4 as 0 | 1 | 2 | 3;
    const ordered = [...rawOptions];
    // Swap index 0 with correctPos
    const tmp = ordered[0];
    ordered[0] = ordered[correctPos];
    ordered[correctPos] = tmp;

    return {
      id: `${unitId}-vw-${idx + 1}`,
      question: askTrToEn
        ? `"${item.tr}" anlamındaki İngilizce kelime veya kalıp hangisidir?`
        : `"${item.en}" kelimesinin (veya kalıbının) Türkçe karşılığı hangisidir?`,
      options: ordered as [string, string, string, string],
      correctIndex: correctPos,
      explanation: `"${item.en}" → "${item.tr}"${item.type ? ` (${item.type})` : ''}.`,
    };
  });
}

export function buildFullVocabMarathonQuiz(topic: TopicUnit): QuizQuestion[] {
  const vocab = topic.vocabulary ?? [];
  const wordQuestions = buildVocabWordQuestions(topic.id, vocab);
  const curatedQuiz = topic.vocabQuiz ?? [];
  return [...curatedQuiz, ...wordQuestions];
}
