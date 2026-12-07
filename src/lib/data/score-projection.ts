/**
 * HONEST SCORE PROJECTION — weightage-based, strictly told.
 *
 * The user's question: "how much i could score based weightage using this
 * plan honestly strictly telling".
 *
 * Method:
 *  - GATE ES = 100 marks: GA 15 + subject 85 across Sec 1–9
 *  - Weightage rows = 2021–2026 ES paper averages (typical + range)
 *  - Coverage rows = what the app + the 30-day water plan + done Sec 2/3
 *    actually cover, retention-adjusted (NOT naive "watched = scored")
 *  - 4 scenarios: Month-1 alone · Month-1 + done Sec 2-3 (current) ·
 *    + Month-2 full syllabus · + Month-3 revision
 *
 * HONESTY RULES baked into the numbers:
 *  - Negative marking exists (⅓ for 1-mark MCQ): raw ability ≠ marks
 *  - Retention after first pass ≈ 70–85% of solved-level ability
 *  - "Covered" topics still lose marks to exam-day variance
 *  - The water plan targets 100% *within the water cluster*, NOT 100/100
 */

export interface WeightageRow {
  id: string;
  label: string;
  short: string;
  typical: number;
  low: number;
  high: number;
  /** what's realistically achievable in THIS bucket given current coverage */
  achievableLow: number;
  achievableHigh: number;
  coverage: "full" | "strong" | "partial" | "light" | "none" | "month2";
  source: string;
  note: string;
}

export const WEIGHTAGE: WeightageRow[] = [
  {
    id: "ga",
    label: "General Aptitude",
    short: "GA",
    typical: 15,
    low: 15,
    high: 15,
    achievableLow: 10,
    achievableHigh: 13,
    coverage: "light",
    source: "GA drills in plan (side-by-side)",
    note: "15 fixed marks. Only light drills are scheduled — 10–13 is the honest band without dedicated GA prep.",
  },
  {
    id: "s1",
    label: "Mathematics Foundation (Linear Algebra · Calculus · Numerical · Probability)",
    short: "S1 Math",
    typical: 12,
    low: 10,
    high: 14,
    achievableLow: 0,
    achievableHigh: 2,
    coverage: "none",
    source: "NOTHING — zero coverage",
    note: "⚠️ THE BIGGEST LEAK. Official Sec 1, ~12 marks every year, untouched by the water plan. Caps your score ~10-12 marks below achievable.",
  },
  {
    id: "s2",
    label: "Environmental Chemistry",
    short: "S2 Chem",
    typical: 9,
    low: 7,
    high: 11,
    achievableLow: 6,
    achievableHigh: 9,
    coverage: "strong",
    source: "App notes done (24 topics, 695 blocks) + D6 bridge",
    note: "Your strongest non-water section. Retention-adjusted after the done notes.",
  },
  {
    id: "s3",
    label: "Environmental Microbiology",
    short: "S3 Micro",
    typical: 9,
    low: 7,
    high: 11,
    achievableLow: 6,
    achievableHigh: 9,
    coverage: "strong",
    source: "App notes done + D7 MPN bridge",
    note: "Second-strongest. MPN/coliform reinforced inside the water plan itself.",
  },
  {
    id: "s4",
    label: "Water Resources & Environmental Hydraulics",
    short: "S4 Water Res",
    typical: 12,
    low: 10,
    high: 14,
    achievableLow: 8,
    achievableHigh: 11,
    coverage: "strong",
    source: "Month-1: FM patch + hydrology external + demand + hydraulics + 100-topic audit",
    note: "The plan's weaker half — hydrology has no video source (external study only) and FM is a 2-episode patch. 8–11 of ~12 is honest.",
  },
  {
    id: "s5",
    label: "Water & Wastewater Treatment and Management",
    short: "S5 Treatment",
    typical: 14,
    low: 12,
    high: 15,
    achievableLow: 10,
    achievableHigh: 13,
    coverage: "full",
    source: "Month-1: P1 backbone (deepest unit depth) + kinetics patch + all audits",
    note: "The plan's strongest half — 34 P1 videos, 8 timed tests, solve-along marathons. 10–13 of ~14 with 100%-capability target inside the cluster.",
  },
  {
    id: "s6",
    label: "Air & Noise Pollution",
    short: "S6 Air",
    typical: 9,
    low: 7,
    high: 10,
    achievableLow: 0,
    achievableHigh: 2,
    coverage: "month2",
    source: "Month-2 scope — not in the 30-day plan",
    note: "⚠️ Second-biggest leak for Month-1-only scoring. ~9 marks at near-zero.",
  },
  {
    id: "s7",
    label: "Solid & Hazardous Waste",
    short: "S7 Solid",
    typical: 6,
    low: 5,
    high: 7,
    achievableLow: 0,
    achievableHigh: 1,
    coverage: "month2",
    source: "Month-2 scope",
    note: "~6 marks untouched until Month-2.",
  },
  {
    id: "s8",
    label: "Global & Regional Environmental Issues",
    short: "S8 Global",
    typical: 4,
    low: 3,
    high: 5,
    achievableLow: 0,
    achievableHigh: 1,
    coverage: "month2",
    source: "Month-2 scope (P4 has the only shared EIA lectures)",
    note: "~4 marks. Your Sec 2 chemistry (ozone, GWP) steals 1 back.",
  },
  {
    id: "s9",
    label: "Environmental Management · Energy · SD",
    short: "S9 Mgmt",
    typical: 5,
    low: 4,
    high: 6,
    achievableLow: 0,
    achievableHigh: 1,
    coverage: "month2",
    source: "Month-2/3 scope",
    note: "~5 marks untouched until Month-2.",
  },
];

