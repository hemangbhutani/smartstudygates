// ============================================================
// DAY 2 — INTERACTIVE STAGED SESSION BUNDLE (all 3 tracks)
// ------------------------------------------------------------
// Built in the Day-1 WQP gold-standard pattern:
// Theory Deep Read → Examples Bootcamp → PYQ Gauntlet →
// NYQ Round → Timed Sprint → Report & Analysis.
//
// Content is pulled live from the staged banks (single source
// of truth) — water-days-fm D2, maths-lanes LA, ga-kinds
// numerical, addon-bites eia-intro — and upgraded into the
// interactive contract (answerable questions, reveal-steps
// examples, in-view timed sprint, weighted report).
// ============================================================

import type {
  DayQuestion,
  DaySessionBundle,
  DayTrackSession,
} from "./types";
import {
  buildSprintMix,
  finalizeTrack,
} from "./helpers";
import {
  waterContentForDay,
  laneContentForDay,
  gaKindContentForDay,
  biteContentForDay,
} from "../staged/content-index";
import { waterDayFor } from "../super-tracks";
import { mathsLaneForDay } from "../super-pp";

// ---------- shared analysis protocol (Stage 6 checkboxes) ----------

const ANALYSIS_PROTOCOL = [
  {
    id: "an-accuracy",
    label: "Compute per-stage accuracy",
    desc: "Tally the gauntlet: PYQ + NYQ correct/total and the sprint score line above. Target ≥ 80% on every stage.",
  },
  {
    id: "an-tags",
    label: "Tag weak spots — concept / trap / silly",
    desc: "Three piles: concept misses → re-read today's notes; trap misses → Error-Lock book; silly/speed → discipline note for tomorrow.",
  },
  {
    id: "an-verdict",
    label: "Verdict — one line for tomorrow",
    desc: "Write ONE line: what leaked today, what to re-derive first thing tomorrow. It becomes tomorrow's leak-point check.",
  },
];

const WEIGHTS = {
  theory: 25,
  examples: 20,
  pyqs: 20,
  nyqs: 15,
  sprint: 15,
  analysis: 5,
};

function recall(track: string, minutes: number, focus: string) {
  return {
    id: `recall-${track}`,
    label: `Active recall — write the section headings from memory`,
    minutes,
    desc: `Memory-first close of the theory stage: cover everything, write the ${focus} spine — formulas, values, traps — from memory, then check. Star anything blank.`,
  };
}

// ============================================================
// TRACK 1 — ENVIRONMENT · Water FM (D2: Fluid Properties + Manometry)
// ============================================================

function buildEnvironmentTrack(): DayTrackSession | null {
  const content = waterContentForDay(2);
  if (!content) return null;
  const entry = waterDayFor(2);
  const focus = entry.focus;
  const gateTag = "Section 4 · Water Resources and Environmental Hydraulics";

  return finalizeTrack({
    trackId: "environment",
    order: 1,
    tabLabel: "Environment",
    heading: "DAY 2 · ENVIRONMENT — WATER FM",
    headingAccent: "Fluid Properties + Pressure & Manometry",
    subtitle:
      "The primary sprint: density → viscosity → surface tension → vapour pressure → manometry, in strict topic order — then prove it against the paper.",
    gateTag,
    sessionLabel: "Water · FM · Fluid Properties + Pressure & Manometry",
    accent: "emerald",
    theory: content.notes.map((n) => ({ ...n })),
    theoryRecall: recall("env", 3, "fluid-properties + manometry"),
    examples: content.examples.map((e) => ({ ...e })),
    pyqs: content.pyqs.map((q) => ({ ...q })) as DayQuestion[],
    nyqs: content.nyqs.map((q) => ({ ...q })) as DayQuestion[],
    sprint: buildSprintMix(
      "FM Mastery Sprint — Day 2",
      15,
      content.pyqs,
      content.nyqs,
      70,
      "5 mixed questions, full exam condition. No notes, no formula sheet."
    ),
    analysis: ANALYSIS_PROTOCOL,
    weights: WEIGHTS,
    extras: [],
    tomorrowNote:
      "Tomorrow (D3): Hydrostatic Forces on Surfaces + Buoyancy & Flotation — bring today's manometer 'walk the tube' discipline, it compounds into centre-of-pressure sums.",
    timeBudget: "",
  });
}

// ============================================================
// TRACK 2 — GA + MATHS · Linear Algebra lane (D2 protocol)
// ============================================================

