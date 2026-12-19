// ============================================================
// GATE ES 2027 · FULL SYLLABUS BLOCKS (all 9 sections)
// ------------------------------------------------------------
// Breaks the entire syllabus into ~28 blocks across 4 clusters.
// Each block carries: PYQ frequency, difficulty, the marks it
// defends, the day-range in the 40-day plan, and the source
// reasoning (video / notes-only / mix).
//
// Drives the Journey tab's syllabus-blocks view — every section
// of the GATE ES syllabus is visible as a block, ranked by
// PYQ priority, with the difficulty×frequency matrix baked in.
// ============================================================

export type Difficulty = "easy" | "moderate" | "hard";
export type Frequency = "low" | "mid" | "high";
export type ClusterTag = "maths" | "foundation" | "water" | "pollution_swm";
export type BlockStatus = "done" | "active" | "upcoming" | "maintenance";

export interface SyllabusBlock {
  /** stable id */
  id: string;
  /** section number 1-9 */
  section: number;
  /** section label */
  sectionLabel: string;
  /** block label (short) */
  label: string;
  /** cluster this block belongs to */
  cluster: ClusterTag;
  /** the GATE ES syllabus unit */
  unit: string;
  /** official syllabus topics in this block */
  topics: string[];
  /** PYQ question count in the bank (real data from pyq-library.ts) */
  pyqCount: number;
  /** PYQ frequency band */
  frequency: Frequency;
  /** difficulty for an ES aspirant */
  difficulty: Difficulty;
  /** marks/yr this block defends */
  marksBand: string;
  /** the day-range in the 40-day plan */
  dayRange: string;
  /** the source strategy: video / notes-only / mix */
  source: "video" | "notes-only" | "mix" | "app-notes";
  /** why this source (the reasoning, not a link) */
  sourceWhy: string;
  /** status in the user's plan */
  status: BlockStatus;
  /** accent color (hex) */
  color: string;
}

// ---------- the 4 clusters ----------

export interface ClusterMeta {
  id: ClusterTag;
  label: string;
  short: string;
  color: string;
  marksBand: string;
  /** the sections this cluster covers */
  sections: number[];
  /** the phase in the 40-day plan */
  phase: "parallel" | "phase1" | "phase2" | "maintenance";
}

export const CLUSTERS_FULL: ClusterMeta[] = [
  {
    id: "maths",
    label: "Mathematics + General Aptitude",
    short: "T1 · Maths+GA",
    color: "#be185d",
    marksBand: "~22-29 / yr (S1 + GA)",
    sections: [1],
    phase: "parallel",
  },
  {
    id: "foundation",
    label: "Foundation (Chemistry + Microbiology)",
    short: "T3 · Foundation",
    color: "#16a34a",
    marksBand: "~18 / yr (S2 + S3)",
    sections: [2, 3],
    phase: "maintenance",
  },
  {
    id: "water",
    label: "Water Engineering",
    short: "T2 · Water",
    color: "#0d9488",
    marksBand: "~23 / yr (S4 + S5)",
    sections: [4, 5],
    phase: "phase1",
  },
  {
    id: "pollution_swm",
    label: "Pollution + Solid Waste",
    short: "T2 · Pollution+SW",
    color: "#d97706",
    marksBand: "~15 / yr (S6 + S7)",
    sections: [6, 7],
    phase: "phase2",
  },
];

// ---------- Section 8 + 9 belong to Track 3 (add-on) ----------
// They don't have their own cluster row above because they ride
// on Track 3 (learning bites) rather than owning a Phase. They're
// listed as blocks under the "foundation/maintenance" umbrella.

// ============================================================
// THE FULL BLOCK TABLE — every section, every block, ranked
// ============================================================

