// ============================================================
// Unified Question Bank — aggregates ALL question sources
// ============================================================
// Sources:
//   1. pyqBank — real GATE ES PYQs (2021-2026)
//   2. examplesAndNYQs — worked examples + predicted next-year questions
//   3. ezNumericals — EZNumerical practice questions
//   4. topicQuizQuestions — topic-wise quiz questions (5 formats)
//
// All questions normalized to UnifiedQuestion type so the Custom Quiz Builder
// can pull from any source + filter by format/difficulty/skill/marks/topic.
// ============================================================

import { pyqBank } from "@/lib/data/pyq";
import { examplesAndNYQs } from "@/lib/data/examples-nyq";
import { ezNumericals } from "@/lib/data/ez-numerical";
import {
  topicQuizQuestions,
  type QuestionFormat,
  type Difficulty,
  type Skill,
} from "@/lib/data/topic-quiz-questions";
import { enormousQuizQuestions } from "@/lib/data/enormous-quiz-questions";
import type { SubjectId } from "@/lib/types";

export type { QuestionFormat, Difficulty, Skill };

export type QuestionSource =
  | "pyq"
  | "example"
  | "nyq"
  | "ez_numerical"
  | "topic_quiz"
  | "enormous_quiz";

export interface UnifiedQuestion {
  id: string;
  source: QuestionSource;
  topicId: string;
  moduleId: string;
  subjectId: SubjectId;
  format: QuestionFormat;
  difficulty: Difficulty;
  skill: Skill;
  marks: 1 | 2;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  tags?: string[];
  // PYQ metadata
  year?: number;
  qNumber?: string;
  // Example/NYQ metadata
  inspiredBy?: string;
  loId?: string;
  // Topic quiz metadata
  rationale?: string;
  formula?: string;
  // ===== LEVEL TAGGING (for Examples only) =====
  // Level 0 = GATE standard and beyond (hardest, exam-level)
  // Level 1 = slightly easier than GATE
  // Level 2 = moderately easier (building block)
  // Level 3 = pure basics (very easy, foundational, crucial for future sections)
  // If undefined: not an Example (PYQs/NYQs are all Level 0 = GATE standard)
  level?: 0 | 1 | 2 | 3;
}

// ----------------------------------------------------------------
// Normalize each source to UnifiedQuestion
// ----------------------------------------------------------------

function pyqToUnified(p: typeof pyqBank[number]): UnifiedQuestion {
  // GATE PYQs: type is "mcq" | "msq" | "nat"
  const format = p.type as QuestionFormat;
  // Difficulty: PYQs are medium-to-hard by default (GATE level)
  const difficulty: Difficulty = p.marks === 2 ? "hard" : "medium";
  // Skill: infer from type
  const skill: Skill = p.type === "nat" ? "analytical" : "comprehension";
  // moduleId from topicId
  const moduleId = p.topicId?.split("-").slice(0, 2).join("-") || p.moduleId || "";
  return {
    id: p.id,
    source: "pyq",
    topicId: p.topicId || "",
    moduleId: p.moduleId || moduleId,
    subjectId: p.subjectId,
    format,
    difficulty,
    skill,
    marks: p.marks,
    question: p.question,
    options: p.options,
    correctAnswer: p.correctAnswer,
    explanation: p.explanation,
    tags: p.tags,
    year: p.year,
    qNumber: p.questionNumber,
  };
}

function exampleToUnified(
  e: typeof examplesAndNYQs[number]
): UnifiedQuestion {
  const source: QuestionSource = e.type === "nyq" ? "nyq" : "example";
  // Map questionType (MCQ/MSQ/NAT) to format
  const formatMap: Record<string, QuestionFormat> = {
    MCQ: "mcq",
    MSQ: "msq",
    NAT: "nat",
  };
  const format = formatMap[e.questionType] || "mcq";
  const moduleId = e.topicId.split("-").slice(0, 2).join("-");
  const subjectId: SubjectId = e.topicId.startsWith("chem")
    ? "chemistry"
    : "microbiology";
  // Auto-assign level based on difficulty for Examples:
  // easy → Level 3 (pure basics, very easy)
  // medium → Level 2 (moderately easier, building block)
  // hard → Level 1 (slightly easier than GATE)
  // (Level 0 = GATE standard = reserved for NYQs)
  const levelMap: Record<string, 0 | 1 | 2 | 3> = {
    easy: 3,
    medium: 2,
    hard: 1,
  };
  const level = source === "example" ? (levelMap[e.difficulty] ?? 1) : 0; // NYQs = Level 0
  return {
    id: e.id,
    source,
    topicId: e.topicId,
    moduleId,
    subjectId,
    format,
    difficulty: e.difficulty === "easy" ? "easy" : e.difficulty === "medium" ? "medium" : "hard",
    skill: format === "nat" ? "analytical" : "comprehension",
    marks: e.difficulty === "hard" ? 2 : 1,
    question: e.question,
    options: e.options,
    correctAnswer: e.correctAnswer,
    explanation: e.explanation,
    inspiredBy: e.inspiredBy,
    loId: e.loId,
    formula: e.formula,
    rationale: e.rationale,
    level,
  };
}

