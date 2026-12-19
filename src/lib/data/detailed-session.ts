// ============================================================
// DETAILED STAGED SESSIONS — the WQP-Day-1 treatment for
// EVERY session of EVERY track, EVERY day.
// ------------------------------------------------------------
// Day 1 (Water Quality Parameters) got a hand-built detailed
// session: named checkpoint sections inside each stage, per-item
// minutes, question counts, and per-item completion tracking
// (wqp-day.ts + wqp-day-view.tsx).
//
// This engine GENERALIZES that treatment. buildDetailedSession()
// takes any PlannedSession from buildTodayPlan() and explodes it
// into a DetailedSession — stage cards with subtitle + minutes,
// and inside each stage a checklist of CONCRETE, named items
// (read sections, drill sets, gauntlet protocol steps, error-lock
// steps) with minutes and question counts.
//
// Coverage:
//   • GA + Maths  — Day-2 protocol (120m), standard full days
//                   (60m), light-day GA micro (15m), evening
//                   bonus micro; all 5 maths lanes get their own
//                   revision checklists + drill structure.
//   • Environment — every Water day D2–D20: regular deep session
//                   (90m), weekly-test days (2 sessions), the
//                   D20 grand finale (2 sessions).
//   • Add-on      — the daily S8/S9 learning bite + S2/S3
//                   foundation hold (25m full / 10m light).
//
// Progress: the store persists which items are checked
// (superSessionItems) so every session row can show
// "X of Y items · Z%" — the "how much done" the user asked for.
// ============================================================

import {
  waterDayFor,
  addonBiteFor,
  addonMaintenanceFor,
  WATER_DAY_PLAN,
  type PlannedSession,
  type PlannedStage,
  type StageId,
  type TodayPlan,
  type SuperSubjectId,
} from "./super-tracks";
import { MATH_LANES, mathsLaneForDay } from "./super-pp";

// ---------- types ----------

export type StageItemKind =
  | "read" // theory / notes section
  | "drill" // practice question set
  | "pyq" // previous-year-question step
  | "test" // timed test step
  | "recall" // active recall / flashcards
  | "resweep" // error-lock re-solve step
  | "report"; // final self-report step

export interface StageItem {
  /** stable id within the session — persisted in the store */
  id: string;
  label: string;
  desc?: string;
  minutes: number;
  /** question count for drill/pyq/test items */
  qCount?: number;
  kind: StageItemKind;
  /** official answer for question items — revealed when the item is checked */
  answer?: string;
  /** worked explanation for question items — revealed when the item is checked */
  explanation?: string;
  // ----- sprint per-question metadata (kind === "test" sprint Qs only) -----
  /** source StagedQuestion id — joins to the per-question answer records */
  questionId?: string;
  /** stable topic key for analytics grouping (e.g. "manometry", "eigenvalues") */
  topicId?: string;
  /** per-question speed budget in seconds (the speed+accuracy layer) */
  timeBoxSec?: number;
  /** marks weight for sprint scoring */
  marks?: number;
  /** question format — drives the answer-input UI */
  format?: "mcq" | "msq" | "nat";
  // ----- theory metadata (kind === "read" theory items only) -----
  /** rich deep-dive notes (WQP-Day-1 layout blocks) — rendered inline
   *  inside the merged Theory + Examples stage */
  blocks?: import("@/lib/types").NoteBlock[];
  /** recall-spine points (the section's bullet summary) shown as the
   *  checkpoint strip beneath the rich notes */
  spine?: string[];
  // ----- worked-example metadata (kind === "drill" items inside the
  // merged Theory + Examples stage only) -----
  /** full worked-example payload — powers the WQP-Day-1 3-reveal
   *  example card (Formulas → Symbols & Units → Steps + Answer + Tip) */
  example?: import("./staged/types").StagedExample;
  /** syllabus-verified tag (from the syllabus gate) shown as a badge */
  syllabusTag?: string;
  /** source provenance (from the user's merged-notes PDFs) shown as a badge */
  sourceTag?: string;
}

export interface StageHierarchy {
  /** e.g. "Water Engineering" / "GA + Maths" / "Add-on" */
  cluster: string;
  /** e.g. "Fluid Mechanics (Environmental Hydraulics)" / "Linear Algebra" */
  block: string;
  /** GATE ES syllabus anchor, e.g. "Section 4 · Environmental Hydraulics" */
  gateSection: string;
  /** topic count (= note sections in the merged stage) */
  topics: number;
  /** subtopic count (= h3 blocks inside the deep notes) */
  subtopics: number;
}

