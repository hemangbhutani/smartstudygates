",
    dayAssignment: 0,
    status: "available",
    note: "Every year since 2021 — 6-Q peak in 2017. Volume practice: minimization with constraint, series convergence, mean-value theorems. 24 marks-1 + 19 marks-2 across 26 papers.",
  },
  {
    id: "em-cal-ece",
    cluster: "emath",
    title: "Calculus — ECE",
    pdfDir: "9a1ab4a9",
    questions: 59,
    yearFrom: 1994,
    yearTo: 2026,
    yearByYear: [
      { year: 2014, count: 9 },
      { year: 2015, count: 6 },
      { year: 2016, count: 7 },
      { year: 2017, count: 4 },
      { year: 2018, count: 3 },
      { year: 2022, count: 3 },
      { year: 2023, count: 2 },
      { year: 2024, count: 1 },
      { year: 2025, count: 3 },
      { year: 2026, count: 2 },
    ],
    streak: 5,
    priority: "critical",
    esMapping: "ES Sec 1 Mathematics — extra volume",
    dayAssignment: 0,
    status: "available",
    note: "Heavy 2014–2017 history (9 Qs in 2014!), steady 2–3 Qs now. 31 marks-1 + 28 marks-2 across 29 papers — biggest calculus volume bank by marks-2 weight.",
  },
  {
    id: "em-cal-me",
    cluster: "emath",
    title: "Calculus — ME",
    pdfDir: "b6783372",
    questions: 62,
    yearFrom: 1993,
    yearTo: 2026,
    yearByYear: [
      { year: 2012, count: 5 },
      { year: 2013, count: 1 },
      { year: 2014, count: 5 },
      { year: 2015, count: 5 },
      { year: 2016, count: 4 },
      { year: 2017, count: 2 },
      { year: 2022, count: 3 },
      { year: 2023, count: 1 },
      { year: 2024, count: 2 },
      { year: 2025, count: 1 },
      { year: 2026, count: 1 },
    ],
    streak: 5,
    priority: "critical",
    esMapping: "ES Sec 1 Mathematics — extra volume",
    dayAssignment: 0,
    status: "available",
    note: "THE BIGGEST CALCULUS BANK (62 Qs: 44 marks-1 + 18 marks-2 across 33 papers). Volume practice after CE; domain integration, maxima/minima, series — repetitive templates across branches.",
  },
  {
    id: "em-nm-me",
    cluster: "emath",
    title: "Numerical Methods — ME",
    pdfDir: "447cf40e",
    questions: 28,
    yearFrom: 1993,
    yearTo: 2026,
    yearByYear: [
      { year: 2013, count: 1 },
      { year: 2014, count: 5 },
      { year: 2015, count: 4 },
      { year: 2016, count: 5 },
      { year: 2017, count: 1 },
      { year: 2022, count: 1 },
      { year: 2023, count: 2 },
      { year: 2024, count: 1 },
      { year: 2025, count: 1 },
      { year: 2026, count: 2 },
    ],
    streak: 5,
    priority: "critical",
    esMapping: "ES Sec 1 Mathematics — extra volume",
    dayAssignment: 0,
    status: "available",
    note: "RISING — 2 Qs in 2026. Newton-Raphson, integration rules, interpolation. Adds ME volume to the NM lane (now 78 Qs with ME NM included across 4 banks). 15 marks-1 + 13 marks-2 across 21 papers.",
  },
];

// ================= the 6 official ES papers (mock source) =================
export interface EsPaper {
  year: number;
  fileName: string;
  questions: number; // 100 (65 Qs pattern: 65 Qs × weighted marks = 100)
  role: string;
}

export const esPapers: EsPaper[] = [
  { year: 2021, fileName: "GATE Environmental Science and Engineering 2021.pdf", questions: 65, role: "Oldest ES paper — pattern baseline" },
  { year: 2022, fileName: "GATE Environmental Science and Engineering 2022.pdf", questions: 65, role: "Section-trend anchor" },
  { year: 2023, fileName: "GATE Environmental Science & Engineering (ES) Official Paper 2023.pdf", questions: 65, role: "First year ES had its own dedicated paper series" },
  { year: 2024, fileName: "GATE Environmental Science & Engineering (ES) Official Paper (Held On_ 03 Feb, 2024 Shift 1).pdf", questions: 65, role: "Current-pattern calibration" },
  { year: 2025, fileName: "GATE 2025 (Environmental Science & Engineering) Official Paper (Held On_ 15 Feb, 2025 Shift 1).pdf", questions: 65, role: "Most recent shift-1 paper" },
  { year: 2026, fileName: "GATE 2026 Environmental Science & Engineering (ES) Official Paper (Held On 07 Feb, 2026).pdf", questions: 65, role: "NEWEST — the 2027 predictor" },
];

