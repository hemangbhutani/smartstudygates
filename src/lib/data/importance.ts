import { pyqBank } from "./pyq";
import { allTopics } from "./index";

export interface TopicImportance {
  topicId: string;
  pyqCount: number;
  /** importance level based on PYQ frequency */
  level: "high" | "medium" | "low" | "none";
  /** 0-100 weightage score */
  weight: number;
}

const importanceCache: Record<string, TopicImportance> = {};

/** Compute PYQ-based importance for a topic. */
export function getTopicImportance(topicId: string): TopicImportance {
  if (importanceCache[topicId]) return importanceCache[topicId];
  const pyqs = pyqBank.filter((p) => p.topicId === topicId);
  const count = pyqs.length;
  let level: TopicImportance["level"];
  if (count >= 4) level = "high";
  else if (count >= 2) level = "medium";
  else if (count >= 1) level = "low";
  else level = "none";
  const result: TopicImportance = {
    topicId,
    pyqCount: count,
    level,
    weight: Math.min(100, count * 22),
  };
  importanceCache[topicId] = result;
  return result;
}

/** Get importance for a module (sum of its topics' PYQ counts). */
export function getModuleImportance(moduleId: string): {
  pyqCount: number;
  level: TopicImportance["level"];
} {
  const topics = allTopics.filter((t) => t.moduleId === moduleId);
  const total = topics.reduce(
    (sum, t) => sum + getTopicImportance(t.id).pyqCount,
    0
  );
  let level: TopicImportance["level"];
  if (total >= 10) level = "high";
  else if (total >= 5) level = "medium";
  else if (total >= 1) level = "low";
  else level = "none";
  return { pyqCount: total, level };
}

export const importanceConfig: Record<
  TopicImportance["level"],
  {
    label: string;
    short: string;
    color: string;
    badgeClass: string;
    dotClass: string;
  }
> = {
  high: {
    label: "High Weightage",
    short: "High",
    color: "rose",
    badgeClass:
      "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
    dotClass: "bg-rose-500",
  },
  medium: {
    label: "Medium Weightage",
    short: "Med",
    color: "amber",
    badgeClass:
      "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
    dotClass: "bg-amber-500",
  },
  low: {
    label: "Low Weightage",
    short: "Low",
    color: "teal",
    badgeClass:
      "bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300",
    dotClass: "bg-teal-500",
  },
  none: {
    label: "No PYQs Yet",
    short: "—",
    color: "slate",
    badgeClass:
      "bg-slate-100 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400",
    dotClass: "bg-slate-400",
  },
};
