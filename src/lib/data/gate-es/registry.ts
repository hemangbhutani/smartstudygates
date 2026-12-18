// ============================================================
// GATE ES 2027 · WHOLE-SYLLABUS REGISTRY
// ------------------------------------------------------------
// Every cluster → block → topic of the ENTIRE GATE ES syllabus.
// This drives the sidebar syllabus tree, the block topic boards,
// the topic dashboard navigation and "next topic" chaining across
// the whole syllabus (not just the water cluster).
//
//   depth "full"    → deep content bundle exists in ./content/*
//   depth "outline" → registered (nav + counts); content later
// ============================================================

import type { GCluster, GBlockMeta, GTopicMeta } from "./types";

export const CLUSTERS: GCluster[] = [
  {
    id: "water",
    label: "Water Engineering",
    short: "Water",
    role: "Primary scoring cluster — FM/Hydrology + Water/Wastewater (Sections 4-5).",
    track: "T2 · Water cluster",
  },
  {
    id: "maths",
    label: "Mathematics + General Aptitude",
    short: "Maths+GA",
    role: "Daily guaranteed marks — Section 1 + GA (15 marks maths + 15 marks GA).",
    track: "T1 · Maths+GA daily",
  },
  {
    id: "addon",
    label: "Add-on · Water Support",
    short: "Add-on",
    role: "Only the maths/chemistry bits the water cluster needs, timed to your water days.",
    track: "Side-by-side with T2",
  },
  {
    id: "foundation",
    label: "Foundation (Chem + Micro + Global)",
    short: "Foundation",
    role: "Sections 2, 3, 8 — notes-only maintenance cluster.",
    track: "T3 · Notes-only",
  },
  {
    id: "pollution_swm",
    label: "Pollution + Solid Waste + Management",
    short: "Pollution+SW",
    role: "Sections 6, 7, 9 — D21-40 secondary cluster.",
    track: "T2 · After D20",
  },
];