// ================= the 8 official CE papers (extra mock source) =================
// CE papers across 4 years × 2 sets each. All verified via PDF CreationDate
// metadata + organizing-institute markers:
//   2022 = IIT Kharagpur (4dbc1fbe, 20c5137d — Feb 12, 2022)
//   2023 = IIT Kanpur   (cbec1e6b, 7695d4fb — Jan 29, 2023)
//   2025 = IIT Roorkee  (CE1.pdf, CE2.pdf — Feb 25, 2025)
//   2026 = IIT Guwahati (CE_1.pdf, CE_2.pdf — Feb 18, 2026)
// Each paper = 65 Qs (10 GA + ~7-10 Maths + ~45 CE technical). The 2025 +
// 2026 CE papers pair with the 6 ES papers (same exam cycle) for
// cross-branch pattern calibration. 8 papers × 65 Qs = 520 mock Qs.

export interface CePaper {
  year: number;
  set: 1 | 2;
  uuid: string;        // PDF filename inside upload/folder/<pdfDir>/
  shortName?: string;  // CE1/CE2/CE_1/CE_2 for the named-PDF entries
  pdfDir: string;       // upload folder hash
  questions: number;
  role: string;
}

export const cePapers: CePaper[] = [
  { year: 2022, set: 1, uuid: "4dbc1fbe-d981-4557-8e8f-ea426d9eaedd.pdf", pdfDir: "1523b214", questions: 65, role: "GATE 2022 CE Set 1 — full paper mock (IIT Kharagpur)" },
  { year: 2022, set: 2, uuid: "20c5137d-1b08-43c5-80a8-71501374ed74.pdf", pdfDir: "2b70374a", questions: 65, role: "GATE 2022 CE Set 2 — full paper mock (IIT Kharagpur)" },
  { year: 2023, set: 1, uuid: "cbec1e6b-9cbf-4a65-b04f-7f18a01c60d3.pdf", pdfDir: "49b9496f", questions: 65, role: "GATE 2023 CE Set 1 — full paper mock (IIT Kanpur)" },
  { year: 2023, set: 2, uuid: "7695d4fb-5525-4937-8f6a-a87188f4270e.pdf", pdfDir: "d3374862", questions: 65, role: "GATE 2023 CE Set 2 — full paper mock (IIT Kanpur)" },
  { year: 2025, set: 1, shortName: "CE1", uuid: "CE1.pdf", pdfDir: "6266a619", questions: 65, role: "GATE 2025 CE Set 1 — full paper mock (IIT Roorkee) · pairs with ES 2025" },
  { year: 2025, set: 2, shortName: "CE2", uuid: "CE2.pdf", pdfDir: "01745901", questions: 65, role: "GATE 2025 CE Set 2 — full paper mock (IIT Roorkee) · pairs with ES 2025" },
  { year: 2026, set: 1, shortName: "CE_1", uuid: "CE_1.pdf", pdfDir: "fdbb69cf", questions: 65, role: "GATE 2026 CE Set 1 — full paper mock (IIT Guwahati) · pairs with ES 2026 (the 2027 predictor)" },
  { year: 2026, set: 2, shortName: "CE_2", uuid: "CE_2.pdf", pdfDir: "d1fdc7b0", questions: 65, role: "GATE 2026 CE Set 2 — full paper mock (IIT Guwahati) · pairs with ES 2026" },
];

// ================= the GATE 2027 syllabus PDFs (reference) =================
// Official GATE 2027 syllabi from IIT Madras (organizing institute).

export interface SyllabusRef {
  code: "CE" | "ES" | "GA";
  title: string;
  fileName: string;
  pdfDir: string;
  status: "available" | "missing";
  note: string;
}

export const syllabusRefs: SyllabusRef[] = [
  { code: "CE", title: "GATE 2027 Civil Engineering Syllabus", fileName: "CE_GATE2027_Syllabus.pdf", pdfDir: "", status: "missing", note: "Still not received from cloud. Not blocking: the ES syllabus is the primary source." },
  { code: "ES", title: "GATE 2027 ES Syllabus (v1 + v2)", fileName: "ES_GATE2027_Syllabus.pdf + ES_GATE2027_Syllabus2.pdf", pdfDir: "49fb13b4 (v2) · root (v1)", status: "available", note: "Primary ES syllabus, both revisions. Used by the syllabus audit (100 topics, 0 gaps)." },
  { code: "GA", title: "GATE 2027 General Aptitude Syllabus", fileName: "GA_GATE2027_Syllabus.pdf", pdfDir: "8f327dd4", status: "available", note: "GA section syllabus — verbal, numerical, logical, spatial. Used by the GA drill track mapping." },
];

