// Core type definitions for GATE ES Notes App

export type SubjectId = "chemistry" | "microbiology";

export interface Topic {
  id: string;
  moduleId: string;
  subjectId: SubjectId;
  title: string;
  slug: string;
  /** Approx. minutes to read */
  readingTime: number;
  /** Short summary for cards & search */
  summary: string;
  /** GATE syllabus keyword tags */
  gateTags: string[];
  /** Full notes content as structured blocks */
  content: NoteBlock[];
  /** Key formulas (LaTeX-ish plain text) */
  formulas?: FormulaEntry[];
  /** Quick revision flashcard points */
  quickPoints?: string[];
  /** Linked GATE PYQ IDs */
  pyqIds?: string[];
}

export interface Module {
  id: string;
  subjectId: SubjectId;
  title: string;
  description: string;
  /** Order within subject */
  order: number;
  /** Icon name from lucide */
  icon: string;
  topicIds: string[];
}

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  gateSection: string;
  icon: string;
  color: string;
  accent: string;
  moduleIds: string[];
}

// ----- Note content as structured blocks (for rich rendering) -----

export type NoteBlock =
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string; id?: string }
  | { type: "h4"; text: string }
  | { type: "p"; text: string }
  | {
      type: "ul";
      items: string[];
      ordered?: false;
    }
  | {
      type: "ol";
      items: string[];
      ordered: true;
    }
  | { type: "formula"; text: string; caption?: string }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
      caption?: string;
    }
  | { type: "callout"; variant: "info" | "warning" | "tip" | "exam"; text: string }
  | { type: "definition"; term: string; text: string }
  | { type: "hr" }
  | {
      type: "steps";
      title?: string;
      steps: { label: string; detail: string }[];
    }
  | { type: "example"; title?: string; text: string }
  // Visual block types — embeddable diagrams, charts, and inline SVG
  | {
      type: "svg";
      /** Inline SVG markup (rendered as-is) */
      markup: string;
      /** Caption shown below the diagram */
      caption?: string;
      /** Visual ID for tracking (matches visuals.ts entries) */
      visualId?: string;
    }
  | {
      type: "diagram";
      /** Key into the visuals library (visuals.ts) */
      visualId: string;
      /** Override caption (else uses library default) */
      caption?: string;
    }
  | {
      type: "chart";
      /** Chart type — bar, line, pie, scatter */
      chartType: "bar" | "line" | "pie" | "scatter";
      title: string;
      /** X-axis labels */
      labels: string[];
      /** One or more data series (each series renders as a separate dataset) */
      series: { name: string; values: number[]; color?: string }[];
      /** X-axis label */
      xLabel?: string;
      /** Y-axis label */
      yLabel?: string;
      caption?: string;
    }
  | {
      type: "image";
      /** URL to image (relative to /public or remote https) */
      src: string;
      alt: string;
      caption?: string;
      /** Optional width in px (height auto) */
      width?: number;
    };

export interface FormulaEntry {
  name: string;
  expression: string;
  description?: string;
}

// ----- PYQ -----

export interface PYQ {
  id: string;
  year: number;
  subjectId: SubjectId;
  moduleId?: string;
  topicId?: string;
  questionNumber: string;
  marks: 1 | 2;
  type: "mcq" | "msq" | "nat";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  /** tags from syllabus */
  tags: string[];
}

// ----- Flashcards -----

export interface Flashcard {
  id: string;
  subjectId: SubjectId;
  moduleId?: string;
  topicId?: string;
  front: string;
  back: string;
  difficulty: "easy" | "medium" | "hard";
}

// ----- App navigation views -----

