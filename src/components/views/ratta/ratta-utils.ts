"use client";

// ============================================================
// GATE ES 2027 · RATTA APP — shared helpers
// Phase-mapping from syllabus progress, priority styling and
// card-mastery rules. Used by dashboard + plan + progress views.
// ============================================================

import { RATTA_SYLLABUS, RATTA_CARDS } from "@/lib/data/ratta-strategy";
import type { RattaCardStat } from "./ratta-store";

export const PRIORITY_CLS: Record<string, string> = {
  P0: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900",
  P1: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900",
  P2: "bg-muted text-muted-foreground border-border",
};

// ---- syllabus items, flattened ----
export const RATTA_ALL_ITEMS = RATTA_SYLLABUS.flatMap((c) =>
  c.items.map((i) => ({ ...i, cat: c.id, catCode: c.code }))
);

export interface PhaseProgress {
  id: string;
  name: string;
  days: string;
  done: number;
  total: number;
}

/**
 * Map the five ratta phases onto syllabus progress:
 *  · P0 First-Load      → P0-priority items outside formula/ga-maths/skip
 *  · P1 Big Ratta Core  → remaining A–F items (non-P0)
 *  · P2 Formula-Plug    → cat-formula items
 *  · P3 GA + Maths      → cat-gamaths items
 *  · P4 Revision        → rounds logged (quiz history) instead of items
 */
export function phaseProgress(done: Record<string, boolean>): PhaseProgress[] {
  const core = RATTA_ALL_ITEMS.filter(
    (i) =>
      i.cat !== "cat-formula" &&
      i.cat !== "cat-gamaths" &&
      i.cat !== "cat-skip"
  );
  const p0 = core.filter((i) => i.priority === "P0");
  const p1 = core.filter((i) => i.priority !== "P0");
  const fp = RATTA_ALL_ITEMS.filter((i) => i.cat === "cat-formula");
  const gm = RATTA_ALL_ITEMS.filter((i) => i.cat === "cat-gamaths");
  const cnt = (arr: typeof RATTA_ALL_ITEMS) => ({
    done: arr.filter((i) => done[i.id]).length, total: arr.length });
  const a = cnt(p0);
  const b = cnt(p1);
  const c = cnt(fp);
  const d = cnt(gm);
  return [
    { id: "P0", name: "First-Load Core", days: "Days 1–5", ...a },
    { id: "P1", name: "Big Rote Core", days: "Days 6–20", ...b },
    { id: "P2", name: "Formula-Plug Factory", days: "Days 21–35", ...c },
    { id: "P3", name: "GA + Maths Reps", days: "Days 36–45", ...d },
  ];
}

/** The first phase that is not 100% complete (or the last one if all done). */
export function currentPhase(p: PhaseProgress[]): PhaseProgress {
  return p.find((x) => x.total > 0 && x.done < x.total) ?? p[p.length - 1] ?? p[0];
}

// ---- flashcard mastery ----
/** A card counts as "mastered" once it has been recalled ≥ 2 times. */
export function isMastered(stat: RattaCardStat | undefined): boolean {
  return !!stat && stat.correct >= 2;
}

export function masteryStats(cardStats: Record<string, RattaCardStat>) {
  const seen = RATTA_CARDS.filter((c) => (cardStats[c.id]?.seen ?? 0) > 0);
  const mastered = RATTA_CARDS.filter((c) => isMastered(cardStats[c.id]));
  const weak = RATTA_CARDS.filter((c) => {
    const s = cardStats[c.id];
    return !!s && s.seen > 0 && !isMastered(s);
  });
  return { seenCount: seen.length, masteredCount: mastered.length, weakList: weak, total: RATTA_CARDS.length };
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
