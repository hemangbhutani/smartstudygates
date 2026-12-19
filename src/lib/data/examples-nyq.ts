// ============================================================
// Examples & Predicted Next-Year Questions (NYQs)
// For Environmental Microbiology topics
// ============================================================
// Generated using:
//   - Actual GATE PYQ patterns (2021-2026)
//   - Learning Objectives from official GATE ES PDF (EMBLO.pdf)
//   - NPTEL Applied course lecture descriptions
//   - In-app Notes content depth
//   - Syllabus relevance filter (in-syllabus only)
//
// Each topic gets:
//   - Worked Example (with full solution)
//   - Predicted NYQ (Next Year Question — what GATE might ask next)
// ============================================================

export interface WorkedExample {
  id: string;
  topicId: string;
  type: "example" | "nyq";
  /** "Example" or "Predicted NYQ 2027" */
  label: string;
  /** What PYQ inspired this question */
  inspiredBy: string;
  /** Which Learning Objective it tests */
  loId: string;
  difficulty: "easy" | "medium" | "hard";
  questionType: "MCQ" | "MSQ" | "NAT";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  /** Key formula needed */
  formula?: string;
  /** Why this is likely to be asked */
  rationale: string;
}

// ----------------------------------------------------------------
// Examples + NYQs by topic (microbiology only)
// ----------------------------------------------------------------

