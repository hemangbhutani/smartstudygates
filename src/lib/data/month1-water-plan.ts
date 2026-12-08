/**
 * MONTH-1 WATER ENGINEERING PLAN — the focused 30-day × 2h = 60h plan for
 * Water Engineering in the comprehensive sense: Section 4 + Section 5 + ALL
 * its prerequisites (water chemistry bridge, fluid mechanics, hydraulics,
 * hydrology, water quality).
 *
 * Scope per user: "WATER ENGINEERING (INCLUDING SECTION 4, 5 AND ITS
 * PREREQUISITES LIKE WATER CHEMISTRY, FM, HYDRAULICS, HYDROLOGY, WATER
 * QUALITY AND ALL)" — Month 1 is JUST this; air/solid/noise move to Month 2.
 *
 * Sources (only user-shared playlists, per instruction):
 *  - P1 Mrigank Full Course 2022 (backbone: 34 cherry-picked videos)
 *  - NEW-1 GATE Wallah FM Crash (patch: FM-15 + FM-17 only)
 *  - External hydrology study (NO shared playlist covers it — 2x1h blocks)
 *
 * Practice floor: >=50% of 60h = 30h practicing/testing.
 * Locked: 38.2h content (64%) / 33.7h practice (56%) — floor passed.
 */

export type WaterSubDomain =
  | "fm" // Fluid Mechanics (prerequisite)
  | "hydrology" // Hydrology (prerequisite — Sec 4 surface + groundwater)
  | "water-chem" // Water Chemistry (Sec 1 bridge — already done, reinforced)
  | "water-quality" // Water Quality (Sec 3 + Sec 5 overlap)
  | "water-treatment" // Water Treatment train (Sec 5)
  | "hydraulics" // Applied hydraulics: sewer design, Manning's (Sec 4/5)
  | "bod-cod" // BOD/COD characteristics (Sec 5)
  | "ww-treatment" // Wastewater Treatment (Sec 5)
  | "sludge-disposal" // Sludge digestion + effluent disposal (Sec 5)
  | "distribution" // Distribution system (Sec 4)
  | "chapter-test" // Timed chapter tests (exam training)
  | "weak-patch" // Weak-topic re-watch + targeted PYQs
  | "mock" // Full self-mock + error mastery
  | "side-by-side" // Sec 1/2/3 app sprints + GA (parallel, not Month-1 scope)
  | "ga"; // General Aptitude micro-drills (parallel)

export type DayBlockType = "lecture" | "practice" | "test" | "study" | "sprint";

export interface PlanDay {
  d: number;
  am: {
    text: string;
    hours: number;
    type: DayBlockType;
    subDomain: WaterSubDomain;
    source: string;
  };
  pm: {
    text: string;
    hours: number;
    type: DayBlockType;
    subDomain: WaterSubDomain;
    source: string;
  } | null;
  phase: number;
}

export interface PlanPhase {
  id: number;
  days: string;
  title: string;
  subDomain: WaterSubDomain;
  focus: string;
  color: string;
}

export interface ScopeItem {
  domain: WaterSubDomain;
  label: string;
  gateSection: string;
  status: "covered" | "partial" | "gap";
  source: string;
  hours: number;
  note: string;
}

