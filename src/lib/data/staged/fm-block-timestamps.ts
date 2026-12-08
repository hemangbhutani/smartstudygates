// ============================================================
// FM ONE-SHOT — REAL TIMESTAMP TRACK (user-verified chapters)
// ------------------------------------------------------------
// Source: FM Maha-Revision ONE-SHOT (~11 h, X5a0b7-ESXA).
// The 26 chapters below are the REAL YouTube timestamps pasted
// by the user — no estimates.
//
// ES-TRIAGE: GATE-ES (water cluster) does NOT need the full ME
// marathon. Only the chapters the ES syllabus + 64-Q FM bank
// actually test are engaged ("watch"/"watch-part"/"skim"); the
// ME-depth chapters are cut with an app-note fallback each:
//
//   CUT  non-Newtonian (47 m)  → D2 notes: 4 rheogram classes
//   CUT  integral CV (23 m)    → D6 notes: jet thrust + bend force
//   CUT  boundary layer (77 m) → D7 notes: δ/δ* 1-liners
//   SKIP intro / kinematics header / material derivative / the
//        3 second-long section headers (nil content)
//
// Every engaged row deep-links into the video at its exact
// second via ytAt() — click a chip, land on the chapter.
// ============================================================

import { FM_ONESHOT_URL, OCF_1_URL, OCF_2_URL } from "./lecture-source";

// ---------- helpers ----------

/** deep-link a YouTube URL at an exact second */
export const ytAt = (url: string, sec: number) =>
  url.includes("?") ? `${url}&t=${sec}s` : `${url}?t=${sec}s`;

export type FmStampPlan = "watch" | "watch-part" | "skim" | "skip";

export interface FmStamp {
  id: string;
  label: string;
  /** chapter start seconds (deep-link target) */
  startSec: number;
  /** chapter end seconds (= next chapter's start; last estimated) */
  endSec: number;
  /** human stamp, e.g. "00:06:15" */
  stamp: string;
  /** watch-part only: stop-at stamp, e.g. "0:47:00" */
  stopAt?: string;
  /** full chapter minutes */
  durMin: number;
  /** minutes actually planned (watch-part = trimmed) */
  engagedMin: number;
  plan: FmStampPlan;
  /** water-cluster day this lands on (D2-D7) */
  day: number;
  /** why this verdict for GATE ES */
  why: string;
}

// ---------- the 26 real chapters ----------

