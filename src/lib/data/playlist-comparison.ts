/**
 * THE PLAYLIST UNIVERSE — unified comparison of every YouTube playlist YOU
 * have shared for this GATE ES 2027 prep (research rounds 1-2 only).
 *
 * Round 1 — Your original 6 (P1-P6): Mrigank/Unacademy x4 + NPTEL x2.
 * Round 2 — The 3 genuinely-new sidebar finds you pasted (NEW-1 GATE Wallah
 *           FM crash, NEW-2 Manohar Prateek course, NEW-3 Unacademy 55-lect
 *           2019) + YouTube re-surfacing your own P4 & P6 (dup reveals).
 *
 * P4 and P3 episode lists below come verbatim from the episode titles +
 * durations YOU pasted (this corrects the earlier "33 videos / 48.6h" record
 * for P4 — it is actually 34 videos / ~50.2h with L19 Water Supply Engg-3).
 *
 * P3 episode list (4 FM marathon videos, 9.6h total) also confirmed verbatim
 * from your paste.
 *
 * Per your instruction "DO NOT FIND NEW PLAYLISTS, ONLY SHARED BY ME":
 * every playlist searched/discovered by the agent via YouTube search is
 * EXCLUDED from this comparison. Only the 9 playlists you personally shared
 * appear below.
 */

export type PlaylistVerdict =
  | "backbone"
  | "repass"
  | "depth-addon"
  | "optional"
  | "patch"
  | "superseded"
  | "skip"
  | "ignore";

export interface PlaylistEpisode {
  ep: string;
  title: string;
  dur: string;
}

export interface ComparedPlaylist {
  id: string;
  slot: string;
  round: 1 | 2;
  title: string;
  channel: string;
  instructor: string;
  vintage: string;
  videoCount: number;
  totalHours: number;
  avgMin: number;
  esSections: string[];
  pyqCoveragePct: number;
  pyqCoverageIsEstimate: boolean;
  hoursPerPoint: number | null;
  verdict: PlaylistVerdict;
  verdictLabel: string;
  planUse: string;
  hoursUsedInPlan: number;
  structure: string;
  strengths: string[];
  weaknesses: string[];
  cherryPick?: string;
  episodes?: PlaylistEpisode[];
  playlistUrl?: string;
}

export const VERDICT_META: Record<
  PlaylistVerdict,
  { label: string; badge: string; dot: string; rank: number }
> = {
  backbone: {
    label: "BACKBONE",
    badge: "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
    dot: "bg-emerald-500",
    rank: 0,
  },
  repass: {
    label: "RE-PASS",
    badge: "border-teal-300 bg-teal-100 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
    dot: "bg-teal-500",
    rank: 1,
  },
  "depth-addon": {
    label: "DEPTH ADD-ON",
    badge: "border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
    dot: "bg-amber-500",
    rank: 2,
  },
  optional: {
    label: "OPTIONAL",
    badge: "border-yellow-300 bg-yellow-100 text-yellow-800 dark:border-yellow-800 dark:bg-yellow-950/60 dark:text-yellow-300",
    dot: "bg-yellow-500",
    rank: 3,
  },
  patch: {
    label: "PATCH (2 EPS)",
    badge: "border-lime-300 bg-lime-100 text-lime-800 dark:border-lime-800 dark:bg-lime-950/60 dark:text-lime-300",
    dot: "bg-lime-500",
    rank: 4,
  },
  superseded: {
    label: "SUPERSEDED",
    badge: "border-orange-300 bg-orange-100 text-orange-800 dark:border-orange-800 dark:bg-orange-950/60 dark:text-orange-300",
    dot: "bg-orange-500",
    rank: 5,
  },
  skip: {
    label: "SKIP",
    badge: "border-rose-300 bg-rose-100 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
    dot: "bg-rose-500",
    rank: 6,
  },
  ignore: {
    label: "IGNORE",
    badge: "border-zinc-300 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400",
    dot: "bg-zinc-400",
    rank: 7,
  },
};

