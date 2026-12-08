/**
 * Comparative research of 6 YouTube playlists (user-supplied, 2024-11)
 *
 * Extracted live via agent-browser from each playlist's ytInitialData
 * (title + duration + videoId for every lecture). Then mapped lecture-by-
 * lecture to the GATE ES syllabus (14 sections) using keyword patterns,
 * and weighted against the PYQ trend (GATE ES 2017-2024).
 *
 * Usage: drives the "where to start" recommendation in the adaptive engine
 * for the user (who has just finished Section 1 Chemistry).
 */

export type PlaylistTag = "p1" | "p2" | "p3" | "p4" | "p5" | "p6";

export interface PlaylistMeta {
  tag: PlaylistTag;
  playlistId: string;
  title: string;
  channel: string;
  instructor: string;
  isMrigank: boolean;
  isESRelevant: boolean;
  year: string;
  videoCount: number;
  totalHours: number;
  avgMinPerLec: number;
  /** ES syllabus sections touched (out of 14) */
  sectionsCovered: number;
  /** % of GATE ES examinable PYQ weight this playlist's topics touch (Σ≈88%) */
  pyqWeightCoveragePct: number;
  /** lecture counts per syllabus section */
  sectionCounts: Record<string, number>;
  prereq: string;
}

export const PLAYLIST_PYQ_WEIGHT: Record<string, number> = {
  "1. Chemistry": 11,
  "2. Microbiology": 9,
  "3. Monitoring & Analysis": 11,
  "4. Water Resources & Supply": 6,
  "5. Water & Wastewater Treatment": 17,
  "6. Air Pollution": 9,
  "7. Solid & Hazardous Waste": 8,
  "8. Env Management & Policy": 6,
  "9. Ecology": 6,
  "10. Energy & Environment": 5,
  "11. Soil Pollution": 4,
  "12. Noise Pollution": 2,
  "13. Climate Change": 5,
  "14. Sustainable Development": 3,
};