export const examplesAndNYQs: WorkedExample[] = [
  // ===== mb-m1-t1 Characteristics of Diverse Microbial Groups =====
  {
    id: "ex-m1t1-1",
    topicId: "mb-m1-t1",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2024 Q.14 (microbial group identification)",
    loId: "lo-m1-2",
    difficulty: "easy",
    questionType: "MCQ",
    question:
      "Which of the following microorganisms lacks a true nucleus but possesses a cell wall made of pseudopeptidoglycan?",
    options: [
      "(A) Bacteria",
      "(B) Archaea",
      "(C) Fungi",
      "(D) Protozoa",
    ],
    correctAnswer: "(B)",
    explanation:
      "Archaea are prokaryotic (no true nucleus) but their cell walls contain pseudopeptidoglycan (not peptidoglycan like bacteria, not chitin like fungi, not cellulose like some algae). Archaea form the third domain of life (Woese).",
    rationale:
      "Tests the distinction between Bacteria and Archaea — a recurring GATE pattern. The keyword 'pseudopeptidoglycan' uniquely identifies Archaea.",
  },
  {
    id: "nyq-m1t1-1",
    topicId: "mb-m1-t1",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2024 Q.14 + 2025 Q.38 (LO 1.1 — 3 domains)",
    loId: "lo-m1-1",
    difficulty: "medium",
    questionType: "MSQ",
    question:
      "Which of the following statements correctly distinguish Archaea from Bacteria?",
    options: [
      "(A) Archaea have ether-linked membrane lipids; Bacteria have ester-linked",
      "(B) Archaea contain pseudopeptidoglycan in cell wall; Bacteria have peptidoglycan",
      "(C) Archaea are always extremophiles; Bacteria are never extremophiles",
      "(D) Archaea have histones; Bacteria lack histones",
    ],
    correctAnswer: "(A), (B), (D)",
    explanation:
      "(A) True — Archaea use ether-bonded isoprenoid chains (more thermostable). (B) True — pseudopeptidoglycan vs peptidoglycan. (C) False — many archaea are mesophiles; some bacteria are extremophiles (Thermus). (D) True — Archaea have histone-like proteins wrapping DNA; bacteria do not.",
    rationale:
      "GATE 2024 + 2025 tested domain-level differences. A multi-select version is the natural next-step question. LO 1.1 explicitly requires contrasting prokaryotic groups and placing life in 3 domains.",
  },

  // ===== mb-m1-t2 Classification =====
  {
    id: "ex-m1t2-1",
    topicId: "mb-m1-t2",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2025 Q.38 (anabolism/catabolism — classification-adjacent)",
    loId: "lo-m1-3",
    difficulty: "medium",
    questionType: "MCQ",
    question:
      "The 16S rRNA gene is widely used for bacterial phylogenetic classification because:",
    options: [
      "(A) It mutates very rapidly, allowing fine distinction between strains",
      "(B) It is highly conserved with hypervariable regions, allowing both deep and shallow phylogeny",
      "(C) It is present only in pathogenic bacteria",
      "(D) It codes for an essential metabolic enzyme",
    ],
    correctAnswer: "(B)",
    explanation:
      "16S rRNA has conserved regions (for universal primers) and 9 hypervariable regions (V1-V9) that allow species-level discrimination. It is universally present in all prokaryotes, functionally constant, and not subject to horizontal gene transfer — ideal phylogenetic marker. Carl Woese used it to define the 3 domains.",
    rationale:
      "LO 1.3 explicitly requires '16S rRNA sequencing'. GATE has not asked this directly yet but it's a high-probability NYQ given the LO emphasis.",
  },

  // ===== mb-m1-t3 Microbial Diversity =====
  {
    id: "nyq-m1t3-1",
    topicId: "mb-m1-t3",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "LO 1.6 (Shannon diversity index — quantitative)",
    loId: "lo-m1-6",
    difficulty: "hard",
    questionType: "NAT",
    question:
      "A soil sample has 3 species with the following abundances: Species A = 50, Species B = 30, Species C = 20 (total = 100 individuals). Calculate the Shannon diversity index H' (rounded to 2 decimal places). [Use ln (natural log)]",
    correctAnswer: "1.03",
    explanation:
      "Proportions: pA = 0.50, pB = 0.30, pC = 0.20. H' = -Σ(pi × ln pi) = -(0.50×ln0.50 + 0.30×ln0.30 + 0.20×ln0.20) = -(0.50×(-0.693) + 0.30×(-1.204) + 0.20×(-1.609)) = -(-0.347 - 0.361 - 0.322) = 1.03.",
    formula: "H' = -Σ(pi × ln pi)",
    rationale:
      "LO 1.6 explicitly lists 'Shannon diversity index' as a required quantitative tool. GATE has not yet asked a Shannon calculation in microbiology — high-probability NAT for 2027.",
  },

  // ===== mb-m1-t4 Wastewater Treatment =====
  {
    id: "ex-m1t4-1",
    topicId: "mb-m1-t4",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2024 Q.17 (role in wastewater — conceptual)",
    loId: "lo-m1-5",
    difficulty: "medium",
    questionType: "MSQ",
    question:
      "Which of the following microbial genera play a key role in the nitrification step of wastewater treatment?",
    options: [
      "(A) Nitrosomonas",
      "(B) Nitrobacter",
      "(C) Pseudomonas",
      "(D) Methanogens",
    ],
    correctAnswer: "(A), (B)",
    explanation:
      "Nitrification is a two-step oxidation: (1) NH₄⁺ → NO₂⁻ by Nitrosomonas (ammonia-oxidizing bacteria, AOB); (2) NO₂⁻ → NO₃⁻ by Nitrobacter (nitrite-oxidizing bacteria, NOB). Pseudomonas denitrifies (NO₃⁻ → N₂). Methanogens produce CH₄ in anaerobic digesters.",
    rationale:
      "LO 1.5 requires 'wastewater treatment ... biogeochemical cycling'. Matching microbe-to-process is a recurring GATE pattern. MSQ form is the likely next ask.",
  },

  // ===== mb-m1-t5 Bioremediation =====
  {
    id: "nyq-m1t5-1",
    topicId: "mb-m1-t5",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2024 Q.16 + LO 1.5 (bioremediation strategies)",
    loId: "lo-m1-5",
    difficulty: "medium",
    questionType: "MCQ",
    question:
      "Addition of nitrogen and phosphorus fertilizers to an oil-contaminated soil to stimulate indigenous microbial degradation of hydrocarbons is an example of:",
    options: [
      "(A) Bioaugmentation",
      "(B) Biostimulation",
      "(C) Bioventing",
      "(D) Composting",
    ],
    correctAnswer: "(B)",
    explanation:
      "Biostimulation = adding nutrients (N, P, O₂) to enhance EXISTING microbial populations. Bioaugmentation = adding EXTERNAL microbes. Bioventing = injecting air. Composting = mixing with organic matter. The key distinction: biostimulation enhances what's already there.",
    rationale:
      "Bioremediation terminology (biostimulation vs bioaugmentation) is a classic GATE MCQ pattern. LO 1.5 explicitly includes 'bioremediation' as required content. Highly likely to recur.",
  },

  // ===== mb-m1-t6 Biogeochemical Cycling =====
  {
    id: "ex-m1t6-1",
    topicId: "mb-m1-t6",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2024 Q.16 (biogeochem microbe matching)",
    loId: "lo-m1-5",
    difficulty: "easy",
    questionType: "MCQ",
    question:
      "Which microbial group is responsible for the conversion of sulphate (SO₄²⁻) to hydrogen sulphide (H₂S) under anaerobic conditions?",
    options: [
      "(A) Nitrifying bacteria",
      "(B) Sulphate-reducing bacteria (SRB)",
      "(C) Methanogens",
      "(D) Sulphur-oxidizing bacteria",
    ],
    correctAnswer: "(B)",
    explanation:
      "Sulphate-reducing bacteria (e.g., Desulfovibrio) use SO₄²⁻ as terminal electron acceptor in anaerobic respiration, reducing it to H₂S. This is the sulphur-cycle reduction step. Sulphur-oxidizing bacteria (Thiobacillus) do the reverse.",
    rationale:
      "LO 1.5 requires 'biogeochemical cycling of C, N and S'. The S-cycle is less tested than N-cycle — GATE may ask it as a fresh angle. Direct microbe-to-process matching.",
  },

  // ===== mb-m2-t2 Nucleic Acids (DNA/RNA) =====
  {
    id: "ex-m2t2-1",
    topicId: "mb-m2-t2",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.18 (base pairing) + GATE 2026 Q.38 (DNA structure)",
    loId: "lo-m2-2",
    difficulty: "easy",
    questionType: "MCQ",
    question:
      "In the Watson-Crick double helix, which base pair is connected by three hydrogen bonds?",
    options: [
      "(A) Adenine – Thymine",
      "(B) Guanine – Cytosine",
      "(C) Adenine – Uracil",
      "(D) Guanine – Thymine",
    ],
    correctAnswer: "(B)",
    explanation:
      "A-T pair has 2 hydrogen bonds (weaker). G-C pair has 3 hydrogen bonds (stronger). This is why GC-rich DNA has higher melting temperature (Tm). G-C content correlates with DNA stability — a key LO 2.6 quantitative concept.",
    rationale:
      "Direct LO 2.2 (base pairing). GATE asked this in 2021 and 2026 — recurring pattern. Worth one more appearance as a quick MCQ.",
  },

  // ===== mb-m2-t6 Cytoplasmic Membrane =====
  {
    id: "nyq-m2t6-1",
    topicId: "mb-m2-t6",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "LO 2.4 (membrane function) — not yet asked directly",
    loId: "lo-m2-4",
    difficulty: "medium",
    questionType: "MCQ",
    question:
      "The fluid mosaic model of the cytoplasmic membrane describes it as:",
    options: [
      "(A) A rigid protein shell surrounding a static lipid layer",
      "(B) A phospholipid bilayer with embedded proteins that can diffuse laterally",
      "(C) A single layer of phospholipids with proteins on the exterior only",
      "(D) A polysaccharide matrix with cholesterol insertions",
    ],
    correctAnswer: "(B)",
    explanation:
      "Singer & Nicolson's fluid mosaic model (1972): phospholipid bilayer is the fluid matrix, proteins float in it and can move laterally (lateral diffusion). Membrane is asymmetric — different lipids/proteins on inner vs outer leaflet. Cholesterol modulates fluidity in eukaryotes.",
    rationale:
      "LO 2.4 requires mapping the cytoplasmic membrane + its function. GATE has NOT asked the fluid mosaic model directly in microbiology — high-probability NYQ given the LO emphasis on membrane function.",
  },

  // ===== mb-m2-t7 Cell Wall =====
  {
    id: "ex-m2t7-1",
    topicId: "mb-m2-t7",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2023 Q.17 + 2025 Q.26 (Gram+ vs Gram-)",
    loId: "lo-m2-4",
    difficulty: "medium",
    questionType: "MSQ",
    question:
      "Which of the following components are present in the cell wall of Gram-negative bacteria but absent in Gram-positive bacteria?",
    options: [
      "(A) Thick peptidoglycan layer (20-80 nm)",
      "(B) Lipopolysaccharide (LPS)",
      "(C) Outer membrane",
      "(D) Teichoic acid",
    ],
    correctAnswer: "(B), (C)",
    explanation:
      "Gram-negative: thin peptidoglycan (2-7 nm) + outer membrane containing LPS (endotoxin). Gram-positive: thick peptidoglycan (20-80 nm) + teichoic acids, NO outer membrane, NO LPS. Teichoic acid is Gram+ specific.",
    rationale:
      "LO 2.4 requires distinguishing cell envelope layers. Gram staining distinction is GATE's most-tested microbiology concept (2023, 2025). MSQ format tests depth of knowledge.",
  },

  // ===== mb-m3-t3 Glycolysis =====
  {
    id: "ex-m3t3-1",
    topicId: "mb-m3-t3",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.38 (glycolysis — MSQ)",
    loId: "lo-m3-2",
    difficulty: "medium",
    questionType: "MSQ",
    question:
      "Which of the following are correct about glycolysis (EMP pathway)?",
    options: [
      "(A) Net gain of 2 ATP per glucose (substrate-level phosphorylation)",
      "(B) End product is pyruvate under aerobic conditions",
      "(C) First phase includes phosphorylation of glucose (investment of 2 ATP)",
      "(D) Net gain of 2 NADH per glucose",
    ],
    correctAnswer: "(A), (B), (C), (D)",
    explanation:
      "Glycolysis: glucose → 2 pyruvate. Investment phase uses 2 ATP (glucose → F1,6BP). Payoff phase yields 4 ATP + 2 NADH (net 2 ATP + 2 NADH). All 4 statements are correct. ΔG° is negative (exergonic).",
    rationale:
      "Direct LO 3.2 (trace glucose + tally ATP/NADH). GATE 2021 asked this exact pattern — recurring. All-correct MSQ is GATE's favourite trap.",
  },

  // ===== mb-m3-t7 Anaerobic Respiration =====
  {
    id: "nyq-m3t7-1",
    topicId: "mb-m3-t7",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2023 Q.17, 2025 Q.26, 2026 Q.43 (4 PYQs on anaerobic!)",
    loId: "lo-m3-4",
    difficulty: "medium",
    questionType: "MCQ",
    question:
      "In the absence of oxygen, which of the following is the correct sequence of terminal electron acceptors in anaerobic respiration, ordered by decreasing redox potential (most energy → least energy)?",
    options: [
      "(A) CO₂ → NO₃⁻ → SO₄²⁻ → O₂",
      "(B) NO₃⁻ → SO₄²⁻ → CO₂",
      "(C) SO₄²⁻ → CO₂ → NO₃⁻",
      "(D) CO₂ → SO₄²⁻ → NO₃⁻",
    ],
    correctAnswer: "(B)",
    explanation:
      "Redox tower (E°'): NO₃⁻/N₂ = +0.74 V (denitrification) > SO₄²⁻/H₂S = -0.22 V (sulphate reduction) > CO₂/CH₄ = -0.24 V (methanogenesis). Higher E°' → more energy → used first. Order follows thermodynamic favorability.",
    rationale:
      "LO 3.4 requires ranking the redox tower + linking to processes. GATE asked anaerobic respiration 4 times (2021, 2023, 2025, 2026) — highest PYQ-density topic. A ranking question is the natural untested angle.",
  },

  // ===== mb-m3-t8 Energy Balances (numerical) =====
  {
    id: "nyq-m3t8-1",
    topicId: "mb-m3-t8",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2023 Q.32 (RQ calculation — 1 numerical PYQ already)",
    loId: "lo-m3-6",
    difficulty: "hard",
    questionType: "NAT",
    question:
      "Calculate the theoretical ATP yield per mole of glucose during complete aerobic oxidation, assuming P/O ratios of 2.5 for NADH and 1.5 for FADH₂ (modern accepted values, not the classic 3/2).",
    correctAnswer: "30",
    explanation:
      "Per glucose: 2 ATP (glycolysis, substrate-level) + 2 GTP (TCA, substrate-level) + 10 NADH (2 glycolytic + 2 PDH + 6 TCA) × 2.5 = 25 ATP + 2 FADH₂ (TCA) × 1.5 = 3 ATP. Total = 2 + 2 + 25 + 3 = 32... but with the modern shuttle cost (cytoplasmic NADH entering mitochondria via glycerol-phosphate shuttle costs 1 ATP per NADH × 2 = 2 ATP). Net = 32 - 2 = 30 ATP.",
    formula: "ATP = substrate-level + NADH×2.5 + FADH₂×1.5 - shuttle cost",
    rationale:
      "LO 3.6 explicitly requires 'ATP-budget calculations that recur in GATE'. 2023 Q.32 tested RQ. The ATP-yield calculation is the most natural follow-up numerical. Classic answer (38) is now considered outdated — modern answer (30-32) is the new GATE standard.",
  },

  // ===== mb-m3-t9 Enzyme Kinetics (numerical) =====
  {
    id: "nyq-m3t9-1",
    topicId: "mb-m3-t9",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2024 Q.43 + 2026 Q.17 (enzyme kinetics — 2 PYQs)",
    loId: "lo-m3-5",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "An enzyme-catalyzed reaction has Vmax = 50 µmol·L⁻¹·min⁻¹ and Km = 4 mM. Calculate the initial velocity V₀ (in µmol·L⁻¹·min⁻¹) when the substrate concentration [S] = 16 mM.",
    correctAnswer: "40",
    explanation:
      "Michaelis-Menten: V₀ = Vmax × [S] / (Km + [S]) = 50 × 16 / (4 + 16) = 50 × 16/20 = 50 × 0.8 = 40 µmol·L⁻¹·min⁻¹.",
    formula: "V₀ = Vmax × [S] / (Km + [S])",
    rationale:
      "LO 3.5 explicitly requires 'apply Michaelis-Menten to compute reaction velocity'. GATE 2024 + 2026 asked enzyme kinetics — recurring numerical. Direct V₀ calculation is the most likely 2027 form.",
  },

  // ===== mb-m4-t1 Bacterial Growth (numerical — 3 PYQs!) =====
  {
    id: "ex-m4t1-1",
    topicId: "mb-m4-t1",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2024 Q.53 + 2025 Q.51 (yield coefficient — 2 PYQs)",
    loId: "lo-m4-1",
    difficulty: "hard",
    questionType: "NAT",
    question:
      "A chemostat is operated with dilution rate D = 0.2 h⁻¹. The feed substrate S₀ = 200 mg/L, with Monod constants μmax = 0.4 h⁻¹, Ks = 20 mg/L, and yield coefficient Y = 0.5 g biomass/g substrate. Calculate the effluent substrate concentration S (in mg/L) at steady state.",
    correctAnswer: "20",
    explanation:
      "At steady state: μ = D = 0.2 h⁻¹. Monod: μ = μmax·S/(Ks+S) → 0.2 = 0.4·S/(20+S). Solve: 0.2(20+S) = 0.4S → 4 + 0.2S = 0.4S → 4 = 0.2S → S = 20 mg/L. (Note: this equals Ks when D = μmax/2.)",
    formula: "μ = D at steady state; μ = μmax·S/(Ks+S); solve for S",
    rationale:
      "LO 4.4 explicitly requires 'use the chemostat relation μ = D'. mb-m4-t1 has 3 numerical PYQs (highest yield). A steady-state substrate calculation combining Monod + chemostat is the most sophisticated form GATE could ask.",
  },

  // ===== mb-m4-t2 Specific Growth Rate & Doubling Time (numerical) =====
  {
    id: "ex-m4t2-1",
    topicId: "mb-m4-t2",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.24 (binary fission — 1 numerical PYQ)",
    loId: "lo-m4-3",
    difficulty: "easy",
    questionType: "NAT",
    question:
      "A bacterial population grows from 2×10⁵ cells/mL to 1.28×10⁷ cells/mL in 4 hours. Calculate the number of generations n (integer answer).",
    correctAnswer: "6",
    explanation:
      "N = N₀ × 2ⁿ → N/N₀ = 2ⁿ → 1.28×10⁷ / 2×10⁵ = 64 = 2⁶ → n = 6 generations. Check: 2 → 4 → 8 → 16 → 32 → 64 → 128 (×10⁵). 6 doublings in 4 hours → td = 4/6 = 0.67 h = 40 min.",
    formula: "N = N₀ × 2ⁿ; n = log₂(N/N₀) = ln(N/N₀)/ln 2",
    rationale:
      "LO 4.3 requires 'compute the number of generations from cell-count data'. GATE 2021 asked binary fission — the cleanest numerical form. Very likely to recur in 2027.",
  },

  // ===== mb-m4-t3 Monod Model (numerical) =====
  {
    id: "nyq-m4t3-1",
    topicId: "mb-m4-t3",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2025 Q.44 (Monod — 1 PYQ) + LO 4.4",
    loId: "lo-m4-4",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A bioreactor operates with Monod constants μmax = 0.5 h⁻¹ and Ks = 25 mg/L. If the current substrate concentration S = 75 mg/L, calculate the specific growth rate μ (in h⁻¹, rounded to 2 decimals).",
    correctAnswer: "0.38",
    explanation:
      "Monod: μ = μmax·S/(Ks+S) = 0.5 × 75 / (25 + 75) = 0.5 × 75/100 = 0.5 × 0.75 = 0.375 h⁻¹ ≈ 0.38 h⁻¹.",
    formula: "μ = μmax · S / (Ks + S)",
    rationale:
      "LO 4.4 requires 'apply Monod's model to relate growth rate to substrate concentration'. GATE 2025 asked Monod — recurring numerical. Direct μ calculation is the most predictable form.",
  },

  // ===== mb-m4-t5 Batch Culture (numerical) =====
  {
    id: "nyq-m4t5-1",
    topicId: "mb-m4-t5",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2026 Q.53 (batch culture lag phase — 1 numerical PYQ)",
    loId: "lo-m4-2",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A batch culture starts with N₀ = 10³ cells/mL. After a 2-hour lag phase, it enters exponential growth with specific growth rate μ = 0.5 h⁻¹ for 6 hours. Calculate the final cell concentration N (in cells/mL). [Use e³ ≈ 20]",
    correctAnswer: "20000",
    explanation:
      "Lag phase: no growth for 2h (still 10³ cells/mL). Exponential phase: 6h growth. N = N₀ × e^(μ·t) = 10³ × e^(0.5×6) = 10³ × e³ = 10³ × 20 = 2 × 10⁴ = 20,000 cells/mL.",
    formula: "N = N₀ × e^(μt) (exponential phase only, after lag)",
    rationale:
      "LO 4.2 requires 'link the log phase to a constant specific growth rate'. GATE 2026 asked batch culture with lag phase — this exact pattern is highly likely to recur in 2027.",
  },

  // ===== mb-m4-t9 Chemical Control (numerical) =====
  {
    id: "nyq-m4t9-1",
    topicId: "mb-m4-t9",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2026 Q.54 (D-value — 1 numerical PYQ)",
    loId: "lo-m4-6",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A disinfectant achieves 99.9% kill of bacteria in 10 minutes at a concentration of 5 mg/L. Calculate the CT value (in mg·min/L).",
    correctAnswer: "50",
    explanation:
      "99.9% kill = 3-log reduction. CT = C × t = 5 mg/L × 10 min = 50 mg·min/L. (CT is the product of disinfectant concentration and contact time required for a specified log reduction.)",
    formula: "CT = C × t (concentration × contact time)",
    rationale:
      "LO 4.6 requires 'physical and chemical methods of microbial control'. GATE 2026 asked D-value (thermal death kinetics). CT concept for chemical disinfection is the parallel — highly likely to be asked in 2027.",
  },

  // ===== mb-m5-t1 Pathogens & Transmission =====
  {
    id: "ex-m5t1-1",
    topicId: "mb-m5-t1",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2022 Q.17 + 2026 Q.18 (waterborne pathogens — 2 PYQs)",
    loId: "lo-m5-1",
    difficulty: "easy",
    questionType: "MCQ",
    question:
      "Which of the following pathogens is correctly matched with its primary mode of transmission?",
    options: [
      "(A) Vibrio cholerae – fecal-oral route (waterborne)",
      "(B) Mycobacterium tuberculosis – vector-borne (mosquito)",
      "(C) Plasmodium vivax – respiratory droplet",
      "(D) Salmonella typhi – airborne aerosol",
    ],
    correctAnswer: "(A)",
    explanation:
      "V. cholerae → fecal-oral (water/food). M. tuberculosis → respiratory droplet (airborne, not vector). P. vivax → Anopheles mosquito (vector-borne, not droplet). S. typhi → fecal-oral (water/food, not aerosol).",
    rationale:
      "LO 5.1 requires identifying 'major classes of waterborne pathogens + fecal-oral route'. GATE 2022 + 2026 tested this — recurring pattern. Matching microbe→disease→transmission route is GATE-favorite format.",
  },

  // ===== mb-m5-t3 MPN (numerical) =====
  {
    id: "ex-m5t3-1",
    topicId: "mb-m5-t3",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.39 (MPN — 1 conceptual PYQ) + LO 5.4",
    loId: "lo-m5-4",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "In a 5-tube MPN series (10 mL, 1 mL, 0.1 mL per tube), 3 out of 5 tubes showed positive at 10 mL, 1 out of 5 at 1 mL, and 0 out of 5 at 0.1 mL. The standard MPN table gives a value of 7.8 for the combination 3-1-0. Calculate the MPN/100 mL. [No dilution beyond the standard volumes.]",
    correctAnswer: "7.8",
    explanation:
      "For a standard 5-tube MPN series with 10 mL, 1 mL, and 0.1 mL portions, the MPN table value is directly the MPN per 100 mL. The combination 3-1-0 maps to 7.8 MPN/100 mL. (No further multiplication needed — the table is already normalized to 100 mL for these standard volumes.)",
    formula: "MPN/100 mL = table value (for standard 5-5-5 series with 10/1/0.1 mL volumes)",
    rationale:
      "LO 5.4 requires 'estimate coliform density by MPN method'. GATE 2021 asked the conceptual basis. A direct MPN table look-up is the natural numerical follow-up.",
  },

  // ===== mb-m5-t4 Membrane Filtration (numerical) =====
  {
    id: "nyq-m5t4-1",
    topicId: "mb-m5-t4",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2022 Q.16 (membrane filtration — 1 PYQ) + LO 5.5",
    loId: "lo-m5-5",
    difficulty: "easy",
    questionType: "NAT",
    question:
      "A 100 mL water sample was filtered through a 0.45 µm membrane and incubated on m-Endo agar. 24 coliform colonies were counted. Calculate the coliform count in CFU/100 mL.",
    correctAnswer: "24",
    explanation:
      "CFU/100 mL = (colonies counted × 100) / volume filtered (mL) = (24 × 100) / 100 = 24 CFU/100 mL. When 100 mL is filtered, the colony count directly equals CFU/100 mL.",
    formula: "CFU/100 mL = (colonies × 100) / V_filtered (mL)",
    rationale:
      "LO 5.5 requires 'compute coliform counts from membrane-filtration method'. GATE 2022 tested this once — likely to recur as a quick NAT. IS 10500 standard: 0 coliforms/100 mL in drinking water — interpret against this.",
  },

  // ============================================================
  // CHEMISTRY (Section 2) — Examples + Predicted NYQs
  // ============================================================
  // Focus: high-yield numerical PYQ topics (BOD, Henry, Beer-Lambert, Carbonate, ppmv, Kinetics)

  // ===== chem-m1-t3 Concentration & Activity (2 numerical PYQs) =====
  {
    id: "ex-c-m1t3-1",
    topicId: "chem-m1-t3",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.17 (pH from mg/L H⁺)",
    loId: "lo-chem-1",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A water sample contains 80 mg/L of Ca²⁺. Calculate the molar concentration of Ca²⁺ in mol/L. [Atomic weight: Ca = 40 g/mol]",
    correctAnswer: "0.002",
    explanation:
      "Convert mg/L → g/L: 80 mg/L = 0.080 g/L. Molarity = mass/MW = 0.080/40 = 0.002 mol/L = 2 × 10⁻³ M.",
    formula: "M = (mass in g/L) / (Molar mass in g/mol)",
    rationale:
      "GATE 2021 Q.53 asked this exact pattern. Unit conversion (mg/L → mol/L) is the most fundamental water chemistry skill — recurring numerical.",
  },
  {
    id: "nyq-c-m1t3-1",
    topicId: "chem-m1-t3",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2024 Q.51 + LO (ionic strength)",
    loId: "lo-chem-1",
    difficulty: "hard",
    questionType: "NAT",
    question:
      "Calculate the ionic strength of a solution containing 0.01 M NaCl and 0.005 M CaSO₄. [CaSO₄ → Ca²⁺ + SO₄²⁻; NaCl → Na⁺ + Cl⁻]",
    correctAnswer: "0.03",
    explanation:
      "I = ½ Σ cᵢzᵢ². Na⁺ (c=0.01, z=+1): 0.01×1 = 0.01. Cl⁻ (c=0.01, z=-1): 0.01×1 = 0.01. Ca²⁺ (c=0.005, z=+2): 0.005×4 = 0.020. SO₄²⁻ (c=0.005, z=-2): 0.005×4 = 0.020. Σ = 0.01+0.01+0.020+0.020 = 0.060. I = ½ × 0.060 = 0.030 mol/L.",
    formula: "I = ½ Σ cᵢ zᵢ²",
    rationale:
      "Ionic strength is fundamental to Debye-Hückel + activity coefficients. GATE has not yet asked ionic strength calculation — high-probability NYQ given the LO emphasis on activity.",
  },

  // ===== chem-m1-t7 Kinetics & Nuclear Decay (2 numerical PYQs) =====
  {
    id: "ex-c-m1t7-1",
    topicId: "chem-m1-t7",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2025 Q.57 + 2026 Q.50 (Arrhenius + nuclear decay)",
    loId: "lo-chem-2",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "The half-life of ¹⁴C is 5730 years. A wood sample has ¹⁴C/¹²C = 25% of the modern (living) value. Calculate the age of the sample (in years).",
    correctAnswer: "11460",
    explanation:
      "N/N₀ = 0.25 = (1/2)² ⇒ 2 half-lives. Age = 2 × 5730 = 11,460 years. Cross-check: t = (t½/ln 2) × ln(N₀/N) = (5730/0.693) × ln(4) = 8270 × 1.386 = 11,460 yr.",
    formula: "N/N₀ = (1/2)^(t/t½); t = (t½/ln 2) × ln(N₀/N)",
    rationale:
      "GATE 2025 + 2026 tested kinetics. ¹⁴C dating is a classic nuclear decay numerical — recurring pattern in environmental chemistry.",
  },
  {
    id: "nyq-c-m1t7-1",
    topicId: "chem-m1-t7",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2026 Q.50 + Arrhenius LO",
    loId: "lo-chem-2",
    difficulty: "hard",
    questionType: "NAT",
    question:
      "A first-order reaction has rate constant k₁ = 0.02 min⁻¹ at 300 K. The activation energy is 50 kJ/mol. Calculate k₂ at 310 K (rounded to 4 decimals). [R = 8.314 J·mol⁻¹·K⁻¹]",
    correctAnswer: "0.0387",
    explanation:
      "Arrhenius: ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂). 1/T₁ − 1/T₂ = 1/300 − 1/310 = 3.333×10⁻³ − 3.226×10⁻³ = 1.075×10⁻⁴. Eₐ/R = 50000/8.314 = 6014 K. ln(k₂/k₁) = 6014 × 1.075×10⁻⁴ = 0.647. k₂/k₁ = e^0.647 = 1.910. k₂ = 0.02 × 1.910 = 0.0382 min⁻¹.",
    formula: "ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂)",
    rationale:
      "Arrhenius equation is a core LO in kinetics. GATE 2026 tested nuclear decay; the parallel numerical form is Arrhenius — likely NYQ for 2027.",
  },

  // ===== chem-m2-t1 Water Quality Parameters (3 numerical PYQs!) =====
  {
    id: "ex-c-m2t1-1",
    topicId: "chem-m2-t1",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2026 Q.52 (Beer-Lambert)",
    loId: "lo-chem-3",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A calibration graph of absorbance vs Cr(VI) concentration gives a slope of 0.208 L·mg⁻¹·cm⁻¹ using a 1-cm cell. An unknown sample shows absorbance A = 0.35. Calculate the Cr(VI) concentration (in mg/L, rounded to 2 decimals).",
    correctAnswer: "1.68",
    explanation:
      "Beer-Lambert: A = ε·b·c. Slope = ε·b = 0.208. c = A/slope = 0.35/0.208 = 1.68 mg/L.",
    formula: "A = ε·b·c; c = A / (ε·b)",
    rationale:
      "GATE 2026 Q.52 — directly tested Beer-Lambert. Highest-yield numerical in water quality parameters. Very likely to recur.",
  },
  {
    id: "ex-c-m2t1-2",
    topicId: "chem-m2-t1",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2022 Q.62 (BOD + sludge production)",
    loId: "lo-chem-3",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A water sample has BOD₅ = 210 mg/L at 20°C with k₂₀ = 0.22 day⁻¹. Calculate BOD₅ at 30°C using θ = 1.047. (Round to nearest integer.)",
    correctAnswer: "260",
    explanation:
      "k₃₀ = k₂₀ × θ^(T-20) = 0.22 × 1.047^10 = 0.22 × 1.583 = 0.348 day⁻¹. First find L₀ from 20°C: BOD₅ = L₀(1−e^(−0.22×5)) = L₀×0.667 = 210 → L₀ = 314.7 mg/L. Then BOD₅(30°C) = 314.7 × (1−e^(−0.348×5)) = 314.7 × (1−0.1755) = 314.7 × 0.8245 = 259.5 ≈ 260 mg/L.",
    formula: "k_T = k₂₀ × θ^(T-20); BOD_t = L₀(1−e^(−k·t))",
    rationale:
      "GATE 2022 Q.62 — tested BOD with sludge production. BOD kinetics is a GATE-favorite. BOD kinetics is a GATE-favorite — recurring numerical.",
  },
  {
    id: "nyq-c-m2t1-1",
    topicId: "chem-m2-t1",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2023 Q.58 + 2026 Q.41 (ThOD — 2 PYQs)",
    loId: "lo-chem-3",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "Calculate the Theoretical Oxygen Demand (ThOD) of 100 mg/L glucose (C₆H₁₂O₆, MW = 180 g/mol). (Stoichiometry: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O)",
    correctAnswer: "107",
    explanation:
      "Shortcut: ThOD = (moles O₂ × MW O₂) / (MW substrate) × mass. = (6 × 32) / 180 × 100 mg/L = 192/180 × 100 = 106.7 ≈ 107 mg/L.",
    formula: "ThOD = (n_O₂ × MW_O₂) / (MW_substrate) × C",
    rationale:
      "ThOD is a core LO in water quality. GATE 2023 + 2026 tested it. Glucose (full mineralization) is the simplest form — likely to recur.",
  },
  {
    id: "nyq-c-m2t1-2",
    topicId: "chem-m2-t1",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "Hardness + EDTA titration (syllabus keyword, no PYQ yet)",
    loId: "lo-chem-3",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A water sample has Ca²⁺ = 60 mg/L and Mg²⁺ = 24 mg/L. Calculate the total hardness in mg/L as CaCO₃. [Equivalent weights: Ca²⁺ = 20, Mg²⁺ = 12.15, CaCO₃ = 50]",
    correctAnswer: "249",
    explanation:
      "Ca²⁺ hardness = (60/20) × 50 = 3 × 50 = 150 mg/L as CaCO₃. Mg²⁺ hardness = (24/12.15) × 50 = 1.975 × 50 = 98.8 mg/L as CaCO₃. Total = 150 + 98.8 = 248.8 ≈ 249 mg/L as CaCO₃ (Hard — exceeds IS 10500 limit of 200 mg/L).",
    formula: "Hardness (mg/L as CaCO₃) = (mg/L of ion / EW_ion) × EW(CaCO₃)",
    rationale:
      "Hardness is a core water-quality parameter. GATE has NOT directly asked hardness calculation — high-probability NYQ given the syllabus emphasis.",
  },

  // ===== chem-m2-t2 Acid-Base (1 numerical PYQ) =====
  {
    id: "ex-c-m2t2-1",
    topicId: "chem-m2-t2",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.17 (pH from mg/L)",
    loId: "lo-chem-4",
    difficulty: "easy",
    questionType: "NAT",
    question:
      "A water sample has H⁺ concentration of 10 mg/L. Calculate the pH. [Atomic weight of H = 1 g/mol]",
    correctAnswer: "2",
    explanation:
      "[H⁺] = 10 mg/L = 10/1000 g/L ÷ 1 g/mol = 0.01 mol/L = 10⁻² M. pH = −log[H⁺] = −log(10⁻²) = 2.",
    formula: "pH = −log₁₀[H⁺]; [H⁺] = (mg/L) / (1000 × MW)",
    rationale:
      "GATE 2021 Q.17 — direct pH calculation. Most basic acid-base numerical. Recurring pattern.",
  },

  // ===== chem-m2-t4 Carbonate Equilibrium (2 numerical PYQs) =====
  {
    id: "ex-c-m2t4-1",
    topicId: "chem-m2-t4",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2023 Q.14 (alkalinity titration — phenolphthalein + methyl orange)",
    loId: "lo-chem-5",
    difficulty: "hard",
    questionType: "NAT",
    question:
      "A water sample at pH 8.3 has total carbonate C_T = 2×10⁻³ M. Given pKa1 = 6.35, pKa2 = 10.33, calculate [HCO₃⁻] (in mol/L, rounded to 4 decimals). [Assume H₂CO₃* and CO₃²⁻ are minor at pH 8.3.]",
    correctAnswer: "0.0020",
    explanation:
      "[H⁺] = 10⁻⁸·³ = 5.01×10⁻⁹ M. At pH 8.3, HCO₃⁻ dominates. α₁ (HCO₃⁻ fraction) = Ka1·[H⁺] / ([H⁺]² + Ka1·[H⁺] + Ka1·Ka2). Ka1 = 10⁻⁶·³⁵ = 4.47×10⁻⁷. Ka2 = 10⁻¹⁰·³³ = 4.68×10⁻¹¹. Denominator ≈ 2.24×10⁻¹⁵. α₁ ≈ 0.978. [HCO₃⁻] = 0.978 × 2×10⁻³ = 1.96×10⁻³ ≈ 0.0020 M.",
    formula: "α₁ = Ka1·[H⁺] / ([H⁺]² + Ka1·[H⁺] + Ka1·Ka2); [HCO₃⁻] = α₁ × C_T",
    rationale:
      "GATE 2023 Q.14 tested alkalinity titration (phenolphthalein/methyl orange endpoints). The most sophisticated water chemistry numerical — recurring pattern for high-yield.",
  },
  {
    id: "nyq-c-m2t4-1",
    topicId: "chem-m2-t4",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2024 Q.62 + 2026 Q.51 (alkalinity — 2 PYQs)",
    loId: "lo-chem-5",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A water sample has [HCO₃⁻] = 1.96×10⁻³ M and [CO₃²⁻] = 4.6×10⁻⁶ M at pH 8.3. Calculate the total alkalinity in mg/L as CaCO₃. [Neglect OH⁻ and H⁺. EW(CaCO₃) = 50 g/eq.]",
    correctAnswer: "99",
    explanation:
      "Alk (eq/L) = [HCO₃⁻] + 2[CO₃²⁻] = 1.96×10⁻³ + 2×4.6×10⁻⁶ = 1.969×10⁻³ eq/L. Alk (mg/L as CaCO₃) = 1.969×10⁻³ × 50,000 = 98.5 ≈ 99 mg/L.",
    formula: "Alk = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻] − [H⁺]; as CaCO₃: × 50,000",
    rationale:
      "GATE 2024 + 2026 tested alkalinity. Combining carbonate speciation + alkalinity calculation is the natural progression — recurring numerical.",
  },

  // ===== chem-m2-t5 Henry's Law (3 numerical PYQs!) =====
  {
    id: "ex-c-m2t5-1",
    topicId: "chem-m2-t5",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2022 Q.55 (Henry's Law CO₂)",
    loId: "lo-chem-6",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "At 25°C, K_H for O₂ = 1.3×10⁻³ mol·L⁻¹·atm⁻¹. Air contains 21% O₂. Calculate dissolved O₂ at 1 atm (in mg/L, rounded to nearest integer). [MW O₂ = 32 g/mol]",
    correctAnswer: "9",
    explanation:
      "p_O₂ = 0.21 × 1 atm = 0.21 atm. C = K_H × p = 1.3×10⁻³ × 0.21 = 2.73×10⁻⁴ mol/L. Mass = 2.73×10⁻⁴ × 32,000 mg/mol = 8.74 mg/L ≈ 9 mg/L.",
    formula: "C = K_H × p_gas; p_gas = x_gas × P_total",
    rationale:
      "GATE 2022 Q.55 — direct Henry's Law CO₂ calculation. Henry's Law appears in 2022 + 2023 — recurring numerical.",
  },
  {
    id: "nyq-c-m2t5-1",
    topicId: "chem-m2-t5",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2023 Q.50 (gas solubility — Henry's Law) + 2023 Q.65 (VOC aeration — gas transfer)",
    loId: "lo-chem-6",
    difficulty: "hard",
    questionType: "NAT",
    question:
      "The Henry's Law constant for CO₂ in water is K_H = 3.4×10⁻² mol·L⁻¹·atm⁻¹ at 25°C. If atmospheric CO₂ = 415 ppmv, calculate the dissolved CO₂ concentration in mg/L. [MW CO₂ = 44 g/mol]",
    correctAnswer: "0.62",
    explanation:
      "p_CO₂ = 415×10⁻⁶ atm × 1 atm total = 4.15×10⁻⁴ atm. C = K_H × p = 3.4×10⁻² × 4.15×10⁻⁴ = 1.41×10⁻⁵ mol/L. Mass = 1.41×10⁻⁵ × 44,000 mg/mol = 0.620 mg/L.",
    formula: "C = K_H × p_gas; p_gas = ppmv × 10⁻⁶ × P_total",
    rationale:
      "GATE 2022 Q.55 + 2023 Q.50 tested Henry's Law. Atmospheric CO₂ calculation is environmentally relevant — likely NYQ given climate-change context.",
  },

  // ===== chem-m2-t6 Complexation/Redox (1 numerical PYQ) =====
  {
    id: "ex-c-m2t6-1",
    topicId: "chem-m2-t6",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.16 (oxidation states of N)",
    loId: "lo-chem-7",
    difficulty: "easy",
    questionType: "MCQ",
    question:
      "The oxidation states of N in NH₃, NO₂⁻, and NO₃⁻ are respectively:",
    options: [
      "(A) +2, -3, and +3",
      "(B) -3, +3, and +5",
      "(C) -3, +3, and -4",
      "(D) +4, -2, and +2",
    ],
    correctAnswer: "(B)",
    explanation:
      "Using H = +1, O = -2: NH₃ (neutral): N + 3(+1) = 0 → N = -3. NO₂⁻ (charge -1): N + 2(-2) = -1 → N = +3. NO₃⁻ (charge -1): N + 3(-2) = -1 → N = +5.",
    formula: "Σ(oxidation states) = charge on species; H = +1, O = -2",
    rationale:
      "GATE 2021 Q.16 — direct oxidation state bookkeeping. Foundational skill for redox reactions — recurring.",
  },

  // ===== chem-m2-t8 Adsorption Isotherms =====
  {
    id: "nyq-c-m2t8-1",
    topicId: "chem-m2-t8",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "Freundlich + Langmuir (syllabus keyword, no PYQ yet)",
    loId: "lo-chem-8",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "For the Freundlich isotherm q_e = k_F · C_e^(1/n) with k_F = 25.6 (mg/g)(L/mg)^(1/n) and 1/n = 0.45, calculate q_e (in mg/g) at equilibrium concentration C_e = 0.5 mg/L. (Round to 1 decimal.)",
    correctAnswer: "18.7",
    explanation:
      "C_e^(1/n) = 0.5^0.45. ln(0.5) = -0.6931; 0.45 × (-0.6931) = -0.3119; e^(-0.3119) = 0.732. q_e = 25.6 × 0.732 = 18.7 mg/g.",
    formula: "q_e = k_F · C_e^(1/n)",
    rationale:
      "Freundlich/Langmuir isotherms are core LO in organic contaminants. GATE has NOT asked adsorption calculation yet — high-probability NYQ given the syllabus emphasis.",
  },

  // ===== chem-m3-t6 SAR (2 numerical PYQs!) =====
  {
    id: "ex-c-m3t6-1",
    topicId: "chem-m3-t6",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.34 (SAR — 2-mark NAT)",
    loId: "lo-chem-9",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "A water sample has Na⁺ = 92 mg/L, Ca²⁺ = 40 mg/L, Mg²⁺ = 24 mg/L. Calculate the Sodium Adsorption Ratio (SAR). [At. wt: Na=23, Ca=40, Mg=24]",
    correctAnswer: "2.83",
    explanation:
      "Convert to meq/L: Na⁺ = 92/23 = 4.0 meq/L. Ca²⁺ = 40/20 = 2.0 meq/L (EW = MW/z = 40/2 = 20). Mg²⁺ = 24/12 = 2.0 meq/L (EW = 24/2 = 12). SAR = [Na⁺] / √(([Ca²⁺]+[Mg²⁺])/2) = 4.0 / √((2+2)/2) = 4.0 / √2 = 4.0 / 1.414 = 2.83.",
    formula: "SAR = [Na⁺] / √(([Ca²⁺]+[Mg²⁺])/2); concentrations in meq/L",
    rationale:
      "GATE 2021 Q.34 — direct SAR calculation. Foundational soil chemistry numerical — recurring.",
  },

  // ===== chem-m4-t1 Atmospheric Composition (3 numerical PYQs!) =====
  {
    id: "ex-c-m4t1-1",
    topicId: "chem-m4-t1",
    type: "example",
    label: "Example",
    inspiredBy: "GATE 2021 Q.43 (ppmv → µg/m³)",
    loId: "lo-chem-10",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "NO₂ concentration in air at NTP is 0.30 ppmv. Convert to µg/m³. [T = 298 K, P = 1 atm, V_molar = 24.45 L, MW NO₂ = 46 g/mol]",
    correctAnswer: "564",
    explanation:
      "Moles of air in 1 m³ = 1000/24.45 = 40.90 mol. Moles NO₂ = 0.30×10⁻⁶ × 40.90 = 1.227×10⁻⁵ mol. Mass = 1.227×10⁻⁵ × 46 g = 5.64×10⁻⁴ g = 564 µg/m³. Shortcut: µg/m³ = ppmv × MW × 1000 / V_m = 0.30 × 46 × 1000 / 24.45 = 564.",
    formula: "C (µg/m³) = (ppmv × MW × 10⁶) / V_molar(L)",
    rationale:
      "GATE 2021 Q.43 — direct ppmv → µg/m³ conversion. 3 numerical PYQs on atmospheric composition — highest yield.",
  },
  {
    id: "nyq-c-m4t1-1",
    topicId: "chem-m4-t1",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "GATE 2025 Q.64 + 2026 Q.49 (atmospheric)",
    loId: "lo-chem-10",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "SO₂ concentration in ambient air is 50 ppbv. Convert to µg/m³ at 25°C, 1 atm. [V_m = 24.45 L, MW SO₂ = 64 g/mol]",
    correctAnswer: "131",
    explanation:
      "ppmv = 50/1000 = 0.05 ppmv. µg/m³ = (ppmv × MW × 1000) / V_m = (0.05 × 64 × 1000) / 24.45 = 3200/24.45 = 130.9 ≈ 131 µg/m³.",
    formula: "µg/m³ = (ppmv × MW × 1000) / V_m; ppbv = ppmv × 1000",
    rationale:
      "GATE 2025 + 2026 tested atmospheric unit conversion. SO₂ is a criteria pollutant — likely NYQ given WHO guidelines emphasis.",
  },

  // ===== chem-m1-t6 Thermodynamics =====
  {
    id: "nyq-c-m1t6-1",
    topicId: "chem-m1-t6",
    type: "nyq",
    label: "Predicted NYQ 2027",
    inspiredBy: "ΔG° = −RT ln K (syllabus LO)",
    loId: "lo-chem-11",
    difficulty: "medium",
    questionType: "NAT",
    question:
      "For a reaction at 298 K, the standard Gibbs free energy change ΔG° = −23.7 kJ/mol. Calculate the equilibrium constant K. [R = 8.314 J·mol⁻¹·K⁻¹]",
    correctAnswer: "14000",
    explanation:
      "ΔG° = −RT ln K → K = e^(−ΔG°/RT). −ΔG°/RT = 23700 / (8.314 × 298) = 23700/2477 = 9.57. K = e^9.57 ≈ 14,360.",
    formula: "ΔG° = −RT ln K; K = e^(−ΔG°/RT)",
    rationale:
      "ΔG°/K interconversion is a core thermodynamics LO. GATE has not yet asked this numerical form in chemistry — high-probability NYQ.",
  },
];

// ----------------------------------------------------------------
// Helper functions
// ----------------------------------------------------------------

export function getExamplesByTopic(topicId: string): WorkedExample[] {
  return examplesAndNYQs.filter((e) => e.topicId === topicId);
}

export function getExamplesByType(type: "example" | "nyq"): WorkedExample[] {
  return examplesAndNYQs.filter((e) => e.type === type);
}

export const exampleStats = {
  total: examplesAndNYQs.length,
  examples: examplesAndNYQs.filter((e) => e.type === "example").length,
  nyqs: examplesAndNYQs.filter((e) => e.type === "nyq").length,
  byType: {
    MCQ: examplesAndNYQs.filter((e) => e.questionType === "MCQ").length,
    MSQ: examplesAndNYQs.filter((e) => e.questionType === "MSQ").length,
    NAT: examplesAndNYQs.filter((e) => e.questionType === "NAT").length,
  },
};
