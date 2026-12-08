// ============================================================
// GATE ES 2027 — Environmental Microbiology Learning Objectives
// Source: Official GATE ES Learning Objectives PDF (EMBLO.pdf)
// Each module has 6 learning objectives (30 total)
// Each LO maps to specific topics + PYQ patterns
// ============================================================

export interface LearningObjective {
  /** Unique ID like "lo-m1-1" (Module 1, Objective 1) */
  id: string;
  /** Module ID */
  moduleId: string;
  /** Short title */
  title: string;
  /** Full objective text */
  description: string;
  /** Topic IDs this LO covers */
  topicIds: string[];
  /** PYQ pattern — what type of questions test this LO */
  pyqPattern: string;
  /** Numerical or conceptual */
  type: "numerical" | "conceptual" | "both";
  /** Key formulas needed (if numerical) */
  formulas?: string[];
  /** Common PYQ years that test this */
  pyqYears?: number[];
}

// ----------------------------------------------------------------
// MODULE 1: Prokaryotic & Eukaryotic Microorganisms (6 LOs)
// ----------------------------------------------------------------

const module1LOs: LearningObjective[] = [
  {
    id: "lo-m1-1",
    moduleId: "mb-m1",
    title: "Prokaryotic vs Eukaryotic + 3 Domains",
    description:
      "Contrast prokaryotic and eukaryotic cells and place all life in the three domains Bacteria, Archaea and Eukarya.",
    topicIds: ["mb-m1-t1", "mb-m2-t5"],
    pyqPattern: "MCQ — identify prokaryotic vs eukaryotic feature; match domain to characteristic",
    type: "conceptual",
    pyqYears: [2024, 2025],
  },
  {
    id: "lo-m1-2",
    moduleId: "mb-m1",
    title: "Major Microbial Groups & Defining Features",
    description:
      "Describe the major microbial groups — bacteria, archaea, fungi, algae, protozoa and viruses — and their defining features.",
    topicIds: ["mb-m1-t1"],
    pyqPattern: "MCQ/MSQ — match organism to group; identify defining feature (cell wall, nucleoid, etc.)",
    type: "conceptual",
    pyqYears: [2024],
  },
  {
    id: "lo-m1-3",
    moduleId: "mb-m1",
    title: "Classification: Binomial → 16S rRNA → Diversity Indices",
    description:
      "Explain how microbes are classified and identified, from binomial names to 16S rRNA sequencing and diversity indices.",
    topicIds: ["mb-m1-t2", "mb-m1-t3"],
    pyqPattern: "MCQ — identify correct taxonomic rank; match diversity index (Shannon/Simpson) to formula",
    type: "both",
    formulas: ["Shannon H' = -Σ(pi × ln pi)", "Simpson D = 1 - Σ(pi²)", "Evenness J = H'/ln(S)"],
  },
  {
    id: "lo-m1-4",
    moduleId: "mb-m1",
    title: "Plant-Microbe & Soil-Microbe Interactions",
    description:
      "Summarize plant-microbe and soil-microbe interactions, including nitrogen fixation and mycorrhizae in the rhizosphere.",
    topicIds: ["mb-m1-t6", "mb-m3-t7"],
    pyqPattern: "Conceptual — identify N-fixing genera (Rhizobium, Azotobacter); mycorrhizae types",
    type: "conceptual",
    pyqYears: [2024],
  },
  {
    id: "lo-m1-5",
    moduleId: "mb-m1",
    title: "Wastewater Tx, Bioremediation & Biogeochem Cycling (C, N, S)",
    description:
      "Relate microbial activity to wastewater treatment, bioremediation and the biogeochemical cycling of C, N and S.",
    topicIds: ["mb-m1-t4", "mb-m1-t5", "mb-m1-t6"],
    pyqPattern: "MSQ — match microbe to process (Nitrosomonas→nitrification, Methanogens→methanogenesis); identify bioremediation strategy",
    type: "conceptual",
    pyqYears: [2023, 2024, 2026],
  },
  {
    id: "lo-m1-6",
    moduleId: "mb-m1",
    title: "Binary Fission, S/V Ratio, Shannon Index (Quantitative)",
    description:
      "Apply the standard quantitative tools — binary-fission growth, surface-to-volume ratio and the Shannon diversity index.",
    topicIds: ["mb-m4-t2", "mb-m1-t3"],
    pyqPattern: "NAT — binary fission generations (N = N₀ × 2ⁿ); Shannon diversity calculation",
    type: "numerical",
    formulas: ["N = N₀ × 2ⁿ", "n = log₂(N/N₀)", "H' = -Σ(pi × ln pi)", "S/V = 6/d (for cube)"],
    pyqYears: [2021],
  },
];

