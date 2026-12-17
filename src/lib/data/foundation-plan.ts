// ============================================================
// GATE ES 2027 — 10-Day Foundation Master Plan
// ============================================================
// MISSION: Take an absolute beginner (~10%) in Sections 2+3 to
// tip-of-tongue mastery of every foundation + water-quality-critical
// topic needed to START WATER ENGINEERING (Sections 4,5) on Day 11
// and to score 12+/15 on these sections in GATE.
//
// Phase 1 (Days 1-10): Foundation Mastery
//   - Day sequencing: absolute basics → water-quality (WE gateway) →
//     standalone PYQ topics → microbiology for wastewater biology
//   - 4 GATE-style mocks (Days 3, 5, 8, 10) gate progression
//   - Sprints draw 70% from today's topics + 30% spaced repetition
//
// Phase 2 (Days 11-20): Consolidation (+ start Fluid Mechanics)
//   - Mixed sprints from ALL 63 topics, weakness-weighted
//   - Completes the 20-sprint + 4-mock cycle → full capability
//
// Every topic is tagged:
//   - CRITICAL-WE: directly needed to start Water Engineering (Sec 4,5)
//   - CRITICAL-PYQ: standalone topic asked in GATE ES PYQs (2021-2026)
//   - FOUNDATION: concept everything else builds on
//   - SUPPORT: reinforces critical topics
// ============================================================

import type { SubjectId } from "@/lib/types";

export type TopicPriority = "critical-we" | "critical-pyq" | "foundation" | "support";

export interface DayTopic {
  topicId: string;
  /** What to focus on inside this topic today (exam-tuned pointer) */
  focus: string;
  priority: TopicPriority;
}

export interface MockConfig {
  id: string;
  day: number;
  title: string;
  scopeLabel: string;
  description: string;
  questionCount: number;
  durationSec: number;
  /** Topic IDs in scope (empty = all) */
  scopeTopicIds: string[];
  negativeMarking: boolean;
  passPct: number;
}

export interface FoundationDay {
  day: number;
  phase: 1 | 2;
  title: string;
  theme: string;
  /** Why this day exists — ties to WE sections or PYQ value */
  whyItMatters: string;
  topics: DayTopic[];
  /** Sprint config; null on pure-mock days */
  sprint: { questionCount: number; label: string } | null;
  mockId?: string;
  /** How today's topics apply in Water Engineering (Sections 4,5) */
  weBridge: string[];
  /** Measurable daily objectives */
  objectives: string[];
}

const priorityConfig: Record<TopicPriority, { label: string; color: string }> = {
  "critical-we": { label: "CRITICAL · Water Engg Gateway", color: "bg-sky-500 text-white" },
  "critical-pyq": { label: "CRITICAL · PYQ Standalone", color: "bg-rose-500 text-white" },
  foundation: { label: "FOUNDATION", color: "bg-emerald-500 text-white" },
  support: { label: "SUPPORT", color: "bg-violet-500 text-white" },
};

export function getPriorityConfig(p: TopicPriority) {
  return priorityConfig[p];
}

// ============================================================
// THE 4 MOCKS (GATE-style: +1/-1/3 MCQ, +2/-2/3 2-mark, NAT no negative)
// ============================================================