export type ViewId =
  | "superdash" // the new master dashboard (today-only navigation)
  | "daysession" // interactive staged day-session (WQP pattern, all 3 tracks)
  | "subject_track" // subject-specific dashboard with staged sessions (Track Dashboard)
  | "session_detail" // detailed staged session (WQP-Day-1 style, all tracks)
  | "clusterdash" // cluster dashboard — all blocks in a cluster with progress
  | "blockdash" // block dashboard — complete one block in one go (theory+PYQ+test+practice)
  | "topicdash" // topic dashboard — the deep one-page-per-topic staged study surface
  | "practicelab" // practice lab — GATE-built practice questions only, timed sets
  | "perf_history" // deep multi-aspect performance history
  | "waterplan" // Water Engineering 20-day planner board
  | "analysis" // Analysis & Insights (syllabus + PYQ investigation, embeds Pareto)
  | "deepanalytics" // Deep Exam Analytics — 6-level exam radar (L0-L5)
  | "bookmarks" // bookmarked topics
  | "calendar" // study calendar heatmap
  | "compare" // topic comparison
  | "customquiz" // custom quiz builder
  | "foundation" // foundation plan (Sec 2/3)
  | "journey" // journey/timeline view
  | "mocktest" // mock test mode
  | "numerical" // numericals (examples + NYQs)
  | "practice" // practice view
  | "review" // review session (spaced repetition)
  | "roadmap" // 15-day roadmap
  | "syllabus" // syllabus tracker
  | "lectures" // YouTube lectures (both NPTEL courses)
  | "quiz" // quiz view (topic quiz engine)
  | "dashboard"
  | "wqpday"
  | "sprint"
  | "notes"
  | "pyq"
  | "solver"
  | "pyqlib"
  | "qbank"
  | "flashcards"
  | "formulas"
  | "shortnotes"
  | "flowcharts"
  | "settings"
  | "eznumerical"
  | "playlists"
  | "month1"
  | "scorecov"
  | "triage"
  | "modelbook" // MODEL notebook — all numerical model types, answered from PYQs
  | "boosters" // IISc Score Boosters — standalone high-weightage numerical packs
  | "personalab" // persona audit lab — multi-entity multi-persona QA matrix
  | "archive" // archived older views (roadmap, foundation, playlists, month1, scorecov, triage, eznumerical, numerical)
  | "about";

// ----- §PYQ-SOLVER: 3-filter framework (Core Concept / Examiner Trap / Variable Shift) -----

/**
 * The three filters every PYQ passes through (from the user's solving framework):
 *  - core  → bare-minimum formula / theoretical recall ("eigenvalue of A − λI = 0")
 *  - trap  → examiner trick (unit change, boundary condition, last-moment statement twist, sign)
 *  - shift → student-derived harder variant ("what would I change to make this tougher?")
 */
export type FilterTag = "core" | "trap" | "shift";

/** The specific examiner-trap taxonomy used when classifying a wrong PYQ. */
export type TrapType =
  | "unit" // last-moment unit change (m → cm, L → m³)
  | "boundary" // boundary condition applied / edge of valid range
  | "statement_twist" // wording flipped ("NOT correct", "maximum" → "minimum")
  | "sign" // sign / direction convention (inflow vs outflow)
  | "formula_recall" // formula mis-remembered or wrong form used
  | "none"; // no trap — pure concept miss

/** Status of a mistake's 48-hour spaced re-attempt. */
export type ReSolveStatus = "pending" | "due" | "done_correct" | "done_wrong";

/** One row in the Error Lock Book — auto-created when a PYQ is answered wrong. */
export interface ErrorLockEntry {
  id: string;
  questionId: string;
  subjectId: SubjectId;
  moduleId?: string;
  topicId?: string;
  year?: number;
  marks?: number;
  /** ISO timestamp of the original mistake. */
  wrongAt: string;
  /** ISO timestamp when the question was originally shown. */
  shownAt?: string;
  /** How long the student struggled before seeing the solution (ms). */
  struggleMs: number;
  chosenAnswer: string;
  correctAnswer: string;
  /** Student's note on which core concept they actually missed. */
  missedConcept?: string;
  /** Which examiner trap (if any) caught them. */
  trapType: TrapType;
  /** Free-text on the trap detail / what tripped them. */
  examinerTrapNote?: string;
  /** ISO = wrongAt + 48h — when the spaced re-attempt is scheduled. */
  rescheduledAt: string;
  /** ISO when the spaced re-attempt was actually answered. */
  resolvedAt?: string;
  status: ReSolveStatus;
  reSolveAttempts: number;
  /** Whether this mistake originated from a Quality-mode or Quantity-mode session. */
  mode: "quality" | "quantity";
}

/** A student-derived harder variant of a PYQ (the "Variable Shift" filter). */
export interface VariableShift {
  id: string;
  questionId: string;
  /** What was changed ("flip units to cgs", "add a boundary at t=0", "ask for minimum not maximum"). */
  shift: string;
  /** Optional: the new harder version of the question text. */
  derivedQuestion?: string;
  createdAt: string;
}

/** A completed PYQ Solver Lab session (a focused solving block). */
export interface SolverSession {
  id: string;
  startedAt: string;
  finishedAt?: string;
  subjectId: SubjectId;
  topicId?: string;
  mode: "quality" | "quantity";
  /** Actual brush-up timer duration (ms) — target 15 min. */
  brushUpMs: number;
  questionIds: string[];
  /** Per-question solve data. */
  responses: Record<
    string,
    {
      struggleMs: number;
      revealedAt: string;
      answeredAt: string;
      chosenAnswer: string;
      correct: boolean;
      filterTag: FilterTag | null;
      variableShiftCount: number;
    }
  >;
  correctCount: number;
  totalCount: number;
}
