import type { Subject, Module } from "@/lib/types";

// ============================================================
// SUBJECTS & MODULES INDEX (GATE ES 2027 Syllabus)
// Topic content lives in chemistry/ and microbiology/ folders
// ============================================================

export const subjects: Subject[] = [
  {
    id: "chemistry",
    name: "Environmental Chemistry",
    shortName: "Env Chemistry",
    description:
      "GATE ES Section 2 — Fundamentals, Water Chemistry, Soil Chemistry & Atmospheric Chemistry",
    gateSection: "Section 2",
    icon: "FlaskConical",
    color: "emerald",
    accent: "teal",
    moduleIds: ["chem-m1", "chem-m2", "chem-m3", "chem-m4"],
  },
  {
    id: "microbiology",
    name: "Environmental Microbiology",
    shortName: "Env Microbiology",
    description:
      "GATE ES Section 3 — Microorganisms, Cell Biology, Metabolism, Growth Control & Health",
    gateSection: "Section 3",
    icon: "Microscope",
    color: "cyan",
    accent: "emerald",
    moduleIds: ["mb-m1", "mb-m2", "mb-m3", "mb-m4", "mb-m5"],
  },
];

export const modules: Module[] = [
  // ---------- Environmental Chemistry ----------
  {
    id: "chem-m1",
    subjectId: "chemistry",
    title: "Fundamentals of Environmental Chemistry",
    description:
      "Chemical bonding, equations, concentration & activity, organic chemistry, equilibria, thermodynamics & kinetics",
    order: 1,
    icon: "Atom",
    topicIds: [
      "chem-m1-t1",
      "chem-m1-t2",
      "chem-m1-t3",
      "chem-m1-t4",
      "chem-m1-t5",
      "chem-m1-t6",
      "chem-m1-t7",
    ],
  },
  {
    id: "chem-m2",
    subjectId: "chemistry",
    title: "Principles of Water Chemistry",
    description:
      "Water quality parameters, acid-base equilibria, buffers, carbonate system, gas solubility, redox & contaminants",
    order: 2,
    icon: "Droplets",
    topicIds: [
      "chem-m2-t1",
      "chem-m2-t2",
      "chem-m2-t3",
      "chem-m2-t4",
      "chem-m2-t5",
      "chem-m2-t6",
      "chem-m2-t7",
      "chem-m2-t8",
    ],
  },
  {
    id: "chem-m3",
    subjectId: "chemistry",
    title: "Soil Chemistry",
    description:
      "Organic matter, N-P-K, cation exchange capacity, base saturation & sodium absorption ratio",
    order: 3,
    icon: "Sprout",
    topicIds: [
      "chem-m3-t1",
      "chem-m3-t2",
      "chem-m3-t3",
      "chem-m3-t4",
      "chem-m3-t5",
      "chem-m3-t6",
    ],
  },
  {
    id: "chem-m4",
    subjectId: "chemistry",
    title: "Atmospheric Chemistry",
    description:
      "Composition of atmosphere, reactivity of trace substances & chemistry of ozone formation",
    order: 4,
    icon: "Cloud",
    topicIds: ["chem-m4-t1", "chem-m4-t2", "chem-m4-t3"],
  },
  // ---------- Environmental Microbiology ----------
  {
    id: "mb-m1",
    subjectId: "microbiology",
    title: "Prokaryotic & Eukaryotic Microorganisms",
    description:
      "Characteristics, classification, diversity & roles in wastewater treatment, bioremediation & biogeochemical cycling",
    order: 1,
    icon: "Bacteria",
    topicIds: [
      "mb-m1-t1",
      "mb-m1-t2",
      "mb-m1-t3",
      "mb-m1-t4",
      "mb-m1-t5",
      "mb-m1-t6",
    ],
  },
  {
    id: "mb-m2",
    subjectId: "microbiology",
    title: "Cell Chemistry & Cell Biology",
    description:
      "Biomolecules, cell structure, membranes, cell wall, glycocalyx, antimicrobial resistance & quorum sensing",
    order: 2,
    icon: "Dna",
    topicIds: [
      "mb-m2-t1",
      "mb-m2-t2",
      "mb-m2-t3",
      "mb-m2-t4",
      "mb-m2-t5",
      "mb-m2-t6",
      "mb-m2-t7",
      "mb-m2-t8",
      "mb-m2-t9",
      "mb-m2-t10",
      "mb-m2-t11",
    ],
  },
  {
    id: "mb-m3",
    subjectId: "microbiology",
    title: "Microbial Metabolism",
    description:
      "Anabolism/catabolism, phosphorylation, glycolysis, TCA cycle, ETC, fermentation, anaerobic respiration & enzyme kinetics",
    order: 3,
    icon: "Zap",
    topicIds: [
      "mb-m3-t1",
      "mb-m3-t2",
      "mb-m3-t3",
      "mb-m3-t4",
      "mb-m3-t5",
      "mb-m3-t6",
      "mb-m3-t7",
      "mb-m3-t8",
      "mb-m3-t9",
    ],
  },
  {
    id: "mb-m4",
    subjectId: "microbiology",
    title: "Growth & Control of Microorganisms",
    description:
      "Nutrition, growth kinetics, Monod model, culture media, batch/continuous culture & physical/chemical control",
    order: 4,
    icon: "TrendingUp",
    topicIds: [
      "mb-m4-t1",
      "mb-m4-t2",
      "mb-m4-t3",
      "mb-m4-t4",
      "mb-m4-t5",
      "mb-m4-t6",
      "mb-m4-t7",
      "mb-m4-t8",
      "mb-m4-t9",
    ],
  },
  {
    id: "mb-m5",
    subjectId: "microbiology",
    title: "Microbiology & Health",
    description:
      "Pathogens, transmission modes, indicator organisms, MPN & membrane filtration for coliform quantification",
    order: 5,
    icon: "HeartPulse",
    topicIds: ["mb-m5-t1", "mb-m5-t2", "mb-m5-t3", "mb-m5-t4"],
  },
];

