// ============================================================
// THE 40-DAY MISSION — the final upgraded plan (supersedes the
// 20-day-only board and the 2-month/60h research drafts)
// ------------------------------------------------------------
// User directive (Nov 2026):
//   "re reason and rebuild the plan of 40 days completing whole
//    syllabus with everything in track 2 first water cluster then
//    sections 6 and 7 and track 3 will be after 20 days or water
//    engineering ends becomes a track of sections 2,3,4,5,8,9"
//
// Translation into a 3-track architecture:
//
//   TRACK 1 · GA + Maths        (daily parallel drill, never skipped)
//   TRACK 2 · Primary sprint    (Phase 1: Water S4+S5 D1-D20)
//                               (Phase 2: S6+S7      D21-D40)
//   TRACK 3 · Add-on + maintain  (D1-D20: S2/S3 notes + S8/S9 bites)
//                                (D21-D40: same + S4/S5 moved here
//                                 as maintenance rotation so Water
//                                 never leaves — it just shifts down
//                                 to a retention slot)
//
// Daily budget: ~4-5h combined for Track 2 + Track 3 (user stated),
// Track 1 rides on top at ~1.5-2h. Total ~5-6h/day.
//
// Source triage (NOT a link dump — each source is placed on purpose):
//   Phase 1 Water (D1-D20): the FM one-shot, NPTEL 40L, OCF pair,
//     Examon files + app deep notes — already wired in lecture-source.ts
//   Phase 2 S6+S7 (D21-D40):
//     - P1 (Mrigank 2022) #63-71 → the ONLY ES-tuned playlist that
//       covers Air+Noise+Solid contiguously (8.8h effective @1.5×)
//     - GATE Wallah Env 10 One-Shot (GATE 2026, dual CE/ES tag) →
//       freshest vintage, the rapid re-pass anchor for Air
//     - Hazardous waste block → NO video (none of the 7 playlists
//       covers it at ES depth) → APP-NOTES lead, exactly per the
//       user's "notes-only for the rate/job-waala topics" directive
//     - Control-device design (ESP/cyclone/scrubber) → APP-NOTES
//       lead (Deutsch-Anderson, cut-diameter — no playlist drills
//       these numerically) + P1 concept support
// ============================================================

import { WATER_DAY_PLAN, type WaterDayEntry } from "@/lib/data/super-tracks";

// ---------- the three tracks ----------

export type TrackId = "t1_ga_maths" | "t2_primary" | "t3_addon";

export interface TrackMeta {
  id: TrackId;
  label: string;
  short: string;
  tagline: string;
  color: string;
  /** daily minutes on a FULL day */
  dailyMinutesFull: number;
  /** daily minutes on a LIGHT (college-exam) day */
  dailyMinutesLight: number;
  /** never skipped — even on exam days this track runs a micro */
  neverSkipped: boolean;
}

export const TRACKS_40D: TrackMeta[] = [
  {
    id: "t1_ga_maths",
    label: "GA + Maths",
    short: "T1 · GA+M",
    tagline:
      "Section-1 ~12 marks + General Aptitude 10-17 marks — the daily parallel drill. Maths base is ~90% done, so this is speed work + GA rotation.",
    color: "#be185d",
    dailyMinutesFull: 110,
    dailyMinutesLight: 25,
    neverSkipped: true,
  },
  {
    id: "t2_primary",
    label: "Primary Sprint",
    short: "T2 · Sprint",
    tagline:
      "Phase 1 (D1-D20): Water Engineering cluster S4+S5. Phase 2 (D21-D40): Air+Noise (S6) then Solid+Hazardous (S7). ~4-5h/day combined with T3.",
    color: "#0d9488",
    dailyMinutesFull: 200,
    dailyMinutesLight: 60,
    neverSkipped: false,
  },
  {
    id: "t3_addon",
    label: "Add-on + Maintenance",
    short: "T3 · Add-on",
    tagline:
      "D1-D20: S2/S3 notes-only maintenance + S8/S9 learning bites. D21-D40: same + S4/S5 moved here as a retention rotation so Water never leaves.",
    color: "#16a34a",
    dailyMinutesFull: 50,
    dailyMinutesLight: 20,
    neverSkipped: false,
  },
];