function buildGaMathsTrack(): DayTrackSession | null {
  const laneData = laneContentForDay(2);
  if (!laneData) return null;
  const lane = mathsLaneForDay(2);
  const focus = lane?.label ?? "Linear Algebra";
  const gateTag = "Section 1 · Mathematics Foundations";

  const gaContent = gaKindContentForDay(2);
  const gaMicroExamples = (gaContent?.examples ?? []).map((e) => ({ ...e }));

  return finalizeTrack({
    trackId: "ga_maths",
    order: 2,
    tabLabel: "GA + Maths",
    heading: "DAY 2 · GA + MATHS",
    headingAccent: `${focus} lane · Day-2 protocol`,
    subtitle:
      "The daily parallel drill: LA concepts in topic order → worked examples → GATE-pattern gauntlet → predicted twists → timed burst. Notes stage is skippable here — flip it off only if yesterday's revision genuinely stuck.",
    gateTag,
    sessionLabel: `GA + Maths · ${focus} lane · Day-2 protocol`,
    accent: "rose",
    theory: (laneData.notes ?? []).map((n) => ({ ...n })),
    theoryRecall: recall("maths", 2, "LA formulas + trap list"),
    examples: laneData.content.examples.map((e) => ({ ...e })),
    pyqs: laneData.content.pyqs.map((q) => ({ ...q })) as DayQuestion[],
    nyqs: laneData.content.nyqs.map((q) => ({ ...q })) as DayQuestion[],
    sprint: buildSprintMix(
      "LA Lane Sprint — Day 2",
      18,
      laneData.content.pyqs,
      laneData.content.nyqs,
      70,
      "Mixed LA gauntlet under the clock. Solve on paper, check, score GATE-strict."
    ),
    analysis: ANALYSIS_PROTOCOL,
    weights: WEIGHTS,
    extras: [
      {
        id: "ga-micro",
        label: "Evening GA micro — Numerical Ability speed burst",
        desc: "The GA dose never skips. One clean pass: attempt each on paper, reveal the working, mark got-it / redo. Day-2 kind: Numerical Ability.",
        minutes: 15,
        examples: gaMicroExamples,
      },
    ],
    tomorrowNote:
      "Tomorrow (D3): the LA lane continues — expect a harder eigenvalue/gaussian mix + the D3 numerical GA rotation. Keep the C–H shortcut warm.",
    timeBudget: "",
  });
}

// ============================================================
// TRACK 3 — ADD-ON · S8/S9 learn bite (D2: EIA — purpose & process)
// ============================================================

function buildFoundationTrack(): DayTrackSession | null {
  const bite = biteContentForDay(2);
  if (!bite) return null;
  const gateTag = "GATE ES · Sections 6/7/8/9";

  return finalizeTrack({
    trackId: "foundation",
    order: 3,
    tabLabel: "Add-on",
    heading: "DAY 2 · ADD-ON — S8/S9 LEARN",
    headingAccent: "EIA — Purpose & Process",
    subtitle:
      "The late-evening learning bite: EIA purpose, stages, screening/scoping, EIS vs EA, public hearing, A/B1/B2 categorization — then a quick proof round. Compact, but never skipped.",
    gateTag,
    sessionLabel: "S8/S9 learn · EIA — purpose & process",
    accent: "amber",
    theory: bite.sections.map((n) => ({ ...n })),
    theoryRecall: recall("addon", 2, "EIA process flow"),
    examples: bite.examples.map((e) => ({ ...e })),
    pyqs: bite.pyqs.map((q) => ({ ...q })) as DayQuestion[],
    nyqs: bite.nyqs.map((q) => ({ ...q })) as DayQuestion[],
    sprint: buildSprintMix(
      "EIA Sprint — Day 2",
      8,
      bite.pyqs,
      bite.nyqs,
      70,
      "Short closing burst on the EIA flow — categorization and hearing rules are the money questions."
    ),
    analysis: ANALYSIS_PROTOCOL,
    weights: WEIGHTS,
    extras: [
      {
        id: "s2-flashcards",
        label: "S2 · Env Chemistry flashcards — 40-card re-pass",
        desc: "The maintenance hold: equilibria, kinetics, thermo, carbonate system. Ten minutes keeps the Section-2 base warm while Water Engineering leads.",
        minutes: 10,
        examples: [],
        linkTo: "flashcards",
        linkLabel: "Open Flashcards",
      },
    ],
    tomorrowNote:
      "Tomorrow (D3): EIA methodologies — Leopold matrix, networks, Battelle environmental indices, overlay maps. Tonight's process flow is the skeleton they hang on.",
    timeBudget: "",
  });
}

// ============================================================
// THE BUNDLE
// ============================================================

export const DAY_2_BUNDLE: DaySessionBundle = {
  day: 2,
  dateLabel: "Sprint Day 2 of 20",
  tracks: [
    buildEnvironmentTrack(),
    buildGaMathsTrack(),
    buildFoundationTrack(),
  ].filter((t): t is DayTrackSession => t !== null),
};