export const ROUND_META: {
  round: 1 | 2;
  title: string;
  note: string;
  videos: number;
  hours: number;
}[] = [
  {
    round: 1,
    title: "Round 1 — Your original 6",
    note: "The six playlists you supplied first (4 Unacademy Mrigank + 2 NPTEL). P1 emerged as the backbone; P4 reclaims the Month-2 re-pass role; P5 is a 2011 legacy course; P3/P6 are skipped.",
    videos: 218,
    hours: 277.4,
  },
  {
    round: 2,
    title: "Round 2 — The 3 genuinely-new sidebar finds you pasted",
    note: "YouTube's sidebar re-recommended 3 courses you hadn't seen before (GATE Wallah FM crash, Manohar Prateek, a 55-lecture Unacademy 2019 course) — plus it re-surfaced your own P4 & P6 (dup reveals below).",
    videos: 125,
    hours: 207.9,
  },
];

export const DUP_REVEALS: { slot: string; title: string; note: string }[] = [
  {
    slot: "P4",
    title: "P4 re-surfaced by the sidebar — now with the full episode list you pasted",
    note: "The sidebar re-recommended your own P4 (Mrigank Crash 2022). Your paste revealed it is 34 videos / ~50.2h (not 33/48.6h as previously recorded — L19 'Water Supply Engineering-3' was missing from earlier extraction). Verdict: reclaims the Month-2 re-pass role.",
  },
  {
    slot: "P6",
    title: "P6 re-surfaced — hidden topics revealed",
    note: "An earlier paste exposed P6's lecture titles (L24 Sludge Digestion, L25 Effluent Disposal, L26 SWM, L27-29 Air) — confirming it walks P1's exact arc at crash depth. Still fully superseded by P1; no chapter tests.",
  },
];