// ---------- phases ----------

export interface PhaseMeta {
  id: "phase1" | "phase2";
  label: string;
  short: string;
  dayRange: [number, number];
  track2Focus: string;
  color: string;
  status: "active" | "upcoming";
}

export const PHASES_40D: PhaseMeta[] = [
  {
    id: "phase1",
    label: "Phase 1 · Water Engineering (S4+S5)",
    short: "P1 · Water",
    dayRange: [1, 20],
    track2Focus: "Water cluster — 5 blocks: WQP✓ → FM → Hydro → WS → WW",
    color: "#0d9488",
    status: "active",
  },
  {
    id: "phase2",
    label: "Phase 2 · Pollution + Solid Waste (S6+S7)",
    short: "P2 · S6+S7",
    dayRange: [21, 40],
    track2Focus: "Air → Particulate control → Gaseous control → AQM → Noise → SWM → HazWaste → Tests → Finale",
    color: "#d97706",
    status: "upcoming",
  },
];

// ---------- phase 2 (D21-D40) block plan ----------
//
// The S6+S7 cluster breaks into 8 blocks. Each block has the same
// reasoned structure as the Water blocks: why this source, why these
// notes, what it buys, why it sits here in the sequence.

export type S67BlockId =
  | "air-fundamentals"
  | "particulate-control"
  | "gaseous-control"
  | "aqm-meteorology"
  | "noise"
  | "swm"
  | "hazardous-waste"
  | "s67-finale";

export interface S67BlockPlan {
  blockId: S67BlockId;
  label: string;
  short: string;
  days: string;
  dayRange: [number, number];
  status: "upcoming" | "active" | "done";
  /** the primary video source for this block */
  primaryVideo: string;
  /** why this source (not just a link — the reasoning) */
  primaryWhy: string;
  /** the notes strategy for this block */
  notesWhy: string;
  /** the video plan summary (hours + speed) */
  videoPlan: string;
  /** what this block buys in the exam (marks reasoning) */
  examBuys: string;
  /** why it sits here in the sequence (prerequisite / payoff logic) */
  sequenceWhy: string;
  /** the day-by-day spine */
  dayMap: { day: number; label: string }[];
}