// ----------------------------------------------------------------
// MODULE 2: Cell Chemistry & Cell Biology (6 LOs)
// ----------------------------------------------------------------

const module2LOs: LearningObjective[] = [
  {
    id: "lo-m2-1",
    moduleId: "mb-m2",
    title: "4 Biomolecule Classes + Monomers",
    description:
      "Identify the four classes of biomolecule — proteins, nucleic acids, lipids and polysaccharides — and their monomer building blocks.",
    topicIds: ["mb-m2-t1", "mb-m2-t2", "mb-m2-t3", "mb-m2-t4"],
    pyqPattern: "MCQ — match biomolecule to monomer (amino acid, nucleotide, fatty acid, monosaccharide)",
    type: "conceptual",
  },
  {
    id: "lo-m2-2",
    moduleId: "mb-m2",
    title: "Protein Structure (1°→4°) + DNA/RNA Base Pairing",
    description:
      "Describe protein structure from primary to quaternary, and the base pairing that defines DNA and RNA.",
    topicIds: ["mb-m2-t1", "mb-m2-t2"],
    pyqPattern: "MCQ — A-T (2 H-bonds) vs G-C (3 H-bonds); identify protein structure level",
    type: "conceptual",
    pyqYears: [2021, 2026],
  },
  {
    id: "lo-m2-3",
    moduleId: "mb-m2",
    title: "Bonds, Stereoisomerism & Chirality",
    description:
      "Distinguish the bonds that build and shape biomolecules, and explain stereoisomerism and chirality.",
    topicIds: ["mb-m2-t1", "mb-m2-t3"],
    pyqPattern: "MCQ — identify peptide bond, phosphodiester bond, glycosidic bond; D/L vs R/S",
    type: "conceptual",
  },
  {
    id: "lo-m2-4",
    moduleId: "mb-m2",
    title: "Cell Envelope: Membrane, Wall, Outer Membrane, Glycocalyx",
    description:
      "Map the prokaryotic and eukaryotic cell membrane, wall, outer membrane and glycocalyx — and their functions.",
    topicIds: ["mb-m2-t6", "mb-m2-t7", "mb-m2-t8", "mb-m2-t9"],
    pyqPattern: "MCQ/MSQ — Gram+ vs Gram- cell wall; LPS structure; glycocalyx function (adherence, protection)",
    type: "conceptual",
    pyqYears: [2023, 2025],
  },
  {
    id: "lo-m2-5",
    moduleId: "mb-m2",
    title: "Internal Features: Nucleoid, Endospores, Storage, Organelles",
    description:
      "Locate and describe the internal features: nucleoid or nucleus, chromosomes, endospores, storage granules, mitochondria and chloroplasts.",
    topicIds: ["mb-m2-t5"],
    pyqPattern: "MCQ — identify organelle function; prokaryotic vs eukaryotic internal structure",
    type: "conceptual",
  },
  {
    id: "lo-m2-6",
    moduleId: "mb-m2",
    title: "Peptide-Bond Water-Loss, GC-Content, MW Estimates",
    description:
      "Apply quantitative staples — peptide-bond water loss, GC-content and molecular weight estimates.",
    topicIds: ["mb-m2-t1", "mb-m2-t2"],
    pyqPattern: "NAT — peptide bond water loss (n-1 H₂O for n amino acids); GC% = (G+C)/(A+T+G+C)×100",
    type: "numerical",
    formulas: ["Water loss = (n-1) × 18 g/mol", "GC% = (G+C)/(A+T+G+C) × 100", "MW(aa avg) ≈ 110 Da"],
  },
];

// ----------------------------------------------------------------
// MODULE 3: Microbial Metabolism (6 LOs)
// ----------------------------------------------------------------

