// ============================================================
// GATE ES 2027 · MODEL NOTEBOOK — types
// ------------------------------------------------------------
// A "Model" = one numerical question TYPE (a reusable solving
// pattern) with every variation that GATE has asked or can ask.
//
// Each ModelRecord carries:
//   • hierarchy: cluster → section → block → topic → subtopic
//   • origin:    "pyq" (pattern asked in GATE) | "new" (self-built NYQ)
//   • pyqQIds:  actual bank question ids this model answers —
//               resolved LIVE from the FM/WQP question bank so the
//               notebook always shows the real PYQ + official answer.
//   • master example: statement + given table + find + fully
//     detailed solution steps (concept → theory → formula with
//     symbol meanings → calculations → result)
//   • variants: twists GATE plays on the same model
//   • visuals:  figure kinds rendered as SVG diagrams
// ============================================================

import type { GClusterId, GFigureKind } from "../gate-es/types";

/** one row of the "Given" table */
export interface ModelGiven {
  symbol: string; // "d"
  value: string; // "50"
  unit: string; // "mm"
  meaning: string; // "tube diameter
}

/** symbol legend under every formula */
export interface ModelSymbol {
  sym: string;
  meaning: string;
}

/** formula card: name + expression + what every symbol means */
export interface ModelFormula {
  name: string;
  expr: string;
  symbols: ModelSymbol[];
  note?: string;
}

/** one fully-detailed solution step */
export interface ModelStep {
  title: string;
  /** concept / theory paragraph — WHY this step exists (rendered only when present) */
  theory?: string;
  formula?: ModelFormula;
  /** numeric calculation lines, in order */
  calc?: string[];
  /** the result line of this step */
  result?: string;
}

/** a variation of the base model (what GATE twists) */
export interface ModelVariant {
  id: string;
  title: string;
  /** what changes vs the base model, in one line */
  twist: string;
  origin: "pyq-variant" | "new-variant";
  /** actual PYQ year if this variant is a real GATE question */
  pyqYear?: string;
  statement: string;
  given?: ModelGiven[];
  /** compact but complete solution lines */
  solution: string[];
  answer: string;
}

/** SVG visual attached to a model */
export interface ModelVisual {
  kind: GFigureKind;
  caption: string;
}

export interface ModelRecord {
  /** "FM-M01" */
  id: string;
  /** family label, e.g. "Differential Manometer" */
  family: string;
  title: string;
  /** study order across the whole notebook */
  order: number;

  // ---- hierarchy (drives the 5-level filter) ----
  clusterId: GClusterId;
  blockId: string;
  topicId: string;
  subtopicId: string;

  /** "pyq" = pattern already asked in GATE; "new" = self-built model (NYQ source) */
  origin: "pyq" | "new";
  difficulty: "easy" | "medium" | "hard";
  /** how often this family shows up in GATE */
  frequency: "high" | "mid" | "low";
  marksBand: string;

  // ---- master example ----
  statement: string;
  given: ModelGiven[];
  find: string;
  solution: ModelStep[];
  finalAnswer: string;

  // ---- ANSWERED FROM PYQs ----
  /** bank question ids (kind="pyq") this model solves — resolved live */
  pyqQIds: string[];

  // ---- variations & extras ----
  variants: ModelVariant[];
  visuals: ModelVisual[];
  takeaways: string[];
  traps: { trap: string; fix: string }[];
}

/** resolved PYQ shown in the model's answer key strip */
export interface ModelPyqEntry {
  qId: string;
  year: string;
  marks: 1 | 2;
  q: string;
  answer: string;
  options: string[];
}