export const COMPARED_PLAYLISTS: ComparedPlaylist[] = [
  // ---------- ROUND 1 ----------
  {
    id: "p1",
    slot: "P1",
    round: 1,
    title: "Environmental Engineering | GATE/ESE Exam (Full Course)",
    channel: "Unacademy GATE - Chemical",
    instructor: "Mrigank Saurav",
    vintage: "Aug 2022",
    videoCount: 78,
    totalHours: 99.0,
    avgMin: 76,
    esSections: ["Sec 2", "Sec 3", "Sec 4", "Sec 5", "Sec 6", "Sec 7", "Sec 12"],
    pyqCoveragePct: 61,
    pyqCoverageIsEstimate: false,
    hoursPerPoint: 1.62,
    verdict: "backbone",
    verdictLabel: "Backbone — watch blocked, never linearly",
    planUse:
      "Month-1 mainline: 34 cherry-picked teaching videos (30.3h at 1.25-1.75x) + chapter tests #72/#74 (2.2h, timed 1.0x). Month-2: air #63-68/#71 + solid #69-70 (7.2h). Total 39.7h of the 120h plan.",
    hoursUsedInPlan: 39.7,
    structure:
      "Contiguous water arc #1-62 (demand 8.0h -> water quality 9.4h -> treatment train 29.1h -> distribution 3.4h -> sewer/BOD-COD 8.9h -> WW treatment 18.3h -> sludge 6.6h), then air 7.7h + solid 2.2h + noise 1.1h, then chapter tests 3.3h + weekly numericals 5.6h",
    strengths: [
      "Broadest ES coverage of ANY source you shared: 61% of PYQ weight across 7 sections",
      "Only source with 3-5-part depth series per treatment unit (sedimentation x3, coagulation x3, filtration x5, disinfection x5, ASP x3)",
      "Built-in exam training: chapter tests #72-74 + weekly numerical sessions #75-78",
      "Contiguously ordered water arc — enables the blocked Month-1 watch plan",
      "Zero prerequisites beyond your done Section 1 (opens gently with Water Demand)",
    ],
    weaknesses: [
      "99h raw — must be cherry-picked (plan keeps 36 of 78 videos)",
      "No hydrology (its 'Source of water' is intake engineering, not hydrograph theory)",
      "Air/solid blocks are CE-lean (7 lectures for all of Sec 6+7)",
    ],
    playlistUrl: "https://www.youtube.com/playlist?list=PLk7ptZcI9vmh5Jc-3Au30U2Z59-Z4fsR2",
  },
  {
    id: "p2",
    slot: "P2",
    round: 1,
    title: "Wastewater Treatment and Recycling",
    channel: "NPTEL (IIT-KGP)",
    instructor: "Prof. M. K. Tiwari",
    vintage: "Oct 2018",
    videoCount: 63,
    totalHours: 34.0,
    avgMin: 32,
    esSections: ["Sec 2", "Sec 3", "Sec 4", "Sec 5", "Sec 7"],
    pyqCoveragePct: 50,
    pyqCoverageIsEstimate: false,
    hoursPerPoint: 0.68,
    verdict: "depth-addon",
    verdictLabel: "Depth add-on — selective, after Month-1",
    planUse:
      "0h locked in the 120h plan. Optional bolt-on if ASP/kinetics feel shaky: L21-22 mass balance & reactors, L28-37 biological kinetics + UASB, L46-47 membranes (~2-4h cherry-pick).",
    hoursUsedInPlan: 0,
    structure:
      "12-week NOC course: water quality -> characterization (BOD/COD) -> mass balance & reactor theory -> natural purification / DO sag -> biological treatment kinetics -> anaerobic/UASB -> sludge -> tertiary & membranes -> recycling",
    strengths: [
      "Most efficient coverage-per-hour of any source you shared (0.68h per PYQ point)",
      "Research-grade depth exactly where 2024-26 PYQs trend: reactor kinetics, ASP mass balance, membranes/ZLD",
      "Short 32-min lectures — easy to interleave as targeted patches",
    ],
    weaknesses: [
      "S5-only focus — no Sec 4 hydrology, no air/solid/noise",
      "Research-tone pacing assumes the journey's water-chemistry + microbiology base",
      "2018 vintage — pre-dates AQI/2024-26 PYQ trends",
    ],
    cherryPick:
      "If ASP design PYQs feel weak after Month-1 D19-20: L29-30 microbial growth kinetics (~1h) as an ES-style Monod/kinetics patch.",
    playlistUrl: "https://www.youtube.com/playlist?list=PLbRMhDVUMngdeOSgQOe399aBKqdxkxNCp",
  },
  {
    id: "p3",
    slot: "P3",
    round: 1,
    title: "Fluid Mechanics — 12 hour Marathon Session",
    channel: "Unacademy GATE - Chemical",
    instructor: "Mrigank Saurav",
    vintage: "2021",
    videoCount: 4,
    totalHours: 9.6,
    avgMin: 144,
    esSections: [],
    pyqCoveragePct: 0,
    pyqCoverageIsEstimate: false,
    hoursPerPoint: null,
    verdict: "skip",
    verdictLabel: "Skip — pure FM, not ES",
    planUse: "0h. GATE ES asks fluid mechanics only in applied form — Manning's arrives in-context in P1 #38-39, Darcy/Carman headloss in #24, Bernoulli in sewer hydraulics.",
    hoursUsedInPlan: 0,
    structure: "4 marathon videos (~2.4h each) covering core fluid mechanics for GATE-Chem",
    strengths: ["Same trusted instructor as P1", "Compact if you ever need CE-level FM"],
    weaknesses: [
      "Zero GATE ES syllabus overlap — pure FM",
      "3-hour marathon format is hostile to the 2h/day budget",
      "Its applied-FM content is already embedded in P1's water arc",
    ],
    episodes: [
      { ep: "FM-1", title: "Complete Preparation of Fluid Mechanics in 12 hour - 1", dur: "2:44:46" },
      { ep: "FM-2", title: "Complete Preparation of Fluid Mechanics in 12 hour - 2", dur: "1:56:30" },
      { ep: "FM-3", title: "Complete Preparation of Fluid Mechanics in 12 hour - 3", dur: "2:56:21" },
      { ep: "FM-4", title: "Complete Preparation of Fluid Mechanics in 12 hour - 4", dur: "1:57:27" },
    ],
    playlistUrl: "https://www.youtube.com/playlist?list=PLk7ptZcI9vmhp8HEMfaLzi6HjxAlsL80b",
  },
  {
    id: "p4",
    slot: "P4",
    round: 1,
    title: "Environmental Engineering Crash Course (GATE 2022)",
    channel: "Unacademy GATE - Chemical",
    instructor: "Mrigank Saurav",
    vintage: "Nov 2021 (streamed 5-4 yr ago)",
    videoCount: 34,
    totalHours: 50.2,
    avgMin: 89,
    esSections: ["Sec 3", "Sec 4", "Sec 5", "Sec 6", "Sec 7", "Sec 8"],
    pyqCoveragePct: 56,
    pyqCoverageIsEstimate: false,
    hoursPerPoint: 0.90,
    verdict: "repass",
    verdictLabel: "Month-2 re-pass — rapid second-pass source",
    planUse:
      "0h locked in Month-1. Month-2 W3 re-pass candidate: water arc (L1-L31) at 1.5x ≈ 27h, or cherry-pick the weakest 8-10 episodes ≈ 12-15h. Its 2 EIA lectures (L33-34) are the only Sec-8 content in any shared playlist — salvage if EIA feels weak.",
    hoursUsedInPlan: 0,
    structure:
      "L1 Intro (1:37) | L2-L12 Waste Water Engineering 1-11 (18.1h: screening, BOD/COD, grit, primary, ASP, TF, sludge, disposal) | L13 Solid Waste Management (1:55) | L14-16 Air Pollution 1-3 (4.7h) | L17-L31 Water Supply Engineering 1-15 (20.8h: demand, quality, sed, coag, filt, disinf, softening, distribution) | L32 Air Quality Index & Water Quality Index (1:25) | L33-34 Environmental Impact Assessment 2-3 (1.7h)",
    strengths: [
      "56% PYQ coverage — 2nd broadest after P1",
      "Crash pacing is genuinely good for a fast SECOND pass (Month-2 W3)",
      "ONLY shared playlist touching Sec 8 (EIA) + AQI/WQI (L32-L34)",
      "Your pasted episode list reveals clean WW-then-Water-Supply structure — easier to cherry-pick than P1's 78-video list",
    ],
    weaknesses: [
      "Same channel & arc as P1 but shallower per unit — redundant as first pass",
      "2021 CE-tagged vintage (pre-2026 syllabus items like ZLD)",
      "No chapter tests",
      "L19 'Water Supply Engineering-3' was missing from your paste — assume ~1.5h, included in the 50.2h total",
    ],
    episodes: [
      { ep: "L1", title: "Introduction | Environmental Engineering Crash Course", dur: "1:37:13" },
      { ep: "L2", title: "Waste Water Engineering-1", dur: "1:56:26" },
      { ep: "L3", title: "Waste Water Engineering-2", dur: "1:59:18" },
      { ep: "L4", title: "Waste Water Engineering-3", dur: "1:42:28" },
      { ep: "L5", title: "Waste Water Engineering-4", dur: "1:59:25" },
      { ep: "L6", title: "Waste Water Engineering-5", dur: "1:29:10" },
      { ep: "L7", title: "Waste Water Engineering-6", dur: "1:31:50" },
      { ep: "L8", title: "Waste Water Engineering-7", dur: "1:31:28" },
      { ep: "L9", title: "Waste Water Engineering-8", dur: "1:30:51" },
      { ep: "L10", title: "Waste Water Engineering-9", dur: "1:27:23" },
      { ep: "L11", title: "Waste Water Engineering-10", dur: "1:30:22" },
      { ep: "L12", title: "Waste Water Engineering-11", dur: "1:27:09" },
      { ep: "L13", title: "Solid Waste Management", dur: "1:55:24" },
      { ep: "L14", title: "Air Pollution Part-1", dur: "1:08:59" },
      { ep: "L15", title: "Air Pollution Part-2", dur: "1:42:31" },
      { ep: "L16", title: "Air Pollution Part-3", dur: "1:47:47" },
      { ep: "L17", title: "Water Supply Engineering-1", dur: "1:32:30" },
      { ep: "L18", title: "Water Supply Engineering-2", dur: "1:28:07" },
      { ep: "L19", title: "Water Supply Engineering-3 (not in paste — est. ~1:25)", dur: "~1:25:00" },
      { ep: "L20", title: "Water Supply Engineering-4", dur: "1:27:45" },
      { ep: "L21", title: "Water Supply Engineering-5", dur: "0:54:38" },
      { ep: "L22", title: "Water Supply Engineering-6", dur: "1:32:31" },
      { ep: "L23", title: "Water Supply Engineering-7", dur: "1:31:22" },
      { ep: "L24", title: "Water Supply Engineering-8", dur: "1:28:09" },
      { ep: "L25", title: "Water Supply Engineering-9", dur: "1:27:26" },
      { ep: "L26", title: "Water Supply Engineering-10", dur: "1:16:13" },
      { ep: "L27", title: "Water Supply Engineering-11", dur: "1:24:33" },
      { ep: "L28", title: "Water Supply Engineering-12", dur: "1:13:58" },
      { ep: "L29", title: "Water Supply Engineering-13", dur: "1:11:41" },
      { ep: "L30", title: "Water Supply Engineering-14", dur: "1:26:15" },
      { ep: "L31", title: "Water Supply Engineering-15", dur: "1:21:14" },
      { ep: "L32", title: "Air Quality Index and Water Quality Index", dur: "1:25:20" },
      { ep: "L33", title: "Environmental Impact Assessment - 2 (L-2)", dur: "1:00:54" },
      { ep: "L34", title: "Environmental Impact Assessment - 3 (L-3)", dur: "0:37:57" },
    ],
    playlistUrl: "https://www.youtube.com/playlist?list=PLk7ptZcI9vmj_l7cGUMuGmrjXKhoDsZ6r",
  },
  {
    id: "p5",
    slot: "P5",
    round: 1,
    title: "Civil — Water & Wastewater Engineering",
    channel: "NPTEL (legacy nptelhrd)",
    instructor: "Prof. Ligy Philip (IIT Madras)",
    vintage: "Aug 2011",
    videoCount: 40,
    totalHours: 38.8,
    avgMin: 58,
    esSections: ["Sec 2", "Sec 3", "Sec 4", "Sec 5"],
    pyqCoveragePct: 42,
    pyqCoverageIsEstimate: false,
    hoursPerPoint: 0.92,
    verdict: "ignore",
    verdictLabel: "Ignore — 2011 legacy",
    planUse: "0h. Salvage option only: ~3 industrial-wastewater lectures if that PYQ family ever feels weak.",
    hoursUsedInPlan: 0,
    structure:
      "Classic 40-lecture undergrad course: water quality -> treatment -> sewerage -> WW treatment -> sludge -> industrial wastewater",
    strengths: ["Systematic academic sequencing", "Industrial wastewater module (rare)"],
    weaknesses: [
      "2011 chalkboard/projection-era production; syllabus drifted 15 years",
      "42% PYQ coverage at 0.92h/pt — beaten by P4 on both axes",
      "No air, solid, noise, hydrology",
    ],
    playlistUrl: "https://www.youtube.com/playlist?list=PL1BFC82F3A63B4172",
  },
  {
    id: "p6",
    slot: "P6",
    round: 1,
    title: "Environment Engineering | Crash Course | GATE CE (2020)",
    channel: "Unacademy GATE - Chemical",
    instructor: "Mrigank Saurav",
    vintage: "Nov 2020",
    videoCount: 29,
    totalHours: 46.7,
    avgMin: 97,
    esSections: ["Sec 5", "Sec 6", "Sec 7"],
    pyqCoveragePct: 25,
    pyqCoverageIsEstimate: false,
    hoursPerPoint: 1.87,
    verdict: "skip",
    verdictLabel: "Skip — fully superseded by P1",
    planUse: "0h. Walks P1's exact arc at crash depth (its L24-29 = sludge/disposal/SWM/air); no chapter tests, worst efficiency in Round 1 (1.87h per PYQ point).",
    hoursUsedInPlan: 0,
    structure:
      "Crash 2020: mixed ramp (intro -> demand -> microbio -> treatment) -> WW treatment -> sludge (L24) -> disposal (L25) -> SWM (L26) -> air (L27-29)",
    strengths: ["Mrigank's teaching", "Fine as a 2020-era quick pass"],
    weaknesses: [
      "25% PYQ coverage — lowest of any ES-relevant playlist you shared",
      "Oldest Mrigank vintage — P4 (2021) and P1 (2022) both supersede it",
      "Topic-mixed first 13 lectures — poor ordering for a newcomer",
    ],
    playlistUrl: "https://www.youtube.com/playlist?list=PLk7ptZcI9vmhrjD134jiaBiL7achWamzE",
  },

  // ---------- ROUND 2 (sidebar finds — 3 genuinely new) ----------
  {
    id: "n1",
    slot: "NEW-1",
    round: 2,
    title: "Fluid Mechanics 01-21 | CE | GATE Crash Course",
    channel: "GATE Wallah - ME, CE, XE, CH, PI & ES",
    instructor: "GATE Wallah faculty",
    vintage: "~2025",
    videoCount: 21,
    totalHours: 47.9,
    avgMin: 137,
    esSections: ["Sec 4 (applied FM only)"],
    pyqCoveragePct: 4,
    pyqCoverageIsEstimate: true,
    hoursPerPoint: 11.98,
    verdict: "patch",
    verdictLabel: "Skip the course — patch 2 episodes (FM-15, FM-17)",
    planUse:
      "2.9h locked in Month-1 D1-2: FM-15 Fluid Dynamics (continuity/Bernoulli/momentum, 1.7h) + FM-17 Pipe Flow (Darcy/friction factor/minor losses, 1.25h) at 1.75x. These two episodes seal GATE ES's applied-FM 2-4 marks.",
    hoursUsedInPlan: 2.9,
    structure:
      "OCF intro 1-7 (hydraulic jump, GVF, channel transitions) | Properties 8-10 | Statics 11-13 | Kinematics 14 | Dynamics 15 | Water hammer 16 | Pipe flow 17 | Laminar 18 | Turbulent 19 | Boundary layer 20 | Dimensional analysis 21",
    strengths: [
      "ES appears in the channel's own tag list (ME/CE/XE/CH/PI/ES)",
      "FM-15 + FM-17 are clean, numerical, exactly ES-scoped",
      "Newest FM production quality of any source you shared",
    ],
    weaknesses: [
      "CE-exam depth: hydraulic jump, GVF, boundary layer, dimensional analysis are beyond ES scope",
      "Worst efficiency in the universe (~12h per PYQ point if watched fully)",
      "Application-first ordering (OCF 1-7 before Properties 8-10) — triage order for CE vets, hostile for FM newcomers",
    ],
    cherryPick:
      "Only if FM feels like a void after week 1: add FM-08 Properties (2:13) + FM-11 Statics (2:00) — costs ~2.7h at 1.5x from the plan's slack.",
    playlistUrl: "https://www.youtube.com/playlist?list=PLjtQ3BMex7hsmtmMIvfMUwL3AGDyLieD6",
  },
  {
    id: "n2",
    slot: "NEW-2",
    round: 2,
    title: "Quantity & Quality of Water / Treatment of Water (GATE & ESE 2021)",
    channel: "Let's Crack GATE & ESE Civil",
    instructor: "Manohar Prateek",
    vintage: "2021",
    videoCount: 49,
    totalHours: 76.3,
    avgMin: 94,
    esSections: ["Sec 4", "Sec 5", "Sec 7"],
    pyqCoveragePct: 45,
    pyqCoverageIsEstimate: true,
    hoursPerPoint: 1.7,
    verdict: "optional",
    verdictLabel: "Optional supplement — P1 stays backbone",
    planUse:
      "0h locked. Optional D29-30 swap: his Biological Properties of Sewage marathon (1:24) + Biological Properties of Water marathon (1:46) + Most Expected Questions (1:56) = 4.6h instead of re-solving P1 tests.",
    hoursUsedInPlan: 0,
    structure:
      "Q&Q 8 (population forecasting, pH, hardness, biological) | Treatment 12 (sedimentation 3, coagulation 2, filtration 2, disinfection 3, softening) | distribution 1 | WW characteristics + treatment 10 | sewer design + sludge 2 | MSW 2 | 2 numerical marathons + Most Expected Qs + revision",
    strengths: [
      "Unique assets: numerical marathons + most-expected-questions sessions",
      "Covers population forecasting + sewer appurtenances P1 skips",
      "ESE-style MCQ tuning",
    ],
    weaknesses: [
      "Unit depth thinner than P1 (filtration 2 vs 5, disinfection 3 vs 5, coagulation 2 vs 3)",
      "2021 vintage, CE-channel tuning",
      "76.3h for ~45% coverage — P1 does 61% in 99h with tests included",
    ],
  },
  {
    id: "n3",
    slot: "NEW-3",
    round: 2,
    title: "Environmental Engg | Water Demand & Its Source (Lec 1-55)",
    channel: "Unacademy GATE - Chemical (SAME channel as P1)",
    instructor: "Mrigank Saurav",
    vintage: "2019",
    videoCount: 55,
    totalHours: 83.7,
    avgMin: 91,
    esSections: ["Sec 4", "Sec 5", "Sec 6", "Sec 7", "Sec 12"],
    pyqCoveragePct: 52,
    pyqCoverageIsEstimate: true,
    hoursPerPoint: 1.61,
    verdict: "ignore",
    verdictLabel: "Ignore — P1's older sibling (same channel)",
    planUse: "0h. Verified same channel as P1: same arc, 2019 vintage, shallower treatment block (13+2 vs P1's 22 lectures) and no chapter tests. P1 (2022) supersedes it in every dimension.",
    hoursUsedInPlan: 0,
    structure:
      "Demand 4 | Quality 5 | Treatment 13 | Misc treatment 2 | Distribution 2 | WW intro 2 | Sewer 2 | Sewage chars 3 | WW treatment 12 | Disposal 2 | SWM 2 | Air 5 | Noise 1",
    strengths: ["Same trusted instructor", "Complete water arc in one playlist"],
    weaknesses: [
      "2019 vintage — oldest Unacademy recording quality",
      "Treatment depth ~60% of P1's; zero exam-training sessions",
      "Redundant: every minute exists in better form inside P1",
    ],
  },
];