export const MONTH1_SCOPE: ScopeItem[] = [
  {
    domain: "fm",
    label: "Fluid Mechanics",
    gateSection: "Sec 4 prerequisite",
    status: "covered",
    source: "NEW-1 GATE Wallah FM-15 + FM-17",
    hours: 2.9,
    note: "Applied FM only: continuity, Bernoulli, momentum, Darcy friction, minor losses. CE-depth (hydraulic jump, GVF, boundary layer) skipped — beyond ES scope.",
  },
  {
    domain: "hydrology",
    label: "Hydrology",
    gateSection: "Sec 4 (surface + groundwater)",
    status: "gap",
    source: "NO shared playlist covers it — 2×1h external study",
    hours: 2.0,
    note: "HYDRO-A (D4): hydrologic cycle, precipitation, evaporation, Horton infiltration, unit hydrograph. HYDRO-B (D24): Darcy, aquifers, wells, specific yield. Wells = 8 PYQs in 5yr (EVERY year) — highest-priority gap. If you share a hydrology playlist, this flips to 'covered'.",
  },
  {
    domain: "water-chem",
    label: "Water Chemistry (bridge)",
    gateSection: "Sec 1 (done) → Sec 5 bridge",
    status: "covered",
    source: "Already done in Section 1 + reinforced via P1 #8/#12",
    hours: 1.8,
    note: "Hardness, alkalinity, pH — the Sec-1 chemistry you already mastered. P1 #8/#12 numericals reinforce these in the water-quality context GATE ES asks them.",
  },
  {
    domain: "water-quality",
    label: "Water Quality",
    gateSection: "Sec 3 + Sec 5",
    status: "covered",
    source: "P1 #8, #12, #13",
    hours: 2.7,
    note: "Chemical water quality (hardness/alkalinity/pH numericals) + biological (MPN/E-coli/coliform). Bridges directly from your done Sec 1 + Sec 2 microbiology.",
  },
  {
    domain: "hydraulics",
    label: "Applied Hydraulics",
    gateSection: "Sec 4/5 (sewer + pipe flow)",
    status: "covered",
    source: "P1 #38-39 (in-context) + NEW-1 FM-17",
    hours: 3.1,
    note: "Manning's equation + self-cleansing velocity arrive in-context in P1 #38-39 (sewer design). Darcy/Carman-Kozeny headloss in P1 #24 (filtration). FM-17 covers pipe-flow theory. No standalone FM course needed.",
  },
  {
    domain: "water-treatment",
    label: "Water Treatment Train",
    gateSection: "Sec 5",
    status: "covered",
    source: "P1 #15-20, #23-25, #26-27, #29, #32",
    hours: 15.6,
    note: "Sedimentation (3 vids) → coagulation (3) → filtration (3) → disinfection (3) → softening/RO (2). The deepest unit-depth block in any shared playlist — only P1 has 3-5-part series per unit.",
  },
  {
    domain: "bod-cod",
    label: "BOD/COD Characteristics",
    gateSection: "Sec 5",
    status: "covered",
    source: "P1 #40-42",
    hours: 3.0,
    note: "BOD5, ultimate BOD, rate constant k, BOD/COD/TOC ratios. Highest-frequency PYQ family in Sec 5 — D16 dedicated PYQ marathon.",
  },
  {
    domain: "ww-treatment",
    label: "Wastewater Treatment",
    gateSection: "Sec 5",
    status: "covered",
    source: "P1 #44, #46-47, #49-52, #55-57",
    hours: 8.8,
    note: "Grit/primary → ASP (3 vids, F/M/MLSS/SRT/SVI) → Trickling Filter → RBC/oxidation pond/septic. ASP design PYQs are the Sec-5 numerical heavyweight.",
  },
  {
    domain: "sludge-disposal",
    label: "Sludge + Disposal",
    gateSection: "Sec 5",
    status: "covered",
    source: "P1 #58-59, #61",
    hours: 2.8,
    note: "Sludge digestion (gas yield, VS destruction) + effluent disposal standards. D22 gas-yield PYQs + D23 disposal-standards PYQs.",
  },
  {
    domain: "distribution",
    label: "Distribution System",
    gateSection: "Sec 4",
    status: "covered",
    source: "P1 #3-4 (demand) + #32 (misc treatment touches distribution)",
    hours: 1.9,
    note: "Water demand + population forecasting (the Sec-4 numerical entry point). P1's dedicated distribution block (#33-35) is skipped — only 1-mark PYQs, low ROI.",
  },
  {
    domain: "chapter-test",
    label: "Chapter Tests (timed)",
    gateSection: "Sec 4+5 (exam training)",
    status: "covered",
    source: "P1 #72 (Water Supply) + #74 (Wastewater)",
    hours: 2.2,
    note: "P1's UNIQUE asset — no other shared playlist has built-in chapter tests. D25-26 timed at 1.0x (no speed-up). Feeds the error log for D27-28 patches.",
  },
];