function ezNumToUnified(topicId: string, n: import("@/lib/data/ez-numerical").NumericalQuestion): UnifiedQuestion {
  // EZNumerical questions have "kind": "pyq" | "example"
  const source: QuestionSource = n.kind === "pyq" ? "pyq" : "example";
  const format: QuestionFormat = "nat"; // EZNumerical questions are numerical
  const moduleId = topicId.split("-").slice(0, 2).join("-");
  const subjectId: SubjectId = topicId.startsWith("chem")
    ? "chemistry"
    : "microbiology";
  const levelMap: Record<string, 0 | 1 | 2 | 3> = { easy: 3, medium: 2, hard: 1 };
  const level = source === "example" ? (levelMap[n.difficulty] ?? 1) : 0;
  return {
    id: n.id,
    source,
    topicId,
    moduleId,
    subjectId,
    format,
    difficulty: n.difficulty === "easy" ? "easy" : n.difficulty === "medium" ? "medium" : "hard",
    skill: "analytical",
    marks: n.difficulty === "hard" ? 2 : (n.marks ?? 1),
    question: n.question,
    correctAnswer: n.answer,
    explanation: (n.steps || []).join(" "),
    tags: [n.subtopic],
    inspiredBy: n.inspiredBy,
    year: n.year,
    qNumber: n.qNumber,
    level,
  };
}

function topicQuizToUnified(q: typeof topicQuizQuestions[number]): UnifiedQuestion {
  return {
    id: q.id,
    source: "topic_quiz",
    topicId: q.topicId,
    moduleId: q.moduleId,
    subjectId: q.subjectId,
    format: q.format,
    difficulty: q.difficulty,
    skill: q.skill,
    marks: q.marks,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    tags: q.tags,
  };
}

function enormousToUnified(q: typeof enormousQuizQuestions[number]): UnifiedQuestion {
  return {
    id: q.id,
    source: "enormous_quiz",
    topicId: q.topicId,
    moduleId: q.moduleId,
    subjectId: q.subjectId,
    format: q.format,
    difficulty: q.difficulty,
    skill: q.skill,
    marks: q.marks,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
  };
}

// ----------------------------------------------------------------
// Unified Question Bank — all sources merged
// ----------------------------------------------------------------

export const unifiedQuestionBank: UnifiedQuestion[] = [
  ...pyqBank.map(pyqToUnified),
  ...examplesAndNYQs.map(exampleToUnified),
  ...ezNumericals.flatMap((tn) => tn.questions.map((q) => ezNumToUnified(tn.topicId, q))),
  ...topicQuizQuestions.map(topicQuizToUnified),
  ...enormousQuizQuestions.map(enormousToUnified),
];

// ----------------------------------------------------------------
// Helper selectors
// ----------------------------------------------------------------

export function getQuestionsByTopic(topicId: string): UnifiedQuestion[] {
  return unifiedQuestionBank.filter((q) => q.topicId === topicId);
}

export function getQuestionsByModule(moduleId: string): UnifiedQuestion[] {
  return unifiedQuestionBank.filter((q) => q.moduleId === moduleId);
}

export function getQuestionsBySubject(subjectId: SubjectId): UnifiedQuestion[] {
  return unifiedQuestionBank.filter((q) => q.subjectId === subjectId);
}

export function getQuestionsBySource(source: QuestionSource): UnifiedQuestion[] {
  return unifiedQuestionBank.filter((q) => q.source === source);
}

export function getQuestionsByFormat(format: QuestionFormat): UnifiedQuestion[] {
  return unifiedQuestionBank.filter((q) => q.format === format);
}

export interface QuestionBankStats {
  total: number;
  bySource: Record<QuestionSource, number>;
  byFormat: Record<QuestionFormat, number>;
  byDifficulty: Record<Difficulty, number>;
  bySkill: Record<Skill, number>;
  bySubject: Record<SubjectId, number>;
}

