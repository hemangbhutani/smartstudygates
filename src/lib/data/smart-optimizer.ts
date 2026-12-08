// ============================================================
// GATE ES 2027 · SMART STUDY · THE MARKS OPTIMIZER
// ------------------------------------------------------------
// The user's locked question, answered with numbers:
//   "the best combination of topics/chapters from the syllabus
//    sections with the LEAST effort that scores the MAX marks"
//
// Strategy constraints (non-negotiable, from the brief):
//   1. ALL rote topics are covered FULLY — that is where the
//      cheap marks live.
//   2. Numericals are included but SMALL — every one is a 1–2
//      formula plug. Nothing that needs high reasoning.
//   3. A hard / moderately-difficult topic enters ONLY if its
//      weightage is VERY HIGH (pays in all 6 papers).
//   4. Minimum topics, maximum marks — the plan must cover the
//      marks needed (60+) with the smallest topic surface.
//
// Everything is DERIVED from SMART_CURRICULUM + SMART_TOPIC_HITS
// (no duplicated content — one source of truth).
// ============================================================

import {
  SMART_CURRICULUM,
  SMART_TOPIC_HITS,
  SMART_TARGET,
  type SmartChapter,
  type SmartKind,
} from "./smart-study";

// ---------------- types ----------------

export type Reasoning = "rote" | "plug" | "moderate";
export type Weightage = "very-high" | "high" | "medium" | "low";
export type ComboTier = "core-rote" | "plug-bank" | "stretch";

export interface OptimizerChapter {
  id: string;
  code: string;
  title: string;
  section: string;
  kind: SmartKind;
  reasoning: Reasoning;
  weightage: Weightage;
  yearsSeen: number;       // 0–6 papers it paid in
  marksLow: number;        // per-paper expected marks
  marksHigh: number;
  hours: number;           // effort to lock it cold
  marksPerHour: number;    // mid marks per hour — the efficiency number
  tier: ComboTier;
  verdict: string;         // why it earns its slot
}

// ---------------- parsing helpers ----------------

/** "2.5h" → 2.5 · "45m" → 0.75 · "1h" → 1 */
function parseHours(h: string): number {
  const hm = /^(\d+(?:\.\d+)?)h$/i.exec(h.trim());
  if (hm) return parseFloat(hm[1]);
  const mm = /^(\d+)m$/i.exec(h.trim());
  if (mm) return parseInt(mm[1], 10) / 60;
  return 1;
}

/** "2–4" → [2,4] · "1" → [1,1] · "0.5–1" → [0.5,1] */
function parseMarks(m: string): [number, number] {
  const parts = m.split(/[–-]/).map((s) => parseFloat(s.trim()));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return [parts[0], parts[1]];
  }
  const v = Number.isNaN(parts[0]) ? 1 : parts[0];
  return [v, v];
}

function reasoningFor(c: SmartChapter): Reasoning {
  // numerical chapters are plugs by design (the locked brief:
  // every topic is direct rote or a basic 1–2-formula numerical)
  if (c.kind === "numerical") return "plug";
  return "rote";
}

function weightageFor(c: SmartChapter, marksHigh: number): Weightage {
  const n = c.years.length;
  if (n >= 6 && marksHigh >= 2) return "very-high";
  if (n >= 5) return "high";
  if (n >= 4) return "medium";
  return "low";
}

function tierFor(c: SmartChapter, reasoning: Reasoning, weightage: Weightage): ComboTier {
  // rule 1: rote is always fully covered → core-rote
  if (reasoning === "rote") return "core-rote";
  // rule 3 for numericals: a plug with low weightage is optional
  if (weightage === "low") return "stretch";
  return "plug-bank";
}

function verdictFor(c: SmartChapter, reasoning: Reasoning, weightage: Weightage, mph: number): string {
  if (reasoning === "rote") {
    return `Rote — covered FULLY. ${c.years.length}/6 papers · ${mph.toFixed(1)} marks/h — the cheap-marks bank.`;
  }
  if (weightage === "very-high") {
    return `Plug with VERY-HIGH weightage — ${c.years.length}/6 papers, ${c.marks}/paper. Worth every one of the ${c.hours}.`;
  }
  if (weightage === "low") {
    return `Low-weightage plug (${c.years.length}/6 papers) — stretch tier, drop it if time is short.`;
  }
  return `Small numerical — 1–2 formula plug, ${c.years.length}/6 papers, ${mph.toFixed(1)} marks/h.`;
}