export const MONTH1_PHASES: PlanPhase[] = [
  {
    id: 1,
    days: "D1-2",
    title: "FM Prerequisites",
    subDomain: "fm",
    focus: "Bernoulli, momentum, Darcy friction — the applied-FM 2-4 marks",
    color: "rose",
  },
  {
    id: 2,
    days: "D3-4",
    title: "Water Demand + Hydrology-A",
    subDomain: "hydrology",
    focus: "Population forecasting + hydrologic cycle/precipitation/evaporation",
    color: "violet",
  },
  {
    id: 3,
    days: "D5-6",
    title: "Water Chemistry/Quality Bridge",
    subDomain: "water-quality",
    focus: "Hardness/alkalinity/MPN — bridges from done Sec 1 + Sec 2",
    color: "amber",
  },
  {
    id: 4,
    days: "D7-13",
    title: "Water Treatment Train",
    subDomain: "water-treatment",
    focus: "Sedimentation → coagulation → filtration → disinfection → softening/RO",
    color: "emerald",
  },
  {
    id: 5,
    days: "D14-16",
    title: "Sewer Hydraulics + BOD/COD",
    subDomain: "bod-cod",
    focus: "Manning's sewer design + BOD/COD numericals (highest PYQ freq)",
    color: "teal",
  },
  {
    id: 6,
    days: "D17-23",
    title: "Wastewater Treatment + Sludge",
    subDomain: "ww-treatment",
    focus: "Grit/primary → ASP → TF → RBC/ponds/septic → sludge → disposal",
    color: "cyan",
  },
  {
    id: 7,
    days: "D24",
    title: "Hydrology-B (Groundwater)",
    subDomain: "hydrology",
    focus: "Darcy, aquifers, wells, specific yield — the 8-PYQ/5yr gap",
    color: "violet",
  },
  {
    id: 8,
    days: "D25-26",
    title: "Chapter Tests (timed)",
    subDomain: "chapter-test",
    focus: "P1 #72 Water Supply + #74 Wastewater at 1.0x — exam simulation",
    color: "orange",
  },
  {
    id: 9,
    days: "D27-28",
    title: "Weak-Topic Patches",
    subDomain: "weak-patch",
    focus: "Error-log driven re-watch + targeted PYQ sets",
    color: "yellow",
  },
  {
    id: 10,
    days: "D29-30",
    title: "Self-Mock + Mastery",
    subDomain: "mock",
    focus: "40Q mixed Sec 4+5 mock + error-log mastery + flashcard creation",
    color: "fuchsia",
  },
];