/** A lecture-source reference shown on the Theory + Examples stage
 *  (NPTEL W&WE playlist / FM one-shot / OCF videos / app-notes). */
export interface StageLectureRef {
  id: string;
  source: string;
  no?: number;
  title: string;
  minutes: number;
  plan: "notes" | "watch" | "skim" | "skip" | "appnotes" | "ondemand";
  speed?: string;
  note?: string;
  /** user-shared YouTube URL — the row is playable in-app when set */
  url?: string;
}

export interface DetailedStage {
  /** s1, s2, … — display order */
  id: string;
  /** maps back to the engine stage (revision / exercises / …) */
  stageId: StageId;
  num: string;
  title: string;
  subtitle: string;
  icon: string;
  minutes: number;
  items: StageItem[];
  /** CLUSTER >> BLOCK >> TOPICS >> SUBTOPICS strip (merged stage) */
  hierarchy?: StageHierarchy;
  /** lecture-source triage for this stage's day (merged stage) */
  lectures?: StageLectureRef[];
}

export interface DetailedSession {
  sessionId: string;
  subjectId: SuperSubjectId;
  title: string;
  subtitle: string;
  /** e.g. "≈ 1h 30m" */
  timeBudget: string;
  stages: DetailedStage[];
  totalItems: number;
  totalMinutes: number;
}

export interface SessionProgress {
  done: number;
  total: number;
  pct: number;
  /** stage.id → done item count */
  perStage: Record<string, number>;
  stageTotal: Record<string, number>;
}

// ---------- shared helpers ----------

/** Parse the session order (1, 2, …) back out of a session id
 *  (format: `d{day}-{subject}-s{order}`). */
export function sessionOrderFromId(id: string): number {
  const m = id.match(/-s(\d+)$/);
  return m ? parseInt(m[1], 10) : 1;
}