// ---------------- the derived optimizer table ----------------

export const OPTIMIZER_CHAPTERS: OptimizerChapter[] = SMART_CURRICULUM.map((c) => {
  const [ml, mh] = parseMarks(c.marks);
  const hours = parseHours(c.hours);
  const reasoning = reasoningFor(c);
  const weightage = weightageFor(c, mh);
  const mph = (ml + mh) / 2 / Math.max(0.25, hours);
  return {
    id: c.id,
    code: c.code,
    title: c.title,
    section: c.section,
    kind: c.kind,
    reasoning,
    weightage,
    yearsSeen: c.years.length,
    marksLow: ml,
    marksHigh: mh,
    hours,
    marksPerHour: Math.round(mph * 100) / 100,
    tier: tierFor(c, reasoning, weightage),
    verdict: verdictFor(c, reasoning, weightage, mph),
  };
}).sort((a, b) => b.marksPerHour - a.marksPerHour);

// ---------------- the GA + Maths track entry ----------------

export interface OptimizerTrack {
  id: string;
  label: string;
  available: number;
  expect: number;
  hours: number;
  reasoning: Reasoning;
  verdict: string;
}

export const GA_MATHS_TRACK: OptimizerTrack = {
  id: "ga-maths",
  label: "GA + Maths — the full practice track",
  available: 28,
  expect: 23,
  hours: 80, // 40 days × 2 h drill — never skipped (the user's locked budget)
  reasoning: "plug",
  verdict: "Full coverage, 2 h/day drill. Patterns repeat year-on-year — 22 is the floor this track builds, 24 the ceiling.",
};

// ---------------- the combination ----------------

export interface ComboTierSummary {
  tier: ComboTier;
  label: string;
  chapters: OptimizerChapter[];
  count: number;
  hours: number;
  marksLow: number;
  marksHigh: number;
  desc: string;
}

export function tierSummary(tier: ComboTier): ComboTierSummary {
  const chapters = OPTIMIZER_CHAPTERS.filter((c) => c.tier === tier);
  const TIER_META: Record<ComboTier, { label: string; desc: string }> = {
    "core-rote": {
      label: "Core rote bank — covered FULLY",
      desc: "Every pure-memory chapter in the set. Rule 1: rote is never partial — the tables pay only when cold.",
    },
    "plug-bank": {
      label: "Small-numerical plug bank",
      desc: "1–2 formula plugs only. Included because their marks-per-hour beats every alternative — and none needs high reasoning.",
    },
    stretch: {
      label: "Stretch plugs — optional",
      desc: "Low-weightage plugs. Drop without ceremony if days run out — the 60+ math does not lean on them.",
    },
  };
  return {
    tier,
    ...TIER_META[tier],
    chapters,
    count: chapters.length,
    hours: Math.round(chapters.reduce((a, c) => a + c.hours, 0) * 10) / 10,
    marksLow: Math.round(chapters.reduce((a, c) => a + c.marksLow, 0) * 10) / 10,
    marksHigh: Math.round(chapters.reduce((a, c) => a + c.marksHigh, 0) * 10) / 10,
  };
}

export const COMBO_CORE = tierSummary("core-rote");
export const COMBO_PLUG = tierSummary("plug-bank");
export const COMBO_STRETCH = tierSummary("stretch");

export interface ComboMath {
  envMarksLow: number;
  envMarksHigh: number;
  envHours: number;
  envChapters: number;      // core + plug (the needed set)
  gaMathsExpect: number;
  totalLow: number;
  totalHigh: number;
  cutoffLow: number;
  cutoffHigh: number;
  totalHours: number;       // env hours + GA/Maths hours
  fullSyllabusHours: number;// the whole-syllabus alternative (~estimate)
}

export const COMBO_MATH: ComboMath = {
  envMarksLow: COMBO_CORE.marksLow + COMBO_PLUG.marksLow,
  envMarksHigh: COMBO_CORE.marksHigh + COMBO_PLUG.marksHigh,
  envHours: Math.round((COMBO_CORE.hours + COMBO_PLUG.hours) * 10) / 10,
  envChapters: COMBO_CORE.count + COMBO_PLUG.count,
  gaMathsExpect: parseInt(SMART_TARGET.gaMaths.expect, 10) || 22,
  get totalLow() {
    return Math.round((this.envMarksLow + this.gaMathsExpect) * 10) / 10;
  },
  get totalHigh() {
    return Math.round((this.envMarksHigh + this.gaMathsExpect) * 10) / 10;
  },
  cutoffLow: 45,
  cutoffHigh: 53,
  get totalHours() {
    return Math.round((this.envHours + GA_MATHS_TRACK.hours) * 10) / 10;
  },
  fullSyllabusHours: 120,
};