export const FM_OS_STAMPS: FmStamp[] = [
  {
    id: "os-intro", label: "Introduction", startSec: 0, endSec: 375, stamp: "00:00:00",
    durMin: 6, engagedMin: 0, plan: "skip", day: 2,
    why: "Housekeeping — nothing testable.",
  },
  {
    id: "os-props", label: "Fluid & its Properties", startSec: 375, endSec: 1604, stamp: "00:06:15",
    durMin: 20, engagedMin: 20, plan: "watch", day: 2,
    why: "Viscosity / surface tension / capillarity — the 15-Q properties bank, 9 Qs in 2024 alone.",
  },
  {
    id: "os-newton", label: "Newton's Law of Viscosity", startSec: 1604, endSec: 4686, stamp: "00:26:44",
    stopAt: "0:47:00", durMin: 51, engagedMin: 20, plan: "watch-part", day: 2,
    why: "Only τ = μ·(du/dy) + Newtonian definition is ES-tested. The remaining ~31 m are ME-depth demos — stop at 0:47:00.",
  },
  {
    id: "os-nonnewt", label: "Non-Newtonian Fluid", startSec: 4686, endSec: 7510, stamp: "01:18:06",
    durMin: 47, engagedMin: 0, plan: "skip", day: 2,
    why: "ES needs only the rheogram classification (dilatant / pseudoplastic / Bingham / thixotropic) — one-liner in the D2 notes.",
  },
  {
    id: "os-pressure", label: "Pressure & its Measurement", startSec: 7510, endSec: 8113, stamp: "02:05:10",
    durMin: 10, engagedMin: 10, plan: "watch", day: 2,
    why: "Absolute vs gauge — feeds every manometer walk.",
  },
  {
    id: "os-hydrolaw", label: "Hydrostatic Law", startSec: 8113, endSec: 9350, stamp: "02:15:13",
    durMin: 21, engagedMin: 21, plan: "watch", day: 2,
    why: "p = p₀ + γh and pressure prisms — the statics bank's engine.",
  },
  {
    id: "os-manometer", label: "U-Tube Manometer", startSec: 9350, endSec: 10275, stamp: "02:35:50",
    durMin: 15, engagedMin: 15, plan: "watch", day: 2,
    why: "Conversion chains — 13-Q fluid statics bank lives here.",
  },
  {
    id: "os-hydroforces", label: "Hydrostatic Forces (plane)", startSec: 10275, endSec: 11698, stamp: "02:51:15",
    durMin: 24, engagedMin: 24, plan: "watch", day: 3,
    why: "F = γ·h̄·A + centre of pressure — gate/oil composites since 2025.",
  },
  {
    id: "os-curved", label: "Hydrostatic Force on Curved Surface", startSec: 11698, endSec: 12672, stamp: "03:14:58",
    durMin: 16, engagedMin: 16, plan: "watch", day: 3,
    why: "Fv–Fh resolution — 2-Q hydrostatic-forces bank.",
  },
  {
    id: "os-buoyancy", label: "Buoyancy & Flotation", startSec: 12672, endSec: 15055, stamp: "03:31:12",
    durMin: 40, engagedMin: 40, plan: "watch", day: 3,
    why: "Archimedes + stability of floating bodies — classic ES 2-mark.",
  },
  {
    id: "os-kinhead", label: "Fluid Kinematics (header)", startSec: 15055, endSec: 15261, stamp: "04:10:55",
    durMin: 3, engagedMin: 0, plan: "skip", day: 4,
    why: "Section title card.",
  },
  {
    id: "os-matderiv", label: "Material Derivative", startSec: 15261, endSec: 15515, stamp: "04:14:21",
    durMin: 4, engagedMin: 0, plan: "skip", day: 4,
    why: "Not in the ES syllabus.",
  },
  {
    id: "os-flowtypes", label: "Various Types of Fluid Flow", startSec: 15515, endSec: 19765, stamp: "04:18:35",
    durMin: 71, engagedMin: 71, plan: "skim", day: 4,
    why: "Classifications (steady/uniform/laminar/rotational) + stream function ONLY — skim at 1.5×; the derivations are ME-depth.",
  },
  {
    id: "os-diffhead", label: "Differential Analysis (header)", startSec: 19765, endSec: 19773, stamp: "05:29:25",
    durMin: 0, engagedMin: 0, plan: "skip", day: 4,
    why: "8-second section card.",
  },
  {
    id: "os-continuity", label: "Continuity Equation", startSec: 19773, endSec: 21907, stamp: "05:29:33",
    durMin: 36, engagedMin: 36, plan: "watch", day: 4,
    why: "Continuity in 1-D pipe flow — feeds every numerical.",
  },
  {
    id: "os-velpot", label: "Velocity Potential Function", startSec: 21907, endSec: 23515, stamp: "06:05:07",
    durMin: 27, engagedMin: 27, plan: "watch", day: 4,
    why: "φ/ψ existence tests (irrotational + continuity) — classic 1-mark.",
  },
  {
    id: "os-cvmom", label: "Integral Analysis for a Control Volume", startSec: 23515, endSec: 24880, stamp: "06:31:55",
    durMin: 23, engagedMin: 0, plan: "skip", day: 6,
    why: "Momentum theorem at ME depth. ES tests only applications — jet thrust on plates + bend force, owned by the D6 app notes + fm-dynamics bank.",
  },
  {
    id: "os-inviscid", label: "Inviscid Flow (header)", startSec: 24880, endSec: 24907, stamp: "06:54:40",
    durMin: 0, engagedMin: 0, plan: "skip", day: 5,
    why: "27-second section card.",
  },
  {
    id: "os-bernoulli", label: "Bernoulli's Equation", startSec: 24907, endSec: 27605, stamp: "06:55:07",
    durMin: 45, engagedMin: 45, plan: "watch", day: 5,
    why: "Venturi / orifice / Pitot + HGL & TEL — the flow-measurement zone (fluid-dynamics + measurement Qs).",
  },
  {
    id: "os-pipeshead", label: "Flow Through Pipes (header)", startSec: 27605, endSec: 27645, stamp: "07:40:05",
    durMin: 0, engagedMin: 0, plan: "skip", day: 7,
    why: "40-second section card.",
  },
  {
    id: "os-darcy", label: "Darcy-Weisbach Equation", startSec: 27645, endSec: 28127, stamp: "07:40:45",
    durMin: 8, engagedMin: 8, plan: "watch", day: 7,
    why: "h_f = f·L/D·v²/2g — the pipes bank's core.",
  },
  {
    id: "os-minor", label: "Minor Losses", startSec: 28127, endSec: 29040, stamp: "07:48:47",
    durMin: 15, engagedMin: 15, plan: "watch", day: 7,
    why: "Sudden expansion / contraction / bends / valves — 1-mark regulars.",
  },
  {
    id: "os-laminar", label: "Laminar Flow Through Pipes", startSec: 29040, endSec: 32520, stamp: "08:04:00",
    stopAt: "8:34:00", durMin: 58, engagedMin: 30, plan: "watch-part", day: 7,
    why: "Hagen-Poiseuille core (Re < 2000, f = 64/Re) in the first ~30 m; stop at 8:34:00 — the rest is ME-depth development.",
  },
  {
    id: "os-turbulent", label: "Turbulent Flow", startSec: 32520, endSec: 34245, stamp: "09:02:00",
    durMin: 29, engagedMin: 29, plan: "watch", day: 7,
    why: "Friction factor → Moody usage — all the pipes bank needs.",
  },
  {
    id: "os-bl", label: "Boundary Layer Theory", startSec: 34245, endSec: 38869, stamp: "09:30:45",
    durMin: 77, engagedMin: 0, plan: "skip", day: 7,
    why: "1 Q/yr, low priority. ES needs only δ, δ* and separation as one-liners — D7 notes cover them.",
  },
  {
    id: "os-dim", label: "Dimensional Analysis", startSec: 38869, endSec: 39600, stamp: "10:47:49",
    durMin: 12, engagedMin: 12, plan: "skim", day: 6,
    why: "Buckingham π basics + model-prototype relations — 2-Q bank, skim at 1.5×.",
  },
];

