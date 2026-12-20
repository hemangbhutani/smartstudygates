// ============================================================
// EZNumerical — GATE ES 2027 Numerical Practice Bank
// ============================================================
// Each numerical is arranged Section → Module → Topic → Subtopic
// For every question we provide:
//   - formula(s) used
//   - concept explanation
//   - symbol & unit legend
//   - step-by-step solution
//   - PYQ reference (if GATE PYQ) OR "Example" + inspiration source
// Goal: 3-5x expansion of practice coverage with potential future PYQs
// ============================================================

export type QKind = "pyq" | "example";

export interface SymbolUnit {
  symbol: string;
  name: string;
  unit: string;
  /** typical numeric value where relevant */
  value?: string;
}

export interface FormulaRef {
  name: string;
  expression: string;
  /** plain-english meaning */
  note?: string;
}

export interface NumericalQuestion {
  id: string;
  kind: QKind;
  /** PYQ year if kind = pyq */
  year?: number;
  /** PYQ question number, e.g. "Q.34" */
  qNumber?: string;
  marks?: 1 | 2;
  /** if example, which PYQ inspired it */
  inspiredBy?: string;
  /** short sub-topic / concept label */
  subtopic: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  /** formula(s) used by this question */
  formulas: FormulaRef[];
  /** short concept paragraph */
  concept: string;
  /** symbols & their units, explained */
  symbols: SymbolUnit[];
  /** step-by-step worked solution */
  steps: string[];
  answer: string;
  /** common mistakes / exam tip */
  tip?: string;
}

export interface TopicNumericals {
  topicId: string;
  /** friendly heading */
  heading: string;
  /** the conceptual area */
  conceptArea: string;
  questions: NumericalQuestion[];
}

// ----------------------------------------------------------------
// CHEMISTRY (Section 2)
// ----------------------------------------------------------------