export const BLOCKS: GBlockMeta[] = [
  // ---------- WATER (Sections 4-5) ----------
  {
    id: "s4-hyd", cluster: "water", section: 4,
    sectionLabel: "Section 4 · Water Resources & Environmental Hydraulics",
    label: "Fluid Mechanics & Hydraulics", unit: "Environmental Hydraulics",
    pyqCount: 64, marksBand: "10-14", frequency: "high", difficulty: "moderate",
    dayRange: "D1-D7",
    strategy: "The single biggest subject bank. FM one-shot + OCF lectures → topic-by-topic one-go flow. Pipe flow + OCF carry the 2-markers.",
  },
  {
    id: "s4-surface", cluster: "water", section: 4,
    sectionLabel: "Section 4 · Water Resources & Environmental Hydraulics",
    label: "Surface Water & Hydrology", unit: "Surface Water Resources",
    pyqCount: 38, marksBand: "6-9", frequency: "high", difficulty: "moderate",
    dayRange: "D8-D12",
    strategy: "Rainfall→runoff→flood chain. Unit hydrograph + return period are the fixed 2-mark slots.",
  },
  {
    id: "s4-ground", cluster: "water", section: 4,
    sectionLabel: "Section 4 · Water Resources & Environmental Hydraulics",
    label: "Groundwater Resources", unit: "Groundwater Resources",
    pyqCount: 18, marksBand: "3-5", frequency: "mid", difficulty: "moderate",
    dayRange: "D12",
    strategy: "Aquifer properties + steady drawdown (Thiem) dominate. Well hydraulics formulas = free marks.",
  },
  {
    id: "s4-global", cluster: "water", section: 4,
    sectionLabel: "Section 4 · Water Resources & Environmental Hydraulics",
    label: "Global Water Resources", unit: "Global Water Resources",
    pyqCount: 4, marksBand: "1-2", frequency: "low", difficulty: "easy",
    dayRange: "D8",
    strategy: "Read-once block: distribution percentages + water stress indices. Half-day only.",
  },
  {
    id: "s5-wq", cluster: "water", section: 5,
    sectionLabel: "Section 5 · Water & Wastewater Treatment and Management",
    label: "Water & Wastewater Quality Parameters", unit: "Quality Parameters",
    pyqCount: 33, marksBand: "5-8", frequency: "high", difficulty: "easy",
    dayRange: "D13-D14",
    strategy: "Pure memory + BOD arithmetic. Highest marks-per-hour in the whole paper.",
  },
  {
    id: "s5-wt", cluster: "water", section: 5,
    sectionLabel: "Section 5 · Water & Wastewater Treatment and Management",
    label: "Water Treatment Methods", unit: "Water Treatment",
    pyqCount: 24, marksBand: "4-6", frequency: "high", difficulty: "easy",
    dayRange: "D15",
    strategy: "Flow-sheet order + each unit's purpose/numbers. Sedimentation and disinfection calcs are the tested ones.",
  },
  {
    id: "s5-ww", cluster: "water", section: 5,
    sectionLabel: "Section 5 · Water & Wastewater Treatment and Management",
    label: "Wastewater Collection & Treatment", unit: "Wastewater Treatment",
    pyqCount: 30, marksBand: "5-8", frequency: "high", difficulty: "moderate",
    dayRange: "D16-D18",
    strategy: "ASP + trickling filter + sludge mass balance = the 2-mark trio. Self-cleansing velocity in the sewer part.",
  },
  {
    id: "s5-kin", cluster: "water", section: 5,
    sectionLabel: "Section 5 · Water & Wastewater Treatment and Management",
    label: "Kinetics & Reactor Design", unit: "Kinetics & Reactors",
    pyqCount: 10, marksBand: "2-3", frequency: "mid", difficulty: "moderate",
    dayRange: "D18",
    strategy: "CMFR vs PFR sizing with decay kinetics. One formula family, every question.",
  },

  // ---------- MATHS + GA (Section 1 + GA) ----------
  {
    id: "s1-cal", cluster: "maths", section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Calculus", unit: "Calculus",
    pyqCount: 14, marksBand: "3-5", frequency: "high", difficulty: "moderate",
    dayRange: "Daily lanes",
    strategy: "Differentiation + maxima-minima + definite integrals. Feeds FM (centroids, hydrostatic force) directly.",
  },
  {
    id: "s1-la", cluster: "maths", section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Linear Algebra", unit: "Linear Algebra",
    pyqCount: 12, marksBand: "2-4", frequency: "high", difficulty: "easy",
    dayRange: "Daily lanes",
    strategy: "Eigenvalues + rank + consistency. The most formula-mechanical maths block — lock it early.",
  },
  {
    id: "s1-de", cluster: "maths", section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Differential Equations", unit: "Calculus → ODEs",
    pyqCount: 8, marksBand: "2-3", frequency: "mid", difficulty: "moderate",
    dayRange: "Daily lanes",
    strategy: "First-order separable/linear + second-order constant-coefficient. Needed for GVF + BOD + reactor ODEs.",
  },
  {
    id: "s1-ps", cluster: "maths", section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Probability & Statistics", unit: "Probability and Statistics",
    pyqCount: 10, marksBand: "2-4", frequency: "high", difficulty: "moderate",
    dayRange: "Daily lanes",
    strategy: "Bayes + binomial/Poisson + return-period link to hydrology. Regression fits for water quality.",
  },
  {
    id: "s1-nm", cluster: "maths", section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Numerical Methods", unit: "Numerical Methods",
    pyqCount: 6, marksBand: "1-2", frequency: "mid", difficulty: "moderate",
    dayRange: "Daily lanes",
    strategy: "Newton-Raphson + trapezoidal/simpson + one ODE scheme. 1-2 guaranteed easy marks.",
  },
  {
    id: "ga-apt", cluster: "maths", section: 0,
    sectionLabel: "General Aptitude (all GATE papers)",
    label: "General Aptitude", unit: "GA",
    pyqCount: 15, marksBand: "15", frequency: "high", difficulty: "easy",
    dayRange: "Daily dose",
    strategy: "15 fixed marks: numerical ability is the fastest to secure. Verbal last (elastic).",
  },

  // ---------- ADDON (water-support side track) ----------
  {
    id: "ax-water", cluster: "addon", section: 0,
    sectionLabel: "Add-on · Water Support",
    label: "Water-Cluster Support Bites", unit: "Add-on",
    pyqCount: 0, marksBand: "enabler", frequency: "mid", difficulty: "easy",
    dayRange: "Side-by-side D2-D16",
    strategy: "Only the maths/chem bits the water cluster will demand within the next 1-2 days. 20-40 min bites, not full blocks.",
  },

  // ---------- FOUNDATION (Sections 2, 3, 8) ----------
  {
    id: "s2-fund", cluster: "foundation", section: 2,
    sectionLabel: "Section 2 · Environmental Chemistry",
    label: "Fundamentals of Env Chemistry", unit: "Fundamentals",
    pyqCount: 6, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "Maintenance",
    strategy: "Notes-only: concepts + a few definitions. Never a full deep-dive.",
  },
  {
    id: "s2-water", cluster: "foundation", section: 2,
    sectionLabel: "Section 2 · Environmental Chemistry",
    label: "Principles of Water Chemistry", unit: "Water Chemistry",
    pyqCount: 10, marksBand: "2-3", frequency: "high", difficulty: "easy",
    dayRange: "Maintenance (links to WQP)",
    strategy: "The one chemistry block that PAYS: pH/alkalinity/hardness overlap directly with Section 5.",
  },
  {
    id: "s2-soil", cluster: "foundation", section: 2,
    sectionLabel: "Section 2 · Environmental Chemistry",
    label: "Soil Chemistry", unit: "Soil Chemistry",
    pyqCount: 4, marksBand: "1", frequency: "low", difficulty: "easy",
    dayRange: "Maintenance",
    strategy: "CEC + ion exchange one-liners. Single read.",
  },
  {
    id: "s2-atm", cluster: "foundation", section: 2,
    sectionLabel: "Section 2 · Environmental Chemistry",
    label: "Atmospheric Chemistry", unit: "Atmospheric Chemistry",
    pyqCount: 5, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "Maintenance",
    strategy: "Ozone/smog reactions + greenhouse gases. Pairs with Section 6 + 8.",
  },
  {
    id: "s3-micro", cluster: "foundation", section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Prokaryotic & Eukaryotic Microorganisms", unit: "Microorganism Classification",
    pyqCount: 6, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "Maintenance",
    strategy: "Classification + cell-wall facts. Match-the-following style memory.",
  },
  {
    id: "s3-cell", cluster: "foundation", section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Cell Chemistry & Cell Biology", unit: "Cell Biology",
    pyqCount: 5, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "Maintenance",
    strategy: "Organelle functions + respiration chain. Notes-only.",
  },
  {
    id: "s3-metab", cluster: "foundation", section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Microbial Metabolism", unit: "Metabolism",
    pyqCount: 6, marksBand: "1-2", frequency: "mid", difficulty: "moderate",
    dayRange: "Maintenance (links to ASP)",
    strategy: "Aerobic/anaerobic pathways — feeds the wastewater biology 2-markers.",
  },
  {
    id: "s3-growth", cluster: "foundation", section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Growth & Control of Microorganisms", unit: "Growth Kinetics",
    pyqCount: 8, marksBand: "2", frequency: "high", difficulty: "moderate",
    dayRange: "Maintenance (links to kinetics)",
    strategy: "Growth-curve phases + disinfection kinetics (Chick-Watson) — actual tested material.",
  },
  {
    id: "s3-health", cluster: "foundation", section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Microbiology & Health", unit: "Microbiology & Health",
    pyqCount: 5, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "Maintenance",
    strategy: "Waterborne diseases + pathogens table. Memory-only.",
  },
  {
    id: "s8-global", cluster: "foundation", section: 8,
    sectionLabel: "Section 8 · Global and Regional Environmental Issues",
    label: "Global Environmental Issues", unit: "Global Issues",
    pyqCount: 7, marksBand: "1-2", frequency: "high", difficulty: "easy",
    dayRange: "Maintenance",
    strategy: "Climate/ozone conventions + GHG facts. Current-affairs-proof memory set.",
  },
  {
    id: "s8-eco", cluster: "foundation", section: 8,
    sectionLabel: "Section 8 · Global and Regional Environmental Issues",
    label: "Ecosystems & Biodiversity", unit: "Ecosystems",
    pyqCount: 5, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "Maintenance",
    strategy: "Hotspots + IUCN categories + energy-flow basics.",
  },

  // ---------- POLLUTION + SWM (Sections 6, 7, 9) ----------
  {
    id: "s6-air", cluster: "pollution_swm", section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Air Pollution Fundamentals", unit: "Air Pollution",
    pyqCount: 10, marksBand: "2-3", frequency: "high", difficulty: "easy",
    dayRange: "D21-D25",
    strategy: "Primary/secondary pollutants + health effects. NAAQS numbers = guaranteed 1-mark.",
  },
  {
    id: "s6-part", cluster: "pollution_swm", section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Particulate Pollutants & Control", unit: "Particulate Pollutants",
    pyqCount: 12, marksBand: "2-4", frequency: "high", difficulty: "moderate",
    dayRange: "D22-D23",
    strategy: "ESP + cyclone + fabric filter mechanics and efficiencies. The D21-40 scoring engine.",
  },
  {
    id: "s6-gas", cluster: "pollution_swm", section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Gaseous Pollutants & Control", unit: "Gaseous Pollutants",
    pyqCount: 9, marksBand: "2-3", frequency: "mid", difficulty: "moderate",
    dayRange: "D23-D24",
    strategy: "Absorption/adsorption calcs + auto-emission chemistry.",
  },
  {
    id: "s6-mgm", cluster: "pollution_swm", section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Air Quality Management & Meteorology", unit: "Air Quality Management",
    pyqCount: 7, marksBand: "1-2", frequency: "mid", difficulty: "moderate",
    dayRange: "D24",
    strategy: "Lapse rates + inversion + dispersion (PLUME). Conceptual 2-markers.",
  },
  {
    id: "s6-noise", cluster: "pollution_swm", section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Noise Pollution", unit: "Noise Pollution",
    pyqCount: 8, marksBand: "2", frequency: "high", difficulty: "easy",
    dayRange: "D25",
    strategy: "dB addition + day/night limits. Tiny formula set, near-certain marks.",
  },
  {
    id: "s7-swm", cluster: "pollution_swm", section: 7,
    sectionLabel: "Section 7 · Solid and Hazardous Waste Management",
    label: "Solid Waste Management", unit: "Solid Waste Management",
    pyqCount: 14, marksBand: "3-4", frequency: "high", difficulty: "easy",
    dayRange: "D26-D28",
    strategy: "Generation→collection→processing chain + landfill design + Rules 2016 numbers.",
  },
  {
    id: "s7-haz", cluster: "pollution_swm", section: 7,
    sectionLabel: "Section 7 · Solid and Hazardous Waste Management",
    label: "Hazardous Waste Management", unit: "Hazardous Waste Management",
    pyqCount: 6, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "D28",
    strategy: "Categories + BMW color coding + handling rules. Memory-only.",
  },
  {
    id: "s9-ems", cluster: "pollution_swm", section: 9,
    sectionLabel: "Section 9 · Environmental Management and Sustainable Development",
    label: "Environmental Management Systems", unit: "EMS / ISO",
    pyqCount: 5, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "D29-D30",
    strategy: "ISO 14001 PDCA + audit types + ecolabels.",
  },
  {
    id: "s9-law", cluster: "pollution_swm", section: 9,
    sectionLabel: "Section 9 · Environmental Management and Sustainable Development",
    label: "Environmental Laws & Regulations", unit: "Laws",
    pyqCount: 7, marksBand: "1-2", frequency: "high", difficulty: "easy",
    dayRange: "D29-D30",
    strategy: "Acts + amendments + authority powers + notifications. Fixed memory slots.",
  },
  {
    id: "s9-energy", cluster: "pollution_swm", section: 9,
    sectionLabel: "Section 9 · Environmental Management and Sustainable Development",
    label: "Energy & Environment", unit: "Energy",
    pyqCount: 5, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "D30",
    strategy: "Renewables share + carbon/energy basics + CDM.",
  },
  {
    id: "s9-sus", cluster: "pollution_swm", section: 9,
    sectionLabel: "Section 9 · Environmental Management and Sustainable Development",
    label: "Sustainable Development", unit: "Sustainability",
    pyqCount: 5, marksBand: "1-2", frequency: "mid", difficulty: "easy",
    dayRange: "D30",
    strategy: "SDGs + triple-bottom-line + footprint concepts.",
  },
];