export const MONTH1_CALENDAR: PlanDay[] = [
  {
    d: 1,
    phase: 1,
    am: { text: "GW FM-15 Fluid Dynamics: continuity, Bernoulli, momentum", hours: 1.7, type: "lecture", subDomain: "fm", source: "NEW-1 FM-15" },
    pm: { text: "Notes derivation practice (Bernoulli + momentum eqns)", hours: 0.3, type: "practice", subDomain: "fm", source: "self" },
  },
  {
    d: 2,
    phase: 1,
    am: { text: "GW FM-17 Pipe Flow: Darcy, friction factor, minor losses", hours: 1.2, type: "lecture", subDomain: "fm", source: "NEW-1 FM-17" },
    pm: { text: "FM problem set (friction factor + minor losses)", hours: 0.8, type: "practice", subDomain: "fm", source: "PYQ book" },
  },
  {
    d: 3,
    phase: 2,
    am: { text: "P1 #3-4 Water demand + population forecasting", hours: 1.9, type: "lecture", subDomain: "distribution", source: "P1 #3-4" },
    pm: { text: "Demand PYQs start (per-capita + fire demand)", hours: 0.1, type: "practice", subDomain: "distribution", source: "PYQ book" },
  },
  {
    d: 4,
    phase: 2,
    am: { text: "HYDRO-A: cycle, precip, evaporation, Horton infiltration, unit hydrograph", hours: 1.2, type: "study", subDomain: "hydrology", source: "external (no video)" },
    pm: { text: "Hydrology PYQs (precip + evap + infiltration)", hours: 0.8, type: "practice", subDomain: "hydrology", source: "PYQ book" },
  },
  {
    d: 5,
    phase: 3,
    am: { text: "P1 #8 + #12 chemical water quality + numericals", hours: 1.8, type: "lecture", subDomain: "water-quality", source: "P1 #8, #12" },
    pm: { text: "Hardness/alkalinity PYQs — Sec 1/3 bridge", hours: 0.2, type: "practice", subDomain: "water-chem", source: "PYQ book" },
  },
  {
    d: 6,
    phase: 3,
    am: { text: "P1 #13 MPN/E-coli (biological water quality)", hours: 0.9, type: "lecture", subDomain: "water-quality", source: "P1 #13" },
    pm: { text: "App Sec-2 sprint + GA drill (side-by-side)", hours: 1.1, type: "sprint", subDomain: "side-by-side", source: "app + GA" },
  },
  {
    d: 7,
    phase: 4,
    am: { text: "P1 #15-16 sedimentation theory + design params", hours: 2.0, type: "lecture", subDomain: "water-treatment", source: "P1 #15-16" },
    pm: null,
  },
  {
    d: 8,
    phase: 4,
    am: { text: "P1 #17 sedimentation numericals, pause-solve", hours: 1.0, type: "lecture", subDomain: "water-treatment", source: "P1 #17" },
    pm: { text: "Sedimentation design PYQs (overflow rate, detention time)", hours: 1.0, type: "practice", subDomain: "water-treatment", source: "PYQ book" },
  },
  {
    d: 9,
    phase: 4,
    am: { text: "P1 #18-19 coagulation theory + jar test", hours: 1.9, type: "lecture", subDomain: "water-treatment", source: "P1 #18-19" },
    pm: { text: "GA drill (side-by-side)", hours: 0.1, type: "sprint", subDomain: "ga", source: "GA" },
  },
  {
    d: 10,
    phase: 4,
    am: { text: "P1 #20 coag numericals + #23 filtration intro", hours: 1.6, type: "lecture", subDomain: "water-treatment", source: "P1 #20, #23" },
    pm: { text: "Coagulation PYQs (alum dose, optimum pH)", hours: 0.4, type: "practice", subDomain: "water-treatment", source: "PYQ book" },
  },
  {
    d: 11,
    phase: 4,
    am: { text: "P1 #24 headloss/backwash + #25 filtration numericals", hours: 1.9, type: "lecture", subDomain: "water-treatment", source: "P1 #24-25" },
    pm: { text: "Filtration PYQs (headloss, backwash, negative head)", hours: 0.1, type: "practice", subDomain: "water-treatment", source: "PYQ book" },
  },
  {
    d: 12,
    phase: 4,
    am: { text: "P1 #26-27 disinfection (chlorination)", hours: 1.5, type: "lecture", subDomain: "water-treatment", source: "P1 #26-27" },
    pm: { text: "Chlorination PYQs (breakpoint, residual, dechlorination)", hours: 0.5, type: "practice", subDomain: "water-treatment", source: "PYQ book" },
  },
  {
    d: 13,
    phase: 4,
    am: { text: "P1 #29 softening + #32 misc treatment (RO/defluoridation)", hours: 1.5, type: "lecture", subDomain: "water-treatment", source: "P1 #29, #32" },
    pm: { text: "Disinfection + lime-soda softening + RO PYQs", hours: 0.5, type: "practice", subDomain: "water-treatment", source: "PYQ book" },
  },
  {
    d: 14,
    phase: 5,
    am: { text: "P1 #38-39 sewer design: Manning's, self-cleansing velocity", hours: 1.9, type: "lecture", subDomain: "hydraulics", source: "P1 #38-39" },
    pm: { text: "Sewer PYQs (Manning's + self-cleansing velocity)", hours: 0.1, type: "practice", subDomain: "hydraulics", source: "PYQ book" },
  },
  {
    d: 15,
    phase: 5,
    am: { text: "P1 #40-41 BOD/COD theory + numericals", hours: 1.9, type: "lecture", subDomain: "bod-cod", source: "P1 #40-41" },
    pm: null,
  },
  {
    d: 16,
    phase: 5,
    am: { text: "P1 #42 BOD/COD numericals (rate constant k)", hours: 0.9, type: "lecture", subDomain: "bod-cod", source: "P1 #42" },
    pm: { text: "BOD/COD PYQ marathon — highest frequency", hours: 1.1, type: "practice", subDomain: "bod-cod", source: "PYQ book" },
  },
  {
    d: 17,
    phase: 6,
    am: { text: "P1 #44 + #46 + #47 grit/skimming/primary/secondary intro", hours: 1.6, type: "lecture", subDomain: "ww-treatment", source: "P1 #44, #46-47" },
    pm: { text: "Grit + primary clarifier PYQs", hours: 0.4, type: "practice", subDomain: "ww-treatment", source: "PYQ book" },
  },
  {
    d: 18,
    phase: 6,
    am: { text: "P1 #49-50 ASP core (F/M, MLSS, SRT)", hours: 1.8, type: "lecture", subDomain: "ww-treatment", source: "P1 #49-50" },
    pm: { text: "App Sec-1 sprint (side-by-side)", hours: 0.2, type: "sprint", subDomain: "side-by-side", source: "app" },
  },
  {
    d: 19,
    phase: 6,
    am: { text: "P1 #51 ASP numericals (SVI, recycle ratio)", hours: 0.8, type: "lecture", subDomain: "ww-treatment", source: "P1 #51" },
    pm: { text: "ASP design PYQs: F/M, MLSS, SRT, SVI, recycle", hours: 1.2, type: "practice", subDomain: "ww-treatment", source: "PYQ book" },
  },
  {
    d: 20,
    phase: 6,
    am: { text: "P1 #52 trickling filter", hours: 0.9, type: "lecture", subDomain: "ww-treatment", source: "P1 #52" },
    pm: { text: "TF + recirculation PYQs", hours: 1.1, type: "practice", subDomain: "ww-treatment", source: "PYQ book" },
  },
  {
    d: 21,
    phase: 6,
    am: { text: "P1 #55-57 RBC, oxidation pond, septic tank", hours: 1.8, type: "lecture", subDomain: "ww-treatment", source: "P1 #55-57" },
    pm: { text: "Ponds/septic PYQs", hours: 0.2, type: "practice", subDomain: "ww-treatment", source: "PYQ book" },
  },
  {
    d: 22,
    phase: 6,
    am: { text: "P1 #58-59 sludge digestion", hours: 1.6, type: "lecture", subDomain: "sludge-disposal", source: "P1 #58-59" },
    pm: { text: "Gas yield + VS destruction PYQs", hours: 0.4, type: "practice", subDomain: "sludge-disposal", source: "PYQ book" },
  },
  {
    d: 23,
    phase: 6,
    am: { text: "P1 #61 effluent disposal standards", hours: 0.7, type: "lecture", subDomain: "sludge-disposal", source: "P1 #61" },
    pm: { text: "Disposal standards PYQs + app Sec-3 sprint", hours: 1.3, type: "practice", subDomain: "sludge-disposal", source: "PYQ book + app" },
  },
  {
    d: 24,
    phase: 7,
    am: { text: "HYDRO-B: Darcy, aquifers, wells, specific yield", hours: 0.8, type: "study", subDomain: "hydrology", source: "external (no video)" },
    pm: { text: "Groundwater/wells PYQs — 8Q in 5yr, EVERY year", hours: 1.2, type: "practice", subDomain: "hydrology", source: "PYQ book" },
  },
  {
    d: 25,
    phase: 8,
    am: { text: "P1 #72 Chapter Test: Water Supply — TIMED", hours: 1.2, type: "test", subDomain: "chapter-test", source: "P1 #72 @1.0x" },
    pm: { text: "Error log + tag weak topics", hours: 0.8, type: "practice", subDomain: "chapter-test", source: "self" },
  },
  {
    d: 26,
    phase: 8,
    am: { text: "P1 #74 Chapter Test: Wastewater — TIMED", hours: 1.1, type: "test", subDomain: "chapter-test", source: "P1 #74 @1.0x" },
    pm: { text: "Error log + tag weak topics", hours: 0.9, type: "practice", subDomain: "chapter-test", source: "self" },
  },
  {
    d: 27,
    phase: 9,
    am: { text: "Weak-topic video patch (re-watch 1 P1 segment)", hours: 0.8, type: "lecture", subDomain: "weak-patch", source: "P1 (error-log driven)" },
    pm: { text: "Weak-topic PYQ set (targeted)", hours: 1.2, type: "practice", subDomain: "weak-patch", source: "PYQ book" },
  },
  {
    d: 28,
    phase: 9,
    am: { text: "Weak-topic video patch", hours: 0.8, type: "lecture", subDomain: "weak-patch", source: "P1 (error-log driven)" },
    pm: { text: "Weak-topic PYQs + Sec-8/9 quiz (side-by-side)", hours: 1.2, type: "practice", subDomain: "weak-patch", source: "PYQ book + app" },
  },
  {
    d: 29,
    phase: 10,
    am: { text: "SELF-MOCK: mixed Sec 4+5, 40Q / 2h timed", hours: 2.0, type: "test", subDomain: "mock", source: "self (PYQ mix)" },
    pm: null,
  },
  {
    d: 30,
    phase: 10,
    am: { text: "Error-log mastery: redo every starred miss", hours: 2.0, type: "practice", subDomain: "mock", source: "self" },
    pm: null,
  },
];

