// ============================================================
// GATE ES 2027 · WHOLE-SYLLABUS TOPIC LAYER — types
// ------------------------------------------------------------
// The deep content model behind the Topic Dashboard.
//
// Hierarchy:  Cluster → Block → Topic → Subtopic
//   • Cluster  = 4 study clusters + addon track (different roles)
//   • Block    = 28 syllabus blocks (nav + strategy shell)
//   • Topic    = the deep unit of study (this file's GTopic)
//   • Subtopic = sections inside a topic's LEARN stage
//
// A topic carries EVERYTHING in one object: objectives, pedagogy,
// notes, flowcharts, short-notes, formulas, takeaways, traps,
// GATE tips and the full question bank (PYQ / NYQ / practice /
// theory / numerical — each tagged to a subtopic), plus the
// timed practice sets and the GATE-format topic test.
// ============================================================

export type GClusterId =
  | "maths"
  | "foundation"
  | "water"
  | "pollution_swm"
  | "addon";

export interface GCluster {
  id: GClusterId;
  label: string;
  short: string;
  /** one-line role of this cluster in the 3-track plan */
  role: string;
  track: string;
}

export interface GBlockMeta {
  id: string;
  cluster: GClusterId;
  section: number;
  sectionLabel: string;
  label: string;
  unit: string;
  pyqCount: number;
  marksBand: string;
  frequency: "low" | "mid" | "high";
  difficulty: "easy" | "moderate" | "hard";
  dayRange: string;
  /** block-level strategy line (shown on block dashboard) */
  strategy?: string;
}

/** lightweight topic record in the registry (full content is separate) */
export interface GTopicMeta {
  id: string;
  blockId: string;
  label: string;
  /** "full" = deep content bundle exists; "outline" = registered, content later */
  depth: "full" | "outline";
  hours: number;
  pyqCount: number;
  /** addon topics: which water topic needs this + by when */
  neededFor?: string;
  useByDay?: number;
}

// ---------- deep content ----------

export interface GSubtopic {
  id: string;
  label: string;
}

export type GFigureKind =
  | "manometer"
  | "inclined-manometer"
  | "plane-surface"
  | "curved-surface"
  | "buoyancy"
  | "velocity-triangle"
  | "flow-net"
  | "venturi"
  | "pitot"
  | "orifice"
  | "hgl-tel"
  | "pipe-system"
  | "moody"
  | "laminar-profile"
  | "channel-section"
  | "specific-energy"
  | "hydraulic-jump"
  | "gvf-profile"
  | "weir"
  // --- whole-syllabus MODEL notebook additions ---
  | "hydrograph" // storm hydrograph + baseflow separation
  | "well-drawdown" // cone of depression (Thiem / Dupuit)
  | "bod-curve" // BOD exertion curve BOD(t) = L(1 − 10^{-kt})
  | "do-sag" // Streeter-Phelps DO sag curve
  | "reactor-curve" // CMFR vs PFR conversion
  | "sed-tank" // sedimentation tank section
  | "treatment-train" // flow-sheet boxes
  | "plume" // stack plume + lapse rates
  | "noise-scale" // dB scale / limits
  | "landfill" // landfill cross-section
  | "graph";

export interface GQuestionFigure {
  kind: GFigureKind;
  caption: string;
}

export type GQuestionKind = "pyq" | "nyq" | "practice" | "theory" | "numerical";

export interface GQuestion {
  id: string;
  subtopicId: string;
  kind: GQuestionKind;
  /** for PYQs: e.g. "GATE-ES 2024" */
  pyqYear?: string;
  marks: 1 | 2;
  /** GATE pace target in seconds (1m → 90s, 2m → 180s) */
  targetSec: number;
  q: string;
  /** 4 options for MCQ/MSQ; empty for NAT (answer = number as string) */
  options: string[];
  /** index into options, or the numeric string for NAT (options empty) */
  answer: number | string;
  /** step-by-step solution lines */
  solution: string[];
  /** single concept tag (maps to a subtopic's concept list) */
  concept: string;
  /** the trap this question punishes (if any) */
  trap?: string;
  figure?: GQuestionFigure;
}

export interface GPracticeSet {
  id: string;
  label: string;
  minutes: number;
  focus: string;
  questionIds: string[];
}

export interface GTopicTest {
  /** total minutes, GATE pace */
  minutes: number;
  /** e.g. "6×1m + 5×2m = 16 marks" */
  pattern: string;
  questionIds: string[];
}

export interface GTopic {
  id: string;
  blockId: string;
  label: string;
  /** short why-this-matters line */
  why: string;
  /** priority inside the block */
  priority: "core" | "high" | "support";
  hours: number;
  /** lecture deep-links (optional) */
  lectureRefs?: { label: string; url: string }[];
  /** STAGE 0 — learning objectives */
  objectives: string[];
  /** STAGE 0 — pedagogy: the ordered way to study this topic */
  pedagogy: { title: string; detail: string }[];
  subtopics: GSubtopic[];
  /** STAGE 1 — detailed notes per subtopic */
  notes: { subtopicId: string; title: string; bullets: string[] }[];
  /** STAGE 1 — flowcharts */
  flowcharts: { subtopicId: string; title: string; steps: string[] }[];
  /** STAGE 1 — revision short-notes */
  shortNotes: { subtopicId: string; bullets: string[] }[];
  /** STAGE 1 — formula sheet */
  formulas: { subtopicId: string; name: string; expr: string; note?: string }[];
  /** key takeaways (final revision) */
  takeaways: string[];
  /** traps: what GATE uses against you */
  traps: { text: string; fix: string }[];
  /** exam tips */
  gateTips: string[];
  /** STAGE 2 — full question bank (all kinds, subtopic-tagged) */
  questions: GQuestion[];
  /** STAGE 3 — timed practice sets (2+) */
  practiceSets: GPracticeSet[];
  /** STAGE 4 — the topic test */
  test: GTopicTest;
}