export const PLAYLISTS: PlaylistMeta[] = [
  {
    tag: "p1",
    playlistId: "PLk7ptZcI9vmh5Jc-3Au30U2Z59-Z4fsR2",
    title: "Environmental Engineering | GATE/ESE Exam",
    channel: "Unacademy GATE - Chemical",
    instructor: "Mrigank Sir (Mrigank Saurav)",
    isMrigank: true,
    isESRelevant: true,
    year: "Aug 2022",
    videoCount: 78,
    totalHours: 99.0,
    avgMinPerLec: 76,
    sectionsCovered: 7,
    pyqWeightCoveragePct: 61,
    sectionCounts: {
      "2. Microbiology": 1,
      "3. Monitoring & Analysis": 11,
      "4. Water Resources & Supply": 11,
      "5. Water & Wastewater Treatment": 47,
      "6. Air Pollution": 7,
      "7. Solid & Hazardous Waste": 2,
      "12. Noise Pollution": 2,
    },
    prereq:
      "Section 1 (Chemistry) DONE. Jump straight in: opens with Water Demand (Sec 4) which is light, then builds water treatment (Sec 5). No maths barrier.",
  },
  {
    tag: "p2",
    playlistId: "PLbRMhDVUMngdeOSgQOe399aBKqdxkxNCp",
    title: "Wastewater Treatment and Recycling",
    channel: "NPTEL-style course",
    instructor: "Prof. M. K. Tiwari",
    isMrigank: false,
    isESRelevant: true,
    year: "Oct 2018",
    videoCount: 63,
    totalHours: 34.0,
    avgMinPerLec: 32,
    sectionsCovered: 5,
    pyqWeightCoveragePct: 50,
    sectionCounts: {
      "2. Microbiology": 7,
      "3. Monitoring & Analysis": 2,
      "4. Water Resources & Supply": 4,
      "5. Water & Wastewater Treatment": 48,
      "7. Solid & Hazardous Waste": 1,
    },
    prereq:
      "Section 1 done + basic fluid mechanics (head loss) + Sec 5 fundamentals. Otherwise Tiwari's research-depth lectures will feel heavy.",
  },
  {
    tag: "p3",
    playlistId: "PLk7ptZcI9vmhp8HEMfaLzi6HjxAlsL80b",
    title: "12 hour Marathon Session",
    channel: "Unacademy GATE - Chemical",
    instructor: "Mrigank Saurav",
    isMrigank: true,
    isESRelevant: false,
    year: "2021",
    videoCount: 4,
    totalHours: 9.6,
    avgMinPerLec: 144,
    sectionsCovered: 0,
    pyqWeightCoveragePct: 0,
    sectionCounts: { "X. Fluid Mechanics": 4 },
    prereq:
      "Engineering maths + Class-XI physics. Pure Fluid Mechanics — NOT needed for GATE ES; skip unless you also sit GATE CE.",
  },
  {
    tag: "p4",
    playlistId: "PLk7ptZcI9vmj_l7cGUMuGmrjXKhoDsZ6r",
    title: "Environmental Engineering Crash Course",
    channel: "Unacademy GATE - Chemical",
    instructor: "Mrigank Saurav",
    isMrigank: true,
    isESRelevant: true,
    year: "Nov 2021",
    videoCount: 33,
    totalHours: 48.6,
    avgMinPerLec: 88,
    sectionsCovered: 6,
    pyqWeightCoveragePct: 56,
    sectionCounts: {
      "3. Monitoring & Analysis": 1,
      "4. Water Resources & Supply": 14,
      "5. Water & Wastewater Treatment": 11,
      "6. Air Pollution": 4,
      "7. Solid & Hazardous Waste": 1,
      "8. Env Management & Policy": 2,
    },
    prereq:
      "Section 1 done. Crash-course pacing; Mrigank re-derives formulae. Best as a fast SECOND pass, not first.",
  },
  {
    tag: "p5",
    playlistId: "PL1BFC82F3A63B4172",
    title: "Civil - Water & Wastewater Engineering",
    channel: "NPTEL (legacy)",
    instructor: "NPTEL (unnamed, legacy 2011)",
    isMrigank: false,
    isESRelevant: true,
    year: "Aug 2011",
    videoCount: 40,
    totalHours: 38.8,
    avgMinPerLec: 58,
    sectionsCovered: 4,
    pyqWeightCoveragePct: 42,
    sectionCounts: {
      "2. Microbiology": 5,
      "3. Monitoring & Analysis": 3,
      "4. Water Resources & Supply": 2,
      "5. Water & Wastewater Treatment": 31,
    },
    prereq:
      "Class-XI/XII chemistry + physics + basic calculus. NPTEL assumes undergrad engineer baseline.",
  },
  {
    tag: "p6",
    playlistId: "PLk7ptZcI9vmhrjD134jiaBiL7achWamzE",
    title: "Environment Engineering | Crash Course | GATE Exam CE",
    channel: "Unacademy GATE - Chemical",
    instructor: "Mrigank Sir",
    isMrigank: true,
    isESRelevant: true,
    year: "Nov 2020",
    videoCount: 29,
    totalHours: 46.7,
    avgMinPerLec: 97,
    sectionsCovered: 2,
    pyqWeightCoveragePct: 25,
    sectionCounts: {
      "5. Water & Wastewater Treatment": 12,
      "7. Solid & Hazardous Waste": 1,
    },
    prereq:
      "Section 1 done. 2020 vintage; lec 1-13 are a topic-mixed ramp (intro->water demand->microbio->water treatment). Fine for a first pass.",
  },
];

/** Sections NONE of the 6 playlists cover (gap for the user to source elsewhere). */
export const GAP_SECTIONS = [
  "1. Chemistry (already done by user — covered by app b1-b3)",
  "9. Ecology",
  "10. Energy & Environment",
  "11. Soil Pollution",
  "13. Climate Change",
  "14. Sustainable Development",
];

/**
 * P1 (Mrigank full course) is contiguously ordered — verified lecture blocks
 * by video position in the playlist. This is what makes a blocked watch-plan
 * possible (watch 1-62 for water engineering only).
 */