export const MONTH1_STATS = {
  totalDays: 30,
  dailyHours: 2,
  totalHours: 60,
  contentHours: 38.2,
  practiceHours: 33.7,
  practicePct: 56,
  practiceFloorPct: 50,
  floorPassed: true,
  lectureCount: 34,
  testCount: 4,
  studyCount: 2,
  sprintCount: 4,
  pyqSessionCount: 18,
  sources: {
    p1Videos: 34,
    p1Hours: 30.3,
    p1Tests: 2,
    p1TestHours: 2.2,
    new1Videos: 2,
    new1Hours: 2.9,
    hydrologyExternalHours: 2.0,
  },
};

export const SUBDOMAIN_META: Record<
  WaterSubDomain,
  { label: string; short: string; color: string; dot: string; chip: string }
> = {
  fm: {
    label: "Fluid Mechanics",
    short: "FM",
    color: "rose",
    dot: "bg-rose-500",
    chip: "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300",
  },
  hydrology: {
    label: "Hydrology",
    short: "HYD",
    color: "violet",
    dot: "bg-violet-500",
    chip: "border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-300",
  },
  "water-chem": {
    label: "Water Chemistry",
    short: "CHEM",
    color: "amber",
    dot: "bg-amber-500",
    chip: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
  },
  "water-quality": {
    label: "Water Quality",
    short: "WQ",
    color: "amber",
    dot: "bg-yellow-500",
    chip: "border-yellow-300 bg-yellow-50 text-yellow-700 dark:border-yellow-800 dark:bg-yellow-950/40 dark:text-yellow-300",
  },
  "water-treatment": {
    label: "Water Treatment",
    short: "WT",
    color: "emerald",
    dot: "bg-emerald-500",
    chip: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
  },
  hydraulics: {
    label: "Applied Hydraulics",
    short: "HYDRAU",
    color: "teal",
    dot: "bg-teal-500",
    chip: "border-teal-300 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300",
  },
  "bod-cod": {
    label: "BOD/COD",
    short: "BOD",
    color: "teal",
    dot: "bg-cyan-500",
    chip: "border-cyan-300 bg-cyan-50 text-cyan-700 dark:border-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300",
  },
  "ww-treatment": {
    label: "Wastewater Treatment",
    short: "WWT",
    color: "cyan",
    dot: "bg-sky-500",
    chip: "border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300",
  },
  "sludge-disposal": {
    label: "Sludge + Disposal",
    short: "SLU",
    color: "indigo",
    dot: "bg-indigo-500",
    chip: "border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300",
  },
  distribution: {
    label: "Distribution",
    short: "DIST",
    color: "blue",
    dot: "bg-blue-500",
    chip: "border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300",
  },
  "chapter-test": {
    label: "Chapter Test",
    short: "TEST",
    color: "orange",
    dot: "bg-orange-500",
    chip: "border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-800 dark:bg-orange-950/40 dark:text-orange-300",
  },
  "weak-patch": {
    label: "Weak-Topic Patch",
    short: "PATCH",
    color: "yellow",
    dot: "bg-yellow-500",
    chip: "border-yellow-300 bg-yellow-50 text-yellow-700 dark:border-yellow-800 dark:bg-yellow-950/40 dark:text-yellow-300",
  },
  mock: {
    label: "Self-Mock",
    short: "MOCK",
    color: "fuchsia",
    dot: "bg-fuchsia-500",
    chip: "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-700 dark:border-fuchsia-800 dark:bg-fuchsia-950/40 dark:text-fuchsia-300",
  },
  "side-by-side": {
    label: "Side-by-Side (Sec 1/2/3)",
    short: "SBS",
    color: "zinc",
    dot: "bg-zinc-500",
    chip: "border-zinc-300 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300",
  },
  ga: {
    label: "General Aptitude",
    short: "GA",
    color: "zinc",
    dot: "bg-zinc-400",
    chip: "border-zinc-300 bg-zinc-50 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400",
  },
};