export const S67_BLOCK_PLAN: S67BlockPlan[] = [
  {
    blockId: "air-fundamentals",
    label: "Air Pollution Fundamentals",
    short: "Air",
    days: "D21-D24",
    dayRange: [21, 24],
    status: "upcoming",
    primaryVideo: "P1 #63-67 (Mrigank 2022) + GATE Wallah Env 10 One-Shot",
    primaryWhy:
      "P1 is the ONLY ES-tuned playlist that covers Air contiguously and in exam shape — 5 lectures on atmosphere structure, primary/secondary pollutants, criteria pollutants, AQI, indoor air. The Env 10 One-Shot (GATE 2026, dual CE/ES tag) is the freshest vintage found and anchors the rapid re-pass on D24. No NPTEL source is used here — the NPTEL 40L course is water-only.",
    notesWhy:
      "App deep notes lead the AQI math and NAAQS tables (the 1-mark memorization layer no video drills). P1 supplies the concept scaffolding; the notes compress it into the exact values GATE asks.",
    videoPlan: "~6h P1 @1.5× + 2.7h Env 10 @1.25× = ~8.7h across 4 days",
    examBuys:
      "~5-6 marks/yr. The fundamentals layer (atmosphere, pollutant types, AQI, standards) is the bedrock — every later block (control devices, meteorology) hangs off it. Skip this and D25-D27 control-device design has no context.",
    sequenceWhy:
      "Opens Phase 2 because Air is the biggest S6 weight (~6 marks) and the only block with a fresh ES-tagged one-shot. Doing it first also lets the GateWallah Env 10 re-pass on D24 lock the concepts before the control-device design block starts on D25.",
    dayMap: [
      { day: 21, label: "Atmosphere structure + composition; primary vs secondary pollutants" },
      { day: 22, label: "Criteria pollutants (SOx/NOx/CO/O3/PM/Pb) + NAAQS + AQI computation" },
      { day: 23, label: "Indoor air pollution + effects on health/environment + visibility/radiative effects" },
      { day: 24, label: "Env 10 One-Shot rapid re-pass (2.7h @1.25×) + Air weekly test" },
    ],
  },
  {
    blockId: "particulate-control",
    label: "Particulate Control Devices",
    short: "PM ctrl",
    days: "D25-D26",
    dayRange: [25, 26],
    status: "upcoming",
    primaryVideo: "P1 #64-66 + APP-NOTES lead (no playlist drills the design math)",
    primaryWhy:
      "P1 covers the concept of each device (settling chamber, cyclone, scrubber, baghouse, ESP) but does NOT drill the design math GATE asks (Deutsch-Anderson ESP efficiency η = 1−exp^(−WA/Q), cyclone cut diameter, scrubber pressure drop). So app notes lead the numericals; P1 supports the concept.",
    notesWhy:
      "App deep notes own the Deutsch-Anderson derivation, the Lapple cyclone cut-diameter formula, and the fabric-filter air-to-cloth ratio tables — the 2-mark NAT sources that no shared playlist touches.",
    videoPlan: "~3h P1 @1.5× + 2h app-note derivation practice = ~5h across 2 days",
    examBuys:
      "~2-3 marks/yr. Almost always a 1-mark MCQ (device selection) or a 2-mark NAT (ESP efficiency, cyclone d50). The design formulas are pure recall once derived — high-yield for the time spent.",
    sequenceWhy:
      "Sits right after Air Fundamentals because every control device is defined by the pollutant it removes. You can't design an ESP without knowing what PM2.5 is, and you learned that on D21-D22.",
    dayMap: [
      { day: 25, label: "Settling chamber + cyclone separator (Lapple cut-diameter, collection efficiency)" },
      { day: 26, label: "Wet scrubber + baghouse (air-to-cloth) + ESP (Deutsch-Anderson efficiency)" },
    ],
  },
  {
    blockId: "gaseous-control",
    label: "Gaseous Pollutant Control",
    short: "Gas ctrl",
    days: "D27",
    dayRange: [27, 27],
    status: "upcoming",
    primaryVideo: "P1 #67 + APP-NOTES (Fick's law, absorption column mass balance)",
    primaryWhy:
      "P1 covers SOx/NOx/CO/HC control at concept level. The mass-transfer math (Fick's law, two-film theory, absorption column NTU/HTU) is beyond any shared playlist's depth — app notes own it.",
    notesWhy:
      "App deep notes own the Fick's-law derivation, the absorption vs adsorption distinction, and the vehicular-emission control (DPF, catalytic converter chemistry) — the 1-mark MCQ trap zone.",
    videoPlan: "~1.5h P1 @1.5× + 1.5h app-note derivation = ~3h on D27",
    examBuys:
      "~2 marks/yr. Usually a 1-mark MCQ (absorption vs adsorption, catalytic converter chemistry) or a 2-mark NAT (flue-gas SOx after scrubbing). Lower yield than particulate but pure recall once learned.",
    sequenceWhy:
      "Pairs with the particulate block — together they complete the 'control device' arc before the meteorology block shifts from device-level to atmosphere-level analysis.",
    dayMap: [
      { day: 27, label: "Absorption/adsorption/condensation/combustion + SOx/NOx/CO/HC control + vehicular (DPF, cat-converter)" },
    ],
  },
  {
    blockId: "aqm-meteorology",
    label: "Air Quality Management & Meteorology",
    short: "AQM",
    days: "D28-D29",
    dayRange: [28, 29],
    status: "upcoming",
    primaryVideo: "P1 #68 + APP-NOTES (Gaussian plume derivation — no playlist drills this)",
    primaryWhy:
      "P1 #68 covers the meteorology concepts (stability classes, mixing height, wind rose). The Gaussian plume dispersion model — a recurring 2-mark NAT — is NOT derived in any shared playlist. App notes own the Pasquill-Gifford equation and the stability-class tables.",
    notesWhy:
      "App deep notes own the Gaussian plume equation C = (Q/2πuσyσz)·exp(−y²/2σy²)·[exp(−(z−H)²/2σz²)+exp(−(z+H)²/2σz²)], the Pasquill stability classes A-F, and the wind-rose construction.",
    videoPlan: "~1.5h P1 @1.5× + 2.5h app-note derivation + wind-rose practice = ~4h across 2 days",
    examBuys:
      "~2-3 marks/yr. The Gaussian plume NAT is a recurring PYQ pattern; stability-class identification is a 1-mark MCQ staple. High-yield for the derivation time.",
    sequenceWhy:
      "After the two control-device blocks, AQM shifts from device-level (how to remove) to atmosphere-level (how it disperses). This is the bridge between Air and the Noise block — both are atmosphere-scale.",
    dayMap: [
      { day: 28, label: "Point/line/area sources + inventory + meteorology + stability classes + mixing height + wind rose" },
      { day: 29, label: "Gaussian plume dispersion model (Pasquill-Gifford) + topographic influences + AQM weekly test" },
    ],
  },
  {
    blockId: "noise",
    label: "Noise Pollution",
    short: "Noise",
    days: "D30",
    dayRange: [30, 30],
    status: "upcoming",
    primaryVideo: "P1 #71 (1.1h) + APP-NOTES (dB log-addition, Leq/Ldn math)",
    primaryWhy:
      "P1 #71 is a single 1.1h lecture covering noise sources, standards, and health effects. No playlist drills the dB arithmetic (log addition of multiple sources, Leq/Ldn computation, octave-band analysis) that GATE asks as a 2-mark NAT — app notes own the math.",
    notesWhy:
      "App deep notes own the Lp = 10 log(I/I₀) derivation, the multiple-source log-addition formula, the Leq = 10 log(ΣTi·10^(Li/10)/T) energy-average, and the Ldn day-night adjustment (+10 dB penalty).",
    videoPlan: "~0.7h P1 @1.5× + 1.3h app-note dB-math practice = ~2h on D30",
    examBuys:
      "~2 marks/yr. Always a single 2-mark NAT (Leq computation, combined dB of two sources) or a 1-mark MCQ (standards, weighting networks). Small but almost free marks once the log-math is drilled.",
    sequenceWhy:
      "Closes S6 (Air+Noise). Paired with AQM because both are atmosphere-scale topics. After this, the Phase-2 focus shifts from Air (S6) to Solid+Hazardous (S7) on D31.",
    dayMap: [
      { day: 30, label: "Sound pressure level + Leq/Ldn + octave bands + standards (day/night, zones) + control (barrier, silencer)" },
    ],
  },
  {
    blockId: "swm",
    label: "Solid Waste Management",
    short: "SWM",
    days: "D31-D34",
    dayRange: [31, 34],
    status: "upcoming",
    primaryVideo: "P1 #69-70 (2.2h) + APP-NOTES (SWM Rules 2016, circular economy, LCA, WTE)",
    primaryWhy:
      "P1 covers MSW basics (sources, generation, collection, segregation, landfilling, composting). But the 2016 Rules (SWM Rules 2016, Plastic Waste Rules, E-waste Rules), circular economy principles, LCA, and WTE technologies are all POST-2021 — the playlists are pre-2016 vintage. App notes own the rules + modern topics.",
    notesWhy:
      "App deep notes own the SWM Rules 2016 hierarchy, the plastic/e-waste/biomedical/C&D waste rules, the LCA framework (goal/scope → inventory → impact → interpretation), and the circular-economy principles — all the modern PYQ sources that no video covers.",
    videoPlan: "~1.5h P1 @1.5× + 3.5h app-notes + PYQ practice = ~5h across 4 days",
    examBuys:
      "~5-6 marks/yr. SWM is the biggest S7 weight. The rules + LCA + WTE are pure-recall 1-mark MCQs; the composting/landfill design (generation rate, landfill volume) is a 2-mark NAT. High-yield block.",
    sequenceWhy:
      "Opens S7. Solid waste is the natural pivot from Air because the source/concept structure is parallel (sources → collection → processing → disposal). Doing SWM before HazWaste lets the rules layer (SWM Rules 2016 → Hazardous Waste Rules) build as a single legal arc.",
    dayMap: [
      { day: 31, label: "ISWM + waste hierarchy + SWM Rules 2016 + sources/generation/characteristics" },
      { day: 32, label: "Collection + segregation + transportation + processing (composting, biogas, WTE)" },
      { day: 33, label: "Landfilling (sanitary landfill design, leachate, gas) + circular economy + LCA" },
      { day: 34, label: "Plastic/e-waste/biomedical/C&D waste rules + decentralized renewable systems + urban metabolism" },
    ],
  },
  {
    blockId: "hazardous-waste",
    label: "Hazardous Waste Management",
    short: "HazWaste",
    days: "D35-D37",
    dayRange: [35, 37],
    status: "upcoming",
    primaryVideo: "NONE — app notes lead (no shared playlist covers this at ES depth)",
    primaryWhy:
      "ZERO of the 7 catalogued playlists (P1-P6 + sidebar) cover hazardous waste at ES depth. P1 covers MSW only (2 lectures). This is a deliberate notes-only block — exactly per the user directive: 'major topics of 8, 9 and other job-waala = learning-based, only by notes'. The app notes + PYQ bank own this entire block.",
    notesWhy:
      "App deep notes own the HW characteristics (ignitability/corrosivity/reactivity/toxicity), TSDF design (secured landfill liner systems), incinerator destruction-removal-efficiency (DRE 99.99%), leaching models, and the biomedical/plastic/e-waste/solar/battery/C&D waste management — the modern PYQ territory that no video reaches.",
    videoPlan: "0h video — 6h app-notes + PYQ practice across 3 days (notes-first, the user's directive)",
    examBuys:
      "~2-3 marks/yr. Almost always a 1-mark MCQ (HW characteristics, TSDF components, biomedical waste categories) or a 2-mark NAT (incinerator DRE, landfill liner area). Small weight but pure-recall — no video needed.",
    sequenceWhy:
      "After SWM because the rules arc completes here (SWM Rules → Hazardous Waste Rules → Biomedical Rules → E-waste Rules). The two waste blocks (SWM + HazWaste) form a single legal-and-design unit before the finale.",
    dayMap: [
      { day: 35, label: "HW characteristics (ignitable/corrosive/reactive/toxic) + fate in environment + HW Rules" },
      { day: 36, label: "TSDF (secured landfill liner/cap) + incineration (DRE 99.99%) + soil contamination/leaching" },
      { day: 37, label: "Biomedical/plastic/e-waste/solar/battery/C&D waste management + S7 weekly test" },
    ],
  },
  {
    blockId: "s67-finale",
    label: "S6+S7 Grand Finale",
    short: "Finale",
    days: "D38-D40",
    dayRange: [38, 40],
    status: "upcoming",
    primaryVideo: "None — pure revision + timed gauntlet",
    primaryWhy:
      "No new video. The finale is a 3-day revision + test arc: D38 sectional test on S6 (Air+Noise), D39 sectional test on S7 (Solid+HazWaste) + weak-spot purge, D40 the grand mixed gauntlet drawing from all S6+S7 PYQs.",
    notesWhy:
      "App short-notes + flashcards own the rapid formula sweep (Deutsch-Anderson, Gaussian plume, Leq, SWM Rules hierarchy, HW characteristics, DRE). The Error-Lock Book resweep clears every 48h-due mistake from D21-D39.",
    videoPlan: "0h video — 3 days of timed sectional tests + error mastery",
    examBuys:
      "Locks in the ~12-15 marks S6+S7 defends. The grand gauntlet on D40 is the last full-cluster test before the exam — surfaces every remaining weak spot.",
    sequenceWhy:
      "Closes Phase 2. After D40, the user enters full-revision mode (Track 3 maintenance + full-length mocks across all 9 sections). The S6+S7 cluster is sealed exactly the way Water was sealed on D20.",
    dayMap: [
      { day: 38, label: "Sectional test S6 (Air+Noise) — 25Q timed + error-lock entry" },
      { day: 39, label: "Sectional test S7 (Solid+HazWaste) — 25Q timed + weak-spot purge" },
      { day: 40, label: "Grand finale: S6+S7 mixed 40Q gauntlet + full Error-Lock resweep" },
    ],
  },
];