function fmtBudget(min: number): string {
  if (min < 60) return `≈ ${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `≈ ${h}h` : `≈ ${h}h ${m}m`;
}

/** Evenly split `total` minutes across `n` parts (larger early). */
function splitMinutes(total: number, n: number): number[] {
  if (n <= 0) return [];
  if (n === 1) return [total];
  const base = Math.floor(total / n);
  const parts = Array.from({ length: n }, () => base);
  let remainder = total - base * n;
  let i = 0;
  while (remainder > 0) {
    parts[i % n] += 1;
    remainder -= 1;
    i += 1;
  }
  return parts;
}

function toItem(
  stageKey: string,
  idx: number,
  label: string,
  minutes: number,
  kind: StageItemKind,
  desc?: string,
  qCount?: number
): StageItem {
  return { id: `${stageKey}-i${idx + 1}`, label, minutes, kind, desc, qCount };
}

// ============================================================
// GA + MATHS content
// ============================================================

/** Per-lane revision checklists — the "§-sections" of each maths
 *  lane's short notes, WQP-Day-1 style. */
const LANE_REVISION_SECTIONS: Record<
  string,
  { label: string; desc: string }[]
> = {
  la: [
    { label: "§1 Rank & Consistency — the 3 shortcut tests", desc: "rank = order → unique solution; rank < order & consistent → infinite; AX=B inconsistent → no solution" },
    { label: "§2 Eigen Mechanics — |A−λI| = 0", desc: "2×2 & 3×3 eigenvalues, trace/det identities, Cayley-Hamilton powers" },
    { label: "§3 Systems — Cramer, inverse, homogeneous", desc: "determinant ≠ 0 → unique; trivial vs non-trivial solutions" },
    { label: "§4 Special matrices — the property traps", desc: "symmetric / orthogonal / idempotent / nilpotent / involutory one-liners" },
  ],
  de: [
    { label: "§1 Order & degree + variable-separable", desc: "identify order/degree first, then separate variables" },
    { label: "§2 Linear 1st-order — integrating factor", desc: "IF = e^∫P dx; solution template y·IF = ∫Q·IF dx" },
    { label: "§3 Exact equations + reducible forms", desc: "M_y = N_x test; homogeneous & Bernoulli reductions" },
    { label: "§4 2nd-order constant-coefficient — CF + PI", desc: "auxiliary equation roots (real/repeated/complex), PI rules, boundary conditions" },
  ],
  ps: [
    { label: "§1 Mean / median / mode / variance identities", desc: "variance shortcut E[X²]−(E[X])²; effect of shift & scale" },
    { label: "§2 Distributions — binomial, Poisson, normal", desc: "when each fires, P(λ) approximation, z-table mechanics" },
    { label: "§3 Conditional probability + Bayes", desc: "partition theorem — draw the tree first" },
    { label: "§4 Sampling, estimation & hypothesis basics", desc: "standard error, CI z vs t, level of significance" },
  ],
  nm: [
    { label: "§1 Root-finding — NR, secant, bisection", desc: "iteration formulas + order of convergence (NR quadratic)" },
    { label: "§2 Interpolation — Lagrange & Newton", desc: "divided differences; forward/backward difference table traps" },
    { label: "§3 Integration — trapezoid vs Simpson", desc: "error orders h² vs h⁴; Simpson needs even intervals" },
    { label: "§4 Linear systems — LU + Gauss-Seidel", desc: "decomposition steps; diagonal-dominance convergence test" },
  ],
  cal: [
    { label: "§1 Limits & continuity — L'Hôpital discipline", desc: "check 0/0 form first; standard limits + expansions" },
    { label: "§2 Maxima / minima / saddle / inflection", desc: "Hessian test for 2-variable problems; f″ sign flip at inflection" },
    { label: "§3 Integration — standard forms + definite properties", desc: "by-parts ILATE, partial fractions; even/odd & king-property" },
    { label: "§4 Series — convergence tests", desc: "ratio, root, comparison, alternating — pick the fastest test" },
  ],
};

/** GA micro sets by GA kind (numerical / logical / verbal). */
const GA_SETS: Record<
  string,
  { label: string; desc: string; qs: number }[]
> = {
  numerical: [
    { label: "Speed arithmetic × 5", desc: "percentages, ratio-proportion, averages — no calculator, 90s/Q", qs: 5 },
    { label: "Data interpretation mini-set × 3", desc: "one table + one chart + one pie — read the axes twice", qs: 3 },
    { label: "Mixture / work / speed classic × 3", desc: "the 3 evergreen templates — write the base equation before substituting", qs: 3 },
  ],
  logical: [
    { label: "Series & patterns × 5", desc: "difference → ratio → alternate scan order", qs: 5 },
    { label: "Blood relations + direction sense × 5", desc: "draw the family map / compass path — never solve in the head", qs: 5 },
  ],
  verbal: [
    { label: "Grammar & usage × 5", desc: "subject-verb agreement, tense, prepositions", qs: 5 },
    { label: "Reading comprehension × 1 + vocab × 5", desc: "skim questions first, then passage; vocab from context", qs: 6 },
  ],
};

function gaSetKey(kind: string): string {
  const k = kind.toLowerCase();
  if (k.includes("verbal")) return "verbal";
  if (k.includes("logical") || k.includes("reason")) return "logical";
  return "numerical";
}

// ============================================================
// WATER content helpers
// ============================================================

/** The PYQ gauntlet protocol — same skeleton every water day,
 *  sized by the day's pool. */
function gauntletItems(stageKey: string, pool: number, runMinutes: number, reviewMinutes: number): StageItem[] {
  return [
    toItem(stageKey, 0, `Set the timer — ${runMinutes}m, exam condition`, 2, "pyq", "Phone away, formula sheet closed. The pool mixes the whole Water cluster, not just today's block."),
    toItem(stageKey, 1, `Run the gauntlet — ${pool} mixed PYQs`, runMinutes, "pyq", "PYQs first-pass: solve, star anything slow, GUESS-AND-GO on hard ones (mark for review).", pool),
    toItem(stageKey, 2, "Review every starred / missed Q", reviewMinutes, "resweep", "For each miss: name the missed concept + the examiner trap out loud before reading the solution."),
    toItem(stageKey, 3, "Log misses into the Error-Lock book", 3, "resweep", "Each wrong Q gets a 48h re-solve entry — trap type tagged."),
  ];
}

// ============================================================
// The master generator
// ============================================================

export function buildDetailedSession(
  session: PlannedSession,
  plan: TodayPlan
): DetailedSession {
  const order = sessionOrderFromId(session.id);
  const stages: DetailedStage[] = [];
  const sprintDay = plan.sprintDay;

  // ----------------------------------------------------------
  // SUBJECT 1 — GA + MATHS
  // ----------------------------------------------------------
  if (session.subjectId === "ga_maths") {
    const lane = mathsLaneForDay(sprintDay) ?? MATH_LANES[0];
    const laneSections = LANE_REVISION_SECTIONS[lane.id] ?? LANE_REVISION_SECTIONS.la;
    const gaKey = gaSetKey(plan.gaDose?.kind ?? "Numerical Ability");
    const gaSets = GA_SETS[gaKey] ?? GA_SETS.numerical;
    const isDay2Protocol = session.stages.length === 4 && session.totalMinutes === 120;
    const isGaMicroOnly = session.stages.length === 1 && session.stages[0]?.id === "ga_micro";
    const isEveningMicro = order === 2;

    if (isGaMicroOnly) {
      // ---- GA micro single-stage session (light-day dose OR evening bonus) ----
      const mins = splitMinutes(session.totalMinutes, gaSets.length);
      stages.push({
        id: "s1",
        stageId: "ga_micro",
        num: "1",
        title: isEveningMicro
          ? "Evening speed burst"
          : `GA micro — ${plan.gaDose?.kind ?? "Numerical"}`,
        subtitle: isEveningMicro
          ? `${plan.gaDose?.kind ?? "Numerical"} bonus round — one clean pass, no restarts`
          : plan.dayMode.mode !== "full"
            ? `${plan.dayMode.reason} — the GA dose is the one thing that never skips`
            : plan.gaDose?.quota ?? "Daily dose — accuracy before speed",
        icon: "Brain",
        minutes: session.totalMinutes,
        items: gaSets.map((s, i) =>
          toItem("s1", i, s.label, mins[i], "drill", s.desc, s.qs)
        ),
      });
    } else if (isDay2Protocol) {
      // ---- Day-2 protocol: 120m first session ----
      // Stage 1 — revision (30m): Day-1 notes + LA checklist
      stages.push({
        id: "s1",
        stageId: "revision",
        num: "1",
        title: "Revision — Day-1 recall + LA short notes",
        subtitle: "Yesterday's water notes first (memory warm-up), then the LA §-sections",
        icon: "BookOpen",
        minutes: 30,
        items: [
          toItem("s1", 0, "Day-1 recall — WQP parameters from memory", 10, "recall", "Write the 3-category map (physical / chemical / biological) + the DO-BOD-COD family from memory. Check against yesterday's notes at the END."),
          ...laneSections.map((sec, i) =>
            toItem("s1", i + 1, sec.label, 5, "read", sec.desc)
          ),
        ],
      });
      // Stage 2 — exercises (50m): LA deep drill ~20 Qs
      stages.push({
        id: "s2",
        stageId: "exercises",
        num: "2",
        title: "LA deep drill — the 20-Q ladder",
        subtitle: "Warm-up → core → challenge → speed re-run. CE bank style first, volume banks only if templates wobble",
        icon: "Pencil",
        minutes: 50,
        items: [
          toItem("s2", 0, "Warm-up × 5 — rank & consistency", 8, "drill", "Straight formula recall — builds the 90s/Q rhythm.", 5),
          toItem("s2", 1, "Core × 10 — eigenvalues + Cayley-Hamilton", 20, "drill", "2×2 fast-path + 3×3 characteristic polynomial. Power questions via C-H, never repeated multiplication.", 10),
          toItem("s2", 2, "Challenge × 3 — system solvability + special matrices", 12, "drill", "The trap zone: infinite-solution cases, idempotent/nilpotent property chains.", 3),
          toItem("s2", 3, "Speed re-run × 2 — redo the 2 slowest Qs", 10, "drill", "Target: half the original time. If still slow → flag the template for tomorrow's resweep.", 2),
        ],
      });
      // Stage 3 — GA micro (20m)
      const gaMins = splitMinutes(20, gaSets.length);
      stages.push({
        id: "s3",
        stageId: "ga_micro",
        num: "3",
        title: `GA micro — ${plan.gaDose?.kind ?? "Numerical"} + Verbal`,
        subtitle: "Two kinds back-to-back on Day 2 — the exam mixes them, so do you",
        icon: "Brain",
        minutes: 20,
        items: gaSets.map((s, i) =>
          toItem("s3", i, s.label, gaMins[i], "drill", s.desc, s.qs)
        ),
      });
      // Stage 4 — error-lock resweep (20m)
      stages.push({
        id: "s4",
        stageId: "error_lock_resweep",
        num: "4",
        title: "Error-lock resweep — clear today's misses",
        subtitle: "Every wrong drill Q gets re-solved clean before the session closes",
        icon: "RotateCw",
        minutes: 20,
        items: [
          toItem("s4", 0, "Pull today's missed Qs from the drill", 3, "resweep", "Star list from stage 2 + any GA micro misses."),
          toItem("s4", 1, "Re-solve each from scratch — no peeking", 14, "resweep", "Write the first step from memory BEFORE checking anything."),
          toItem("s4", 2, "Tag the trap: unit / sign / formula / twist", 3, "resweep", "Say it out loud, log it in the Error-Lock book."),
        ],
      });
    } else {
      // ---- standard full-day GA+Maths session (60m) ----
      const revStage = session.stages.find((s) => s.id === "revision");
      const exStage = session.stages.find((s) => s.id === "exercises");
      const gaStage = session.stages.find((s) => s.id === "ga_micro");
      const revMinutes = revStage?.minutes ?? 10;
      const exMinutes = exStage?.minutes ?? 25;

      // Stage 1 — revision: lane checklist
      const revCount = revMinutes >= 20 ? laneSections.length : 2;
      const revMins = splitMinutes(revMinutes, revCount);
      stages.push({
        id: "s1",
        stageId: "revision",
        num: "1",
        title: `Revision — ${lane.label} short notes`,
        subtitle: revMinutes >= 20
          ? "All §-sections of today's lane — read with a pen, star anything fuzzy"
          : "Compressed pass — only the 2 highest-yield sections today",
        icon: "BookOpen",
        minutes: revMinutes,
        items: (revMinutes >= 20 ? laneSections : laneSections.slice(0, 2)).map((sec, i) =>
          toItem("s1", i, sec.label, revMins[i], "read", sec.desc)
        ),
      });

      // Stage 2 — exercises: the 3-tier drill ladder
      const ladder: { label: string; desc: string; qs: number; frac: number }[] = [
        { label: `Warm-up × 5 — ${lane.short} basics`, desc: "Formula-recall level. 90s/Q cap.", qs: 5, frac: 0.28 },
        { label: `Core × 8 — timed ${Math.round(exMinutes * 0.52 / 60 * 60) || 13}m block`, desc: "Mixed templates at exam pace — this is the marks-earner.", qs: 8, frac: 0.52 },
        { label: "Challenge × 2 — the trap zone", desc: "Hardest 2 of the set. Full method writing, no shortcuts.", qs: 2, frac: 0.2 },
      ];
      const ladMins = splitMinutes(exMinutes, ladder.length);
      stages.push({
        id: "s2",
        stageId: "exercises",
        num: "2",
        title: `${lane.label} drill ladder`,
        subtitle: `${lane.templateFocus.split("—")[0].trim()} — warm-up → core → challenge`,
        icon: "Pencil",
        minutes: exMinutes,
        items: ladder.map((l, i) =>
          toItem("s2", i, l.label, ladMins[i], "drill", l.desc, l.qs)
        ),
      });

      // Stage 3 — GA micro
      const gaMins = splitMinutes(gaStage?.minutes ?? 15, gaSets.length);
      stages.push({
        id: "s3",
        stageId: "ga_micro",
        num: "3",
        title: `GA micro — ${plan.gaDose?.kind ?? "Numerical"}`,
        subtitle: plan.gaDose?.quota ?? "Daily dose — accuracy before speed",
        icon: "Brain",
        minutes: gaStage?.minutes ?? 15,
        items: gaSets.map((s, i) =>
          toItem("s3", i, s.label, gaMins[i], "drill", s.desc, s.qs)
        ),
      });
    }
  }

  // ----------------------------------------------------------
  // SUBJECT 2 — ENVIRONMENT (Water Engineering board)
  // ----------------------------------------------------------
  else if (session.subjectId === "environment") {
    const entry = waterDayFor(sprintDay);
    const isFinale = !!entry.isFinale;

    if (isFinale && order === 1) {
      // ---- D20 finale session 1: full-block formula sweep (50m) ----
      const sweep1 = ["WQP — parameters & standards", "FM — properties through pipes", "Hydrology — precipitation through wells"];
      const sweep2 = ["Water Supply — demand through distribution", "Wastewater — sewers through sludge"];
      const m1 = splitMinutes(30, sweep1.length);
      const m2 = splitMinutes(20, sweep2.length);
      stages.push({
        id: "s1",
        stageId: "revision",
        num: "1",
        title: "Formula sweep I — WQP + FM + Hydrology",
        subtitle: "Short-notes pass, block by block — write each block's 5 core formulas from memory first",
        icon: "BookOpen",
        minutes: 30,
        items: sweep1.map((s, i) =>
          toItem("s1", i, s, m1[i], "recall", "Memory-first: list the formulas, then check against short notes. Star any blank.")
        ),
      });
      stages.push({
        id: "s2",
        stageId: "revision",
        num: "2",
        title: "Formula sweep II — Water Supply + Wastewater",
        subtitle: "Design numbers matter here: SOR, weir loading, F/M, SLR, chlorine demand",
        icon: "BookOpen",
        minutes: 20,
        items: sweep2.map((s, i) =>
          toItem("s2", i, s, m2[i], "recall", "Same protocol — memory first, notes second, star the blanks.")
        ),
      });
    } else if (isFinale && order === 2) {
      // ---- D20 finale session 2: grand gauntlet (75m) ----
      stages.push({
        id: "s1",
        stageId: "pyq_mixed",
        num: "1",
        title: `Grand mixed gauntlet — full ${WATER_DAY_PLAN.reduce((s, d) => s + d.pyqPool, 0)}-PYQ pool`,
        subtitle: "25 Qs drawn from all 5 blocks, 60m exam condition — the cluster's closing exam",
        icon: "Trophy",
        minutes: 60,
        items: [
          toItem("s1", 0, "Set the timer — 60m, full exam condition", 3, "pyq", "No notes, no formula sheet, no pauses. This is the dress rehearsal."),
          toItem("s1", 1, "Grand gauntlet — 25 mixed PYQs, all 5 blocks", 50, "pyq", "Two-pass strategy: first pass everything solvable, second pass the starred.", 25),
          toItem("s1", 2, "Score it — target ≥ 70% for cluster close", 7, "report", "Below 70% → the weak block goes to the repeat queue tomorrow."),
        ],
      });
      stages.push({
        id: "s2",
        stageId: "error_lock_resweep",
        num: "2",
        title: "Error-lock purge — close every open loop",
        subtitle: "Every miss from every weekly test that never got re-solved",
        icon: "RotateCw",
        minutes: 15,
        items: [
          toItem("s2", 0, "Pull all open Error-Lock entries for the Water cluster", 3, "resweep"),
          toItem("s2", 1, "Re-solve each clean — concept + trap named out loud", 12, "resweep"),
        ],
      });
    } else if (entry.isTestDay && order === 2) {
      // ---- weekly test session ----
      const testStage = session.stages.find((s) => s.id === "pyq_mixed");
      const resweepStage = session.stages.find((s) => s.id === "error_lock_resweep");
      stages.push({
        id: "s1",
        stageId: "pyq_mixed",
        num: "1",
        title: entry.testLabel ?? "Weekly Test",
        subtitle: `${entry.pyqPool} Qs, full-block mix — the block's closing exam`,
        icon: "Trophy",
        minutes: testStage?.minutes ?? 30,
        items: [
          toItem("s1", 0, "Setup — timer, no notes, rough sheet ready", 3, "test", "Treat it like the real exam hall. Phone in another room."),
          toItem("s1", 1, `Timed run — ${entry.pyqPool} mixed Qs`, (testStage?.minutes ?? 30) - 5, "test", "One pass, no restarts. Star anything you guess.", entry.pyqPool),
          toItem("s1", 2, "Score + first-glance error scan", 2, "report", "Mark scheme strict — half-marks don't exist in GATE."),
        ],
      });
      stages.push({
        id: "s2",
        stageId: "error_lock_resweep",
        num: "2",
        title: "Test autopsy + error-lock resweep",
        subtitle: "Every miss gets named (concept), blamed (trap) and re-solved (clean)",
        icon: "RotateCw",
        minutes: resweepStage?.minutes ?? 15,
        items: [
          toItem("s2", 0, "Autopsy — classify every miss: concept / trap / silly", 5, "resweep", "Three piles. Concept misses → today's revision list. Traps → Error-Lock. Silly → speed discipline note."),
          toItem("s2", 1, "Re-solve all misses from scratch", (resweepStage?.minutes ?? 15) - 5, "resweep"),
        ],
      });
    } else {
      // ---- regular water deep session OR test-day sub-topic session ----
      const isTestDaySub = !!entry.isTestDay;
      const revStage = session.stages.find((s) => s.id === "revision");
      const exStage = session.stages.find((s) => s.id === "exercises");
      const pyqStage = session.stages.find((s) => s.id === "pyq_mixed");
      const resweepStage = session.stages.find((s) => s.id === "error_lock_resweep");
      const subs = entry.subtopics;
      const includeYesterdayLeak = sprintDay > 2 && !isTestDaySub;

      // Stage 1 — revision checkpoints (one per subtopic + leak check)
      const revItems: StageItem[] = [];
      const revMinutes = revStage?.minutes ?? 15;
      const revCount = subs.length + (includeYesterdayLeak ? 1 : 0);
      const revMins = splitMinutes(revMinutes, revCount);
      subs.forEach((sub, i) => {
        revItems.push(
          toItem("s1", i, sub, revMins[i], "read", `Checkpoint read — ${entry.focus}. Star anything fuzzy for the weekend weak-spot sweep.`)
        );
      });
      if (includeYesterdayLeak) {
        revItems.push(
          toItem("s1", subs.length, "Yesterday's leak points — 60-second recall", revMins[subs.length] ?? 3, "recall", "From yesterday's journal: what leaked? Re-derive that one thing from memory now.")
        );
      }
      stages.push({
        id: "s1",
        stageId: "revision",
        num: "1",
        title: `Revision — ${entry.focus}`,
        subtitle: `${subs.length} checkpoint${subs.length !== 1 ? "s" : ""}${includeYesterdayLeak ? " + yesterday's leak check" : ""}`,
        icon: "BookOpen",
        minutes: revMinutes,
        items: revItems,
      });

      // Stage 2 — exercises: one set per subtopic + worked example
      const exMinutes = exStage?.minutes ?? 30;
      const exSets = subs.map((sub, i) => ({
        label: sub.split(":")[0].split("(")[0].trim(),
        qs: i === 0 ? 8 : 6,
        minutes: 0,
      }));
      const exMins = splitMinutes(exMinutes, exSets.length);
      stages.push({
        id: "s2",
        stageId: "exercises",
        num: "2",
        title: `Exercises — ${entry.focus}`,
        subtitle: "One set per sub-topic, worked example first",
        icon: "Pencil",
        minutes: exMinutes,
        items: [
          ...exSets.map((s, i) =>
            toItem("s2", i, `Set ${i + 1} — ${s.label} · ${s.qs} Qs`, exMins[i], "drill", "One fully-worked example first, then timed Qs. Star anything slow.", s.qs)
          ),
        ],
      });

      // Stage 3 — PYQ gauntlet (regular days only)
      if (pyqStage) {
        const runMin = Math.round((pyqStage.minutes - 10) * 0.78);
        const reviewMin = pyqStage.minutes - 10 - runMin;
        stages.push({
          id: "s3",
          stageId: "pyq_mixed",
          num: "3",
          title: "PYQ gauntlet — mixed Water cluster",
          subtitle: `${entry.pyqPool}-Q pool · timed ${runMin}m · mixes earlier blocks too`,
          icon: "Timer",
          minutes: pyqStage.minutes,
          items: gauntletItems("s3", entry.pyqPool, runMin, reviewMin),
        });
      }

      // Stage 4 — error-lock resweep (regular days only)
      if (resweepStage) {
        const rm = resweepStage.minutes;
        stages.push({
          id: "s4",
          stageId: "error_lock_resweep",
          num: "4",
          title: "Error-lock resweep — today's misses",
          subtitle: "48h-due entries + everything missed today",
          icon: "RotateCw",
          minutes: rm,
          items: [
            toItem("s4", 0, "Pull 48h-due entries + today's starred Qs", 2, "resweep"),
            toItem("s4", 1, "Re-solve clean — first step from memory", rm - 3, "resweep"),
            toItem("s4", 2, "Log trap types (unit / sign / twist / formula)", 1, "resweep"),
          ],
        });
      }
    }
  }

  // ----------------------------------------------------------
  // SUBJECT 3 — ADD-ON (S8/S9 learn + S2/S3 hold)
  // ----------------------------------------------------------
  else if (session.subjectId === "foundation") {
    const light = plan.dayMode.mode !== "full";
    if (light) {
      // ---- light-day add-on micro (10m hold) ----
      const maint = addonMaintenanceFor(sprintDay);
      stages.push({
        id: "s1",
        stageId: "exercises",
        num: "1",
        title: maint.label,
        subtitle: "Light-day hold — one active-recall burst keeps the base warm",
        icon: "Brain",
        minutes: 10,
        items: [
          toItem("s1", 0, "Flashcard burst × 20", 7, "recall", maint.detail),
          toItem("s1", 1, "Skim any card you flipped wrong twice", 3, "read"),
        ],
      });
    } else {
      // ---- full-day add-on box (25m: 15 learn + 10 hold) ----
      const bite = addonBiteFor(sprintDay);
      const maint = addonMaintenanceFor(sprintDay);
      stages.push({
        id: "s1",
        stageId: "revision",
        num: "1",
        title: `S8/S9 learn — ${bite.label}`,
        subtitle: bite.detail,
        icon: "BookOpen",
        minutes: 15,
        items: [
          toItem("s1", 0, "Read the bite — one clean pass, pen in hand", 6, "read", "Highlight only what GATE would ask: numbers, names, years, categories."),
          toItem("s1", 1, "Active recall — 5 self-questions from memory", 6, "recall", "Cover the page: what / why / which law / which number / which year."),
          toItem("s1", 2, "Bridge — link it to one Water/Pollution example", 3, "recall", "E.g. noise → dB log math; legislation → which standard protects a stream."),
        ],
      });
      stages.push({
        id: "s2",
        stageId: "exercises",
        num: "2",
        title: maint.label,
        subtitle: "Foundation hold — secured marks stay secured",
        icon: "Brain",
        minutes: 10,
        items: [
          toItem("s2", 0, "Flashcard pass × 20", 7, "recall", maint.detail),
          toItem("s2", 1, "One-line journal — what was fuzzy?", 3, "report", "If a card flips wrong twice → add it to tomorrow's leak-points check."),
        ],
      });
    }
  }

  // Fallback: generic per-stage items (shouldn't hit, but never crash)
  if (stages.length === 0) {
    let t = 0;
    for (const stage of session.stages) {
      t += 1;
      stages.push(plannedToGenericStage(t, stage));
    }
  }

  const totalItems = stages.reduce((s, st) => s + st.items.length, 0);
  const totalMinutes = stages.reduce((s, st) => s + st.minutes, 0);

  return {
    sessionId: session.id,
    subjectId: session.subjectId,
    title: session.label,
    subtitle: session.startTimeHint,
    timeBudget: fmtBudget(session.totalMinutes),
    stages,
    totalItems,
    totalMinutes,
  };
}