/* ------------------------------------------------------------------ */
/* SCENARIOS — the strictly-honest answer                               */
/* ------------------------------------------------------------------ */

export interface Scenario {
  id: string;
  tag: string;
  title: string;
  rangeLow: number;
  rangeHigh: number;
  pctLow: number;
  pctHigh: number;
  verdict: string;
  includes: string[];
  math: string;
  color: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "a",
    tag: "A",
    title: "Month-1 water plan ONLY",
    rangeLow: 35,
    rangeHigh: 42,
    pctLow: 35,
    pctHigh: 42,
    verdict: "Not a passing strategy — a depth strike, not a paper.",
    includes: [
      "Water cluster (S4+S5) ≈ 23.4/yr → score 19–23 post-triage",
      "GA light drills → 10–13",
      "Scattered chemistry/micro overlaps → 3–5",
      "Math + Air + Solid + Mgmt ≈ 36 marks at ZERO",
    ],
    math: "≈20 (water) + ≈11 (GA) + ≈4 (scatter) − negative marking ≈ 35–42",
    color: "rose",
  },
  {
    id: "b",
    tag: "B",
    title: "Month-1 + your done Sec 2/3 (CURRENT STATE)",
    rangeLow: 48,
    rangeHigh: 55,
    pctLow: 48,
    pctHigh: 55,
    verdict: "This is where you honestly are after the 30 days.",
    includes: [
      "Water cluster (S4+S5) → 19–23 of ~23.4 (post-triage math)",
      "Sec 2 chemistry (done notes) → 6–9 of ~9",
      "Sec 3 microbiology (done notes) → 6–9 of ~9",
      "GA → 10–13",
      "Math + Sec 6–9 ≈ 36 marks at near-zero",
    ],
    math: "≈21 (water) + ≈14 (S2+S3) + ≈11 (GA) + ≈2 (scatter) − NM ≈ 48–55",
    color: "amber",
  },
  {
    id: "c",
    tag: "C",
    title: "+ Month-2 (Math + Air + Solid + Mgmt)",
    rangeLow: 78,
    rangeHigh: 85,
    pctLow: 78,
    pctHigh: 85,
    verdict: "Full syllabus covered — but first-pass only, no revision layer yet.",
    includes: [
      "Everything in B",
      "Sec 1 Math → 7–10 of ~12",
      "Sec 6 air → 6–8 of ~9",
      "Sec 7 solid → 4–5 of ~6",
      "Sec 8–9 → 4–6 of ~9",
    ],
    math: "≈21 + ≈14 + ≈11 + ≈8 (math) + ≈18 (S6-9) − NM ≈ 78–85",
    color: "teal",
  },
  {
    id: "d",
    tag: "D",
    title: "+ Month-3 (revision + full mocks)",
    rangeLow: 88,
    pctLow: 88,
    rangeHigh: 95,
    pctHigh: 95,
    verdict: "Topper band. Realistic ONLY with the full 3-month arc executed.",
    includes: [
      "Everything in C",
      "Revision layer: error-log mastery + flashcards lift retention 70% → 90%+",
      "Full-syllabus mocks weekly",
      "PYQ papers 2021–2026 solved twice",
    ],
    math: "C + ≈10 marks of retention recovery ≈ 88–95",
    color: "emerald",
  },
];

/* ------------------------------------------------------------------ */
/* THE LEAKS — ranked by marks lost                                    */
/* ------------------------------------------------------------------ */

export interface LeakRow {
  rank: number;
  leak: string;
  marksAtStake: string;
  fix: string;
  urgency: string;
}

