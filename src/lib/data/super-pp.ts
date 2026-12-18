// ================= SUPER PP — 3-Track Mission Control =================
// The user's directive: complete Water Engineering in 15-20 days max.
// Day 1 (WQP) is COMPLETED FULLY (user-confirmed). From Day 2 the app runs
// as a super prep platform with three parallel tracks:
//   Track A — Water Engineering (the primary sprint, the 20-day board)
//   Track B — Engineering Maths (5 timed drill lanes, Sec-1 ~12 marks)
//   Track C — General Aptitude (15-min parallel drill, 10-17 marks/yr)
//
// COLLEGE-EXAM AWARENESS (the real-world constraint, Nov-Dec 2026):
// the user's college exams overlap the sprint. Rule (user's own words):
// at most 1 day of college prep before each test; on exam/prep days the
// GA sprint and revision are NEVER skipped — GATE ES just gets less time.
// The board stays content-fixed; exam-affected days run in LIGHT mode and
// their Track A banks roll forward to the next clear day.
//
// All data below is real, extracted from the catalogued PYQ banks
// (see LIB_QUESTIONS for the live total) in pyq-library.ts — no estimates.

import { arrangedDays, banksByCluster, clusterTotals, getBank, CLUSTER_META, PHASES, pyqBanks, TOTAL_CE_QUESTIONS, type ArrangedDay, type ClusterId } from "./pyq-library";

// Library-wide derived counts (stay correct as banks are added).
export const LIB_BANKS = pyqBanks.length;
export const LIB_QUESTIONS = TOTAL_CE_QUESTIONS;
export const LIB_CLUSTER_LINE = clusterTotals()
  .map((t) => `${CLUSTER_META[t.cluster].short} ${t.questions}`)
  .join(" · ");
const WATER_POOL = (["fm", "hydrology", "water-supply", "wastewater"] as ClusterId[]).reduce(
  (s, c) => s + banksByCluster(c).reduce((t, b) => t + b.questions, 0),
  0
);

// ---------- tracks ----------

export interface SuperTrack {
  id: "water" | "maths" | "ga";
  label: string;
  tagline: string;
  color: string;
  targetMarks: string;
  pool: number; // questions in the pool
  dailyMinutes: string;
  note: string;
}

export const SUPER_TRACKS: SuperTrack[] = [
  {
    id: "water",
    label: "Water Engineering",
    tagline: "PRIMARY SPRINT — the 20-day board, FM → Hydrology → Supply → Wastewater",
    color: "#0d9488",
    targetMarks: "22+ of ~23.4/yr (S4+S5)",
    pool: WATER_POOL, // FM + HYD + WS + WW (auto-updates as banks are added)
    dailyMinutes: "75–100 min solving",
    note: "3-filter protocol on every question; every wrong answer → Error Lock Book (48-h rule). Weekly tests D7/D12/D19, full mock D20.",
  },
  {
    id: "maths",
    label: "Engineering Maths",
    tagline: "PARALLEL DRILL — 5 lanes, timed. Base is ~90% done: this is speed work, not learning",
    color: "#be185d",
    targetMarks: "10–12 of ~12 (S1)",
    pool: 932, // LA 241 + DE 151 + PS 243 + NM 78 + CAL 219 across 21 banks
    dailyMinutes: "20–25 min (≈10 timed Qs)",
    note: "One lane per sprint block. Template speed: Gumbel tables, matrix rank, ODE families, distributions, maxima/minima. Wrong templates get re-drilled next day.",
  },
  {
    id: "ga",
    label: "General Aptitude",
    tagline: "PARALLEL DRILL — 15 min/day, rotates numerical → logical → verbal weekly",
    color: "#7c3aed",
    targetMarks: "10+ of 10–17/yr",
    pool: 119, // numerical 61 + logical 34 + verbal 24
    dailyMinutes: "15 min",
    note: "Numerical first (61-Q bank, the biggest), then logical, then verbal. Mixed GA test on D19 and D20 under exam timing. NEVER skipped — even on college-exam days.",
  },
];

// ---------- maths lanes ----------

export interface MathLane {
  id: string;
  label: string;
  short: string;
  primary: string; // primary bank id (CE — closest to ES question style)
  volume: string[]; // extra-volume bank ids
  questions: number;
  assignedPhase: string; // phase id from PHASES (informational)
  assignedDays: string;
  templateFocus: string;
}