// ---------- derived stats (computed, not hardcoded) ----------

const engaged = FM_OS_STAMPS.filter((s) => s.plan !== "skip");

/** watch + watch-part raw minutes (356) */
export const FM_WATCH_RAW_MIN = engaged
  .filter((s) => s.plan !== "skim")
  .reduce((a, s) => a + s.engagedMin, 0);

/** skim raw minutes (83) */
export const FM_SKIM_RAW_MIN = engaged
  .filter((s) => s.plan === "skim")
  .reduce((a, s) => a + s.durMin, 0);

/** at-speed minutes (1.25× watch, 1.5× skim) → ~340 */
export const FM_WATCH_AT_SPEED = Math.round(FM_WATCH_RAW_MIN / 1.25);
export const FM_SKIM_AT_SPEED = Math.round(FM_SKIM_RAW_MIN / 1.5);
export const FM_ENGAGED_AT_SPEED = FM_WATCH_AT_SPEED + FM_SKIM_AT_SPEED;

/** full video raw (≈ 660 m ≈ 11 h) and its 1.25× runtime */
export const FM_OS_FULL_MIN = FM_OS_STAMPS.reduce((a, s) => a + s.durMin, 0);
export const FM_OS_FULL_AT_SPEED = Math.round(FM_OS_FULL_MIN / 1.25);

/** cut chapters raw minutes (≈ 160) */
export const FM_CUT_MIN = FM_OS_STAMPS
  .filter((s) => s.plan === "skip")
  .reduce((a, s) => a + s.durMin, 0);

/** OCF pair at speed: OCF-1 73 m + OCF-2 ~91 m (surge cut) @1.25× */
export const OCF_AT_SPEED = Math.round((73 + 91) / 1.25);

/** Phase-A total at speed: FM engaged + OCF pair */
export const FM_PHASE_A_AT_SPEED = FM_ENGAGED_AT_SPEED + OCF_AT_SPEED;

// ---------- OCF pair structured stamps (deep-linked) ----------

export interface OcfStamp {
  id: string;
  label: string;
  sec: number;
  plan: "watch" | "skip";
}

export const OCF_1_STAMPS: OcfStamp[] = [
  { id: "o1-intro", label: "Intro", sec: 137, plan: "watch" },
  { id: "o1-vel", label: "Velocity distribution", sec: 368, plan: "watch" },
  { id: "o1-uniform", label: "Uniform flow", sec: 660, plan: "watch" },
  { id: "o1-froude", label: "Froude number", sec: 1110, plan: "watch" },
  { id: "o1-manning", label: "Chezy / Manning", sec: 1321, plan: "watch" },
  { id: "o1-best", label: "Best hydraulic sections", sec: 2211, plan: "watch" },
  { id: "o1-spec-e", label: "Specific energy", sec: 2652, plan: "watch" },
  { id: "o1-spec-f", label: "Specific force", sec: 3970, plan: "watch" },
];

export const OCF_2_STAMPS: OcfStamp[] = [
  { id: "o2-trans", label: "Transitions", sec: 50, plan: "watch" },
  { id: "o2-width", label: "Width reduction", sec: 228, plan: "watch" },
  { id: "o2-hump", label: "Hump", sec: 959, plan: "watch" },
  { id: "o2-num-1", label: "Numericals", sec: 1483, plan: "watch" },
  { id: "o2-num-2", label: "Numericals II", sec: 1833, plan: "watch" },
  { id: "o2-gvf", label: "GVF", sec: 2316, plan: "watch" },
  { id: "o2-jump", label: "Hydraulic jump", sec: 4478, plan: "watch" },
  { id: "o2-surge", label: "Surge — NOT in ES syllabus", sec: 4871, plan: "skip" },
];

/** per-day watch budget for the FM one-shot (D2-D7), at speed */
export const fmDayAtSpeed = (day: number): number =>
  engaged
    .filter((s) => s.day === day)
    .reduce((a, s) => a + (s.plan === "skim" ? s.durMin / 1.5 : s.engagedMin / 1.25), 0);
