// ============================================================
// DAY-SESSION REGISTRY
// ------------------------------------------------------------
// The daily ritual: when the user pings that a day's sessions
// are done, a new day-bundle is authored (day-N.ts) and
// registered here. The view automatically renders whichever
// bundle matches the current sprint day.
// ============================================================

import type { DaySessionBundle } from "./types";
import { DAY_2_BUNDLE } from "./day-2";

const BUNDLES: Record<number, DaySessionBundle> = {
  2: DAY_2_BUNDLE,
};

/** The bundle for a sprint day, or null when that day hasn't been built yet. */
export function daySessionBundle(day: number): DaySessionBundle | null {
  return BUNDLES[day] ?? null;
}

/** Days that have an interactive bundle built. */
export function availableDayBundles(): number[] {
  return Object.keys(BUNDLES)
    .map(Number)
    .sort((a, b) => a - b);
}

export type {
  DaySessionBundle,
  DayTrackSession,
  DayTrackId,
} from "./types";
