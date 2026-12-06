import { LgsExamYear, LgsExamYearMeta, LgsPastQuestion } from '../../types/pastExams';
import { LGS_2026_SAYISAL_QUESTIONS } from './lgs2026Sayisal';
import { LGS_2026_SOZEL_QUESTIONS } from './lgs2026Sozel';
import { LGS_2025_SAYISAL_QUESTIONS } from './lgs2025Sayisal';
import { LGS_2025_SOZEL_QUESTIONS } from './lgs2025Sozel';
import { LGS_2024_SAYISAL_QUESTIONS } from './lgs2024Sayisal';
import { LGS_2024_SOZEL_QUESTIONS } from './lgs2024Sozel';
import { LGS_2023_SAYISAL_QUESTIONS } from './lgs2023Sayisal';
import { LGS_2023_SOZEL_QUESTIONS } from './lgs2023Sozel';
import { LGS_2022_SAYISAL_QUESTIONS } from './lgs2022Sayisal';
import { LGS_2022_SOZEL_QUESTIONS } from './lgs2022Sozel';
import { LGS_2021_SAYISAL_QUESTIONS } from './lgs2021Sayisal';
import { LGS_2021_SOZEL_QUESTIONS } from './lgs2021Sozel';

export const LGS_EXAM_YEARS: LgsExamYearMeta[] = [
  {
    year: 2026,
    title: '2026 LGS Çıkmış Sorular',
    subtitle: '2026 Sayısal ve Sözel kitapçık kazanımlarına göre hazırlanmış 90 özgün soru',
    available: true,
    totalQuestions: LGS_2026_SAYISAL_QUESTIONS.length + LGS_2026_SOZEL_QUESTIONS.length,
    sayisalCount: LGS_2026_SAYISAL_QUESTIONS.length,
    sozelCount: LGS_2026_SOZEL_QUESTIONS.length,
  },
  {
    year: 2025,
    title: '2025 LGS Çıkmış Sorular',
    subtitle: '2025 Sayısal ve Sözel kitapçık kazanımlarına göre hazırlanmış 90 özgün soru',
    available: true,
    totalQuestions: LGS_2025_SAYISAL_QUESTIONS.length + LGS_2025_SOZEL_QUESTIONS.length,
    sayisalCount: LGS_2025_SAYISAL_QUESTIONS.length,
    sozelCount: LGS_2025_SOZEL_QUESTIONS.length,
  },
  {
    year: 2024,
    title: '2024 LGS Çıkmış Sorular',
    subtitle: '2024 Sayısal ve Sözel kitapçık kazanımlarına göre hazırlanmış 90 özgün soru',
    available: true,
    totalQuestions: LGS_2024_SAYISAL_QUESTIONS.length + LGS_2024_SOZEL_QUESTIONS.length,
    sayisalCount: LGS_2024_SAYISAL_QUESTIONS.length,
    sozelCount: LGS_2024_SOZEL_QUESTIONS.length,
  },
  {
    year: 2023,
    title: '2023 LGS Çıkmış Sorular',
    subtitle: '2023 1. dönem Sayısal ve Sözel kazanımlarına göre hazırlanmış 90 özgün soru',
    available: true,
    totalQuestions: LGS_2023_SAYISAL_QUESTIONS.length + LGS_2023_SOZEL_QUESTIONS.length,
    sayisalCount: LGS_2023_SAYISAL_QUESTIONS.length,
    sozelCount: LGS_2023_SOZEL_QUESTIONS.length,
  },
  {
    year: 2022,
    title: '2022 LGS Çıkmış Sorular',
    subtitle: '2022 Sayısal ve Sözel kitapçık kazanımlarına göre hazırlanmış 90 özgün soru',
    available: true,
    totalQuestions: LGS_2022_SAYISAL_QUESTIONS.length + LGS_2022_SOZEL_QUESTIONS.length,
    sayisalCount: LGS_2022_SAYISAL_QUESTIONS.length,
    sozelCount: LGS_2022_SOZEL_QUESTIONS.length,
  },
  {
    year: 2021,
    title: '2021 LGS Çıkmış Sorular',
    subtitle: '2021 Sayısal ve Sözel kitapçık kazanımlarına göre hazırlanmış 90 özgün soru',
    available: true,
    totalQuestions: LGS_2021_SAYISAL_QUESTIONS.length + LGS_2021_SOZEL_QUESTIONS.length,
    sayisalCount: LGS_2021_SAYISAL_QUESTIONS.length,
    sozelCount: LGS_2021_SOZEL_QUESTIONS.length,
  },
];

export const LGS_QUESTIONS_BY_YEAR: Partial<Record<LgsExamYear, LgsPastQuestion[]>> = {
  2026: [...LGS_2026_SAYISAL_QUESTIONS, ...LGS_2026_SOZEL_QUESTIONS],
  2025: [...LGS_2025_SAYISAL_QUESTIONS, ...LGS_2025_SOZEL_QUESTIONS],
  2024: [...LGS_2024_SAYISAL_QUESTIONS, ...LGS_2024_SOZEL_QUESTIONS],
  2023: [...LGS_2023_SAYISAL_QUESTIONS, ...LGS_2023_SOZEL_QUESTIONS],
  2022: [...LGS_2022_SAYISAL_QUESTIONS, ...LGS_2022_SOZEL_QUESTIONS],
  2021: [...LGS_2021_SAYISAL_QUESTIONS, ...LGS_2021_SOZEL_QUESTIONS],
};

export function getLgsQuestionsByYear(year: LgsExamYear): LgsPastQuestion[] {
  return LGS_QUESTIONS_BY_YEAR[year] ?? [];
}