export const questionBankStats: QuestionBankStats = {
  total: unifiedQuestionBank.length,
  bySource: {
    pyq: unifiedQuestionBank.filter((q) => q.source === "pyq").length,
    example: unifiedQuestionBank.filter((q) => q.source === "example").length,
    nyq: unifiedQuestionBank.filter((q) => q.source === "nyq").length,
    ez_numerical: unifiedQuestionBank.filter((q) => q.source === "ez_numerical").length,
    topic_quiz: unifiedQuestionBank.filter((q) => q.source === "topic_quiz").length,
    enormous_quiz: unifiedQuestionBank.filter((q) => q.source === "enormous_quiz").length,
  },
  byFormat: {
    mcq: unifiedQuestionBank.filter((q) => q.format === "mcq").length,
    msq: unifiedQuestionBank.filter((q) => q.format === "msq").length,
    nat: unifiedQuestionBank.filter((q) => q.format === "nat").length,
    fill_blank: unifiedQuestionBank.filter((q) => q.format === "fill_blank").length,
    true_false: unifiedQuestionBank.filter((q) => q.format === "true_false").length,
  },
  byDifficulty: {
    easy: unifiedQuestionBank.filter((q) => q.difficulty === "easy").length,
    medium: unifiedQuestionBank.filter((q) => q.difficulty === "medium").length,
    hard: unifiedQuestionBank.filter((q) => q.difficulty === "hard").length,
    very_hard: unifiedQuestionBank.filter((q) => q.difficulty === "very_hard").length,
  },
  bySkill: {
    recall: unifiedQuestionBank.filter((q) => q.skill === "recall").length,
    comprehension: unifiedQuestionBank.filter((q) => q.skill === "comprehension").length,
    analytical: unifiedQuestionBank.filter((q) => q.skill === "analytical").length,
    application: unifiedQuestionBank.filter((q) => q.skill === "application").length,
  },
  bySubject: {
    chemistry: unifiedQuestionBank.filter((q) => q.subjectId === "chemistry").length,
    microbiology: unifiedQuestionBank.filter((q) => q.subjectId === "microbiology").length,
  },
};

// ----------------------------------------------------------------
// Custom Quiz Builder — question selection logic
// ----------------------------------------------------------------

export interface QuizBuildConfig {
  subjectId: SubjectId;
  /** Topic IDs to include (empty = all topics in subject) */
  topicIds: string[];
  /** Question formats to include (empty = all formats) */
  formats: QuestionFormat[];
  /** Difficulties to include (empty = all difficulties) */
  difficulties: Difficulty[];
  /** Sources to include (empty = all sources) */
  sources: QuestionSource[];
  /** Skills to include (empty = all skills) */
  skills: Skill[];
  /** Marks filter (empty = both 1 and 2) */
  marks: number[];
  /** Number of questions to select */
  count: number;
  /** Per-topic weightage: topicId → weight (0-100). If empty, uniform distribution. */
  topicWeightage?: Record<string, number>;
  /** ADAPTIVE: Set of blocked question IDs (already answered correctly, within cooldown) */
  blockedIds?: Set<string>;
  /** ADAPTIVE: Weak concept topicIds — prioritize questions from these topics */
  weakTopicIds?: string[];
  /** ADAPTIVE: Answer history for checking recently-answered */
  answerHistory?: Record<string, { correct: boolean; timestamp: number; difficulty: string; topicId: string }>;
}

