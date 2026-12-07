// ============================================================
// STAGED CONTENT INDEX — single source of truth
// ------------------------------------------------------------
// Looks up the REAL 6-stage content bundle for any planned
// session of any track, on any sprint day. Each session gets:
//
//   Stage 1 — Notes      (5 sections · skippable only for maths)
//   Stage 2 — Examples   (2-4 worked examples)
//   Stage 3 — PYQs       (3-4 GATE-pattern questions)
//   Stage 4 — NYQs       (2-3 Predicted-2027 questions)
//   Stage 5 — Sprint Test (timed mix of PYQ+NYQ · auto-scored)
//   Stage 6 — Analysis   (accuracy, weak-spot tags, verdict)
//
// Mapped to GATE ES 2027 syllabus sections:
//   • Water (D2–D20)   → Section 4 (FM, Hydro) + Section 5 (WS, WW)
//   • Maths (5 lanes)  → Section 1 Mathematics Foundations
//   • GA (3 kinds)     → General Aptitude (common to all GATE papers)
//   • Add-on (18 bites)→ Sections 6, 7, 8, 9 (Noise/Solid/Global/Mgmt)
//   • Maintenance      → Sections 2 (Chemistry) & 3 (Microbiology)
// ============================================================

import type {
  StagedNoteSection,
  StagedExample,
  StagedQuestion,
  WaterDayContent,
  LaneContent,
  GaKindContent,
  FoundationBiteContent,
} from "./types";

import { waterDayFor, addonBiteFor, addonMaintenanceFor } from "../super-tracks";
import { mathsLaneForDay } from "../super-pp";

import { FM_DAYS, DAYS_GATE_SECTION as FM_SEC } from "./water-days-fm";
import { HYDRO_DAYS, DAYS_GATE_SECTION as HYDRO_SEC } from "./water-days-hydro";
import { WS_DAYS, DAYS_GATE_SECTION as WS_SEC } from "./water-days-ws";
import { WW_DAYS, DAYS_GATE_SECTION as WW_SEC } from "./water-days-ww";
import {
  LANE_NOTES,
  LANE_CONTENT,
  LANES_GATE_SECTION as MATH_SEC,
} from "./maths-lanes";
import {
  GA_KIND_CONTENT,
  GA_GATE_SECTION as GA_SEC,
} from "./ga-kinds";
import { BITE_CONTENT_A } from "./addon-bites-a";
import { BITE_CONTENT_B } from "./addon-bites-b";
import {
  MAINT_CONTENT,
  MAINT_GATE_TAG as MAINT_TAG,
} from "./maint-notes";
import {
  FOUNDATION_DEEP_ORDER,
  foundationDeepFor,
} from "./foundation-notes-deep";
import { GA_ARTIFACTS } from "./ga-artifacts";

// ---------- water day content lookup ----------

const WATER_DAYS_ALL: WaterDayContent[] = [
  ...FM_DAYS,
  ...HYDRO_DAYS,
  ...WS_DAYS,
  ...WW_DAYS,
];

export function waterContentForDay(day: number): WaterDayContent | null {
  return WATER_DAYS_ALL.find((d) => d.day === day) ?? null;
}

export function waterGateSectionForBlock(blockId: string): string {
  if (blockId === "fm") return FM_SEC;
  if (blockId === "hydrology") return HYDRO_SEC;
  if (blockId === "water-supply" || blockId === "wqp") return WS_SEC;
  if (blockId === "wastewater") return WW_SEC;
  return WS_SEC;
}

// ---------- maths lane content lookup ----------

export function laneContentForDay(
  day: number
): { laneId: string; notes: StagedNoteSection[]; content: LaneContent } | null {
  const lane = mathsLaneForDay(day);
  if (!lane) return null;
  const content = LANE_CONTENT.find((c) => c.laneId === lane.id);
  if (!content) return null;
  const notes = LANE_NOTES[lane.id as "la" | "de" | "ps" | "nm" | "cal"] ?? [];
  return { laneId: lane.id, notes, content };
}

export const MATHS_GATE_SECTION = MATH_SEC;

// ---------- GA kind content lookup ----------

export function gaKindContentForDay(day: number): GaKindContent | null {
  // gaDoseForDay returns kind like "Numerical Ability" — map to the 3 keys
  // We re-derive the same rotation here so the staged content matches the
  // planned GA dose exactly.
  const phases = ["numerical", "logical", "verbal"] as const;
  // Day 2–4 → numerical, 5–8 → logical, 9–12 → verbal, 13–14 → numerical,
  // 15–16 → logical, 17–18 → verbal, 19 → numerical, 20 → mixed(test).
  // Same wheel as gaDoseForDay's arrangedDays mapping (kept in sync).
  const dayMap: Record<number, 0 | 1 | 2> = {
    2: 0, 3: 0, 4: 0,
    5: 1, 6: 1, 7: 1, 8: 1,
    9: 2, 10: 2, 11: 2, 12: 2,
    13: 0, 14: 0,
    15: 1, 16: 1,
    17: 2, 18: 2,
    19: 0,
    20: 0,
  };
  const kind = phases[dayMap[day] ?? 0];
  return GA_KIND_CONTENT.find((c) => c.kind === kind) ?? GA_KIND_CONTENT[0];
}

export const GA_GATE_SECTION = GA_SEC;

// ---------- add-on (foundation) bite content lookup ----------

const BITE_CONTENT_ALL: FoundationBiteContent[] = [
  ...BITE_CONTENT_A,
  ...BITE_CONTENT_B,
];

export function biteContentForDay(day: number): FoundationBiteContent | null {
  const bite = addonBiteFor(day);
  return BITE_CONTENT_ALL.find((b) => b.biteId === bite.id) ?? null;
}

export function maintContentForDay(day: number) {
  const maint = addonMaintenanceFor(day);
  const id = maint.clusterId === "sec2_chem" ? "s2" : "s3";
  const c = MAINT_CONTENT.find((m) => m.id === id);
  const base = c ?? MAINT_CONTENT[0];
  // Attach ONE deep per-topic note from the section's rotation
  // (D2→idx0, wraps) — optional field, never breaks existing consumers.
  const order = FOUNDATION_DEEP_ORDER[base.id];
  const topicId = order[Math.max(day - 2, 0) % order.length];
  const deep = foundationDeepFor(topicId);
  return deep ? { ...base, deep } : { ...base };
}

export const MAINT_GATE_SECTION = MAINT_TAG;

// ---------- artifacts ----------

export const ALL_ARTIFACTS = GA_ARTIFACTS;
export function artifactsForTrack(track: "ga" | "maths" | "environment" | "foundation") {
  return GA_ARTIFACTS.filter((a) => a.track === track);
}

// ---------- re-exports for the view layer ----------

export type {
  StagedNoteSection,
  StagedExample,
  StagedQuestion,
  WaterDayContent,
  LaneContent,
  GaKindContent,
  FoundationBiteContent,
};

// expose for the engine
export { waterDayFor, addonBiteFor, addonMaintenanceFor };