const module3LOs: LearningObjective[] = [
  {
    id: "lo-m3-1",
    moduleId: "mb-m3",
    title: "Catabolism vs Anabolism + ATP Coupling",
    description:
      "Distinguish catabolism from anabolism and explain how ATP couples them through phosphorylation.",
    topicIds: ["mb-m3-t1", "mb-m3-t2"],
    pyqPattern: "MCQ/MSQ — identify catabolic vs anabolic pathway; substrate-level vs oxidative phosphorylation",
    type: "conceptual",
    pyqYears: [2025],
  },
  {
    id: "lo-m3-2",
    moduleId: "mb-m3",
    title: "Trace Glucose: Glycolysis → TCA → ETC (ATP/NADH/FADH₂ tally)",
    description:
      "Trace glucose through glycolysis, the TCA cycle and the electron transport chain, tallying ATP, NADH and FADH₂ at each stage.",
    topicIds: ["mb-m3-t3", "mb-m3-t4", "mb-m3-t5"],
    pyqPattern: "MSQ/NAT — count net ATP, NADH, FADH₂ per glucose; identify step that yields substrate",
    type: "both",
    formulas: ["Glycolysis: net 2 ATP + 2 NADH", "TCA: 6 NADH + 2 FADH₂ + 2 ATP", "ETC: 1 NADH → 3 ATP, 1 FADH₂ → 2 ATP", "Total aerobic: 38 ATP/glucose"],
    pyqYears: [2021, 2023],
  },
  {
    id: "lo-m3-3",
    moduleId: "mb-m3",
    title: "Fermentation vs Anaerobic vs Aerobic (Acceptor + ATP Yield)",
    description:
      "Compare fermentation, anaerobic respiration and aerobic respiration by their terminal electron acceptor and ATP yield.",
    topicIds: ["mb-m3-t6", "mb-m3-t7", "mb-m3-t8"],
    pyqPattern: "MCQ/NAT — match terminal acceptor (O₂/NO₃⁻/SO₄²⁻/CO₂); ATP yield comparison (38 vs 2)",
    type: "both",
    formulas: ["Aerobic: 38 ATP (O₂ acceptor)", "Anaerobic: 2 ATP (NO₃⁻/SO₄²⁻/CO₂ acceptor)", "Fermentation: 2 ATP (organic acceptor)"],
    pyqYears: [2021, 2023],
  },
  {
    id: "lo-m3-4",
    moduleId: "mb-m3",
    title: "Redox Tower: Denitrification, Sulphate Reduction, Methanogenesis",
    description:
      "Rank the environmental electron acceptors of the redox tower and link them to denitrification, sulphate reduction and methanogenesis.",
    topicIds: ["mb-m3-t7"],
    pyqPattern: "MSQ — match acceptor to process to microbe (NO₃⁻→denitrification→Pseudomonas; CO₂→methanogenesis→Methanogens)",
    type: "conceptual",
    pyqYears: [2023, 2025, 2026],
  },
  {
    id: "lo-m3-5",
    moduleId: "mb-m3",
    title: "Michaelis-Menten + Competitive vs Non-Competitive Inhibition",
    description:
      "Apply the Michaelis-Menten equation to compute reaction velocity, and tell competitive from non-competitive inhibition.",
    topicIds: ["mb-m3-t9"],
    pyqPattern: "NAT/MCQ — calculate V₀ from Vmax, Km, [S]; identify inhibition type from Km/Vmax changes",
    type: "numerical",
    formulas: ["V₀ = Vmax·[S]/(Km+[S])", "Lineweaver-Burk: 1/V = (Km/Vmax)(1/[S]) + 1/Vmax", "Competitive: Km↑, Vmax same", "Non-competitive: Km same, Vmax↓"],
    pyqYears: [2024, 2026],
  },
  {
    id: "lo-m3-6",
    moduleId: "mb-m3",
    title: "ATP-Budget & Enzyme-Kinetics Numericals (GATE-standard)",
    description:
      "Carry out the standard ATP-budget and enzyme-kinetics calculations that recur in GATE numerical questions.",
    topicIds: ["mb-m3-t8", "mb-m3-t9"],
    pyqPattern: "NAT — ATP yield calculation; respiratory quotient; V₀ from Michaelis-Menten; Km/Vmax from Lineweaver-Burk",
    type: "numerical",
    formulas: ["RQ = CO₂ evolved / O₂ consumed", "ATP yield = (substrate-level) + (NADH × P/O) + (FADH₂ × P/O)", "P/O ratio: NADH = 3, FADH₂ = 2"],
    pyqYears: [2023, 2024],
  },
];