// ---------- the unified 40-day board ----------
//
// Merges the existing WATER_DAY_PLAN (D1-D20) with the S67 day spine
// (D21-D40) into a single board the UI can render as one timeline.

export interface Day40Entry {
  day: number;
  phase: "phase1" | "phase2";
  track2BlockId: string;
  track2Label: string;
  track2Focus: string;
  isTestDay?: boolean;
  isFinale?: boolean;
  testLabel?: string;
  /** Track 3 schedule for this day */
  track3Bite: string;
  track3Maint: string;
}

function track3BiteFor(day: number): string {
  // S8/S9 learning bites continue throughout (one new bite/day, ~15m)
  // After D20, S4+S5 maintenance rotation kicks in
  const bites = [
    "EIA — purpose & process",
    "EIA methodologies (Leopold matrix, Battelle)",
    "Environment (Protection) Act 1986",
    "Water Act 1974 + Air Act 1981",
    "Standards — effluent & emission (CPCB)",
    "Greenhouse gases & GWP",
    "Ozone depletion + acid rain",
    "ISO 14001 + LCA phases",
    "Sustainable development + SDGs",
    "Environmental economics (CBA, polluter-pays)",
  ];
  if (day <= 20) {
    return bites[(day - 1) % bites.length];
  }
  // After D20 — continue the rotation, revisit
  return bites[(day - 1) % bites.length];
}