export const MATH_LANES: MathLane[] = [
  {
    id: "la",
    label: "Linear Algebra",
    short: "LA",
    primary: "em-la-ce",
    volume: ["em-la-ee", "em-la-ece", "em-la-me"],
    questions: 241,
    assignedPhase: "fm",
    assignedDays: "D2–D5",
    templateFocus: "rank/consistency, eigenvalues of 2×2 & 3×3, matrix powers, span & basis — solve CE bank first, EE/ECE volume only if templates wobble",
  },
  {
    id: "de",
    label: "Differential Equations",
    short: "DE",
    primary: "em-de-ce",
    volume: ["em-de-me", "em-de-ece", "em-de-ee"],
    questions: 151,
    assignedPhase: "hydrology",
    assignedDays: "D6–D9",
    templateFocus: "variable separable, linear first-order, exact, second-order constant-coefficient + BCs — CE bank is the drill spine",
  },
  {
    id: "ps",
    label: "Probability & Statistics",
    short: "PS",
    primary: "em-ps-ce",
    volume: ["em-ps-me", "em-ps-ee", "em-ps-ece", "em-ps-cse"],
    questions: 243,
    assignedPhase: "water",
    assignedDays: "D10–D13",
    templateFocus: "mean/variance, binomial-Poisson-normal, sampling & estimation, hypothesis basics — pairs with Gumbel/IDF statistics in hydrology",
  },
  {
    id: "nm",
    label: "Numerical Methods",
    short: "NM",
    primary: "em-nm-ce",
    volume: ["em-nm-ee", "em-nm-me"],
    questions: 78,
    assignedPhase: "ww",
    assignedDays: "D14–D16",
    templateFocus: "Newton-Raphson, secant, trapezoid/Simpson, LU & iteration convergence — ME NM added; smallest lane but now well-volumed (78 Qs / 4 banks)",
  },
  {
    id: "cal",
    label: "Calculus",
    short: "CAL",
    primary: "em-cal-ce",
    volume: ["em-cal-me", "em-cal-ece", "em-cal-ee"],
    questions: 219,
    assignedPhase: "ww",
    assignedDays: "D17–D20",
    templateFocus: "limits/continuity, maxima/minima/saddle/inflection, integration of standard forms, series convergence — the 5th lane; CE primary, ME/ECE/EE volume",
  },
];

// ---------- sprint day state ----------

export const TOTAL_SPRINT_DAYS = 20;
/** Day 1 (WQP) completed fully — user-confirmed (Thu 19 Nov 2026). */
export const SEED_DONE_DAYS: number[] = [1];

export function daysRemaining(doneDays: number[]): number {
  let remaining = 0;
  for (let d = 2; d <= TOTAL_SPRINT_DAYS; d++) {
    if (!doneDays.includes(d)) remaining++;
  }
  return remaining;
}

export function currentSprintDay(doneDays: number[]): number {
  for (let d = 1; d <= TOTAL_SPRINT_DAYS; d++) {
    if (!doneDays.includes(d)) return d;
  }
  return TOTAL_SPRINT_DAYS; // everything done → capstone day
}

export function sprintPhase(day: number): ArrangedDay["phase"] | null {
  return arrangedDays.find((d) => d.day === day)?.phase ?? null;
}

export function phaseLabel(phase: string): string {
  return PHASES.find((p) => p.id === phase)?.label ?? phase;
}

export function phaseColor(phase: string): string {
  return PHASES.find((p) => p.id === phase)?.color ?? "#6b7280";
}

/** The maths lane on duty for a given sprint day, by lane.assignedDays range.
 *  Decoupled from the water-sprint phase mapping (lanes are drill tracks that
 *  run in parallel — they get their own day-range assignment). */
export function mathsLaneForDay(day: number): MathLane | null {
  for (const lane of MATH_LANES) {
    const m = lane.assignedDays.match(/D(\d+)\s*[–-]\s*D?(\d+)/);
    if (!m) continue;
    const start = parseInt(m[1], 10);
    const end = parseInt(m[2], 10);
    if (day >= start && day <= end) return lane;
  }
  return null;
}

export function mathsLaneBanks(lane: MathLane) {
  const ids = [lane.primary, ...lane.volume];
  return ids
    .map((id) => getBank(id))
    .filter((b): b is NonNullable<typeof b> => !!b);
}