export const SYLLABUS_BLOCKS: SyllabusBlock[] = [
  // ===================== SECTION 1 · MATHS =====================
  // 5 lanes (LA / DE / PS / NM / CAL), each a block. Parallel drill
  // across all 40 days. High frequency, mostly moderate difficulty.
  {
    id: "s1-la",
    section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Linear Algebra",
    cluster: "maths",
    unit: "Linear Algebra",
    topics: ["Determinants and matrices", "Systems of linear equations", "Eigenvalues and eigenvectors"],
    pyqCount: 241,
    frequency: "high",
    difficulty: "moderate",
    marksBand: "~3-4 / yr",
    dayRange: "D2-D5 (parallel)",
    source: "mix",
    sourceWhy: "CE bank primary (73 Qs); EE/ME/ECE volume banks for template stretch. Drill, not lectures — base is ~90% done.",
    status: "active",
    color: "#be185d",
  },
  {
    id: "s1-de",
    section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Differential Equations",
    cluster: "maths",
    unit: "Calculus → ODEs",
    topics: ["First-order ODEs (linear & non-linear)", "Second-order constant-coefficient", "Exact & homogeneous"],
    pyqCount: 151,
    frequency: "high",
    difficulty: "moderate",
    marksBand: "~2-3 / yr",
    dayRange: "D6-D9 (parallel)",
    source: "mix",
    sourceWhy: "CE bank primary (53 Qs); ME/ECE volume for partial-derivative stretch. Drill-first.",
    status: "upcoming",
    color: "#be185d",
  },
  {
    id: "s1-ps",
    section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Probability & Statistics",
    cluster: "maths",
    unit: "Probability and Statistics",
    topics: ["Descriptive stats", "Probability + Bayes", "Distributions", "Hypothesis testing"],
    pyqCount: 243,
    frequency: "high",
    difficulty: "moderate",
    marksBand: "~2-3 / yr",
    dayRange: "D10-D13 (parallel)",
    source: "mix",
    sourceWhy: "CE bank primary (38 Qs); CSE (85 Qs) + ME + EE for volume. Pairs with Gumbel in hydrology.",
    status: "upcoming",
    color: "#be185d",
  },
  {
    id: "s1-nm",
    section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Numerical Methods",
    cluster: "maths",
    unit: "Numerical Methods",
    topics: ["Newton-Raphson, bisection", "Interpolation (Lagrange, least-sq)", "Trapezoidal/Simpson", "ODE numerical (RK)"],
    pyqCount: 78,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "~1-2 / yr (rising)",
    dayRange: "D14-D16 (parallel)",
    source: "mix",
    sourceWhy: "CE bank primary (28 Qs, RISING — 3 Qs in 2026). ME NM adds volume. Small bank, huge ROI.",
    status: "upcoming",
    color: "#be185d",
  },
  {
    id: "s1-cal",
    section: 1,
    sectionLabel: "Section 1 · Mathematics Foundations",
    label: "Calculus",
    cluster: "maths",
    unit: "Calculus",
    topics: ["Limits/continuity", "Maxima/minima", "Integration", "Taylor series"],
    pyqCount: 219,
    frequency: "high",
    difficulty: "moderate",
    marksBand: "~2-3 / yr",
    dayRange: "D17-D20 (parallel)",
    source: "mix",
    sourceWhy: "CE bank (55 Qs); ME (62) + ECE (59) + EE (43) volume. Maxima/minima + integration templates repeat.",
    status: "upcoming",
    color: "#be185d",
  },
  // ===================== SECTION 2 · CHEMISTRY =====================
  // Foundation track — already done via Examon notes. Maintenance only.
  {
    id: "s2-fund",
    section: 2,
    sectionLabel: "Section 2 · Environmental Chemistry",
    label: "Fundamentals of Env Chemistry",
    cluster: "foundation",
    unit: "Fundamentals",
    topics: ["Covalent & ionic bonding", "Chemical equations, concentration, activity", "Organic molecules", "Equilibria", "Thermo & kinetics"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "part of ~18 / yr",
    dayRange: "Maintenance (T3, all 40d)",
    source: "notes-only",
    sourceWhy: "Already secured via Examon notes. No lecture — pure maintenance rotation (flashcards). User directive: S2/S3 = notes-only.",
    status: "maintenance",
    color: "#16a34a",
  },
  {
    id: "s2-water",
    section: 2,
    sectionLabel: "Section 2 · Environmental Chemistry",
    label: "Principles of Water Chemistry",
    cluster: "foundation",
    unit: "Water Chemistry",
    topics: ["Water quality parameters", "Acid-base equilibria", "Buffer solutions", "Carbonate equilibrium", "Solubility of gases", "Redox reactions", "Contaminants"],
    pyqCount: 33,
    frequency: "high",
    difficulty: "easy",
    marksBand: "part of ~18 / yr",
    dayRange: "D1 ✓ (WQP sealed)",
    source: "notes-only",
    sourceWhy: "DONE. Examon File 3 was the source. WQP (33 PYQs, highest freq) banked. Maintenance rotation holds it.",
    status: "done",
    color: "#16a34a",
  },
  {
    id: "s2-soil",
    section: 2,
    sectionLabel: "Section 2 · Environmental Chemistry",
    label: "Soil Chemistry",
    cluster: "foundation",
    unit: "Soil Chemistry",
    topics: ["Organic matter, N/P/K", "Cation exchange capacity", "Base saturation", "Sodium absorption ratio"],
    pyqCount: 0,
    frequency: "low",
    difficulty: "moderate",
    marksBand: "~1-2 / yr",
    dayRange: "Maintenance (T3)",
    source: "notes-only",
    sourceWhy: "Low frequency, notes-only. CEU/SAR formulas in app notes. No video needed.",
    status: "maintenance",
    color: "#16a34a",
  },
  {
    id: "s2-atm",
    section: 2,
    sectionLabel: "Section 2 · Environmental Chemistry",
    label: "Atmospheric Chemistry",
    cluster: "foundation",
    unit: "Atmospheric Chemistry",
    topics: ["Composition of atmosphere", "Reactivity of trace substances", "Chemistry of ozone formation"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "~1 / yr",
    dayRange: "Maintenance (T3) + links D21 (Air)",
    source: "notes-only",
    sourceWhy: "Bridges S2 + S6. App notes own the ozone-formation chemistry; S6 Air block (D21) reinforces it.",
    status: "maintenance",
    color: "#16a34a",
  },
  // ===================== SECTION 3 · MICROBIOLOGY =====================
  // Foundation track — already done via Examon notes. Maintenance only.
  {
    id: "s3-micro",
    section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Prokaryotic & Eukaryotic Microorganisms",
    cluster: "foundation",
    unit: "Microorganism Classification",
    topics: ["Characteristics of diverse groups", "Classification", "Microbial diversity", "Role in WW treatment & bioremediation"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "part of ~18 / yr",
    dayRange: "Maintenance (T3)",
    source: "notes-only",
    sourceWhy: "Secured via Examon + app notes. Links to D18 ASP (the microbes that run activated sludge).",
    status: "maintenance",
    color: "#65a30d",
  },
  {
    id: "s3-cell",
    section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Cell Chemistry & Cell Biology",
    cluster: "foundation",
    unit: "Cell Biology",
    topics: ["Proteins, nucleic acids, lipids, polysaccharides", "Cell structure", "Antimicrobial resistance", "Quorum sensing"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "part of ~18 / yr",
    dayRange: "Maintenance (T3)",
    source: "notes-only",
    sourceWhy: "Notes-only. AMR + quorum sensing are modern PYQ traps — app flashcards.",
    status: "maintenance",
    color: "#65a30d",
  },
  {
    id: "s3-metab",
    section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Microbial Metabolism",
    cluster: "foundation",
    unit: "Metabolism",
    topics: ["Anabolism/catabolism", "Glycolysis, TCA, ETC", "Fermentation", "Anaerobic respiration", "Enzyme kinetics"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "hard",
    marksBand: "part of ~18 / yr",
    dayRange: "Maintenance (T3) + links D18-D19",
    source: "notes-only",
    sourceWhy: "Notes-only. Monod kinetics links directly to ASP design (D18). Cross-referenced, not re-taught.",
    status: "maintenance",
    color: "#65a30d",
  },
  {
    id: "s3-growth",
    section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Growth & Control of Microorganisms",
    cluster: "foundation",
    unit: "Growth Kinetics",
    topics: ["Bacterial growth", "Specific growth rate & doubling time", "Monod model", "Batch & continuous culture", "Physical/chemical control"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "part of ~18 / yr",
    dayRange: "Maintenance (T3) + links D18",
    source: "notes-only",
    sourceWhy: "Notes-only. Monod + doubling-time math is the ASP backbone (D18). Secured here, applied in WW.",
    status: "maintenance",
    color: "#65a30d",
  },
  {
    id: "s3-health",
    section: 3,
    sectionLabel: "Section 3 · Environmental Microbiology",
    label: "Microbiology & Health",
    cluster: "foundation",
    unit: "Microbiology & Health",
    topics: ["Pathogens & transmission", "Indicator organisms", "MPN & membrane filtration quantification"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "easy",
    marksBand: "part of ~18 / yr",
    dayRange: "Maintenance (T3)",
    source: "notes-only",
    sourceWhy: "Notes-only. MPN is a classic 2-mark NAT — flashcard-drilled. Already done via Examon.",
    status: "maintenance",
    color: "#65a30d",
  },
  // ===================== SECTION 4 · WATER RESOURCES & HYDRAULICS =====================
  // Phase 1 (D1-D20). The Water cluster owns these.
  {
    id: "s4-global",
    section: 4,
    sectionLabel: "Section 4 · Water Resources & Environmental Hydraulics",
    label: "Global Water Resources",
    cluster: "water",
    unit: "Global Water Resources",
    topics: ["Structure, properties, distribution of water", "Threats to water resources", "Water conservation"],
    pyqCount: 0,
    frequency: "low",
    difficulty: "easy",
    marksBand: "~1 / yr",
    dayRange: "D13 (within Water Supply block)",
    source: "app-notes",
    sourceWhy: "Low freq, conceptual. App notes cover it inside the Water Supply block — no standalone video.",
    status: "upcoming",
    color: "#0d9488",
  },
  {
    id: "s4-surface",
    section: 4,
    sectionLabel: "Section 4 · Water Resources & Environmental Hydraulics",
    label: "Surface Water & Hydrology",
    cluster: "water",
    unit: "Surface Water Resources",
    topics: ["Hydrological cycle & water balance", "Precipitation, infiltration, ET, runoff", "Flow hydrographs", "Unit hydrographs", "Stage-discharge", "Reservoir capacity", "Rainwater harvesting"],
    pyqCount: 28,
    frequency: "high",
    difficulty: "moderate",
    marksBand: "~4-5 / yr",
    dayRange: "D8-D12",
    source: "app-notes",
    sourceWhy: "ZERO playlist coverage. App notes ARE the course (312 precip Qs + hydrograph/infiltration/flood/well banks). Deliberate no-video block.",
    status: "upcoming",
    color: "#0d9488",
  },
  {
    id: "s4-ground",
    section: 4,
    sectionLabel: "Section 4 · Water Resources & Environmental Hydraulics",
    label: "Groundwater Resources",
    cluster: "water",
    unit: "Groundwater Resources",
    topics: ["Aquifer types & properties", "Vadose/saturated zones", "Confined/unconfined aquifers", "Darcy's law", "Steady-state well hydraulics"],
    pyqCount: 2,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "~1-2 / yr",
    dayRange: "D11",
    source: "app-notes",
    sourceWhy: "App notes primary; Examon's groundwater pages support. Thiem/Dupuit derivations in-app.",
    status: "upcoming",
    color: "#0d9488",
  },
  {
    id: "s4-hyd",
    section: 4,
    sectionLabel: "Section 4 · Water Resources & Environmental Hydraulics",
    label: "Environmental Hydraulics (Fluid Mechanics)",
    cluster: "water",
    unit: "Environmental Hydraulics",
    topics: ["Fluid properties", "Pressure measurement", "Hydrostatic forces", "Buoyancy", "Laminar/turbulent flow", "Flow through pipes", "Pipe networks", "Flow measurement", "Kinematics", "Continuity/momentum/energy", "Channel hydraulics", "Design of lined channels"],
    pyqCount: 64,
    frequency: "high",
    difficulty: "hard",
    marksBand: "~6-8 / yr",
    dayRange: "D2-D7",
    source: "video",
    sourceWhy: "FM ONE-SHOT (Unacademy AIR-1, ~11h) + OCF 01/02 (GATE Wallah GATE 2027). Only ES-paced FM source. P3 marathon skipped (CE-depth, not ES).",
    status: "active",
    color: "#0d9488",
  },
  // ===================== SECTION 5 · WATER & WASTEWATER TREATMENT =====================
  // Phase 1 (D1-D20). The Water cluster owns these.
  {
    id: "s5-wq",
    section: 5,
    sectionLabel: "Section 5 · Water & Wastewater Treatment and Management",
    label: "Water & Wastewater Quality Parameters",
    cluster: "water",
    unit: "Quality Parameters",
    topics: ["Water/wastewater quality parameters", "Eutrophication & thermal stratification", "River pollution — oxygen sag curve"],
    pyqCount: 33,
    frequency: "high",
    difficulty: "easy",
    marksBand: "~5-6 / yr",
    dayRange: "D1 ✓ (DONE)",
    source: "notes-only",
    sourceWhy: "DONE via Examon File 3. Highest-frequency block (33 Qs). Sealed. Maintenance only.",
    status: "done",
    color: "#0d9488",
  },
  {
    id: "s5-wt",
    section: 5,
    sectionLabel: "Section 5 · Water & Wastewater Treatment and Management",
    label: "Water Treatment Methods",
    cluster: "water",
    unit: "Water Treatment",
    topics: ["Screening", "Sedimentation ± coagulation", "Filtration", "Desalination", "Disinfection", "Distribution & storage"],
    pyqCount: 18,
    frequency: "high",
    difficulty: "moderate",
    marksBand: "~3-4 / yr",
    dayRange: "D13-D16",
    source: "mix",
    sourceWhy: "Examon Files 1+2 primary (slides); NPTEL L7-L15 on-demand backup; L37 (Hardy-Cross) NOTES. Mix per topic.",
    status: "upcoming",
    color: "#0d9488",
  },
  {
    id: "s5-ww",
    section: 5,
    sectionLabel: "Section 5 · Water & Wastewater Treatment and Management",
    label: "Wastewater Collection & Treatment",
    cluster: "water",
    unit: "Wastewater Treatment",
    topics: ["Point/non-point sources", "Population forecasting", "Sewer & storm water design", "Sewer appurtenances", "Preliminary/primary/secondary/tertiary", "Sludge processing & disposal", "Sewage farming", "Industrial effluents & CETP", "ZLD"],
    pyqCount: 24,
    frequency: "high",
    difficulty: "hard",
    marksBand: "~5-6 / yr",
    dayRange: "D17-D20",
    source: "video",
    sourceWhy: "NPTEL 40L L17-L39 (23 triaged lectures) — the ONLY shared source that teaches WW properly. Examon stops at water supply.",
    status: "upcoming",
    color: "#0d9488",
  },
  {
    id: "s5-kin",
    section: 5,
    sectionLabel: "Section 5 · Water & Wastewater Treatment and Management",
    label: "Kinetics & Reactor Design",
    cluster: "water",
    unit: "Kinetics & Reactors",
    topics: ["Mass & energy balance", "Order & rate of reactions", "Batch reactors", "CMFR (CSTR)", "Plug flow reactors"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "hard",
    marksBand: "~1-2 / yr",
    dayRange: "D18 (within WW block)",
    source: "video",
    sourceWhy: "NPTEL L20 (PFR/CSTR kinetics) NOTES. High PYQ value for ASP design.",
    status: "upcoming",
    color: "#0d9488",
  },
  // ===================== SECTION 6 · AIR & NOISE POLLUTION =====================
  // Phase 2 (D21-D30).
  {
    id: "s6-air",
    section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Air Pollution Fundamentals",
    cluster: "pollution_swm",
    unit: "Air Pollution",
    topics: ["Atmosphere structure & composition", "Sources (natural/anthropogenic)", "Atmospheric processes", "Indoor air pollution", "Effects on health & environment", "Primary/secondary pollutants", "Criteria pollutants", "Air quality standards", "AQI", "Visibility & radiative effects"],
    pyqCount: 9,
    frequency: "high",
    difficulty: "moderate",
    marksBand: "~2-3 / yr",
    dayRange: "D21-D24",
    source: "video",
    sourceWhy: "P1 #63-65 (Mrigank 2022) + Env 10 One-Shot (GATE 2026). P1 is the only ES-tuned contiguous Air playlist.",
    status: "upcoming",
    color: "#d97706",
  },
  {
    id: "s6-part",
    section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Particulate Pollutants & Control",
    cluster: "pollution_swm",
    unit: "Particulate Pollutants",
    topics: ["Measurement & control methods", "Gravitational settling chambers", "Cyclone separators", "Wet scrubbers", "Fabric filters (baghouse)", "Electrostatic precipitators (ESP)"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "hard",
    marksBand: "~2-3 / yr",
    dayRange: "D25-D26",
    source: "mix",
    sourceWhy: "P1 #66 (concept) + APP-NOTES (Deutsch-Anderson ESP efficiency, Lapple cyclone cut-diameter — no playlist drills these).",
    status: "upcoming",
    color: "#d97706",
  },
  {
    id: "s6-gas",
    section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Gaseous Pollutants & Control",
    cluster: "pollution_swm",
    unit: "Gaseous Pollutants",
    topics: ["Absorption/adsorption/condensation/combustion", "Control of SOx, NOx, CO, HC", "Fick's law & mass transfer", "Vehicular emission control (DPF, catalytic converters)"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "hard",
    marksBand: "~1-2 / yr",
    dayRange: "D27",
    source: "mix",
    sourceWhy: "P1 #67 (concept) + APP-NOTES (Fick's law, NTU/HTU absorption column math beyond playlist depth).",
    status: "upcoming",
    color: "#d97706",
  },
  {
    id: "s6-mgm",
    section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Air Quality Management & Meteorology",
    cluster: "pollution_swm",
    unit: "Air Quality Management",
    topics: ["Point/line/area sources", "Inventory", "Meteorology & dispersion", "Atmospheric stability & inversion", "Mixing height", "Wind rose diagrams", "Gaussian plume dispersion modelling", "Topographic influences"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "hard",
    marksBand: "~1-2 / yr",
    dayRange: "D28-D29",
    source: "mix",
    sourceWhy: "P1 #68 (concept) + APP-NOTES (Gaussian plume Pasquill-Gifford derivation — recurring 2-mark NAT, no playlist drills it).",
    status: "upcoming",
    color: "#d97706",
  },
  {
    id: "s6-noise",
    section: 6,
    sectionLabel: "Section 6 · Air and Noise Pollution",
    label: "Noise Pollution",
    cluster: "pollution_swm",
    unit: "Noise Pollution",
    topics: ["Sources", "Health effects", "Standards", "Measurement (SPL, Leq, Ldn)", "Frequency analysis", "Control & mitigation"],
    pyqCount: 3,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "~1-2 / yr",
    dayRange: "D30",
    source: "mix",
    sourceWhy: "P1 #71 (1.1h concept) + APP-NOTES (dB log-addition, Leq/Ldn energy-average — no playlist drills the math).",
    status: "upcoming",
    color: "#d97706",
  },
  // ===================== SECTION 7 · SOLID & HAZARDOUS WASTE =====================
  // Phase 2 (D31-D37).
  {
    id: "s7-swm",
    section: 7,
    sectionLabel: "Section 7 · Solid and Hazardous Waste Management",
    label: "Solid Waste Management",
    cluster: "pollution_swm",
    unit: "Solid Waste Management",
    topics: ["Integrated SWM", "Waste hierarchy", "Rules & regulations in India", "Sources, generation, characteristics, collection, segregation, transportation", "Processing & disposal", "Waste-to-energy", "Circular economy", "LCA", "Decentralized renewable systems", "Urban metabolism"],
    pyqCount: 6,
    frequency: "high",
    difficulty: "moderate",
    marksBand: "~3-4 / yr",
    dayRange: "D31-D34",
    source: "mix",
    sourceWhy: "P1 #69-70 (MSW basics) + APP-NOTES (SWM Rules 2016, circular economy, LCA — all post-2021 vintage, no playlist reaches).",
    status: "upcoming",
    color: "#d97706",
  },
  {
    id: "s7-haz",
    section: 7,
    sectionLabel: "Section 7 · Solid and Hazardous Waste Management",
    label: "Hazardous Waste Management",
    cluster: "pollution_swm",
    unit: "Hazardous Waste Management",
    topics: ["Characteristics, generation, fate", "Treatment & disposal", "Soil contamination & leaching", "Biomedical, plastic, energy-sector, C&D, e-waste"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "~2-3 / yr",
    dayRange: "D35-D37",
    source: "notes-only",
    sourceWhy: "ZERO playlist coverage at ES depth (P1 covers MSW only). APP-NOTES lead — the user's 'notes-only for job-waala topics' directive applied to the biggest source gap.",
    status: "upcoming",
    color: "#d97706",
  },
  // ===================== SECTION 8 · GLOBAL & REGIONAL ENV ISSUES =====================
  // Track 3 (add-on) — learning bites throughout.
  {
    id: "s8-global",
    section: 8,
    sectionLabel: "Section 8 · Global and Regional Environmental Issues",
    label: "Global Environmental Issues",
    cluster: "foundation",
    unit: "Global Issues",
    topics: ["Greenhouse gases, radiative forcing & GWP", "Climate change", "Urban heat islands", "Acid rain", "Ozone hole"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "easy",
    marksBand: "~2-3 / yr",
    dayRange: "T3 bites (D2-D40)",
    source: "notes-only",
    sourceWhy: "Notes-only learning bites (GWP, Montreal, Kyoto/Paris). User directive: S8/S9 = learning-based, notes-only.",
    status: "maintenance",
    color: "#0891b2",
  },
  {
    id: "s8-eco",
    section: 8,
    sectionLabel: "Section 8 · Global and Regional Environmental Issues",
    label: "Ecology & Environment",
    cluster: "foundation",
    unit: "Ecology",
    topics: ["Ecology & various ecosystems", "Biodiversity", "Factors influencing population, energy consumption, degradation"],
    pyqCount: 0,
    frequency: "low",
    difficulty: "easy",
    marksBand: "~1-2 / yr",
    dayRange: "T3 bites",
    source: "notes-only",
    sourceWhy: "Notes-only. Food chains, trophic levels, biodiversity hotspots — flashcards.",
    status: "maintenance",
    color: "#0891b2",
  },
  // ===================== SECTION 9 · ENV MANAGEMENT & SUSTAINABLE DEV =====================
  // Track 3 (add-on) — learning bites throughout.
  {
    id: "s9-ems",
    section: 9,
    sectionLabel: "Section 9 · Environmental Management and Sustainable Development",
    label: "Environmental Management Systems",
    cluster: "foundation",
    unit: "EMS",
    topics: ["EMS", "ISO 14000 series", "Environmental auditing", "EIA", "LCA", "Human health risk assessment", "Occupational health", "Physical & chemical hazards"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "moderate",
    marksBand: "~2-3 / yr",
    dayRange: "T3 bites",
    source: "notes-only",
    sourceWhy: "Notes-only. EIA process, ISO 14001 PDCA, LCA 4 phases — the rate/job-waala topic zone.",
    status: "maintenance",
    color: "#0891b2",
  },
  {
    id: "s9-law",
    section: 9,
    sectionLabel: "Section 9 · Environmental Management and Sustainable Development",
    label: "Environmental Law & Policy",
    cluster: "foundation",
    unit: "Law & Policy",
    topics: ["Polluter pays principle", "Precautionary principle", "Water & Air Acts", "EPA 1986", "NGT Act 2010", "National Environment Policy", "International treaties"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "easy",
    marksBand: "~2-3 / yr",
    dayRange: "T3 bites",
    source: "notes-only",
    sourceWhy: "Notes-only. Pure-recall 1-mark MCQ territory (treaty years, act names). User directive.",
    status: "maintenance",
    color: "#0891b2",
  },
  {
    id: "s9-energy",
    section: 9,
    sectionLabel: "Section 9 · Environmental Management and Sustainable Development",
    label: "Energy & Environment",
    cluster: "foundation",
    unit: "Energy",
    topics: ["Resources & reserves", "Renewable & non-renewable sources", "Energy-Environment nexus"],
    pyqCount: 0,
    frequency: "low",
    difficulty: "easy",
    marksBand: "~1 / yr",
    dayRange: "T3 bites",
    source: "notes-only",
    sourceWhy: "Notes-only. Solar/wind/biomass basics, capacity factor — flashcards.",
    status: "maintenance",
    color: "#0891b2",
  },
  {
    id: "s9-sus",
    section: 9,
    sectionLabel: "Section 9 · Environmental Management and Sustainable Development",
    label: "Sustainable Development",
    cluster: "foundation",
    unit: "Sustainable Development",
    topics: ["Definition & concepts", "SDGs", "Hurdles to sustainability", "Environment & economics", "Carbon pricing", "Emission trading", "ESG frameworks"],
    pyqCount: 0,
    frequency: "mid",
    difficulty: "easy",
    marksBand: "~1-2 / yr",
    dayRange: "T3 bites",
    source: "notes-only",
    sourceWhy: "Notes-only. SDGs, carbon pricing, ESG — modern PYQ territory. User directive: notes-only.",
    status: "maintenance",
    color: "#0891b2",
  },
];

// ---------- derived helpers ----------

export function blocksForSection(section: number): SyllabusBlock[] {
  return SYLLABUS_BLOCKS.filter((b) => b.section === section);
}

export function blocksForCluster(cluster: ClusterTag): SyllabusBlock[] {
  return SYLLABUS_BLOCKS.filter((b) => b.cluster === cluster);
}

export function blocksByFrequency(freq: Frequency): SyllabusBlock[] {
  return SYLLABUS_BLOCKS.filter((b) => b.frequency === freq);
}

export function blocksByDifficulty(diff: Difficulty): SyllabusBlock[] {
  return SYLLABUS_BLOCKS.filter((b) => b.difficulty === diff);
}

/** Sort blocks by PYQ priority (highest freq + highest count first). */
export function blocksRankedByPyq(): SyllabusBlock[] {
  const freqRank: Record<Frequency, number> = { high: 0, mid: 1, low: 2 };
  const diffRank: Record<Difficulty, number> = { hard: 0, moderate: 1, easy: 2 };
  return [...SYLLABUS_BLOCKS].sort(
    (a, b) =>
      freqRank[a.frequency] - freqRank[b.frequency] ||
      diffRank[a.difficulty] - diffRank[b.difficulty] ||
      b.pyqCount - a.pyqCount
  );
}

// ---------- the difficulty × frequency matrix ----------

export interface MatrixCell {
  difficulty: Difficulty;
  frequency: Frequency;
  blocks: SyllabusBlock[];
  /** strategic label for the cell */
  strategy: string;
}

export const DIFFICULTY_FREQ_MATRIX: MatrixCell[] = [
  {
    difficulty: "easy",
    frequency: "high",
    blocks: blocksByDifficulty("easy").filter((b) => b.frequency === "high"),
    strategy: "FREE MARKS — bank early, maintain with flashcards. Highest ROI per hour.",
  },
  {
    difficulty: "easy",
    frequency: "mid",
    blocks: blocksByDifficulty("easy").filter((b) => b.frequency === "mid"),
    strategy: "Cheap insurance — one pass, then maintenance rotation.",
  },
  {
    difficulty: "easy",
    frequency: "low",
    blocks: blocksByDifficulty("easy").filter((b) => b.frequency === "low"),
    strategy: "Skim only. Formula sheet + 2-3 PYQs, move on.",
  },
  {
    difficulty: "moderate",
    frequency: "high",
    blocks: blocksByDifficulty("moderate").filter((b) => b.frequency === "high"),
    strategy: "EFFICIENCY ZONE — one solid pass + one revision = secured marks.",
  },
  {
    difficulty: "moderate",
    frequency: "mid",
    blocks: blocksByDifficulty("moderate").filter((b) => b.frequency === "mid"),
    strategy: "Standard coverage — drill the templates, don't over-invest.",
  },
  {
    difficulty: "moderate",
    frequency: "low",
    blocks: blocksByDifficulty("moderate").filter((b) => b.frequency === "low"),
    strategy: "Minimal time. Concept + 2 PYQs. Bank the easy marks elsewhere first.",
  },
  {
    difficulty: "hard",
    frequency: "high",
    blocks: blocksByDifficulty("hard").filter((b) => b.frequency === "high"),
    strategy: "MAKE-OR-BREAK — spend the most time here. Most marks at stake.",
  },
  {
    difficulty: "hard",
    frequency: "mid",
    blocks: blocksByDifficulty("hard").filter((b) => b.frequency === "mid"),
    strategy: "Derivation time investment — pays off if the PYQ pattern hits.",
  },
  {
    difficulty: "hard",
    frequency: "low",
    blocks: blocksByDifficulty("hard").filter((b) => b.frequency === "low"),
    strategy: "Skip-first candidate. Return only if time remains after the top-right cell.",
  },
];

// ---------- summary stats ----------

export const SYLLABUS_STATS = {
  totalBlocks: SYLLABUS_BLOCKS.length,
  totalSections: 9,
  done: SYLLABUS_BLOCKS.filter((b) => b.status === "done").length,
  active: SYLLABUS_BLOCKS.filter((b) => b.status === "active").length,
  upcoming: SYLLABUS_BLOCKS.filter((b) => b.status === "upcoming").length,
  maintenance: SYLLABUS_BLOCKS.filter((b) => b.status === "maintenance").length,
  totalPyqs: SYLLABUS_BLOCKS.reduce((s, b) => s + b.pyqCount, 0),
  highFreq: SYLLABUS_BLOCKS.filter((b) => b.frequency === "high").length,
  midFreq: SYLLABUS_BLOCKS.filter((b) => b.frequency === "mid").length,
  lowFreq: SYLLABUS_BLOCKS.filter((b) => b.frequency === "low").length,
};