function track3MaintFor(day: number): string {
  // D1-D20: S2/S3 flashcard rotation (the secured foundation)
  // D21-D40: S2/S3 + S4/S5 maintenance (Water moved here per user directive)
  if (day <= 20) {
    return day % 2 === 0
      ? "S2 · Chemistry flashcards (equilibria/kinetics/carbonate)"
      : "S3 · Microbiology flashcards (cell/metabolism/growth kinetics)";
  }
  // After D20: Water enters the maintenance rotation (never leaves)
  const maintCycle = day - 21;
  const slot = maintCycle % 3;
  if (slot === 0) return "S2 · Chemistry + S4/S5 Water flashcards (WQP/FM recall)";
  if (slot === 1) return "S3 · Microbiology + S4/S5 Water flashcards (Hydro/WS recall)";
  return "S4/S5 Water mini-test (10Q timed) + S8/S9 bite re-pass";
}

function buildDay40Plan(): Day40Entry[] {
  const out: Day40Entry[] = [];

  // Phase 1 — Water (D1-D20) — reuse existing WATER_DAY_PLAN
  for (const w of WATER_DAY_PLAN) {
    out.push({
      day: w.day,
      phase: "phase1",
      track2BlockId: w.blockId,
      track2Label: w.focus,
      track2Focus: w.subtopics[0] ?? w.focus,
      isTestDay: w.isTestDay,
      isFinale: w.isFinale,
      testLabel: w.testLabel,
      track3Bite: track3BiteFor(w.day),
      track3Maint: track3MaintFor(w.day),
    });
  }

  // Phase 2 — S6+S7 (D21-D40) — from S67_BLOCK_PLAN dayMap
  for (const block of S67_BLOCK_PLAN) {
    for (const d of block.dayMap) {
      const isTest = d.label.toLowerCase().includes("test");
      const isFinale = d.day === 40;
      out.push({
        day: d.day,
        phase: "phase2",
        track2BlockId: block.blockId,
        track2Label: block.label,
        track2Focus: d.label,
        isTestDay: isTest,
        isFinale,
        testLabel: isFinale
          ? "S6+S7 Grand Finale — 40Q mixed gauntlet"
          : isTest
          ? `${block.short} weekly test — 25Q timed`
          : undefined,
        track3Bite: track3BiteFor(d.day),
        track3Maint: track3MaintFor(d.day),
      });
    }
  }

  return out;
}

