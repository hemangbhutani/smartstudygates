// ============================================================
// GATE ES 2027 · RATTA STRATEGY — TOPIC-LEVEL BLOCK MATRIX
// ------------------------------------------------------------
// The 45-item D×I matrix was CLUSTER-level ("Fluid mechanics").
// This file breaks every cluster down to the QUESTION-LEVEL topics
// the papers actually ask: laminar flow, turbulent flow, OCF,
// buoyancy, Bernoulli, BOD dilution, ASP, NAAQS, dB math …
//
// EVIDENCE BASE (locked by user): the 6 shared GATE ES papers
// (2021–2026) ONLY — no CE papers, no other branches. Difficulty
// = rote/skill cost on the ratta route; importance = frequency +
// marks the 6 papers pay each topic. No imports from the main app.
// ============================================================

import type { RattaVerdict } from "@/lib/data/ratta-strategy";

export interface RattaBlockItem {
  id: string;
  topic: string;
  d: number; // difficulty 1–5 (rote memory / skill-rep cost)
  i: number; // importance 1–5 (marks weight in the 6 ES papers)
  verdict: RattaVerdict;
  marks: string; // expected marks per paper appearance
  hours: string; // ratta-route time cost
}

export interface RattaBlock {
  id: string;
  code: string; // "GA", "S1" …
  name: string;
  section: string; // official ES 2027 syllabus section
  marksBand: string; // typical paper weightage (6-paper average)
  note: string;
  items: RattaBlockItem[];
}

