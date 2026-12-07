import { allTopics, getModule } from "./index";
import { getTopicImportance } from "./importance";
import { pyqBank } from "./pyq";
import type { Topic, SubjectId } from "@/lib/types";

export interface ReviewItem {
  topic: Topic;
  moduleId: string;
  moduleTitle: string;
  lastRead: string; // ISO date
  daysSinceRead: number;
  dueIn: number; // negative = overdue, positive = days until due
  status: "overdue" | "due-today" | "due-soon" | "not-due";
  pyqCount: number;
  interval: number; // suggested review interval (days)
}

// Spaced-repetition intervals (based on Leitner system simplified)
// Read count is approximated by days since first read — but we use importance
// to weight the interval: high-weightage topics reviewed more frequently.
function computeInterval(pyqCount: number): number {
  if (pyqCount >= 4) return 4; // high weightage → review every 4 days
  if (pyqCount >= 2) return 7; // medium → weekly
  if (pyqCount >= 1) return 14; // low → fortnightly
  return 21; // no PYQs → every 3 weeks
}

const DAY_MS = 86400000;

/**
 * Build the revision queue: topics that have been read and are due (or almost
 * due) for spaced-repetition review based on their last-read date and
 * importance-weighted interval.
 */
export function getRevisionQueue(
  subjectId: SubjectId,
  topicReadDates: Record<string, string>
): ReviewItem[] {
  const now = Date.now();
  const items: ReviewItem[] = [];
  for (const topic of allTopics) {
    if (topic.subjectId !== subjectId) continue;
    const lastRead = topicReadDates[topic.id];
    if (!lastRead) continue;
    const lastMs = new Date(lastRead).getTime();
    if (isNaN(lastMs)) continue;
    const daysSinceRead = Math.floor((now - lastMs) / DAY_MS);
    const imp = getTopicImportance(topic.id);
    const interval = computeInterval(imp.pyqCount);
    const dueIn = interval - daysSinceRead;
    let status: ReviewItem["status"];
    if (dueIn < 0) status = "overdue";
    else if (dueIn === 0) status = "due-today";
    else if (dueIn <= 2) status = "due-soon";
    else status = "not-due";
    if (status === "not-due") continue;
    const mod = getModule(topic.moduleId);
    items.push({
      topic,
      moduleId: topic.moduleId,
      moduleTitle: mod?.title || "",
      lastRead,
      daysSinceRead,
      dueIn,
      status,
      pyqCount: imp.pyqCount,
      interval,
    });
  }
  // Sort: overdue first (most overdue first), then due-today, then due-soon
  items.sort((a, b) => {
    const order = { overdue: 0, "due-today": 1, "due-soon": 2, "not-due": 3 };
    if (order[a.status] !== order[b.status])
      return order[a.status] - order[b.status];
    // Within same status, more overdue / higher weightage first
    if (a.status === "overdue" && b.status === "overdue")
      return a.dueIn - b.dueIn; // more negative = more overdue
    return b.pyqCount - a.pyqCount;
  });
  return items;
}

export const reviewStatusConfig: Record<
  ReviewItem["status"],
  { label: string; color: string; bg: string; icon: string }
> = {
  overdue: {
    label: "Overdue",
    color: "text-rose-700 dark:text-rose-300",
    bg: "bg-rose-100 dark:bg-rose-950/40",
    icon: "🔴",
  },
  "due-today": {
    label: "Due Today",
    color: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-100 dark:bg-amber-950/40",
    icon: "🟡",
  },
  "due-soon": {
    label: "Due Soon",
    color: "text-teal-700 dark:text-teal-300",
    bg: "bg-teal-100 dark:bg-teal-950/40",
    icon: "🟢",
  },
  "not-due": {
    label: "Not Due",
    color: "text-muted-foreground",
    bg: "bg-muted",
    icon: "⚪",
  },
};

/** Total due/overdue count for a subject (for badges/notifications). */
export function getDueCount(
  subjectId: SubjectId,
  topicReadDates: Record<string, string>
): number {
  return getRevisionQueue(subjectId, topicReadDates).filter(
    (r) => r.status === "overdue" || r.status === "due-today"
  ).length;
}

// Count PYQs per topic (re-exported for convenience in components)
export const pyqCountFor = (topicId: string) =>
  pyqBank.filter((p) => p.topicId === topicId).length;