/** Human GA dose for a day, derived from the board's gaDrill field. */
export function gaDoseForDay(day: number): { kind: string; bank: string; quota: string; detail: string } | null {
  const d = arrangedDays.find((x) => x.day === day);
  if (!d) return null;
  switch (d.gaDrill) {
    case "numerical":
      return {
        kind: "Numerical Ability",
        bank: "ga-numerical",
        quota: "10 Qs · 15 min",
        detail: "The 61-Q critical bank — biggest GA pool. Work forward year-by-year.",
      };
    case "logical":
      return {
        kind: "Logical Reasoning",
        bank: "ga-logical",
        quota: "8 Qs · 15 min",
        detail: "34-Q bank: sequences, blood relations, syllogisms, data puzzles.",
      };
    case "verbal":
      return {
        kind: "Verbal Ability",
        bank: "ga-verbal",
        quota: "8 Qs · 15 min",
        detail: "24-Q bank: grammar, word pairs, reading compression. Fastest marks in the paper.",
      };
    case "test":
      return {
        kind: "Mixed GA TEST",
        bank: "ga-numerical",
        quota: "20 Qs · 25 min",
        detail: "Timed mixed GA test — numerical + logical + verbal combined, exam conditions.",
      };
  }
}

// ---------- college exam calendar (the real-world constraint) ----------
// User's datesheet, Nov–Dec 2026. Rule: 1 day before a test AT MAX for
// college prep; GA sprint + revision never skipped; GATE ES gets the
// remaining time. Light mode = Track C (15 min) + Error-Lock/short-notes
// revision (15–20 min); Track A banks roll forward, Track B optional.

export interface CollegeExam {
  date: string; // ISO yyyy-mm-dd
  name: string;
  time: string | null;
  kind: "practical" | "written";
  overlap: string; // GATE-overlap note
}

export const COLLEGE_EXAMS: CollegeExam[] = [
  { date: "2026-11-27", name: "Practical 1", time: null, kind: "practical", overlap: "No GATE overlap" },
  { date: "2026-11-30", name: "Practical 2", time: null, kind: "practical", overlap: "No GATE overlap" },
  { date: "2026-12-04", name: "Database Management Systems", time: "09:30", kind: "written", overlap: "No GATE overlap" },
  { date: "2026-12-09", name: "Elements of Real Analysis", time: "09:30", kind: "written", overlap: "HIGH — analysis revision doubles as Calculus lane work" },
  { date: "2026-12-12", name: "Elements of Modern Physics", time: "09:30", kind: "written", overlap: "Low" },
  { date: "2026-12-16", name: "Biomathematics", time: "09:30", kind: "written", overlap: "MED — population-model ODEs echo the DE lane" },
  { date: "2026-12-24", name: "Readings on Indian Diversities & Literary Movements", time: "14:30", kind: "written", overlap: "None" },
];

/** Day 1 (WQP) was completed Thu 19 Nov 2026. Day N = 19 Nov + (N-1). */
export const SPRINT_DAY_1_DATE = "2026-11-19";

export function sprintDateFor(day: number): Date {
  const d = new Date(SPRINT_DAY_1_DATE + "T00:00:00");
  d.setDate(d.getDate() + (day - 1));
  return d;
}

export function isoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}

export type DayMode = "full" | "prep" | "exam";

export interface DayModeInfo {
  mode: DayMode;
  exam: CollegeExam | null; // exam causing the mode (exam day: the exam; prep day: tomorrow's)
  reason: string;
  /** Track A banks roll forward — do not start new water content. */
  carryOver: boolean;
}

/** Mode for a sprint day: "exam" (a college test that day), "prep" (day
 *  before a WRITTEN test — practicals need no full prep day), else "full". */
export function dayModeFor(day: number): DayModeInfo {
  const date = isoDate(sprintDateFor(day));
  const next = new Date(date + "T00:00:00");
  next.setDate(next.getDate() + 1);
  const tomorrow = isoDate(next);
  const examToday = COLLEGE_EXAMS.find((e) => e.date === date);
  if (examToday) {
    return {
      mode: "exam",
      exam: examToday,
      reason: `${examToday.name} today — light dose: GA sprint + revision only. Banks roll forward.`,
      carryOver: true,
    };
  }
  const examTomorrow = COLLEGE_EXAMS.find((e) => e.date === tomorrow);
  if (examTomorrow && examTomorrow.kind === "written") {
    return {
      mode: "prep",
      exam: examTomorrow,
      reason: `${examTomorrow.name} tomorrow (09:30) — college prep day: GA sprint + revision, banks roll forward.`,
      carryOver: true,
    };
  }
  return { mode: "full", exam: null, reason: "", carryOver: false };
}