// ================= study material (lecture notes — the theory layer) =================
// The 2 Ninja Sir (Examon Education) handwritten-note PDFs — 898 pages of
// GATE 2027 Environmental Engineering class notes (scanned images; only the
// digital headers extract as text). These are the THEORY layer that pairs
// with the PYQ banks: read the mapped topic section BEFORE the day's Track A
// solve session (20-30 min), never cover-to-cover.

export interface StudyDoc {
  id: string;
  title: string;
  fileName: string;
  pages: number;
  author: string;
  topics: string[];
  mapsToDays: string;
  note: string;
}

export const studyDocs: StudyDoc[] = [
  {
    id: "ninja-wtp",
    title: "Water Treatment Plant — complete class notes",
    fileName: "ilovepdf_merged (2).pdf",
    pages: 551,
    author: "Ninja Sir · Examon Education",
    topics: ["Screening", "Aeration", "Coagulation & Flocculation", "Sedimentation", "Filtration", "Disinfection", "Softening"],
    mapsToDays: "D13–D16 (water-supply phase)",
    note: "551 pp of scanned handwritten notes covering the full treatment train — the theory backbone for ws-treatment + ws-qcw solving.",
  },
  {
    id: "ninja-wqp",
    title: "Raw Water Quality Parameters — complete class notes",
    fileName: "ilovepdf_merged (3).pdf",
    pages: 347,
    author: "Ninja Sir · Examon Education",
    topics: ["Physical parameters", "Chemical parameters (P/M alkalinity, hardness)", "Biological parameters"],
    mapsToDays: "D1 (WQP revision) + D13–D14 (QCW)",
    note: "347 pp — the deep-dive on raw-water quality: P/M alkalinity titration math, hardness-as-CaCO3 conversions, solids split. Pairs with ws-qcw (33 Qs), the biggest bank in the water cluster.",
  },
];

// ================= the arrangement =================
export interface ArrangedDay {
  day: number;
  phase: "fm" | "hydrology" | "water" | "ww";
  title: string;
  banks: string[]; // bank ids
  focus: string;
  /** minutes of PYQ solving (struggle-time protocol applies) */
  solveMinutes: number;
  gaDrill: "numerical" | "logical" | "verbal" | "test";
}

export const PHASES: {
  id: ArrangedDay["phase"];
  label: string;
  days: string;
  color: string;
}[] = [
  { id: "fm", label: "Fluid Mechanics", days: "D2–D7", color: "#0d9488" },
  { id: "hydrology", label: "Hydrology", days: "D8–D12", color: "#0284c7" },
  { id: "water", label: "Water Supply & Treatment", days: "D13–D16", color: "#16a34a" },
  { id: "ww", label: "Wastewater", days: "D17–D20", color: "#d97706" },
];