export const P1_LECTURE_BLOCKS: {
  block: string;
  videoRange: [number, number];
  hours: number;
  gateSections: string[];
}[] = [
  { block: "Water Demand & Sources", videoRange: [1, 6], hours: 8.0, gateSections: ["Sec 4"] },
  { block: "Water Quality (chemical + biological, MPN/E-coli)", videoRange: [7, 13], hours: 9.4, gateSections: ["Sec 5", "Sec 3 (water analysis half)"] },
  { block: "Water Treatment (sedimentation, coagulation, filtration, disinfection, softening/RO)", videoRange: [14, 35], hours: 29.1, gateSections: ["Sec 5"] },
  { block: "Distribution System", videoRange: [33, 35], hours: 3.4, gateSections: ["Sec 4"] },
  { block: "Sewer Design + BOD/COD Characteristics", videoRange: [36, 42], hours: 8.9, gateSections: ["Sec 5"] },
  { block: "Wastewater Treatment (grit→primary→secondary, ASP, TF, ponds, septic)", videoRange: [43, 57], hours: 18.3, gateSections: ["Sec 5"] },
  { block: "Sludge Digestion + Disposal", videoRange: [58, 62], hours: 6.6, gateSections: ["Sec 5"] },
  { block: "Air Pollution 1-6", videoRange: [63, 68], hours: 7.7, gateSections: ["Sec 6"] },
  { block: "Solid Waste 1-2", videoRange: [69, 70], hours: 2.2, gateSections: ["Sec 7"] },
  { block: "Noise Pollution", videoRange: [71, 71], hours: 1.1, gateSections: ["Sec 3"] },
  { block: "Chapter Tests (water supply / wastewater / air+SW+noise)", videoRange: [72, 74], hours: 3.3, gateSections: ["All covered"] },
  { block: "Weekly Numericals + Concept Revision", videoRange: [75, 78], hours: 5.6, gateSections: ["All covered"] },
];

/** The three-month plan the user described, mapped onto playlist + app resources. */
export const THREE_MONTH_PLAN = {
  month1: {
    focus: "Water engineering main (Sec 4+5) + Sec 6,7 first pass + Sec 1,2,3,8,9 side-by-side",
    primarySource: "P1 water block (videos 1-62, 79h ≈ 2.6h/day) + air/solid/noise (63-71, 11h in week 4) + chapter tests (72-78)",
    sideBySide: "App adaptive sprints for Sec 1 revision + Sec 2 microbiology (b4) + Sec 3 water-analysis half (P1 vids 7-13 & 40-42 double as Sec 3 practice)",
    gaps: "Sec 8 (energy), Sec 9 (management/policy), Sec 2 ecology half, soil/climate — NOT in any playlist; source externally or build into app",
    dailyHours: "5h/day × 30 days ≈ 150h (P1 ≈ 99h total incl. tests)",
    lighterAlternative: "If only 3h/day: P4 as backbone (water 37.8h) + P1 selectively for numerical-heavy series (#15-30 treatment design, #40-42 BOD/COD, #49-51 ASP)",
  },
  month2: {
    focus: "Revise + sectional mocks, less time than Month 1",
    primarySource: "P4 crash course as rapid re-pass (water 37.8h at 1.25x ≈ 30h) + P1 weekly numerical sessions (#75-78)",
    depthAddOn: "P2 (Tiwari) selective lectures: L21-22 mass balance/reactors, L17+19 natural purification/DO sag, L28-37 biological treatment kinetics + anaerobic/UASB, L38-42 sludge, L46-47 tertiary/membranes (≈12h)",
    appWork: "App b5 PYQ cluster + Mock 2; re-solve P1 chapter tests; sectional mocks weekly",
    dailyHours: "≈3h/day ≈ 90h (video ≈ 45h, rest practice)",
  },
  month3: {
    focus: "Full-length mocks + strengthen best/highest-weightage topics",
    primarySource: "No new playlists. Alternate-day full-length mocks + analysis. Targeted re-watch only of weak topics (e.g. P1 #24 filtration headloss, #49-51 ASP, P2 kinetics).",
    appWork: "App adaptive engine sprints auto-focus high-weightage × high-ability topics (Mock 3/4 + graduation)",
    dailyHours: "≈3h/day ≈ 90h (mostly testing/analysis)",
  },
};

/**
 * PYQ-type → P1 lecture map: proof that the water block trains the actual
 * question types GATE ES asks. Each row is a recurring PYQ pattern.
 */