/** Head-to-head duels — the comparisons that actually drive decisions. */
export const HEAD_TO_HEAD: {
  title: string;
  a: { slot: string; claim: string };
  b: { slot: string; claim: string };
  verdict: string;
}[] = [
  {
    title: "Same-channel siblings: P1 (2022) vs NEW-3 (2019)",
    a: { slot: "P1", claim: "Treatment block: 22 lectures + chapter tests + weekly numericals; 78 vids / 99h" },
    b: { slot: "NEW-3", claim: "Treatment block: 13+2 lectures, no tests; 55 vids / 83.7h; 2019 vintage" },
    verdict:
      "Identical channel, identical arc, 3 years apart. P1 supersedes on every axis — NEW-3 is ignored. (YouTube's sidebar kept recommending the older sibling.)",
  },
  {
    title: "The Mrigank trilogy: P6 (2020) vs P4 (2021) vs P1 (2022)",
    a: { slot: "P6", claim: "Crash 2020: 29 vids / 46.7h walking the same water arc, no tests" },
    b: { slot: "P4", claim: "Crash 2022: 34 vids / 50.2h — adds EIA + AQI/WQI lectures; re-pass candidate" },
    verdict:
      "Three vintages of the same course. P1 wins first-pass outright (depth + tests). P4 reclaims Month-2 re-pass (your paste confirmed 34 videos incl. EIA L33-34 — the only Sec-8 content in any shared playlist). P6 never had a role.",
  },
  {
    title: "The FM question: P3 marathon vs NEW-1 crash vs in-context",
    a: { slot: "P3", claim: "9.6h pure-FM marathon (Unacademy Mrigank, 4 videos)" },
    b: { slot: "NEW-1", claim: "47.9h full CE FM course (GATE Wallah, 21 videos) — hydraulic jump, GVF, boundary layer" },
    verdict:
      "GATE ES asks FM only in applied form (2-4 marks): manometer/Bernoulli/Reynolds/friction/Manning's. Manning's already arrives in-context in P1 #38-39, Darcy headloss in #24. Both dedicated sources are skipped; NEW-1 survives as a 2-episode patch (FM-15 + FM-17, 2.9h) in Month-1 D1-2. P3 has no role.",
  },
  {
    title: "Depth duel: P2 (NPTEL Tiwari) vs P1 (Mrigank) for S5 depth",
    a: { slot: "P2", claim: "34h / 63 vids — reactor kinetics, ASP mass balance, UASB, membranes at research depth" },
    b: { slot: "P1", claim: "99h / 78 vids — same S5 topics at GATE-numerical depth + chapter tests" },
    verdict:
      "P1 is the first-pass depth source (broader + exam-trained). P2 is the efficient depth-add-on (0.68h per PYQ point — best in the universe) for selective patching if ASP/kinetics/membranes feel weak after Month-1. P2 L29-30 Monod/kinetics is the recommended ~1h cherry-pick.",
  },
  {
    title: "Optional supplement: NEW-2 (Manohar Prateek) vs re-solving P1 tests",
    a: { slot: "NEW-2", claim: "76.3h / 49 vids — thinner unit depth but 2 numerical marathons + Most Expected Qs" },
    b: { slot: "P1 tests", claim: "Chapter tests #72/#74 (2.2h timed) — exam-simulation training P1 uniquely provides" },
    verdict:
      "P1 tests win for exam training. NEW-2 is an optional D29-30 swap (4.6h of marathons) only if re-solving P1 tests feels stale — not a replacement.",
  },
];