export const mocks: MockConfig[] = [
  {
    id: "mock-1",
    day: 3,
    title: "Mock 1 — Foundations Check",
    scopeLabel: "Days 1-3: bonding, stoichiometry, concentration, pH, buffers",
    description: "Gate check before entering Water Quality territory. Every calculation here reappears in Water Engineering.",
    questionCount: 25,
    durationSec: 45 * 60,
    scopeTopicIds: [
      "chem-m1-t1", "chem-m1-t2", "chem-m1-t3",
      "chem-m2-t2", "chem-m2-t3", "chem-m1-t5",
      "mb-m1-t1",
    ],
    negativeMarking: true,
    passPct: 60,
  },
  {
    id: "mock-2",
    day: 5,
    title: "Mock 2 — Water Chemistry Check",
    scopeLabel: "Days 3-5: water quality, carbonate, gases, redox, contaminants",
    description: "The Water Engineering gateway test. Score ≥ 60% → you are READY for WE concepts.",
    questionCount: 25,
    durationSec: 45 * 60,
    scopeTopicIds: [
      "chem-m2-t1", "chem-m2-t4", "chem-m2-t5",
      "chem-m2-t6", "chem-m2-t7", "chem-m2-t8",
    ],
    negativeMarking: true,
    passPct: 60,
  },
  {
    id: "mock-3",
    day: 8,
    title: "Mock 3 — Chemistry Complete",
    scopeLabel: "All 24 chemistry topics (full Section 2)",
    description: "Full Section 2 assessment. Passing = chemistry is done for life; only revision remains.",
    questionCount: 30,
    durationSec: 55 * 60,
    scopeTopicIds: [
      "chem-m1-t1", "chem-m1-t2", "chem-m1-t3", "chem-m1-t4", "chem-m1-t5", "chem-m1-t6", "chem-m1-t7",
      "chem-m2-t1", "chem-m2-t2", "chem-m2-t3", "chem-m2-t4", "chem-m2-t5", "chem-m2-t6", "chem-m2-t7", "chem-m2-t8",
      "chem-m3-t1", "chem-m3-t2", "chem-m3-t3", "chem-m3-t4", "chem-m3-t5", "chem-m3-t6",
      "chem-m4-t1", "chem-m4-t2", "chem-m4-t3",
    ],
    negativeMarking: true,
    passPct: 65,
  },
  {
    id: "mock-4",
    day: 10,
    title: "Mock 4 — Full Syllabus (GATE Simulator)",
    scopeLabel: "All 63 topics — Sections 2 + 3 complete",
    description: "The final gate. Score ≥ 70% → Sections 2,3 are MASTERED → start Water Engineering with total confidence.",
    questionCount: 35,
    durationSec: 65 * 60,
    scopeTopicIds: [],
    negativeMarking: true,
    passPct: 70,
  },
];

export function getMock(id: string): MockConfig | undefined {
  return mocks.find((m) => m.id === id);
}

// ============================================================
// PHASE 1 — DAYS 1-10 (Foundation Mastery)
// ============================================================

