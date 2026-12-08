// ============================================================
// §PYQ-SOLVER — 3-Filter Framework data layer
// ============================================================
// Implements the solving framework the user articulated:
//   FILTER 1 · Core Concept  — bare-minimum formula / theoretical recall
//   FILTER 2 · Examiner Trap — unit change, boundary, statement twist, sign
//   FILTER 3 · Variable Shift — derive 5 harder variants from each PYQ
//
// Execution protocol:
//   · 15-min topic brush-up before any solving session
//   · 4-min struggle timer per question (no skipping the struggle)
//   · Error Lock Book — one entry per wrong PYQ
//   · 48-hour spaced re-attempt (wrong → re-solve 2 days later)
//   · Quality over Quantity (default mode)
// ============================================================

import { pyqBank } from "@/lib/data/pyq";
import type {
  ErrorLockEntry,
  FilterTag,
  PYQ,
  TrapType,
} from "@/lib/types";

/** Spaced re-attempt window: a wrong PYQ must be re-solved 48h later. */
export const RESOLVE_WINDOW_HOURS = 48;
export const RESOLVE_WINDOW_MS = RESOLVE_WINDOW_HOURS * 60 * 60 * 1000;

/** Target topic brush-up duration before a solving session (ms). */
export const BRUSH_UP_TARGET_MS = 15 * 60 * 1000;

/** Mandatory minimum struggle time per question before revealing the solution (ms). */
export const STRUGGLE_MIN_MS = 4 * 60 * 1000;

// ---------------------------------------------------------------------------
// 3-filter metadata
// ---------------------------------------------------------------------------

export interface FilterMeta {
  id: FilterTag;
  label: string;
  shortLabel: string;
  description: string;
  color: string;
  badge: string;
  icon: string; // lucide icon name
}

export const FILTERS: Record<FilterTag, FilterMeta> = {
  core: {
    id: "core",
    label: "Core Concept",
    shortLabel: "Core",
    description:
      "Bare-minimum formula or theoretical recall. e.g. eigenvalue of (A − λI) = 0. If you miss this, your fundamentals are shaky — revisit the chapter.",
    color:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900",
    badge:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/30",
    icon: "Atom",
  },
  trap: {
    id: "trap",
    label: "Examiner Trap",
    shortLabel: "Trap",
    description:
      "Tricky points the examiner plants: a last-moment unit change (m → cm), a boundary condition, a flipped statement ('NOT correct', 'maximum → minimum'), or a sign convention. Spotting these is what separates 18 from 22+.",
    color:
      "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border-rose-200 dark:border-rose-900",
    badge:
      "bg-rose-500/15 text-rose-700 dark:text-rose-300 ring-1 ring-rose-500/30",
    icon: "Bomb",
  },
  shift: {
    id: "shift",
    label: "Variable Shift",
    shortLabel: "Shift",
    description:
      "Derive 5 new harder variants from each PYQ. Ask: 'what would I change so this becomes tougher next year?' Units, boundary, data type, multi-concept, ask the inverse. This is how you turn 1 PYQ into 5.",
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200 dark:border-amber-900",
    badge:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/30",
    icon: "Shuffle",
  },
};

export const FILTER_LIST: FilterMeta[] = [FILTERS.core, FILTERS.trap, FILTERS.shift];

// ---------------------------------------------------------------------------
// Examiner-trap taxonomy
// ---------------------------------------------------------------------------

export interface TrapMeta {
  id: TrapType;
  label: string;
  hint: string;
}

export const TRAP_TYPES: TrapMeta[] = [
  {
    id: "none",
    label: "No trap — pure concept miss",
    hint: "I just didn't know the concept. Re-read the chapter.",
  },
  {
    id: "unit",
    label: "Unit change",
    hint: "Last-moment unit flip (m → cm, L → m³, g → mg).",
  },
  {
    id: "boundary",
    label: "Boundary condition",
    hint: "Applied at an edge of the valid range (t=0, x→∞, steady state).",
  },
  {
    id: "statement_twist",
    label: "Statement twist",
    hint: "Wording flipped — 'NOT correct', 'maximum' vs 'minimum'.",
  },
  {
    id: "sign",
    label: "Sign / direction",
    hint: "Inflow vs outflow, convention sign, +/- direction.",
  },
  {
    id: "formula_recall",
    label: "Formula mis-recall",
    hint: "Used the wrong form of the formula or forgot a term.",
  },
];

export function getTrapMeta(t: TrapType): TrapMeta {
  return TRAP_TYPES.find((x) => x.id === t) ?? TRAP_TYPES[0];
}

