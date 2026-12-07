import { pyqBank } from "./pyq";
import { allTopics, getTopicMeta, getModule } from "./index";
import type { Topic, SubjectId } from "@/lib/types";

export interface Recommendation {
  topic: Topic;
  reason: string;
  reasonType: "high-weightage" | "unread-priority" | "weak-area" | "continue-module" | "review-due";
  score: number; // 0-100 priority score
  moduleId: string;
  moduleTitle: string;
}

/**
 * Build a prioritized list of recommended topics to study next.
 * Combines: PYQ weightage, read status, weak areas from quiz history,
 * and module-continuation logic.
 */
export function getRecommendations(
  subjectId: SubjectId,
  readTopics: string[],
  quizHistory: Array<{ topicResults: Record<string, { correct: number; total: number }> }>,
  bookmarks: string[],
  limit = 6
): Recommendation[] {
  const topics = allTopics.filter((t) => t.subjectId === subjectId);
  const pyqCountByTopic = new Map<string, number>();
  for (const p of pyqBank) {
    if (p.topicId) {
      pyqCountByTopic.set(p.topicId, (pyqCountByTopic.get(p.topicId) || 0) + 1);
    }
  }

  // Aggregate weak-area accuracy from quiz history
  const topicAccuracy = new Map<string, { correct: number; total: number }>();
  for (const q of quizHistory) {
    for (const [tid, tr] of Object.entries(q.topicResults || {})) {
      const cur = topicAccuracy.get(tid) || { correct: 0, total: 0 };
      cur.correct += tr.correct;
      cur.total += tr.total;
      topicAccuracy.set(tid, cur);
    }
  }

  const recs: Recommendation[] = topics.map((topic) => {
    const isRead = readTopics.includes(topic.id);
    const pyqCount = pyqCountByTopic.get(topic.id) || 0;
    const acc = topicAccuracy.get(topic.id);
    const isBookmarked = bookmarks.includes(topic.id);

    let score = 0;
    const reasons: string[] = [];
    let reasonType: Recommendation["reasonType"] = "unread-priority";

    // PYQ weightage (0-40 points)
    if (pyqCount >= 4) {
      score += 40;
      reasons.push(`high GATE weightage (${pyqCount} PYQs)`);
      reasonType = "high-weightage";
    } else if (pyqCount >= 2) {
      score += 25;
    } else if (pyqCount >= 1) {
      score += 12;
    }

    // Read status (unread gets priority boost)
    if (!isRead) {
      score += 30;
      if (reasonType === "unread-priority") {
        reasons.push("not yet read");
      }
    } else {
      // Already read — check if due for review (weak area)
      if (acc && acc.total > 0) {
        const pct = Math.round((acc.correct / acc.total) * 100);
        if (pct < 60) {
          score += 35;
          reasons.push(`weak area (${pct}% quiz accuracy)`);
          reasonType = "weak-area";
        } else if (pct < 80) {
          score += 15;
          reasons.push(`review recommended (${pct}% accuracy)`);
          reasonType = "review-due";
        }
      }
    }

    // Bookmarked topics get a small boost
    if (isBookmarked) {
      score += 8;
      reasons.push("bookmarked");
    }

    // Module continuation: if previous topic in same module is read but this isn't
    const module_ = getModule(topic.moduleId);
    if (module_ && !isRead) {
      const moduleTopics = allTopics.filter((t) => t.moduleId === topic.moduleId);
      const idx = moduleTopics.findIndex((t) => t.id === topic.id);
      if (idx > 0 && readTopics.includes(moduleTopics[idx - 1].id)) {
        score += 18;
        if (reasonType === "unread-priority") reasonType = "continue-module";
        reasons.push("continue your current module");
      }
    }

    const reason = reasons.length > 0 ? reasons.join(" · ") : "general study";

    return {
      topic,
      reason,
      reasonType,
      score: Math.min(100, score),
      moduleId: topic.moduleId,
      moduleTitle: getModule(topic.moduleId)?.title || "",
    };
  });

  // Sort by score desc, then by pyq count desc, then alphabetically
  recs.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const pa = pyqCountByTopic.get(a.topic.id) || 0;
    const pb = pyqCountByTopic.get(b.topic.id) || 0;
    if (pb !== pa) return pb - pa;
    return a.topic.title.localeCompare(b.topic.title);
  });

  return recs.slice(0, limit);
}

const reasonConfig: Record<
  Recommendation["reasonType"],
  { label: string; color: string; bg: string; icon: string }
> = {
  "high-weightage": {
    label: "High Weightage",
    color: "text-rose-700 dark:text-rose-300",
    bg: "bg-rose-100 dark:bg-rose-950/40",
    icon: "🔥",
  },
  "unread-priority": {
    label: "New Topic",
    color: "text-emerald-700 dark:text-emerald-300",
    bg: "bg-emerald-100 dark:bg-emerald-950/40",
    icon: "✨",
  },
  "weak-area": {
    label: "Weak Area",
    color: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-100 dark:bg-amber-950/40",
    icon: "⚠️",
  },
  "continue-module": {
    label: "Continue",
    color: "text-teal-700 dark:text-teal-300",
    bg: "bg-teal-100 dark:bg-teal-950/40",
    icon: "▶️",
  },
  "review-due": {
    label: "Review Due",
    color: "text-violet-700 dark:text-violet-300",
    bg: "bg-violet-100 dark:bg-violet-950/40",
    icon: "🔄",
  },
};

export function getReasonConfig(type: Recommendation["reasonType"]) {
  return reasonConfig[type];
}