// ---------- Topic metadata (titles/summaries/tags) ----------
// Used for sidebar + search; full content in chemistry/ & microbiology/ folders

export interface TopicMeta {
  id: string;
  moduleId: string;
  subjectId: "chemistry" | "microbiology";
  title: string;
  slug: string;
  readingTime: number;
  summary: string;
  gateTags: string[];
}

export const topicMeta: TopicMeta[] = [
  // ===== Chemistry Module 1 =====
  { id: "chem-m1-t1", moduleId: "chem-m1", subjectId: "chemistry", title: "Chemical Bonding — Covalent & Ionic", slug: "chemical-bonding", readingTime: 9, summary: "Octet rule, ionic vs covalent bonding, electronegativity, polar bonds, coordinate bonds and environmental relevance.", gateTags: ["Covalent bonding", "Ionic bonding"] },
  { id: "chem-m1-t2", moduleId: "chem-m1", subjectId: "chemistry", title: "Chemical Equations & Stoichiometry", slug: "chemical-equations-stoichiometry", readingTime: 7, summary: "Balancing reactions, mole concept, limiting reagent, stoichiometric calculations in environmental reactions.", gateTags: ["Chemical equations", "Stoichiometry"] },
  { id: "chem-m1-t3", moduleId: "chem-m1", subjectId: "chemistry", title: "Concentration & Activity", slug: "concentration-activity", readingTime: 8, summary: "Molarity, molality, normality, ppm/ppb, ionic strength, activity coefficients & Debye-Hückel theory.", gateTags: ["Concentration", "Activity"] },
  { id: "chem-m1-t4", moduleId: "chem-m1", subjectId: "chemistry", title: "Structure & Chemistry of Organic Molecules", slug: "organic-molecules-chemistry", readingTime: 10, summary: "Functional groups, isomerism, polarity, key organic pollutant classes (PAHs, PCBs, dioxins, pesticides).", gateTags: ["Structure of organic molecules", "Chemistry of organic molecules"] },
  { id: "chem-m1-t5", moduleId: "chem-m1", subjectId: "chemistry", title: "Chemical Equilibria", slug: "chemical-equilibria", readingTime: 9, summary: "Kc, Kp, Ksp, Le Chatelier's principle, reaction quotient Q, factors affecting equilibrium.", gateTags: ["Chemical equilibria"] },
  { id: "chem-m1-t6", moduleId: "chem-m1", subjectId: "chemistry", title: "Thermodynamics of Chemical Reactions", slug: "thermodynamics-reactions", readingTime: 10, summary: "First/second laws, enthalpy, entropy, Gibbs free energy, ΔG = ΔH − TΔS, spontaneity & equilibrium relation.", gateTags: ["Thermodynamics of chemical reactions"] },
  { id: "chem-m1-t7", moduleId: "chem-m1", subjectId: "chemistry", title: "Kinetics of Chemical Reactions", slug: "reaction-kinetics", readingTime: 9, summary: "Rate laws, order, half-life, Arrhenius equation, activation energy, catalysis in environmental systems.", gateTags: ["Kinetics of chemical reactions"] },
  // ===== Chemistry Module 2 =====
  { id: "chem-m2-t1", moduleId: "chem-m2", subjectId: "chemistry", title: "Water Quality Parameters — Complete Masterclass", slug: "water-quality-parameters", readingTime: 32, summary: "Day-1 masterclass: units & symbols from zero, physical, chemical & biological parameters, BIS 10500 master table, lab methods & reagents, oxygen-demand family — the vocabulary of Sections 4–9.", gateTags: ["Water quality parameters", "Measurement", "BIS 10500", "BOD", "COD", "MPN"] },
  { id: "chem-m2-t2", moduleId: "chem-m2", subjectId: "chemistry", title: "Acid-Base Equilibria", slug: "acid-base-equilibria", readingTime: 9, summary: "Arrhenius/Brønsted-Lowry/Lewis acids, pH, pKa, Ka, Kw, strong/weak acids-bases, pH calculation.", gateTags: ["Acid-base equilibria"] },
  { id: "chem-m2-t3", moduleId: "chem-m2", subjectId: "chemistry", title: "Buffer Solutions", slug: "buffer-solutions", readingTime: 7, summary: "Buffer action, Henderson-Hasselbalch equation, buffer capacity, environmental buffer systems.", gateTags: ["Buffer solution"] },
  { id: "chem-m2-t4", moduleId: "chem-m2", subjectId: "chemistry", title: "Carbonate Equilibrium & Alkalinity", slug: "carbonate-equilibrium-alkalinity", readingTime: 11, summary: "CO₂-H₂CO₃-HCO₃⁻-CO₃²⁻ system, pH dependence, alkalinity forms & measurement, carbonate hardness.", gateTags: ["Carbonate equilibrium"] },
  { id: "chem-m2-t5", moduleId: "chem-m2", subjectId: "chemistry", title: "Solubility of Gases in Water", slug: "gas-solubility-water", readingTime: 7, summary: "Henry's Law, constants, temperature & salinity effects, oxygen solubility, dissolved CO₂.", gateTags: ["Solubility of gases in water"] },
  { id: "chem-m2-t6", moduleId: "chem-m2", subjectId: "chemistry", title: "Complexation, Precipitation & Redox Reactions", slug: "complexation-precipitation-redox", readingTime: 10, summary: "Coordination complexes, Kf, solubility product Ksp, pe-pH diagrams, redox reactions & Nernst equation.", gateTags: ["Complexation", "Precipitation", "Redox reactions"] },
  { id: "chem-m2-t7", moduleId: "chem-m2", subjectId: "chemistry", title: "Inorganic Contaminants in Water", slug: "inorganic-contaminants-water", readingTime: 8, summary: "Heavy metals (Pb, Hg, Cd, As, Cr), nitrates, fluoride, cyanide — sources, chemistry & speciation.", gateTags: ["Inorganic contaminants"] },
  { id: "chem-m2-t8", moduleId: "chem-m2", subjectId: "chemistry", title: "Organic Contaminants in Water", slug: "organic-contaminants-water", readingTime: 9, summary: "Pesticides, VOCs, PAHs, PCBs, phenols, surfactants, emerging contaminants (PhACs, EDCs, PFAS).", gateTags: ["Organic contaminants"] },
  // ===== Chemistry Module 3 =====
  { id: "chem-m3-t1", moduleId: "chem-m3", subjectId: "chemistry", title: "Soil Organic Matter", slug: "soil-organic-matter", readingTime: 7, summary: "Humus, humic/fulvic acids, C:N ratio, decomposition, role in nutrient & pollutant retention.", gateTags: ["Organic matter"] },
  { id: "chem-m3-t2", moduleId: "chem-m3", subjectId: "chemistry", title: "Nitrogen in Soil", slug: "soil-nitrogen", readingTime: 8, summary: "N forms, mineralization, nitrification, denitrification, fixation, N-cycle chemistry.", gateTags: ["Nitrogen"] },
  { id: "chem-m3-t3", moduleId: "chem-m3", subjectId: "chemistry", title: "Phosphorus in Soil", slug: "soil-phosphorus", readingTime: 7, summary: "Inorganic & organic P, fixation, availability, P-cycle, eutrophication link.", gateTags: ["Phosphorus"] },
  { id: "chem-m3-t4", moduleId: "chem-m3", subjectId: "chemistry", title: "Potassium in Soil", slug: "soil-potassium", readingTime: 6, summary: "K forms (solution/exchangeable/non-exchangeable), K-cycle, role in plant nutrition.", gateTags: ["Potassium"] },
  { id: "chem-m3-t5", moduleId: "chem-m3", subjectId: "chemistry", title: "Cation Exchange Capacity & Base Saturation", slug: "cec-base-saturation", readingTime: 9, summary: "CEC definition, units, clay & humus role, base saturation %, exchangeable cations.", gateTags: ["Cation exchange capacity", "Base saturation"] },
  { id: "chem-m3-t6", moduleId: "chem-m3", subjectId: "chemistry", title: "Sodium Absorption Ratio (SAR)", slug: "sodium-absorption-ratio", readingTime: 7, summary: "SAR formula, sodic soils, exchangeable sodium percentage (ESP), soil structure effects.", gateTags: ["Sodium absorption ratio"] },
  // ===== Chemistry Module 4 =====
  { id: "chem-m4-t1", moduleId: "chem-m4", subjectId: "chemistry", title: "Composition of the Atmosphere", slug: "atmosphere-composition", readingTime: 8, summary: "Major & trace gases, vertical structure (troposphere/stratosphere), residence times.", gateTags: ["Composition of atmosphere"] },
  { id: "chem-m4-t2", moduleId: "chem-m4", subjectId: "chemistry", title: "Reactivity of Trace Substances", slug: "trace-substance-reactivity", readingTime: 8, summary: "OH radicals, NOx, VOCs, radicals, photochemical smog, PAN, oxidation capacity.", gateTags: ["Reactivity of trace substances"] },
  { id: "chem-m4-t3", moduleId: "chem-m4", subjectId: "chemistry", title: "Chemistry of Ozone Formation", slug: "ozone-formation-chemistry", readingTime: 11, summary: "Chapman cycle (stratospheric), catalytic ozone destruction (Cl/NOx), tropospheric O₃ & photochemical smog.", gateTags: ["Chemistry of ozone formation"] },
  // ===== Microbiology Module 1 =====
  { id: "mb-m1-t1", moduleId: "mb-m1", subjectId: "microbiology", title: "Characteristics of Diverse Microbial Groups", slug: "microbial-groups-characteristics", readingTime: 11, summary: "Bacteria, archaea, fungi, protozoa, algae, viruses — morphology, physiology & ecological roles.", gateTags: ["Characteristics of diverse groups of microorganisms"] },
  { id: "mb-m1-t2", moduleId: "mb-m1", subjectId: "microbiology", title: "Classification of Microorganisms", slug: "microorganism-classification", readingTime: 9, summary: "Taxonomy ranks, 3-domain system (Woese), Bergey's manual, phenotypic vs molecular classification, 16S rRNA.", gateTags: ["Classification of microorganisms"] },
  { id: "mb-m1-t3", moduleId: "mb-m1", subjectId: "microbiology", title: "Microbial Diversity", slug: "microbial-diversity", readingTime: 7, summary: "Species richness/evenness, diversity indices (Shannon, Simpson), extremophiles, metagenomics.", gateTags: ["Microbial diversity"] },
  { id: "mb-m1-t4", moduleId: "mb-m1", subjectId: "microbiology", title: "Role in Wastewater Treatment", slug: "microbes-wastewater-treatment", readingTime: 9, summary: "Aerobic/anaerobic processes, activated sludge, biofilms, trickling filters, key genera (Nitrosomonas, etc.).", gateTags: ["Role in wastewater treatment"] },
  { id: "mb-m1-t5", moduleId: "mb-m1", subjectId: "microbiology", title: "Role in Bioremediation", slug: "microbes-bioremediation", readingTime: 8, summary: "Biostimulation, bioaugmentation, biodegradation of oil/heavy metals/pesticides, pathways.", gateTags: ["Role in bioremediation"] },
  { id: "mb-m1-t6", moduleId: "mb-m1", subjectId: "microbiology", title: "Role in Biogeochemical Cycling", slug: "biogeochemical-cycling", readingTime: 11, summary: "Carbon, nitrogen, sulphur & phosphorus cycles — key microbes, transformations & ecological significance.", gateTags: ["Biogeochemical cycling"] },
  // ===== Microbiology Module 2 =====
  { id: "mb-m2-t1", moduleId: "mb-m2", subjectId: "microbiology", title: "Structure of Proteins", slug: "protein-structure", readingTime: 9, summary: "Amino acids, peptide bond, primary/secondary/tertiary/quaternary structure, denaturation.", gateTags: ["Structure of proteins"] },
  { id: "mb-m2-t2", moduleId: "mb-m2", subjectId: "microbiology", title: "Nucleic Acids — DNA & RNA", slug: "nucleic-acids-dna-rna", readingTime: 9, summary: "Nucleotide structure, DNA double helix (Watson-Crick), A/B/Z forms, RNA types, base pairing.", gateTags: ["Nucleic acid (DNA & RNA)"] },
  { id: "mb-m2-t3", moduleId: "mb-m2", subjectId: "microbiology", title: "Lipids", slug: "lipids", readingTime: 7, summary: "Fatty acids, triglycerides, phospholipids, membrane lipids, glycolipids, sterols.", gateTags: ["Lipids"] },
  { id: "mb-m2-t4", moduleId: "mb-m2", subjectId: "microbiology", title: "Polysaccharides", slug: "polysaccharides", readingTime: 6, summary: "Monosaccharides → polymers, starch, glycogen, cellulose, peptidoglycan, microbial exopolysaccharides.", gateTags: ["Polysaccharides"] },
  { id: "mb-m2-t5", moduleId: "mb-m2", subjectId: "microbiology", title: "Cell Structure — Prokaryotic vs Eukaryotic", slug: "cell-structure-prokaryotic-eukaryotic", readingTime: 9, summary: "Cell theory, organelles, prokaryotic vs eukaryotic differences, plant vs animal cells.", gateTags: ["Structure of cell"] },
  { id: "mb-m2-t6", moduleId: "mb-m2", subjectId: "microbiology", title: "Cytoplasmic Membrane — Structure & Function", slug: "cytoplasmic-membrane", readingTime: 8, summary: "Fluid mosaic model, phospholipid bilayer, membrane proteins, transport, permeability, PMF.", gateTags: ["Cytoplasmic membrane"] },
  { id: "mb-m2-t7", moduleId: "mb-m2", subjectId: "microbiology", title: "Cell Wall", slug: "cell-wall", readingTime: 8, summary: "Peptidoglycan structure, Gram-positive vs Gram-negative, teichoic acid, LPS, cell wall synthesis.", gateTags: ["Cell wall"] },
  { id: "mb-m2-t8", moduleId: "mb-m2", subjectId: "microbiology", title: "Outer Membrane (Gram-Negative)", slug: "outer-membrane", readingTime: 7, summary: "LPS structure (O-antigen, core, lipid A), porins, periplasm, endotoxin activity.", gateTags: ["Outer membrane"] },
  { id: "mb-m2-t9", moduleId: "mb-m2", subjectId: "microbiology", title: "Glycocalyx", slug: "glycocalyx", readingTime: 6, summary: "Capsule vs slime layer, composition, functions — adherence, protection, biofilms.", gateTags: ["Glycocalyx"] },
  { id: "mb-m2-t10", moduleId: "mb-m2", subjectId: "microbiology", title: "Antimicrobial Resistance", slug: "antimicrobial-resistance", readingTime: 9, summary: "Intrinsic vs acquired, mechanisms (efflux, modification, target alteration), AMR genes, β-lactamases.", gateTags: ["Antimicrobial resistance"] },
  { id: "mb-m2-t11", moduleId: "mb-m2", subjectId: "microbiology", title: "Quorum Sensing", slug: "quorum-sensing", readingTime: 8, summary: "Autoinducers (AHL, AI-2), LuxI/LuxR, biofilm formation, virulence regulation, applications.", gateTags: ["Quorum sensing"] },
  // ===== Microbiology Module 3 =====
  { id: "mb-m3-t1", moduleId: "mb-m3", subjectId: "microbiology", title: "Anabolism & Catabolism", slug: "anabolism-catabolism", readingTime: 7, summary: "Metabolism overview, anabolic vs catabolic pathways, energy coupling, ATP role.", gateTags: ["Anabolism and catabolism"] },
  { id: "mb-m3-t2", moduleId: "mb-m3", subjectId: "microbiology", title: "Phosphorylation", slug: "phosphorylation-types", readingTime: 8, summary: "Substrate-level, oxidative & photophosphorylation; ATP synthesis, PMF, chemiosmosis.", gateTags: ["Phosphorylation"] },
  { id: "mb-m3-t3", moduleId: "mb-m3", subjectId: "microbiology", title: "Glycolysis (EMP Pathway)", slug: "glycolysis", readingTime: 10, summary: "10-step pathway, net ATP/NADH yield, regulation, alternate pathways (ED, pentose phosphate).", gateTags: ["Glycolysis"] },
  { id: "mb-m3-t4", moduleId: "mb-m3", subjectId: "microbiology", title: "TCA Cycle (Krebs Cycle)", slug: "tca-cycle", readingTime: 10, summary: "8 steps, acetyl-CoA entry, CO₂ & NADH/FADH₂ yield, amphibolic role, anaplerotic reactions.", gateTags: ["TCA cycle"] },
  { id: "mb-m3-t5", moduleId: "mb-m3", subjectId: "microbiology", title: "Electron Transport Chain", slug: "electron-transport-chain", readingTime: 10, summary: "Complex I-IV, ATP synthase, proton motive force, oxidative phosphorylation, P/O ratio.", gateTags: ["Electron transport chain"] },
  { id: "mb-m3-t6", moduleId: "mb-m3", subjectId: "microbiology", title: "Fermentation", slug: "fermentation", readingTime: 8, summary: "Alcoholic, lactic, mixed-acid, butanol fermentation; substrate-level phosphorylation, applications.", gateTags: ["Fermentation"] },
  { id: "mb-m3-t7", moduleId: "mb-m3", subjectId: "microbiology", title: "Anaerobic Respiration", slug: "anaerobic-respiration", readingTime: 8, summary: "Alternative electron acceptors (NO₃⁻, SO₄²⁻, CO₂), denitrification, methanogenesis, sulfate reduction.", gateTags: ["Anaerobic respiration"] },
  { id: "mb-m3-t8", moduleId: "mb-m3", subjectId: "microbiology", title: "Energy Balances", slug: "energy-balances", readingTime: 7, summary: "ATP/glucose yield comparisons, aerobic (38) vs anaerobic (2), efficiency calculations.", gateTags: ["Energy balances"] },
  { id: "mb-m3-t9", moduleId: "mb-m3", subjectId: "microbiology", title: "Enzymes & Enzyme Kinetics", slug: "enzyme-kinetics", readingTime: 10, summary: "Enzyme classes, Michaelis-Menten, Lineweaver-Burk, Km/Vmax, inhibition types, factors.", gateTags: ["Enzymes", "Enzyme kinetics"] },
  // ===== Microbiology Module 4 =====
  { id: "mb-m4-t1", moduleId: "mb-m4", subjectId: "microbiology", title: "Bacterial Nutrition & Growth", slug: "bacterial-nutrition-growth", readingTime: 8, summary: "Nutritional classification (C/energy/electron), macronutrients/micronutrients, growth phases.", gateTags: ["Bacterial nutrition and growth"] },
  { id: "mb-m4-t2", moduleId: "mb-m4", subjectId: "microbiology", title: "Specific Growth Rate & Doubling Time", slug: "specific-growth-rate-doubling-time", readingTime: 7, summary: "μ = (ln x2 − ln x1)/(t2−t1), td = ln2/μ, exponential growth, yield coefficient Y.", gateTags: ["Specific growth rate", "Doubling time"] },
  { id: "mb-m4-t3", moduleId: "mb-m4", subjectId: "microbiology", title: "Monod's Model", slug: "monod-model", readingTime: 8, summary: "Monod equation μ = μmax·S/(Ks+S), Ks significance, application in bioreactors & wastewater.", gateTags: ["Monod's model"] },
  { id: "mb-m4-t4", moduleId: "mb-m4", subjectId: "microbiology", title: "Types of Culture Media", slug: "culture-media-types", readingTime: 8, summary: "Classification by composition (complex/defined), physical state (liquid/solid), function (selective/differential).", gateTags: ["Types of culture media"] },
  { id: "mb-m4-t5", moduleId: "mb-m4", subjectId: "microbiology", title: "Batch Culture", slug: "batch-culture", readingTime: 7, summary: "Closed system, 4 growth phases (lag/log/stationary/death), growth kinetics, applications.", gateTags: ["Batch culture"] },
  { id: "mb-m4-t6", moduleId: "mb-m4", subjectId: "microbiology", title: "Continuous Culture (Chemostat)", slug: "continuous-culture-chemostat", readingTime: 9, summary: "Chemostat theory, D vs μ, washout dilution rate, steady state, applications in research/industry.", gateTags: ["Continuous culture"] },
  { id: "mb-m4-t7", moduleId: "mb-m4", subjectId: "microbiology", title: "Effects of Environmental Factors on Growth", slug: "environmental-factors-growth", readingTime: 8, summary: "Temperature (psychrophile-thermophile), pH, osmotic pressure, O₂ (aerobe/anaerobe), radiation effects.", gateTags: ["Effects of environmental factors on growth"] },
  { id: "mb-m4-t8", moduleId: "mb-m4", subjectId: "microbiology", title: "Control of Microbes — Physical Methods", slug: "physical-control-microbes", readingTime: 9, summary: "Heat (moist/dry), pasteurization, tyndallization, radiation (UV/γ), filtration, low-temperature preservation.", gateTags: ["Control using physical methods"] },
  { id: "mb-m4-t9", moduleId: "mb-m4", subjectId: "microbiology", title: "Control of Microbes — Chemical Methods", slug: "chemical-control-microbes", readingTime: 9, summary: "Disinfectants (phenols, alcohols, halogens, aldehydes), D-value, Z-value, CT concept, modes of action.", gateTags: ["Control using chemical methods"] },
  // ===== Microbiology Module 5 =====
  { id: "mb-m5-t1", moduleId: "mb-m5", subjectId: "microbiology", title: "Pathogens & Modes of Transmission", slug: "pathogens-transmission", readingTime: 9, summary: "Bacterial/viral/parasitic pathogens in water, transmission routes, waterborne diseases, ID50.", gateTags: ["Pathogens", "Modes of transmission"] },
  { id: "mb-m5-t2", moduleId: "mb-m5", subjectId: "microbiology", title: "Indicator Organisms", slug: "indicator-organisms", readingTime: 8, summary: "Total coliforms, faecal coliforms, E. coli, enterococci — criteria, advantages & limitations.", gateTags: ["Indicator organisms"] },
  { id: "mb-m5-t3", moduleId: "mb-m5", subjectId: "microbiology", title: "MPN Technique for Coliform Quantification", slug: "mpn-technique", readingTime: 9, summary: "MPN principle, presumptive/confirmed/completed tests, MPN tables, statistical basis, advantages.", gateTags: ["Quantification of coliforms using MPN"] },
  { id: "mb-m5-t4", moduleId: "mb-m5", subjectId: "microbiology", title: "Membrane Filtration Technique", slug: "membrane-filtration-technique", readingTime: 8, summary: "MF principle, 0.45 μm filter, m-Endo agar, MF calculations (CFU/100 mL), comparison with MPN.", gateTags: ["Membrane filtration techniques"] },
];

// ---------- Helper selectors ----------

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

export function getModulesBySubject(subjectId: string): Module[] {
  return modules
    .filter((m) => m.subjectId === subjectId)
    .sort((a, b) => a.order - b.order);
}

export function getModule(id: string): Module | undefined {
  return modules.find((m) => m.id === id);
}

export function getTopicMeta(id: string): TopicMeta | undefined {
  return topicMeta.find((t) => t.id === id);
}

export function getTopicsByModule(moduleId: string): TopicMeta[] {
  return topicMeta.filter((t) => t.moduleId === moduleId);
}

export function getTopicMetaBySubject(subjectId: string): TopicMeta[] {
  return topicMeta.filter((t) => t.subjectId === subjectId);
}

export const totalTopics = topicMeta.length;
export const totalModules = modules.length;