export const arrangedDays: ArrangedDay[] = [
  {
    day: 1,
    phase: "fm",
    title: "Water Quality Parameters (physical · chemical · biological)",
    banks: ["ws-qcw"],
    focus:
      "TODAY — the bridge topic. pH/temp/turbidity/TDS + hardness & alkalinity titration chains + DO/BOD/COD/coliform meaning. ES Sec-4 quality lines + first 10 QCW PYQs (2022–2025) with the 3-filter protocol. WQP Day sprint in the app.",
    solveMinutes: 90,
    gaDrill: "numerical",
  },
  {
    day: 2,
    phase: "fm",
    title: "Fluid Properties + Fluid Statics",
    banks: ["fm-properties", "fm-statics"],
    focus:
      "28 Qs across two banks — viscosity/surface-tension numericals (2024's 9-Q spike) + pressure diagrams & manometers (the decade-staple). Year-by-year: 2000→2024.",
    solveMinutes: 90,
    gaDrill: "numerical",
  },
  {
    day: 3,
    phase: "fm",
    title: "Hydrostatic Forces + Pressure Measurement",
    banks: ["fm-hydrostatic-forces", "fm-pressure-measurement"],
    focus:
      "The 2025–2026 current pattern: gate force NATs with oil-water composites, centre of pressure, hinge-moment failure. Only 3 Qs total — but both recent ones are 2-markers.",
    solveMinutes: 75,
    gaDrill: "numerical",
  },
  {
    day: 4,
    phase: "fm",
    title: "Fluid Dynamics + Laminar Flow + Pipes",
    banks: ["fm-dynamics", "fm-laminar", "fm-pipes"],
    focus:
      "Bernoulli-with-losses, Hagen–Poiseuille (NEW 2026), Darcy friction + minor losses. Pipe bank shows the every-alternate-year rhythm — drill the 3 real ones plus plan patches.",
    solveMinutes: 90,
    gaDrill: "numerical",
  },
  {
    day: 5,
    phase: "fm",
    title: "Open Channel Flow I — uniform flow & specific energy",
    banks: ["fm-ocf"],
    focus:
      "THE FM KING (21 Qs, 4/5 recent years). Manning Chezy uniform flow, specific-energy/critical-depth, bed slope families. First 11 Qs of the bank, 2026 set backwards.",
    solveMinutes: 100,
    gaDrill: "logical",
  },
  {
    day: 6,
    phase: "fm",
    title: "Open Channel Flow II — jump & GVF + Machines + Dim. Analysis + misc",
    banks: ["fm-ocf", "fm-machines", "fm-dimensional", "fm-drag-lift", "fm-boundary-layer"],
    focus:
      "Hydraulic jump (sequent depth, energy loss), GVF profiles + pump/turbine affinity + Buckingham π + the three 1-Q leftovers (drag, BL). Clear the whole FM cluster today.",
    solveMinutes: 100,
    gaDrill: "logical",
  },
  {
    day: 7,
    phase: "fm",
    title: "FM WEEKLY TEST — full cluster sweep",
    banks: ["fm-properties", "fm-statics", "fm-ocf", "fm-pipes"],
    focus:
      "Timed mixed test: 20 random Qs from the 64-Q FM bank in 45 min, solver-protocol on. Everything wrong → Error Lock Book (48-h rule). This is where Open Channel mastery is proven.",
    solveMinutes: 45,
    gaDrill: "logical",
  },
  {
    day: 8,
    phase: "hydrology",
    title: "Precipitation & Rainfall Frequency Analysis",
    banks: ["hyd-precipitation"],
    focus:
      "Critical bank #1 of hydrology: hyetographs, IDF, return period/Gumbel, consistency tests. Solve all 13 year-by-year (2013→2026) — the trend shows 2 Qs/yr recently.",
    solveMinutes: 90,
    gaDrill: "logical",
  },
  {
    day: 9,
    phase: "hydrology",
    title: "Evaporation & Transpiration + Infiltration",
    banks: ["hyd-evaporation", "hyd-infiltration"],
    focus:
      "Meyer/pan-coefficient numericals + Horton decay + Φ-index templates. 10 Qs total, all high-frequency families. 2023's 3-Q infiltration burst is the drill anchor.",
    solveMinutes: 90,
    gaDrill: "verbal",
  },
  {
    day: 10,
    phase: "hydrology",
    title: "Hydrograph + Flood Estimation & Routing",
    banks: ["hyd-hydrograph", "hyd-floods"],
    focus:
      "2025→2026's hottest pair: UH superposition/S-curve (3 Qs in 2025) + Muskingum/Gumbel/mass-curve (3 Qs in 2026). RISING banks — if time squeezes anywhere, do NOT squeeze here.",
    solveMinutes: 100,
    gaDrill: "verbal",
  },
  {
    day: 11,
    phase: "hydrology",
    title: "Well Hydraulics & River Gauging + groundwater scope",
    banks: ["hyd-wells"],
    focus:
      "Appeared BOTH 2025 & 2026 — Thiem steady-state well + rating curve. Extend to aquifer properties, Darcy, specific yield (ES S4.1 official lines) with the plan's HYDRO-B block.",
    solveMinutes: 75,
    gaDrill: "verbal",
  },
  {
    day: 12,
    phase: "hydrology",
    title: "HYDROLOGY WEEKLY TEST",
    banks: ["hyd-precipitation", "hyd-evaporation", "hyd-infiltration", "hyd-hydrograph", "hyd-floods", "hyd-wells"],
    focus:
      "Timed 18-Q mixed test from the 34-Q hydrology bank. 60 min. Focus on template speed: Gumbel, Φ-index, Muskingum, Thiem. Errors → Error Lock Book.",
    solveMinutes: 60,
    gaDrill: "verbal",
  },
  {
    day: 13,
    phase: "water",
    title: "Sources & Conveyances + Quality Control of Water I",
    banks: ["ws-sources", "ws-qcw", "ws-demand"],
    focus:
      "The 2024 wake-up (6 Qs: demand, forecasting, intake) + QCW year-by-year part 1: 2000–2016 classics (25 Qs). Hardness/alkalinity chemistry chains get the 3-filter treatment.",
    solveMinutes: 100,
    gaDrill: "numerical",
  },
  {
    day: 14,
    phase: "water",
    title: "Quality Control of Water II — modern era",
    banks: ["ws-qcw"],
    focus:
      "QCW part 2: 2022–2025 (8 Qs) + revisit Day-1 errors. Water-quality indices, chlorination chemistry, CPCB/BIS standards. Finish the biggest bank in the library (33 Qs).",
    solveMinutes: 100,
    gaDrill: "numerical",
  },
  {
    day: 15,
    phase: "water",
    title: "Treatment of Water I — solids & coagulation",
    banks: ["ws-treatment"],
    focus:
      "RISING bank (3→4 Qs). Sedimentation theory + overflow rates, coagulant dose & jar-test logic. 2022–2024 Qs first, keeping 2025–26 for tomorrow.",
    solveMinutes: 90,
    gaDrill: "logical",
  },
  {
    day: 16,
    phase: "water",
    title: "Treatment of Water II — filtration & disinfection",
    banks: ["ws-treatment"],
    focus:
      "Filter run & backwash, breakpoint chlorination, membrane/RO (the RISING family). Close the water-treatment train; link back to Sec-2 chemistry where needed.",
    solveMinutes: 90,
    gaDrill: "logical",
  },
  {
    day: 17,
    phase: "ww",
    title: "Wastewater Characteristics + Treatment of Sewage I",
    banks: ["ww-characteristics", "ww-sewage-treatment"],
    focus:
      "BOD kinetics + relative stability (7-Q bank) then ASP/kinetics fundamentals from the 12-Q sewage bank (2022–2023 first). Reactor design patch (batch/CMFR/PFR) runs here.",
    solveMinutes: 100,
    gaDrill: "verbal",
  },
  {
    day: 18,
    phase: "ww",
    title: "Treatment of Sewage II + Effluent Disposal + Sewers",
    banks: ["ww-sewage-treatment", "ww-disposal", "ww-sewers"],
    focus:
      "Trickling filters, ponds + the 2023 disposal burst (dilution, DO-sag/Streeter–Phelps, stream standards) + the 2025 sewer self-cleansing Q. Full wastewater sweep.",
    solveMinutes: 100,
    gaDrill: "verbal",
  },
  {
    day: 19,
    phase: "ww",
    title: "WATER + WW WEEKLY TEST + GA sprint",
    banks: ["ws-qcw", "ws-treatment", "ww-characteristics", "ww-sewage-treatment", "ww-disposal"],
    focus:
      "Timed 22-Q mixed test across all water/WW banks (65 min). Then first 20 Qs of the GA Numerical bank under exam timing. The two banks of cheap marks meet.",
    solveMinutes: 80,
    gaDrill: "test",
  },
  {
    day: 20,
    phase: "ww",
    title: "FULL WATER-ENGINEERING MOCK + Error-Lock consolidation",
    banks: ["fm-ocf", "fm-properties", "fm-statics", "ws-qcw", "ws-treatment", "ww-sewage-treatment", "hyd-precipitation", "hyd-floods"],
    focus:
      "The capstone: 30 Qs sampled across the whole 160-Q water cluster, 90 min, exam conditions. Every Error-Lock entry re-solved (48-h rule). Phase-2 (Days 21–40: Air→Solid→Noise→ES papers) unlocks after this.",
    solveMinutes: 90,
    gaDrill: "test",
  },
];

