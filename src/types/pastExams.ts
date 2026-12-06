import { SubjectId } from './curriculum';

export type LgsExamYear = 2026 | 2025 | 2024 | 2023 | 2022 | 2021;

export type LgsExamSection = 'sayisal' | 'sozel';

export type LgsQuestionVisual =
  | {
      type: 'table';
      title?: string;
      headers: string[];
      rows: string[][];
      caption?: string;
      aiDescription: string;
    }
  | {
      type: 'bar-chart';
      title: string;
      yAxisLabel?: string;
      series: Array<{ name: string; color: string }>;
      categories: Array<{ label: string; values: number[] }>;
      caption?: string;
      aiDescription: string;
    }
  | {
      type: 'line-chart';
      title: string;
      xLabels: string[];
      series: Array<{ name: string; color: string; points: number[] }>;
      yAxisLabel?: string;
      caption?: string;
      aiDescription: string;
    }
  | {
      type: 'pie-chart';
      title: string;
      slices: Array<{ label: string; displayValue: string; proportion: number; color: string }>;
      caption?: string;
      aiDescription: string;
    }
  | {
      type: 'svg-diagram';
      variant:
        | 'reflection-grid'
        | 'square-identity'
        | 'cut-prism'
        | 'similar-triangles'
        | 'seesaw-slope'
        | 'divided-equilateral'
        | 'motion-graph'
        | 'combined-cylinders'
        | 'nucleotide'
        | 'engelmann-experiment'
        | 'carbon-cycle'
        | 'seasons-sunlight'
        | 'pulley-system'
        | 'lever-fulcrum'
        | 'electroscope-spheres'
        | 'periodic-snippet'
        | 'turkce-grid-rule';
      title?: string;
      caption?: string;
      aiDescription: string;
    };

export interface LgsPastQuestion {
  id: string;
  year: LgsExamYear;
  section: LgsExamSection;
  subjectId: SubjectId;
  questionNumber: number;
  kazanim: string;
  passage?: string;
  visual?: LgsQuestionVisual;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface LgsExamYearMeta {
  year: LgsExamYear;
  title: string;
  subtitle: string;
  available: boolean;
  totalQuestions: number;
  sayisalCount: number;
  sozelCount: number;
}
