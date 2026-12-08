import { pyqBank } from "./pyq";
import { allTopics, getModule, subjects, getTopicMeta } from "./index";
import type { Topic, SubjectId, PYQ } from "@/lib/types";

export type WeightageLevel = "high" | "medium" | "low" | "none";
export type QuestionNature = "direct" | "indirect" | "none";

export interface TopicAnalysis {
  topicId: string;
  topicTitle: string;
  moduleId: string;
  moduleTitle: string;
  moduleOrder: number;
  subjectId: SubjectId;
  subjectName: string;
  gateSection: string;
  syllabusPosition: string;
  inSyllabus: boolean;
  isFundamental: boolean;
  isNeeded: boolean;
  pyqCount: number;
  directPyqCount: number;
  indirectPyqCount: number;
  pyqYears: number[];
  pyqByYear: Record<number, PYQ[]>;
  weightage: WeightageLevel;
  questionNature: QuestionNature;
  directQuestions: PYQ[];
  indirectQuestions: PYQ[];
  avgMarks: number;
  lastAppeared: number | null;
  trend: "rising" | "stable" | "declining" | "new" | "none";
  recommendation: string;
  priority: number; // 0-100
}

export interface ModuleAnalysis {
  moduleId: string;
  moduleTitle: string;
  moduleOrder: number;
  subjectId: SubjectId;
  subjectName: string;
  topicCount: number;
  totalPyqCount: number;
  avgPyqPerTopic: number;
  weightage: WeightageLevel;
  topics: TopicAnalysis[];
  topTopic: TopicAnalysis | null;
}

export interface SubjectAnalysis {
  subjectId: SubjectId;
  subjectName: string;
  gateSection: string;
  moduleCount: number;
  topicCount: number;
  totalPyqCount: number;
  directPyqCount: number;
  indirectPyqCount: number;
  modules: ModuleAnalysis[];
  topTopics: TopicAnalysis[];
}

// Keywords that indicate a concept is used "indirectly" in a question
// (even if the question is tagged to a different topic)
const INDIRECT_KEYWORDS: Record<string, string[]> = {
  "chem-m1-t5": ["equilibrium", "chatelier", "shift", "kc", "kp", "ksp", "reaction quotient", "le chatelier"],
  "chem-m1-t6": ["gibbs", "free energy", "enthalpy", "entropy", "thermodynamic", "δg", "spontane"],
  "chem-m1-t7": ["rate", "kinetic", "arrhenius", "activation energy", "rate constant", "first order", "half-life"],
  "chem-m2-t2": ["acid", "base", "ph", "pka", "ka", "neutraliz", "dissoci"],
  "chem-m2-t3": ["buffer", "henderson", "hasselbalch"],
  "chem-m2-t4": ["carbonate", "alkalinity", "co2", "hco3", "co3", "carbonic"],
  "chem-m2-t5": ["henry", "gas solubility", "dissolved gas", "kH"],
  "chem-m2-t6": ["redox", "precipitation", "complexation", "nernst", "oxidation", "reduction", "solubility product"],
  "chem-m3-t5": ["cation exchange", "cec", "base saturation"],
  "chem-m3-t6": ["sar", "sodium absorption", "sodic"],
  "chem-m4-t3": ["ozone", "chapman", "stratosphere", "o3", "cfc", "montreal"],
  "mb-m3-t3": ["glycolysis", "emp", "pyruvate", "atp", "nad"],
  "mb-m3-t4": ["tca", "krebs", "citric acid", "acetyl-coa"],
  "mb-m3-t5": ["electron transport", "etc", "oxidative phosphorylation", "atp synthase"],
  "mb-m3-t9": ["enzyme", "michaelis", "menten", "km", "vmax", "lineweaver"],
  "mb-m4-t3": ["monod", "growth rate", "ks", "specific growth", "doubling time"],
  "mb-m5-t3": ["mpn", "most probable number", "coliform", "presumptive"],
  "mb-m5-t4": ["membrane filtration", "mf technique", "cfu", "m-endo"],
};