// ---------------------------------------------------------------------------
// Heuristic filter-tag suggestion (pre-fills the student's classification)
// ---------------------------------------------------------------------------

/**
 * Suggests the most likely 3-filter classification for a PYQ based on its shape.
 * This is a *suggestion* — the student confirms/overrides it after solving.
 *  · NAT questions → core (formula recall)
 *  · 2-mark MCQs with long stems → trap-leaning (examiner is hiding something)
 *  · MSQ (multiple-select) → trap-leaning
 *  · 1-mark short MCQs → core
 */
export function suggestFilterTag(p: PYQ): FilterTag {
  const stemLen = p.question.length;
  if (p.type === "nat") return "core";
  if (p.type === "msq") return "trap";
  if (p.marks === 2 && stemLen > 160) return "trap";
  if (p.marks === 1 && stemLen < 120) return "core";
  return stemLen > 220 ? "trap" : "core";
}

// ---------------------------------------------------------------------------
// Variable-shift idea generator (prompts the student with concrete shifts)
// ---------------------------------------------------------------------------

export interface ShiftIdea {
  label: string;
  prompt: string;
}

/** Concrete "what could I change?" prompts shown to the student. */
export const SHIFT_IDEAS: ShiftIdea[] = [
  {
    label: "Flip the units",
    prompt: "Convert every SI unit to CGS (or vice-versa). Does the answer scale by 10ⁿ?",
  },
  {
    label: "Apply a boundary",
    prompt: "Evaluate at the edge: t → 0, x → ∞, steady state, or the threshold value.",
  },
  {
    label: "Invert the ask",
    prompt: "If it asks for maximum, ask for minimum. If it asks 'which is correct', ask 'which is NOT'.",
  },
  {
    label: "Change the data type",
    prompt: "Swap a given value for a derived one (give rate, ask time; give concentration, ask mass).",
  },
  {
    label: "Add a second concept",
    prompt: "Chain in a second topic (e.g. add a mass balance to a kinetics question).",
  },
  {
    label: "Raise the order",
    prompt: "Go from 1-mark MCQ → 2-mark NAT, or from MCQ → MSQ (multiple correct).",
  },
];

// ---------------------------------------------------------------------------
// 48-hour re-solve scheduler
// ---------------------------------------------------------------------------

export type DueState = "pending" | "due" | "overdue" | "resolved";

export function getDueState(e: ErrorLockEntry, now = Date.now()): DueState {
  if (e.status === "done_correct") return "resolved";
  const dueMs = new Date(e.rescheduledAt).getTime();
  const diff = dueMs - now;
  if (diff <= 0) return "overdue";
  if (diff <= 2 * 60 * 60 * 1000) return "due"; // within 2h of the window
  return "pending";
}

/** Entries that are due or overdue — the student's re-solve queue for today. */
export function getDueReSolves(
  entries: ErrorLockEntry[],
  now = Date.now()
): ErrorLockEntry[] {
  return entries
    .filter((e) => e.status !== "done_correct")
    .filter((e) => {
      const state = getDueState(e, now);
      return state === "due" || state === "overdue";
    })
    .sort(
      (a, b) =>
        new Date(a.rescheduledAt).getTime() -
        new Date(b.rescheduledAt).getTime()
    );
}

/** Time until the next re-solve window opens (ms), or 0 if anything is overdue. */
export function msUntilNextDue(
  entries: ErrorLockEntry[],
  now = Date.now()
): number {
  const pending = entries
    .filter((e) => e.status !== "done_correct")
    .map((e) => new Date(e.rescheduledAt).getTime())
    .filter((t) => t > now);
  if (pending.length === 0) return 0;
  return Math.min(...pending) - now;
}

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------

export interface SolverStats {
  totalMistakes: number;
  resolved: number;
  pending: number;
  due: number;
  overdue: number;
  resolutionRate: number; // resolved / total
  /** Filter distribution across all tagged PYQs. */
  filterCounts: Record<FilterTag, number>;
  /** Trap-type distribution across the error lock book. */
  trapCounts: Record<TrapType, number>;
  /** Total student-derived harder variants created. */
  variableShifts: number;
  /** Average struggle time before reveal (ms), across the error lock book. */
  avgStruggleMs: number;
  /** Most-missed topic ids (by mistake count), worst first. */
  topWeakTopics: { topicId: string; count: number }[];
}