export const foundationPlan: FoundationDay[] = [
  // ---------------- DAY 1 ----------------
  {
    day: 1,
    phase: 1,
    title: "The Chemical Language",
    theme: "Bonding, the mole, and concentration — the grammar of every GATE ES numerical",
    whyItMatters:
      "GATE ES numericals live or die on the mole concept and mg/L ↔ molarity conversions. Without this day, NOTHING in water quality or Water Engineering can be computed.",
    topics: [
      { topicId: "chem-m1-t1", focus: "Ionic vs covalent, ΔEN thresholds, bond polarity → pollutant mobility", priority: "foundation" },
      { topicId: "chem-m1-t2", focus: "Mole concept, limiting reagent, % yield, balanced equations (nitrification!) ", priority: "foundation" },
      { topicId: "chem-m1-t3", focus: "Molarity, mg/L, meq/L, ppm, activity & ionic strength — GATE 2021 Q.17 + Q.53 pattern", priority: "critical-we" },
    ],
    sprint: { questionCount: 20, label: "Day 1 Sprint — chemical language drills" },
    weBridge: [
      "mg/L → molarity conversion opens EVERY water-quality calculation (hardness, DO, BOD, dose)",
      "Ionic strength → activity corrections appear in softening + coagulation chemistry",
      "Balanced nitrification equation is the design basis of N-removal in wastewater (Sec 4)",
    ],
    objectives: [
      "Convert mg/L ↔ mol/L ↔ meq/L in under 20 seconds without notes",
      "Balance the nitrification + carbonate dissolution equations from memory",
      "Compute ionic strength I = ½Σcᵢzᵢ² for any salt mixture (GATE 2021 Q.53 pattern)",
    ],
  },

  // ---------------- DAY 2 ----------------
  {
    day: 2,
    phase: 1,
    title: "pH, Buffers & Equilibrium",
    theme: "Acid-base chemistry — the operating system of natural waters",
    whyItMatters:
      "pH controls coagulation, softening, corrosion, disinfection and biological treatment. Buffer/alkalinity thinking is the #1 mental model Water Engineering assumes you own.",
    topics: [
      { topicId: "chem-m2-t2", focus: "pH/pOH, Ka/Kb/Kw, strong vs weak acids, titration curves", priority: "critical-we" },
      { topicId: "chem-m2-t3", focus: "Henderson-Hasselbalch, buffer capacity, acidic vs basic buffers", priority: "critical-we" },
      { topicId: "chem-m1-t5", focus: "K, Le Chatelier, homogeneous vs heterogeneous, van't Hoff", priority: "foundation" },
      { topicId: "mb-m1-t1", focus: "Bacteria/archaea/viruses/fungi/protozoa — who's who (light first pass)", priority: "support" },
    ],
    sprint: { questionCount: 25, label: "Day 2 Sprint — pH & equilibrium drills" },
    weBridge: [
      "Henderson-Hasselbalch on the carbonate system = alkalinity math in softening (Sec 4)",
      "Optimum coagulation pH (~6-7 for alum) is pure acid-base equilibrium",
      "pH < 6.5 → corrosion; pH > 8.3 → scaling — both are WE design constraints",
    ],
    objectives: [
      "Compute pH of strong AND weak acid solutions fluently",
      "Apply Henderson-Hasselbalch to any conjugate pair in < 30 s",
      "Predict equilibrium shift direction instantly (Le Chatelier)",
    ],
  },

  // ---------------- DAY 3 (MOCK 1) ----------------
  {
    day: 3,
    phase: 1,
    title: "Water Quality I — THE Gateway + Mock 1",
    theme: "BOD, COD, DO, hardness, turbidity + carbonate/alkalinity — the vocabulary of Water Engineering",
    whyItMatters:
      "This is THE most important day of the plan. Water Quality Parameters is the single most PYQ-dense topic and the entry ticket to Sections 4,5. Mock 1 verifies your foundation is solid.",
    topics: [
      { topicId: "chem-m2-t1", focus: "BOD/COD/TOC/DO, hardness (temp/permanent), TDS/turbidity, BOD bottle + Beer-Lambert — PYQ favorite", priority: "critical-we" },
      { topicId: "chem-m2-t4", focus: "Carbonate species (H₂CO₃/HCO₃⁻/CO₃²⁻) vs pH, alkalinity forms, phenolphthalein/total, GATE 2023 Q.14 titration", priority: "critical-we" },
    ],
    sprint: null,
    mockId: "mock-1",
    weBridge: [
      "BOD₅/COD ratio classifies wastewater treatability → biological process selection (Sec 4)",
      "Alkalinity in meq/L as CaCO₃ → lime-soda softening dose calculations",
      "DO sag curve (Streeter-Phelps) in Sec 5 is BOD kinetics + reaeration (Henry's law tomorrow)",
    ],
    objectives: [
      "Recite all primary/secondary drinking-water parameters with BIS limits",
      "Classify hardness + compute alkalinity in all 3 forms (OH⁻/CO₃²⁻/HCO₃⁻) from titration data",
      "Score ≥ 60% on Mock 1 (gate to continue)",
    ],
  },

  // ---------------- DAY 4 ----------------
  {
    day: 4,
    phase: 1,
    title: "Water Quality II — Gases, Redox & Contaminants",
    theme: "Henry's law, precipitation, redox, heavy metals — the treatment chemistry toolbox",
    whyItMatters:
      "Gas transfer (aeration), redox (disinfection, Fe/Mn removal) and precipitation (softening, heavy metals) are the three chemical workhorses of every water and wastewater plant.",
    topics: [
      { topicId: "chem-m2-t5", focus: "Henry's law both forms, K_H units, O₂/CO₂ saturation, temperature effect — GATE 2022 Q.55 + 2023 Q.50", priority: "critical-we" },
      { topicId: "chem-m2-t6", focus: "Complexation/ligands, Ksp, precipitation boundaries, pe-pH, chlorine redox", priority: "critical-we" },
      { topicId: "chem-m2-t7", focus: "As, F, Fe, Mn, N species, nitrate blue-baby — PYQ standalone set", priority: "critical-pyq" },
      { topicId: "chem-m2-t8", focus: "Pesticides/VOCs/PAHs, BOD/COD treatability, THM precursors", priority: "critical-pyq" },
    ],
    sprint: { questionCount: 30, label: "Day 4 Sprint — water chemistry heavy day" },
    weBridge: [
      "Henry's law dimensionally = gas transfer coefficient design in aeration towers (Sec 4/5)",
      "Chlorination chemistry (HOCl ⇌ H⁺ + OCl⁻) is the core of disinfection (Sec 4)",
      "Ksp → lime softening + heavy-metal hydroxide precipitation dosing",
    ],
    objectives: [
      "Use Henry's law in both directions (solubility ↔ partial pressure) with correct K_H units",
      "Decide instantly whether a precipitate forms (Q vs Ksp)",
      "Recite contaminant → health effect → treatment train (As/F/Fe/Mn/nitrate)",
    ],
  },

  // ---------------- DAY 5 (MOCK 2) ----------------
  {
    day: 5,
    phase: 1,
    title: "Organics + Atmosphere (Standalone PYQ Set) + Mock 2",
    theme: "Functional groups, atmospheric composition, OH radicals, ozone — the 6-year PYQ standalone cluster",
    whyItMatters:
      "Atmosphere + organics questions appear in nearly EVERY GATE ES paper as standalone 1-2 markers. Mock 2 confirms your water chemistry is WE-ready.",
    topics: [
      { topicId: "chem-m1-t4", focus: "Functional groups, polarity → solubility, BCF/Kow bioaccumulation logic", priority: "foundation" },
      { topicId: "chem-m4-t1", focus: "N₂/O₂/Ar/CO₂/H₂O percentages, troposphere lapse rate, residence time", priority: "critical-pyq" },
      { topicId: "chem-m4-t2", focus: "OH radical chemistry, τ = 1/(k[OH]), NOx/SOx lifetimes", priority: "critical-pyq" },
      { topicId: "chem-m4-t3", focus: "Ozone Tropospheric (NOx+VOC) vs stratospheric (Chapman, CFC) — asked 3× in 6 yrs", priority: "critical-pyq" },
      { topicId: "mb-m1-t2", focus: "3-domain, binomial, bacterial vs archaeal taxonomy (light pass)", priority: "support" },
    ],
    sprint: null,
    mockId: "mock-2",
    weBridge: [
      "Ozone = BOTH a disinfectant (Sec 4) and an air pollutant (Sec 6) — dual-tested concept",
      "VOC Henry constants → air stripping design (Sec 4 physicochemical treatment)",
      "Kow → adsorption onto activated carbon ( PAC/GAC isotherms, Sec 4)",
    ],
    objectives: [
      "Write tropospheric + stratospheric ozone formation chains from memory",
      "Compute atmospheric lifetime τ for any trace gas given k and [OH]",
      "Score ≥ 60% on Mock 2 → certified ready for Water Engineering chemistry",
    ],
  },

  // ---------------- DAY 6 ----------------
  {
    day: 6,
    phase: 1,
    title: "Kinetics, Thermodynamics + First Cells",
    theme: "Rate laws and ΔG — then the biological machine begins",
    whyItMatters:
      "First-order kinetics IS the BOD equation, disinfection Ct logic and reactor design. Thermodynamics links chemistry to microbial energetics tomorrow.",
    topics: [
      { topicId: "chem-m1-t7", focus: "Zero/first/second order, half-life, Arrhenius — BOD is FIRST-ORDER", priority: "critical-we" },
      { topicId: "chem-m1-t6", focus: "ΔG = ΔH − TΔS, ΔG° = −RT ln K, ATP analogy preview", priority: "foundation" },
      { topicId: "mb-m2-t5", focus: "Prokaryote vs eukaryote table — organelles, 70S vs 80S, size", priority: "critical-we" },
      { topicId: "mb-m2-t6", focus: "Fluid mosaic, transport (passive/active/group), proton motive force", priority: "critical-we" },
    ],
    sprint: { questionCount: 30, label: "Day 6 Sprint — kinetics + cell drills" },
    weBridge: [
      "dL/dt = −kL integrates to BODₜ = L(1−e^(−kt)) — the most used equation in Sec 4/5",
      "Chick's law (disinfection) is the same first-order form",
      "Membrane transport → nutrient uptake models in biological treatment",
    ],
    objectives: [
      "Integrate first-order rate law → exponential decay form instantly",
      "Compute half-life for any order-1 process in < 20 s",
      "Draw + label the prokaryotic cell from memory",
    ],
  },

  // ---------------- DAY 7 ----------------
  {
    day: 7,
    phase: 1,
    title: "Soil Chemistry — The Standalone PYQ Block",
    theme: "CEC, SAR, N-P-K — 6-9 guaranteed marks across 6 years of papers",
    whyItMatters:
      "Soil topics rarely connect to anything else — they are pure standalone marks. SAR alone has appeared 4× in PYQs. One focused day banks these marks forever.",
    topics: [
      { topicId: "chem-m3-t1", focus: "Humus, SOM↔SOC (×1.724), C:N ratio → mineralisation/immobilisation", priority: "critical-pyq" },
      { topicId: "chem-m3-t2", focus: "N cycle, mineralisation, nitrification 2H⁺/NH₄⁺, NH₄⁺ vs NO₃⁻ mobility", priority: "critical-pyq" },
      { topicId: "chem-m3-t3", focus: "P fixation (Fe/Al/Ca), Olsen-P, P₂O₅ ↔ P conversion", priority: "critical-pyq" },
      { topicId: "chem-m3-t4", focus: "K fixation in 2:1 clays, K₂O ↔ K conversion", priority: "critical-pyq" },
      { topicId: "chem-m3-t5", focus: "CEC computation, base saturation %, lyotropic series", priority: "critical-pyq" },
      { topicId: "chem-m3-t6", focus: "SAR formula + ESP link + gypsum requirement — asked 4× in 6 yrs", priority: "critical-pyq" },
      { topicId: "mb-m1-t4", focus: "Roles in wastewater: carbonaceous, nitrifiers, PAOs, filaments (bridge day)", priority: "critical-we" },
    ],
    sprint: { questionCount: 25, label: "Day 7 Sprint — soil PYQ drills" },
    weBridge: [
      "N-cycle (today) + nitrification stoichiometry (Day 1) = complete N-removal picture (Sec 4)",
      "P fixation chemistry explains chem-P removal (alum/iron dosing) vs bio-P (PAOs)",
      "Soil CEC ↔ ion exchange resin softening — same surface-chemistry physics",
    ],
    objectives: [
      "Compute SAR + classify water (safe < 10) + gypsum dose in < 1 min",
      "CEC + base saturation % from cation data (cmol/kg)",
      "Recite the full N cycle with all 6 microbial roles",
    ],
  },

  // ---------------- DAY 8 (MOCK 3) ----------------
  {
    day: 8,
    phase: 1,
    title: "The Microbial Cell — Complete + Mock 3 (Chemistry Full)",
    theme: "Macromolecules → envelope → AMR/quorum. Chemistry closes with a full mock.",
    whyItMatters:
      "Mock 3 (all 33 chemistry topics) closes Section 2 for life. The cell day builds the machine that runs every biological process in Water Engineering.",
    topics: [
      { topicId: "mb-m2-t1", focus: "Protein 4 levels, peptide bond, denaturation", priority: "support" },
      { topicId: "mb-m2-t2", focus: "DNA/RNA structure, base pairing, replication vs transcription vs translation", priority: "foundation" },
      { topicId: "mb-m2-t3", focus: "Phospholipid bilayer, saturated vs unsaturated → membrane fluidity", priority: "support" },
      { topicId: "mb-m2-t4", focus: "Peptidoglycan, glycocalyx, storage polysaccharides", priority: "support" },
      { topicId: "mb-m2-t7", focus: "Gram+ vs Gram− envelope, teichoic acid vs LPS — GRAM STAIN asked 3×", priority: "critical-pyq" },
      { topicId: "mb-m2-t8", focus: "LPS = endotoxin, porins, periplasm", priority: "critical-pyq" },
      { topicId: "mb-m2-t9", focus: "Capsule vs slime layer, biofilm initiation", priority: "critical-we" },
      { topicId: "mb-m2-t10", focus: "Intrinsic vs acquired resistance, efflux, β-lactamase", priority: "critical-pyq" },
      { topicId: "mb-m2-t11", focus: "AHL signal, quorum → biofilm → bioremediation", priority: "critical-we" },
    ],
    sprint: null,
    mockId: "mock-3",
    weBridge: [
      "Biofilms (glycocalyx + quorum) = trickling filter + MBBR carrier ecology (Sec 4)",
      "Gram-negative LPS = endotoxin → drinking water quality concern",
      "Antibiotic resistance genes propagate in biological treatment — ENV consequence",
    ],
    objectives: [
      "Draw Gram+ AND Gram− envelopes with all layers labeled",
      "Score ≥ 65% on Mock 3 → Section 2 CHEMISTRY COMPLETE",
      "Explain quorum sensing → biofilm → why disinfectants fail at surfaces",
    ],
  },

  // ---------------- DAY 9 ----------------
  {
    day: 9,
    phase: 1,
    title: "Metabolism — The Energy Engine",
    theme: "Glycolysis → TCA → ETC + fermentation — the biochemistry of BOD removal",
    whyItMatters:
      "Every biological treatment process (Sec 4) is microbes running these pathways on wastewater organics. Redox tower = electron acceptor choice = aerobic vs anoxic vs anaerobic DESIGN.",
    topics: [
      { topicId: "mb-m3-t1", focus: "Catabolism (energy) vs anabolism (building), ΔG direction", priority: "critical-we" },
      { topicId: "mb-m3-t2", focus: "Substrate-level vs oxidative vs photophosphorylation — ATP yields", priority: "foundation" },
      { topicId: "mb-m3-t3", focus: "Glycolysis 10 steps net: 2 ATP + 2 NADH → 2 pyruvate", priority: "critical-we" },
      { topicId: "mb-m3-t4", focus: "TCA: 3 NADH + FADH₂ + GTP per acetyl-CoA", priority: "critical-we" },
      { topicId: "mb-m3-t5", focus: "ETC complexes, O₂ final acceptor, P/O, chemiosmosis", priority: "critical-we" },
      { topicId: "mb-m3-t6", focus: "Lactic/ethanol/mixed-acid, RQ values — GATE 2023 Q.32 RQ=0.70", priority: "critical-pyq" },
      { topicId: "mb-m3-t7", focus: "NO₃⁻/SO₄²⁻/CO₂ acceptors, redox tower — denitrification basis", priority: "critical-we" },
      { topicId: "mb-m3-t8", focus: "ΔG°' bookkeeping, aerobic vs anaerobic energy yield", priority: "support" },
      { topicId: "mb-m3-t9", focus: "MM equation, Km/Vmax, competitive vs non-competitive — GATE-favorite graph", priority: "critical-pyq" },
      { topicId: "mb-m1-t3", focus: "Functional diversity: nitrifiers, methanogens, SRB (applied lens)", priority: "support" },
      { topicId: "mb-m1-t6", focus: "C/N/S/P cycles end-to-end — asked across ALL 6 papers", priority: "critical-pyq" },
    ],
    sprint: { questionCount: 35, label: "Day 9 Sprint — metabolism deep drills" },
    weBridge: [
      "BOD bottle = aerobic respiration of wastewater organics (glycolysis+TCA+ETC)",
      "Electron acceptor choice = process selector: O₂ (AS), NO₃⁻ (anoxic N-removal), CO₂ (methanogens = UASB)",
      "Michaelis-Menten saturation logic is structurally identical to Monod (tomorrow)",
    ],
    objectives: [
      "Write all 3 metabolic stages with ATP/NADH tallies from memory",
      "Order the redox tower (O₂→NO₃⁻→SO₄²⁻→CO₂) + name the microbes per level",
      "Interpret any MM plot: Km, Vmax, inhibition type",
    ],
  },

  // ---------------- DAY 10 (MOCK 4) ----------------
  {
    day: 10,
    phase: 1,
    title: "Growth, Control & Pathogens + MOCK 4 — Graduation",
    theme: "Monod, growth phases, sterilization, coliforms — the design layer of Water Engineering",
    whyItMatters:
      "Monod + growth kinetics = activated sludge design. MPN/membrane filtration = drinking water standards. Mock 4 (full syllabus) is your graduation exam to Sections 4,5.",
    topics: [
      { topicId: "mb-m4-t1", focus: "Macro/micro nutrients, growth curve 4 phases — PYQ favorite (2026 Q.53)", priority: "critical-we" },
      { topicId: "mb-m4-t2", focus: "μ = ln2/t_d, generation time computations", priority: "critical-pyq" },
      { topicId: "mb-m4-t3", focus: "Monod: μ = μmax·S/(Ks+S) — THE activated-sludge equation", priority: "critical-we" },
      { topicId: "mb-m4-t4", focus: "Selective/differential/enrichment media examples", priority: "critical-pyq" },
      { topicId: "mb-m4-t5", focus: "Batch: lag/log/stationary/death + math — GATE 2026 Q.53 = 256", priority: "critical-we" },
      { topicId: "mb-m4-t6", focus: "Chemostat: steady state, washout, D vs μ — reactor theory preview", priority: "critical-we" },
      { topicId: "mb-m4-t7", focus: "pH/temperature (psychro/meso/thermo)/aw/Carbon:nitrogen effects", priority: "support" },
      { topicId: "mb-m4-t8", focus: "Autoclave 121°C/15psi/15min, D-value/z-value — GATE 2026 Q.54 = 50", priority: "critical-pyq" },
      { topicId: "mb-m4-t9", focus: "Disinfectant classes, MIC, phenol coefficient", priority: "critical-pyq" },
      { topicId: "mb-m5-t1", focus: "Waterborne pathogens table (cholera/typhoid/dysentery/hepatitis)", priority: "critical-pyq" },
      { topicId: "mb-m5-t2", focus: "E. coli as indicator, coliform group, fecal vs total", priority: "critical-we" },
      { topicId: "mb-m5-t3", focus: "MPN 15-tube + table reading — GATE-asked 3×", priority: "critical-pyq" },
      { topicId: "mb-m5-t4", focus: "MF: 0.45 µm, CFU/100mL — GATE 2022 Q.16 = 6.4×10⁻³", priority: "critical-pyq" },
      { topicId: "mb-m1-t5", focus: "Bioremediation: in-situ vs ex-situ, bioaugmentation vs biostimulation", priority: "critical-pyq" },
    ],
    sprint: null,
    mockId: "mock-4",
    weBridge: [
      "Monod kinetics + chemostat = COMPLETE continuous biological reactor design (Sec 4)",
      "F/M ratio, MCRT, SVI — every activated-sludge number is Monod in engineering clothes",
      "MPN + membrane filtration = the coliform standard you will enforce in Sec 4 design",
      "Pass Mock 4 ≥ 70% → START WATER ENGINEERING (Fluid Mechanics) TOMORROW",
    ],
    objectives: [
      "Apply Monod at competitive speed: compute μ given S, or S given μ",
      "MPN table read + MF CFU/100 mL computations fluently",
      "Score ≥ 70% on Mock 4 → GRADUATE to Sections 4,5",
    ],
  },
];