export const LEAKS: LeakRow[] = [
  {
    rank: 1,
    leak: "Sec 1 Mathematics Foundation — zero coverage",
    marksAtStake: "≈12 marks every year",
    fix: "Dedicate a Math track (linear algebra + calculus + numerical + probability). ~25-30h. Highest ROI outside water.",
    urgency: "CRITICAL — biggest single leak",
  },
  {
    rank: 2,
    leak: "Sec 6–9 (Air, Solid, Global, Mgmt) — all Month-2",
    marksAtStake: "≈24 marks combined",
    fix: "Execute Month-2 with P4 crash (user-shared, 34v/50.2h) as the re-pass backbone + P2 depth where weak.",
    urgency: "CRITICAL for any score >55",
  },
  {
    rank: 3,
    leak: "Hydrology has NO video source",
    marksAtStake: "≈4–6 marks (wells alone = 8 PYQs/5yr)",
    fix: "External study blocks D3/D4 carry it; if you share a hydrology playlist, this flips to full-depth.",
    urgency: "HIGH — patched but sourceless",
  },
  {
    rank: 4,
    leak: "GA only light-drilled",
    marksAtStake: "≈2–4 marks left on the table",
    fix: "Daily 10-min GA drills + 5 full GA sections in Month-2/3.",
    urgency: "MEDIUM",
  },
  {
    rank: 5,
    leak: "3 partial LOs (Hardy-Cross full, distribution layouts, UASB)",
    marksAtStake: "≈1–2 marks",
    fix: "P1 #33-35 (~2h @1.75x) + P2 anaerobic cherry-pick — both user-shared.",
    urgency: "LOW — documented restore paths",
  },
];

/* ------------------------------------------------------------------ */
/* WATER-CLUSTER DEEP DIVE — where the 26 marks actually sit            */
/* ------------------------------------------------------------------ */

export const WATER_CLUSTER = {
  /** PYQ-actual from the 5 classified papers (S4 11.6 + S5 11.8 avg) */
  totalMarks: { typical: 23.4, low: 20, high: 28 },
  afterPlan: { low: 19, high: 23 },
  masteryTargetPct: 94,
  triageNote:
    "POST-TRIAGE (see syllabus-triage.ts): 465 teach minutes of zero-PYQ/fading content released → reinvested as drill reps. Kept families ≈ 22.6 marks/yr (≈96% of cluster marks). 22+ needs 93-99% accuracy on the KEPT families; in a lean year (~20 marks) 22 is mathematically out of reach.",
  breakdown: [
    { family: "Rainfall–runoff (Φ-index, Thiessen, return period) (D3)", marks: "3.0 / yr — EVERY yr", confidence: "15 pooled marks; drill ×14 + D5 2nd pass" },
    { family: "Reactor kinetics (batch/CMFR/PFR) (D21)", marks: "3.0 / yr — EVERY yr", confidence: "15 pooled incl. aeration CMFR; drill ×6 post-triage" },
    { family: "Wells & groundwater (D4)", marks: "2.6 / yr — EVERY yr", confidence: "13 pooled marks; ×12 + D5 2nd pass" },
    { family: "ASP & biological mass balance (D24-25)", marks: "2.6 / yr — EVERY yr", confidence: "13 pooled; ×14 drills post-triage" },
    { family: "Channel hydraulics (D19)", marks: "2.0 / yr — EVERY yr", confidence: "10 pooled; micro + ×4 drill" },
    { family: "Sed/coag/filt + solids train (D9-14)", marks: "2.2 / yr", confidence: "11 pooled; mechanisms deep, design released" },
    { family: "Hydrostatics + flow measurement (D1-2)", marks: "1.8 / yr (4/5)", confidence: "9 pooled; ×16 drills" },
    { family: "Pipe flow (D2)", marks: "1.6 / yr (4/5)", confidence: "8 pooled; ×10 drill" },
    { family: "Membrane / RO / ZLD (D16-17) — RISING", marks: "1 / yr & climbing", confidence: "5 marks in 2025-26 (0 before); 95m + double drill" },
    { family: "DO-sag concepts (D28)", marks: "0.8 / yr", confidence: "concept MSQs only — never a numerical" },
    { family: "Sludge mass balance (D27)", marks: "0.8 / yr", confidence: "solids balance + process MSQ; ×8 drill" },
    { family: "Sewer + crown corrosion (D19)", marks: "0.6 / yr", confidence: "Manning partial flow + 1-mark memory" },
    { family: "BOD/COD/TKN (D20-21)", marks: "0.6 / yr direct", confidence: "+ foundation under ASP & kinetics" },
  ],
};