export const DAY_PLAN_40D: Day40Entry[] = buildDay40Plan();

export const TOTAL_DAYS_40D = 40;

export function day40EntryFor(day: number): Day40Entry {
  return DAY_PLAN_40D[Math.min(Math.max(day, 1), TOTAL_DAYS_40D) - 1];
}

export function phaseForDay(day: number): PhaseMeta {
  return day <= 20 ? PHASES_40D[0] : PHASES_40D[1];
}

// ---------- coverage ladder (the layer reasoning) ----------
//
// What each source-layer buys, top to bottom. Rendered in the UI so
// the user sees WHY the combination was chosen, not just WHAT.

export interface CoverageStep {
  layer: string;
  pct: string;
  why: string;
}

export const S67_COVERAGE_LADDER: CoverageStep[] = [
  {
    layer: "P1 #63-71 alone",
    pct: "55-60%",
    why: "Concept breadth — atmosphere, pollutant types, AQI, every control device, MSW basics, noise. What it lacks: design math (Deutsch-Anderson, Gaussian plume, Leq) and the 2016+ rules (SWM/HW/Biomedical/E-waste).",
  },
  {
    layer: "+ Env 10 One-Shot",
    pct: "65-70%",
    why: "The freshest vintage (GATE 2026, dual CE/ES tag) locks the Air concepts in one-shot compression. Adds nothing new vs P1 conceptually — its value is the rapid re-pass anchor on D24.",
  },
  {
    layer: "+ APP deep notes (design math + 2016+ rules)",
    pct: "90%+",
    why: "The layer that wins the 2-mark NATs and the rules-based 1-mark MCQs. Deutsch-Anderson ESP, Lapple cyclone, Gaussian plume, Leq/Ldn, SWM Rules 2016, HW characteristics, DRE 99.99%, biomedical/e-waste/plastic rules — all in-app, none in any shared playlist.",
  },
];

export const TRACK3_COVERAGE_LADDER: CoverageStep[] = [
  {
    layer: "S2/S3 Examon notes (done)",
    pct: "~18 marks",
    why: "The secured foundation. Chemistry + Microbiology — your strongest sections. Maintenance rotation keeps them warm without re-learning.",
  },
  {
    layer: "+ S8/S9 learning bites",
    pct: "+8-10 marks",
    why: "One new bite/day (EIA, EPA, Water/Air Acts, ISO 14001, LCA, SDGs, environmental economics). Learning-based, notes-only — exactly your directive for the rate/job-waala topics.",
  },
  {
    layer: "+ S4/S5 maintenance (after D20)",
    pct: "+23 marks held",
    why: "Water doesn't leave when it ends on D20 — it shifts here as a retention rotation (3-card/day + weekly mini-test). Prevents decay so the ~23 marks you sealed in Phase 1 stay sealed through the exam.",
  },
];