/** Mode for the REAL current date (drives buildTodayPlan). dayModeFor(day)
 *  is anchored to the board's fixed Day-1 calendar — right for the 20-day
 *  board's planning info — but the plan the user LIVES must reflect today's
 *  actual calendar: a board day that lands on a light date (D15/D16/D20 hit
 *  the Dec exam cluster) still runs its Water session on the next full day.
 *  Nothing parks forever. */
export function todayModeFor(): DayModeInfo {
  const now = new Date();
  const date = isoDate(now);
  const next = new Date(now);
  next.setDate(next.getDate() + 1);
  const tomorrow = isoDate(next);
  const examToday = COLLEGE_EXAMS.find((e) => e.date === date);
  if (examToday) {
    return {
      mode: "exam",
      exam: examToday,
      reason: `${examToday.name} today — light dose: GA sprint + revision only. Banks roll forward.`,
      carryOver: true,
    };
  }
  const examTomorrow = COLLEGE_EXAMS.find((e) => e.date === tomorrow);
  if (examTomorrow && examTomorrow.kind === "written") {
    return {
      mode: "prep",
      exam: examTomorrow,
      reason: `${examTomorrow.name} tomorrow — college prep day: GA sprint + revision, banks roll forward.`,
      carryOver: true,
    };
  }
  return { mode: "full", exam: null, reason: "", carryOver: false };
}

/** Next exam strictly after the given ISO date (for the countdown strip). */
export function nextExamFrom(iso: string): { exam: CollegeExam; daysAway: number } | null {
  const today = new Date(iso + "T00:00:00");
  for (const e of COLLEGE_EXAMS) {
    const d = new Date(e.date + "T00:00:00");
    const days = Math.round((d.getTime() - today.getTime()) / 86400000);
    if (days >= 0) return { exam: e, daysAway: days };
  }
  return null;
}

/** Test-day conflicts with the board (informational shifts):
 *  D12 (Mon 30 Nov) = Hydrology weekly test ON Practical-2 day → run the
 *  test Sun 29 Nov evening instead. D20 (Tue 8 Dec) = the full water mock
 *  ON the Real-Analysis prep day → run a 60-min version, or pull the full
 *  90-min mock forward to Sun 6 Dec. */
export const TEST_SHIFTS: { day: number; note: string }[] = [
  { day: 12, note: "Hydrology weekly test lands on Practical-2 day (Mon 30 Nov) — run the 18-Q test on Sun 29 Nov evening instead." },
  { day: 20, note: "Full water mock lands on the Real-Analysis prep day (Tue 8 Dec) — run a 60-min version that day, or pull the full 90-min mock forward to Sun 6 Dec." },
];

// ---------- the master outline (what has been done / what ships next) ----------

export type OutlineStatus = "done" | "active" | "flagship" | "later";

export interface OutlineItem {
  id: string;
  title: string;
  detail: string;
  status: OutlineStatus;
}

export interface OutlineGroup {
  id: string;
  title: string;
  blurb: string;
  items: OutlineItem[];
}