export const PYQ_SOLVE_MAP: { pyqType: string; p1Videos: string }[] = [
  { pyqType: "Population forecasting / per-capita demand / fire demand", p1Videos: "#1-5" },
  { pyqType: "Hardness / alkalinity / pH of water (bridges from done Sec 1)", p1Videos: "#7-12" },
  { pyqType: "MPN / E-coli / coliform tests", p1Videos: "#13" },
  { pyqType: "Sedimentation tank design (overflow rate, detention time)", p1Videos: "#15-17" },
  { pyqType: "Coagulation (alum dose, jar test, optimum pH)", p1Videos: "#18-20" },
  { pyqType: "Filtration (headloss, backwash, negative head)", p1Videos: "#21-25" },
  { pyqType: "Chlorination (breakpoint, residual, dechlorination)", p1Videos: "#26-30" },
  { pyqType: "Softening / RO / defluoridation", p1Videos: "#31-32" },
  { pyqType: "Sewer design (self-cleansing velocity, rational formula)", p1Videos: "#37-39" },
  { pyqType: "BOD/COD numericals (BOD5, ultimate BOD, k, ratios)", p1Videos: "#40-42" },
  { pyqType: "Grit chamber / primary clarifier sizing", p1Videos: "#44-46" },
  { pyqType: "ASP design (F/M, MLSS, SRT, SVI, sludge recycle)", p1Videos: "#49-51" },
  { pyqType: "Trickling filter / RBC / oxidation pond / septic tank", p1Videos: "#52-57" },
  { pyqType: "Sludge digestion (gas yield, VS destruction)", p1Videos: "#58-60" },
  { pyqType: "Effluent disposal standards / dilution", p1Videos: "#61-62" },
  { pyqType: "Timed mixed chapter test (exam simulation)", p1Videos: "#72-74" },
];

/**
 * The user's constraint: 2h/day x 30 days = 60h for Sec 4+5 + fluid/hydrology.
 * Verdict: P1 cherry-picked (50 of 78 videos) + 4h external hydrology.
 * Fluid mechanics = NO separate source (P3 skipped): Manning's/self-cleansing
 * velocity arrive in-context in P1 #38-39, Darcy/headloss in #24.
 */
export const SIXTY_HOUR_PLAN = {
  budget: "2h/day x 30 days = 60h | plan uses 56.8h (3.2h slack)",
  p1VideosKept: 50,
  p1VideosKeptRawHours: 63.6,
  effectiveHours: 56.8,
  speeds: "1.25x teaching | 1.5x descriptive (#13,#15,#31,#32,#47,#48,#55,#61) | 1.0x solve-along tests (#72,#74)",
  optionalAddons: [
    "P1 #60 (Sludge Digestion Part 3, 1.7h) if ahead of schedule",
    "P2 (Tiwari) L29-L30 microbial growth kinetics (~1h) on days 20-21 for ES-style Monod/kinetics depth",
  ],
  phases: [
    { days: "D1-5", phase: "Water demand + water quality (bridge from done Sec 1)", videos: "#2-4, #8-13", hours: 9.4 },
    { days: "D6-13", phase: "Treatment train: sedimentation, coagulation, filtration, disinfection, softening/RO", videos: "#15-20, #23-29, #31-32", hours: 15.6 },
    { days: "D14", phase: "HYDROLOGY-A external: hydrologic cycle, precipitation, evaporation, infiltration, runoff, unit hydrograph", videos: "none in any of the 6 playlists", hours: 2.0 },
    { days: "D15-17", phase: "Sewer design (Manning's in-context) + BOD/COD numericals", videos: "#37-42", hours: 6.1 },
    { days: "D18-19", phase: "Grit, skimming, primary clarifier + secondary intro", videos: "#44-48", hours: 3.4 },
    { days: "D20-24", phase: "ASP, trickling filter, RBC/Imhoff, ponds, septic", videos: "#49-57", hours: 9.3 },
    { days: "D25", phase: "Sludge digestion + disposal standards", videos: "#58-59, #61", hours: 2.1 },
    { days: "D26", phase: "HYDROLOGY-B external: Darcy, aquifers, wells, specific yield", videos: "none in any of the 6 playlists", hours: 2.0 },
    { days: "D27-28", phase: "Chapter tests (timed solve-along) + error log", videos: "#72, #74", hours: 4.0 },
    { days: "D29-30", phase: "Error-log review + self-mock on Sec 4+5 mixed PYQ set", videos: "-", hours: 4.0 },
  ],
  skippedFromP1: [
    "#1 intro", "#5-6 sources/conveyance (CE-level)", "#7 WQ overview", "#14 treatment intro",
    "#21-22 filtration theory parts", "#30 residual-Cl test", "#33-35 distribution (1-mark)",
    "#36 WW intro", "#43 screening (1-mark)", "#62 disposal pt2", "#63-71 air/solid/noise (out of scope)",
    "#73 air test", "#75 demand numericals", "#77-78 general revision (redundant with tests)",
  ],
  fluidMechanicsVerdict:
    "SKIP P3 marathon. GATE ES asks fluid mechanics only in applied form; it arrives in-context: Manning's + self-cleansing velocity in P1 #38-39, Darcy/Carman-Kozeny headloss in #24, Bernoulli applications in sewer hydraulics.",
  hydrologyVerdict:
    "HONEST GAP: none of the 6 playlists covers hydrology (P1's 'Source of water' is intake engineering, not hydrograph theory). GATE ES asks 2-4 marks: hydrologic cycle, evaporation/infiltration estimation, unit hydrograph basics, Darcy/aquifers/wells. Budget the 4h external — or build it into this app (no hydrology bank exists yet; subjects are chemistry + microbiology only).",
};