// ============================================================
// PHASE 2 — DAYS 11-20 (Consolidation + Water Engineering begins)
// Day 11+: Fluid Mechanics starts; these app sessions are SHORT
// spaced-repetition sprints that finish the 20-sprint/4-mock cycle.
// ============================================================

const consolidationDays: FoundationDay[] = [
  {
    day: 11,
    phase: 2,
    title: "Consolidation I — Water Chemistry Lock-In",
    theme: "Mixed sprint: all water chemistry + weak concepts. Fluid Mechanics starts today!",
    whyItMatters:
      "Spaced repetition begins: today's sprint resurfaces Days 1-5 chemistry while your main energy goes to Fluid Mechanics.",
    topics: [],
    sprint: { questionCount: 30, label: "Sprint 7 — spaced repetition (chem m1+m2 weighted)" },
    weBridge: ["Fluid Mechanics uses density/viscosity — your concentration units are already second nature"],
    objectives: ["Complete sprint before starting FM study", "All water-quality parameters still instant"],
  },
  {
    day: 12,
    phase: 2,
    title: "Consolidation II — Soil + Atmosphere",
    theme: "Standalone PYQ marks maintenance + weakness targeting",
    whyItMatters: "Keeps the Day 5/7 standalone marks (soil + atmosphere + ozone) at tip-of-tongue.",
    topics: [],
    sprint: { questionCount: 30, label: "Sprint 8 — spaced repetition (soil + atmosphere + weak)" },
    weBridge: ["Atmospheric stability concepts overlap Sec 6 meteorology"],
    objectives: ["Sprint accuracy ≥ 75% on soil/atmosphere topics"],
  },
  {
    day: 13,
    phase: 2,
    title: "Consolidation III — Cell + Metabolism",
    theme: "Microbiology foundations refresh",
    whyItMatters: "Cell biology + metabolism decay fastest without review — lock them now.",
    topics: [],
    sprint: { questionCount: 30, label: "Sprint 9 — spaced repetition (microbio m2+m3 weighted)" },
    weBridge: ["Your FM fluid-statics study benefits from the discipline of daily practice"],
    objectives: ["Gram stain + redox tower still instant"],
  },
  {
    day: 14,
    phase: 2,
    title: "Consolidation IV — Growth + Pathogens",
    theme: "Monod + MPN refresh — the WE design layer",
    whyItMatters: "Monod decay = activated sludge design errors later. Refresh weekly.",
    topics: [],
    sprint: { questionCount: 35, label: "Sprint 10 — spaced repetition (microbio m4+m5 weighted)" },
    weBridge: ["Flow-through reactors (FM today) + chemostat = same steady-state math"],
    objectives: ["Monod + MPN + D-value all instant"],
  },
  {
    day: 15,
    phase: 2,
    title: "Consolidation V — Full Mixed",
    theme: "All 63 topics, weakness-weighted",
    whyItMatters: "Halfway through Phase 2 — verify no topic regressed.",
    topics: [],
    sprint: { questionCount: 35, label: "Sprint 11 — full mixed + weak-weighted" },
    weBridge: ["Mock retake option: re-attempt Mock 3 (chemistry) if any chem topic decayed"],
    objectives: ["Accuracy ≥ 75% overall"],
  },
  {
    day: 16,
    phase: 2,
    title: "Consolidation VI — PYQ-Weighted",
    theme: "Questions only from PYQ-dense topics",
    whyItMatters: "Simulates where the actual marks are.",
    topics: [],
    sprint: { questionCount: 35, label: "Sprint 12 — PYQ-weightage focus" },
    weBridge: ["Sec 5 water supply overlaps: hard water + softening asked THERE too"],
    objectives: ["PYQ-topic accuracy ≥ 80%"],
  },
  {
    day: 17,
    phase: 2,
    title: "Consolidation VII — Speed Round",
    theme: "Timed accuracy under pressure",
    whyItMatters: "GATE rewards speed — train recall under clock pressure.",
    topics: [],
    sprint: { questionCount: 40, label: "Sprint 13 — speed round (60 min)" },
    weBridge: ["Quick unit conversions are the speed backbone of Sec 4/5 numericals"],
    objectives: ["≥ 32/40 in 60 min"],
  },
  {
    day: 18,
    phase: 2,
    title: "Consolidation VIII — Weakest-Topic Repair",
    theme: "Sprint built ONLY from your tracked weak concepts",
    whyItMatters: "Targeted repair of every remaining weakness.",
    topics: [],
    sprint: { questionCount: 30, label: "Sprint 14 — weak-concepts only" },
    weBridge: ["If water-quality topics appear here, repair BEFORE Sec 4 deepens"],
    objectives: ["Weak list shrinks by half"],
  },
  {
    day: 19,
    phase: 2,
    title: "Consolidation IX — Mock-4 Retake",
    theme: "Re-attempt the full-syllabus GATE simulator",
    whyItMatters: "Measures total retention after the consolidation cycle.",
    topics: [],
    sprint: { questionCount: 35, label: "Sprint 15 — mock-4 retake warmup" },
    weBridge: ["Compare with Mock 4 score — expect +10-15% jump"],
    objectives: ["Beat your Mock 4 score"],
  },
  {
    day: 20,
    phase: 2,
    title: "GRADUATION — 20 Sprints + 4 Mocks Complete",
    theme: "Final mixed sprint — Sections 2,3 sealed for GATE",
    whyItMatters:
      "Cycle complete: 20 sprints + 4 mocks done → Sections 2,3 are permanently yours. Full energy to Water Engineering + remaining sections.",
    topics: [],
    sprint: { questionCount: 40, label: "Sprint 16-20 finale — full GATE simulation" },
    weBridge: ["From tomorrow: Sections 2,3 need only 15-min weekly maintenance sprints"],
    objectives: ["≥ 80% accuracy", "12+/15 pace confirmed for Sections 2,3"],
  },
];

