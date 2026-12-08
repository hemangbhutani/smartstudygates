// ============================================================
// GATE ES 2027 — Learning Blocks (Adaptive Journey)
// ============================================================
// NOT a calendar timetable. Milestone blocks that complete when
// their CHECKPOINT is met — driven by measured performance, not dates.
//
// Design contract (user-defined):
//   1. Both sections (chemistry + microbiology) are interleaved in
//      every block — never a "chemistry-only" or "micro-only" stretch.
//   2. Yield-ordered: max time on topics with max PYQ weightage that
//      also feed Sections 4-9. Low-yield topics get minimum exposure.
//   3. Roles per topic: core (focused mastery), support (lighter),
//      fasttrack (easy-but-important → quick pass), minimal
//      (low-yield → background exposure only, park candidates).
//   4. Mocks are CHECKPOINTS tied to block completion — they unlock
//      when the anchor block's core topics are attempted/mastered.
//   5. The engine (adaptive-engine.ts) makes all scheduling decisions
//      and logs them to the Decision Log.
// ============================================================

export type TopicRole = "core" | "support" | "fasttrack" | "minimal";

export interface BlockTopic {
  topicId: string;
  role: TopicRole;
  /** Exam-tuned pointer — what matters inside this topic for GATE */
  why: string;
}

export interface BlockCheckpoint {
  /** Human criterion, e.g. "Concentration numericals ≥ 70%" */
  label: string;
  /** Accuracy threshold that counts a core topic as done */
  passPct: number;
  /** Minimum answered questions before a core topic counts as done */
  minAttempts: number;
  /** Gate mock (must be passed to advance past this block) */
  mockId?: string;
}

export interface LearningBlock {
  id: string;
  title: string;
  theme: string;
  /** What "covered" means for this block */
  goal: string;
  /** Where this block sits in the big picture (soft horizon, not a date) */
  horizon: string;
  /** Water Engineering (Sections 4,5) applications unlocked by this block */
  weBridge: string[];
  topics: BlockTopic[];
  checkpoint: BlockCheckpoint;
}

export interface CheckpointMock {
  id: string;
  anchorBlockId: string;
  title: string;
  scopeLabel: string;
  description: string;
  questionCount: number;
  durationSec: number;
  scopeTopicIds: string[];
  negativeMarking: boolean;
  passPct: number;
}

// ============================================================
// THE 8 BLOCKS — both sections interleaved, yield-ordered
// ============================================================