// ============================================================
// TOPICS — every block broken into study topics
// (order inside a block = the recommended study order)
// ============================================================

export const TOPICS: GTopicMeta[] = [
  // ===== s4-hyd · Fluid Mechanics & Hydraulics (FULL) =====
  { id: "fm-props", blockId: "s4-hyd", label: "Fluid Properties & Viscosity", depth: "full", hours: 2.5, pyqCount: 12 },
  { id: "fm-manometry", blockId: "s4-hyd", label: "Pressure Measurement & Manometers", depth: "full", hours: 3, pyqCount: 12 },
  { id: "fm-hydrostatic", blockId: "s4-hyd", label: "Hydrostatic Forces & Buoyancy", depth: "full", hours: 3.5, pyqCount: 14 },
  { id: "fm-kinematics", blockId: "s4-hyd", label: "Fluid Kinematics & Continuity", depth: "full", hours: 2.5, pyqCount: 8 },
  { id: "fm-bernoulli", blockId: "s4-hyd", label: "Bernoulli, Energy & Momentum", depth: "full", hours: 3, pyqCount: 10 },
  { id: "fm-pipes", blockId: "s4-hyd", label: "Pipe Flow & Losses (Darcy, Minor, HGL/TEL)", depth: "full", hours: 3.5, pyqCount: 12 },
  { id: "fm-laminar", blockId: "s4-hyd", label: "Laminar & Turbulent Flow, Boundary Layer", depth: "full", hours: 2.5, pyqCount: 8 },
  { id: "ocf-uniform", blockId: "s4-hyd", label: "OCF: Uniform Flow & Manning", depth: "full", hours: 2.5, pyqCount: 8 },
  { id: "ocf-energy", blockId: "s4-hyd", label: "OCF: Specific Energy & Critical Flow", depth: "full", hours: 3, pyqCount: 8 },
  { id: "ocf-jump", blockId: "s4-hyd", label: "OCF: Hydraulic Jump & GVF", depth: "full", hours: 2.5, pyqCount: 7 },

  // ===== s4-surface · Hydrology (outline) =====
  { id: "hyd-precip", blockId: "s4-surface", label: "Precipitation & Rainfall Analysis", depth: "full", hours: 2.5, pyqCount: 10 },
  { id: "hyd-abst", blockId: "s4-surface", label: "Abstractions & Runoff", depth: "full", hours: 2, pyqCount: 8 },
  { id: "hyd-unit", blockId: "s4-surface", label: "Hydrographs & Unit Hydrograph", depth: "full", hours: 3, pyqCount: 10 },
  { id: "hyd-flood", blockId: "s4-surface", label: "Flood Frequency & Return Period", depth: "full", hours: 2, pyqCount: 6 },
  { id: "hyd-wq-hydraulic-structures", blockId: "s4-surface", label: "Reservoirs & Hydraulic Structures", depth: "full", hours: 2, pyqCount: 4 },

  // ===== s4-ground (outline) =====
  { id: "gw-aquifers", blockId: "s4-ground", label: "Aquifer Properties & Wells", depth: "full", hours: 2, pyqCount: 8 },
  { id: "gw-drawdown", blockId: "s4-ground", label: "Steady Unsteady Flow & Well Hydraulics", depth: "full", hours: 2.5, pyqCount: 7 },
  { id: "gw-recharge", blockId: "s4-ground", label: "Groundwater Management & Recharge", depth: "full", hours: 1.5, pyqCount: 3 },

  // ===== s4-global (outline) =====
  { id: "wr-distribution", blockId: "s4-global", label: "Global Water Distribution & Stress", depth: "full", hours: 1, pyqCount: 4 },

  // ===== s5-wq (outline) =====
  { id: "wq-phys", blockId: "s5-wq", label: "Physical Parameters (TS, TSS, Turbidity)", depth: "full", hours: 1.5, pyqCount: 7 },
  { id: "wq-chem", blockId: "s5-wq", label: "Chemical Parameters (pH, Hardness, DO)", depth: "full", hours: 2, pyqCount: 9 },
  { id: "wq-bod", blockId: "s5-wq", label: "BOD, COD & Oxygen Demand", depth: "full", hours: 2.5, pyqCount: 10 },
  { id: "wq-bio", blockId: "s5-wq", label: "Biological & Microbial Parameters", depth: "full", hours: 1.5, pyqCount: 7 },
  { id: "wq-standards", blockId: "s5-wq", label: "Standards & Water Quality Indices", depth: "full", hours: 1, pyqCount: 5 },

  // ===== s5-wt (outline) =====
  { id: "wt-aeration", blockId: "s5-wt", label: "Aeration & Pre-treatment", depth: "full", hours: 1.5, pyqCount: 4 },
  { id: "wt-coag", blockId: "s5-wt", label: "Coagulation & Flocculation", depth: "full", hours: 2, pyqCount: 6 },
  { id: "wt-sed", blockId: "s5-wt", label: "Sedimentation & Filtration", depth: "full", hours: 2.5, pyqCount: 8 },
  { id: "wt-disin", blockId: "s5-wt", label: "Disinfection", depth: "full", hours: 2, pyqCount: 6 },

  // ===== s5-ww (outline) =====
  { id: "ww-sewer", blockId: "s5-ww", label: "Sewer Systems & Hydraulics", depth: "full", hours: 2, pyqCount: 6 },
  { id: "ww-primary", blockId: "s5-ww", label: "Primary Treatment & Ponds", depth: "full", hours: 2, pyqCount: 6 },
  { id: "ww-secondary", blockId: "s5-ww", label: "ASP & Trickling Filters", depth: "full", hours: 3, pyqCount: 10 },
  { id: "ww-sludge", blockId: "s5-ww", label: "Sludge & Anaerobic Digestion", depth: "full", hours: 2, pyqCount: 6 },
  { id: "ww-advanced", blockId: "s5-ww", label: "Tertiary & Natural Systems", depth: "full", hours: 1.5, pyqCount: 4 },

  // ===== s5-kin (outline) =====
  { id: "kin-order", blockId: "s5-kin", label: "Reaction Order & Rate Constants", depth: "full", hours: 1.5, pyqCount: 4 },
  { id: "kin-reactors", blockId: "s5-kin", label: "CMFR & PFR Design", depth: "full", hours: 2, pyqCount: 6 },

  // ===== s1-cal (FULL) =====
  { id: "cal-limits", blockId: "s1-cal", label: "Limits, Continuity & Differentiability", depth: "full", hours: 1.5, pyqCount: 3 },
  { id: "cal-maxima", blockId: "s1-cal", label: "Differentiation & Maxima-Minima", depth: "full", hours: 2, pyqCount: 5 },
  { id: "cal-int", blockId: "s1-cal", label: "Integration & Applications", depth: "full", hours: 2, pyqCount: 4 },
  { id: "cal-multi", blockId: "s1-cal", label: "Partial Derivatives & Area/Volume", depth: "full", hours: 2, pyqCount: 3 },

  // ===== s1-la (FULL) =====
  { id: "la-matrices", blockId: "s1-la", label: "Matrices & Determinants", depth: "full", hours: 1.5, pyqCount: 4 },
  { id: "la-rank", blockId: "s1-la", label: "Rank & Linear Systems", depth: "full", hours: 1.5, pyqCount: 4 },
  { id: "la-eigen", blockId: "s1-la", label: "Eigenvalues & Cayley-Hamilton", depth: "full", hours: 2, pyqCount: 4 },

  // ===== s1-de (outline) =====
  { id: "de-first", blockId: "s1-de", label: "First-Order ODEs", depth: "full", hours: 1.5, pyqCount: 4 },
  { id: "de-second", blockId: "s1-de", label: "Second & Higher-Order ODEs", depth: "full", hours: 1.5, pyqCount: 4 },

  // ===== s1-ps (outline) =====
  { id: "ps-basics", blockId: "s1-ps", label: "Probability Basics & Conditional/Bayes", depth: "full", hours: 1.5, pyqCount: 4 },
  { id: "ps-dist", blockId: "s1-ps", label: "Random Variables & Distributions", depth: "full", hours: 2, pyqCount: 4 },
  { id: "ps-stats", blockId: "s1-ps", label: "Statistics, Correlation & Regression", depth: "full", hours: 1.5, pyqCount: 3 },

  // ===== s1-nm (outline) =====
  { id: "nm-roots", blockId: "s1-nm", label: "Roots of Equations", depth: "full", hours: 1, pyqCount: 2 },
  { id: "nm-int", blockId: "s1-nm", label: "Interpolation & Numerical Integration", depth: "full", hours: 1.5, pyqCount: 3 },
  { id: "nm-ode", blockId: "s1-nm", label: "Numerical ODEs", depth: "full", hours: 1, pyqCount: 1 },

  // ===== ga-apt (FULL) =====
  { id: "ga-numerical", blockId: "ga-apt", label: "Numerical Ability", depth: "full", hours: 2.5, pyqCount: 7 },
  { id: "ga-logical", blockId: "ga-apt", label: "Logical Reasoning", depth: "full", hours: 2, pyqCount: 4 },
  { id: "ga-verbal", blockId: "ga-apt", label: "Verbal Ability", depth: "full", hours: 1.5, pyqCount: 4 },

  // ===== ax-water · ADDON (FULL) =====
  { id: "ax-units", blockId: "ax-water", label: "Units, Dimensions & Quick Estimation", depth: "full", hours: 0.5, pyqCount: 2, neededFor: "fm-props (fluid properties)", useByDay: 2 },
  { id: "ax-partial", blockId: "ax-water", label: "Partial Derivatives & Gradients", depth: "full", hours: 0.5, pyqCount: 2, neededFor: "fm-kinematics (acceleration field)", useByDay: 3 },
  { id: "ax-integration", blockId: "ax-water", label: "Definite Integrals & Centroids", depth: "full", hours: 0.75, pyqCount: 3, neededFor: "fm-hydrostatic (force on planes)", useByDay: 4 },
  { id: "ax-ode-basics", blockId: "ax-water", label: "First-Order ODE Toolkit", depth: "full", hours: 0.75, pyqCount: 2, neededFor: "ocf-jump (GVF), s5-kin (reactors)", useByDay: 5 },
  { id: "ax-prob", blockId: "ax-water", label: "Probability & Return Period", depth: "full", hours: 0.75, pyqCount: 3, neededFor: "s4-surface (flood frequency)", useByDay: 8 },
  { id: "ax-stats", blockId: "ax-water", label: "Statistics & Regression for Water Data", depth: "full", hours: 0.75, pyqCount: 2, neededFor: "s4-surface (rainfall), s5-wq", useByDay: 9 },
  { id: "ax-ph", blockId: "ax-water", label: "pH, Alkalinity & Buffer Chemistry", depth: "full", hours: 1, pyqCount: 4, neededFor: "s5-wq (WQP block)", useByDay: 13 },
  { id: "ax-log", blockId: "ax-water", label: "Log/Exponential Toolkit (BOD & k-conversions)", depth: "full", hours: 0.75, pyqCount: 3, neededFor: "s5-wq (BOD)", useByDay: 13 },

  // ===== s2 foundation (outline) =====
  { id: "ch-fund", blockId: "s2-fund", label: "Core Concepts & Bonding", depth: "outline", hours: 1, pyqCount: 2 },
  { id: "ch-acidbase", blockId: "s2-fund", label: "Acid-Base & Equilibria", depth: "outline", hours: 1.5, pyqCount: 3 },
  { id: "ch-redox", blockId: "s2-fund", label: "Redox & Complexation", depth: "outline", hours: 1, pyqCount: 2 },
  { id: "ch-water", blockId: "s2-water", label: "Water Chemistry Principles", depth: "outline", hours: 2, pyqCount: 6 },
  { id: "ch-soil", blockId: "s2-soil", label: "Soil Chemistry", depth: "outline", hours: 1, pyqCount: 3 },
  { id: "ch-atm", blockId: "s2-atm", label: "Atmospheric Chemistry", depth: "outline", hours: 1, pyqCount: 4 },
  { id: "mb-classify", blockId: "s3-micro", label: "Microorganism Classification", depth: "outline", hours: 1.5, pyqCount: 4 },
  { id: "mb-cell", blockId: "s3-cell", label: "Cell Structure & Function", depth: "outline", hours: 1.5, pyqCount: 3 },
  { id: "mb-metab", blockId: "s3-metab", label: "Metabolism & Respiration", depth: "outline", hours: 2, pyqCount: 4 },
  { id: "mb-growth", blockId: "s3-growth", label: "Growth Kinetics & Control", depth: "outline", hours: 2, pyqCount: 5 },
  { id: "mb-health", blockId: "s3-health", label: "Pathogens & Disease", depth: "outline", hours: 1.5, pyqCount: 4 },
  { id: "ge-climate", blockId: "s8-global", label: "Climate Change & GHGs", depth: "full", hours: 1.5, pyqCount: 4 },
  { id: "ge-ozone", blockId: "s8-global", label: "Ozone & Global Issues", depth: "full", hours: 1, pyqCount: 3 },
  { id: "ge-eco", blockId: "s8-eco", label: "Ecosystems & Biodiversity", depth: "full", hours: 1.5, pyqCount: 5 },

  // ===== pollution_swm (outline) =====
  { id: "ap-fund", blockId: "s6-air", label: "Air Pollution Fundamentals", depth: "full", hours: 1.5, pyqCount: 5 },
  { id: "ap-standards", blockId: "s6-air", label: "NAAQS & Standards", depth: "full", hours: 1, pyqCount: 5 },
  { id: "ap-part", blockId: "s6-part", label: "Particulate Control Devices", depth: "full", hours: 2.5, pyqCount: 8 },
  { id: "ap-sizing", blockId: "s6-part", label: "Device Sizing & Efficiency", depth: "full", hours: 2, pyqCount: 4 },
  { id: "ap-gas", blockId: "s6-gas", label: "Gaseous Control (SOx, NOx, VOC)", depth: "full", hours: 2, pyqCount: 6 },
  { id: "ap-met", blockId: "s6-mgm", label: "Meteorology & Dispersion", depth: "full", hours: 2, pyqCount: 5 },
  { id: "np-basics", blockId: "s6-noise", label: "Noise Fundamentals & dB Math", depth: "full", hours: 1.5, pyqCount: 6 },
  { id: "np-effects", blockId: "s6-noise", label: "Noise Effects & Control", depth: "full", hours: 1, pyqCount: 2 },
  { id: "sw-system", blockId: "s7-swm", label: "SW Generation, Collection & Transport", depth: "full", hours: 2, pyqCount: 5 },
  { id: "sw-process", blockId: "s7-swm", label: "Processing, Incineration & Compost", depth: "full", hours: 2.5, pyqCount: 6 },
  { id: "sw-landfill", blockId: "s7-swm", label: "Landfill Design & SW Rules 2016", depth: "full", hours: 2, pyqCount: 5 },
  { id: "hw-rules", blockId: "s7-haz", label: "Hazardous & BMW Rules", depth: "full", hours: 1.5, pyqCount: 4 },
  { id: "hw-treatment", blockId: "s7-haz", label: "Haz-Waste Treatment & Disposal", depth: "full", hours: 1, pyqCount: 2 },
  { id: "em-iso", blockId: "s9-ems", label: "ISO 14001 & EMS", depth: "full", hours: 1.5, pyqCount: 3 },
  { id: "em-audit", blockId: "s9-ems", label: "Audits & Ecolabels", depth: "full", hours: 1, pyqCount: 2 },
  { id: "law-acts", blockId: "s9-law", label: "The Six Core Acts", depth: "full", hours: 2, pyqCount: 5 },
  { id: "law-cases", blockId: "s9-law", label: "Notifications, NGT & Cases", depth: "full", hours: 1.5, pyqCount: 3 },
  { id: "en-renew", blockId: "s9-energy", label: "Energy Resources & Efficiency", depth: "full", hours: 1.5, pyqCount: 3 },
  { id: "en-carbon", blockId: "s9-energy", label: "Carbon Markets & CDM", depth: "full", hours: 1, pyqCount: 2 },
  { id: "sd-goals", blockId: "s9-sus", label: "SDGs & Sustainability Concepts", depth: "full", hours: 1.5, pyqCount: 3 },
  { id: "sd-assess", blockId: "s9-sus", label: "Impact Assessment (EIA)", depth: "full", hours: 1.5, pyqCount: 2 },
];

// ---------- derived lookups ----------

export const CLUSTER_BLOCKS = (clusterId: string) =>
  BLOCKS.filter((b) => b.cluster === clusterId);

export const BLOCK_TOPICS = (blockId: string) =>
  TOPICS.filter((t) => t.blockId === blockId);

export const TOPIC_META = (topicId: string) =>
  TOPICS.find((t) => t.id === topicId) ?? null;

export const BLOCK_META = (blockId: string) =>
  BLOCKS.find((b) => b.id === blockId) ?? null;

export const blockOfTopic = (topicId: string) => {
  const t = TOPIC_META(topicId);
  return t ? BLOCK_META(t.blockId) : null;
};

/** next topic across the whole syllabus: next in block → first of next block */
export function nextTopicOf(topicId: string): GTopicMeta | null {
  const idx = TOPICS.findIndex((t) => t.id === topicId);
  if (idx === -1 || idx === TOPICS.length - 1) return null;
  return TOPICS[idx + 1];
}

/** previous topic across the whole syllabus */
export function prevTopicOf(topicId: string): GTopicMeta | null {
  const idx = TOPICS.findIndex((t) => t.id === topicId);
  if (idx <= 0) return null;
  return TOPICS[idx - 1];
}