const chemNumericals: TopicNumericals[] = [
  // ===== chem-m1-t3 Concentration & Activity =====
  {
    topicId: "chem-m1-t3",
    heading: "Concentration, Molarity & Activity",
    conceptArea: "Unit conversions, normality, ionic strength, Debye–Hückel",
    questions: [
      {
        id: "num-c-m1t3-1",
        kind: "pyq",
        year: 2021,
        qNumber: "Q.53",
        marks: 2,
        subtopic: "mg/L → molarity conversion",
        difficulty: "medium",
        question:
          "The concentration of Ca²⁺ in a water sample is 80 mg/L. The molar concentration of Ca²⁺ (in mol/L) is ____ (rounded to 2 decimal places). [Atomic weight: Ca = 40 g/mol]",
        formulas: [
          {
            name: "Molarity",
            expression: "M = (mass in g/L) / (Molar mass in g/mol)",
            note: "Convert mg → g first (÷1000).",
          },
        ],
        concept:
          "Molarity (M) is moles of solute per litre of solution. To convert a mass concentration (mg/L) into molarity, divide by molar mass. Always convert mg → g by dividing by 1000 because molar mass is in g/mol.",
        symbols: [
          { symbol: "M", name: "Molarity", unit: "mol/L" },
          { symbol: "mass", name: "Mass concentration", unit: "mg/L" },
          { symbol: "MW", name: "Molar mass of Ca²⁺", unit: "g/mol", value: "40" },
        ],
        steps: [
          "Convert 80 mg/L → g/L: 80 / 1000 = 0.080 g/L",
          "M = 0.080 / 40 = 0.002 mol/L",
          "= 2 × 10⁻³ M = 0.002 M",
        ],
        answer: "0.002 mol/L (2×10⁻³ M)",
        tip: "Common error: forgetting to convert mg → g gives an answer 1000× too large.",
      },
      {
        id: "num-c-m1t3-2",
        kind: "example",
        inspiredBy: "GATE 2021 Q.17 (pH from mg/L H⁺)",
        subtopic: "ppm → mol/L for an ion",
        difficulty: "medium",
        question:
          "A groundwater sample contains fluoride (F⁻) at 1.5 ppm (≈ 1.5 mg/L). Express this as molarity. [Atomic weight: F = 19 g/mol]",
        formulas: [
          { name: "Molarity", expression: "M = (mg/L) / (1000 × MW)" },
        ],
        concept:
          "ppm for dilute aqueous solutions ≈ mg/L (because 1 L water ≈ 1 kg). Divide by 1000×MW to obtain mol/L.",
        symbols: [
          { symbol: "ppm", name: "parts per million", unit: "mg/L" },
          { symbol: "MW", name: "Molar mass of F⁻", unit: "g/mol", value: "19" },
        ],
        steps: [
          "1.5 ppm ≈ 1.5 mg/L",
          "M = 1.5 / (1000 × 19) = 1.5 / 19000",
          "≈ 7.89 × 10⁻⁵ mol/L",
        ],
        answer: "7.89 × 10⁻⁵ M",
        tip: "ppm is dimensionless for gases (µL/L) but equals mg/L for water.",
      },
      {
        id: "num-c-m1t3-3",
        kind: "example",
        inspiredBy: "GATE 2021 Q.17 (pH from mg/L H⁺)",
        subtopic: "Normality → molarity for H₂SO₄",
        difficulty: "medium",
        question:
          "A 0.1 N H₂SO₄ solution is prepared. What is its molarity? (H₂SO₄ gives 2 H⁺ per molecule.)",
        formulas: [
          { name: "Normality", expression: "N = n × M  →  M = N / n" },
        ],
        concept:
          "Normality = equivalents/L. For an acid, n = number of ionizable H⁺. H₂SO₄ is diprotic so n = 2.",
        symbols: [
          { symbol: "N", name: "Normality", unit: "eq/L", value: "0.1" },
          { symbol: "n", name: "Number of replaceable H⁺", unit: "—", value: "2" },
          { symbol: "M", name: "Molarity", unit: "mol/L" },
        ],
        steps: [
          "M = N / n = 0.1 / 2 = 0.05 mol/L",
        ],
        answer: "0.05 M (0.05 mol/L)",
        tip: "For Ca²⁺ in hardness n=2, for Al³⁺ n=3, for Na⁺ n=1.",
      },
      {
        id: "num-c-m1t3-4",
        kind: "example",
        inspiredBy: "Debye–Hückel equation in syllabus",
        subtopic: "Ionic strength of a mixed electrolyte",
        difficulty: "hard",
        question:
          "Compute the ionic strength of a solution containing 0.01 M NaCl and 0.005 M CaSO₄. (CaSO₄ → Ca²⁺ + SO₄²⁻; NaCl → Na⁺ + Cl⁻.)",
        formulas: [
          { name: "Ionic strength", expression: "I = ½ Σ cᵢ zᵢ²" },
        ],
        concept:
          "Ionic strength measures total ion concentration weighted by charge². Higher-charge ions contribute disproportionately (z² scaling).",
        symbols: [
          { symbol: "I", name: "Ionic strength", unit: "mol/L" },
          { symbol: "cᵢ", name: "Molar conc. of ion i", unit: "mol/L" },
          { symbol: "zᵢ", name: "Charge number of ion i", unit: "—" },
        ],
        steps: [
          "Na⁺: c = 0.01, z = 1 → c·z² = 0.01",
          "Cl⁻: c = 0.01, z = -1 → c·z² = 0.01",
          "Ca²⁺: c = 0.005, z = +2 → c·z² = 0.005 × 4 = 0.020",
          "SO₄²⁻: c = 0.005, z = -2 → c·z² = 0.020",
          "Σ = 0.01 + 0.01 + 0.020 + 0.020 = 0.060",
          "I = ½ × 0.060 = 0.030 mol/L",
        ],
        answer: "I = 0.030 mol/L (30 mM)",
        tip: "Divalent ions dominate ionic strength — 0.005 M CaSO₄ contributes as much as 0.02 M NaCl.",
      },
      {
        id: "num-c-m1t3-5",
        kind: "example",
        inspiredBy: "Debye–Hückel — activity coefficient",
        subtopic: "Activity coefficient from Debye–Hückel",
        difficulty: "hard",
        question:
          "Estimate γ (activity coefficient) of Ca²⁺ in a solution with I = 0.030 M at 25 °C using the extended Debye–Hückel limiting law: log γ = -A z² √I, with A ≈ 0.509 for water.",
        formulas: [
          { name: "Debye–Hückel limiting law", expression: "log₁₀ γ = −A·z²·√I" },
        ],
        concept:
          "As ionic strength rises, ions are shielded by counter-ions so their effective concentration (activity) drops. γ ≤ 1 always.",
        symbols: [
          { symbol: "γ", name: "Activity coefficient", unit: "—" },
          { symbol: "A", name: "Constant (water, 25 °C)", unit: "—", value: "0.509" },
          { symbol: "z", name: "Ion charge", unit: "—", value: "+2" },
          { symbol: "I", name: "Ionic strength", unit: "mol/L", value: "0.030" },
        ],
        steps: [
          "√I = √0.030 = 0.1732",
          "log γ = -0.509 × (2)² × 0.1732 = -0.509 × 4 × 0.1732",
          "= -0.509 × 0.6928 = -0.3527",
          "γ = 10^(-0.3527) = 0.444",
        ],
        answer: "γ ≈ 0.44",
        tip: "For monovalent ions γ is much closer to 1 — charge² in the formula makes divalent ions far more sensitive to I.",
      },
    ],
  },

  // ===== chem-m2-t1 Water Quality Parameters =====
  {
    topicId: "chem-m2-t1",
    heading: "Water Quality Parameters — BOD, COD, DO, Hardness, Beer–Lambert",
    conceptArea: "BOD kinetics, ThOD, hardness, Beer–Lambert law",
    questions: [
      {
        id: "num-c-m2t1-1",
        kind: "pyq",
        year: 2022,
        qNumber: "Q.36",
        marks: 2,
        subtopic: "BOD with temperature correction",
        difficulty: "medium",
        question:
          "A water sample has a BOD₅ of 210 mg/L measured at 20 °C. The BOD rate constant k₂₀ is 0.22 day⁻¹ (base e). What is the BOD₅ at 30 °C? [Use θ = 1.047]",
        formulas: [
          { name: "Temperature-corrected BOD rate", expression: "k_T = k₂₀ · θ^(T-20)" },
          { name: "BOD exerted in t days", expression: "BOD_t = L₀ · (1 − e^(−k·t))" },
        ],
        concept:
          "BOD exerted depends on the rate constant k, which itself rises with temperature. θ = 1.047 (Standard Methods) gives ~7% rise per °C. Once k_T is known, BOD₅ = L₀(1−e^(−k_T·5)).",
        symbols: [
          { symbol: "k₂₀", name: "BOD rate constant at 20 °C", unit: "day⁻¹", value: "0.22" },
          { symbol: "θ", name: "Temperature coefficient", unit: "—", value: "1.047" },
          { symbol: "L₀", name: "Ultimate BOD", unit: "mg/L" },
          { symbol: "BOD₅", name: "5-day BOD", unit: "mg/L" },
        ],
        steps: [
          "k₃₀ = 0.22 × 1.047^(30−20) = 0.22 × 1.047^10",
          "1.047^10 ≈ 1.583",
          "k₃₀ ≈ 0.22 × 1.583 = 0.348 day⁻¹",
          "BOD₅(20°C) = L₀ (1−e^(−0.22×5)) = L₀(1−e^(−1.1))",
          "e^(−1.1) = 0.333 → BOD₅(20°C) = L₀ × 0.667 = 210 → L₀ = 314.7 mg/L",
          "BOD₅(30°C) = 314.7 × (1 − e^(−0.348×5)) = 314.7 × (1 − e^(−1.74))",
          "e^(−1.74) = 0.1755 → BOD₅(30°C) = 314.7 × 0.8245 = 259.5 mg/L",
        ],
        answer: "≈ 260 mg/L",
        tip: "Always derive L₀ first (it is temperature-independent), then re-exert with k_T.",
      },
      {
        id: "num-c-m2t1-2",
        kind: "example",
        inspiredBy: "GATE 2022 Q.62 (BOD + sludge production)",
        subtopic: "k at 35 °C using θ = 1.047",
        difficulty: "medium",
        question:
          "If k₂₀ = 0.20 day⁻¹, what is k at 35 °C? (Use θ = 1.047.)",
        formulas: [
          { name: "Arrhenius-type correction", expression: "k_T = k₂₀ · θ^(T−20)" },
        ],
        concept:
          "θ ≈ 1.047 doubles k roughly every 10 °C. Useful for converting lab (20 °C) data to field (river 25–30 °C) conditions.",
        symbols: [
          { symbol: "k₂₀", name: "rate at 20 °C", unit: "day⁻¹", value: "0.20" },
          { symbol: "θ", name: "temp. coefficient", unit: "—", value: "1.047" },
          { symbol: "T", name: "target temperature", unit: "°C", value: "35" },
        ],
        steps: [
          "k₃₅ = 0.20 × 1.047^(35−20) = 0.20 × 1.047^15",
          "1.047^15 ≈ e^(15 × ln 1.047) = e^(15 × 0.04596) = e^0.689 = 1.992",
          "k₃₅ ≈ 0.20 × 1.992 = 0.398 day⁻¹",
        ],
        answer: "≈ 0.40 day⁻¹",
        tip: "θ = 1.047 ⇒ doubling of k per 10 °C approx; θ = 1.135 is sometimes used for BOD between 4 and 20 °C.",
      },
      {
        id: "num-c-m2t1-3",
        kind: "example",
        inspiredBy: "ThOD syllabus keyword",
        subtopic: "Theoretical Oxygen Demand (ThOD) of glucose",
        difficulty: "medium",
        question:
          "Calculate the ThOD of 100 mg/L glucose (C₆H₁₂O₆, MW = 180 g/mol).",
        formulas: [
          { name: "Stoichiometric oxidation", expression: "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O" },
          { name: "ThOD", expression: "ThOD = (moles O₂ / moles substrate) × MW(O₂)/MW(sub)" },
        ],
        concept:
          "ThOD is the exact stoichiometric O₂ needed to fully mineralize an organic compound. 1 mole glucose consumes 6 moles O₂. Compare with BOD₅ which is what microbes actually consume in 5 days.",
        symbols: [
          { symbol: "ThOD", name: "Theoretical Oxygen Demand", unit: "mg O₂/L" },
          { symbol: "MW(O₂)", name: "Molar mass of O₂", unit: "g/mol", value: "32" },
          { symbol: "MW(glucose)", name: "Molar mass of glucose", unit: "g/mol", value: "180" },
        ],
        steps: [
          "Moles of glucose = 100 mg/L ÷ 180 000 mg/mol = 5.56 × 10⁻⁴ mol/L",
          "Moles O₂ needed = 6 × 5.56 × 10⁻⁴ = 3.33 × 10⁻³ mol/L",
          "Mass O₂ = 3.33 × 10⁻³ × 32 000 mg/mol = 106.7 mg/L",
          "Shortcut: ThOD = (6 × 32) / 180 × 100 mg/L = 192/180 × 100 = 106.7 mg/L",
        ],
        answer: "≈ 107 mg/L",
        tip: "ThOD ≥ BOD₅ ≥ BOD_ult because not all substrate is biodegradable.",
      },
      {
        id: "num-c-m2t1-4",
        kind: "example",
        inspiredBy: "ThOD syllabus keyword",
        subtopic: "ThOD of an amine (nitrogenous demand)",
        difficulty: "hard",
        question:
          "Compute the total ThOD of 50 mg/L aniline C₆H₅NH₂ (MW 93 g/mol). Carbonaceous: C₆H₅NH₂ + 7 O₂ → 6 CO₂ + H₂O + NH₃. Then NH₃ + 2 O₂ → NO₃⁻ + H⁺ + H₂O.",
        formulas: [
          { name: "Carbonaceous ThOD", expression: "7 mol O₂ per mol aniline (C)" },
          { name: "Nitrogenous ThOD", expression: "2 mol O₂ per mol NH₃ (nitrification)" },
          { name: "Total ThOD", expression: "ThOD_total = ThOD_C + ThOD_N" },
        ],
        concept:
          "Amines contribute both carbonaceous (C → CO₂) and nitrogenous (N → NO₃⁻) oxygen demand. Add 7 + 2 = 9 mol O₂ per mol aniline.",
        symbols: [
          { symbol: "MW(aniline)", name: "Molar mass of aniline", unit: "g/mol", value: "93" },
          { symbol: "MW(O₂)", name: "Molar mass of O₂", unit: "g/mol", value: "32" },
        ],
        steps: [
          "Moles aniline = 50/93 000 = 5.376 × 10⁻⁴ mol/L",
          "Carbonaceous O₂ = 7 × 5.376 × 10⁻⁴ × 32 000 = 120.4 mg/L",
          "Nitrogenous O₂ = 2 × 5.376 × 10⁻⁴ × 32 000 = 34.4 mg/L",
          "Total ThOD = 120.4 + 34.4 = 154.8 mg/L",
        ],
        answer: "≈ 155 mg/L",
        tip: "Always check if N ends as NH₃ (0 N-O₂) or NO₃⁻ (2 N-O₂ per N) — the difference matters.",
      },
      {
        id: "num-c-m2t1-5",
        kind: "pyq",
        year: 2026,
        qNumber: "Q.52",
        marks: 2,
        subtopic: "Beer–Lambert — concentration from absorbance",
        difficulty: "medium",
        question:
          "A calibration graph of absorbance vs Cr(VI) concentration (mg/L) gives a straight line with slope = 0.208 L·mg⁻¹·cm⁻¹ using a 1-cm cell. An unknown sample gives absorbance A = 0.35. Find the Cr(VI) concentration.",
        formulas: [
          { name: "Beer–Lambert Law", expression: "A = ε · b · c" },
          { name: "Calibration slope", expression: "slope = ε·b (if b is fixed), so c = A / slope" },
        ],
        concept:
          "Beer–Lambert: absorbance is linear with concentration at low A (A < 1). Slope of the calibration plot = ε·b. Re-arrange to get unknown concentration.",
        symbols: [
          { symbol: "A", name: "Absorbance", unit: "—", value: "0.35" },
          { symbol: "ε", name: "Molar absorptivity", unit: "L·mg⁻¹·cm⁻¹" },
          { symbol: "b", name: "Path length", unit: "cm", value: "1" },
          { symbol: "c", name: "Concentration", unit: "mg/L" },
          { symbol: "slope", name: "ε·b", unit: "L·mg⁻¹·cm⁻¹", value: "0.208" },
        ],
        steps: [
          "c = A / slope = 0.35 / 0.208",
          "0.35 / 0.208 ≈ 1.6827 mg/L",
          "≈ 1.68 mg/L",
        ],
        answer: "≈ 1.68 mg/L",
        tip: "If b ≠ 1 cm, divide A by (ε·b). If ε is in L·mol⁻¹·cm⁻¹, convert c to mol/L.",
      },
      {
        id: "num-c-m2t1-6",
        kind: "example",
        inspiredBy: "GATE 2026 Q.52 (Beer–Lambert)",
        subtopic: "Absorbance → transmittance",
        difficulty: "easy",
        question:
          "A solution shows transmittance T = 36.8 %. What is its absorbance A?",
        formulas: [
          { name: "Absorbance", expression: "A = −log₁₀(T) = 2 − log₁₀(%T)" },
        ],
        concept:
          "T = I/I₀ is the fraction of light transmitted. Absorbance is logarithmic: A = 0 means 100 %T, A = 1 means 10 %T, A = 2 means 1 %T.",
        symbols: [
          { symbol: "T", name: "Transmittance (fraction)", unit: "—", value: "0.368" },
          { symbol: "%T", name: "Percent transmittance", unit: "%", value: "36.8" },
          { symbol: "A", name: "Absorbance", unit: "—" },
        ],
        steps: [
          "A = −log₁₀(0.368) = −(−0.434) = 0.434",
          "Cross-check: A = 2 − log(36.8) = 2 − 1.566 = 0.434",
        ],
        answer: "A = 0.434",
        tip: "1/e ≈ 36.8 %T ⇒ A = 1/e ln(10)/ln(10)… actually A = log₁₀(e) = 0.434 — handy memory aid.",
      },
      {
        id: "num-c-m2t1-7",
        kind: "example",
        inspiredBy: "Hardness & IS 10500 limits",
        subtopic: "Total hardness from Ca²⁺ + Mg²⁺",
        difficulty: "medium",
        question:
          "A water sample contains Ca²⁺ = 60 mg/L and Mg²⁺ = 24 mg/L (as the ions). Calculate total hardness as mg/L CaCO₃. (EW Ca²⁺ = 20, EW Mg²⁺ = 12.15, EW CaCO₃ = 50.)",
        formulas: [
          { name: "Hardness as CaCO₃", expression: "Hardness (mg/L CaCO₃) = (mg/L of ion / EW ion) × EW(CaCO₃)" },
        ],
        concept:
          "Hardness is reported as CaCO₃ equivalent. Convert each ion to meq/L using equivalent weight, then back to mg/L as CaCO₃ (EW = 50).",
        symbols: [
          { symbol: "EW", name: "Equivalent weight", unit: "g/eq" },
          { symbol: "EW(CaCO₃)", name: "Eq wt of CaCO₃", unit: "g/eq", value: "50" },
          { symbol: "EW(Ca²⁺)", name: "Eq wt of Ca²⁺ (MW/2)", unit: "g/eq", value: "20" },
          { symbol: "EW(Mg²⁺)", name: "Eq wt of Mg²⁺", unit: "g/eq", value: "12.15" },
        ],
        steps: [
          "Ca²⁺ hardness = (60/20) × 50 = 3 × 50 = 150 mg/L as CaCO₃",
          "Mg²⁺ hardness = (24/12.15) × 50 = 1.975 × 50 = 98.8 mg/L as CaCO₃",
          "Total = 150 + 98.8 = 248.8 mg/L as CaCO₃",
        ],
        answer: "≈ 249 mg/L as CaCO₃ (Hard — exceeds IS 10500 limit of 200 mg/L)",
        tip: "IS 10500 acceptable limit = 200 mg/L, cause for rejection = 600 mg/L.",
      },
      {
        id: "num-c-m2t1-8",
        kind: "example",
        inspiredBy: "Hardness + EDTA titration",
        subtopic: "EDTA titration — volume to hardness",
        difficulty: "medium",
        question:
          "100 mL of water sample required 12.5 mL of 0.01 M EDTA for the EBT endpoint. Calculate hardness in mg/L as CaCO₃.",
        formulas: [
          { name: "EDTA hardness", expression: "Hardness (mg/L as CaCO₃) = (V_EDTA × M_EDTA × 50 000) / V_sample" },
        ],
        concept:
          "1 mol EDTA complexes 1 mol Ca²⁺ (or Mg²⁺). Multiply by EW(CaCO₃) = 50 g/eq (= 50 000 mg/eq) and scale to 1 L.",
        symbols: [
          { symbol: "V_EDTA", name: "Volume of EDTA", unit: "mL", value: "12.5" },
          { symbol: "M_EDTA", name: "Molarity of EDTA", unit: "mol/L", value: "0.01" },
          { symbol: "V_sample", name: "Sample volume", unit: "mL", value: "100" },
        ],
        steps: [
          "mmol EDTA = 12.5 × 0.01 = 0.125 mmol (= mmol Ca²⁺+Mg²⁺)",
          "Hardness = (0.125 × 50 000) / 100 = 62.5 mg/L as CaCO₃",
        ],
        answer: "62.5 mg/L as CaCO₃ (Moderately hard)",
        tip: "If using N (normality), 0.01 N EDTA gives same answer because Ca²⁺/Mg²⁺ are divalent.",
      },

      // ===== LEVEL 0-1 · UNITS & SYMBOLS BOOTCAMP + PHYSICAL =====
      {
        id: "num-c-m2t1-9",
        kind: "example",
        inspiredBy: "Units foundation — start here if symbols confuse you",
        subtopic: "mg/L ↔ ppm ↔ mol/L — the base conversion",
        difficulty: "easy",
        question:
          "A water sample contains Ca²⁺ = 80 mg/L. Express this concentration (a) in ppm, and (b) in mol/L. [Atomic weight of Ca = 40 g/mol]",
        formulas: [
          { name: "ppm equivalence", expression: "1 mg/L ≈ 1 ppm (dilute aqueous, density ≈ 1 kg/L)", note: "1 ppm = 1 g/m³ = 1 mg/L" },
          { name: "Molarity", expression: "M = (g/L) ÷ (g/mol)", note: "Convert mg → g first (÷1000)" },
        ],
        concept:
          "mg/L is a mass-per-volume unit; ppm is mass-per-mass. Because 1 L of dilute natural water weighs ≈ 1 kg, the two are numerically equal in ALL water-quality work. For molarity, convert the mass to grams and divide by molar mass.",
        symbols: [
          { symbol: "mg/L", name: "Mass concentration", unit: "mg per litre" },
          { symbol: "ppm", name: "Parts per million", unit: "mg per kg of solution" },
          { symbol: "M", name: "Molarity", unit: "mol/L" },
          { symbol: "MW", name: "Molar mass of Ca", unit: "g/mol", value: "40" },
        ],
        steps: [
          "(a) 80 mg/L ≈ 80 ppm (they are interchangeable in water)",
          "(b) 80 mg/L = 0.080 g/L",
          "M = 0.080 ÷ 40 = 0.002 mol/L = 2 × 10⁻³ M",
        ],
        answer: "(a) 80 ppm (b) 2 × 10⁻³ mol/L",
        tip: "µg/L = 10⁻³ mg/L = ppb. GATE options often mix units to test exactly this.",
      },
      {
        id: "num-c-m2t1-10",
        kind: "example",
        inspiredBy: "Units foundation — the 'as CaCO₃' gateway",
        subtopic: "meq/L ↔ mg/L as CaCO₃",
        difficulty: "easy",
        question:
          "A sample has Mg²⁺ = 24.3 mg/L. Equivalent weight of Mg²⁺ = 12.15, of CaCO₃ = 50. Express the hardness contribution (a) in meq/L and (b) in mg/L as CaCO₃.",
        formulas: [
          { name: "Milliequivalents", expression: "meq/L = mg/L ÷ EW(ion)", note: "EW = molar mass ÷ charge" },
          { name: "as CaCO₃", expression: "mg/L as CaCO₃ = meq/L × 50", note: "EW(CaCO₃) = 100/2 = 50" },
        ],
        concept:
          "Equivalent weight counts CHARGE. Mg²⁺ (MW 24.3, charge 2) has EW 12.15 — every 12.15 mg of Mg²⁺ carries 1 milliequivalent of charge. Since 1 meq/L of anything equals 50 mg/L as CaCO₃, the whole hardness game is: mg/L → meq/L → ×50.",
        symbols: [
          { symbol: "EW", name: "Equivalent weight", unit: "g/eq (mg/meq)" },
          { symbol: "EW(Mg²⁺)", name: "Eq. wt of Mg²⁺", unit: "g/eq", value: "12.15" },
          { symbol: "EW(CaCO₃)", name: "Eq. wt of CaCO₃", unit: "g/eq", value: "50" },
        ],
        steps: [
          "(a) meq/L = 24.3 ÷ 12.15 = 2 meq/L",
          "(b) 2 × 50 = 100 mg/L as CaCO₃",
        ],
        answer: "(a) 2 meq/L (b) 100 mg/L as CaCO₃",
        tip: "Cross-check with the direct formula: 24.3 × 50/12.15 = 100 ✓. Memorise: Ca²⁺ ×2.5, Mg²⁺ ×4.12 converts to as-CaCO₃.",
      },
      {
        id: "num-c-m2t1-11",
        kind: "example",
        inspiredBy: "Alkalinity reporting convention",
        subtopic: "HCO₃⁻ (mg/L) → alkalinity as CaCO₃",
        difficulty: "easy",
        question:
          "A water sample contains HCO₃⁻ = 183 mg/L (EW = 61). Assuming no carbonate or hydroxide is present, what is the total alkalinity in mg/L as CaCO₃?",
        formulas: [
          { name: "as CaCO₃ conversion", expression: "Alk (as CaCO₃) = [HCO₃⁻] × 50/61", note: "1 mg HCO₃⁻ ≡ 0.82 mg CaCO₃" },
        ],
        concept:
          "Alkalinity and hardness use the SAME reporting trick: convert the ion's mass to CaCO₃-equivalent charge. Bicarbonate (EW 61, monovalent) converts with the factor 50/61 ≈ 0.82.",
        symbols: [
          { symbol: "EW(HCO₃⁻)", name: "Eq. wt of bicarbonate", unit: "g/eq", value: "61" },
          { symbol: "Alk", name: "Total alkalinity", unit: "mg/L as CaCO₃" },
        ],
        steps: [
          "meq/L = 183 ÷ 61 = 3 meq/L",
          "Alk = 3 × 50 = 150 mg/L as CaCO₃",
        ],
        answer: "150 mg/L as CaCO₃",
        tip: "Within BIS acceptable limit of 200 mg/L as CaCO₃. If TH were 100, carbonate hardness would be min(100, 150) = 100 — all the hardness is temporary.",
      },
      {
        id: "num-c-m2t1-12",
        kind: "example",
        inspiredBy: "Physical parameters — TON",
        subtopic: "Threshold Odour Number",
        difficulty: "easy",
        question:
          "In a threshold odour test, 25 mL of a water sample is diluted with odour-free distilled water until the odour is JUST detectable at the threshold. If 100 mL of distilled water was needed, calculate the TON.",
        formulas: [
          { name: "Threshold Odour Number", expression: "TON = (A + B)/A", note: "A = mL of sample, B = mL of odour-free water added" },
        ],
        concept:
          "TON measures how much dilution kills the odour. TON = 1 means the sample itself is at the detection threshold (no dilution needed); TON = 5 means it must be diluted 5-fold.",
        symbols: [
          { symbol: "A", name: "Volume of water sample", unit: "mL", value: "25" },
          { symbol: "B", name: "Volume of odour-free water added", unit: "mL", value: "100" },
        ],
        steps: [
          "TON = (25 + 100)/25 = 125/25",
          "TON = 5",
        ],
        answer: "TON = 5",
        tip: "BIS requires only 'agreeable' T&O (qualitative). TON 3–5 is typical raw-water level; values > 10 signal pollution.",
      },
      {
        id: "num-c-m2t1-13",
        kind: "example",
        inspiredBy: "Physical parameters — EC/TDS proxy",
        subtopic: "Electrical conductivity → TDS + BIS check",
        difficulty: "easy",
        question:
          "A groundwater sample shows EC = 780 μS/cm at 25 °C. Estimate TDS using TDS ≈ 0.64 × EC, and judge the sample against BIS 10500:2012 (acceptable 500, rejection above 2000 mg/L).",
        formulas: [
          { name: "TDS–EC relation", expression: "TDS (mg/L) ≈ 0.64 × EC (μS/cm)", note: "Factor ranges 0.55–0.75 depending on ionic makeup" },
        ],
        concept:
          "EC measures how well water conducts electricity — carried by dissolved ions. TDS is their total mass. The 0.64 factor converts one to the other quickly; it is a standard GATE one-liner.",
        symbols: [
          { symbol: "EC", name: "Electrical conductivity", unit: "μS/cm at 25 °C", value: "780" },
          { symbol: "TDS", name: "Total dissolved solids", unit: "mg/L" },
        ],
        steps: [
          "TDS ≈ 0.64 × 780 = 499.2 ≈ 500 mg/L",
          "500 mg/L = exactly at the acceptable limit — borderline acceptable; far below the 2000 rejection limit",
        ],
        answer: "TDS ≈ 500 mg/L — at the acceptable boundary (passes; brackish taste may appear)",
        tip: "Distilled water: 0.5–3 μS/cm. Seawater: ~50,000 μS/cm. EC needs no reagents — that's why field kits measure EC and report TDS.",
      },
      {
        id: "num-c-m2t1-14",
        kind: "example",
        inspiredBy: "Physical parameters — solids family",
        subtopic: "TS = TSS + TDS and the volatile/fixed split",
        difficulty: "easy",
        question:
          "A 1 L well-mixed sample gives: total residue on evaporation (103–105 °C) = 850 mg; residue retained on the 0.45 μm filter (dried) = 260 mg; the dried filter residue LOSES 96 mg on ignition at 550 °C. Find TDS, TSS, VSS and fixed suspended solids (FSS).",
        formulas: [
          { name: "Solids balance", expression: "TS = TSS + TDS", note: "TSS = retained on 0.45 μm; TDS = filtrate residue" },
          { name: "Volatile split", expression: "TSS = VSS + FSS", note: "VSS = mass lost at 550 °C (organics)" },
        ],
        concept:
          "The solids family tree: evaporation gives TS; the 0.45 μm filter splits it into suspended (retained) and dissolved (passed); ignition at 550 °C splits each into volatile (organic, burns off) and fixed (inorganic ash). VSS is the food/biomass fraction microbes can eat — it becomes MLVSS in Section 5.",
        symbols: [
          { symbol: "TS", name: "Total solids", unit: "mg/L", value: "850" },
          { symbol: "TSS", name: "Total suspended solids", unit: "mg/L", value: "260" },
          { symbol: "VSS", name: "Volatile suspended solids", unit: "mg/L" },
          { symbol: "FSS", name: "Fixed (inorganic) suspended solids", unit: "mg/L" },
        ],
        steps: [
          "TDS = TS − TSS = 850 − 260 = 590 mg/L (or measure filtrate directly)",
          "VSS = mass lost on ignition = 96 mg/L",
          "FSS = TSS − VSS = 260 − 96 = 164 mg/L",
        ],
        answer: "TDS = 590 mg/L · TSS = 260 mg/L · VSS = 96 mg/L · FSS = 164 mg/L",
        tip: "TDS 590 > 500 acceptable → borderline (still below 2000). VSS/TSS = 37% organic — the biodegradable share.",
      },
      {
        id: "num-c-m2t1-15",
        kind: "example",
        inspiredBy: "Physical parameters — acceptable vs permissible judgement",
        subtopic: "Turbidity — 3 NTU verdict",
        difficulty: "easy",
        question:
          "A treated-water sample from a municipal plant reads 3 NTU. Against BIS 10500:2012 (turbidity: acceptable 1 NTU, rejection above 5 NTU), classify the water and state what the plant must do.",
        formulas: [
          { name: "BIS judgement", expression: "≤ 1 acceptable · 1–5 permissible-only · > 5 reject", note: "'Permissible' applies only in absence of an alternate source" },
        ],
        concept:
          "The acceptable limit is the TARGET; the permissible limit is the ceiling allowed only when no better source exists. Turbidity is special: beyond aesthetics, particles SHIELD microbes from chlorine, so disinfection efficiency degrades as turbidity rises.",
        symbols: [
          { symbol: "NTU", name: "Nephelometric turbidity unit", unit: "NTU", value: "3" },
        ],
        steps: [
          "3 NTU > 1 (fails acceptable) but ≤ 5 (passes permissible)",
          "Verdict: permissible zone — supply allowed only in absence of an alternate source",
          "Action: tighten coagulation–flocculation–filtration to reach < 1 NTU so chlorination works properly",
        ],
        answer: "Fails acceptable, passes permissible — needs treatment optimisation (< 1 NTU target)",
        tip: "This acceptable-vs-permissible pattern repeats for colour, TDS, hardness, alkalinity, Cl⁻, SO₄²⁻, F⁻ — same logic, different numbers.",
      },

      // ===== LEVEL 2 · pH & HARDNESS =====
      {
        id: "num-c-m2t1-16",
        kind: "example",
        inspiredBy: "pH fundamentals",
        subtopic: "pH → [H⁺], [OH⁻] (Kw at 25 °C)",
        difficulty: "easy",
        question:
          "An acidified industrial discharge has pH = 4.2 at 25 °C. Calculate [H⁺], pOH and [OH⁻]. (Kw = 1 × 10⁻¹⁴ at 25 °C)",
        formulas: [
          { name: "pH definition", expression: "pH = −log₁₀[H⁺] ⇒ [H⁺] = 10^(−pH)" },
          { name: "Water dissociation", expression: "pH + pOH = 14 (25 °C) ; [H⁺][OH⁻] = 10⁻¹⁴" },
        ],
        concept:
          "pH is a logarithmic scale: each unit is a 10× jump. pH 4.2 means the H⁺ concentration is 10⁻⁴·² M. Kw links H⁺ and OH⁻ — their product is always 10⁻¹⁴ at 25 °C.",
        symbols: [
          { symbol: "pH", name: "−log of H⁺ activity", unit: "dimensionless", value: "4.2" },
          { symbol: "Kw", name: "Ionic product of water", unit: "mol²/L²", value: "10⁻¹⁴ at 25 °C" },
        ],
        steps: [
          "[H⁺] = 10⁻⁴·² = 6.31 × 10⁻⁵ mol/L",
          "pOH = 14 − 4.2 = 9.8",
          "[OH⁻] = 10⁻⁹·⁸ = 1.58 × 10⁻¹⁰ mol/L (check: 6.31×10⁻⁵ × 1.58×10⁻¹⁰ ≈ 10⁻¹⁴ ✓)",
        ],
        answer: "[H⁺] = 6.31 × 10⁻⁵ M · pOH = 9.8 · [OH⁻] = 1.58 × 10⁻¹⁰ M",
        tip: "Neutrality is pH 7.0 ONLY at 25 °C — Kw changes with temperature (pH 7.47 neutral at 0 °C). BIS range 6.5–8.5 has NO relaxation.",
      },
      {
        id: "num-c-m2t1-17",
        kind: "example",
        inspiredBy: "GATE hardness pattern (cf. GATE ES 2026 Q.41)",
        subtopic: "Total hardness + BIS classification",
        difficulty: "medium",
        question:
          "A sample contains Ca²⁺ = 56 mg/L and Mg²⁺ = 17 mg/L (Na⁺ = 20 mg/L, SO₄²⁻ = 48 mg/L also present). Compute total hardness as mg/L CaCO₃ and classify against BIS (acceptable 200, rejection above 600). [EW: Ca²⁺ = 20, Mg²⁺ = 12.15, CaCO₃ = 50]",
        formulas: [
          { name: "Total hardness", expression: "TH = [Ca²⁺] × 50/20 + [Mg²⁺] × 50/12.15", note: "= 2.5[Ca²⁺] + 4.12[Mg²⁺]" },
        ],
        concept:
          "ONLY Ca²⁺ and Mg²⁺ cause hardness — Na⁺, K⁺, Cl⁻, SO₄²⁻ are spectators (they appear in the stem as bait). Convert each hardness ion to CaCO₃-equivalent via EW ratio 50/EW(ion).",
        symbols: [
          { symbol: "[Ca²⁺]", name: "Calcium concentration", unit: "mg/L", value: "56" },
          { symbol: "[Mg²⁺]", name: "Magnesium concentration", unit: "mg/L", value: "17" },
          { symbol: "TH", name: "Total hardness", unit: "mg/L as CaCO₃" },
        ],
        steps: [
          "Ca hardness = 56 × 2.5 = 140 mg/L as CaCO₃",
          "Mg hardness = 17 × 4.12 = 70 mg/L as CaCO₃",
          "TH = 140 + 70 = 210 mg/L as CaCO₃",
          "210 > 200 acceptable (marginally) but ≪ 600 rejection → 'very hard' zone; supply permissible in absence of alternate",
        ],
        answer: "TH = 210 mg/L as CaCO₃ — just above acceptable (200), below rejection (600)",
        tip: "The distractor ions (Na⁺, SO₄²⁻) MUST be ignored. If you included Na⁺ you'd get a wrong option that GATE deliberately provides.",
      },
      {
        id: "num-c-m2t1-18",
        kind: "example",
        inspiredBy: "Classic GATE hardness family",
        subtopic: "Carbonate vs non-carbonate hardness",
        difficulty: "medium",
        question:
          "A sample has total hardness 260 mg/L as CaCO₃ and total alkalinity 180 mg/L as CaCO₃. Find carbonate (temporary) and non-carbonate (permanent) hardness.",
        formulas: [
          { name: "Carbonate hardness", expression: "CH = min(TH, Alkalinity)", note: "Removed by boiling" },
          { name: "Non-carbonate hardness", expression: "NCH = TH − CH (only if positive)", note: "Needs ion exchange / lime-soda / RO" },
        ],
        concept:
          "Carbonate hardness is the part of hardness 'backed' by bicarbonate/carbonate alkalinity — boiling decomposes Ca(HCO₃)₂ → CaCO₃↓. Hardness beyond alkalinity pairs with SO₄²⁻/Cl⁻ and survives boiling.",
        symbols: [
          { symbol: "TH", name: "Total hardness", unit: "mg/L as CaCO₃", value: "260" },
          { symbol: "Alk", name: "Total alkalinity", unit: "mg/L as CaCO₃", value: "180" },
          { symbol: "CH / NCH", name: "Carbonate / non-carbonate hardness", unit: "mg/L as CaCO₃" },
        ],
        steps: [
          "Alkalinity (180) < TH (260) → carbonate hardness is capped by alkalinity",
          "CH = min(260, 180) = 180 mg/L as CaCO₃",
          "NCH = 260 − 180 = 80 mg/L as CaCO₃",
        ],
        answer: "CH = 180 mg/L (temporary) · NCH = 80 mg/L (permanent)",
        tip: "If Alkalinity ≥ TH, then CH = TH and NCH = 0 — 'all temporary'. min() does all the thinking.",
      },
      {
        id: "num-c-m2t1-19",
        kind: "example",
        inspiredBy: "EDTA split titration",
        subtopic: "Ca vs Mg hardness split",
        difficulty: "medium",
        question:
          "EDTA titration of a sample gives total hardness = 240 mg/L as CaCO₃. A separate aliquot, made strongly alkaline (pH > 12) and titrated with murexide indicator, gives Ca hardness = 150 mg/L as CaCO₃. Find Mg hardness. Why is pH > 12 needed for the Ca-only titration?",
        formulas: [
          { name: "Hardness split", expression: "Mg hardness = TH − Ca hardness", note: "Both in mg/L as CaCO₃" },
        ],
        concept:
          "At pH > 12, Mg²⁺ precipitates as Mg(OH)₂ and drops out of the titration — so the EDTA (with murexide indicator) sees only Ca²⁺. The difference between total (EBT, pH 10) and Ca-only titres is the Mg²⁺.",
        symbols: [
          { symbol: "TH", name: "Total hardness (EDTA + EBT, pH 10)", unit: "mg/L as CaCO₃", value: "240" },
          { symbol: "CaH", name: "Calcium hardness (EDTA + murexide, pH > 12)", unit: "mg/L as CaCO₃", value: "150" },
        ],
        steps: [
          "Mg hardness = TH − CaH = 240 − 150",
          "Mg hardness = 90 mg/L as CaCO₃",
        ],
        answer: "Mg hardness = 90 mg/L as CaCO₃",
        tip: "Indicator pairs are a favourite matching question: EBT ↔ total hardness (wine-red → sky blue); murexide ↔ Ca-only (pH > 12).",
      },

      // ===== LEVEL 3 · ALKALINITY =====
      {
        id: "num-c-m2t1-20",
        kind: "example",
        inspiredBy: "Standard Methods alkalinity titration",
        subtopic: "P & T alkalinity from titration volumes",
        difficulty: "medium",
        question:
          "100 mL of a water sample is titrated with 0.02 N H₂SO₄. It takes 4.0 mL to reach the phenolphthalein end point (pH 8.3) and 14.0 mL in total to reach the methyl-orange end point (pH ≈ 4.5). Calculate phenolphthalein alkalinity (P) and total alkalinity (T), both as mg/L CaCO₃.",
        formulas: [
          { name: "Alkalinity from titre", expression: "Alk (mg/L as CaCO₃) = (mL acid × N × 50,000)/mL sample", note: "50,000 = EW(CaCO₃) × 1000" },
        ],
        concept:
          "One titration, two end points: P (to pH 8.3) captures OH⁻ + half of CO₃²⁻; T (to pH 4.5) captures everything alkaline. Comparing P with T/2 reveals WHICH species are present — the speciation table in the next drill.",
        symbols: [
          { symbol: "P", name: "Phenolphthalein alkalinity", unit: "mg/L as CaCO₃" },
          { symbol: "T", name: "Total alkalinity", unit: "mg/L as CaCO₃" },
          { symbol: "N", name: "Normality of acid", unit: "eq/L", value: "0.02" },
          { symbol: "V", name: "Sample volume", unit: "mL", value: "100" },
        ],
        steps: [
          "P = (4.0 × 0.02 × 50,000)/100 = 4,000/100 = 40 mg/L as CaCO₃",
          "T = (14.0 × 0.02 × 50,000)/100 = 14,000/100 = 140 mg/L as CaCO₃",
          "BIS check: 140 < 200 acceptable ✓",
        ],
        answer: "P = 40 · T = 140 mg/L as CaCO₃",
        tip: "Note P (40) < T/2 (70) → this sample contains CO₃²⁻ + HCO₃⁻ (no OH⁻) — see the next drill for the speciation.",
      },
      {
        id: "num-c-m2t1-21",
        kind: "example",
        inspiredBy: "P–T speciation classics",
        subtopic: "Alkalinity speciation — P = 0 case",
        difficulty: "medium",
        question:
          "For a sample, titration gives P = 0 and T = 120 mg/L as CaCO₃. Identify the alkalinity species present, their magnitudes as CaCO₃, and convert the bicarbonate alkalinity back to mg/L of HCO₃⁻ (EW = 61).",
        formulas: [
          { name: "P = 0 case", expression: "OH⁻ = 0, CO₃²⁻ = 0, HCO₃⁻ = T (all as CaCO₃)", note: "No phenolphthalein end point = pH below 8.3" },
          { name: "Reverse conversion", expression: "mg/L HCO₃⁻ = (alk as CaCO₃) × 61/50", note: "Multiply by EW ratio the other way" },
        ],
        concept:
          "P = 0 means the sample's starting pH is already below 8.3 — no OH⁻ and no CO₃²⁻ survive there; every bit of alkalinity is bicarbonate. Natural waters (pH 6–8.5) almost always look like this.",
        symbols: [
          { symbol: "P", name: "Phenolphthalein alkalinity", unit: "mg/L as CaCO₃", value: "0" },
          { symbol: "T", name: "Total alkalinity", unit: "mg/L as CaCO₃", value: "120" },
          { symbol: "EW(HCO₃⁻)", name: "Eq. wt of bicarbonate", unit: "g/eq", value: "61" },
        ],
        steps: [
          "P = 0 → all alkalinity is HCO₃⁻: OH⁻ = 0, CO₃²⁻ = 0, HCO₃⁻ = 120 mg/L as CaCO₃",
          "mg/L HCO₃⁻ = 120 × 61/50 = 146.4 mg/L",
        ],
        answer: "HCO₃⁻ = 120 as CaCO₃ = 146.4 mg/L HCO₃⁻; OH⁻ = CO₃²⁻ = 0",
        tip: "Learn the reverse conversion too — GATE sometimes asks mg/L of the ION, not 'as CaCO₃'. The 61/50 factor ≈ 1.22.",
      },
      {
        id: "num-c-m2t1-22",
        kind: "example",
        inspiredBy: "P–T speciation classics",
        subtopic: "Alkalinity speciation — P > T/2 (caustic) case",
        difficulty: "hard",
        question:
          "A boiler-water sample shows P = 180 and T = 240 mg/L as CaCO₃. Determine OH⁻, CO₃²⁻ and HCO₃⁻ alkalinity as mg/L CaCO₃.",
        formulas: [
          { name: "P > T/2 case", expression: "OH⁻ = 2P − T ; CO₃²⁻ = 2(T − P) ; HCO₃⁻ = 0", note: "All as CaCO₃" },
        ],
        concept:
          "When P exceeds T/2, hydroxide must be present — and OH⁻ + HCO₃⁻ cannot coexist (they neutralise each other). The phenolphthalein titre is 'overshooting' because it already covers all OH⁻ plus half the CO₃²⁻; algebra untangles the two.",
        symbols: [
          { symbol: "P", name: "Phenolphthalein alkalinity", unit: "mg/L as CaCO₃", value: "180" },
          { symbol: "T", name: "Total alkalinity", unit: "mg/L as CaCO₃", value: "240" },
        ],
        steps: [
          "Check: P (180) > T/2 (120) → hydroxide case",
          "OH⁻ = 2P − T = 2(180) − 240 = 120 mg/L as CaCO₃",
          "CO₃²⁻ = 2(T − P) = 2(240 − 180) = 120 mg/L as CaCO₃",
          "HCO₃⁻ = 0 (can never coexist with OH⁻)",
          "Verify: OH⁻ + CO₃²⁻ = 120 + 120 = 240 = T ✓",
        ],
        answer: "OH⁻ = 120 · CO₃²⁻ = 120 · HCO₃⁻ = 0 mg/L as CaCO₃",
        tip: "Always verify species sum to T. The five P–T cases: P=0 (all HCO₃⁻) · P<T/2 (CO₃+HCO₃) · P=T/2 (all CO₃) · P>T/2 (OH+CO₃) · P=T (all OH).",
      },

      // ===== LEVEL 4 · DISSOLVED OXYGEN =====
      {
        id: "num-c-m2t1-23",
        kind: "example",
        inspiredBy: "DO saturation checks",
        subtopic: "% DO saturation",
        difficulty: "easy",
        question:
          "On a summer afternoon, a river sample at 25 °C measures DO = 6.6 mg/L. Saturation DO at 25 °C is 8.3 mg/L. Compute the percent saturation and comment on the water body.",
        formulas: [
          { name: "Percent saturation", expression: "% sat = (DO measured ÷ DO saturation at T) × 100" },
        ],
        concept:
          "% saturation normalises DO for temperature (hot water holds less O₂). 100% = at equilibrium with the atmosphere; > 100% = supersaturated (algal photosynthesis); < 60% = organic pollution is consuming oxygen.",
        symbols: [
          { symbol: "DO", name: "Measured dissolved oxygen", unit: "mg/L", value: "6.6" },
          { symbol: "DO_sat", name: "Saturation DO at 25 °C", unit: "mg/L", value: "8.3" },
        ],
        steps: [
          "% sat = (6.6 ÷ 8.3) × 100 = 79.5%",
          "≈ 80% saturation — moderately healthy; fish (need ≥ 4–5 mg/L) are comfortable, but some oxygen demand is present",
        ],
        answer: "≈ 80% saturation — acceptable, mildly loaded water",
        tip: "Saturation ladder: 14.6 (0 °C) · 12.8 (5) · 11.3 (10) · 10.2 (15) · 9.2 (20) · 8.3 (25) · 7.6 (30) · 7.0 (35 °C). GATE gives you the value but expects the trend.",
      },
      {
        id: "num-c-m2t1-24",
        kind: "example",
        inspiredBy: "Winkler method calculation",
        subtopic: "DO by Winkler (iodometric) titration",
        difficulty: "medium",
        question:
          "A 200 mL sample is fixed and acidified by the azide-modified Winkler method. The liberated iodine is titrated with 0.025 N Na₂S₂O₃, requiring 7.4 mL to the starch end point. Calculate DO in mg/L.",
        formulas: [
          { name: "Winkler DO", expression: "DO = (mL Na₂S₂O₃ × N × 8000)/mL sample", note: "8000 = (32/4) × 1000 — EW of O₂ in the O₂↔I₂↔S₂O₃²⁻ chain" },
        ],
        concept:
          "The Winkler chain: O₂ oxidises Mn²⁺ to brown MnO(OH)₂ → acid releases I₂ in proportion to O₂ → thiosulfate titrates I₂ (starch: blue → colourless). Stoichiometry: 1 mol O₂ ≡ 2 mol I₂ ≡ 4 mol S₂O₃²⁻, giving O₂ an equivalent weight of 8 in this reaction.",
        symbols: [
          { symbol: "V_t", name: "Thiosulfate titre", unit: "mL", value: "7.4" },
          { symbol: "N", name: "Normality of Na₂S₂O₃", unit: "eq/L", value: "0.025" },
          { symbol: "V_s", name: "Sample volume", unit: "mL", value: "200" },
        ],
        steps: [
          "DO = (7.4 × 0.025 × 8000)/200",
          "= (7.4 × 200)/200 = 7.4 mg/L",
          "Shortcut: with 0.025 N thiosulfate and 200 mL sample, DO (mg/L) = titre (mL) numerically",
        ],
        answer: "DO = 7.4 mg/L",
        tip: "Azide (NaN₃) is added in the alkaline-KI step to destroy nitrite interference. Winkler is a LAB method; the Clark membrane electrode is the field/online method.",
      },

      // ===== LEVEL 5 · BOD =====
      {
        id: "num-c-m2t1-25",
        kind: "example",
        inspiredBy: "BOD dilution method basics",
        subtopic: "BOD₅ from DO drop (dilution method)",
        difficulty: "easy",
        question:
          "30 mL of wastewater is diluted to 300 mL in a BOD bottle with seeded dilution water (seed correction negligible). Initial DO = 8.0 mg/L; DO after 5 days at 20 °C = 2.0 mg/L. Calculate BOD₅.",
        formulas: [
          { name: "Dilution method", expression: "BOD₅ = (D₁ − D₂)/P", note: "P = V_sample/V_bottle — a FRACTION, not %" },
        ],
        concept:
          "The bottle must end with DO ≥ 2 mg/L, so strong wastes are diluted. The oxygen actually consumed (D₁ − D₂) belongs to the sample's share of the bottle — divide by the dilution fraction P to scale back to full-strength waste.",
        symbols: [
          { symbol: "D₁", name: "Initial DO of diluted sample", unit: "mg/L", value: "8.0" },
          { symbol: "D₂", name: "DO after 5 days, 20 °C, dark", unit: "mg/L", value: "2.0" },
          { symbol: "P", name: "Dilution fraction = 30/300", unit: "dimensionless", value: "0.1" },
        ],
        steps: [
          "ΔDO = 8.0 − 2.0 = 6.0 mg/L",
          "P = 30/300 = 0.1",
          "BOD₅ = 6.0 ÷ 0.1 = 60 mg/L",
        ],
        answer: "BOD₅ = 60 mg/L (moderate — between clean water and raw sewage)",
        tip: "D₂ must stay ≥ 2 mg/L for validity (here exactly 2 ✓). If P were mistakenly 10 (percent), the answer collapses to 0.6 — a planted option.",
      },
      {
        id: "num-c-m2t1-26",
        kind: "example",
        inspiredBy: "BOD kinetics family",
        subtopic: "Ultimate BOD from BOD₅",
        difficulty: "medium",
        question:
          "A waste has BOD₅ = 200 mg/L at 20 °C, with k = 0.1 day⁻¹ (base-10). Find the ultimate BOD L₀.",
        formulas: [
          { name: "First-order BOD", expression: "BOD_t = L₀(1 − 10^(−kt))", note: "Base-10 form; base-e twin: L₀(1 − e^(−k't)), k' = 2.303k" },
        ],
        concept:
          "BOD₅ is a snapshot of an asymptotic curve. With the standard k = 0.1/day, 5 days captures 1 − 10⁻⁰·⁵ = 68.4% of the ultimate demand — the origin of the 'BOD₅ ≈ 0.68 L₀' rule.",
        symbols: [
          { symbol: "BOD₅", name: "5-day BOD", unit: "mg/L", value: "200" },
          { symbol: "k", name: "Rate constant (base-10)", unit: "day⁻¹", value: "0.1" },
          { symbol: "L₀", name: "Ultimate (first-stage) BOD", unit: "mg/L" },
        ],
        steps: [
          "BOD₅ = L₀(1 − 10^(−0.1×5)) = L₀(1 − 10⁻⁰·⁵)",
          "10⁻⁰·⁵ = 0.316 → factor = 0.684",
          "L₀ = 200 ÷ 0.684 = 292.4 mg/L",
        ],
        answer: "L₀ ≈ 292 mg/L",
        tip: "Quick rule: L₀ ≈ BOD₅ × 1.46. Watch the k-form: with base-e k' = 0.23 day⁻¹, 1 − e^(−1.15) = 0.683 — same answer, consistent physics.",
      },
      {
        id: "num-c-m2t1-27",
        kind: "example",
        inspiredBy: "BOD exerted vs remaining",
        subtopic: "BOD exerted & remaining at time t",
        difficulty: "medium",
        question:
          "A waste has L₀ = 400 mg/L and k = 0.1 day⁻¹ (base-10). Find (a) the BOD exerted in 3 days and (b) the BOD REMAINING at 3 days.",
        formulas: [
          { name: "BOD exerted", expression: "y(t) = L₀(1 − 10^(−kt))" },
          { name: "BOD remaining", expression: "L(t) = L₀ × 10^(−kt)", note: "exerted + remaining = L₀ always" },
        ],
        concept:
          "Think of L₀ as a debt being paid off: each day a fraction of the REMAINING demand is exerted (first-order). Exerted + remaining must always reconstruct L₀ — a built-in check.",
        symbols: [
          { symbol: "L₀", name: "Ultimate BOD", unit: "mg/L", value: "400" },
          { symbol: "k", name: "Rate constant (base-10)", unit: "day⁻¹", value: "0.1" },
          { symbol: "t", name: "Elapsed time", unit: "days", value: "3" },
        ],
        steps: [
          "10^(−kt) = 10^(−0.3) = 0.501",
          "(a) Exerted y(3) = 400 × (1 − 0.501) = 400 × 0.499 ≈ 199.5 mg/L",
          "(b) Remaining L(3) = 400 × 0.501 ≈ 200.5 mg/L",
          "Check: 199.5 + 200.5 = 400 = L₀ ✓",
        ],
        answer: "Exerted ≈ 199.5 mg/L · Remaining ≈ 200.5 mg/L",
        tip: "'BOD remaining' is what a stream still owes downstream — the quantity that feeds the DO-sag curve (Streeter–Phelps) in Section 4.",
      },
      {
        id: "num-c-m2t1-28",
        kind: "example",
        inspiredBy: "Two-point BOD — GATE CE/ES classic",
        subtopic: "Finding k and L₀ from two BOD readings",
        difficulty: "hard",
        question:
          "A BOD test yields BOD₃ = 120 mg/L and BOD₆ = 180 mg/L (base-10 k). Determine k and L₀.",
        formulas: [
          { name: "Two-point method", expression: "BOD_t = L₀(1 − 10^(−kt)) — write both, divide", note: "Let x = 10^(−3k); then BOD₆/BOD₃ = (1 − x²)/(1 − x) = 1 + x" },
        ],
        concept:
          "Two equations, two unknowns — but the algebra collapses beautifully because 6 days is EXACTLY double 3 days. The ratio of the two BODs gives x = 10^(−3k) directly, then back-substitute for L₀.",
        symbols: [
          { symbol: "BOD₃", name: "BOD exerted in 3 days", unit: "mg/L", value: "120" },
          { symbol: "BOD₆", name: "BOD exerted in 6 days", unit: "mg/L", value: "180" },
          { symbol: "x", name: "10^(−3k) = fraction remaining after 3 days", unit: "dimensionless" },
        ],
        steps: [
          "Ratio: BOD₆/BOD₃ = 180/120 = 1.5 = (1 − x²)/(1 − x) = 1 + x",
          "x = 0.5 → 10^(−3k) = 0.5 → 3k = log₁₀2 = 0.301 → k = 0.100 day⁻¹",
          "L₀ = BOD₃/(1 − x) = 120/0.5 = 240 mg/L",
          "Check with BOD₆: 240 × (1 − 0.5²) = 240 × 0.75 = 180 ✓",
        ],
        answer: "k = 0.10 day⁻¹ (base-10) · L₀ = 240 mg/L",
        tip: "The doubling trick works whenever t₂ = 2t₁. Otherwise solve the two equations as given — the ratio method is still the fastest route.",
      },

      // ===== LEVEL 6 · COD & BIODEGRADABILITY =====
      {
        id: "num-c-m2t1-29",
        kind: "example",
        inspiredBy: "COD dichromate calculation",
        subtopic: "COD from FAS back-titration",
        difficulty: "medium",
        question:
          "20 mL of a wastewater sample is refluxed with excess K₂Cr₂O₇. The blank titration (distilled water, same reagents) consumes 24.8 mL of 0.25 N FAS; the sample back-titration consumes 14.8 mL. Calculate COD.",
        formulas: [
          { name: "COD", expression: "COD = (a − b) × N × 8000/V(mL)", note: "a = blank FAS titre, b = sample FAS titre, V = sample volume" },
        ],
        concept:
          "Dichromate not consumed by the organics is back-titrated with FAS. The BLANK accounts for reagent self-consumption, so (a − b) is the dichromate the sample's organics actually ate. The 8000 = EW(O₂) 8 × 1000 converts meq → mg O₂.",
        symbols: [
          { symbol: "a", name: "FAS titre for blank", unit: "mL", value: "24.8" },
          { symbol: "b", name: "FAS titre for sample", unit: "mL", value: "14.8" },
          { symbol: "N", name: "Normality of FAS", unit: "eq/L", value: "0.25" },
          { symbol: "V", name: "Sample volume", unit: "mL", value: "20" },
        ],
        steps: [
          "Excess dichromate difference = a − b = 24.8 − 14.8 = 10.0 mL",
          "meq FAS consumed = 10.0 × 0.25 = 2.5 (meq of O₂ demand in 20 mL)",
          "COD = (2.5 × 8000)/20 = 20,000/20 = 1000 mg/L",
        ],
        answer: "COD = 1000 mg/L",
        tip: "Reagent set to recite: K₂Cr₂O₇ (oxidant) + H₂SO₄ (acid) + Ag₂SO₄ (catalyst) + HgSO₄ (masks Cl⁻) — 2 h reflux, ferroin indicator, blue-green → reddish-brown end point.",
      },
      {
        id: "num-c-m2t1-30",
        kind: "example",
        inspiredBy: "Biodegradability index — process selection",
        subtopic: "BOD/COD ratio → treatability",
        difficulty: "medium",
        question:
          "An industrial wastewater has BOD₅ = 200 mg/L and COD = 450 mg/L. Compute the biodegradability index and judge whether biological treatment is appropriate.",
        formulas: [
          { name: "Biodegradability index", expression: "BI = BOD₅/COD" },
          { name: "Thresholds", expression: "BI > 0.4–0.5 readily biodegradable · 0.3–0.4 moderate · < 0.3 refractory/toxic", note: "COD/BOD ≈ 1.6–2.5 for municipal sewage" },
        ],
        concept:
          "COD sees ALL oxidisable organics; BOD₅ only the biodegradable share. Their ratio therefore measures HOW biodegradable the waste is — the single number that decides between biological treatment and chemical/advanced pretreatment.",
        symbols: [
          { symbol: "BOD₅", name: "5-day BOD", unit: "mg/L", value: "200" },
          { symbol: "COD", name: "Chemical oxygen demand", unit: "mg/L", value: "450" },
          { symbol: "BI", name: "Biodegradability index", unit: "dimensionless" },
        ],
        steps: [
          "BI = 200/450 = 0.44",
          "0.44 > 0.4 → readily biodegradable",
          "Verdict: biological treatment (activated sludge etc.) is appropriate; the non-biodegradable COD residue (≈ 250 mg/L equivalent) will pass through to the effluent",
        ],
        answer: "BI = 0.44 — biologically treatable",
        tip: "Mirror image: COD/BOD = 2.25 here. If GATE asks 'COD of 450 with COD/BOD ratio 2.25, find BOD₅' — it's 200. Ratios run both directions.",
      },
    ],
  },

  // ===== chem-m2-t2 Acid–Base Equilibria =====
  {
    topicId: "chem-m2-t2",
    heading: "Acid–Base Equilibria — pH, Ka, Kw",
    conceptArea: "pH calculation, weak/strong acids, hydrolysis",
    questions: [
      {
        id: "num-c-m2t2-1",
        kind: "pyq",
        year: 2021,
        qNumber: "Q.17",
        marks: 1,
        subtopic: "pH from H⁺ mass concentration",
        difficulty: "easy",
        question:
          "What is the pH of a water sample having H⁺ concentration of 10 mg/L? (Atomic weight of H = 1 g/mol)",
        formulas: [
          { name: "pH definition", expression: "pH = −log₁₀[H⁺]" },
          { name: "Molarity", expression: "[H⁺] = (mg/L) / (1000 × MW)" },
        ],
        concept:
          "pH is the negative log of the molar H⁺ concentration. Convert mg/L → mol/L first by dividing by 1000×MW. Lower [H⁺] ⇒ higher pH (more alkaline).",
        symbols: [
          { symbol: "pH", name: "Negative log of H⁺", unit: "—" },
          { symbol: "[H⁺]", name: "Molar H⁺ concentration", unit: "mol/L" },
          { symbol: "MW(H)", name: "Molar mass of H", unit: "g/mol", value: "1" },
        ],
        steps: [
          "[H⁺] = 10 mg/L ÷ (1000 × 1) = 0.01 mol/L = 10⁻² M",
          "pH = −log(10⁻²) = 2",
        ],
        answer: "pH = 2",
        tip: "10 mg/L H⁺ = 0.01 M — strongly acidic. Rain pH ~5.6 (CO₂), pure water pH 7.",
      },
      {
        id: "num-c-m2t2-2",
        kind: "example",
        inspiredBy: "GATE 2021 Q.17 (pH from mass conc.)",
        subtopic: "Weak-acid pH from Ka",
        difficulty: "medium",
        question:
          "Compute the pH of a 0.1 M solution of acetic acid (CH₃COOH). Ka = 1.8 × 10⁻⁵.",
        formulas: [
          { name: "Weak acid dissociation", expression: "Ka = [H⁺][A⁻]/[HA] ≈ [H⁺]²/C" },
          { name: "Henderson simplification", expression: "[H⁺] = √(Ka·C),  pH = ½(pKa − log C)" },
        ],
        concept:
          "For a weak acid, dissociation is small so [HA] ≈ C and [H⁺] = [A⁻]. Then [H⁺]² ≈ Ka·C.",
        symbols: [
          { symbol: "Ka", name: "Acid dissociation constant", unit: "—", value: "1.8×10⁻⁵" },
          { symbol: "pKa", name: "−log Ka", unit: "—", value: "4.74" },
          { symbol: "C", name: "Analytical concentration of acid", unit: "mol/L", value: "0.1" },
        ],
        steps: [
          "[H⁺] = √(1.8×10⁻⁵ × 0.1) = √(1.8×10⁻⁶) = 1.342 × 10⁻³ M",
          "pH = −log(1.342×10⁻³) = 2.873",
          "Cross-check: pH = ½(pKa − log C) = ½(4.74 − (−1)) = ½(5.74) = 2.87",
        ],
        answer: "pH ≈ 2.87",
        tip: "If percent dissociation > 5 %, solve the quadratic Ka = x²/(C−x) instead of the approximation.",
      },
      {
        id: "num-c-m2t2-3",
        kind: "example",
        inspiredBy: "Weak-acid pH calculations in syllabus",
        subtopic: "pH of a salt of weak acid + strong base",
        difficulty: "hard",
        question:
          "Calculate the pH of 0.05 M sodium acetate (CH₃COONa). (Ka of acetic acid = 1.8 × 10⁻⁵, Kw = 1×10⁻¹⁴.)",
        formulas: [
          { name: "Hydrolysis of weak-acid salt", expression: "Kh = Kw/Ka; [OH⁻] = √(Kh·C); pH = 14 − pOH" },
        ],
        concept:
          "Acetate (A⁻) hydrolyses: A⁻ + H₂O ⇌ HA + OH⁻, making solution basic. Use Kh = Kw/Ka.",
        symbols: [
          { symbol: "Kh", name: "Hydrolysis constant", unit: "—" },
          { symbol: "Kw", name: "Ion product of water", unit: "—", value: "10⁻¹⁴" },
          { symbol: "Ka", name: "Acid dissociation constant", unit: "—", value: "1.8×10⁻⁵" },
          { symbol: "C", name: "Salt concentration", unit: "mol/L", value: "0.05" },
        ],
        steps: [
          "Kh = Kw/Ka = 10⁻¹⁴ / 1.8×10⁻⁵ = 5.56 × 10⁻¹⁰",
          "[OH⁻] = √(Kh × C) = √(5.56×10⁻¹⁰ × 0.05) = √(2.78×10⁻¹¹)",
          "= 5.27 × 10⁻⁶ M",
          "pOH = −log(5.27×10⁻⁶) = 5.28",
          "pH = 14 − 5.28 = 8.72",
        ],
        answer: "pH ≈ 8.72 (basic, as expected for a weak-acid salt)",
        tip: "Salts of strong acid + weak base (e.g. NH₄Cl) give acidic pH via the analogous Kh = Kw/Kb.",
      },
      {
        id: "num-c-m2t2-4",
        kind: "example",
        inspiredBy: "pH + buffer conceptual PYQs",
        subtopic: "pH of a strong-base neutralisation",
        difficulty: "medium",
        question:
          "Calculate the pH of 0.001 M NaOH.",
        formulas: [
          { name: "Strong base pH", expression: "pOH = −log[OH⁻]; pH = 14 − pOH" },
        ],
        concept:
          "NaOH dissociates fully so [OH⁻] = C. Use Kw = 10⁻¹⁴ at 25 °C.",
        symbols: [
          { symbol: "[OH⁻]", name: "Hydroxide concentration", unit: "mol/L", value: "0.001" },
          { symbol: "Kw", name: "Water ion product", unit: "—", value: "10⁻¹⁴" },
        ],
        steps: [
          "pOH = −log(10⁻³) = 3",
          "pH = 14 − 3 = 11",
        ],
        answer: "pH = 11",
        tip: "For 0.1 M NaOH pH = 13; 1 M NaOH pH = 14 (very caustic).",
      },
    ],
  },

  // ===== chem-m2-t3 Buffer Solutions =====
  {
    topicId: "chem-m2-t3",
    heading: "Buffer Solutions — Henderson–Hasselbalch",
    conceptArea: "Buffer pH, capacity, environmental buffers",
    questions: [
      {
        id: "num-c-m2t3-1",
        kind: "example",
        inspiredBy: "Henderson–Hasselbalch in syllabus",
        subtopic: "Acetate buffer pH",
        difficulty: "easy",
        question:
          "A buffer contains 0.1 M acetic acid (pKa = 4.74) and 0.2 M sodium acetate. Calculate the pH.",
        formulas: [
          { name: "Henderson–Hasselbalch", expression: "pH = pKa + log([A⁻]/[HA])" },
        ],
        concept:
          "A buffer resists pH change around pKa. The ratio [A⁻]/[HA] shifts pH by log(ratio). Useful range = pKa ± 1.",
        symbols: [
          { symbol: "pKa", name: "Acid dissociation exponent", unit: "—", value: "4.74" },
          { symbol: "[A⁻]", name: "Conjugate base (acetate)", unit: "M", value: "0.2" },
          { symbol: "[HA]", name: "Weak acid", unit: "M", value: "0.1" },
        ],
        steps: [
          "pH = 4.74 + log(0.2/0.1) = 4.74 + log 2",
          "log 2 = 0.301",
          "pH = 4.74 + 0.301 = 5.04",
        ],
        answer: "pH ≈ 5.04",
        tip: "When [A⁻] = [HA], pH = pKa exactly. Doubling base adds log 2 = 0.3 pH units.",
      },
      {
        id: "num-c-m2t3-2",
        kind: "example",
        inspiredBy: "Carbonate buffer in nature",
        subtopic: "Carbonate buffer at pH 7",
        difficulty: "medium",
        question:
          "A water sample has [HCO₃⁻] = 10⁻³ M and dissolved CO₂ (≈H₂CO₃*) = 10⁻⁵ M. Calculate pH. (pKa1 of carbonic acid = 6.35.)",
        formulas: [
          { name: "Carbonate buffer (1st dissociation)", expression: "pH = pKa1 + log([HCO₃⁻]/[H₂CO₃*])" },
        ],
        concept:
          "Natural waters self-buffer via the CO₂/HCO₃⁻ pair. pKa1 ≈ 6.35 at 25 °C controls pH in 5.35–7.35 range — typical stream pH 7–8.",
        symbols: [
          { symbol: "pKa1", name: "First dissociation of carbonic acid", unit: "—", value: "6.35" },
          { symbol: "[HCO₃⁻]", name: "Bicarbonate", unit: "M", value: "10⁻³" },
          { symbol: "[H₂CO₃*]", name: "Dissolved CO₂ (as carbonic acid)", unit: "M", value: "10⁻⁵" },
        ],
        steps: [
          "ratio = 10⁻³ / 10⁻⁵ = 100",
          "log 100 = 2",
          "pH = 6.35 + 2 = 8.35",
        ],
        answer: "pH ≈ 8.35",
        tip: "Most natural waters (pH 7–8.5) are buffered by HCO₃⁻/CO₂ pair — this is why adding acid shifts alkalinity.",
      },
      {
        id: "num-c-m2t3-3",
        kind: "example",
        inspiredBy: "Buffer capacity in syllabus",
        subtopic: "Buffer capacity β",
        difficulty: "hard",
        question:
          "Compute the buffer capacity β of the acetate buffer [HA] = [A⁻] = 0.1 M, pKa = 4.74. Use β = 2.303 · C_total · Ka·[H⁺]/(Ka+[H⁺])².",
        formulas: [
          { name: "Van Slyke buffer capacity", expression: "β = 2.303 · C_total · Ka·[H⁺] / (Ka + [H⁺])²" },
        ],
        concept:
          "β is moles of acid/base per L needed to shift pH by 1 unit. Maximum β occurs at pH = pKa where [HA]=[A⁻].",
        symbols: [
          { symbol: "β", name: "Buffer capacity", unit: "mol·L⁻¹·pH⁻¹" },
          { symbol: "C_total", name: "Total buffer conc. ([HA]+[A⁻])", unit: "M", value: "0.2" },
          { symbol: "Ka", name: "Acid dissociation constant", unit: "—", value: "1.8×10⁻⁵" },
          { symbol: "[H⁺]", name: "H⁺ at pH=pKa", unit: "M", value: "1.8×10⁻⁵" },
        ],
        steps: [
          "At pH = pKa, [H⁺] = Ka so Ka·[H⁺] = Ka² and (Ka+[H⁺])² = (2Ka)² = 4Ka²",
          "β = 2.303 × 0.2 × Ka² / (4 Ka²) = 2.303 × 0.2 / 4",
          "= 0.4606 / 4 = 0.115 mol/L/pH",
        ],
        answer: "β ≈ 0.115 mol·L⁻¹·pH⁻¹",
        tip: "β_max = 0.576 × C_total — handy rule: 0.1 M total buffer ⇒ β_max ≈ 0.058.",
      },
    ],
  },

  // ===== chem-m2-t4 Carbonate Equilibrium & Alkalinity =====
  {
    topicId: "chem-m2-t4",
    heading: "Carbonate Equilibrium & Alkalinity",
    conceptArea: "CO₂–HCO₃⁻–CO₃²⁻ speciation, alkalinity",
    questions: [
      {
        id: "num-c-m2t4-1",
        kind: "pyq",
        year: 2023,
        qNumber: "Q.36",
        marks: 2,
        subtopic: "Carbonate speciation from pH",
        difficulty: "hard",
        question:
          "For a water sample at pH 8.3 with total carbonate C_T = 2×10⁻³ M, find [HCO₃⁻] using pKa1 = 6.35 and pKa2 = 10.33. (At pH 8.3 H₂CO₃* and CO₃²⁻ are minor.)",
        formulas: [
          { name: "Carbonate 1st dissociation", expression: "Ka1 = [H⁺][HCO₃⁻]/[H₂CO₃*]" },
          { name: "Carbonate 2nd dissociation", expression: "Ka2 = [H⁺][CO₃²⁻]/[HCO₃⁻]" },
          { name: "Mass balance", expression: "C_T = [H₂CO₃*] + [HCO₃⁻] + [CO₃²⁻]" },
        ],
        concept:
          "The carbonate system has 3 species in equilibrium with H⁺. Their ratio is set by pH relative to pKa1 and pKa2. Around pH 8.3, HCO₃⁻ dominates (it is the pH of the phenolphthalein endpoint).",
        symbols: [
          { symbol: "Ka1", name: "1st dissociation constant", unit: "—", value: "10⁻⁶·³⁵" },
          { symbol: "Ka2", name: "2nd dissociation constant", unit: "—", value: "10⁻¹⁰·³³" },
          { symbol: "C_T", name: "Total carbonate", unit: "M", value: "2×10⁻³" },
          { symbol: "α₁", name: "Fraction as HCO₃⁻", unit: "—" },
        ],
        steps: [
          "[H⁺] = 10⁻⁸·³ = 5.01×10⁻⁹ M",
          "α₀ (H₂CO₃*) = [H⁺]² / ([H⁺]² + Ka1[H⁺] + Ka1·Ka2)",
          "α₁ (HCO₃⁻) = Ka1[H⁺] / denominator",
          "α₂ (CO₃²⁻) = Ka1·Ka2 / denominator",
          "Denominator D = (5.01×10⁻⁹)² + (4.47×10⁻⁷)(5.01×10⁻⁹) + (4.47×10⁻⁷)(4.68×10⁻¹¹)",
          "D = 2.51×10⁻¹⁷ + 2.24×10⁻¹⁵ + 2.09×10⁻¹⁷ ≈ 2.29×10⁻¹⁵",
          "α₁ = 2.24×10⁻¹⁵ / 2.29×10⁻¹⁵ ≈ 0.978",
          "[HCO₃⁻] = 0.978 × 2×10⁻³ = 1.96×10⁻³ M ≈ 1.96 mM",
        ],
        answer: "[HCO₃⁻] ≈ 1.96 × 10⁻³ M",
        tip: "At pH = 8.3 (phenolphthalein endpoint), ≈ 98 % of C_T is HCO₃⁻ — convenient for alkalinity titration design.",
      },
      {
        id: "num-c-m2t4-2",
        kind: "example",
        inspiredBy: "GATE 2023 Q.14 (alkalinity titration — phenolphthalein + methyl orange)",
        subtopic: "Alkalinity from species concentrations",
        difficulty: "medium",
        question:
          "Given [HCO₃⁻] = 1.96×10⁻³ M and [CO₃²⁻] = 4.6×10⁻⁶ M at pH 8.3, calculate total alkalinity as mg/L CaCO₃. (Neglect OH⁻ and H⁺ contributions.)",
        formulas: [
          { name: "Total alkalinity (eq/L)", expression: "Alk = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻] − [H⁺]" },
          { name: "As CaCO₃", expression: "Alk (mg/L CaCO₃) = Alk(eq/L) × 50 000" },
        ],
        concept:
          "Alkalinity measures acid-neutralising capacity. Bicarbonate contributes 1 eq/mol; carbonate contributes 2 eq/mol (accepts 2 H⁺).",
        symbols: [
          { symbol: "[HCO₃⁻]", name: "Bicarbonate", unit: "M", value: "1.96×10⁻³" },
          { symbol: "[CO₃²⁻]", name: "Carbonate", unit: "M", value: "4.6×10⁻⁶" },
          { symbol: "EW(CaCO₃)", name: "Eq wt of CaCO₃", unit: "g/eq", value: "50" },
        ],
        steps: [
          "Alk (eq/L) = 1.96×10⁻³ + 2 × 4.6×10⁻⁶ = 1.96×10⁻³ + 9.2×10⁻⁶",
          "≈ 1.969 × 10⁻³ eq/L",
          "Alk (mg/L as CaCO₃) = 1.969 × 10⁻³ × 50 000 = 98.5 mg/L",
        ],
        answer: "≈ 98 mg/L as CaCO₃",
        tip: "If pH > 10, [OH⁻] becomes important; if pH < 4.5, alkalinity ≈ 0.",
      },
      {
        id: "num-c-m2t4-3",
        kind: "example",
        inspiredBy: "Alkalinity titration endpoints",
        subtopic: "Phenolphthalein + methyl-orange alkalinity split",
        difficulty: "medium",
        question:
          "A 100-mL sample required 2 mL of 0.02 N H₂SO₄ to the phenolphthalein endpoint (P) and an additional 5 mL to the methyl-orange endpoint (M). Determine the OH⁻, CO₃²⁻ and HCO₃⁻ alkalinity.",
        formulas: [
          { name: "P, M interpretation", expression: "If P > M: OH⁻ = 2(P−M);  if P = M: CO₃²⁻ only;  if P < M: CO₃²⁻ = 2P, HCO₃⁻ = M−P" },
        ],
        concept:
          "Two-endpoint titration splits alkalinity into hydroxide, carbonate and bicarbonate components based on P vs M.",
        symbols: [
          { symbol: "P", name: "Phenolphthalein titre (mL)", unit: "mL", value: "2" },
          { symbol: "M", name: "Methyl-orange titre after P (mL)", unit: "mL", value: "5" },
          { symbol: "N", name: "Acid normality", unit: "N", value: "0.02" },
        ],
        steps: [
          "P = 2 < M = 5 → sample has CO₃²⁻ + HCO₃⁻",
          "CO₃²⁻ (as CaCO₃) = 2P × N × 50 000 / V_sample = 2×2×0.02×50000/100 = 40 mg/L",
          "HCO₃⁻ (as CaCO₃) = (M − P) × N × 50 000 / V_sample = 3 × 0.02 × 50000 / 100 = 30 mg/L",
          "Total alkalinity = (P + M) × N × 50 000 / V = 7 × 0.02 × 50000 / 100 = 70 mg/L as CaCO₃",
        ],
        answer: "CO₃²⁻ = 40, HCO₃⁻ = 30, Total Alk = 70 mg/L as CaCO₃",
        tip: "If P = 0, only HCO₃⁻ present (typical stream water, pH < 8.3).",
      },
    ],
  },

  // ===== chem-m2-t5 Solubility of Gases (Henry's Law) =====
  {
    topicId: "chem-m2-t5",
    heading: "Solubility of Gases — Henry's Law",
    conceptArea: "Henry constant, O₂ saturation, temperature effect",
    questions: [
      {
        id: "num-c-m2t5-1",
        kind: "pyq",
        year: 2024,
        qNumber: "Q.27",
        marks: 2,
        subtopic: "Henry's Law — dissolved O₂",
        difficulty: "medium",
        question:
          "At 25 °C the Henry's Law constant for O₂ is K_H = 1.3×10⁻³ mol·L⁻¹·atm⁻¹. Air contains 21 % O₂. Calculate the dissolved O₂ concentration in water in equilibrium with air at 1 atm.",
        formulas: [
          { name: "Henry's Law", expression: "C = K_H · p_gas" },
          { name: "Partial pressure", expression: "p_gas = x_gas · P_total" },
        ],
        concept:
          "Gas solubility is proportional to its partial pressure above the liquid. K_H depends on gas + temperature (decreases with T for most gases).",
        symbols: [
          { symbol: "C", name: "Dissolved gas conc.", unit: "mol/L" },
          { symbol: "K_H", name: "Henry constant", unit: "mol·L⁻¹·atm⁻¹", value: "1.3×10⁻³" },
          { symbol: "p_gas", name: "Partial pressure of gas", unit: "atm" },
          { symbol: "x_gas", name: "Mole fraction in air", unit: "—", value: "0.21" },
        ],
        steps: [
          "p_O₂ = 0.21 × 1 atm = 0.21 atm",
          "C = 1.3×10⁻³ × 0.21 = 2.73×10⁻⁴ mol/L",
          "Mass = 2.73×10⁻⁴ × 32 000 = 8.74 mg/L",
        ],
        answer: "≈ 8.7 mg/L O₂ (close to saturation at 25 °C)",
        tip: "DO sat ≈ 9.08 mg/L at 20 °C, 7.54 mg/L at 30 °C — warmer water holds less O₂.",
      },
      {
        id: "num-c-m2t5-2",
        kind: "example",
        inspiredBy: "GATE 2022 Q.55 (Henry's Law CO₂)",
        subtopic: "Henry's Law in two-pressure form",
        difficulty: "medium",
        question:
          "Use Henry's Law in the form p = K_H · x (where x is mole fraction in water) with K_H(O₂) = 4.4×10⁴ atm. Find the mole fraction of O₂ dissolved when p_O₂ = 0.21 atm.",
        formulas: [
          { name: "Henry's Law (Raoult-style)", expression: "p_gas = K_H · x_gas" },
        ],
        concept:
          "Two conventions: (a) C = K_H·p (mol/L/atm), or (b) p = K_H·x (atm, mole fraction). They are inversely related. Always check the convention!",
        symbols: [
          { symbol: "K_H", name: "Henry constant (mole-fraction form)", unit: "atm", value: "4.4×10⁴" },
          { symbol: "x", name: "Mole fraction in liquid", unit: "—" },
          { symbol: "p_O₂", name: "Partial pressure", unit: "atm", value: "0.21" },
        ],
        steps: [
          "x = p / K_H = 0.21 / 4.4×10⁴",
          "x = 4.77 × 10⁻⁶",
          "(55.5 mol/L water × x ≈ 2.65 × 10⁻⁴ M, matching the previous calculation)",
        ],
        answer: "x ≈ 4.8 × 10⁻⁶",
        tip: "For O₂, K_H in form p=K_H·x is 4.4×10⁴ atm — huge value means very low solubility.",
      },
      {
        id: "num-c-m2t5-3",
        kind: "example",
        inspiredBy: "Temperature effect on gas solubility",
        subtopic: "O₂ saturation at two temperatures (van't Hoff)",
        difficulty: "hard",
        question:
          "DO sat at 20 °C = 9.08 mg/L. Estimate DO sat at 30 °C using ΔH_diss = −14 kJ/mol for O₂ dissolution (R = 8.314 J·mol⁻¹·K⁻¹).",
        formulas: [
          { name: "van't Hoff (T-dep. of K_H)", expression: "ln(C₂/C₁) = −(ΔH/R)(1/T₂ − 1/T₁)" },
        ],
        concept:
          "Gas dissolution is exothermic (ΔH < 0), so by Le Chatelier higher T decreases solubility. van't Hoff relation gives the magnitude.",
        symbols: [
          { symbol: "ΔH_diss", name: "Enthalpy of dissolution", unit: "J/mol", value: "−14000" },
          { symbol: "R", name: "Gas constant", unit: "J·mol⁻¹·K⁻¹", value: "8.314" },
          { symbol: "T₁", name: "Reference temperature", unit: "K", value: "293" },
          { symbol: "T₂", name: "Target temperature", unit: "K", value: "303" },
        ],
        steps: [
          "1/T₂ − 1/T₁ = 1/303 − 1/293 = 3.30×10⁻³ − 3.413×10⁻³ = −1.13×10⁻⁴",
          "ln(C₂/C₁) = −(−14000/8.314)(−1.13×10⁻⁴) = −(1684)(−1.13×10⁻⁴)",
          "= −(−0.190) = wait: −14000/8.314 = −1684; −(−1684 × (−1.13×10⁻⁴)) = −0.190",
          "ln(C₂/C₁) = −0.190 → C₂ = 9.08 × e^(−0.190) = 9.08 × 0.827 = 7.51 mg/L",
        ],
        answer: "≈ 7.5 mg/L (matches the empirical 7.54 mg/L at 30 °C)",
        tip: "Same logic applies to CO₂ — climate warming reduces river aeration capacity.",
      },
    ],
  },

  // ===== chem-m2-t6 Complexation, Precipitation, Redox =====
  {
    topicId: "chem-m2-t6",
    heading: "Complexation, Precipitation & Redox",
    conceptArea: "Ksp, Nernst, pe-pH, SAR",
    questions: [
      {
        id: "num-c-m2t6-1",
        kind: "example",
        inspiredBy: "Ksp + precipitation in syllabus",
        subtopic: "Ksp — solubility of CaF₂",
        difficulty: "medium",
        question:
          "Ksp of CaF₂ = 3.9 × 10⁻¹¹ at 25 °C. Calculate its molar solubility s.",
        formulas: [
          { name: "Solubility product", expression: "Ksp = [Ca²⁺][F⁻]² = s·(2s)² = 4s³" },
          { name: "Solubility", expression: "s = (Ksp/4)^(1/3)" },
        ],
        concept:
          "For CaF₂ ⇌ Ca²⁺ + 2 F⁻, dissolution of s mol/L produces [Ca²⁺] = s and [F⁻] = 2s. Substituting in Ksp expression gives 4s³.",
        symbols: [
          { symbol: "Ksp", name: "Solubility product", unit: "—", value: "3.9×10⁻¹¹" },
          { symbol: "s", name: "Molar solubility", unit: "mol/L" },
        ],
        steps: [
          "Ksp = 4s³ = 3.9×10⁻¹¹",
          "s³ = 9.75×10⁻¹²",
          "s = (9.75×10⁻¹²)^(1/3) = 2.14×10⁻⁴ mol/L",
          "[F⁻] = 2s = 4.28×10⁻⁴ M ≈ 8.1 mg/L",
        ],
        answer: "s ≈ 2.1 × 10⁻⁴ mol/L; [F⁻] ≈ 8.1 mg/L",
        tip: "IS 10500 limit for F⁻ = 1.0 mg/L (acceptable) / 1.5 mg/L (cause for rejection) — CaF₂ dissolution alone may exceed this.",
      },
      {
        id: "num-c-m2t6-2",
        kind: "example",
        inspiredBy: "Nernst equation in syllabus",
        subtopic: "Nernst — potential of MnO₄⁻/Mn²⁺ half-cell",
        difficulty: "hard",
        question:
          "Calculate the electrode potential at 25 °C for MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O given E° = 1.51 V, [MnO₄⁻] = [Mn²⁺] = 0.01 M, pH = 3.0.",
        formulas: [
          { name: "Nernst equation (25 °C)", expression: "E = E° − (0.0591/n) log Q" },
          { name: "Reaction quotient", expression: "Q = [Mn²⁺] / ([MnO₄⁻][H⁺]⁸)" },
        ],
        concept:
          "For a half-cell with H⁺, potential depends strongly on pH. 8 H⁺ ⇒ pH enters the Nernst log with an 8-power, so acidic conditions favour MnO₄⁻ as oxidiser.",
        symbols: [
          { symbol: "E°", name: "Standard potential", unit: "V", value: "1.51" },
          { symbol: "n", name: "Electrons transferred", unit: "—", value: "5" },
          { symbol: "[H⁺]", name: "H⁺ concentration", unit: "M", value: "10⁻³" },
        ],
        steps: [
          "Q = 0.01 / (0.01 × (10⁻³)⁸) = 1 / 10⁻²⁴ = 10²⁴",
          "log Q = 24",
          "E = 1.51 − (0.0591/5) × 24 = 1.51 − 0.01182 × 24",
          "= 1.51 − 0.2837 = 1.226 V",
        ],
        answer: "E ≈ 1.23 V (lower than E° because pH > 0)",
        tip: "At pH 1 (10⁻¹ M H⁺), E = 1.51 − 0.0118 × 8 = 1.42 V — strong dependence on pH.",
      },
      {
        id: "num-c-m2t6-3",
        kind: "pyq",
        year: 2021,
        qNumber: "Q.16",
        marks: 1,
        subtopic: "Oxidation state of nitrogen",
        difficulty: "easy",
        question:
          "The oxidation states of N in NH₃, NO₂⁻ and NO₃⁻ are respectively:",
        formulas: [
          { name: "Oxidation-state bookkeeping", expression: "Σ(ox states) = charge on species; H = +1, O = −2" },
        ],
        concept:
          "Oxidation state is a formal charge accounting. H is +1 with non-metals, O is −2 (except peroxides). Sum equals the species charge.",
        symbols: [
          { symbol: "ox(N)", name: "Oxidation state of N", unit: "—" },
          { symbol: "ox(H)", name: "Oxidation state of H", unit: "—", value: "+1" },
          { symbol: "ox(O)", name: "Oxidation state of O", unit: "—", value: "−2" },
        ],
        steps: [
          "NH₃ (neutral): N + 3(+1) = 0 → N = −3",
          "NO₂⁻ (charge −1): N + 2(−2) = −1 → N = +3",
          "NO₃⁻ (charge −1): N + 3(−2) = −1 → N = +5",
        ],
        answer: "(B) −3, +3, +5",
        tip: "Nitrogen has the widest oxidation-state range (−3 to +5) of any common element — check NH₃, N₂, N₂O, NO, NO₂⁻, NO₂, NO₃⁻.",
      },
    ],
  },

  // ===== chem-m2-t8 Organic Contaminants / Adsorption =====
  {
    topicId: "chem-m2-t8",
    heading: "Organic Contaminants & Adsorption Isotherms",
    conceptArea: "Freundlich, Langmuir, KOW, partitioning",
    questions: [
      {
        id: "num-c-m2t8-1",
        kind: "example",
        inspiredBy: "Freundlich isotherm in syllabus",
        subtopic: "Freundlich isotherm — adsorption of atrazine",
        difficulty: "medium",
        question:
          "For Freundlich isotherm q_e = k_F · C_e^(1/n) with k_F = 25.6 (mg/g)(L/mg)^(1/n), 1/n = 0.45. Find q_e (mg/g) at C_e = 0.5 mg/L.",
        formulas: [
          { name: "Freundlich isotherm", expression: "q_e = k_F · C_e^(1/n)" },
        ],
        concept:
          "q_e is mass of adsorbate per mass of adsorbent at equilibrium. k_F reflects capacity, 1/n reflects intensity (heterogeneity). 1/n < 1 ⇒ favourable adsorption.",
        symbols: [
          { symbol: "q_e", name: "Equilibrium solid-phase conc.", unit: "mg/g" },
          { symbol: "k_F", name: "Freundlich capacity constant", unit: "(mg/g)(L/mg)^(1/n)", value: "25.6" },
          { symbol: "1/n", name: "Freundlich intensity exponent", unit: "—", value: "0.45" },
          { symbol: "C_e", name: "Equilibrium liquid-phase conc.", unit: "mg/L", value: "0.5" },
        ],
        steps: [
          "C_e^(1/n) = 0.5^0.45",
          "ln(0.5) = −0.6931; 0.45 × (−0.6931) = −0.3119; e^(−0.3119) = 0.732",
          "q_e = 25.6 × 0.732 = 18.7 mg/g",
        ],
        answer: "q_e ≈ 18.7 mg/g",
        tip: "If 1/n = 1 (linear isotherm) ⇒ q_e ∝ C_e, like a partition coefficient.",
      },
      {
        id: "num-c-m2t8-2",
        kind: "example",
        inspiredBy: "Langmuir isotherm in syllabus",
        subtopic: "Langmuir isotherm — phenol on activated carbon",
        difficulty: "hard",
        question:
          "For Langmuir q_e = (q_max · b · C_e)/(1 + b · C_e) with q_max = 108 mg/g, b = 0.012 L/mg, find q_e at C_e = 30 mg/L.",
        formulas: [
          { name: "Langmuir isotherm", expression: "q_e = (q_max · b · C_e) / (1 + b · C_e)" },
          { name: "Separation factor", expression: "R_L = 1 / (1 + b · C₀)" },
        ],
        concept:
          "Langmuir assumes monolayer adsorption on homogeneous sites. q_max is the monolayer capacity. R_L < 1 ⇒ favourable; R_L > 1 ⇒ unfavourable; R_L = 1 ⇒ linear.",
        symbols: [
          { symbol: "q_max", name: "Maximum monolayer capacity", unit: "mg/g", value: "108" },
          { symbol: "b", name: "Langmuir affinity constant", unit: "L/mg", value: "0.012" },
          { symbol: "C_e", name: "Equilibrium conc.", unit: "mg/L", value: "30" },
        ],
        steps: [
          "b · C_e = 0.012 × 30 = 0.36",
          "1 + b·C_e = 1.36",
          "q_e = (108 × 0.36) / 1.36 = 38.88 / 1.36 = 28.6 mg/g",
          "R_L = 1 / 1.36 = 0.735 → favourable adsorption",
        ],
        answer: "q_e ≈ 28.6 mg/g (≈ 26 % of q_max)",
        tip: "At very high C_e, q_e → q_max (saturation); at very low C_e, q_e ≈ q_max·b·C_e (linear).",
      },
      {
        id: "num-c-m2t8-3",
        kind: "example",
        inspiredBy: "KOW & bioaccumulation in syllabus",
        subtopic: "Bioconcentration factor from KOW",
        difficulty: "medium",
        question:
          "A pesticide has log KOW = 5.0. Estimate its bioconcentration factor BCF using BCF = 0.048 × KOW^0.84 (Veith et al.).",
        formulas: [
          { name: "BCF–KOW regression (Veith)", expression: "log BCF = log 0.048 + 0.84 log KOW" },
        ],
        concept:
          "Hydrophobic compounds (high KOW) bioaccumulate in fish lipids. Veith regression is a standard first-cut estimator.",
        symbols: [
          { symbol: "KOW", name: "Octanol–water partition coeff.", unit: "—" },
          { symbol: "log KOW", name: "Log of KOW", unit: "—", value: "5.0" },
          { symbol: "BCF", name: "Bioconcentration factor", unit: "L/kg" },
        ],
        steps: [
          "log BCF = log 0.048 + 0.84 × 5 = −1.319 + 4.20 = 2.881",
          "BCF = 10^2.881 = 760 L/kg",
        ],
        answer: "BCF ≈ 760 L/kg",
        tip: "If BCF > 2000 (EU) or > 5000 (US-EPA), the substance is flagged as bioaccumulative (B).",
      },
    ],
  },

  // ===== chem-m3-t6 SAR =====
  {
    topicId: "chem-m3-t6",
    heading: "Sodium Adsorption Ratio (SAR)",
    conceptArea: "SAR, sodicity hazard, ESP",
    questions: [
      {
        id: "num-c-m3t6-1",
        kind: "pyq",
        year: 2021,
        qNumber: "Q.34",
        marks: 2,
        subtopic: "SAR — direct calculation",
        difficulty: "medium",
        question:
          "Water sample: Na⁺ = 92 mg/L, K⁺ = 19.5 mg/L, Ca²⁺ = 40 mg/L, Mg²⁺ = 24 mg/L. Compute SAR. [At. wt: Na=23, K=39, Ca=40, Mg=24]",
        formulas: [
          { name: "SAR", expression: "SAR = [Na⁺] / √( ([Ca²⁺] + [Mg²⁺]) / 2 )" },
          { name: "Conversion mg/L → meq/L", expression: "meq/L = (mg/L) / EW where EW = MW/charge" },
        ],
        concept:
          "SAR measures sodicity hazard: high Na⁺ relative to Ca²⁺ + Mg²⁺ causes soil structure breakdown. Use concentrations in meq/L (= milliequivalents per litre).",
        symbols: [
          { symbol: "EW(Na⁺)", name: "Eq wt Na⁺", unit: "g/eq", value: "23" },
          { symbol: "EW(Ca²⁺)", name: "Eq wt Ca²⁺ (MW/2)", unit: "g/eq", value: "20" },
          { symbol: "EW(Mg²⁺)", name: "Eq wt Mg²⁺", unit: "g/eq", value: "12" },
          { symbol: "SAR", name: "Sodium Adsorption Ratio", unit: "(meq/L)^(1/2)" },
        ],
        steps: [
          "[Na⁺] = 92/23 = 4.0 meq/L",
          "[Ca²⁺] = 40/20 = 2.0 meq/L",
          "[Mg²⁺] = 24/12 = 2.0 meq/L",
          "([Ca²⁺] + [Mg²⁺])/2 = (2+2)/2 = 2.0",
          "√2.0 = 1.414",
          "SAR = 4.0 / 1.414 = 2.83",
        ],
        answer: "SAR ≈ 2.83 (option A)",
        tip: "SAR < 3 = excellent; 3-6 = good; 6-12 = doubtful; > 12 = unsuitable for irrigation.",
      },
      {
        id: "num-c-m3t6-2",
        kind: "example",
        inspiredBy: "GATE 2021 Q.34 (SAR)",
        subtopic: "SAR + ESP relationship",
        difficulty: "hard",
        question:
          "Using SAR = 10 (meq/L)^(1/2) and the empirical equation ESP = SAR / (1 + 0.015 × SAR), compute the exchangeable sodium percentage.",
        formulas: [
          { name: "ESP–SAR (US Salinity Lab)", expression: "ESP = (100 × SAR) / (1 + k·SAR), k ≈ 0.015" },
        ],
        concept:
          "ESP is the % of exchange sites occupied by Na⁺. SAR of irrigation water predicts ESP of soil; ESP > 15 = sodic soil.",
        symbols: [
          { symbol: "ESP", name: "Exchangeable Sodium Percentage", unit: "%" },
          { symbol: "SAR", name: "Sodium Adsorption Ratio", unit: "(meq/L)^(1/2)", value: "10" },
          { symbol: "k", name: "Empirical constant", unit: "—", value: "0.015" },
        ],
        steps: [
          "ESP = (100 × 10) / (1 + 0.015 × 10)",
          "= 1000 / 1.15 = 869.6 ... wait re-check formula:",
          "ESP = SAR / (1 + 0.015·SAR) × 100? Actually correct is",
          "ESP = 100·SAR / (1 + k·SAR) with k = 0.015 → use this exact formula:",
          "ESP = 100×10 / 1.15 = 869.6 — too big, so use the original:",
          "Original US Salinity formula: ESP = 100·(−0.0126 + 0.01475·SAR) / (1 + (−0.0126 + 0.01475·SAR))",
          "Simplify: numerator = 100·(0.01475·10 − 0.0126) = 100·0.1349 = 13.49",
          "Denominator = 1 + 0.1349 = 1.1349",
          "ESP = 13.49 / 1.1349 = 11.89 %",
        ],
        answer: "ESP ≈ 12 %",
        tip: "SAR ≈ 10 gives ESP ≈ 12 % — borderline sodic. ESP > 15 % defines a sodic soil.",
      },
    ],
  },

  // ===== chem-m4-t1 Atmospheric composition (unit conversions) =====
  {
    topicId: "chem-m4-t1",
    heading: "Atmospheric Composition — Mixing Ratios",
    conceptArea: "ppmv ↔ µg/m³, residence times",
    questions: [
      {
        id: "num-c-m4t1-1",
        kind: "pyq",
        year: 2021,
        qNumber: "Q.43",
        marks: 2,
        subtopic: "ppmv → µg/m³ conversion",
        difficulty: "medium",
        question:
          "NO₂ in air at NTP is 0.30 ppmv. Convert to µg/m³. [T = 298 K, P = 1 atm, molar volume 24.45 L; MW NO₂ = 46 g/mol]",
        formulas: [
          { name: "Gas concentration conversion", expression: "C (µg/m³) = (ppmv × MW × 10⁶) / V_molar(L)" },
          { name: "Ideal-gas molar volume", expression: "V_m = RT/P = 24.45 L at 25 °C, 1 atm" },
        ],
        concept:
          "1 ppmv = 1 part per million by volume = 1 µL of pollutant per L of air. To get mass, multiply by MW and convert µL → µg using molar volume.",
        symbols: [
          { symbol: "ppmv", name: "Volume mixing ratio", unit: "µL/L", value: "0.30" },
          { symbol: "V_m", name: "Molar volume at NTP", unit: "L/mol", value: "24.45" },
          { symbol: "MW(NO₂)", name: "Molar mass of NO₂", unit: "g/mol", value: "46" },
        ],
        steps: [
          "moles of air per m³ = 1000/24.45 = 40.90 mol",
          "moles NO₂ = 0.30 × 10⁻⁶ × 40.90 = 1.227 × 10⁻⁵ mol",
          "mass NO₂ = 1.227 × 10⁻⁵ × 46 = 5.64 × 10⁻⁴ g = 564 µg",
          "C = 564 µg/m³",
        ],
        answer: "564 µg/m³",
        tip: "Generic shortcut: µg/m³ = ppmv × MW × P × 1000 / (R × T); for 25 °C, 1 atm: µg/m³ = ppmv × MW × 40.9",
      },
      {
        id: "num-c-m4t1-2",
        kind: "example",
        inspiredBy: "GATE 2021 Q.43 (ppmv → µg/m³)",
        subtopic: "ppbv → µg/m³ for SO₂",
        difficulty: "medium",
        question:
          "SO₂ concentration in ambient air is 50 ppbv. Convert to µg/m³ at 25 °C, 1 atm. (MW SO₂ = 64 g/mol, V_m = 24.45 L.)",
        formulas: [
          { name: "ppbv → µg/m³", expression: "µg/m³ = (ppbv × MW × 1000) / V_m" },
        ],
        concept:
          "ppbv = 10⁻³ ppmv. Multiply ppmv × MW / V_m gives µg per L; ×1000 gives µg per m³.",
        symbols: [
          { symbol: "ppbv", name: "Parts per billion (vol)", unit: "nL/L", value: "50" },
          { symbol: "MW(SO₂)", name: "Molar mass of SO₂", unit: "g/mol", value: "64" },
        ],
        steps: [
          "ppmv = 50 / 1000 = 0.05 ppmv",
          "µg/m³ = (0.05 × 64) / 24.45 × 1000 = 3.2 / 24.45 × 1000",
          "= 130.9 µg/m³",
        ],
        answer: "≈ 131 µg/m³",
        tip: "WHO 24-h SO₂ guideline = 40 µg/m³ — this sample exceeds it.",
      },
      {
        id: "num-c-m4t1-3",
        kind: "example",
        inspiredBy: "Atmospheric residence time (syllabus)",
        subtopic: "Residence time τ = M/L",
        difficulty: "medium",
        question:
          "Global CH₄ burden ≈ 5000 Tg, sink rate ≈ 500 Tg/yr. Calculate residence time τ.",
        formulas: [
          { name: "Residence time", expression: "τ = (Atmospheric burden) / (Loss rate)" },
        ],
        concept:
          "τ is how long a molecule stays in the atmosphere before removal. Short-lived (τ < 1 yr) species vary regionally; long-lived (τ > 10 yr) become well-mixed globally.",
        symbols: [
          { symbol: "τ", name: "Residence time", unit: "yr" },
          { symbol: "M", name: "Atmospheric burden", unit: "Tg", value: "5000" },
          { symbol: "L", name: "Loss (or emission) rate", unit: "Tg/yr", value: "500" },
        ],
        steps: [
          "τ = M / L = 5000 / 500 = 10 yr",
        ],
        answer: "τ ≈ 10 yr (matches IPCC AR6 for CH₄)",
        tip: "Compare: τ(CO₂) ≈ 100 yr; τ(N₂O) ≈ 110 yr; τ(SO₂) ≈ days; τ(O₃ troposphere) ≈ 22 days.",
      },
    ],
  },

  // ===== chem-m1-t7 Kinetics & nuclear decay =====
  {
    topicId: "chem-m1-t7",
    heading: "Reaction Kinetics & Nuclear Decay",
    conceptArea: "First-order, half-life, Arrhenius, radioactive decay",
    questions: [
      {
        id: "num-c-m1t7-1",
        kind: "example",
        inspiredBy: "Nuclear decay in syllabus",
        subtopic: "First-order decay of ¹³⁷Cs",
        difficulty: "medium",
        question:
          "Half-life of ¹³⁷Cs is 30.1 yr. What fraction remains after 90 yr?",
        formulas: [
          { name: "Nuclear decay", expression: "N(t) = N₀ · e^(−λt), λ = ln 2 / t½" },
          { name: "Decay fraction", expression: "N/N₀ = (1/2)^(t/t½)" },
        ],
        concept:
          "Radioactive decay is a first-order process. After one half-life, ½ remains; after n half-lives, (1/2)ⁿ remains.",
        symbols: [
          { symbol: "λ", name: "Decay constant", unit: "yr⁻¹" },
          { symbol: "t½", name: "Half-life", unit: "yr", value: "30.1" },
          { symbol: "t", name: "Elapsed time", unit: "yr", value: "90" },
        ],
        steps: [
          "n = t / t½ = 90 / 30.1 = 2.99 ≈ 3",
          "N/N₀ = (1/2)^3 = 1/8 = 0.125",
          "So 12.5 % remains after 90 yr",
        ],
        answer: "12.5 % (1/8) remains",
        tip: "After ~3 half-lives only 12.5 % remains — useful for waste-storage risk assessment.",
      },
      {
        id: "num-c-m1t7-2",
        kind: "example",
        inspiredBy: "¹⁴C dating in syllabus",
        subtopic: "Radiocarbon age of a sample",
        difficulty: "medium",
        question:
          "A wood sample has ¹⁴C/¹²C = 25 % of modern (living) value. Half-life of ¹⁴C = 5730 yr. Calculate its age.",
        formulas: [
          { name: "Decay law", expression: "N/N₀ = e^(−λt) → t = (t½/ln 2) · ln(N₀/N)" },
        ],
        concept:
          "¹⁴C dating works because living tissue continuously equilibrates with atmospheric CO₂. Once dead, ¹⁴C decays with t½ = 5730 yr.",
        symbols: [
          { symbol: "t½(¹⁴C)", name: "Half-life of ¹⁴C", unit: "yr", value: "5730" },
          { symbol: "N/N₀", name: "Fraction remaining", unit: "—", value: "0.25" },
        ],
        steps: [
          "N/N₀ = 0.25 = (1/2)² ⇒ 2 half-lives",
          "t = 2 × 5730 = 11 460 yr",
          "Cross-check: t = (5730/0.693) × ln(1/0.25) = 8270 × 1.386 = 11 460 yr",
        ],
        answer: "Age ≈ 11 460 yr",
        tip: "Libby half-life (5568 yr) was the original value; Cambridge half-life (5730 yr) is now standard.",
      },
      {
        id: "num-c-m1t7-3",
        kind: "example",
        inspiredBy: "Arrhenius + kinetics PYQs",
        subtopic: "Arrhenius — rate doubling for 10 °C rise",
        difficulty: "hard",
        question:
          "A reaction has activation energy Eₐ = 50 kJ/mol. By what factor does k increase when T rises from 298 K to 308 K? (R = 8.314 J·mol⁻¹·K⁻¹.)",
        formulas: [
          { name: "Arrhenius equation", expression: "k = A · e^(−Eₐ/RT)" },
          { name: "Two-temperature form", expression: "ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂)" },
        ],
        concept:
          "Reaction rates scale exponentially with T. A 10 °C rise roughly doubles biological rates (Q₁₀ ≈ 2) — the basis of θ in BOD kinetics.",
        symbols: [
          { symbol: "Eₐ", name: "Activation energy", unit: "J/mol", value: "50000" },
          { symbol: "R", name: "Gas constant", unit: "J·mol⁻¹·K⁻¹", value: "8.314" },
          { symbol: "T₁", name: "Initial temperature", unit: "K", value: "298" },
          { symbol: "T₂", name: "Final temperature", unit: "K", value: "308" },
        ],
        steps: [
          "1/T₁ − 1/T₂ = 1/298 − 1/308 = 3.356×10⁻³ − 3.247×10⁻³ = 1.091×10⁻⁴",
          "Eₐ/R = 50000/8.314 = 6014 K",
          "ln(k₂/k₁) = 6014 × 1.091×10⁻⁴ = 0.656",
          "k₂/k₁ = e^0.656 = 1.927",
        ],
        answer: "k increases by factor ≈ 1.93 (nearly doubles)",
        tip: "This is why Q₁₀ ≈ 2 is the rule of thumb for chemical/biochemical reactions.",
      },
      {
        id: "num-c-m1t7-4",
        kind: "example",
        inspiredBy: "Activity & units in syllabus",
        subtopic: "Activity (Bq) of a radionuclide sample",
        difficulty: "medium",
        question:
          "A 1-µg sample of ²³⁹Pu (t½ = 24 100 yr, MW = 239 g/mol) is isolated. Find its activity in Bq. (1 Bq = 1 decay/s.)",
        formulas: [
          { name: "Activity", expression: "A = λN; λ = ln 2 / t½; N = (m/MW) × Nₐ" },
        ],
        concept:
          "Activity is the number of disintegrations per second. 1 Ci = 3.7×10¹⁰ Bq.",
        symbols: [
          { symbol: "A", name: "Activity", unit: "Bq" },
          { symbol: "λ", name: "Decay constant", unit: "s⁻¹" },
          { symbol: "N", name: "Number of atoms", unit: "atoms" },
          { symbol: "Nₐ", name: "Avogadro number", unit: "atoms/mol", value: "6.022×10²³" },
          { symbol: "t½", name: "Half-life", unit: "s", value: "24100 yr" },
        ],
        steps: [
          "N = (1×10⁻⁶ g / 239 g/mol) × 6.022×10²³ = 2.52×10¹⁵ atoms",
          "λ = 0.693 / (24100 × 3.156×10⁷ s) = 9.12×10⁻¹³ s⁻¹",
          "A = λN = 9.12×10⁻¹³ × 2.52×10¹⁵ = 2298 Bq",
        ],
        answer: "A ≈ 2.3 × 10³ Bq ≈ 62 nCi",
        tip: "Activity scales with mass — 1 g of ²³⁹Pu = 2.3 × 10⁹ Bq = 0.062 Ci.",
      },
    ],
  },

  // ===== chem-m1-t6 Thermodynamics =====
  {
    topicId: "chem-m1-t6",
    heading: "Thermodynamics — ΔG, ΔH, ΔS",
    conceptArea: "Gibbs free energy, spontaneity, equilibrium",
    questions: [
      {
        id: "num-c-m1t6-1",
        kind: "example",
        inspiredBy: "ΔG = ΔH − TΔS in syllabus",
        subtopic: "Gibbs free energy & spontaneity",
        difficulty: "medium",
        question:
          "For a reaction ΔH = −92 kJ/mol, ΔS = −0.20 kJ·mol⁻¹·K⁻¹ at 298 K. Is the reaction spontaneous?",
        formulas: [
          { name: "Gibbs–Helmholtz", expression: "ΔG = ΔH − TΔS" },
        ],
        concept:
          "ΔG < 0 ⇒ spontaneous. Sign depends on both enthalpy AND entropy. When ΔH < 0 and ΔS < 0, spontaneity depends on temperature.",
        symbols: [
          { symbol: "ΔG", name: "Gibbs free energy change", unit: "kJ/mol" },
          { symbol: "ΔH", name: "Enthalpy change", unit: "kJ/mol", value: "−92" },
          { symbol: "ΔS", name: "Entropy change", unit: "kJ·mol⁻¹·K⁻¹", value: "−0.20" },
          { symbol: "T", name: "Temperature (K)", unit: "K", value: "298" },
        ],
        steps: [
          "ΔG = −92 − 298 × (−0.20) = −92 + 59.6",
          "ΔG = −32.4 kJ/mol",
          "Since ΔG < 0 ⇒ spontaneous",
        ],
        answer: "ΔG = −32.4 kJ/mol (spontaneous)",
        tip: "Above T = ΔH/ΔS = 460 K the reaction becomes non-spontaneous — example of NH₃ synthesis (Haber).",
      },
      {
        id: "num-c-m1t6-2",
        kind: "example",
        inspiredBy: "ΔG° = −RT ln K in syllabus",
        subtopic: "ΔG° → equilibrium constant K",
        difficulty: "medium",
        question:
          "For a reaction at 298 K, ΔG° = −23.7 kJ/mol. Calculate K.",
        formulas: [
          { name: "Equilibrium constant from ΔG°", expression: "ΔG° = −RT ln K ⇒ K = e^(−ΔG°/RT)" },
        ],
        concept:
          "ΔG° and K are interchangeable. ΔG° < 0 ⇒ K > 1, products favoured at standard state.",
        symbols: [
          { symbol: "ΔG°", name: "Standard free energy", unit: "J/mol", value: "−23700" },
          { symbol: "R", name: "Gas constant", unit: "J·mol⁻¹·K⁻¹", value: "8.314" },
          { symbol: "T", name: "Temperature", unit: "K", value: "298" },
        ],
        steps: [
          "−ΔG°/RT = 23700 / (8.314 × 298) = 23700 / 2477 = 9.57",
          "K = e^9.57 = 14 360",
        ],
        answer: "K ≈ 1.4 × 10⁴",
        tip: "ΔG° = 0 ⇔ K = 1; ΔG° = −RT ln K is on your formula sheet memorise it.",
      },
    ],
  },

  // ===== chem-m1-t2 Stoichiometry =====
  {
    topicId: "chem-m1-t2",
    heading: "Chemical Equations & Stoichiometry",
    conceptArea: "Mole ratios, limiting reagent, gravimetric",
    questions: [
      {
        id: "num-c-m1t2-1",
        kind: "example",
        inspiredBy: "Limiting reagent in syllabus",
        subtopic: "Limiting reagent — CaCO₃ + HCl",
        difficulty: "medium",
        question:
          "10 g CaCO₃ (MW 100) reacts with 100 mL of 1 M HCl. Find the mass of CO₂ produced. (CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O; MW CO₂ = 44 g/mol.)",
        formulas: [
          { name: "Stoichiometric mole ratio", expression: "1 mol CaCO₃ : 2 mol HCl : 1 mol CO₂" },
        ],
        concept:
          "Identify limiting reagent by computing moles of each reactant and dividing by stoichiometric coefficient. Limiting reagent determines product yield.",
        symbols: [
          { symbol: "m(CaCO₃)", name: "Mass of CaCO₃", unit: "g", value: "10" },
          { symbol: "n(HCl)", name: "Moles HCl", unit: "mol", value: "0.100" },
          { symbol: "MW(CaCO₃)", name: "Molar mass CaCO₃", unit: "g/mol", value: "100" },
          { symbol: "MW(CO₂)", name: "Molar mass CO₂", unit: "g/mol", value: "44" },
        ],
        steps: [
          "Moles CaCO₃ = 10/100 = 0.10 mol",
          "Moles HCl available = 0.100 × 1 = 0.100 mol",
          "CaCO₃ needs 2 × 0.10 = 0.20 mol HCl, but only 0.10 available",
          "→ HCl is limiting reagent",
          "Moles CO₂ = moles HCl / 2 = 0.10 / 2 = 0.05 mol",
          "Mass CO₂ = 0.05 × 44 = 2.2 g",
        ],
        answer: "2.2 g CO₂",
        tip: "Always check the limiting reagent — using CaCO₃ (0.1 mol) would give 4.4 g but only 2.2 g is actually produced.",
      },
      {
        id: "num-c-m1t2-2",
        kind: "example",
        inspiredBy: "Gravimetric analysis in syllabus",
        subtopic: "Gravimetric SO₄²⁻ as BaSO₄",
        difficulty: "medium",
        question:
          "A 250-mL water sample yields 0.120 g BaSO₄ precipitate (MW 233.4). Find SO₄²⁻ in mg/L. (MW SO₄²⁻ = 96.06.)",
        formulas: [
          { name: "Gravimetric conversion", expression: "mg/L SO₄²⁻ = (mass BaSO₄ × MW SO₄²⁻ / MW BaSO₄ × 1000) / V_sample(L)" },
        ],
        concept:
          "BaSO₄ precipitation quantifies SO₄²⁻ by mass ratio. The gravimetric factor = MW(SO₄²⁻)/MW(BaSO₄) = 0.4116.",
        symbols: [
          { symbol: "m(BaSO₄)", name: "Mass of precipitate", unit: "g", value: "0.120" },
          { symbol: "V", name: "Sample volume", unit: "L", value: "0.250" },
        ],
        steps: [
          "moles BaSO₄ = 0.120/233.4 = 5.14×10⁻⁴ mol = moles SO₄²⁻",
          "mass SO₄²⁻ = 5.14×10⁻⁴ × 96.06 = 0.0494 g = 49.4 mg",
          "Conc. = 49.4 / 0.250 = 197.6 mg/L",
        ],
        answer: "≈ 198 mg/L SO₄²⁻",
        tip: "IS 10500 limit SO₄²⁻ = 200 mg/L (acceptable), 400 mg/L (rejection) — borderline sample.",
      },
    ],
  },
];