export const learningBlocks: LearningBlock[] = [
  {
    id: "b1",
    title: "The Numerical Language",
    theme: "The mole, molarity and concentration — the grammar of every GATE ES numerical",
    goal: "You can convert mg/L ↔ molarity ↔ meq/L in your sleep and balance any treatment equation",
    horizon: "First milestone — nothing else computes until this is reflex",
    weBridge: [
      "mg/L → molarity opens EVERY water-quality calculation (hardness, DO, BOD, dose)",
      "Balanced nitrification equation is the design basis of N-removal (Sec 4)",
    ],
    topics: [
      { topicId: "chem-m1-t3", role: "core", why: "Molarity, mg/L, meq/L, ppm, activity, ionic strength — 3 PYQs, feeds ALL sections" },
      { topicId: "chem-m1-t2", role: "fasttrack", why: "Mole concept, limiting reagent, % yield — easy but the backbone of stoichiometry" },
      { topicId: "mb-m1-t1", role: "support", why: "Know your players: bacteria, archaea, fungi, protozoa, algae — 1 PYQ, sets up all of Section 3" },
      { topicId: "chem-m1-t1", role: "minimal", why: "Bonding basics — background grammar, near-zero direct PYQ weight" },
    ],
    checkpoint: { label: "Concentration numericals ≥ 70% + stoichiometry ≥ 70%", passPct: 70, minAttempts: 5 },
  },
  {
    id: "b2",
    title: "The pH Operating System",
    theme: "Acid–base equilibria + buffers — natural water is a buffer system, GATE tests it directly",
    goal: "pH/pOH, Ka/Kb/Kw and Henderson–Hasselbalch are tip-of-tongue",
    horizon: "Water chemistry begins — the WE gateway is one block away",
    weBridge: [
      "pH control governs coagulation, softening, disinfection (Sec 5)",
      "Alkalinity buffering explains why pH resists change in natural waters",
    ],
    topics: [
      { topicId: "chem-m2-t2", role: "core", why: "pH/pOH, Ka/Kb/Kw, strong vs weak, titration curves — 2 PYQs" },
      { topicId: "chem-m2-t3", role: "core", why: "Henderson–Hasselbalch + buffer capacity — the carbonate buffer's engine" },
      { topicId: "chem-m1-t5", role: "support", why: "Le Chatelier + Q vs K — the rule behind every equilibrium shift" },
      { topicId: "mb-m1-t2", role: "minimal", why: "Classification taxonomy — low yield, background familiarity only" },
      { topicId: "mb-m1-t3", role: "minimal", why: "Microbial diversity survey — low yield, background only" },
    ],
    checkpoint: { label: "pH + buffer numericals ≥ 70%", passPct: 70, minAttempts: 5 },
  },
  {
    id: "b3",
    title: "Water Quality — THE WE Gateway",
    theme: "BOD/COD/DO/hardness + carbonate/alkalinity — the vocabulary of Water Engineering",
    goal: "Every water-quality parameter, its measurement and the carbonate system at command",
    horizon: "Highest-yield cluster in the syllabus — then Mock 1 seals the gateway",
    weBridge: [
      "BOD₅/COD ratio classifies treatability → process selection (Sec 5)",
      "Alkalinity doses control coagulation and anaerobic digestion (Sec 5)",
      "Hardness math is the softening design basis (Sec 5)",
    ],
    topics: [
      { topicId: "chem-m2-t1", role: "core", why: "BOD/COD/TOC/DO, hardness, turbidity, Beer–Lambert — 5 PYQs, #1 yield topic" },
      { topicId: "chem-m2-t4", role: "core", why: "Carbonate speciation + alkalinity — 4 PYQs, coagulation/softening math" },
      { topicId: "mb-m1-t4", role: "support", why: "Who eats what in wastewater — direct Sec 5 application, 1 PYQ" },
      { topicId: "mb-m1-t6", role: "support", why: "N/C/S cycles — nitrification-denitrification chemistry preview" },
    ],
    checkpoint: { label: "Water-quality + alkalinity ≥ 70%", passPct: 70, minAttempts: 5, mockId: "mock-1" },
  },
  {
    id: "b4",
    title: "Treatment Chemistry + The Microbial Cell",
    theme: "Henry's law, precipitation, redox — and the cell that actually does the biology",
    goal: "Gas solubility, Ksp and redox balanced; prokaryotic cell structure and Gram logic clear",
    horizon: "The treatment toolbox + the biological machine, together",
    weBridge: [
      "Henry's law sizes aerators and strips VOCs (Sec 5/6)",
      "Ksp precipitation = heavy-metal removal and softening (Sec 5/7)",
      "Gram structure predicts disinfection resistance (Sec 5)",
    ],
    topics: [
      { topicId: "chem-m2-t5", role: "core", why: "Henry's law, gas solubility — 4 PYQs, aeration/stripping math" },
      { topicId: "chem-m2-t6", role: "core", why: "Complexation, precipitation, redox, Nernst — 4 PYQs" },
      { topicId: "mb-m2-t5", role: "core", why: "Prokaryote vs eukaryote structure — foundational for all Section 3" },
      { topicId: "chem-m2-t7", role: "support", why: "Inorganic contaminants, heavy metals — 1 PYQ, Sec 7 bridge" },
      { topicId: "mb-m2-t7", role: "support", why: "Cell wall + Gram stain — antibiotics, disinfection logic" },
      { topicId: "mb-m2-t2", role: "support", why: "DNA/RNA, base pairing — 2 PYQs, identification methods" },
      { topicId: "chem-m2-t8", role: "minimal", why: "Organic contaminants — low yield, one-pass familiarity" },
      { topicId: "mb-m2-t6", role: "minimal", why: "Cytoplasmic membrane — background only" },
    ],
    checkpoint: { label: "Henry + Ksp/redox + cell structure ≥ 70%", passPct: 70, minAttempts: 5 },
  },
  {
    id: "b5",
    title: "Standalone PYQ Cluster — Atmosphere & Soil",
    theme: "Guaranteed independent marks: ppmv conversions, OH radicals, ozone, SAR, CEC",
    goal: "Every standalone chemistry PYQ pattern of the last 6 years is a solved problem",
    horizon: "The independent-marks block — then Mock 2 banks those marks",
    weBridge: [
      "ppmv ↔ μg/m³ conversions are every S6 air numerical (Sec 6)",
      "SAR governs irrigation water quality (Sec 4)",
      "CEC predicts soil retention of pollutants (Sec 4/7)",
    ],
    topics: [
      { topicId: "chem-m4-t1", role: "core", why: "Atmospheric composition + ppmv conversions — 4 PYQs" },
      { topicId: "chem-m4-t3", role: "core", why: "Ozone formation chemistry — 2 PYQs, smog mechanism" },
      { topicId: "chem-m3-t6", role: "core", why: "SAR calculation + sodium hazard — 1 PYQ, Sec 4 bridge" },
      { topicId: "chem-m4-t2", role: "support", why: "Trace substance reactivity, OH radicals — 2 PYQs" },
      { topicId: "chem-m3-t5", role: "fasttrack", why: "CEC + base saturation — concept is quick, big Sec 4 payoff" },
      { topicId: "chem-m3-t1", role: "minimal", why: "Soil organic matter — low yield, familiarity pass" },
      { topicId: "chem-m3-t2", role: "minimal", why: "Soil nitrogen — low yield, one-pass" },
      { topicId: "chem-m3-t3", role: "minimal", why: "Soil phosphorus — low yield, one-pass" },
      { topicId: "chem-m3-t4", role: "minimal", why: "Soil potassium — low yield, one-pass" },
    ],
    checkpoint: { label: "Atmosphere + SAR numericals ≥ 70%", passPct: 70, minAttempts: 5, mockId: "mock-2" },
  },
  {
    id: "b6",
    title: "Metabolism — The Energy Engine",
    theme: "Glycolysis → TCA → ETC → anaerobic paths, with reaction kinetics alongside",
    goal: "You can trace a carbon atom through catabolism and compute its ATP yield — and rate laws are routine",
    horizon: "The biochemistry of BOD removal — kinetics pairs with it because Monod builds on it",
    weBridge: [
      "Redox tower + terminal e⁻ acceptors = denitrification/methanogenesis design (Sec 5)",
      "Enzyme kinetics (Km/Vmax) is BOD kinetics (Sec 5)",
      "Arrhenius rates govern every treatment reactor (Sec 5)",
    ],
    topics: [
      { topicId: "mb-m3-t3", role: "core", why: "Glycolysis/EMP — 2 PYQs, ATP accounting" },
      { topicId: "mb-m3-t7", role: "core", why: "Anaerobic respiration + redox tower — 4 PYQs, anaerobic treatment design" },
      { topicId: "mb-m3-t9", role: "core", why: "Michaelis–Menten, Km/Vmax — 2 PYQs, treatment kinetics" },
      { topicId: "chem-m1-t7", role: "core", why: "Rate laws + Arrhenius — 2 PYQs, reactor kinetics backbone" },
      { topicId: "mb-m3-t4", role: "support", why: "TCA cycle — the hub; foundational" },
      { topicId: "mb-m3-t5", role: "support", why: "ETC + terminal acceptor — 1 PYQ, aerobic treatment" },
      { topicId: "mb-m3-t2", role: "support", why: "Substrate/oxidative phosphorylation — 1 PYQ" },
      { topicId: "mb-m3-t8", role: "support", why: "Energy balances, RQ — 1 PYQ" },
      { topicId: "chem-m1-t6", role: "support", why: "ΔG°, spontaneity — 1 PYQ, treatment feasibility" },
      { topicId: "mb-m3-t6", role: "minimal", why: "Fermentation pathways — minor for GATE" },
      { topicId: "mb-m3-t1", role: "minimal", why: "Anabolism vs catabolism definitional — quick pass" },
      { topicId: "mb-m2-t1", role: "minimal", why: "Protein structure — background only" },
      { topicId: "mb-m2-t3", role: "minimal", why: "Lipids — background only" },
      { topicId: "mb-m2-t4", role: "minimal", why: "Polysaccharides — background only" },
    ],
    checkpoint: { label: "Metabolism + kinetics ≥ 70%", passPct: 70, minAttempts: 5 },
  },
  {
    id: "b7",
    title: "Growth Engineering — The Design Layer",
    theme: "Monod, doubling time, chemostats, disinfection — the layer Sec 5 designs are written in",
    goal: "Growth kinetics and microbial control are computable, not memorizable",
    horizon: "Direct design-layer mastery — then Mock 3 certifies the biology",
    weBridge: [
      "Monod + μ/X = activated-sludge and chemostat design (Sec 5)",
      "D-value + CT = disinfection reactor design (Sec 5)",
      "Doubling-time math sizes SBR cycles (Sec 5)",
    ],
    topics: [
      { topicId: "mb-m4-t1", role: "core", why: "Nutrition + growth kinetics, yield coefficient — 5 PYQs, #1 micro yield" },
      { topicId: "mb-m4-t2", role: "core", why: "μ, td, binary fission — 2 PYQs, sludge age math" },
      { topicId: "mb-m4-t3", role: "core", why: "Monod model — 1 PYQ, the Sec 5 design equation" },
      { topicId: "mb-m4-t9", role: "core", why: "Chemical control, chlorine, CT — 3 PYQs, disinfection design" },
      { topicId: "mb-m4-t5", role: "support", why: "Batch culture phases — 1 PYQ, SBR logic" },
      { topicId: "mb-m4-t6", role: "support", why: "Chemostat, μ = D — 1 PYQ, bioreactor design" },
      { topicId: "mb-m4-t4", role: "minimal", why: "Culture media types — low yield" },
      { topicId: "mb-m4-t7", role: "minimal", why: "Environmental factors — low yield" },
      { topicId: "mb-m4-t8", role: "minimal", why: "Physical control — familiarity only" },
      { topicId: "chem-m1-t4", role: "minimal", why: "Organic functional groups — quick familiarity pass" },
    ],
    checkpoint: { label: "Growth + Monod + disinfection ≥ 70%", passPct: 70, minAttempts: 5, mockId: "mock-3" },
  },
  {
    id: "b8",
    title: "Health, Water Safety & Graduation",
    theme: "Pathogens, MPN, membrane filtration — the public-health layer that seals Sections 2,3",
    goal: "All 63 topics sealed; full-syllabus mock at GATE pace = graduation to Water Engineering",
    horizon: "Final block — Mock 4 is the gate to Sections 4,5",
    weBridge: [
      "MPN + membrane filtration are the compliance tests you will design for (Sec 5)",
      "Pathogen transmission routes drive waterborne-outbreak response (Sec 5)",
    ],
    topics: [
      { topicId: "mb-m5-t1", role: "core", why: "Pathogens + transmission — 2 PYQs, public health" },
      { topicId: "mb-m5-t3", role: "core", why: "MPN + Poisson statistics — 1 PYQ, water compliance" },
      { topicId: "mb-m5-t4", role: "core", why: "Membrane filtration, CFU — 1 PYQ, water compliance" },
      { topicId: "mb-m5-t2", role: "support", why: "Indicator organisms — the why behind coliform testing" },
      { topicId: "mb-m1-t5", role: "minimal", why: "Bioremediation — familiarity pass" },
      { topicId: "mb-m2-t8", role: "minimal", why: "Outer membrane — familiarity pass" },
      { topicId: "mb-m2-t9", role: "minimal", why: "Glycocalyx — familiarity pass" },
      { topicId: "mb-m2-t10", role: "minimal", why: "AMR mechanisms — familiarity pass" },
      { topicId: "mb-m2-t11", role: "minimal", why: "Quorum sensing — familiarity pass" },
    ],
    checkpoint: { label: "Health topics ≥ 70% + Mock 4 ≥ 70%", passPct: 70, minAttempts: 5, mockId: "mock-4" },
  },
];