/**
 * Sidebar-recommended playlists the user surfaced (verified via YouTube search).
 * Verdicts against the locked 60h plan.
 */
export const SIDEBAR_PLAYLIST_VERDICTS = {
  gateWallahFM: {
    title: "Fluid Mechanics 01-21 | CE | GATE Crash Course",
    channel: "GATE Wallah - ME, CE, XE, CH, PI & ES",
    videos: 21,
    totalHours: 47.9,
    structure:
      "OCF intro 1-7 (incl. hydraulic jump, GVF, channel transition) | Properties 8-10 | Statics 11-13 | Kinematics 14 | Dynamics 15 | Water hammer 16 | Pipe flow 17 | Laminar 18 | Turbulent 19 | Boundary layer 20 | Dimensional analysis 21",
    verdict: "SKIP the full course",
    reason:
      "CE-exam depth (hydraulic jump, GVF, boundary layer, dimensional analysis are beyond GATE ES scope). GATE ES asks FM shallowly (~2-4 marks: manometer, Bernoulli, Reynolds, friction factor, Manning's/specific energy) — Manning's arrives in-context in P1 #38-39, Darcy headloss in #24. Also ordered application-first (OCF 1-7 before Properties 8-10) — triage order for CE vets, hostile for FM newcomers.",
    cherryPickIfWeak: "FM 08 (Properties 2:13) + FM 11 (Statics 2:00) + FM 15 (Dynamics/Bernoulli 2:57) + FM 17 (Pipe flow 2:11) = 9.2h raw / ~6h at 1.5x — only if FM feels like a void after week 1; costs the 3.2h slack + ~3h of P1 descriptive trims",
  },
  manoharPrateek: {
    title: "Quantity and Quality of Water / Treatment of Water (GATE & ESE 2021)",
    channel: "Let's Crack GATE & ESE Civil — Manohar Prateek",
    videos: 49,
    totalHours: 76.3,
    structure:
      "Q&Q 8 (incl. population forecasting, pH, hardness, biological) | Treatment 12 (intake/screening, sedimentation 3, coag 2, filtration 2, disinfection 3, softening) | distribution 1 | WW characteristics+treatment 10 | supplementary sessions + 2 GATE-Numerical Rapid Revision Marathons (Biological Properties of Sewage/Water) | sewer design + sludge 2 | MSW 2 | Most Expected Questions + GATE 2021 Revision",
    verdict: "OPTIONAL supplement — P1 stays backbone",
    reason:
      "Unit depth thinner than P1 (filtration 2 vs 5, disinfection 3 vs 5, coagulation 2 vs 3). CE-channel MCQ tuning. But unique assets: numerical marathons + most-expected-questions sessions.",
    optionalSwap: "D29-D30 alternative: his Biological Properties of Sewage marathon (1:24) + Biological Properties of Water marathon (1:46) + Most Expected Questions (1:56) = 4.6h instead of re-solving P1 tests",
  },
  unacademyChem55: {
    title: "Environmental Engg | Water Demand & It's Source (Lec 1-55)",
    channel: "Unacademy GATE - Chemical (SAME channel as P1)",
    videos: 55,
    totalHours: 83.7,
    structure:
      "Demand 4 | Quality 5 | Treatment 13 | Misc treatment 2 | Distribution 2 | WW intro 2 | Sewer design 2 | Sewage characteristics 3 | WW treatment 12 | Disposal 2 | SWM 2 | Air 5 | Noise 1 (~2019 vintage)",
    verdict: "IGNORE — P1's older sibling",
    reason:
      "Verified same channel as P1; same arc but 2019 vintage with shallower treatment block (13+2 vs P1's 22 lectures). P1 (2022) supersedes in every dimension.",
  },
  p6Reveal: {
    title: "P6 (Mrigank Crash 2020) — hidden lecture topics now revealed",
    note: "Lec 24 = Sludge Digestion, Lec 25 = Disposal of Sewage Effluent, Lec 26 = SWM, Lec 27-29 = Air Pollution. Confirms P6 covers the same arc as P1 at crash depth; still fully superseded by P1 + no chapter tests.",
    verdict: "No change to plan",
  },
};

