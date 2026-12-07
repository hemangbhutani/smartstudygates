// ============================================================
// WQP Day 1 Mastery Session — stage configuration
// ============================================================
// Sequences the user's entire Day 1 around Water Quality
// Parameters (Physical + Chemical + Biological). The view in
// src/components/views/wqp-day-view.tsx reads this config.
// NOTE: numerical ids num-c-m2t1-9 … num-c-m2t1-30 are authored
// in ez-numerical.ts (chem-m2-t1 block) — until they land,
// filtering by these ids returns an empty list and the view
// renders an "incoming" note instead.
// ============================================================

export interface WQPTheorySection {
  id: string;
  label: string;
  minutes: number;
  desc: string;
}

export interface WQPStageDef {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  minutes: number;
  icon: string;
}

// Stage 1 theory checklist — ids match the h2 ids inside topic chem-m2-t1 notes
export const WQP_THEORY_SECTIONS: WQPTheorySection[] = [
  {
    id: "wqp-units",
    label: "§0 The Language — Units & Symbols",
    minutes: 10,
    desc: "mg/L · ppm · meq/L · 'as CaCO₃' — every GATE numerical decodes here first",
  },
  {
    id: "wqp-map",
    label: "§1 The 3-Category Map",
    minutes: 3,
    desc: "Physical · Chemical · Biological — how each category is fundamentally measured",
  },
  {
    id: "wqp-physical",
    label: "§2 Physical Parameters",
    minutes: 8,
    desc: "Turbidity, colour, taste & odour (TON), temperature, solids family, EC ↔ TDS",
  },
  {
    id: "wqp-chemical",
    label: "§3 Chemical Parameters",
    minutes: 10,
    desc: "pH, hardness, alkalinity, chloride, sulphate, fluoride, nitrate, heavy metals",
  },
  {
    id: "wqp-oxygen",
    label: "§4 Oxygen Family — DO · BOD · COD · TOC · ThOD",
    minutes: 12,
    desc: "The highest-yield numerical cluster of Section 2 — Winkler, kinetics, dichromate",
  },
  {
    id: "wqp-biological",
    label: "§5 Biological Parameters",
    minutes: 7,
    desc: "Coliforms, E. coli, MPN, membrane filtration, waterborne pathogens",
  },
  {
    id: "wqp-sampling",
    label: "§6 Sampling & Preservation",
    minutes: 3,
    desc: "Sterile / acid-washed / opaque bottles, preservatives, hold times",
  },
  {
    id: "wqp-bis",
    label: "§7 BIS 10500:2012 Master Table",
    minutes: 5,
    desc: "Acceptable vs permissible + the 'no relaxation' club",
  },
  {
    id: "wqp-methods",
    label: "§8 Lab Methods, Reagents & Beer–Lambert",
    minutes: 5,
    desc: "Parameter → reagent → indicator → endpoint — GATE's matching-question bank",
  },
  {
    id: "wqp-traps",
    label: "§9 GATE Traps & Section 4–9 Bridges",
    minutes: 5,
    desc: "The 10 classic traps + where each parameter lands in Water Engineering",
  },
];

// Stage 2 — Units & Symbols Bootcamp (EZ numerical ids, in order)
export const WQP_BOOTCAMP_IDS = [
  "num-c-m2t1-9",
  "num-c-m2t1-10",
  "num-c-m2t1-11",
  "num-c-m2t1-12",
  "num-c-m2t1-13",
  "num-c-m2t1-14",
  "num-c-m2t1-15",
];

// Stage 3 — The Numerical Ladder (grouped by level)
export const WQP_LADDER_LEVELS: { level: string; label: string; ids: string[] }[] = [
  {
    level: "L2",
    label: "pH & Hardness",
    ids: ["num-c-m2t1-16", "num-c-m2t1-17", "num-c-m2t1-18", "num-c-m2t1-19"],
  },
  {
    level: "L3",
    label: "Alkalinity Speciation",
    ids: ["num-c-m2t1-20", "num-c-m2t1-21", "num-c-m2t1-22"],
  },
  {
    level: "L4",
    label: "Dissolved Oxygen",
    ids: ["num-c-m2t1-23", "num-c-m2t1-24"],
  },
  {
    level: "L5",
    label: "BOD Ladder",
    ids: ["num-c-m2t1-25", "num-c-m2t1-26", "num-c-m2t1-27", "num-c-m2t1-28"],
  },
  {
    level: "L6",
    label: "COD & Biodegradability",
    ids: ["num-c-m2t1-29", "num-c-m2t1-30"],
  },
];

// Stage 5 — sprint scope
export const WQP_SPRINT_TOPICS = [
  "chem-m2-t1",
  "chem-m2-t4",
  "mb-m5-t2",
  "mb-m5-t3",
  "mb-m5-t4",
];

// Stage 4 — PYQ scope
export const WQP_PYQ_TOPICS = ["chem-m2-t1", "mb-m5-t3", "mb-m5-t4"];

// ----------------------------------------------------------------
// Stage cards (hero quick-nav order)
// ----------------------------------------------------------------

export const WQP_STAGES: WQPStageDef[] = [
  {
    id: "wqp-stage-1",
    num: "1",
    title: "Theory Deep Read",
    subtitle: "10 checkpoint sections through the full chem-m2-t1 notes",
    minutes: 68,
    icon: "BookOpen",
  },
  {
    id: "wqp-stage-2",
    num: "2",
    title: "Units & Symbols Bootcamp",
    subtitle: "7 beginner drills — decode mg/L, ppm, meq/L, 'as CaCO₃' before touching numbers",
    minutes: 20,
    icon: "GraduationCap",
  },
  {
    id: "wqp-stage-3",
    num: "3",
    title: "The Numerical Ladder",
    subtitle: "15 worked numericals climbing L2 → L6: pH → hardness → alkalinity → DO → BOD → COD",
    minutes: 40,
    icon: "TrendingUp",
  },
  {
    id: "wqp-stage-4",
    num: "4",
    title: "PYQ Gauntlet",
    subtitle: "Real GATE previous-year questions on WQP + coliforms — answer, then verify",
    minutes: 25,
    icon: "Trophy",
  },
  {
    id: "wqp-stage-5",
    num: "5",
    title: "Timed Mastery Sprint",
    subtitle: "25-minute exam-condition sprint · 24 questions · PYQs first",
    minutes: 25,
    icon: "Zap",
  },
  {
    id: "wqp-stage-6",
    num: "6",
    title: "Session Report",
    subtitle: "Per-stage completion, overall mastery %, and what remains",
    minutes: 2,
    icon: "FileBarChart",
  },
];

// Overall progress weights (weighted average — see wqp-day-view):
// theory 10 × 5 = 50, bootcamp 15, ladder 25, PYQ 20, sprint 10
export const WQP_WEIGHTS = {
  theory: 5, // per section (×10 sections)
  bootcamp: 15,
  ladder: 25,
  pyq: 20,
  sprint: 10,
};

/** Displayed time budget badge for the whole session */
export const WQP_TIME_BUDGET = "≈ 2h 15m";

export const WQP_SPRINT_LABEL = "WQP Mastery Sprint — Day 1";