// ============================================================
// CHECKPOINT MOCKS — scoped by blocks, not by dates
// ============================================================

const blockTopicIds = (blockId: string): string[] => {
  const b = learningBlocks.find((x) => x.id === blockId);
  return b ? b.topics.map((t) => t.topicId) : [];
};

export const checkpointMocks: CheckpointMock[] = [
  {
    id: "mock-1",
    anchorBlockId: "b3",
    title: "Mock 1 — Gateway Checkpoint",
    scopeLabel: "Blocks 1-3: numericals, pH/buffers, water quality",
    description: "Seals the Water-Engineering gateway. Pass = every water-quality concept you need for Sections 4,5 is in place.",
    questionCount: 25,
    durationSec: 45 * 60,
    scopeTopicIds: [...blockTopicIds("b1"), ...blockTopicIds("b2"), ...blockTopicIds("b3")],
    negativeMarking: true,
    passPct: 60,
  },
  {
    id: "mock-2",
    anchorBlockId: "b5",
    title: "Mock 2 — Standalone PYQ Checkpoint",
    scopeLabel: "Block 5: atmosphere + soil, with water-chem refresh",
    description: "Banks the guaranteed standalone marks. Also keeps water quality warm — it never leaves your sprints.",
    questionCount: 25,
    durationSec: 45 * 60,
    scopeTopicIds: [...blockTopicIds("b5"), "chem-m2-t1", "chem-m2-t4", "chem-m2-t2", "chem-m2-t5"],
    negativeMarking: true,
    passPct: 60,
  },
  {
    id: "mock-3",
    anchorBlockId: "b7",
    title: "Mock 3 — Design-Layer Checkpoint",
    scopeLabel: "Blocks 6-7: metabolism, growth, Monod, disinfection",
    description: "Certifies the biology design layer — the exact equations activated-sludge and disinfection design are built on.",
    questionCount: 30,
    durationSec: 55 * 60,
    scopeTopicIds: [...blockTopicIds("b6"), ...blockTopicIds("b7")],
    negativeMarking: true,
    passPct: 65,
  },
  {
    id: "mock-4",
    anchorBlockId: "b8",
    title: "Mock 4 — Graduation (GATE Simulator)",
    scopeLabel: "All 63 topics — Sections 2 + 3 complete",
    description: "The final gate. Score ≥ 70% → Sections 2,3 are SEALED → start Water Engineering with total confidence.",
    questionCount: 35,
    durationSec: 65 * 60,
    scopeTopicIds: [],
    negativeMarking: true,
    passPct: 70,
  },
];