export function buildCustomQuiz(config: QuizBuildConfig): UnifiedQuestion[] {
  const blockedIds = config.blockedIds || new Set<string>();
  const weakTopicIds = config.weakTopicIds || [];

  // Step 1: filter by all criteria + remove blocked
  let pool = unifiedQuestionBank.filter((q) => {
    if (q.subjectId !== config.subjectId) return false;
    if (config.topicIds.length > 0 && !config.topicIds.includes(q.topicId))
      return false;
    if (config.formats.length > 0 && !config.formats.includes(q.format))
      return false;
    if (config.difficulties.length > 0 && !config.difficulties.includes(q.difficulty))
      return false;
    if (config.sources.length > 0 && !config.sources.includes(q.source))
      return false;
    if (config.skills.length > 0 && !config.skills.includes(q.skill))
      return false;
    if (config.marks.length > 0 && !config.marks.includes(q.marks))
      return false;
    // ADAPTIVE: skip blocked questions
    if (blockedIds.has(q.id)) return false;
    return true;
  });

  if (pool.length === 0) {
    // If all questions are blocked, ignore the block and use full pool
    pool = unifiedQuestionBank.filter((q) => {
      if (q.subjectId !== config.subjectId) return false;
      if (config.topicIds.length > 0 && !config.topicIds.includes(q.topicId)) return false;
      if (config.formats.length > 0 && !config.formats.includes(q.format)) return false;
      if (config.difficulties.length > 0 && !config.difficulties.includes(q.difficulty)) return false;
      if (config.sources.length > 0 && !config.sources.includes(q.source)) return false;
      if (config.skills.length > 0 && !config.skills.includes(q.skill)) return false;
      if (config.marks.length > 0 && !config.marks.includes(q.marks)) return false;
      return true;
    });
  }

  if (pool.length === 0) return [];

  // Step 2: apply topic weightage (if specified)
  if (config.topicWeightage && Object.keys(config.topicWeightage).length > 0) {
    const byTopic = new Map<string, UnifiedQuestion[]>();
    for (const q of pool) {
      if (!byTopic.has(q.topicId)) byTopic.set(q.topicId, []);
      byTopic.get(q.topicId)!.push(q);
    }
    const result: UnifiedQuestion[] = [];
    const totalWeight = Object.values(config.topicWeightage).reduce(
      (a, b) => a + b,
      0
    );
    if (totalWeight > 0) {
      for (const [tid, weight] of Object.entries(config.topicWeightage)) {
        if (weight <= 0) continue;
        const topicQs = byTopic.get(tid) || [];
        if (topicQs.length === 0) continue;
        const alloc = Math.max(1, Math.round((weight / totalWeight) * config.count));
        const shuffled = [...topicQs].sort(() => Math.random() - 0.5);
        result.push(...shuffled.slice(0, Math.min(alloc, topicQs.length)));
      }
      if (result.length < config.count) {
        const remaining = pool.filter((q) => !result.includes(q));
        const shuffled = [...remaining].sort(() => Math.random() - 0.5);
        result.push(...shuffled.slice(0, config.count - result.length));
      }
      return result.slice(0, config.count);
    }
  }

  // Step 3: ADAPTIVE — prioritize weak concept questions (50% from weak, 50% random)
  if (weakTopicIds.length > 0 && pool.length > config.count) {
    const weakPool = pool.filter((q) => weakTopicIds.includes(q.topicId));
    const otherPool = pool.filter((q) => !weakTopicIds.includes(q.topicId));
    const weakCount = Math.min(
      Math.ceil(config.count * 0.5),
      weakPool.length
    );
    const otherCount = config.count - weakCount;
    const shuffledWeak = [...weakPool].sort(() => Math.random() - 0.5);
    const shuffledOther = [...otherPool].sort(() => Math.random() - 0.5);
    return [...shuffledWeak.slice(0, weakCount), ...shuffledOther.slice(0, otherCount)];
  }

  // Step 4: uniform random selection (no weightage, no weak concepts)
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(config.count, pool.length));
}

/** Calculate total marks for a set of questions */
export function calcTotalMarks(questions: UnifiedQuestion[]): number {
  return questions.reduce((sum, q) => sum + q.marks, 0);
}

/** Calculate recommended time (seconds) — GATE standard: 90s per mark */
export function calcRecommendedTime(questions: UnifiedQuestion[]): number {
  return calcTotalMarks(questions) * 90;
}

/** Parse a correct answer string for comparison */
export function isAnswerCorrect(
  question: UnifiedQuestion,
  userAnswer: string
): boolean {
  const correct = question.correctAnswer.trim();
  const user = userAnswer.trim();
  if (question.format === "nat") {
    // NAT: compare numerically (allow rounding)
    const correctNum = parseFloat(correct);
    const userNum = parseFloat(user);
    if (isNaN(correctNum) || isNaN(userNum)) return correct === user;
    // Allow ±2% tolerance for floating point
    return Math.abs(correctNum - userNum) <= Math.abs(correctNum * 0.02) + 0.01;
  }
  if (question.format === "true_false") {
    // Compare comma-separated True/False sequences
    return correct.toLowerCase() === user.toLowerCase();
  }
  if (question.format === "msq") {
    // MSQ: compare as sets of option letters
    const correctSet = new Set(
      correct.match(/\([A-D]\)/g) || []
    );
    const userSet = new Set(
      user.match(/\([A-D]\)/g) || []
    );
    if (correctSet.size !== userSet.size) return false;
    for (const a of correctSet) if (!userSet.has(a)) return false;
    return true;
  }
  // MCQ + fill_blank: exact match
  return correct === user;
}