// Topics considered "fundamental" (core concepts needed to understand many others)
const FUNDAMENTAL_TOPICS = new Set([
  "chem-m1-t1", // Chemical Bonding
  "chem-m1-t3", // Concentration & Activity
  "chem-m1-t5", // Chemical Equilibria
  "chem-m1-t6", // Thermodynamics
  "chem-m2-t2", // Acid-Base Equilibria
  "chem-m2-t4", // Carbonate Equilibrium
  "mb-m2-t1", // Proteins
  "mb-m2-t2", // Nucleic Acids
  "mb-m2-t6", // Cytoplasmic Membrane
  "mb-m3-t1", // Anabolism & Catabolism
  "mb-m3-t9", // Enzymes & Kinetics
  "mb-m4-t1", // Bacterial Nutrition & Growth
  "mb-m4-t3", // Monod's Model
]);

function computeWeightage(pyqCount: number): WeightageLevel {
  if (pyqCount >= 4) return "high";
  if (pyqCount >= 2) return "medium";
  if (pyqCount >= 1) return "low";
  return "none";
}

function computePriority(
  weightage: WeightageLevel,
  isFundamental: boolean,
  directCount: number,
  indirectCount: number
): number {
  let p = 0;
  if (weightage === "high") p += 40;
  else if (weightage === "medium") p += 25;
  else if (weightage === "low") p += 12;
  if (isFundamental) p += 20;
  p += directCount * 8;
  p += indirectCount * 4;
  return Math.min(100, p);
}

function computeTrend(
  pyqByYear: Record<number, PYQ[]>,
  years: number[]
): TopicAnalysis["trend"] {
  if (years.length === 0) return "none";
  const sortedYears = [...years].sort();
  const recent = sortedYears.filter((y) => y >= 2024);
  const older = sortedYears.filter((y) => y < 2024);
  if (older.length === 0 && recent.length > 0) return "new";
  if (recent.length > older.length) return "rising";
  if (recent.length < older.length) return "declining";
  return "stable";
}

function generateRecommendation(
  weightage: WeightageLevel,
  isFundamental: boolean,
  directCount: number,
  indirectCount: number,
  trend: TopicAnalysis["trend"]
): string {
  const parts: string[] = [];
  if (weightage === "high") {
    parts.push("High-weightage — appears frequently in GATE PYQs");
  } else if (weightage === "medium") {
    parts.push("Medium weightage — appears occasionally in PYQs");
  } else if (weightage === "low") {
    parts.push("Low direct weightage — rarely asked directly");
  } else {
    parts.push("No direct PYQs from 2021-2026");
  }
  if (isFundamental) {
    parts.push("but it is a FUNDAMENTAL concept needed to understand other high-weightage topics");
  }
  if (directCount === 0 && indirectCount > 0) {
    parts.push(`No direct questions asked; tested indirectly via ${indirectCount} application question${indirectCount !== 1 ? "s" : ""} in related topics`);
  } else if (directCount > 0 && indirectCount > 0) {
    parts.push(`Tested both directly (${directCount}) and indirectly (${indirectCount})`);
  }
  if (trend === "rising") parts.push("— trend is RISING in recent years");
  else if (trend === "new") parts.push("— NEWLY appeared in recent exams");
  else if (trend === "declining") parts.push("— trend is declining");

  if (weightage === "high" || (isFundamental && indirectCount > 0)) {
    parts.push("→ Learn thoroughly + practice numericals");
  } else if (weightage === "medium") {
    parts.push("→ Learn well, practice key numerical types");
  } else {
    parts.push("→ Learn conceptually, don't over-invest time");
  }
  return parts.join(" ");
}

