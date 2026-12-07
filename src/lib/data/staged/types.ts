// ============================================================
// STAGED SESSION SYSTEM — shared type contracts
// ------------------------------------------------------------
// The universal staged treatment for EVERY session, EVERY
// track, EVERY day (the WQP-Day-1 pattern, generalized):
//
//   Stage 1 — Theory + Examples (merged, topic-wise: theory
//             section → its aligned worked examples → next)
//   Stage 2 — PYQs       (previous-year / GATE-pattern Qs)
//   Stage 3 — NYQs       (predicted next-year questions)
//   Stage 4 — Sprint Test (timed, auto-scored)
//   Stage 5 — Analysis   (accuracy, weak spots, verdict)
//
// Maths-lane sessions can drop the theory items (user directive:
// only the notes section can be skipped for maths).
// ============================================================

import type { NoteBlock } from "@/lib/types";
import type { FoundationDeepNote } from "./foundation-notes-deep";

export interface StagedNoteSection {
  /** stable id, unique per session block, e.g. "wd2-n1" */
  id: string;
  /** e.g. "§1 Density & Specific Weight" */
  label: string;
  minutes: number;
  /** one-line summary of what this section covers */
  desc: string;
  /** 3-12 bullet points of ACTUAL study content — the recall spine
   *  (also the fallback rendering when `blocks` is absent) */
  points: string[];
  /** RICH deep-dive notes in the WQP-Day-1 layout format — rendered
   *  block-by-block (h3 subtopics, definition cards, formula boxes,
   *  tables, step-recipes, callouts, worked micro-examples) inside
   *  the merged Theory + Examples stage. This is the MUCH deeper
   *  topic-wise theory layer. */
  blocks?: NoteBlock[];
}

// ---------- Stage 2 — Examples ----------

export interface StagedFormula {
  /** e.g. "Capillary rise" */
  name: string;
  /** e.g. "h = 4σ·cosθ / (ρ·g·d)" — rendered in mono */
  expression: string;
  /** one-line clarification of terms / constants */
  note?: string;
}

export interface StagedSymbol {
  /** e.g. "σ" */
  symbol: string;
  /** e.g. "Surface tension" */
  name: string;
  /** e.g. "N/m" */
  unit: string;
  /** standard value if any, e.g. "0.073" */
  value?: string;
}

export interface StagedExample {
  /** stable id, e.g. "wd2-ex1" */
  id: string;
  /** e.g. "U-tube manometer" */
  topicLabel: string;
  /** the note-section id this example belongs to (e.g. "wd2-n5") — aligns it
   *  under that topic inside the merged Theory + Examples stage */
  sectionId?: string;
  difficulty: "easy" | "medium" | "hard";
  marks: 1 | 2;
  question: string;
  /** formulas needed for this example — the WQP reveal-1 panel */
  formulas?: StagedFormula[];
  /** symbols & units table — the WQP reveal-2 panel */
  symbols?: StagedSymbol[];
  /** 3-7 numbered solution steps, written as complete sentences/calculations */
  steps: string[];
  /** final answer, e.g. "2.94 kPa" */
  answer: string;
  /** examiner trap / shortcut note */
  tip?: string;
  /** one-line GATE-ES-CE speed shortcut — the fast-path a topper uses to skip full working (Track 2 speed+accuracy layer) */
  speedTag?: string;
  /** target solve time in seconds for the worked example (speed drill target) */
  timeBoxSec?: number;
}

// ---------- Stage 3/4 — PYQs & NYQs ----------

export type StagedFormat = "mcq" | "msq" | "nat";
export type StagedDifficulty = "easy" | "medium" | "hard";

