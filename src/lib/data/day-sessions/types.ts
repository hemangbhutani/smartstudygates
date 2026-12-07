// ============================================================
// DAILY INTERACTIVE STAGED SESSION — type contracts
// ------------------------------------------------------------
// The Day-1 WQP gold-standard pattern, generalized into a
// per-day, per-track interactive session:
//
//   Stage 1 — Theory Deep Read   (checkpoint sections + active recall)
//   Stage 2 — Examples Bootcamp  (attempt → reveal steps → got-it/redo)
//   Stage 3 — PYQ Gauntlet       (interactive MCQ/MSQ/NAT, instant check)
//   Stage 4 — NYQ Round          (Predicted-2027, same interactivity)
//   Stage 5 — Timed Sprint Test  (in-view countdown, GATE-strict scoring)
//   Stage 6 — Report & Analysis  (per-stage bars + weighted mastery %)
//
// One bundle per sprint day, one session per track. The view in
// src/components/views/day-session-view.tsx renders the active
// bundle; each new day is registered in day-sessions/index.ts.
// ============================================================

export type DayTrackId = "environment" | "ga_maths" | "foundation";

export type DayDifficulty = "easy" | "medium" | "hard";

export interface DayTheorySection {
  id: string;
  label: string;
  minutes: number;
  desc: string;
  points: string[];
  /** rich deep-dive notes (WQP-Day-1 layout blocks) — rendered inline
   *  when present; `points` remain the fallback bullet view */
  blocks?: import("@/lib/types").NoteBlock[];
}

export interface DayRecallItem {
  id: string;
  label: string;
  minutes: number;
  desc: string;
}

export interface DayFormula {
  name: string;
  expression: string;
  note?: string;
}

export interface DaySymbol {
  symbol: string;
  name: string;
  unit: string;
  value?: string;
}

export interface DayExample {
  id: string;
  topicLabel: string;
  difficulty: DayDifficulty;
  marks: 1 | 2;
  question: string;
  /** WQP reveal-1 — formulas needed for this example */
  formulas?: DayFormula[];
  /** WQP reveal-2 — symbols & units table */
  symbols?: DaySymbol[];
  steps: string[];
  answer: string;
  tip?: string;
}

export interface DayQuestion {
  id: string;
  topicLabel: string;
  format: "mcq" | "msq" | "nat";
  difficulty: DayDifficulty;
  marks: 1 | 2;
  badge: string;
  /** NYQ only — the 2022-2026 asking-pattern evidence backing this
   *  GATE-2027 prediction (rendered as the TREND chip on the card). */
  trendBasis?: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface DaySprintConfig {
  label: string;
  minutes: number;
  questions: DayQuestion[];
  totalMarks: number;
  passPct: number;
  note: string;
}

export interface DayAnalysisItem {
  id: string;
  label: string;
  desc: string;
}

export interface DayExtraCard {
  id: string;
  label: string;
  desc: string;
  minutes: number;
  /** worked-example style items (attempt → reveal → got-it/redo) */
  examples: DayExample[];
  /** simple done-row (no items) — e.g. a flashcards re-pass link */
  linkTo?: "flashcards" | "pyq" | "sprint";
  linkLabel?: string;
}

export type DayAccent = "emerald" | "rose" | "amber";

export interface DayTrackSession {
  trackId: DayTrackId;
  /** tab order on the day view */
  order: 1 | 2 | 3;
  tabLabel: string;
  /** hero heading — uppercase part */
  heading: string;
  /** hero heading — accent-colored part */
  headingAccent: string;
  subtitle: string;
  gateTag: string;
  /** the session card label on the board, for cross-linking */
  sessionLabel: string;
  accent: DayAccent;
  theory: DayTheorySection[];
  theoryRecall: DayRecallItem;
  examples: DayExample[];
  pyqs: DayQuestion[];
  nyqs: DayQuestion[];
  sprint: DaySprintConfig;
  analysis: DayAnalysisItem[];
  weights: {
    theory: number;
    examples: number;
    pyqs: number;
    nyqs: number;
    sprint: number;
    analysis: number;
  };
  extras: DayExtraCard[];
  tomorrowNote: string;
  /** computed self-paced budget, e.g. "≈ 1h 40m" */
  timeBudget: string;
}

export interface DaySessionBundle {
  day: number;
  dateLabel: string;
  tracks: DayTrackSession[];
}