// ----------------------------------------------------------------
// MODULE 4: Growth & Control of Microorganisms (6 LOs)
// ----------------------------------------------------------------

const module4LOs: LearningObjective[] = [
  {
    id: "lo-m4-1",
    moduleId: "mb-m4",
    title: "Classification by Energy/Carbon Source + Nutrients",
    description:
      "Classify microbes by their energy and carbon sources and identify the macro- and micronutrients required for growth.",
    topicIds: ["mb-m4-t1"],
    pyqPattern: "MCQ — identify photo/chemo + auto/heterotroph; match nutrient to function (N→protein, P→nucleic acid)",
    type: "conceptual",
    pyqYears: [2025],
  },
  {
    id: "lo-m4-2",
    moduleId: "mb-m4",
    title: "4 Growth Phases + Log Phase = Constant μ",
    description:
      "Interpret the four phases of the bacterial growth curve and link the log phase to a constant specific growth rate.",
    topicIds: ["mb-m4-t1", "mb-m4-t5"],
    pyqPattern: "MCQ — identify phase from description; link log phase to exponential growth",
    type: "conceptual",
    pyqYears: [2025, 2026],
  },
  {
    id: "lo-m4-3",
    moduleId: "mb-m4",
    title: "Generations, μ, Doubling Time from Cell-Count Data",
    description:
      "Compute the number of generations, the specific growth rate and the doubling time from cell-count data.",
    topicIds: ["mb-m4-t2"],
    pyqPattern: "NAT — calculate n from N/N₀; calculate μ from ln(x2/x1)/Δt; calculate td = ln2/μ",
    type: "numerical",
    formulas: ["N = N₀ × 2ⁿ", "n = log₂(N/N₀)", "μ = (ln x₂ - ln x₁)/(t₂-t₁)", "td = ln 2 / μ = 0.693/μ"],
    pyqYears: [2021, 2022],
  },
  {
    id: "lo-m4-4",
    moduleId: "mb-m4",
    title: "Monod Model + Chemostat μ = D",
    description:
      "Apply Monod's model to relate growth rate to substrate concentration and use the chemostat relation μ = D.",
    topicIds: ["mb-m4-t3", "mb-m4-t6"],
    pyqPattern: "NAT — calculate μ from Monod equation; identify steady-state D = μ; washout dilution rate",
    type: "numerical",
    formulas: ["μ = μmax·S/(Ks+S)", "At steady state: μ = D", "Washout: Dc = μmax·S₀/(Ks+S₀)"],
    pyqYears: [2025],
  },
  {
    id: "lo-m4-5",
    moduleId: "mb-m4",
    title: "Batch vs Continuous + Types of Culture Media",
    description:
      "Distinguish batch from continuous culture and recognize the main types of culture media.",
    topicIds: ["mb-m4-t5", "mb-m4-t6", "mb-m4-t4"],
    pyqPattern: "MCQ — identify batch vs continuous characteristics; match media type (selective/differential/defined/complex)",
    type: "conceptual",
    pyqYears: [2026],
  },
  {
    id: "lo-m4-6",
    moduleId: "mb-m4",
    title: "Physical vs Chemical Control + Sterilization vs Disinfection",
    description:
      "Distinguish physical and chemical methods of microbial control and separate sterilization from disinfection.",
    topicIds: ["mb-m4-t8", "mb-m4-t9"],
    pyqPattern: "MCQ/NAT — identify method (heat/radiation/filtration vs phenol/alcohol/chlorine); D-value, z-value, CT concept",
    type: "both",
    formulas: ["D-value: time for 1-log reduction", "z-value: T rise for 1-log D decrease", "CT = C × t (disinfection)"],
    pyqYears: [2021, 2024, 2026],
  },
];

// ----------------------------------------------------------------
// MODULE 5: Microbiology & Health (6 LOs)
// ----------------------------------------------------------------