export interface StagedQuestion {
  /** stable id, e.g. "wd2-pyq1" or "la-nyq2" */
  id: string;
  /** e.g. "Centre of pressure" */
  topicLabel: string;
  format: StagedFormat;
  difficulty: StagedDifficulty;
  marks: 1 | 2;
  /**
   * Honest provenance badge shown on the card:
   *   "GATE 2023 · Q.42"     — a real previous-year question
   *   "GATE-pattern · 2m"    — authored to the exact GATE pattern
   *   "Predicted 2027"       — predicted next-year question
   */
  badge: string;
  /**
   * NYQ only — the 2022-2026 asking-pattern evidence this prediction is
   * derived from, e.g. "φ-index asked GATE 2022 Q56 · 2025 Q52 · 2026 Q56".
   * Rendered as the TREND chip on the card + the evidence line under the
   * staged-session item. Grounded strictly in the 6-paper PYQ analysis.
   */
  trendBasis?: string;
  question: string;
  /** required for mcq / msq — format: ["(A) ...", "(B) ...", ...] */
  options?: string[];
  /** "(B)" for mcq, "(A), (C)" for msq, "42.5" for nat */
  correctAnswer: string;
  explanation: string;
  /** stable topic key for analytics grouping (e.g. "manometry", "eigenvalues"); defaults to a slug of topicLabel */
  topicId?: string;
  /** per-question speed budget (sec) for the sprint stage; engine derives a default from marks+difficulty if absent */
  timeBoxSec?: number;
}

// ---------- per-day / per-lane content bundles ----------

export interface WaterDayContent {
  day: number;
  /** 5-6 note sections covering the day's focus */
  notes: StagedNoteSection[];
  /** 4 worked examples */
  examples: StagedExample[];
  /** 4 GATE-pattern questions for the PYQ stage */
  pyqs: StagedQuestion[];
  /** 3 predicted next-year questions */
  nyqs: StagedQuestion[];
}

export interface LaneContent {
  laneId: "la" | "de" | "ps" | "nm" | "cal";
  examples: StagedExample[];
  pyqs: StagedQuestion[];
  nyqs: StagedQuestion[];
}

export type GaKind = "numerical" | "logical" | "verbal";

export interface GaKindContent {
  kind: GaKind;
  examples: StagedExample[];
  pyqs: StagedQuestion[];
  nyqs: StagedQuestion[];
}

export interface FoundationBiteContent {
  /** matches an ADDON_BITES id from super-tracks.ts */
  biteId: string;
  /** 3-4 expanded note sections — real study content, not stubs */
  sections: StagedNoteSection[];
  examples: StagedExample[];
  nyqs: StagedQuestion[];
  pyqs: StagedQuestion[];
}

export interface MaintNotesContent {
  id: "s2" | "s3";
  sections: StagedNoteSection[];
  /** OPTIONAL deep per-topic note (S2/S3 foundation-notes-deep lookup) —
   *  attached by maintContentForDay when a topic is on rotation.
   *  Kept optional so existing consumers compile untouched. */
  deep?: FoundationDeepNote;
}

// ---------- study artifacts (revision notes, flowcharts, etc.) ----------
//
// The "many different things" layer: attachable artifacts shown on the
// Track Dashboard. GA gets the full set; maths/environment/foundation
// get flowcharts + trap/formula sheets; every track also lists its
// staged session bundles as artifacts.

export type ArtifactKind =
  | "revision_notes"
  | "flowchart"
  | "flashcards"
  | "trap_sheet"
  | "timing_strategy"
  | "mnemonics"
  | "formula_sheet";

export type ArtifactTrack = "ga" | "maths" | "environment" | "foundation";

export interface FlowNode {
  id: string;
  label: string;
  detail?: string;
  kind: "start" | "step" | "decision" | "end";
  /** decision nodes only: option label → next node id */
  branches?: { label: string; to: string }[];
}

export interface Artifact {
  id: string;
  track: ArtifactTrack;
  kind: ArtifactKind;
  title: string;
  /** e.g. "General Aptitude · Verbal Ability" or "GATE ES · Section 5" */
  gateTag: string;
  summary: string;
  minutes: number;
  /** revision_notes / trap_sheet / formula_sheet / mnemonics */
  sections?: { label: string; points: string[] }[];
  /** flowchart */
  flow?: {
    summary: string;
    nodes: FlowNode[];
  };
  /** flashcards */
  cards?: { id: string; front: string; back: string }[];
  /** timing_strategy rows */
  timing?: { stage: string; budget: string; rule: string }[];
}

/** A staged session bundle listed as an artifact row on the dashboard. */
export interface BundleArtifactRow {
  id: string;
  title: string;
  gateTag: string;
  summary: string;
  counts: { notes: number; examples: number; pyqs: number; nyqs: number };
  minutes: number;
  /** today's session id if this bundle is on today's board (openable) */
  openSessionId: string | null;
}
