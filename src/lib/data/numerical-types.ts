// Numerical Problem types for the EzNumerical view

export interface SymbolDef {
  symbol: string;
  meaning: string;
  unit: string;
  typicalValue?: string;
}

export interface FormulaRef {
  name: string;
  expression: string;
  description?: string;
}

export interface SolutionStep {
  label: string;
  detail: string;
}

export type ProblemSource = "pyq" | "example";

export interface NumericalProblem {
  id: string;
  source: ProblemSource;
  // If "example", which PYQ inspired it
  inspiredBy?: string;
  inspiredByYear?: number;
  inspiredByQNum?: string;

  year?: number; // for PYQs
  questionNumber?: string; // for PYQs
  marks: 1 | 2;

  subjectId: "chemistry" | "microbiology";
  moduleId: string;
  topicId: string;

  // The problem
  title: string; // short descriptive title
  question: string;

  // Answer
  correctAnswer: string;
  unit: string;

  // Symbols used in this problem
  symbols: SymbolDef[];

  // Formulas needed to solve this problem
  formulas: FormulaRef[];

  // Concept explanation (what's happening physically/chemically)
  concept: string;

  // Step-by-step solution
  solution: SolutionStep[];

  // Common mistakes
  commonMistake?: string;

  // Tags
  tags: string[];
}