export const MASTER_OUTLINE: OutlineGroup[] = [
  {
    id: "foundation",
    title: "FOUNDATION — done",
    blurb: "Everything already built and verified in the app.",
    items: [
      {
        id: "f1",
        title: `PYQ Library — ${LIB_BANKS} banks · ${LIB_QUESTIONS} questions · all real`,
        detail:
          `Extracted from the shared PDFs with year-by-year maps, streaks, priorities. ` +
          `Cluster split: ${LIB_CLUSTER_LINE}. The "TAKE THESE" batches (Calculus ×4 + ME NM ×1 = +247 Qs → the 5th maths lane; ` +
          `Water Demand closing the water-supply cluster; 8 CE papers 2022/2023/2025/2026 = 520 mock Qs) are fully catalogued. ` +
          `The 3 GATE 2027 syllabus PDFs (ES v1+v2, GA from IIT Madras) are reference-linked, and 898 pages of Ninja Sir EE class notes ` +
          `(Water Treatment Plant + Raw Water Quality) are mapped to their sprint days. Cloud audit: every shared file is now processed.`,
        status: "done",
      },
      {
        id: "f2",
        title: "The 20-day Water Engineering board",
        detail:
          "D1 WQP → D2–D7 FM → D8–D12 Hydrology → D13–D16 Water Supply → D17–D20 Wastewater, with weekly tests (D7/D12/D19) and the D20 full water-cluster mock. Every day has assigned banks + solve minutes + GA drill.",
        status: "done",
      },
      {
        id: "f3",
        title: "Day 1 — WQP Mastery Session: COMPLETED FULLY",
        detail:
          "Theory deep-read (10 sections) → numerical bootcamp → ladder L2–L6 → PYQ gauntlet → timed sprint. User-confirmed 100% complete. WQP is the bridge topic into FM.",
        status: "done",
      },
      {
        id: "f4",
        title: "Notes + solver infrastructure",
        detail:
          "63 topics of chem/micro notes (Sec 2+3 done), PYQ Solver Lab with the 3-filter protocol + Error Lock Book (48-h rule), 532-question unified bank, flashcards, formulas, EZ numericals, Month-1 30-day plan, syllabus audit (100 topics, 0 true gaps), score projection, triage cut list.",
        status: "done",
      },
      {
        id: "f5",
        title: "College-exam calendar woven into the board",
        detail:
          "7 college events (27 Nov → 24 Dec 2026) mapped against the sprint. 5 sprint days run LIGHT (D9 Practical-1, D12 Practical-2, D15 DBMS-prep, D16 DBMS, D20 Real-Analysis-prep): GA sprint + revision never skipped, Track A rolls forward. Real-Analysis prep doubles as Calculus-lane work; Biomathematics echoes the DE lane. Two test-day conflicts auto-flagged with shifts (D12 test → Sun 29 Nov; D20 mock → 60-min version or pull to Sun 6 Dec).",
        status: "done",
      },
    ],
  },
  {
    id: "active",
    title: "ACTIVE — Days 2–20 · the sprint",
    blurb: "The 19 remaining days to Water Engineering done. Three tracks run every day.",
    items: [
      {
        id: "a1",
        title: "Track A daily protocol (75–100 min full · 0 min light)",
        detail:
          "Solve the day's assigned CE banks year-by-year with the 3-filter protocol (core / trap / shift) in the Solver Lab. Wrong answer → Error Lock Book → re-solve in 48 h. Weekly tests D7 (FM 20-Q), D12 (Hydro 18-Q, shifted to 29 Nov), D19 (Water+WW 22-Q), D20 full 30-Q mock. On LIGHT days banks roll forward — the board content never compresses, only the calendar stretches.",
        status: "active",
      },
      {
        id: "a2",
        title: "Track B daily protocol (20–25 min full · 10 min optional light)",
        detail:
          "≈10 timed questions from the day's maths lane: D2–D5 Linear Algebra → D6–D9 Differential Equations → D10–D13 Probability & Statistics → D14–D16 Numerical Methods → D17–D20 Calculus (5th lane). CE bank primary; other-branch banks are volume for weak templates only.",
        status: "active",
      },
      {
        id: "a3",
        title: "Track C daily protocol (15 min — NEVER skipped, even on exam days)",
        detail:
          "GA drill rotates with the board: numerical (D2–D4, D13–D14) → logical (D5–D8, D15–D16) → verbal (D9–D12, D17–D18) → mixed test (D19–D20). 119-Q pool. The user's rule: exam days keep GA + revision, only GATE ES loses time.",
        status: "active",
      },
      {
        id: "a4",
        title: "End-of-day ritual (10 min)",
        detail:
          "Update bank statuses in the PYQ Library, mark the day complete on the Command Center board (syncs to the server log), write the 3-line journal (what clicked / what leaked / tomorrow's first question). Errors from all three tracks feed one Error Lock Book.",
        status: "active",
      },
    ],
  },
  {
    id: "flagship",
    title: "FLAGSHIP BUILD QUEUE — the work to be done next",
    blurb: "Feature work for the flagship model, in priority order. Each item is scoped and data-ready.",
    items: [
      {
        id: "g1",
        title: "1 · Question-level bank extraction → Solver Lab integration",
        detail:
          "pdftotext the 31 CE banks into per-question JSON (stem, options, answer, year, marks) and load them into the Solver Lab so Track A solves REAL questions in-app instead of from PDFs. Start with the sprint-critical banks: fm-ocf (21 Qs), ws-qcw (33), hyd-precipitation (13), ws-treatment (11), ww-sewage-treatment (12). Auto-tag each question core/trap/shift on import.",
        status: "flagship",
      },
      {
        id: "g2",
        title: "2 · Command Center end-of-day report card",
        detail:
          "When all three tracks are checked, generate the day's report: banks cleared, lane accuracy, GA streak, errors locked, and auto-advance the board. Server-side SprintDayLog already captures completions — surface the history as a mini trend line.",
        status: "flagship",
      },
      {
        id: "g3",
        title: "3 · Error Lock Book ↔ bank stats integration",
        detail:
          "Feed wrong answers back into the PYQ Library: bank cards show live 'locked errors' count, a bank auto-flips to 'solving' when first solved, to 'mastered' when test accuracy ≥80%. The 48-h re-solve queue gets its own view filter.",
        status: "flagship",
      },
      {
        id: "g4",
        title: "4 · Maths lane drill engine",
        detail:
          "Question-level extraction for the 5 primary maths banks (em-la-ce 73, em-de-ce 53, em-ps-ce 38, em-nm-ce 28, em-cal-ce 55) with a timed 10-Q drill mode: template speed scoring, per-lane accuracy trend, weak-template re-queue.",
        status: "flagship",
      },
      {
        id: "g5",
        title: "5 · Weekly test mode (D7 / D12 / D19 / D20)",
        detail:
          "Auto-generate the board's timed tests from the extracted question pools: D7 = 20 random FM Qs/45 min, D12 = 18 Hydro/60 min (run Sun 29 Nov), D19 = 22 Water+WW/65 min, D20 = 30 mixed water cluster/90 min (60-min version on 8 Dec). Score, error-log to the Lock Book, and unlock the next phase on pass (≥80% = pass line).",
        status: "flagship",
      },
      {
        id: "g6",
        title: "6 · Hydrology external-study blocks (the one sourceless area)",
        detail:
          "D8–D11 study blocks have no shared hydrology playlist yet (the Ninja Sir notes cover water treatment + WQP only). Build the structured self-study pages (precipitation analysis, infiltration/hydrograph/floods/wells concept sheets) or wait for the user to share a hydrology playlist, then map it like P1.",
        status: "flagship",
      },
    ],
  },
  {
    id: "later",
    title: "LATER — Phase 2 (after Day 20)",
    blurb: "Unlocks after the water-engineering mock. Previews already live in the PYQ Library.",
    items: [
      {
        id: "p1",
        title: "Days 21–40 · Phase 2 board",
        detail:
          "Air Pollution (9 Qs) → Solid Waste (6) → Noise (3) → the 14 official papers as full mocks: 6 ES papers (2021→2026, the 2026 paper first as the 2027 predictor) + 8 CE papers (2022/2023/2025/2026 Set 1+2) paired by year for cross-branch calibration. College exams 12/16/24 Dec are woven in as light days. Environmental cluster banks are catalogued and ready.",
        status: "later",
      },
      {
        id: "p2",
        title: "Sec 2/3 consolidation + Month-3 revision engine",
        detail:
          "Flashcard re-pass of the 63 done topics, the triage restore list if score checks demand it, full mock rotation on ES papers, Error Lock Book final purge.",
        status: "later",
      },
    ],
  },
];

// ---------- mission math ----------

export const MISSION_MATH = {
  rows: [
    { label: "Water cluster (S4+S5)", yearly: "20–28 marks (avg 23.4)", target: "22+", color: "#0d9488" },
    { label: "Engineering Maths (S1)", yearly: "~12 marks", target: "10–12", color: "#be185d" },
    { label: "General Aptitude", yearly: "10–17 marks", target: "10+", color: "#7c3aed" },
    { label: "Sec 2+3 (already done)", yearly: "~18 marks strong", target: "hold", color: "#16a34a" },
  ],
  line: "Water 22+ · Maths 10–12 · GA 10+ — the three tracks in this sprint alone defend ~44 of the 100 marks, on top of the secured Sec 2/3 base. This is the rank engine.",
};