/** Check if a PYQ indirectly references a topic (via keywords in question/explanation/tags). */
function isIndirectReference(pyq: PYQ, topicId: string): boolean {
  const keywords = INDIRECT_KEYWORDS[topicId];
  if (!keywords || keywords.length === 0) return false;
  if (pyq.topicId === topicId) return false; // direct, not indirect
  const haystack = (
    pyq.question +
    " " +
    pyq.explanation +
    " " +
    (pyq.options || []).join(" ") +
    " " +
    pyq.tags.join(" ")
  ).toLowerCase();
  return keywords.some((kw) => haystack.includes(kw));
}

/** Analyze a single topic. */
export function analyzeTopic(topic: Topic): TopicAnalysis {
  const meta = getTopicMeta(topic.id);
  const mod = getModule(topic.moduleId);
  const subj = subjects.find((s) => s.id === topic.subjectId)!;

  const directPyqs = pyqBank.filter((p) => p.topicId === topic.id);
  const indirectPyqs = pyqBank.filter(
    (p) => p.topicId !== topic.id && isIndirectReference(p, topic.id)
  );
  const allPyqs = [...directPyqs, ...indirectPyqs];
  const pyqByYear: Record<number, PYQ[]> = {};
  const yearSet = new Set<number>();
  for (const p of allPyqs) {
    yearSet.add(p.year);
    if (!pyqByYear[p.year]) pyqByYear[p.year] = [];
    pyqByYear[p.year].push(p);
  }
  const pyqYears = [...yearSet].sort((a, b) => a - b);
  const weightage = computeWeightage(directPyqs.length);
  const isFundamental = FUNDAMENTAL_TOPICS.has(topic.id);
  const questionNature: QuestionNature =
    directPyqs.length > 0
      ? "direct"
      : indirectPyqs.length > 0
      ? "indirect"
      : "none";
  const trend = computeTrend(pyqByYear, pyqYears);
  const avgMarks =
    allPyqs.length > 0
      ? Math.round((allPyqs.reduce((s, p) => s + p.marks, 0) / allPyqs.length) * 10) / 10
      : 0;
  const lastAppeared = pyqYears.length > 0 ? Math.max(...pyqYears) : null;

  const syllabusPosition = `${subj.gateSection} → Module ${mod?.order} → ${mod?.title} → ${topic.title}`;

  return {
    topicId: topic.id,
    topicTitle: topic.title,
    moduleId: topic.moduleId,
    moduleTitle: mod?.title || "",
    moduleOrder: mod?.order || 0,
    subjectId: topic.subjectId,
    subjectName: subj.name,
    gateSection: subj.gateSection,
    syllabusPosition,
    inSyllabus: true,
    isFundamental,
    isNeeded: true, // all syllabus topics are "needed"
    pyqCount: directPyqs.length + indirectPyqs.length,
    directPyqCount: directPyqs.length,
    indirectPyqCount: indirectPyqs.length,
    pyqYears,
    pyqByYear,
    weightage,
    questionNature,
    directQuestions: directPyqs,
    indirectQuestions: indirectPyqs,
    avgMarks,
    lastAppeared,
    trend,
    recommendation: generateRecommendation(
      weightage,
      isFundamental,
      directPyqs.length,
      indirectPyqs.length,
      trend
    ),
    priority: computePriority(
      weightage,
      isFundamental,
      directPyqs.length,
      indirectPyqs.length
    ),
  };
}

const topicAnalysisCache = new Map<string, TopicAnalysis>();

/** Get cached analysis for a topic. */
export function getTopicAnalysis(topicId: string): TopicAnalysis | null {
  if (topicAnalysisCache.has(topicId)) return topicAnalysisCache.get(topicId)!;
  const topic = allTopics.find((t) => t.id === topicId);
  if (!topic) return null;
  const analysis = analyzeTopic(topic);
  topicAnalysisCache.set(topicId, analysis);
  return analysis;
}