export function computeSolverStats(
  errorLockBook: ErrorLockEntry[],
  filterTags: Record<string, FilterTag>,
  variableShifts: Record<string, unknown[]>,
  now = Date.now()
): SolverStats {
  const totalMistakes = errorLockBook.length;
  const resolved = errorLockBook.filter(
    (e) => e.status === "done_correct"
  ).length;
  const due = errorLockBook.filter(
    (e) => getDueState(e, now) === "due"
  ).length;
  const overdue = errorLockBook.filter(
    (e) => getDueState(e, now) === "overdue"
  ).length;
  const pending = errorLockBook.filter(
    (e) =>
      e.status !== "done_correct" &&
      getDueState(e, now) === "pending"
  ).length;

  const filterCounts: Record<FilterTag, number> = { core: 0, trap: 0, shift: 0 };
  for (const tag of Object.values(filterTags)) {
    filterCounts[tag] = (filterCounts[tag] ?? 0) + 1;
  }

  const trapCounts: Record<TrapType, number> = {
    none: 0,
    unit: 0,
    boundary: 0,
    statement_twist: 0,
    sign: 0,
    formula_recall: 0,
  };
  for (const e of errorLockBook) {
    trapCounts[e.trapType] = (trapCounts[e.trapType] ?? 0) + 1;
  }

  const variableShiftsTotal = Object.values(variableShifts).reduce(
    (sum, arr) => sum + (arr?.length ?? 0),
    0
  );

  const avgStruggleMs =
    totalMistakes > 0
      ? Math.round(
          errorLockBook.reduce((sum, e) => sum + (e.struggleMs ?? 0), 0) /
            totalMistakes
        )
      : 0;

  const topicCount = new Map<string, number>();
  for (const e of errorLockBook) {
    if (!e.topicId) continue;
    topicCount.set(e.topicId, (topicCount.get(e.topicId) ?? 0) + 1);
  }
  const topWeakTopics = [...topicCount.entries()]
    .map(([topicId, count]) => ({ topicId, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    totalMistakes,
    resolved,
    pending,
    due,
    overdue,
    resolutionRate: totalMistakes > 0 ? resolved / totalMistakes : 0,
    filterCounts,
    trapCounts,
    variableShifts: variableShiftsTotal,
    avgStruggleMs,
    topWeakTopics,
  };
}

// ---------------------------------------------------------------------------
// Question selection for a solving session
// ---------------------------------------------------------------------------

/**
 * Pick a batch of PYQs for a solving session.
 * Quality mode: fewer questions, deeper struggle (5-8 per session).
 * Quantity mode: more questions, lighter struggle (12-16 per session).
 */
export function pickSessionQuestions(
  subjectId: string,
  opts: {
    topicId?: string;
    moduleId?: string;
    mode: "quality" | "quantity";
    excludeIds?: string[];
  }
): PYQ[] {
  const target = opts.mode === "quality" ? 6 : 14;
  let pool = pyqBank.filter((p) => p.subjectId === subjectId);
  if (opts.moduleId) pool = pool.filter((p) => p.moduleId === opts.moduleId);
  if (opts.topicId) pool = pool.filter((p) => p.topicId === opts.topicId);
  const excluded = new Set(opts.excludeIds ?? []);
  pool = pool.filter((p) => !excluded.has(p.id));
  // Shuffle deterministically-ish (no seed needed; freshness each session)
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  // Mix types for a balanced session
  const nats = shuffled.filter((p) => p.type === "nat");
  const mcqs = shuffled.filter((p) => p.type === "mcq");
  const msqs = shuffled.filter((p) => p.type === "msq");
  const picked: PYQ[] = [];
  const natQuota = Math.ceil(target * 0.45);
  const mcqQuota = Math.ceil(target * 0.4);
  picked.push(...nats.slice(0, natQuota));
  picked.push(...mcqs.slice(0, mcqQuota));
  picked.push(...msqs.slice(0, target - picked.length));
  // Top up if short
  if (picked.length < target) {
    for (const p of shuffled) {
      if (picked.length >= target) break;
      if (!picked.find((x) => x.id === p.id)) picked.push(p);
    }
  }
  return picked.slice(0, target);
}

// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

export function fmtMs(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function fmtRelative(iso: string, now = Date.now()): string {
  const t = new Date(iso).getTime();
  const diff = t - now;
  const abs = Math.abs(diff);
  const mins = Math.floor(abs / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  const sign = diff < 0 ? "ago" : "in";
  if (days > 0) return `${sign} ${days}d`;
  if (hours > 0) return `${sign} ${hours}h`;
  if (mins > 0) return `${sign} ${mins}m`;
  return diff < 0 ? "just now" : "now";
}