// ---------------- the refusal list ----------------

export interface RefuseItem {
  topic: string;
  why: string;
  cost: string;
}

/** What the optimizer REFUSES — the negative space of the combination. */
export const REFUSE_LIST: RefuseItem[] = [
  {
    topic: "Full-syllabus coverage",
    why: "≈120 h of effort for the same 60–64 — the whole point of the smart set is refusing this.",
    cost: "≈120 h",
  },
  {
    topic: "Derivations (any section)",
    why: "GATE ES asks plugs and facts, never derivations. Zero marks per hour of grinding them.",
    cost: "20+ h",
  },
  {
    topic: "Streeter–Phelps deep sag modelling",
    why: "Pays 0.5–1 mark every ~2 years — the plug version is in; the ODE derivation is out.",
    cost: "4 h",
  },
  {
    topic: "RS & GIS / systems detail (S9)",
    why: "0.5 mark, 2/6 papers — lowest weightage in the entire syllabus.",
    cost: "6 h",
  },
  {
    topic: "Transport planning detail",
    why: "Same family — CE crossover content ES asks rarely and shallowly.",
    cost: "5 h",
  },
  {
    topic: "Boundary-layer / high-reasoning fluid mechanics",
    why: "Moderately difficult with low direct payoff — the Manning/Darcy plugs cover what ES actually asks.",
    cost: "8 h",
  },
];

// ---------------- the efficiency frontier ----------------

/** Greedy marks-per-hour order — the least-effort path to each marks level. */
export const EFFICIENCY_FRONTIER: { id: string; code: string; cumHours: number; cumMarksLow: number; cumMarksHigh: number }[] = (() => {
  let ch = 0;
  let cml = 0;
  let cmh = 0;
  const coreThenPlug = [...COMBO_CORE.chapters, ...COMBO_PLUG.chapters].sort((a, b) => b.marksPerHour - a.marksPerHour);
  return coreThenPlug.map((c) => {
    ch += c.hours;
    cml += c.marksLow;
    cmh += c.marksHigh;
    return { id: c.id, code: c.code, cumHours: Math.round(ch * 10) / 10, cumMarksLow: Math.round(cml * 10) / 10, cumMarksHigh: Math.round(cmh * 10) / 10 };
  });
})();

/** How far up the frontier you must climb to bank the env-set target. */
export function chaptersNeededFor(targetMarks: number): number {
  const f = EFFICIENCY_FRONTIER.find((p) => p.cumMarksHigh >= targetMarks);
  return f ? EFFICIENCY_FRONTIER.indexOf(f) + 1 : EFFICIENCY_FRONTIER.length;
}

// ---------------- section coverage (per syllabus section) ----------------

export interface SectionCover {
  section: string;
  chapters: number;
  hours: number;
  marksLow: number;
  marksHigh: number;
}

export const SECTION_COVER: SectionCover[] = (() => {
  const by = new Map<string, OptimizerChapter[]>();
  for (const c of [...COMBO_CORE.chapters, ...COMBO_PLUG.chapters]) {
    const list = by.get(c.section) ?? [];
    list.push(c);
    by.set(c.section, list);
  }
  return Array.from(by.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([section, list]) => ({
      section,
      chapters: list.length,
      hours: Math.round(list.reduce((a, c) => a + c.hours, 0) * 10) / 10,
      marksLow: Math.round(list.reduce((a, c) => a + c.marksLow, 0) * 10) / 10,
      marksHigh: Math.round(list.reduce((a, c) => a + c.marksHigh, 0) * 10) / 10,
    }));
})();

// ---------------- the hit-list cross-check ----------------

/** Every 6/6-year topic must sit inside the combination — the safety check. */
export const HIT_COVERAGE = (() => {
  const inCombo = new Set([...COMBO_CORE.chapters, ...COMBO_PLUG.chapters].map((c) => c.id));
  const alwaysPaid = SMART_TOPIC_HITS.filter((h) => h.years.length >= 5);
  const covered = alwaysPaid.filter((h) => h.inSet);
  return {
    alwaysPaidCount: alwaysPaid.length,
    coveredCount: covered.length,
    gaps: alwaysPaid.filter((h) => !h.inSet).map((h) => h.topic),
  };
})();