/** Fallback: turn a bare planned stage into a single-item detailed stage. */
function plannedToGenericStage(n: number, stage: PlannedStage): DetailedStage {
  return {
    id: `s${n}`,
    stageId: stage.id,
    num: String(n),
    title: stage.label,
    subtitle: stage.short,
    icon: stage.icon,
    minutes: stage.minutes,
    items: [
      toItem(`s${n}`, 0, stage.label, stage.minutes, stage.id === "pyq_mixed" ? "pyq" : stage.id === "revision" ? "read" : "drill"),
    ],
  };
}

// ---------- progress computation ----------

/** Compute how much of a session is done from the persisted item ids. */
export function computeSessionProgress(
  detail: DetailedSession,
  doneItems: string[] | undefined
): SessionProgress {
  const done = new Set(doneItems ?? []);
  let doneCount = 0;
  const perStage: Record<string, number> = {};
  const stageTotal: Record<string, number> = {};
  for (const stage of detail.stages) {
    stageTotal[stage.id] = stage.items.length;
    let d = 0;
    for (const item of stage.items) {
      if (done.has(item.id)) {
        d += 1;
        doneCount += 1;
      }
    }
    perStage[stage.id] = d;
  }
  return {
    done: doneCount,
    total: detail.totalItems,
    pct: detail.totalItems === 0 ? 0 : Math.round((doneCount / detail.totalItems) * 100),
    perStage,
    stageTotal,
  };
}

/** Build detailed sessions for every planned session of a day. */
export function buildDetailedDay(plan: TodayPlan): DetailedSession[] {
  return plan.sessions.map((s) => buildDetailedSession(s, plan));
}