/**
 * DISCOVERY: GATE Wallah "Environment | CE / ES | GATE 2026 One Shot Series" —
 * explicitly DUAL-TAGGED CE & ES, freshest vintage found. Water arc = One-Shots 01-09.
 */
export const GATE_WALLAH_ONE_SHOTS = {
  channel: "GATE Wallah - ME, CE, XE, CH, PI & ES",
  vintage: "GATE 2026 (freshest of any source found)",
  dualTagged: "CE / ES",
  waterArc: [
    { ep: "Env 01", title: "Water Demand and its Sources", dur: "2:13:02" },
    { ep: "Env 02", title: "Quality of Water", dur: "2:43:10" },
    { ep: "Env 03", title: "Plain Sedimentation and Coagulation", dur: "2:42:27" },
    { ep: "Env 04", title: "Disinfection and Filtration", dur: "2:45:07" },
    { ep: "Env 05", title: "Distribution System & Miscellaneous Treatment", dur: "1:52:26" },
    { ep: "Env 06", title: "Introduction of Waste Water & Design of Sewer", dur: "2:13:01" },
    { ep: "Env 07", title: "Characteristics of Sewage", dur: "2:15:11" },
    { ep: "Env 08", title: "Waste Water Treatment", dur: "3:12:52" },
    { ep: "Env 09", title: "Sludge Digestion & Disposal of Sewage Effluent", dur: "2:09:10" },
  ],
  waterArcHours: 22.1,
  beyondWater: ["Env 10: Air Pollution (2:40:46) — for the Sec 6,7 month"],
  role: "MONTH-2 rapid re-pass source — supersedes P4 (2021, CE-only) in the 3-month arc: fresher, ES-tagged, whole water arc in 22h. NOT a first-pass depth source (one-shot compression sacrifices derivations vs P1's 3-5-part unit series).",
};

/**
 * FINAL LOCKED PLAN — user constraint v3 (supersedes SIXTY_HOUR_PLAN day layout):
 * 2h/day x 2 months = 120h | scope: Sec 4,5 (Month 1 water) + Sec 6,7 (Month 2) + FM + hydrology
 * HARD FLOOR: >=50% of 120h = practicing/testing (in-lecture pause-solve + out-of-lecture PYQs + tests + app sprints)
 * Side-by-side throughout: Sec 1,2,3 via app sprints; GA via micro-drills; Sec 8,9 via weekly quizzes (app gap)
 * Locked math: M1 = 38.2h content (64%) / 33.7h practice (56%) | M2 = 18.8h content / ~48h practice (80%)
 * 2-month total: ~57h content / ~82h practice = 68% practice — floor PASSED with margin.
 */