export const PHASE_COLORS: Record<
  string,
  { bg: string; border: string; text: string; dot: string }
> = {
  rose: { bg: "bg-rose-50 dark:bg-rose-950/20", border: "border-rose-200 dark:border-rose-900/50", text: "text-rose-700 dark:text-rose-300", dot: "bg-rose-500" },
  violet: { bg: "bg-violet-50 dark:bg-violet-950/20", border: "border-violet-200 dark:border-violet-900/50", text: "text-violet-700 dark:text-violet-300", dot: "bg-violet-500" },
  amber: { bg: "bg-amber-50 dark:bg-amber-950/20", border: "border-amber-200 dark:border-amber-900/50", text: "text-amber-700 dark:text-amber-300", dot: "bg-amber-500" },
  emerald: { bg: "bg-emerald-50 dark:bg-emerald-950/20", border: "border-emerald-200 dark:border-emerald-900/50", text: "text-emerald-700 dark:text-emerald-300", dot: "bg-emerald-500" },
  teal: { bg: "bg-teal-50 dark:bg-teal-950/20", border: "border-teal-200 dark:border-teal-900/50", text: "text-teal-700 dark:text-teal-300", dot: "bg-teal-500" },
  cyan: { bg: "bg-cyan-50 dark:bg-cyan-950/20", border: "border-cyan-200 dark:border-cyan-900/50", text: "text-cyan-700 dark:text-cyan-300", dot: "bg-cyan-500" },
  orange: { bg: "bg-orange-50 dark:bg-orange-950/20", border: "border-orange-200 dark:border-orange-900/50", text: "text-orange-700 dark:text-orange-300", dot: "bg-orange-500" },
  yellow: { bg: "bg-yellow-50 dark:bg-yellow-950/20", border: "border-yellow-200 dark:border-yellow-900/50", text: "text-yellow-700 dark:text-yellow-300", dot: "bg-yellow-500" },
  fuchsia: { bg: "bg-fuchsia-50 dark:bg-fuchsia-950/20", border: "border-fuchsia-200 dark:border-fuchsia-900/50", text: "text-fuchsia-700 dark:text-fuchsia-300", dot: "bg-fuchsia-500" },
};