// ================= derived helpers =================

export function banksByCluster(cluster: ClusterId): PyqBank[] {
  return pyqBanks.filter((b) => b.cluster === cluster);
}

export function clusterTotals(): {
  cluster: ClusterId;
  questions: number;
  banks: number;
  critical: number;
}[] {
  return (Object.keys(CLUSTER_META) as ClusterId[]).map((c) => {
    const banks = banksByCluster(c);
    return {
      cluster: c,
      questions: banks.reduce((s, b) => s + b.questions, 0),
      banks: banks.length,
      critical: banks.filter((b) => b.priority === "critical").length,
    };
  });
}

export const TOTAL_CE_QUESTIONS = pyqBanks.reduce((s, b) => s + b.questions, 0);

export function getBank(id: string): PyqBank | undefined {
  return pyqBanks.find((b) => b.id === id);
}

export function dayBanks(day: number): PyqBank[] {
  const d = arrangedDays.find((x) => x.day === day);
  if (!d) return [];
  return d.banks.map((id) => getBank(id)).filter((b): b is PyqBank => !!b);
}

export function dayQuestionCount(day: number): number {
  const d = arrangedDays.find((x) => x.day === day);
  if (!d) return 0;
  return d.banks.reduce((s, id) => s + (getBank(id)?.questions ?? 0), 0);
}