export const fullPlan: FoundationDay[] = [...foundationPlan, ...consolidationDays];

// ============================================================
// Helpers
// ============================================================

export function getDay(day: number): FoundationDay | undefined {
  return fullPlan.find((d) => d.day === day);
}

export function getTopicsUpTo(day: number): string[] {
  const ids: string[] = [];
  for (const d of fullPlan) {
    if (d.day > day) break;
    for (const t of d.topics) ids.push(t.topicId);
  }
  return ids;
}

/** All Phase-1 topics in order (used by Phase-2 sprints + dashboard) */
export const phase1TopicIds: string[] = foundationPlan.flatMap((d) => d.topics.map((t) => t.topicId));

export const foundationPlanStats = {
  totalDays: fullPlan.length,
  phase1Days: foundationPlan.length,
  phase2Days: consolidationDays.length,
  totalTopics: phase1TopicIds.length,
  totalMocks: mocks.length,
  targetSprints: 20,
  criticalWeTopics: foundationPlan.flatMap((d) => d.topics).filter((t) => t.priority === "critical-we").length,
  criticalPyqTopics: foundationPlan.flatMap((d) => d.topics).filter((t) => t.priority === "critical-pyq").length,
};

/** Short-notes topic sets per day (daily short notes reading assignment) */
export function getDayShortNoteTopicIds(day: number): string[] {
  const d = getDay(day);
  if (!d) return [];
  if (d.topics.length > 0) return d.topics.map((t) => t.topicId);
  // Phase 2: rotate through all phase-1 topics by day index
  const offset = (day - 11) * 7;
  const rotated = phase1TopicIds.slice(offset, offset + 7);
  return rotated.length > 0 ? rotated : phase1TopicIds.slice(-7);
}