export const TWO_MONTH_120H_PLAN = {
  budget: "2h/day x 60 days = 120h",
  practiceFloorPct: 50,
  month1PracticePct: 56,
  month2PracticePct: 80,
  overallPracticePct: 68,
  month1: {
    title: "Water Engineering (Sec 4+5 incl. FM + hydrology)",
    contentHours: 38.2,
    practiceHours: 33.7,
    sources: {
      p1Teaching: "34 cherry-picked P1 videos (30.3h effective: demand #3-4, quality #8/#12/#13, sedimentation #15-17, coag #18-20, filtration #23-25, disinfection #26/#27/#29, misc #32, sewer #38-39, BOD/COD #40-42, grit/primary #44/#46/#47, ASP #49-51, TF #52, RBC/ponds/septic #55-57, sludge #58/#59, disposal #61)",
      p1Tests: "#72 Water Supply + #74 Wastewater chapter tests (2.2h, 1.0x timed)",
      fm: "GATE Wallah FM-15 (dynamics/Bernoulli 1.7h) + FM-17 (pipe flow 1.25h) @1.75x",
      hydrologyExternal: "2 x 1h structured study (surface-water A: cycle/precip/evap/Horton/unit hydrograph; groundwater B: Darcy/aquifers/wells/specific yield) — NO video source exists in any playlist found",
    },
    speeds: "1.25x numerical-heavy | 1.5x mixed | 1.75x descriptive | 1.0x tests",
    calendar: [
      { d: 1, am: "GW FM-15 Fluid Dynamics: continuity, Bernoulli, momentum (1.7h)", pm: "notes derivation practice (0.3h)" },
      { d: 2, am: "GW FM-17 Pipe Flow: Darcy, friction factor, minor losses (1.2h)", pm: "FM problem set (0.8h)" },
      { d: 3, am: "P1 #3-4 Water demand + population forecasting (1.9h)", pm: "demand PYQs (0.1h start)" },
      { d: 4, am: "HYDRO-A: cycle, precip, evaporation, Horton infiltration, unit hydrograph (1.2h)", pm: "hydrology PYQs (0.8h)" },
      { d: 5, am: "P1 #8 + #12 chemical water quality + numericals (1.8h)", pm: "hardness/alkalinity PYQs — Sec 1/3 bridge (0.2h)" },
      { d: 6, am: "P1 #13 MPN/E-coli (0.9h)", pm: "app Sec-2 sprint + GA drill (1.1h)" },
      { d: 7, am: "P1 #15-16 sedimentation theory + design params (2.0h)", pm: "" },
      { d: 8, am: "P1 #17 sedimentation numericals, pause-solve (1.0h)", pm: "sedimentation design PYQs (1.0h)" },
      { d: 9, am: "P1 #18-19 coagulation (1.9h)", pm: "GA drill (0.1h)" },
      { d: 10, am: "P1 #20 coag numericals + #23 filtration intro (1.6h)", pm: "coagulation PYQs (0.4h)" },
      { d: 11, am: "P1 #24 headloss/backwash + #25 filtration numericals (1.9h)", pm: "filtration PYQs (0.1h)" },
      { d: 12, am: "P1 #26-27 disinfection (1.5h)", pm: "chlorination PYQs (0.5h)" },
      { d: 13, am: "P1 #29 + #32 (1.5h)", pm: "disinfection + lime-soda softening + RO PYQs (0.5h)" },
      { d: 14, am: "P1 #38-39 sewer design: Manning's, self-cleansing velocity (1.9h)", pm: "sewer PYQs (0.1h)" },
      { d: 15, am: "P1 #40-41 BOD/COD theory + numericals (1.9h)", pm: "" },
      { d: 16, am: "P1 #42 BOD/COD numericals (0.9h)", pm: "BOD/COD PYQ marathon — highest frequency (1.1h)" },
      { d: 17, am: "P1 #44 + #46 + #47 grit/skimming/primary/secondary intro (1.6h)", pm: "grit + primary PYQs (0.4h)" },
      { d: 18, am: "P1 #49-50 ASP core (1.8h)", pm: "app Sec-1 sprint (0.2h)" },
      { d: 19, am: "P1 #51 ASP (0.8h)", pm: "ASP design PYQs: F/M, MLSS, SRT, SVI, recycle (1.2h)" },
      { d: 20, am: "P1 #52 trickling filter (0.9h)", pm: "TF + recirculation PYQs (1.1h)" },
      { d: 21, am: "P1 #55-57 RBC, oxidation pond, septic (1.8h)", pm: "ponds/septic PYQs (0.2h)" },
      { d: 22, am: "P1 #58-59 sludge digestion (1.6h)", pm: "gas yield + VS destruction PYQs (0.4h)" },
      { d: 23, am: "P1 #61 effluent disposal (0.7h)", pm: "disposal standards PYQs (0.6h) + app Sec-3 sprint (0.7h)" },
      { d: 24, am: "HYDRO-B: Darcy, aquifers, wells, specific yield (0.8h)", pm: "groundwater/wells PYQs (1.2h)" },
      { d: 25, am: "P1 #72 Chapter Test: Water Supply — TIMED (1.2h)", pm: "error log + tag weak topics (0.8h)" },
      { d: 26, am: "P1 #74 Chapter Test: Wastewater — TIMED (1.1h)", pm: "error log + tag weak topics (0.9h)" },
      { d: 27, am: "Weak-topic video patch (re-watch 1 P1 segment, 0.8h)", pm: "weak-topic PYQ set (1.2h)" },
      { d: 28, am: "Weak-topic video patch (0.8h)", pm: "weak-topic PYQs (0.7h) + Sec-8/9 quiz (0.5h)" },
      { d: 29, am: "SELF-MOCK: mixed Sec 4+5, 40Q / 2h timed", pm: "(full session)" },
      { d: 30, am: "Error-log mastery: redo every starred miss + flashcard them", pm: "(full session)" },
    ],
    sideBySide: "Sec 1/2/3 via app sprints D6/D18/D23 (+GA drills D6/D9); Sec 8/9 quiz D28; GA micro-drills embedded in practice blocks",
  },
  month2: {
    title: "Air + Noise (Sec 6), Solid + Hazardous (Sec 7) + full revision arc",
    contentHours: 18.8,
    practiceHours: 48,
    weeks: [
      { w: 1, focus: "Air + Noise: P1 #63-68 @1.5x (5.1h) + #71 @1.5x (0.7h) | lapse rate/inversions, dispersion, AQI, control devices, dB math", practice: "air/noise PYQs daily + app sprints" },
      { w: 2, focus: "Solid: P1 #69-70 @1.5x (1.4h) + HAZARDOUS WASTE (gap: notes + PYQs, 2h — HW rules, incineration, e-waste, biomedical) + sectional test Sec 6+7", practice: "SWM/hazwaste PYQs" },
      { w: 3, focus: "Water revision: GATE Wallah One-Shots Env 01-09 x4-5 weakest (~7h incl. the 2 displaced from M1) + FM/hydro recap (2h) + sectional test Sec 4+5", practice: "error-log driven" },
      { w: 4, focus: "Mock week: 4-5 sectional/full mocks (Sec 4+5, 6+7, mixed 4-7, full ES-lite incl. app Sec 1-3 bank) + error mastery + app adaptive Mock", practice: "~90% practice" },
    ],
  },
  gaps: [
    "Hydrology: no video source exists in ANY playlist found (P1-P6 + 3 sidebar) — 2h external study embedded D4/D24, or build hydrology module in-app",
    "Hazardous waste (Sec 7 half): P1 covers MSW only — 2h notes+PYQ in Month 2 W2, or build in-app",
    "Sec 8/9 (climate, EIA, management): no playlist + no app content — weekly quiz only; build in-app next",
    "In-app Sec 4-9 practice banks don't exist yet (app = Sec 1,2,3 only) — PYQ practice needs external book OR new app banks",
  ],
};

/** Headline recommendation for a user who just finished Section 1 Chemistry. */
export const START_HERE_RECOMMENDATION = {
  primary: "p1" as PlaylistTag,
  reason:
    "P1 (Mrigank full 2022, 78 vids / 99h) gives the broadest ES coverage (61% of PYQ weight across 7 sections), opens gently with Water Demand, and is the most exam-aligned. The two crash courses (P4, P6) are earlier vintages of the same material — better as a fast second pass.",
  fallback: "p2" as PlaylistTag,
  fallbackReason:
    "If you want DEPTH on water/wastewater (Sec 5 = 17% of marks) specifically, Tiwari (P2) is unmatched but research-grade and narrow.",
  avoidForES: ["p3"],
  avoidReason: "P3 is a Fluid Mechanics marathon — not on the ES syllabus.",
};