export const BLOCK_MATRIX: RattaBlock[] = [
  // ---------------- GA · 15 fixed marks ----------------
  {
    id: "ga",
    code: "GA",
    name: "General Aptitude",
    section: "Common section — 15 marks, every paper",
    marksBand: "15 (fixed)",
    note: "The most rote-friendly part of the paper — patterns repeat year-on-year. Practice reps, not memory.",
    items: [
      { id: "ga01", topic: "Numerical: ratio / percentage / ages", d: 2, i: 5, verdict: "practice", marks: "2–3", hours: "6h" },
      { id: "ga02", topic: "Numerical: speed–distance–time · work", d: 2, i: 4, verdict: "practice", marks: "2", hours: "5h" },
      { id: "ga03", topic: "Series & pattern spotting", d: 2, i: 4, verdict: "practice", marks: "1–2", hours: "4h" },
      { id: "ga04", topic: "Verbal: grammar · vocab · fill-in", d: 1, i: 3, verdict: "practice", marks: "3–4", hours: "3h" },
      { id: "ga05", topic: "Spatial: figure counting · mirror", d: 1, i: 3, verdict: "practice", marks: "2–3", hours: "2h" },
      { id: "ga06", topic: "Data interpretation mini-sets", d: 2, i: 3, verdict: "practice", marks: "1–2", hours: "2h" },
    ],
  },

  // ---------------- S1 · Mathematics Foundation (~12) ----------------
  {
    id: "s1",
    code: "S1",
    name: "Mathematics Foundation",
    section: "Sec 1 — Linear Algebra · Calculus · Numerical · Probability",
    marksBand: "10–14",
    note: "NOT rote — the 10 standard families need practice reps. Biggest leak if skipped on the ratta route.",
    items: [
      { id: "s1a01", topic: "Matrices: rank · systems", d: 3, i: 3, verdict: "practice", marks: "1–2", hours: "4h" },
      { id: "s1a02", topic: "Eigenvalues & eigenvectors", d: 3, i: 2, verdict: "practice", marks: "1", hours: "3h" },
      { id: "s1a03", topic: "Determinant & trace properties", d: 2, i: 2, verdict: "practice", marks: "0.5–1", hours: "2h" },
      { id: "s1a04", topic: "Limits · continuity · L'Hôpital", d: 3, i: 3, verdict: "practice", marks: "1", hours: "3h" },
      { id: "s1a05", topic: "Maxima / minima", d: 3, i: 3, verdict: "practice", marks: "1", hours: "3h" },
      { id: "s1a06", topic: "Integration (definite)", d: 3, i: 2, verdict: "practice", marks: "1", hours: "3h" },
      { id: "s1a07", topic: "First-order ODEs", d: 3, i: 3, verdict: "practice", marks: "1", hours: "3h" },
      { id: "s1a08", topic: "Second-order ODEs", d: 4, i: 2, verdict: "practice", marks: "1", hours: "3h" },
      { id: "s1a09", topic: "Newton–Raphson", d: 2, i: 2, verdict: "practice", marks: "0.5", hours: "1.5h" },
      { id: "s1a10", topic: "Trapezoidal / Simpson", d: 2, i: 2, verdict: "practice", marks: "0.5–1", hours: "1.5h" },
      { id: "s1a11", topic: "Mean / median / mode / std", d: 1, i: 3, verdict: "practice", marks: "1", hours: "2h" },
      { id: "s1a12", topic: "Bayes / conditional probability", d: 3, i: 3, verdict: "practice", marks: "1", hours: "3h" },
      { id: "s1a13", topic: "Poisson / binomial", d: 3, i: 2, verdict: "practice", marks: "0.5–1", hours: "2h" },
    ],
  },

  // ---------------- S2 · Environmental Chemistry (~9) ----------------
  {
    id: "s2",
    code: "S2",
    name: "Environmental Chemistry",
    section: "Sec 2",
    marksBand: "7–11",
    note: "Rote-heavy + a few plug formulas. Your strongest non-water section after the done notes.",
    items: [
      { id: "s2a01", topic: "Hardness as CaCO₃ (all forms)", d: 3, i: 4, verdict: "formula", marks: "1–2", hours: "1h" },
      { id: "s2a02", topic: "Alkalinity / pH zones · carbonate system", d: 3, i: 4, verdict: "formula", marks: "1–2", hours: "1.5h" },
      { id: "s2a03", topic: "pKa pack · speciation fractions", d: 3, i: 3, verdict: "formula", marks: "0.5–1", hours: "30m" },
      { id: "s2a04", topic: "Stoichiometry / ppm conversions", d: 2, i: 4, verdict: "formula", marks: "1–2", hours: "1h" },
      { id: "s2a05", topic: "Henry's law / gas solubility", d: 2, i: 2, verdict: "formula", marks: "0.5–1", hours: "30m" },
      { id: "s2a06", topic: "Colligative properties", d: 2, i: 2, verdict: "formula", marks: "0.5", hours: "30m" },
      { id: "s2a07", topic: "Redox / electron balance", d: 3, i: 2, verdict: "formula", marks: "0.5", hours: "45m" },
      { id: "s2a08", topic: "Complexation / EDTA", d: 3, i: 2, verdict: "formula", marks: "0.5", hours: "30m" },
      { id: "s2a09", topic: "GWP pack of gases", d: 1, i: 3, verdict: "cold", marks: "1", hours: "30m" },
      { id: "s2a10", topic: "Ozone-depletion chemistry (CFCs)", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "30m" },
    ],
  },

  // ---------------- S3 · Environmental Microbiology (~9) ----------------
  {
    id: "s3",
    code: "S3",
    name: "Environmental Microbiology",
    section: "Sec 3",
    marksBand: "7–11",
    note: "Pure-table goldmine — the disease table and shape/gram matrix are the cheapest marks in the paper.",
    items: [
      { id: "s3a01", topic: "Bacterial shape / gram matrix", d: 1, i: 4, verdict: "cold", marks: "1–2", hours: "45m" },
      { id: "s3a02", topic: "Disease–organism table", d: 1, i: 4, verdict: "cold", marks: "1–2", hours: "1h" },
      { id: "s3a03", topic: "Bacterial growth curve phases", d: 2, i: 4, verdict: "cold", marks: "1", hours: "30m" },
      { id: "s3a04", topic: "Monod kinetics chain", d: 3, i: 4, verdict: "formula", marks: "1–2", hours: "1h" },
      { id: "s3a05", topic: "Metabolism matrix (photo/chemo × auto/hetero)", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "30m" },
      { id: "s3a06", topic: "Indicator organisms (E. coli / fecal coliform)", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "30m" },
      { id: "s3a07", topic: "MPN table / dilution series", d: 2, i: 3, verdict: "formula", marks: "0.5–1", hours: "30m" },
      { id: "s3a08", topic: "Virus / protozoa / helminth list", d: 2, i: 3, verdict: "cold", marks: "1", hours: "45m" },
      { id: "s3a09", topic: "Fungi / algae roles", d: 1, i: 2, verdict: "cold", marks: "0.5", hours: "20m" },
      { id: "s3a10", topic: "Disinfection: Chick's law · CT · breakpoint", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "20m" },
    ],
  },

  // ---------------- S4 · Water Resources & Hydraulics (~12) ----------------
  {
    id: "s4",
    code: "S4",
    name: "Water Resources & Env. Hydraulics",
    section: "Sec 4 — FM + Hydrology + Open Channel",
    marksBand: "10–14",
    note: "The topic-level split of 'Fluid Mechanics' the papers actually ask: laminar, turbulent, OCF, buoyancy, Bernoulli …",
    items: [
      // FM core — question-level
      { id: "s4a01", topic: "Fluid properties (ρ, μ, ν, σ, γ)", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "45m" },
      { id: "s4a02", topic: "Newtonian / non-Newtonian rheograms", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s4a03", topic: "Manometry (single + differential)", d: 3, i: 3, verdict: "formula", marks: "1", hours: "1h" },
      { id: "s4a04", topic: "Hydrostatic forces on plates", d: 3, i: 3, verdict: "formula", marks: "1", hours: "1.5h" },
      { id: "s4a05", topic: "Buoyancy & flotation (stability, metacentre)", d: 2, i: 4, verdict: "formula", marks: "1", hours: "1.5h" },
      { id: "s4a06", topic: "Continuity · types of flow", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s4a07", topic: "Bernoulli applications · HGL/TEL", d: 3, i: 4, verdict: "formula", marks: "1–2", hours: "1.5h" },
      { id: "s4a08", topic: "Venturi / orifice / Pitot", d: 2, i: 4, verdict: "formula", marks: "1", hours: "1h" },
      { id: "s4a09", topic: "Momentum: jets · bends", d: 4, i: 2, verdict: "formula", marks: "0.5–1", hours: "1.5h" },
      { id: "s4a10", topic: "Dimensional analysis · similitude", d: 3, i: 2, verdict: "formula", marks: "0.5–1", hours: "1h" },
      { id: "s4a11", topic: "Laminar flow: Hagen–Poiseuille", d: 2, i: 4, verdict: "formula", marks: "1–2", hours: "1.5h" },
      { id: "s4a12", topic: "Turbulent flow: Moody / Reynolds stress", d: 4, i: 3, verdict: "practice", marks: "1", hours: "3h" },
      { id: "s4a13", topic: "Darcy / minor losses (pipes)", d: 3, i: 3, verdict: "formula", marks: "1", hours: "1.5h" },
      { id: "s4a14", topic: "Pipe networks (Hardy–Cross)", d: 4, i: 2, verdict: "practice", marks: "0.5", hours: "2h" },
      { id: "s4a15", topic: "Pumps / turbines NPSH", d: 4, i: 2, verdict: "skip", marks: "0–0.5", hours: "1h" },
      { id: "s4a16", topic: "Boundary layer (δ, δ*, τw)", d: 5, i: 2, verdict: "skip", marks: "0", hours: "0h" },
      // Open channel — question-level (the OCF pair maps)
      { id: "s4a17", topic: "OCF uniform flow: Chezy / Manning", d: 3, i: 4, verdict: "formula", marks: "1", hours: "1h" },
      { id: "s4a18", topic: "OCF best hydraulic sections", d: 2, i: 3, verdict: "formula", marks: "0.5–1", hours: "45m" },
      { id: "s4a19", topic: "OCF specific energy & critical depth", d: 3, i: 3, verdict: "formula", marks: "1", hours: "1h" },
      { id: "s4a20", topic: "Froude number & flow regimes", d: 2, i: 4, verdict: "formula", marks: "1", hours: "45m" },
      { id: "s4a21", topic: "OCF transitions: hump / width", d: 4, i: 2, verdict: "formula", marks: "0.5–1", hours: "1.5h" },
      { id: "s4a22", topic: "GVF / backwater profiles", d: 4, i: 2, verdict: "formula", marks: "0.5", hours: "1h" },
      { id: "s4a23", topic: "Hydraulic jump (power loss, types)", d: 3, i: 3, verdict: "formula", marks: "1", hours: "1h" },
      // Hydrology — question-level
      { id: "s4a24", topic: "Precipitation: DU / IDF / hyetograph", d: 2, i: 3, verdict: "formula", marks: "1", hours: "1h" },
      { id: "s4a25", topic: "Evaporation / ET (Penman, Meyer)", d: 2, i: 2, verdict: "formula", marks: "0.5–1", hours: "45m" },
      { id: "s4a26", topic: "Infiltration: Φ / W-index", d: 2, i: 3, verdict: "formula", marks: "1", hours: "45m" },
      { id: "s4a27", topic: "Unit hydrograph / hydrograph route", d: 3, i: 4, verdict: "formula", marks: "1–2", hours: "1.5h" },
      { id: "s4a28", topic: "Flood frequency / return period", d: 2, i: 4, verdict: "formula", marks: "1", hours: "30m" },
      { id: "s4a29", topic: "Wells: Thiem / Theis plugs", d: 3, i: 3, verdict: "formula", marks: "0.5–1", hours: "45m" },
      { id: "s4a30", topic: "Reservoir / routing basics", d: 3, i: 2, verdict: "formula", marks: "0.5", hours: "45m" },
      { id: "s4a31", topic: "RS & GIS / remote-sensing detail", d: 4, i: 1, verdict: "skip", marks: "0–0.5", hours: "1h" },
    ],
  },

  // ---------------- S5 · Water & Wastewater Treatment (~14) ----------------
  {
    id: "s5",
    code: "S5",
    name: "Water & Wastewater Treatment",
    section: "Sec 5 — the biggest single block",
    marksBand: "12–15",
    note: "The plan's strongest half — fixed tables + a dense formula pack. BOD dilution alone is worth 2–3 marks.",
    items: [
      { id: "s5a01", topic: "IS 10500: acceptable vs permissible", d: 1, i: 5, verdict: "cold", marks: "1–2", hours: "1.5h" },
      { id: "s5a02", topic: "DO ladder / saturation table", d: 1, i: 3, verdict: "cold", marks: "0.5", hours: "15m" },
      { id: "s5a03", topic: "Water demand numbers", d: 1, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s5a04", topic: "Intake structures (types)", d: 1, i: 2, verdict: "cold", marks: "0.5", hours: "20m" },
      { id: "s5a05", topic: "Sedimentation: overflow rate / SOR", d: 2, i: 4, verdict: "formula", marks: "1–2", hours: "1h" },
      { id: "s5a06", topic: "Coagulation–flocculation (G, GT)", d: 2, i: 3, verdict: "formula", marks: "1", hours: "45m" },
      { id: "s5a07", topic: "Filtration: head loss / rate", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "30m" },
      { id: "s5a08", topic: "Disinfection: chlorine demand · residual", d: 2, i: 4, verdict: "formula", marks: "1", hours: "45m" },
      { id: "s5a09", topic: "Softening: lime-soda / zeolite", d: 3, i: 3, verdict: "formula", marks: "1", hours: "1h" },
      { id: "s5a10", topic: "Fluoridation / defluoridation", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "20m" },
      { id: "s5a11", topic: "Distribution networks / pumping", d: 3, i: 2, verdict: "practice", marks: "0.5", hours: "1h" },
      { id: "s5a12", topic: "BOD dilution family", d: 3, i: 5, verdict: "formula", marks: "2–3", hours: "1.5h" },
      { id: "s5a13", topic: "COD / BOD–COD relations", d: 2, i: 4, verdict: "formula", marks: "1", hours: "45m" },
      { id: "s5a14", topic: "Reactor kinetics: CMFR/PFR", d: 3, i: 4, verdict: "formula", marks: "1–2", hours: "1h" },
      { id: "s5a15", topic: "Activated sludge: F/M · SVI · MLSS", d: 4, i: 4, verdict: "formula", marks: "1–2", hours: "2h" },
      { id: "s5a16", topic: "Trickling filter / loading rates", d: 2, i: 3, verdict: "formula", marks: "0.5–1", hours: "45m" },
      { id: "s5a17", topic: "Sludge: digestion / volume", d: 2, i: 3, verdict: "formula", marks: "0.5–1", hours: "45m" },
      { id: "s5a18", topic: "Self-purification / Streeter–Phelps", d: 4, i: 4, verdict: "formula", marks: "1–2", hours: "2h" },
      { id: "s5a19", topic: "Sewer design / self-cleansing", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s5a20", topic: "Nitrogen / phosphorus removal", d: 3, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s5a21", topic: "Advanced: membranes / ZLD", d: 4, i: 2, verdict: "skip", marks: "0–0.5", hours: "1h" },
    ],
  },

  // ---------------- S6 · Air & Noise (~9) ----------------
  {
    id: "s6",
    code: "S6",
    name: "Air & Noise Pollution",
    section: "Sec 6",
    marksBand: "7–10",
    note: "NAAQS + zone limits are free marks; dB arithmetic is the +8–10 fix's noise share. Plume behaviour repeats.",
    items: [
      { id: "s6a01", topic: "NAAQS table (12 pollutants)", d: 1, i: 5, verdict: "cold", marks: "2–3", hours: "2h" },
      { id: "s6a02", topic: "Noise zone limits", d: 1, i: 4, verdict: "cold", marks: "1", hours: "45m" },
      { id: "s6a03", topic: "dB arithmetic: addition · Leq", d: 3, i: 4, verdict: "formula", marks: "1", hours: "45m" },
      { id: "s6a04", topic: "6 dB per distance doubling", d: 2, i: 3, verdict: "formula", marks: "0.5", hours: "20m" },
      { id: "s6a05", topic: "Lapse rate / atmospheric stability", d: 2, i: 3, verdict: "cold", marks: "1", hours: "45m" },
      { id: "s6a06", topic: "Inversion types", d: 1, i: 3, verdict: "cold", marks: "0.5–1", hours: "20m" },
      { id: "s6a07", topic: "Plume behaviour (7 shapes)", d: 1, i: 3, verdict: "cold", marks: "0.5–1", hours: "30m" },
      { id: "s6a08", topic: "Cyclones: efficiency / d50", d: 3, i: 3, verdict: "formula", marks: "0.5–1", hours: "1h" },
      { id: "s6a09", topic: "ESP: drift velocity / efficiency", d: 3, i: 3, verdict: "formula", marks: "0.5–1", hours: "45m" },
      { id: "s6a10", topic: "Bag filters / scrubbers / absorbers", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "45m" },
      { id: "s6a11", topic: "Vehicular emission norms (BS)", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s6a12", topic: "Photochemical smog chain detail", d: 4, i: 2, verdict: "skip", marks: "0–0.5", hours: "1h" },
    ],
  },

  // ---------------- S7 · Solid & Hazardous Waste (~6) ----------------
  {
    id: "s7",
    code: "S7",
    name: "Solid & Hazardous Waste",
    section: "Sec 7",
    marksBand: "5–7",
    note: "Recognition-level marks. Generation rates, compost parameters, MSW Rules 2016 — cheap tables.",
    items: [
      { id: "s7a01", topic: "Generation rates / density ladder", d: 1, i: 3, verdict: "cold", marks: "0.5–1", hours: "30m" },
      { id: "s7a02", topic: "Composition / characteristics", d: 1, i: 3, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s7a03", topic: "MSW Rules 2016 duties", d: 2, i: 4, verdict: "cold", marks: "1", hours: "30m" },
      { id: "s7a04", topic: "Composting: C/N · quality params", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "30m" },
      { id: "s7a05", topic: "Landfill: LFG / leachate / design", d: 2, i: 3, verdict: "cold", marks: "1", hours: "45m" },
      { id: "s7a06", topic: "Incineration: DRE", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s7a07", topic: "Hazardous waste: TCLP / categories", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
    ],
  },

  // ---------------- S8 · Global & Regional Issues (~4) ----------------
  {
    id: "s8",
    code: "S8",
    name: "Global & Regional Env. Issues",
    section: "Sec 8",
    marksBand: "3–5",
    note: "Small but pure-table: conventions timeline, hotspots, IUCN — the classic rote cluster.",
    items: [
      { id: "s8a01", topic: "Conventions timeline (UNCED → Paris)", d: 1, i: 3, verdict: "cold", marks: "1", hours: "45m" },
      { id: "s8a02", topic: "IUCN ladder + biodiversity hotspots", d: 1, i: 3, verdict: "cold", marks: "1", hours: "45m" },
      { id: "s8a03", topic: "Acid rain / SOx–NOx chemistry", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "30m" },
      { id: "s8a04", topic: "Eutrophication / dead zones", d: 1, i: 3, verdict: "cold", marks: "0.5", hours: "20m" },
      { id: "s8a05", topic: "El Niño / La Niña · ocean cycles", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s8a06", topic: "Carbon / nitrogen / phosphorus cycles", d: 2, i: 2, verdict: "cold", marks: "0.5–1", hours: "45m" },
    ],
  },

  // ---------------- S9 · Management & SD (~5) ----------------
  {
    id: "s9",
    code: "S9",
    name: "Environmental Mgmt · SD",
    section: "Sec 9",
    marksBand: "4–6",
    note: "Law-pack territory: EPA/Water/Air Acts, NGT, EIA stages, ISO — all one-pass table memorization.",
    items: [
      { id: "s9a01", topic: "EPA / Water Act / Air Act framework", d: 2, i: 4, verdict: "cold", marks: "1–2", hours: "2h" },
      { id: "s9a02", topic: "EIA process / stages / CRZ", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "1h" },
      { id: "s9a03", topic: "NGT / CPCB / SPCB structure", d: 2, i: 3, verdict: "cold", marks: "0.5–1", hours: "45m" },
      { id: "s9a04", topic: "ISO 14001 / audit cycle", d: 1, i: 2, verdict: "cold", marks: "0.5", hours: "20m" },
      { id: "s9a05", topic: "LCA / carbon footprint", d: 2, i: 2, verdict: "cold", marks: "0.5", hours: "30m" },
      { id: "s9a06", topic: "SD / renewable pack", d: 1, i: 2, verdict: "cold", marks: "0.5", hours: "20m" },
    ],
  },
];

// ---------------- totals / helpers ----------------

export const BLOCK_MATRIX_TOTALS = {
  topics: BLOCK_MATRIX.reduce((n, b) => n + b.items.length, 0),
  blocks: BLOCK_MATRIX.length,
  cold: BLOCK_MATRIX.flatMap((b) => b.items).filter((i) => i.verdict === "cold").length,
  formula: BLOCK_MATRIX.flatMap((b) => b.items).filter((i) => i.verdict === "formula").length,
  practice: BLOCK_MATRIX.flatMap((b) => b.items).filter((i) => i.verdict === "practice").length,
  skip: BLOCK_MATRIX.flatMap((b) => b.items).filter((i) => i.verdict === "skip").length,
};

export function blockOfItem(item: RattaBlockItem): RattaBlock | undefined {
  return BLOCK_MATRIX.find((b) => b.items.some((i) => i.id === item.id));
}