/** Universe-level scoreboard numbers. */
export const PLAYLIST_UNIVERSE_STATS = {
  distinctPlaylists: 9,
  totalVideos: 343,
  totalHours: 485.3,
  playlistsEarningPlanTime: 3,
  channelsSupplyingThePlan: ["Unacademy GATE - Chemical (Mrigank)", "GATE Wallah"],
  videoHoursInPlan: 42.6,
  videoShareOfUniversePct: 9,
  planPracticePct: 68,
  planPracticeFloorPct: 50,
  planBudget: "2h/day x 60 days = 120h",
};

/** What still NO shared playlist covers (honest gap register). */
export const UNIVERSE_GAPS: { gap: string; pyqWeight: string; mitigation: string }[] = [
  {
    gap: "Hydrology (Sec 4 surface-water + groundwater half)",
    pyqWeight: "~7-8 marks/yr (groundwater/wells = 8Q in 5yr, EVERY year; hydro analysis = 7Q)",
    mitigation:
      "NO shared playlist covers it (P1's 'Source of water' is intake engineering, not hydrograph theory). Month-1 D4/D24 carry 2x1h external study blocks. If you want a video source, you'd need to share one — per your instruction, the agent will not search for new playlists.",
  },
  {
    gap: "Hazardous waste (Sec 7 half)",
    pyqWeight: "~2-3 marks/yr",
    mitigation: "P1 covers MSW only (L69-70); P4 L13 is also MSW only. 2h notes + PYQs in Month-2 W2 (HW rules, incineration, e-waste, biomedical) — or build in-app next.",
  },
  {
    gap: "Sec 8 — Environmental management, EIA, policy (P4 has 2 EIA lectures only)",
    pyqWeight: "2-5 marks/yr",
    mitigation: "P4 L33-34 EIA (1.7h) is the ONLY shared-playlist coverage — salvage if EIA feels weak; else weekly quiz + in-app build.",
  },
  {
    gap: "Sec 9 ecology, Sec 10 energy, Sec 11 soil, Sec 13 climate, Sec 14 sustainable development",
    pyqWeight: "~22% of ES paper",
    mitigation: "No water-engineering playlist will ever cover these — Environmental SCIENCE sources needed. If you have any, share them; else candidate for the next in-app build.",
  },
  {
    gap: "In-app Sec 4-9 practice banks (app currently = Sec 1,2,3 only)",
    pyqWeight: "the 68% practice half of the 120h plan",
    mitigation: "Practice runs on PYQ books + P1 chapter tests today; in-app banks are the highest-value next build.",
  },
];