// ============================================================
// Helpers
// ============================================================

export function getBlock(id: string): LearningBlock | undefined {
  return learningBlocks.find((b) => b.id === id);
}

export function getNextBlock(id: string): LearningBlock | undefined {
  const i = learningBlocks.findIndex((b) => b.id === id);
  return i >= 0 && i < learningBlocks.length - 1 ? learningBlocks[i + 1] : undefined;
}

/** Every topic that appears in blocks up to and including `blockId` (in journey order) */
export function getTopicsUpToBlock(blockId: string): string[] {
  const ids: string[] = [];
  for (const b of learningBlocks) {
    for (const t of b.topics) ids.push(t.topicId);
    if (b.id === blockId) break;
  }
  return ids;
}

export function getBlockOfTopic(topicId: string): LearningBlock | undefined {
  return learningBlocks.find((b) => b.topics.some((t) => t.topicId === topicId));
}

export function getTopicRole(topicId: string): TopicRole | undefined {
  for (const b of learningBlocks) {
    const t = b.topics.find((x) => x.topicId === topicId);
    if (t) return t.role;
  }
  return undefined;
}

export function getMock(id: string): CheckpointMock | undefined {
  return checkpointMocks.find((m) => m.id === id);
}

export const journeyStats = {
  totalBlocks: learningBlocks.length,
  totalTopics: learningBlocks.reduce((s, b) => s + b.topics.length, 0),
  coreTopics: learningBlocks.reduce((s, b) => s + b.topics.filter((t) => t.role === "core").length, 0),
  minimalTopics: learningBlocks.reduce((s, b) => s + b.topics.filter((t) => t.role === "minimal").length, 0),
  totalMocks: checkpointMocks.length,
  targetSprints: 20,
};