/** Analyze all topics for a subject. */
export function analyzeSubject(subjectId: SubjectId): SubjectAnalysis {
  const subj = subjects.find((s) => s.id === subjectId)!;
  const subjectTopics = allTopics.filter((t) => t.subjectId === subjectId);
  const modules: ModuleAnalysis[] = subj.moduleIds.map((mid) => {
    const mod = getModule(mid)!;
    const modTopics = subjectTopics.filter((t) => t.moduleId === mid);
    const topicAnalyses = modTopics.map((t) => getTopicAnalysis(t.id)!).filter(Boolean);
    const totalPyq = topicAnalyses.reduce((s, t) => s + t.pyqCount, 0);
    const topTopic = topicAnalyses.length > 0
      ? [...topicAnalyses].sort((a, b) => b.priority - a.priority)[0]
      : null;
    return {
      moduleId: mid,
      moduleTitle: mod.title,
      moduleOrder: mod.order,
      subjectId,
      subjectName: subj.name,
      topicCount: modTopics.length,
      totalPyqCount: totalPyq,
      avgPyqPerTopic: modTopics.length ? Math.round((totalPyq / modTopics.length) * 10) / 10 : 0,
      weightage: computeWeightage(totalPyq),
      topics: topicAnalyses,
      topTopic,
    };
  });
  const allTopicAnalyses = modules.flatMap((m) => m.topics);
  const topTopics = [...allTopicAnalyses]
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 10);
  return {
    subjectId,
    subjectName: subj.name,
    gateSection: subj.gateSection,
    moduleCount: modules.length,
    topicCount: allTopicAnalyses.length,
    totalPyqCount: allTopicAnalyses.reduce((s, t) => s + t.pyqCount, 0),
    directPyqCount: allTopicAnalyses.reduce((s, t) => s + t.directPyqCount, 0),
    indirectPyqCount: allTopicAnalyses.reduce((s, t) => s + t.indirectPyqCount, 0),
    modules,
    topTopics,
  };
}

export const weightageConfig: Record<
  WeightageLevel,
  { label: string; color: string; bg: string; dot: string; icon: string }
> = {
  high: {
    label: "High Weightage",
    color: "text-rose-700 dark:text-rose-300",
    bg: "bg-rose-100 dark:bg-rose-950/40",
    dot: "bg-rose-500",
    icon: "🔥",
  },
  medium: {
    label: "Medium Weightage",
    color: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-100 dark:bg-amber-950/40",
    dot: "bg-amber-500",
    icon: "⚡",
  },
  low: {
    label: "Low Weightage",
    color: "text-teal-700 dark:text-teal-300",
    bg: "bg-teal-100 dark:bg-teal-950/40",
    dot: "bg-teal-500",
    icon: "📘",
  },
  none: {
    label: "No PYQs",
    color: "text-muted-foreground",
    bg: "bg-muted",
    dot: "bg-muted-foreground/40",
    icon: "⚪",
  },
};

export const trendConfig: Record<
  TopicAnalysis["trend"],
  { label: string; color: string; icon: string }
> = {
  rising: { label: "Rising", color: "text-emerald-600 dark:text-emerald-400", icon: "📈" },
  stable: { label: "Stable", color: "text-blue-600 dark:text-blue-400", icon: "➡️" },
  declining: { label: "Declining", color: "text-amber-600 dark:text-amber-400", icon: "📉" },
  new: { label: "New", color: "text-violet-600 dark:text-violet-400", icon: "✨" },
  none: { label: "No data", color: "text-muted-foreground", icon: "—" },
};

export const natureConfig: Record<
  QuestionNature,
  { label: string; color: string; desc: string }
> = {
  direct: {
    label: "Direct",
    color: "text-rose-700 dark:text-rose-300",
    desc: "Questions test this concept directly",
  },
  indirect: {
    label: "Indirect",
    color: "text-amber-700 dark:text-amber-300",
    desc: "Concept used as a tool in other topics' questions",
  },
  none: {
    label: "Not asked",
    color: "text-muted-foreground",
    desc: "No direct or indirect questions in 2021-2026",
  },
};