const module5LOs: LearningObjective[] = [
  {
    id: "lo-m5-1",
    moduleId: "mb-m5",
    title: "Waterborne Pathogens + Fecal-Oral Route",
    description:
      "Identify the major classes of waterborne pathogens and explain the fecal-oral route of transmission.",
    topicIds: ["mb-m5-t1"],
    pyqPattern: "MCQ — match pathogen to disease (Vibrio→cholera, Salmonella→typhoid, Hepatitis A→liver); identify transmission route",
    type: "conceptual",
    pyqYears: [2022, 2026],
  },
  {
    id: "lo-m5-2",
    moduleId: "mb-m5",
    title: "Why Indicators (not pathogens) + Ideal Indicator Properties",
    description:
      "Justify why indicator organisms, rather than pathogens themselves, are monitored, and list the properties of an ideal indicator.",
    topicIds: ["mb-m5-t2"],
    pyqPattern: "MCQ/MSQ — identify ideal indicator properties (present when fecal contamination, absent when none, survive longer, easy to detect)",
    type: "conceptual",
  },
  {
    id: "lo-m5-3",
    moduleId: "mb-m5",
    title: "Coliform Group: Total vs Fecal vs E. coli",
    description:
      "Explain the coliform group and distinguish total coliforms, thermo-tolerant (fecal) coliforms and E. coli.",
    topicIds: ["mb-m5-t2"],
    pyqPattern: "MCQ — match coliform type to temperature (37°C total, 44°C fecal, 44.5°C E. coli); Gram-negative lactose fermenter",
    type: "conceptual",
  },
  {
    id: "lo-m5-4",
    moduleId: "mb-m5",
    title: "MPN Method + Thomas Formula",
    description:
      "Estimate coliform density by the multiple-tube fermentation (MPN) method, applying the Thomas formula.",
    topicIds: ["mb-m5-t3"],
    pyqPattern: "NAT/MCQ — calculate MPN/100 mL from tube combination; Thomas formula; Poisson distribution basis",
    type: "numerical",
    formulas: ["MPN/100 mL = (no. positive × √(no. positive / (V × no. tubes))) × 100", "P(0) = e^(-λ) (Poisson)"],
    pyqYears: [2021],
  },
  {
    id: "lo-m5-5",
    moduleId: "mb-m5",
    title: "Membrane Filtration: CFU/100 mL",
    description:
      "Compute coliform counts from the membrane-filtration method and report results per 100 mL.",
    topicIds: ["mb-m5-t4"],
    pyqPattern: "NAT — calculate CFU/100 mL = (colonies × 100) / V_filtered; apply dilution factor",
    type: "numerical",
    formulas: ["CFU/100 mL = (colonies × 100) / V_filtered", "With dilution: × dilution factor"],
    pyqYears: [2022],
  },
  {
    id: "lo-m5-6",
    moduleId: "mb-m5",
    title: "Drinking Water Standards (IS 10500, WHO)",
    description:
      "State the drinking-water coliform standards (IS 10500, WHO) and interpret a result against them.",
    topicIds: ["mb-m5-t2", "mb-m5-t4"],
    pyqPattern: "MCQ — IS 10500: 0 coliforms/100 mL (acceptable); WHO: 0 CFU/100 mL in treated water",
    type: "conceptual",
  },
];

// ----------------------------------------------------------------
// Exports
// ----------------------------------------------------------------

export const learningObjectives: LearningObjective[] = [
  ...module1LOs,
  ...module2LOs,
  ...module3LOs,
  ...module4LOs,
  ...module5LOs,
];

export function getLOsByModule(moduleId: string): LearningObjective[] {
  return learningObjectives.filter((lo) => lo.moduleId === moduleId);
}

export function getLOsByTopic(topicId: string): LearningObjective[] {
  return learningObjectives.filter((lo) => lo.topicIds.includes(topicId));
}

export function getLOById(id: string): LearningObjective | undefined {
  return learningObjectives.find((lo) => lo.id === id);
}

export const loStats = {
  total: learningObjectives.length,
  numerical: learningObjectives.filter((lo) => lo.type === "numerical" || lo.type === "both").length,
  conceptual: learningObjectives.filter((lo) => lo.type === "conceptual").length,
  byModule: {
    "mb-m1": module1LOs.length,
    "mb-m2": module2LOs.length,
    "mb-m3": module3LOs.length,
    "mb-m4": module4LOs.length,
    "mb-m5": module5LOs.length,
  },
};