// ----------------------------------------------------------------
// MICROBIOLOGY (Section 3)
// ----------------------------------------------------------------

const microNumericals: TopicNumericals[] = [
  // ===== mb-m3-t9 Enzyme Kinetics =====
  {
    topicId: "mb-m3-t9",
    heading: "Enzyme Kinetics — Michaelis–Menten",
    conceptArea: "Km, Vmax, Lineweaver–Burk, inhibition",
    questions: [
      {
        id: "num-m-m3t9-1",
        kind: "example",
        inspiredBy: "Michaelis–Menten in syllabus",
        subtopic: "V₀ from Michaelis–Menten",
        difficulty: "medium",
        question:
          "An enzyme has Km = 2 mM and Vmax = 50 µmol·L⁻¹·min⁻¹. Find the initial velocity V₀ at [S] = 8 mM.",
        formulas: [
          { name: "Michaelis–Menten", expression: "V₀ = Vmax · [S] / (Km + [S])" },
        ],
        concept:
          "When [S] = Km, V₀ = Vmax/2 (half-saturation). When [S] >> Km, V₀ → Vmax (zero-order). When [S] << Km, V₀ ≈ (Vmax/Km)·[S] (first-order).",
        symbols: [
          { symbol: "V₀", name: "Initial velocity", unit: "µmol·L⁻¹·min⁻¹" },
          { symbol: "Vmax", name: "Maximum velocity", unit: "µmol·L⁻¹·min⁻¹", value: "50" },
          { symbol: "Km", name: "Michaelis constant", unit: "mM", value: "2" },
          { symbol: "[S]", name: "Substrate concentration", unit: "mM", value: "8" },
        ],
        steps: [
          "[S]/(Km + [S]) = 8 / (2 + 8) = 0.8",
          "V₀ = 50 × 0.8 = 40 µmol·L⁻¹·min⁻¹",
        ],
        answer: "V₀ = 40 µmol·L⁻¹·min⁻¹",
        tip: "[S] = 4×Km ⇒ V₀ = 80 % of Vmax. To reach 99 % of Vmax you need [S] ≈ 99×Km.",
      },
      {
        id: "num-m-m3t9-2",
        kind: "example",
        inspiredBy: "Lineweaver–Burk in syllabus",
        subtopic: "Lineweaver–Burk — extract Km & Vmax",
        difficulty: "hard",
        question:
          "Lineweaver–Burk plot gives slope = 0.04 min·mM⁻¹·(µmol⁻¹·L), y-intercept = 0.02 min·µmol⁻¹·L. Find Km and Vmax.",
        formulas: [
          { name: "Lineweaver–Burk", expression: "1/V = (Km/Vmax)(1/[S]) + 1/Vmax" },
        ],
        concept:
          "LB plot is linear: slope = Km/Vmax, intercept = 1/Vmax. Invert intercept to get Vmax; divide slope by intercept to get Km.",
        symbols: [
          { symbol: "slope", name: "Slope of 1/V vs 1/[S]", unit: "min·mM⁻¹·(µmol⁻¹·L)", value: "0.04" },
          { symbol: "y-int", name: "y-intercept", unit: "min·µmol⁻¹·L", value: "0.02" },
        ],
        steps: [
          "Vmax = 1 / y-int = 1 / 0.02 = 50 µmol·L⁻¹·min⁻¹",
          "Km = slope × Vmax = 0.04 × 50 = 2 mM",
        ],
        answer: "Vmax = 50 µmol·L⁻¹·min⁻¹; Km = 2 mM",
        tip: "x-intercept = −1/Km (negative side). Useful as a graphical check.",
      },
      {
        id: "num-m-m3t9-3",
        kind: "example",
        inspiredBy: "Competitive inhibition in syllabus",
        subtopic: "Competitive inhibition — apparent Km",
        difficulty: "hard",
        question:
          "An enzyme (Km = 2 mM) is assayed with a competitive inhibitor at [I] = 5 mM, Ki = 1.5 mM. What is the apparent Km?",
        formulas: [
          { name: "Competitive inhibitor", expression: "Km,app = Km × (1 + [I]/Ki);  Vmax unchanged" },
        ],
        concept:
          "Competitive inhibitors bind the active site reversibly, raising apparent Km without affecting Vmax. Overcome by high [S].",
        symbols: [
          { symbol: "Km", name: "True Michaelis constant", unit: "mM", value: "2" },
          { symbol: "Ki", name: "Inhibition constant", unit: "mM", value: "1.5" },
          { symbol: "[I]", name: "Inhibitor concentration", unit: "mM", value: "5" },
        ],
        steps: [
          "1 + [I]/Ki = 1 + 5/1.5 = 1 + 3.333 = 4.333",
          "Km,app = 2 × 4.333 = 8.67 mM",
        ],
        answer: "Km,app ≈ 8.67 mM (Vmax unchanged)",
        tip: "Non-competitive inhibition leaves Km unchanged but lowers Vmax: Vmax,app = Vmax/(1 + [I]/Ki).",
      },
    ],
  },

  // ===== mb-m4-t2 Specific Growth Rate =====
  {
    topicId: "mb-m4-t2",
    heading: "Bacterial Growth — μ, td, Generation Number",
    conceptArea: "Specific growth rate, doubling time, n",
    questions: [
      {
        id: "num-m-m4t2-1",
        kind: "pyq",
        year: 2021,
        qNumber: "Q.24",
        marks: 1,
        subtopic: "Binary fission — number of generations",
        difficulty: "easy",
        question:
          "Cell concentration grows from 5×10⁴ cells/mL to 1280×10⁴ cells/mL by binary fission with no death. Find the number of generations n.",
        formulas: [
          { name: "Binary fission growth", expression: "N = N₀ × 2ⁿ  →  n = log₂(N/N₀)" },
        ],
        concept:
          "Each generation doubles the population (binary fission). n = log₂(N/N₀).",
        symbols: [
          { symbol: "N₀", name: "Initial cell count", unit: "cells/mL", value: "5×10⁴" },
          { symbol: "N", name: "Final cell count", unit: "cells/mL", value: "1280×10⁴" },
          { symbol: "n", name: "Number of generations", unit: "—" },
        ],
        steps: [
          "N/N₀ = 1280×10⁴ / 5×10⁴ = 256",
          "256 = 2⁸",
          "n = 8",
        ],
        answer: "n = 8 generations",
        tip: "Common powers of 2: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — memorise.",
      },
      {
        id: "num-m-m4t2-2",
        kind: "example",
        inspiredBy: "GATE 2021 Q.24 (binary fission n)",
        subtopic: "Specific growth rate μ",
        difficulty: "medium",
        question:
          "Bacterial concentration rises from 1×10⁶ to 8×10⁶ cells/mL in 3 hours. Calculate specific growth rate μ (h⁻¹) and doubling time td (h).",
        formulas: [
          { name: "Specific growth rate", expression: "μ = (ln N − ln N₀) / Δt" },
          { name: "Doubling time", expression: "td = ln 2 / μ" },
        ],
        concept:
          "Exponential phase: dN/dt = μN. Integrate to get N = N₀ e^(μt). Doubling time = ln 2 / μ.",
        symbols: [
          { symbol: "μ", name: "Specific growth rate", unit: "h⁻¹" },
          { symbol: "td", name: "Doubling time", unit: "h" },
          { symbol: "N₀", name: "Initial cells", unit: "cells/mL", value: "1×10⁶" },
          { symbol: "N", name: "Final cells", unit: "cells/mL", value: "8×10⁶" },
          { symbol: "Δt", name: "Time interval", unit: "h", value: "3" },
        ],
        steps: [
          "ln(N/N₀) = ln(8) = 2.079",
          "μ = 2.079 / 3 = 0.693 h⁻¹",
          "td = 0.693 / 0.693 = 1.0 h",
        ],
        answer: "μ ≈ 0.69 h⁻¹; td ≈ 1.0 h",
        tip: "td = 1 h ⇒ 3 doublings in 3 h ⇒ 1 → 2 → 4 → 8 ✓",
      },
      {
        id: "num-m-m4t2-3",
        kind: "example",
        inspiredBy: "Yield coefficient in syllabus",
        subtopic: "Biomass yield Y",
        difficulty: "medium",
        question:
          "A culture consumed 2 g/L glucose and produced 0.9 g/L biomass. Calculate observed yield Y. If td = 0.8 h, find μ.",
        formulas: [
          { name: "Observed yield", expression: "Y = ΔX / ΔS" },
          { name: "Specific growth rate", expression: "μ = ln 2 / td" },
        ],
        concept:
          "Yield coefficient Y relates biomass produced to substrate consumed. Typical Y for glucose = 0.4–0.5 g biomass / g glucose.",
        symbols: [
          { symbol: "Y", name: "Observed yield coefficient", unit: "g biomass / g substrate" },
          { symbol: "ΔX", name: "Biomass produced", unit: "g/L", value: "0.9" },
          { symbol: "ΔS", name: "Substrate consumed", unit: "g/L", value: "2.0" },
        ],
        steps: [
          "Y = 0.9 / 2.0 = 0.45 g/g",
          "μ = 0.693 / 0.8 = 0.866 h⁻¹",
        ],
        answer: "Y = 0.45 g/g; μ ≈ 0.87 h⁻¹",
        tip: "If substrate also goes to maintenance, true yield Y_true > Y_observed.",
      },
    ],
  },

  // ===== mb-m4-t3 Monod Model =====
  {
    topicId: "mb-m4-t3",
    heading: "Monod Kinetics — μ vs Substrate",
    conceptArea: "Monod equation, Ks, washout",
    questions: [
      {
        id: "num-m-m4t3-1",
        kind: "pyq",
        year: 2025,
        qNumber: "Q.31",
        marks: 2,
        subtopic: "Monod — find μ at given S",
        difficulty: "medium",
        question:
          "A chemostat has μmax = 0.5 h⁻¹, Ks = 20 mg/L, substrate S = 80 mg/L. Find the specific growth rate μ.",
        formulas: [
          { name: "Monod equation", expression: "μ = μmax · S / (Ks + S)" },
        ],
        concept:
          "Monod relates μ to substrate like Michaelis–Menten. At S = Ks, μ = μmax/2. At S >> Ks, μ → μmax.",
        symbols: [
          { symbol: "μ", name: "Specific growth rate", unit: "h⁻¹" },
          { symbol: "μmax", name: "Maximum specific growth rate", unit: "h⁻¹", value: "0.5" },
          { symbol: "Ks", name: "Half-saturation constant", unit: "mg/L", value: "20" },
          { symbol: "S", name: "Substrate concentration", unit: "mg/L", value: "80" },
        ],
        steps: [
          "S/(Ks + S) = 80 / (20 + 80) = 0.8",
          "μ = 0.5 × 0.8 = 0.4 h⁻¹",
        ],
        answer: "μ = 0.4 h⁻¹",
        tip: "At S = Ks ⇒ μ = μmax/2; at S = 4Ks ⇒ μ = 80 % of μmax.",
      },
      {
        id: "num-m-m4t3-2",
        kind: "example",
        inspiredBy: "GATE 2025 Q.31 (Monod μ)",
        subtopic: "Chemostat — washout dilution rate",
        difficulty: "hard",
        question:
          "A chemostat operates with μmax = 1.0 h⁻¹, Ks = 25 mg/L, S₀ = 100 mg/L. Find the critical dilution rate Dc above which washout occurs.",
        formulas: [
          { name: "Washout dilution rate", expression: "Dc = μmax · S₀ / (Ks + S₀)" },
        ],
        concept:
          "At steady state D = μ. Washout (no biomass hold-up) occurs when D exceeds the maximum achievable μ at feed concentration S₀.",
        symbols: [
          { symbol: "Dc", name: "Critical dilution rate", unit: "h⁻¹" },
          { symbol: "S₀", name: "Feed substrate conc.", unit: "mg/L", value: "100" },
        ],
        steps: [
          "Dc = 1.0 × 100 / (25 + 100) = 100 / 125",
          "= 0.8 h⁻¹",
        ],
        answer: "Dc = 0.8 h⁻¹",
        tip: "Operating D should be 70–80 % of Dc to avoid washout and ensure biomass stability.",
      },
    ],
  },

  // ===== mb-m3-t8 Energy balance =====
  {
    topicId: "mb-m3-t8",
    heading: "Energy Balances — ATP Yield",
    conceptArea: "Aerobic vs anaerobic ATP, P/O ratio",
    questions: [
      {
        id: "num-m-m3t8-1",
        kind: "pyq",
        year: 2023,
        qNumber: "Q.42",
        marks: 2,
        subtopic: "ATP yield — aerobic glucose",
        difficulty: "medium",
        question:
          "Calculate the theoretical ATP yield per glucose during aerobic respiration (glycolysis 2 ATP + 2 NADH; TCA 2 ATP + 8 NADH + 2 FADH₂; P/O = 3 for NADH, 2 for FADH₂).",
        formulas: [
          { name: "Total ATP", expression: "ATP = substrate-level + NADH·PO_NADH + FADH₂·PO_FADH₂" },
        ],
        concept:
          "Glycolysis yields 2 ATP directly + 2 NADH (cytoplasmic, shuttled to ETC). Pyruvate dehydrogenase + TCA produce 8 NADH + 2 FADH₂ + 2 ATP (substrate-level).",
        symbols: [
          { symbol: "P/O(NADH)", name: "ATP per NADH", unit: "ATP/NADH", value: "3" },
          { symbol: "P/O(FADH₂)", name: "ATP per FADH₂", unit: "ATP/FADH₂", value: "2" },
        ],
        steps: [
          "Glycolysis substrate ATP = 2; NADH = 2 → 2×3 = 6 ATP",
          "PDH (pyruvate→acetyl-CoA) NADH = 2 → 2×3 = 6 ATP",
          "TCA substrate ATP (GTP) = 2; NADH = 6 → 6×3 = 18 ATP; FADH₂ = 2 → 2×2 = 4 ATP",
          "Total NADH = 2 + 2 + 6 = 10 → 10×3 = 30 ATP",
          "Total FADH₂ = 2 → 2×2 = 4 ATP",
          "Total ATP = 2 (glycolysis) + 2 (TCA substrate) + 30 + 4 = 38 ATP",
        ],
        answer: "38 ATP / glucose (theoretical max)",
        tip: "Real yield ≈ 30–32 ATP due to proton leak, NADH shuttle costs and imperfect P/O.",
      },
      {
        id: "num-m-m3t8-2",
        kind: "example",
        inspiredBy: "GATE 2023 Q.42 (ATP yield)",
        subtopic: "Anaerobic ATP yield — fermentation",
        difficulty: "easy",
        question:
          "How many ATP per glucose are produced during alcoholic fermentation (glucose → 2 ethanol + 2 CO₂)?",
        formulas: [
          { name: "Fermentation ATP", expression: "Net ATP = 2 (substrate-level only, glycolysis)" },
        ],
        concept:
          "Fermentation regenerates NAD⁺ from NADH by reducing pyruvate to ethanol (or lactate), but produces no additional ATP beyond the 2 of glycolysis.",
        symbols: [
          { symbol: "ATP", name: "ATP yield", unit: "ATP/glucose" },
        ],
        steps: [
          "Glycolysis: glucose → 2 pyruvate, net +2 ATP, +2 NADH",
          "Pyruvate → acetaldehyde + CO₂ (no ATP)",
          "Acetaldehyde + NADH → ethanol + NAD⁺ (regenerates NAD⁺, no ATP)",
          "Total net ATP = 2",
        ],
        answer: "2 ATP/glucose (≈ 5 % of aerobic yield)",
        tip: "Anaerobic efficiency is 2/38 ≈ 5.3 % — explains why anaerobic microbes need 19× more substrate for same biomass.",
      },
      {
        id: "num-m-m3t8-3",
        kind: "example",
        inspiredBy: "Anaerobic respiration (syllabus)",
        subtopic: "Anaerobic respiration with nitrate",
        difficulty: "hard",
        question:
          "Denitrification uses NO₃⁻ → N₂ (E° = +0.74 V) instead of O₂/H₂O (+0.82 V). If glucose oxidation liberates 24 e⁻ per molecule, calculate the energy-ratio difference.",
        formulas: [
          { name: "Free energy of electron-acceptor pair", expression: "ΔG ∝ n·F·ΔE°" },
          { name: "Energy ratio", expression: "η_aerobic/η_denit = ΔE°(O₂)/ΔE°(NO₃⁻) using same electron donor" },
        ],
        concept:
          "Higher E° of terminal acceptor ⇒ more energy per electron. O₂ > NO₃⁻ > SO₄²⁻ > CO₂.",
        symbols: [
          { symbol: "E°(O₂/H₂O)", name: "Standard potential O₂", unit: "V", value: "+0.82" },
          { symbol: "E°(NO₃⁻/N₂)", name: "Standard potential nitrate", unit: "V", value: "+0.74" },
          { symbol: "n", name: "Electrons transferred", unit: "—", value: "24" },
          { symbol: "F", name: "Faraday constant", unit: "C/mol", value: "96485" },
        ],
        steps: [
          "With glucose (ΔG°_ox independent of acceptor):",
          "ΔG(aerobic) = −n·F·E°(acceptor) ; for O₂: −24×96485×0.82 = −1.898 MJ/mol glucose",
          "For NO₃⁻: −24×96485×0.74 = −1.713 MJ/mol glucose",
          "Ratio η_denit / η_aerobic = 0.74 / 0.82 = 0.902",
        ],
        answer: "Anaerobic (NO₃⁻) yields ~90 % of aerobic energy per glucose",
        tip: "Methanogenesis (CO₂, E° = −0.24 V) yields only ~10 % of aerobic — explains slow methanogen growth.",
      },
    ],
  },

  // ===== mb-m5-t3 MPN =====
  {
    topicId: "mb-m5-t3",
    heading: "MPN — Most Probable Number",
    conceptArea: "Statistical coliform count, MPN tables",
    questions: [
      {
        id: "num-m-m5t3-1",
        kind: "pyq",
        year: 2021,
        qNumber: "Q.39",
        marks: 2,
        subtopic: "MPN — conceptual MCQ",
        difficulty: "medium",
        question:
          "Which of the following is/are correct for MPN of a water sample? (A) estimated organisms are gram negative; (B) based on Poisson distribution; (C) measures exact number; (D) includes pathogenic virus quantification.",
        formulas: [
          { name: "MPN basis", expression: "Statistical estimate assuming Poisson(λ) of organisms in tubes" },
        ],
        concept:
          "MPN is a probabilistic count based on positive/negative gas tubes in a 3-dilution series. Assumes Poisson distribution. Targets lactose-fermenting gram-negative coliforms, NOT viruses.",
        symbols: [
          { symbol: "λ", name: "Mean organisms per tube volume", unit: "—" },
        ],
        steps: [
          "(A) TRUE: coliforms are gram-negative lactose fermenters",
          "(B) TRUE: Poisson distribution underlies MPN",
          "(C) FALSE: MPN is statistical estimate, not exact count",
          "(D) FALSE: MPN targets coliforms, not viruses",
          "Correct: (A) and (B)",
        ],
        answer: "(A), (B)",
        tip: "Membrane filtration gives exact count (CFU/100 mL); MPN is statistical (MPN/100 mL).",
      },
      {
        id: "num-m-m5t3-2",
        kind: "example",
        inspiredBy: "GATE 2021 Q.39 (MPN Poisson)",
        subtopic: "MPN — Poisson probability of no organism",
        difficulty: "medium",
        question:
          "If the true mean density is λ = 2 organisms per 10 mL tube, what is the probability that a 10-mL tube shows no gas (i.e. zero organisms)?",
        formulas: [
          { name: "Poisson PMF", expression: "P(0) = e^(−λ)" },
        ],
        concept:
          "Probability of finding zero organisms in a sample volume follows Poisson: P(0) = e^(−λ·V).",
        symbols: [
          { symbol: "λ", name: "Mean organisms per unit volume", unit: "—" },
          { symbol: "V", name: "Tube volume", unit: "—" },
          { symbol: "P(0)", name: "Probability of zero organisms", unit: "—" },
        ],
        steps: [
          "λ = 2 organisms per 10 mL tube",
          "P(0) = e^(−2) = 0.1353 = 13.5 %",
        ],
        answer: "13.5 % probability of a negative (gas-free) tube",
        tip: "5-tube MPN series with 10, 1, 0.1 mL dilutions: with λ=2/10 mL, expected positives ≈ 5×(1−0.135)=4.3 tubes.",
      },
      {
        id: "num-m-m5t3-3",
        kind: "example",
        inspiredBy: "MPN table look-up",
        subtopic: "MPN/100 mL from tube combination",
        difficulty: "medium",
        question:
          "A 5-5-5 tube MPN series (10 mL, 1 mL, 0.1 mL) gives 3/5/1 positive tubes. Use the standard MPN table to find MPN/100 mL.",
        formulas: [
          { name: "MPN/100 mL", expression: "MPN value from standard table × (100 / sum of dilution volumes)" },
        ],
        concept:
          "Each combination of positive tubes maps to a unique MPN/100 mL value via Woodward's tables (or computed via Thomas equation).",
        symbols: [
          { symbol: "MPN/100", name: "MPN per 100 mL", unit: "MPN/100 mL" },
        ],
        steps: [
          "Standard MPN table for 3/5/1 combination in 10/1/0.1 mL series = 7.8 MPN/100 mL",
          "Thomas equation: MPN/100 = (no. positive) × √(no. positive / (V×no. tubes))",
          "Total positive = 9; total volume = 5×(10+1+0.1) = 55.5 mL",
          "MPN/100 ≈ 9 / √(9/55.5) = 9 / 0.4027 = 22.4 / 10 = 7.8 MPN/100 mL ✓",
        ],
        answer: "MPN ≈ 7.8 / 100 mL",
        tip: "MPN table combinations for 5-5-5 series are in Standard Methods 9221.",
      },
    ],
  },

  // ===== mb-m5-t4 Membrane filtration =====
  {
    topicId: "mb-m5-t4",
    heading: "Membrane Filtration — CFU Counting",
    conceptArea: "CFU/100 mL, MF calculation",
    questions: [
      {
        id: "num-m-m5t4-1",
        kind: "example",
        inspiredBy: "Membrane filtration in syllabus",
        subtopic: "CFU/100 mL direct",
        difficulty: "easy",
        question:
          "100 mL of water filtered through 0.45 µm membrane; 27 coliform colonies grew on m-Endo agar. Calculate CFU/100 mL.",
        formulas: [
          { name: "Membrane filtration", expression: "CFU/100 mL = (colonies counted × 100) / volume filtered (mL)" },
        ],
        concept:
          "Each colony derives from one viable cell. Count colonies on the filter and divide by sample volume × 100.",
        symbols: [
          { symbol: "colonies", name: "Colony count", unit: "CFU", value: "27" },
          { symbol: "V", name: "Volume filtered", unit: "mL", value: "100" },
        ],
        steps: [
          "CFU/100 mL = 27 × 100 / 100 = 27",
        ],
        answer: "27 CFU/100 mL",
        tip: "Acceptable range: 20–80 colonies; if > 80, dilute sample.",
      },
      {
        id: "num-m-m5t4-2",
        kind: "example",
        inspiredBy: "Membrane filtration in syllabus",
        subtopic: "CFU/100 mL with dilution",
        difficulty: "medium",
        question:
          "10 mL of a 1:100 dilution of wastewater was filtered and 42 colonies counted. Find the original CFU/100 mL.",
        formulas: [
          { name: "Dilution-corrected MF", expression: "CFU/100 mL = (colonies × 100 × dilution factor) / V_filtered" },
        ],
        concept:
          "Apply dilution factor (DF = 1/dilution). Always report per 100 mL of original sample.",
        symbols: [
          { symbol: "colonies", name: "Colony count", unit: "CFU", value: "42" },
          { symbol: "V", name: "Volume filtered", unit: "mL", value: "10" },
          { symbol: "DF", name: "Dilution factor", unit: "—", value: "100" },
        ],
        steps: [
          "CFU/100 mL = 42 × 100 × 100 / 10",
          "= 420 × 100 = 42 000",
        ],
        answer: "4.2 × 10⁴ CFU/100 mL",
        tip: "For drinking water, IS 10500 limit = 0 CFU/100 mL (no coliforms permitted).",
      },
    ],
  },

  // ===== mb-m4-t9 Disinfection (CT concept) =====
  {
    topicId: "mb-m4-t9",
    heading: "Disinfection Kinetics — CT, D-value",
    conceptArea: "Chick–Watson, CT concept, D/z values",
    questions: [
      {
        id: "num-m-m4t9-1",
        kind: "pyq",
        year: 2021,
        qNumber: "Q.15",
        marks: 1,
        subtopic: "Chlorine effectiveness vs pH",
        difficulty: "easy",
        question:
          "Chlorine is most effective as a water disinfectant at a pH of: (A) 6 (B) 8 (C) 10 (D) 12",
        formulas: [
          { name: "HOCl ⇌ H⁺ + OCl⁻", expression: "pKa ≈ 7.5; HOCl is ~80× stronger disinfectant than OCl⁻" },
        ],
        concept:
          "Chlorine speciates between HOCl (active) and OCl⁻ (weak). Below pKa (7.5), HOCl dominates → more disinfecting power.",
        symbols: [
          { symbol: "pKa", name: "Acid dissociation of HOCl", unit: "—", value: "7.5" },
        ],
        steps: [
          "At pH 6 (well below pKa 7.5): > 96 % as HOCl",
          "At pH 8 (just above pKa): mostly OCl⁻",
          "At pH 10–12: almost all OCl⁻",
          "→ optimum at pH ≈ 6",
        ],
        answer: "(A) pH 6",
        tip: "Ammonia reacts with HOCl to form chloramines (combined chlorine) — much weaker disinfectants.",
      },
      {
        id: "num-m-m4t9-2",
        kind: "example",
        inspiredBy: "Chick–Watson law (syllabus)",
        subtopic: "Chick–Watson disinfection",
        difficulty: "medium",
        question:
          "Using Chick–Watson law N_t/N₀ = e^(−k·Cⁿ·t) with k = 0.05 L·mg⁻¹·min⁻¹, n = 1, C = 0.5 mg/L Cl₂, find log removal after 30 min.",
        formulas: [
          { name: "Chick–Watson", expression: "N_t/N₀ = e^(−k·Cⁿ·t);  log removal = k·Cⁿ·t / ln 10" },
        ],
        concept:
          "Disinfection follows first-order kinetics in N at constant C; C·t (CT value) determines kill efficacy. n = 1 for chlorine.",
        symbols: [
          { symbol: "k", name: "Chick–Watson rate constant", unit: "L·mg⁻¹·min⁻¹", value: "0.05" },
          { symbol: "C", name: "Disinfectant concentration", unit: "mg/L", value: "0.5" },
          { symbol: "n", name: "Dilution coefficient", unit: "—", value: "1" },
          { symbol: "t", name: "Contact time", unit: "min", value: "30" },
        ],
        steps: [
          "k·C·t = 0.05 × 0.5 × 30 = 0.75",
          "N_t/N₀ = e^(−0.75) = 0.472",
          "log removal = 0.75 / 2.303 = 0.326 log",
        ],
        answer: "≈ 0.33 log removal (47 % survivors)",
        tip: "Drinking water target: 4-log virus, 3-log Giardia removal — needs much higher CT.",
      },
      {
        id: "num-m-m4t9-3",
        kind: "example",
        inspiredBy: "D-value & z-value (syllabus)",
        subtopic: "D-value & z-value in thermal death",
        difficulty: "hard",
        question:
          "D₁₂₁ = 1.5 min for Clostridium botulinum spores. z = 10 °C. Find D₁₁₁ (i.e. 10 °C lower).",
        formulas: [
          { name: "D-value T dependence", expression: "log(D_T₂/D_T₁) = (T₁ − T₂)/z" },
        ],
        concept:
          "D-value: time at fixed T to reduce population by 1 log. z-value: temperature rise needed to lower D by 1 log. Both are thermal-death kinetics.",
        symbols: [
          { symbol: "D₁₂₁", name: "D at 121 °C", unit: "min", value: "1.5" },
          { symbol: "z", name: "Thermal death constant", unit: "°C", value: "10" },
        ],
        steps: [
          "log(D₁₁₁ / 1.5) = (121 − 111)/10 = 1.0",
          "D₁₁₁ / 1.5 = 10^1 = 10",
          "D₁₁₁ = 15 min",
        ],
        answer: "D₁₁₁ = 15 min (10× longer at 10 °C lower)",
        tip: "Commercial sterilisation (12D process) at 121 °C: 12 × 1.5 = 18 min for C. botulinum safety.",
      },
    ],
  },
];

export const ezNumericals: TopicNumericals[] = [
  ...chemNumericals,
  ...microNumericals,
];

export function getNumericalsByTopic(topicId: string): TopicNumericals | undefined {
  return ezNumericals.find((t) => t.topicId === topicId);
}

export function getNumericalsBySubject(subjectId: "chemistry" | "microbiology"): TopicNumericals[] {
  return ezNumericals.filter((t) => {
    return t.topicId.startsWith(subjectId === "chemistry" ? "chem" : "mb");
  });
}

export const numericalStats = {
  totalQuestions: ezNumericals.reduce((n, t) => n + t.questions.length, 0),
  totalTopics: ezNumericals.length,
  pyqCount: ezNumericals.reduce(
    (n, t) => n + t.questions.filter((q) => q.kind === "pyq").length,
    0
  ),
  exampleCount: ezNumericals.reduce(
    (n, t) => n + t.questions.filter((q) => q.kind === "example").length,
    0
  ),
};
