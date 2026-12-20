import type { Topic } from "@/lib/types";
import { chemM2T1 } from "./chem-m2-t1";

export const chemM2: Topic[] = [
  chemM2T1,

  // ===========================================================
  // chem-m2-t2 — Acid-Base Equilibria
  // ===========================================================
  {
    id: "chem-m2-t2",
    moduleId: "chem-m2",
    subjectId: "chemistry",
    title: "Acid-Base Equilibria",
    slug: "acid-base-equilibria",
    readingTime: 9,
    summary:
      "Arrhenius, Brønsted–Lowry & Lewis theories, conjugate pairs, Ka/Kb/Kw, pH, pKa, strong vs weak acids/bases, degree of dissociation, polyprotic acids, pH calculations.",
    gateTags: ["Acid-base equilibria"],
    content: [
      { type: "h2", text: "Three Acid–Base Theories", id: "theories" },
      {
        type: "p",
        text: "Three complementary definitions span acid–base chemistry. Arrhenius (1884): acids produce H⁺ in water, bases produce OH⁻ — restrictive, works only in water. Brønsted–Lowry (1923): acids are proton (H⁺) donors, bases are proton acceptors — broader, applies to non-aqueous solvents & gas phase. Lewis (1923): acids accept electron pairs, bases donate them — broadest, covers metal complexes and Lewis acid sites on clays.",
      },
      {
        type: "definition",
        term: "Conjugate Acid–Base Pair",
        text: "Two species that differ by one proton (H⁺). E.g. NH₄⁺/NH₃, H₂CO₃/HCO₃⁻, H₂O/OH⁻. The acid has one more H⁺; the conjugate base is what remains after H⁺ loss.",
      },
      {
        type: "table",
        headers: ["Theory", "Acid Definition", "Base Definition", "Scope", "Example"],
        rows: [
          ["Arrhenius", "Yields H⁺ in water", "Yields OH⁻ in water", "Aqueous only", "HCl, NaOH"],
          ["Brønsted–Lowry", "Proton (H⁺) donor", "Proton acceptor", "Any solvent / gas", "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻"],
          ["Lewis", "Electron-pair acceptor", "Electron-pair donor", "Universal (no H⁺ required)", "BF₃ + NH₃ → F₃B←NH₃"],
        ],
        caption: "Comparison of acid–base theories",
      },
      { type: "h2", text: "Auto-ionisation of Water & Kw", id: "kw" },
      {
        type: "p",
        text: "Water is amphoteric — it acts as both acid and base with itself. The auto-ionisation 2 H₂O ⇌ H₃O⁺ + OH⁻ has the equilibrium constant Kw = [H₃O⁺][OH⁻] = 1.0×10⁻¹⁴ at 25 °C. Kw is strongly temperature-dependent (e.g. 0.115×10⁻¹⁴ at 0 °C, 2.5×10⁻¹⁴ at 60 °C) — meaning neutral pH = 7 only at 25 °C.",
      },
      {
        type: "formula",
        text: "Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴   (at 25 °C)",
        caption: "Ion product of water",
      },
      {
        type: "formula",
        text: "pH + pOH = 14   (at 25 °C)",
        caption: "pH defined as −log[H⁺]",
      },
      { type: "h2", text: "Strong vs Weak Acids", id: "strong-weak" },
      {
        type: "p",
        text: "Strong acids dissociate completely in water (HCl, HNO₃, H₂SO₄ first proton, HClO₄, HBr, HI) — [H⁺] = molarity for monoprotic strong acids. Weak acids dissociate partially — characterised by acid dissociation constant Ka. pKa = −log Ka; lower pKa = stronger acid.",
      },
      {
        type: "formula",
        text: "HA ⇌ H⁺ + A⁻    ;    Ka = [H⁺][A⁻] / [HA]",
        caption: "Weak acid dissociation equilibrium",
      },
      {
        type: "formula",
        text: "pKa = −log₁₀ Ka    ;    pKa + pKb = 14 (conjugate pair, 25 °C)",
        caption: "Conjugate pair relationship",
      },
      {
        type: "formula",
        text: "Ka × Kb = Kw   (for conjugate acid–base pair)",
        caption: "Linking acid & base strengths",
      },
      {
        type: "table",
        headers: ["Acid", "pKa (25 °C)", "Conjugate Base", "Strength"],
        rows: [
          ["HCl (strong)", "−7", "Cl⁻", "Very strong acid; Cl⁻ negligible base"],
          ["H₂SO₄ (1st)", "−3", "HSO₄⁻", "Strong"],
          ["H₃O⁺", "−1.7", "H₂O", "Strong"],
          ["HF", "3.17", "F⁻", "Weak"],
          ["HCOOH (formic)", "3.75", "HCOO⁻", "Weak"],
          ["CH₃COOH (acetic)", "4.76", "CH₃COO⁻", "Weak"],
          ["H₂CO₃* (CO₂(aq))", "6.35", "HCO₃⁻", "Weak (very important env.)"],
          ["H₂S", "7.0", "HS⁻", "Weak"],
          ["NH₄⁺", "9.25", "NH₃", "Very weak acid"],
          ["HCO₃⁻", "10.33", "CO₃²⁻", "Very weak acid (amphoteric)"],
          ["H₂O", "15.7", "OH⁻", "Extremely weak acid"],
        ],
        caption: "pKa values of common environmental acids",
      },
      { type: "h2", text: "pH Calculation — Weak Acid", id: "ph-calculation" },
      {
        type: "p",
        text: "For a weak acid HA at concentration C with dissociation constant Ka, ignoring water auto-ionisation and assuming [H⁺] << C (i.e., dissociation fraction α < 5%), the approximate [H⁺] = √(Ka·C). For more accurate solutions, solve the quadratic Ka = x²/(C−x).",
      },
      {
        type: "formula",
        text: "[H⁺] ≈ √(Ka · C)    (for weak acid, α << 1)",
        caption: "Ostwald's dilution law approximation",
      },
      {
        type: "example",
        title: "pH of 0.1 M Acetic Acid",
        text: "Ka = 1.8×10⁻⁵, C = 0.1 M. [H⁺] = √(1.8×10⁻⁵ × 0.1) = √(1.8×10⁻⁶) = 1.34×10⁻³ M. pH = −log(1.34×10⁻³) = 2.87. Check: α = [H⁺]/C = 0.0134 (1.34%) < 5% — approximation valid.",
      },
      { type: "h2", text: "Polyprotic Acids", id: "polyprotic" },
      {
        type: "p",
        text: "Polyprotic acids (H₂CO₃, H₂SO₄, H₃PO₄, H₂S) lose protons stepwise with Ka1 > Ka2 > Ka3 (typically by ~10⁵). The pH is governed mainly by the first dissociation when Ka1 >> Ka2. Species distributions depend on pH relative to pKa1 and pKa2.",
      },
      {
        type: "formula",
        text: "H₃PO₄ ⇌ H⁺ + H₂PO₄⁻ ⇌ 2H⁺ + HPO₄²⁻ ⇌ 3H⁺ + PO₄³⁻   (pKa1=2.15, pKa2=7.2, pKa3=12.4)",
        caption: "Phosphoric acid — triprotic",
      },
      { type: "h2", text: "Environmental Significance", id: "env-significance" },
      {
        type: "ul",
        items: [
          "Natural water pH 6.5–8.5 set by carbonate buffering (pKa1=6.35, pKa2=10.33)",
          "Acid rain pH < 5.6 — due to H₂SO₄ + HNO₃ from SO₂/NOx oxidation",
          "NH₃/NH₄⁺ equilibrium (pKa 9.25): below pH 9.25 NH₄⁺ (non-toxic), above pH 9.25 NH₃ (toxic to fish)",
          "H₂S/HS⁻ equilibrium (pKa1 7.0): below pH 7 H₂S dominates (volatile, toxic odour)",
          "Metal hydrolysis: Al³⁺ + H₂O ⇌ AlOH²⁺ + H⁺ → acidic soils (pH 4-5)",
          "Soil pH determines nutrient availability (P, Fe, Mn, Al toxicity in acid soils)",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE tip: For conjugate acid–base pairs, pKa + pKb = 14 (at 25 °C). E.g. NH₃ pKb = 4.75 → NH₄⁺ pKa = 9.25. The weaker the acid, the stronger its conjugate base (and vice versa).",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: pH = 7 is neutral ONLY at 25 °C. At higher T, Kw > 10⁻¹⁴, so neutral pH < 7. Conversely, water in cold regions can be neutral at pH > 7. Always state temperature when discussing neutrality.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Arrhenius: H⁺/OH⁻; Brønsted–Lowry: H⁺ donor/acceptor; Lewis: e⁻ pair acceptor/donor",
          "Conjugate pairs differ by one H⁺ (e.g. NH₄⁺/NH₃, H₂CO₃/HCO₃⁻)",
          "Kw = [H⁺][OH⁻] = 1.0×10⁻¹⁴ at 25 °C; temperature-dependent",
          "pH + pOH = 14 at 25 °C; pH 7 = neutral only at 25 °C",
          "Strong acids: HCl, HNO₃, H₂SO₄(1st), HClO₄, HBr, HI",
          "pKa + pKb = 14 (conjugate pair); Ka × Kb = Kw",
          "Weak acid pH: [H⁺] ≈ √(Ka·C) when α << 1",
          "Polyprotic acids: Ka1 >> Ka2 >> Ka3 (typically 10⁵ ratio)",
        ],
      },
    ],
    formulas: [
      { name: "Water ion product", expression: "Kw = [H⁺][OH⁻] = 10⁻¹⁴ (25 °C)", description: "Auto-ionisation constant" },
      { name: "pH", expression: "pH = −log₁₀ [H⁺]", description: "Acidity scale" },
      { name: "Acid dissociation", expression: "Ka = [H⁺][A⁻]/[HA]", description: "Weak acid equilibrium constant" },
      { name: "Conjugate pair", expression: "Ka × Kb = Kw", description: "Linking acid & base strength" },
      { name: "pKa-pKb", expression: "pKa + pKb = 14 (25 °C)", description: "Conjugate pair relation" },
      { name: "Weak acid [H⁺]", expression: "[H⁺] ≈ √(Ka·C)", description: "When α << 1 (small dissociation)" },
      { name: "Degree of dissociation", expression: "α = √(Ka/C) (Ostwald)", description: "For weak acid at concentration C" },
    ],
    quickPoints: [
      "Arrhenius (H⁺/OH⁻), Brønsted (H⁺ donor/acceptor), Lewis (e⁻ pair acceptor/donor)",
      "Conjugate pair differs by one H⁺ (NH₄⁺/NH₃, H₂CO₃/HCO₃⁻, H₂O/OH⁻)",
      "Kw = [H⁺][OH⁻] = 10⁻¹⁴ at 25 °C; T-dependent (increases with T)",
      "pH 7 = neutral ONLY at 25 °C",
      "pKa + pKb = 14 (conjugate); Ka × Kb = Kw",
      "Strong acids fully dissociate; weak acids: [H⁺] ≈ √(Ka·C)",
      "Polyprotic: pKa1 < pKa2 < pKa3 (successively harder to lose H⁺)",
      "H₂CO₃ pKa1 = 6.35; NH₄⁺ pKa = 9.25; H₂S pKa1 = 7.0 — env-important values",
    ],
  },

  // ===========================================================
  // chem-m2-t3 — Buffer Solutions
  // ===========================================================
  {
    id: "chem-m2-t3",
    moduleId: "chem-m2",
    subjectId: "chemistry",
    title: "Buffer Solutions",
    slug: "buffer-solutions",
    readingTime: 7,
    summary:
      "Buffer action, Henderson–Hasselbalch equation, buffer capacity (β), preparation, environmental buffer systems (carbonate, phosphate, ammonia), biological buffers.",
    gateTags: ["Buffer solution"],
    content: [
      { type: "h2", text: "What is a Buffer?", id: "intro" },
      {
        type: "p",
        text: "A buffer solution resists changes in pH when small amounts of acid or base are added. It consists of a weak acid and its conjugate base (or weak base and its conjugate acid) in comparable concentrations. Buffers act by neutralising added H⁺ or OH⁻ through Le Chatelier shifts in the equilibrium between the conjugate pair. Natural waters, blood, soils and intracellular fluids all rely on buffering to maintain near-constant pH essential to life.",
      },
      {
        type: "definition",
        term: "Buffer Solution",
        text: "A solution containing a weak acid HA and its conjugate base A⁻ (or weak base B and conjugate acid BH⁺) in comparable amounts, which resists pH change on addition of small amounts of strong acid or base.",
      },
      { type: "h2", text: "Henderson–Hasselbalch Equation", id: "hh-equation" },
      {
        type: "p",
        text: "Derived from the Ka expression rearranged and converted to log form, the Henderson–Hasselbalch equation gives the pH of a buffer directly from the ratio of conjugate base to acid concentrations.",
      },
      {
        type: "formula",
        text: "pH = pKa + log₁₀ ([A⁻]/[HA])",
        caption: "Henderson–Hasselbalch equation",
      },
      {
        type: "p",
        text: "When [A⁻] = [HA], pH = pKa — a buffer is most effective when its pH is within ±1 of its pKa. The buffer range (effective pH range) is approximately pKa ± 1. Outside this range the buffer loses its ability to resist pH changes.",
      },
      {
        type: "example",
        title: "Acetate Buffer Preparation",
        text: "Prepare pH 4.76 acetate buffer: 0.1 M CH₃COOH + 0.1 M CH₃COONa (pKa = 4.76). At [base] = [acid], pH = pKa = 4.76. To make pH 5.0: 5.0 = 4.76 + log([AcO⁻]/[AcOH]) → ratio = 10^0.24 ≈ 1.74. So mix 1.74 mol acetate per 1 mol acetic acid. Buffer range = 3.76 to 5.76.",
      },
      { type: "h2", text: "Buffer Capacity (β)", id: "buffer-capacity" },
      {
        type: "p",
        text: "Buffer capacity β quantifies how much strong acid or base a buffer can neutralise before its pH shifts by 1 unit. It is maximum at pH = pKa (where [A⁻] = [HA]) and increases with total buffer concentration C_total = [HA] + [A⁻].",
      },
      {
        type: "formula",
        text: "β = dB/d(pH) ≈ 2.303 × C_total × Ka × [H⁺] / (Ka + [H⁺])²",
        caption: "Van Slyke buffer capacity",
      },
      {
        type: "formula",
        text: "β_max = 0.576 × C_total  (at pH = pKa)",
        caption: "Maximum buffer capacity at pH = pKa",
      },
      { type: "h2", text: "Environmental Buffer Systems", id: "env-buffers" },
      {
        type: "table",
        headers: ["Buffer System", "Acid ⇌ Base", "pKa", "Where it Operates"],
        rows: [
          ["Carbonate (most important)", "H₂CO₃ ⇌ HCO₃⁻ ⇌ CO₃²⁻", "6.35, 10.33", "Natural waters, oceans, blood (HCO₃⁻/CO₂)"],
          ["Phosphate", "H₂PO₄⁻ ⇌ HPO₄²⁻", "7.2", "Intracellular fluid, wastewater"],
          ["Ammonia", "NH₄⁺ ⇌ NH₃", "9.25", "Wastewater (nitrification), agriculture"],
          ["Borate", "B(OH)₃ ⇌ B(OH)₄⁻", "9.24", "Seawater"],
          ["Sulphide", "H₂S ⇌ HS⁻", "7.0", "Anaerobic sediments, sewers"],
          ["Organic (humic)", "R-COOH ⇌ R-COO⁻", "4–5", "Soil, peat water"],
          ["Protein (blood)", "Histidine imidazole", "6.0", "Haemoglobin, blood"],
        ],
        caption: "Major environmental buffer systems and their pKa values",
      },
      { type: "h2", text: "Carbonate Buffer — Master of Natural Waters", id: "carbonate-buffer" },
      {
        type: "p",
        text: "The carbonate system buffers most natural waters in the pH range 6–9. Atmospheric CO₂ dissolves to form carbonic acid, which dissociates to bicarbonate and (at high pH) carbonate. The HCO₃⁻/H₂CO₃ pair (pKa1 = 6.35) and CO₃²⁻/HCO₃⁻ pair (pKa2 = 10.33) give natural waters a strong buffering capacity in the environmentally critical pH 6–9 range. Ocean acidification (pH dropped from 8.25 to 8.1 since preindustrial) is the loss of this buffering capacity as atmospheric CO₂ rises.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE favourite: 'A buffer contains 0.1 M acetic acid + 0.2 M sodium acetate. Calculate pH (pKa = 4.76).' Use pH = 4.76 + log(0.2/0.1) = 4.76 + 0.30 = 5.06. Adding 0.01 mol HCl: pH = 4.76 + log(0.19/0.11) = 4.76 + 0.237 = 5.00 (ΔpH = 0.06 — minimal change!)",
      },
      { type: "h2", text: "Blood Buffering", id: "blood-buffer" },
      {
        type: "p",
        text: "Human blood is maintained at pH 7.35–7.45 by three mechanisms: (1) bicarbonate buffer (HCO₃⁻/CO₂, pKa = 6.1; accounts for ~60% of buffering), (2) haemoglobin/protein buffers (~30%), (3) phosphate buffer (~10%). The CO₂/HCO₃⁻ ratio is 1:20 at pH 7.4 (Henderson–Hasselbalch: 7.4 = 6.1 + log(20/1)). Acidosis (pH < 7.35) and alkalosis (pH > 7.45) result from respiratory or metabolic disturbances.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: Henderson–Hasselbalch assumes both acid and base forms are present in significant amounts. It does NOT work for pure weak acid (only HA, no A⁻ added) — use [H⁺] = √(Ka·C) instead. Also assumes the acid is weak enough that auto-ionisation dominates over water's contribution.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Buffer = weak acid + conjugate base (comparable amounts)",
          "Henderson–Hasselbalch: pH = pKa + log([A⁻]/[HA])",
          "Buffer works best at pH = pKa; effective range pKa ± 1",
          "Buffer capacity β maximised at pH = pKa, increases with concentration",
          "Carbonate buffer (H₂CO₃/HCO₃⁻, pKa1 = 6.35) governs natural water pH",
          "Blood pH 7.4 via HCO₃⁻/CO₂ ratio 20:1 (bicarbonate buffer)",
          "Phosphate (pKa2 = 7.2) buffers intracellular fluid and wastewater",
          "Buffer does NOT prevent pH change — it resists it (slope dB/dpH)",
        ],
      },
    ],
    formulas: [
      { name: "Henderson–Hasselbalch", expression: "pH = pKa + log([A⁻]/[HA])", description: "Buffer pH equation" },
      { name: "Buffer capacity (Van Slyke)", expression: "β = dB/d(pH) ≈ 2.303 C_total · Ka[H⁺] / (Ka+[H⁺])²", description: "Quantifies resistance to pH change" },
      { name: "Maximum buffer capacity", expression: "β_max = 0.576 × C_total", description: "Occurs at pH = pKa" },
      { name: "Buffer range", expression: "pH ≈ pKa ± 1", description: "Effective buffering range" },
      { name: "Blood bicarbonate ratio", expression: "pH = 6.1 + log([HCO₃⁻]/(0.03 × pCO₂))", description: "Blood buffering equation" },
    ],
    quickPoints: [
      "Buffer = weak acid + conjugate base in comparable amounts",
      "Henderson–Hasselbalch: pH = pKa + log([A⁻]/[HA])",
      "Most effective at pH = pKa; effective range pKa ± 1",
      "β_max = 0.576 × C_total at pH = pKa",
      "Carbonate buffer (pKa1 = 6.35) governs natural water pH 6.5–8.5",
      "Blood pH 7.4 from HCO₃⁻/CO₂ = 20:1 (pKa 6.1)",
      "Phosphate pKa2 = 7.2 buffers intracellular fluid",
      "Henderson–Hasselbalch fails when only acid form present — use √(Ka·C)",
    ],
  },

  // ===========================================================
  // chem-m2-t4 — Carbonate Equilibrium & Alkalinity
  // ===========================================================
  {
    id: "chem-m2-t4",
    moduleId: "chem-m2",
    subjectId: "chemistry",
    title: "Carbonate Equilibrium & Alkalinity",
    slug: "carbonate-equilibrium-alkalinity",
    readingTime: 11,
    summary:
      "CO₂–H₂CO₃–HCO₃⁻–CO₃²⁻ system, Ka1 & Ka2, pH speciation diagram, alkalinity forms (OH⁻, CO₃²⁻, HCO₃⁻), P & M alkalinity titration, CO₂–calcite buffering and ocean acidification.",
    gateTags: ["Carbonate equilibrium"],
    content: [
      { type: "h2", text: "The Carbonate System", id: "carbonate-system" },
      {
        type: "p",
        text: "The carbonate system is the dominant weak-acid/base system in natural waters. Atmospheric CO₂ dissolves (Henry's law), hydrates to H₂CO₃, then dissociates in two steps to bicarbonate (HCO₃⁻) and carbonate (CO₃²⁻). The relative abundance of these four species is governed by pH and the two acid dissociation constants Ka1 (pKa1 = 6.35) and Ka2 (pKa2 = 10.33). This system controls the pH of rain, rivers, lakes and oceans, and is central to understanding ocean acidification, water treatment and scale formation.",
      },
      {
        type: "formula",
        text: "CO₂(g) ⇌ CO₂(aq) + H₂O ⇌ H₂CO₃* ⇌ H⁺ + HCO₃⁻ ⇌ 2H⁺ + CO₃²⁻",
        caption: "Carbonate equilibria (H₂CO₃* = CO₂(aq) + H₂CO₃ combined)",
      },
      {
        type: "formula",
        text: "Ka1 = [H⁺][HCO₃⁻]/[H₂CO₃*] = 4.45 × 10⁻⁷   (pKa1 = 6.35)",
        caption: "First dissociation (H₂CO₃* includes dissolved CO₂)",
      },
      {
        type: "formula",
        text: "Ka2 = [H⁺][CO₃²⁻]/[HCO₃⁻] = 4.69 × 10⁻¹¹   (pKa2 = 10.33)",
        caption: "Second dissociation",
      },
      { type: "h2", text: "pH Speciation Diagram", id: "speciation" },
      {
        type: "p",
        text: "The fraction of each carbonate species depends on pH, plotted as the α (alpha) distribution diagram. At low pH, H₂CO₃* dominates; at intermediate pH (around neutral), HCO₃⁻ dominates; at high pH, CO₃²⁻ dominates. Crossover points occur at pH = pKa1 and pKa2.",
      },
      {
        type: "diagram",
        visualId: "carbonate-speciation",
      },
      {
        type: "table",
        headers: ["pH Range", "Dominant Species", "Implication"],
        rows: [
          ["pH < 4.5", "H₂CO₃* (≈CO₂(aq))", "Acid waters — mineral acids exceed carbonate"],
          ["pH 4.5 – 6.35", "H₂CO₃* > HCO₃⁻", "Soft water, slightly acidic (rain pH 5.6 due to CO₂)"],
          ["pH = 6.35", "H₂CO₃* = HCO₃⁻", "Equal — crossover at pKa1"],
          ["pH 6.35 – 8.3", "HCO₃⁻ dominates", "Most natural waters (rivers, groundwater, ocean)"],
          ["pH 8.3", "HCO₃⁻ ≈ 97%", "Typical surface water pH"],
          ["pH 8.3 – 10.33", "HCO₃⁻ + CO₃²⁻ coexist", "Hard water, algal-rich lakes"],
          ["pH = 10.33", "HCO₃⁻ = CO₃²⁻", "Crossover at pKa2"],
          ["pH > 10.33", "CO₃²⁻ dominates", "Strongly alkaline (soap lakes, NaOH spills)"],
        ],
        caption: "Carbonate speciation as a function of pH (closed system)",
      },
      {
        type: "formula",
        text: "α₀ = [H⁺]²/D ; α₁ = Ka1[H⁺]/D ; α₂ = Ka1·Ka2/D  where D = [H⁺]² + Ka1[H⁺] + Ka1·Ka2",
        caption: "Distribution coefficients for H₂CO₃*, HCO₃⁻, CO₃²⁻",
      },
      { type: "h2", text: "Definition of Alkalinity", id: "alkalinity-definition" },
      {
        type: "definition",
        term: "Alkalinity",
        text: "The acid-neutralising capacity of water — the sum of concentrations of bases that can accept protons down to the H₂CO₃* equivalence point (pH ≈ 4.5). Expressed as mg/L CaCO₃. Components: HCO₃⁻, CO₃²⁻, OH⁻ (plus minor contributions from borate, silicate, organic anions).",
      },
      {
        type: "formula",
        text: "Alkalinity (eq/L) = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻] − [H⁺]",
        caption: "Total alkalinity (neglecting minor contributors)",
      },
      {
        type: "formula",
        text: "Alkalinity (mg/L as CaCO₃) = [HCO₃⁻](mg/L)×(50/61) + [CO₃²⁻](mg/L)×(50/30) + [OH⁻](mg/L)×(50/17)",
        caption: "Each species converted to CaCO₃ equivalent (eq wt 50)",
      },
      { type: "h2", text: "P & M Alkalinity Titration", id: "p-m-titration" },
      {
        type: "p",
        text: "Alkalinity is measured by titrating water with standard acid (0.02 N H₂SO₄) to two endpoints: (P) phenolphthalein endpoint at pH 8.3 (where CO₃²⁻ → HCO₃⁻ and OH⁻ neutralised), and (M) methyl orange / bromocresol green endpoint at pH 4.5 (where all HCO₃⁻ → H₂CO₃). P and M readings together let us determine which species dominate.",
      },
      {
        type: "table",
        headers: ["P vs M relationship", "OH⁻ (mg/L as CaCO₃)", "CO₃²⁻ (mg/L as CaCO₃)", "HCO₃⁻ (mg/L as CaCO₃)"],
        rows: [
          ["P = 0", "0", "0", "M"],
          ["P = M", "0", "2P", "0"],
          ["P = ½M", "0", "2P", "0 (just CO₃²⁻ only)"],
          ["P < ½M", "0", "2P", "M − 2P"],
          ["P > ½M", "2P − M", "2(M − P)", "0"],
          ["P = M (no M−P residual)", "2P − M (positive)", "2(M − P)", "0"],
        ],
        caption: "Standard P & M alkalinity interpretation (P, M = titrant volumes)",
      },
      {
        type: "example",
        title: "Alkalinity Calculation",
        text: "100 mL water sample: titrated with 0.02 N H₂SO₄. Phenolphthalein endpoint at 2.0 mL (P); methyl orange endpoint at 6.0 mL total (M). Since P < ½M (2 < 3): only carbonate & bicarbonate present. CO₃²⁻ alkalinity = 2P × 1000 × 0.02 × 50 / 100 = 20 mg/L as CaCO₃; HCO₃⁻ alkalinity = (M − 2P) × 1000 × 0.02 × 50 / 100 = (6−4)×10 = 20 mg/L as CaCO₃. Total alkalinity = M × 1000 × 0.02 × 50 / 100 = 60 mg/L as CaCO₃.",
      },
      { type: "h2", text: "Closed vs Open System", id: "open-closed" },
      {
        type: "p",
        text: "In a closed system (no gas exchange), total inorganic carbon C_T = [H₂CO₃*] + [HCO₃⁻] + [CO₃²⁻] is conserved and pH can drift as acid/base is added. In an open system (e.g. surface water equilibrated with atmosphere), [H₂CO₃*] is fixed by Henry's Law (pCO₂ ≈ 415 ppm → [CO₂(aq)] ≈ 1.36×10⁻⁵ M at 25 °C). The open system has stronger buffering because added acid drives CO₂ to atmosphere.",
      },
      {
        type: "formula",
        text: "[CO₂(aq)] = K_H · pCO₂ ≈ 0.033 mol·L⁻¹·atm⁻¹ × 415×10⁻⁶ atm ≈ 1.36×10⁻⁵ M",
        caption: "Henry's law sets dissolved CO₂ in surface waters",
      },
      { type: "h2", text: "Carbonate Hardness & Scaling", id: "carbonate-hardness" },
      {
        type: "p",
        text: "Carbonate hardness (temporary) = portion of Ca²⁺ + Mg²⁺ equivalent to alkalinity, removed by boiling (CaCO₃ precipitates). Non-carbonate (permanent) hardness is associated with SO₄²⁻, Cl⁻ and is not removed by boiling — requires ion exchange or lime-soda treatment. Langelier Saturation Index (LSI) predicts CaCO₃ scaling tendency: LSI = pH − pH_s (saturation pH). LSI > 0 → scale-forming; LSI < 0 → corrosive.",
      },
      {
        type: "formula",
        text: "LSI = pH − pH_s  (where pH_s = saturation pH for CaCO₃)",
        caption: "Langelier Saturation Index",
      },
      { type: "h2", text: "Ocean Acidification", id: "ocean-acidification" },
      {
        type: "p",
        text: "Rising atmospheric CO₂ (~280 ppm preindustrial → 415 ppm today → projected 550-700 by 2100) increases dissolved CO₂ in surface oceans, shifting H₂CO₃* ⇌ H⁺ + HCO₃⁻ to the right (Le Chatelier). The extra H⁺ lowers pH — ocean pH has dropped from ~8.25 to ~8.1 (30% increase in [H⁺]) and is projected to reach 7.7-7.8 by 2100. This also reduces CO₃²⁻ concentration (favouring HCO₃⁻), making it harder for calcifying organisms (corals, molluscs, foraminifera) to precipitate CaCO₃ shells — Ksp(CaCO₃) is fixed but [CO₃²⁻] drops.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE pattern: 'Water at pH 7.5 has total alkalinity 100 mg/L as CaCO₃. Estimate [HCO₃⁻].' At pH 7.5 (between pKa1 6.35 and pKa2 10.33), HCO₃⁻ dominates and ≈ Alkalinity. So [HCO₃⁻] ≈ 100 mg/L as CaCO₃ = 100×61/50 = 122 mg/L HCO₃⁻ = 2.0×10⁻³ M.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: Alkalinity ≠ pH and Alkalinity ≠ Basicity. A water can have high alkalinity at near-neutral pH (e.g. 200 mg/L HCO₃⁻ at pH 7.8). Alkalinity measures buffering capacity against acid, not the actual pH. Distilled water has pH ≈ 5.6 (due to atmospheric CO₂) but alkalinity ≈ 0.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Carbonate species: CO₂(aq)/H₂CO₃ ⇌ HCO₃⁻ ⇌ CO₃²⁻ with pKa1 = 6.35, pKa2 = 10.33",
          "At pH 6.35: [H₂CO₃*] = [HCO₃⁻]; at pH 10.33: [HCO₃⁻] = [CO₃²⁻]",
          "Most natural waters pH 6.5–8.5 → HCO₃⁻ dominant",
          "Alkalinity = acid-neutralising capacity = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻] − [H⁺]",
          "Alkalinity expressed as mg/L CaCO₃ (eq wt 50)",
          "P (pH 8.3) and M (pH 4.5) titration endpoints separate OH⁻/CO₃²⁻/HCO₃⁻",
          "Open system: [CO₂(aq)] fixed by Henry's Law; Closed: C_T conserved",
          "LSI = pH − pH_s; >0 scale, <0 corrosive; Ocean acidification lowers [CO₃²⁻]",
        ],
      },
    ],
    formulas: [
      { name: "Carbonate equilibria", expression: "CO₂(aq) + H₂O ⇌ H₂CO₃* ⇌ H⁺ + HCO₃⁻ ⇌ 2H⁺ + CO₃²⁻", description: "Master carbonate system" },
      { name: "Ka1", expression: "Ka1 = [H⁺][HCO₃⁻]/[H₂CO₃*] = 10^(−6.35)", description: "First dissociation" },
      { name: "Ka2", expression: "Ka2 = [H⁺][CO₃²⁻]/[HCO₃⁻] = 10^(−10.33)", description: "Second dissociation" },
      { name: "Alkalinity", expression: "Alk = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻] − [H⁺]", description: "Total alkalinity in eq/L" },
      { name: "Alkalinity as CaCO₃", expression: "Alk = [HCO₃⁻]×50/61 + [CO₃²⁻]×50/30 + [OH⁻]×50/17", description: "In mg/L as CaCO₃" },
      { name: "Langelier Saturation Index", expression: "LSI = pH − pH_s", description: "Scaling tendency" },
      { name: "Henry's law CO₂", expression: "[CO₂(aq)] = K_H · pCO₂; K_H ≈ 0.033 M/atm at 25 °C", description: "Dissolved CO₂ in open system" },
      { name: "Alpha distribution", expression: "α₀:α₁:α₂ = [H⁺]² : Ka1[H⁺] : Ka1·Ka2", description: "Species fractions" },
    ],
    quickPoints: [
      "Carbonate system: CO₂ ⇌ H₂CO₃* ⇌ H⁺ + HCO₃⁻ ⇌ 2H⁺ + CO₃²⁻",
      "pKa1 = 6.35, pKa2 = 10.33 (at 25 °C)",
      "pH 6.5–8.5 (most natural waters) → HCO₃⁻ dominates (~90%+)",
      "Alkalinity = acid-neutralising capacity = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻] − [H⁺]",
      "Alkalinity expressed as mg/L CaCO₃ (eq wt 50)",
      "P endpoint pH 8.3 (phenolphthalein); M endpoint pH 4.5 (methyl orange)",
      "Carbonate hardness = min(TH, Alk); temporary (boil removes)",
      "Ocean acidification: ↑ CO₂ → ↓ pH, ↓ CO₃²⁻, ↓ calcification",
    ],
  },

  // ===========================================================
  // chem-m2-t5 — Solubility of Gases in Water
  // ===========================================================
  {
    id: "chem-m2-t5",
    moduleId: "chem-m2",
    subjectId: "chemistry",
    title: "Solubility of Gases in Water",
    slug: "gas-solubility-water",
    readingTime: 7,
    summary:
      "Henry's Law (multiple forms), Henry's constants, temperature & salinity dependence, dissolved O₂ saturation, CO₂ dissolution, biological implications, gas supersaturation and bubble disease in fish.",
    gateTags: ["Solubility of gases in water"],
    content: [
      { type: "h2", text: "Henry's Law", id: "henrys-law" },
      {
        type: "p",
        text: "Henry's Law (William Henry, 1803) states that at constant temperature, the concentration of a gas dissolved in a liquid is directly proportional to the partial pressure of that gas in contact with the liquid. This is the foundation for understanding dissolved oxygen, CO₂, H₂S, NH₃ in water and their environmental behaviour.",
      },
      {
        type: "definition",
        term: "Henry's Law",
        text: "At constant temperature, the concentration of a gas dissolved in a liquid is proportional to its partial pressure above the liquid: C = k_H · P (or, in inverse form, P = k_H · x).",
      },
      {
        type: "formula",
        text: "C_aq = K_H · P_gas   (Henry's law, concentration form)",
        caption: "K_H has units mol/(L·atm)",
      },
      {
        type: "formula",
        text: "P_gas = k_H · x   (Henry's law, mole-fraction form)",
        caption: "k_H has units atm (note: inverse of K_H)",
      },
      {
        type: "formula",
        text: "P = k_H · x   ⇔   x = (1/k_H)·P   ⇔   K_H = 1/k_H",
        caption: "Be careful: K_H (big) vs k_H (small) — opposite conventions",
      },
      { type: "h2", text: "Henry's Law Constants", id: "constants" },
      {
        type: "table",
        headers: ["Gas", "K_H (M/atm, 25 °C)", "k_H (atm·M, 25 °C)", "Notes"],
        rows: [
          ["O₂", "1.3 × 10⁻³", "769", "Low solubility — limits aquatic life"],
          ["N₂", "6.1 × 10⁻⁴", "1630", "Even lower solubility than O₂"],
          ["CO₂", "3.4 × 10⁻²", "29.4", "Much more soluble (reacts with water)"],
          ["H₂S", "0.10", "10.1", "Very soluble; rotten-egg odour"],
          ["NH₃", "58", "0.017", "Extremely soluble — forms NH₄OH"],
          ["SO₂", "1.23", "0.81", "Very soluble; acid rain precursor"],
          ["Cl₂", "0.062", "16", "Soluble — used as disinfectant"],
          ["O₃", "1.0 × 10⁻²", "100", "Stratospheric O₃, water disinfection"],
          ["CH₄", "1.4 × 10⁻³", "714", "Low solubility; greenhouse gas"],
        ],
        caption: "Henry's Law constants for environmentally important gases (25 °C)",
      },
      {
        type: "p",
        text: "Note the inversion: gases with high K_H (NH₃, SO₂, H₂S) are very soluble; gases with low K_H (N₂, O₂, CH₄) are sparingly soluble. Reactivity with water (e.g. NH₃ + H₂O → NH₄⁺ + OH⁻) enhances apparent solubility far beyond physical Henry's Law prediction.",
      },
      { type: "h2", text: "Dissolved Oxygen (DO)", id: "dissolved-oxygen" },
      {
        type: "p",
        text: "Oxygen dissolves in water only sparingly (K_H = 1.3×10⁻³ M/atm). At 25 °C and 1 atm air (pO₂ = 0.21 atm): [O₂] = 1.3×10⁻³ × 0.21 = 2.73×10⁻⁴ M = 8.7 mg/L. Actual measured DO saturation at 25 °C is ≈ 8.24 mg/L — the small discrepancy is due to non-ideal behaviour. DO decreases with temperature, salinity and altitude.",
      },
      {
        type: "table",
        headers: ["T (°C)", "DO Saturation (mg/L, fresh, 1 atm)", "T (°C)", "DO Saturation (mg/L)"],
        rows: [
          ["0", "14.6", "25", "8.24"],
          ["5", "12.8", "30", "7.54"],
          ["10", "11.3", "35", "6.95"],
          ["15", "10.1", "40", "6.41"],
          ["20", "9.08", "50", "5.55"],
        ],
        caption: "Dissolved oxygen saturation vs temperature (freshwater, 1 atm)",
      },
      {
        type: "formula",
        text: "ln(C_T₂/C_T₁) = (ΔH_sol/R) × (1/T₂ − 1/T₁)",
        caption: "Van 't Hoff for Henry's constant — temperature dependence",
      },
      {
        type: "p",
        text: "Gas solubility decreases with temperature (exothermic dissolution). This is why warm water holds less oxygen — summer fish kills in lakes are common when high T combines with bacterial O₂ demand. Salinity also reduces DO (Setschenow equation): log(C_0/C_s) = k_s × S, where C_0 freshwater DO, C_s saline DO, S salinity, k_s ≈ 0.5.",
      },
      { type: "h2", text: "CO₂ Dissolution — Climate Link", id: "co2-dissolution" },
      {
        type: "p",
        text: "Atmospheric CO₂ (~415 ppm = 415×10⁻⁶ atm partial pressure) dissolves in surface water: [CO₂(aq)] = 3.4×10⁻² × 415×10⁻⁶ = 1.41×10⁻⁵ M = 0.62 mg/L CO₂(aq). This H₂CO₃* then drives the carbonate system (HCO₃⁻ and CO₃²⁻ formation), increasing total dissolved carbon to roughly 100× the dissolved CO₂(aq) at ocean pH 8.1. The ocean has absorbed ~30% of anthropogenic CO₂ emissions since 1750.",
      },
      { type: "h2", text: "Effect of Temperature & Salinity", id: "t-s-effects" },
      {
        type: "ul",
        items: [
          "Temperature ↑ → gas solubility ↓ (exothermic dissolution)",
          "Salinity ↑ → gas solubility ↓ (Setschenow 'salting out')",
          "Pressure ↑ → gas solubility ↑ (Henry's law directly)",
          "Reactivity with water ↑ → apparent solubility ↑ (CO₂, NH₃, SO₂)",
          "Molecular size ↑ → solubility ↓ (He, H₂ less soluble than Ar, Kr)",
        ],
      },
      { type: "h2", text: "Environmental & Biological Implications", id: "implications" },
      {
        type: "ul",
        items: [
          "Aquatic life needs DO ≥ 4–5 mg/L; < 2 mg/L = hypoxic 'dead zone' (e.g. Gulf of Mexico)",
          "Cold mountain streams (10 °C) hold 11 mg/L DO — trout habitat",
          "Warm eutrophic lakes may go anoxic at depth (no DO) — fish kills",
          "Dam spillways can supersaturate water with N₂ → 'gas bubble disease' in fish",
          "Sewer H₂S dissolves → forms sulphuric acid by thiobacillus → crown corrosion of concrete",
          "Chlorine disinfection: Cl₂ dissolution → HOCl (effective disinfectant)",
          "Lake overturns: cool O₂-rich water sinks, replenishes hypolimnion",
        ],
      },
      {
        type: "example",
        title: "DO Calculation — Lake at 20 °C, 1 atm",
        text: "Air pO₂ = 0.21 atm, K_H(O₂) = 1.3×10⁻³ M/atm at 25 °C (use 1.7×10⁻³ at 20 °C). [O₂] = 1.7×10⁻³ × 0.21 = 3.57×10⁻⁴ M × 32,000 mg/mol = 11.4 mg/L ≈ 9.08 mg/L tabulated (small difference from non-ideal correction). Minimum DO for warm-water fish = 5 mg/L — well below saturation.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE pattern: 'The Henry's constant of CO₂ at 25 °C is 3.4×10⁻² M/atm. Calculate dissolved CO₂ at pCO₂ = 400 ppm.' [CO₂] = 3.4×10⁻² × 400×10⁻⁶ = 1.36×10⁻⁵ M. In mg/L: 1.36×10⁻⁵ × 44,000 = 0.598 mg/L ≈ 0.6 mg/L CO₂(aq).",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: Henry's Law applies only to physical dissolution (no reaction with water). For reactive gases (CO₂, NH₃, SO₂, Cl₂), Henry's Law gives [free dissolved gas]; total dissolved (including reaction products) can be much higher — e.g. NH₃ total includes NH₄⁺.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Henry's Law: C = K_H · P (or P = k_H · x) — note inverted conventions",
          "Solubility order: NH₃ >> SO₂ > H₂S > CO₂ >> O₂ > N₂ (reactivity matters)",
          "Temperature ↑ → solubility ↓ (exothermic); Salinity ↑ → solubility ↓ (salting out)",
          "DO saturation at 25 °C ≈ 8.24 mg/L (freshwater, 1 atm)",
          "DO < 4 mg/L = hypoxic; < 2 mg/L = anoxic / dead zone",
          "Ocean absorbs ~30% of anthropogenic CO₂ via Henry's Law + carbonate chemistry",
          "Reactive gases (CO₂, NH₃) total solubility >> physical Henry's Law prediction",
          "Dam spillway N₂ supersaturation → gas bubble disease in fish",
        ],
      },
    ],
    formulas: [
      { name: "Henry's Law (conc)", expression: "C_aq = K_H · P_gas", description: "K_H in M/atm" },
      { name: "Henry's Law (mole frac)", expression: "P = k_H · x", description: "k_H in atm (inverse convention)" },
      { name: "Temperature dependence", expression: "ln(K_H(T₂)/K_H(T₁)) = −(ΔH_sol/R)(1/T₂ − 1/T₁)", description: "van 't Hoff for K_H" },
      { name: "Setschenow (salinity)", expression: "log(C_0/C_s) = k_s × S", description: "Salting-out; k_s ≈ 0.5 for O₂" },
      { name: "DO saturation", expression: "[O₂]_sat = K_H(O₂) × pO₂ = 1.3×10⁻³ × 0.21 ≈ 8.2 mg/L at 25 °C", description: "Calculated vs tabulated" },
      { name: "Dissolved CO₂", expression: "[CO₂(aq)] = K_H · pCO₂ ≈ 1.36×10⁻⁵ M at 415 ppm", description: "Surface water equilibrium" },
    ],
    quickPoints: [
      "Henry's Law: C = K_H · P (or P = k_H · x) — K_H vs k_H inverse conventions",
      "Solubility order: NH₃ > SO₂ > H₂S > CO₂ >> O₂ > N₂",
      "Temperature ↑ → solubility ↓ (exothermic dissolution)",
      "Salinity ↑ → solubility ↓ (Setschenow salting out)",
      "DO saturation ≈ 8.24 mg/L at 25 °C; < 4 mg/L hypoxic",
      "Dissolved CO₂ ≈ 0.6 mg/L at 415 ppm atmospheric CO₂",
      "Reactive gases have higher total solubility than Henry's prediction",
      "Dam spillway N₂ supersaturation → gas bubble disease in fish",
    ],
  },

  // ===========================================================
  // chem-m2-t6 — Complexation, Precipitation & Redox Reactions
  // ===========================================================
  {
    id: "chem-m2-t6",
    moduleId: "chem-m2",
    subjectId: "chemistry",
    title: "Complexation, Precipitation & Redox Reactions",
    slug: "complexation-precipitation-redox",
    readingTime: 10,
    summary:
      "Coordination complexes, stepwise formation constants (K1...Kn, β), solubility product (Ksp), common-ion effect, redox potentials, Nernst equation, pe-pH (Pourbaix) diagrams, environmental applications.",
    gateTags: ["Complexation", "Precipitation", "Redox reactions"],
    content: [
      { type: "h2", text: "Complexation Reactions", id: "complexation" },
      {
        type: "p",
        text: "Complexation (coordination) is the formation of a coordinate covalent bond between a central metal ion (Lewis acid) and one or more ligands (Lewis bases). A ligand donates a lone pair to the metal. Ligands are classified by number of donor atoms: monodentate (H₂O, NH₃, Cl⁻, OH⁻), bidentate (oxalate, ethylenediamine), or polydentate (EDTA, hexadentate). Stability of the complex is quantified by formation (stability) constants.",
      },
      {
        type: "formula",
        text: "M + L ⇌ ML    ;    K_f = [ML] / ([M][L])   (formation constant)",
        caption: "1:1 complex formation",
      },
      {
        type: "p",
        text: "For multidentate ligands forming stepwise: M + L ⇌ ML (K1), ML + L ⇌ ML₂ (K2), ... Overall β_n = K1·K2·...·Kn = [ML_n]/([M][L]^n). Ligands with multiple donor atoms chelate the metal and give very high β — EDTA forms β ≈ 10¹⁶ with many metals.",
      },
      {
        type: "formula",
        text: "β_n = [ML_n] / ([M][L]^n) = K_1 · K_2 · ... · K_n",
        caption: "Overall formation constant = product of stepwise constants",
      },
      {
        type: "table",
        headers: ["Ligand", "Metal", "log β", "Environmental Role"],
        rows: [
          ["OH⁻", "Fe³⁺", "11.8 (FeOH²⁺)", "Hydrolysis, acidity"],
          ["OH⁻", "Al³⁺", "9.0 (AlOH²⁺)", "Acid soil toxicity"],
          ["Cl⁻", "Hg²⁺", "13.2 (HgCl₄²⁻)", "Very stable — Hg mobility in brines"],
          ["NH₃", "Cu²⁺", "12.6 (Cu(NH₃)₄²⁺)", "Classic analytical complex"],
          ["S²⁻", "Hg²⁺", "52 (HgS)", "Insoluble — Hg immobilisation"],
          ["EDTA⁴⁻", "Ca²⁺", "10.7", "Water softening / titration"],
          ["EDTA⁴⁻", "Fe³⁺", "25.1", "Fe extraction"],
          ["Humic acids", "Cu²⁺, Pb²⁺", "8–10", "Soil/sediment metal binding"],
        ],
        caption: "Formation constants of important environmental complexes",
      },
      {
        type: "p",
        text: "Complexation dramatically changes metal behaviour: free ion (most toxic) → inorganic complex (mobile) → organic complex (sorbed/bioavailable). Speciation calculations consider all ligands simultaneously: [M]_total = [M] + Σ[ML_i] (mass balance) with all K_f applied. Toxicity typically correlates with free metal ion activity (Free Ion Activity Model — FIAM).",
      },
      { type: "h2", text: "Precipitation & Solubility Product", id: "precipitation" },
      {
        type: "p",
        text: "For a sparingly soluble salt A_xB_y(s) ⇌ x A^y+(aq) + y B^x−(aq), the solubility product Ksp = [A]^x [B]^y. The Ion Product (IP) = [A]^x[B]^y at any moment. Precipitation occurs when IP > Ksp; dissolution when IP < Ksp; equilibrium when IP = Ksp. Ksp is temperature-dependent — increases with T for endothermic dissolution.",
      },
      {
        type: "formula",
        text: "Ksp = [A]^x [B]^y   (solubility product)",
        caption: "For A_xB_y(s) ⇌ x A^y+ + y B^x−",
      },
      {
        type: "example",
        title: "Solubility of CaSO₄ (Gypsum)",
        text: "Ksp(CaSO₄) = 2.4×10⁻⁵ at 25 °C. For CaSO₄(s) ⇌ Ca²⁺ + SO₄²⁻, let s = molar solubility → Ksp = s² → s = √(2.4×10⁻⁵) = 4.9×10⁻³ M = 4.9×10⁻³ × 136 = 0.67 g/L. This is why gypsum dissolves readily — providing Ca in sodic soil reclamation.",
      },
      { type: "h3", text: "Common-Ion Effect" },
      {
        type: "p",
        text: "Adding an ion common to the salt suppresses its solubility (Le Chatelier). Example: BaSO₄ solubility in 0.1 M Na₂SO₄ — [SO₄²⁻] = 0.1 + s ≈ 0.1 (since s << 0.1), Ksp = [Ba²⁺][SO₄²⁻] = s × 0.1 → s = Ksp/0.1 = 1.1×10⁻¹⁰/0.1 = 1.1×10⁻⁹ M. Effective removal of Ba²⁺ by SO₄²⁻ addition!",
      },
      {
        type: "table",
        headers: ["Salt", "Ksp (25 °C)", "Solubility (M)", "Environmental Use"],
        rows: [
          ["CaCO₃ (calcite)", "3.36×10⁻⁹", "5.8×10⁻⁵", "Hardness, scaling, neutralisation"],
          ["CaSO₄·2H₂O (gypsum)", "2.4×10⁻⁵", "4.9×10⁻³", "Soil amendment, sodic soils"],
          ["BaSO₄", "1.1×10⁻¹⁰", "1.0×10⁻⁵", "Barium immobilisation"],
          ["Fe(OH)₃", "2.79×10⁻³⁹", "10⁻¹⁰", "Fe removal by aeration"],
          ["Al(OH)₃ (amorphous)", "3×10⁻³⁴", "10⁻¹¹", "Coagulation in water treatment"],
          ["CaF₂", "3.9×10⁻¹¹", "2.1×10⁻⁴", "Defluoridation by Ca²⁺"],
          ["Mg(OH)₃ (brucite)", "5.6×10⁻¹²", "—", "Mg removal at high pH"],
          ["PbS (galena)", "8.0×10⁻²⁸", "10⁻¹⁴", "Lead immobilisation in anoxic sediments"],
          ["HgS (cinnabar)", "1.6×10⁻⁵²", "10⁻²⁶", "Hg disposal"],
        ],
        caption: "Solubility products of environmental minerals",
      },
      { type: "h2", text: "Redox Reactions & Nernst Equation", id: "redox" },
      {
        type: "p",
        text: "Redox (reduction–oxidation) reactions transfer electrons between species. Oxidation = loss of electrons (increase in oxidation state); reduction = gain of electrons. Each half-reaction has a standard reduction potential E° (in volts). The Nernst equation gives the potential under non-standard conditions:",
      },
      {
        type: "formula",
        text: "E = E° − (RT/nF) ln Q   ⇒   E = E° − (0.0591/n) log Q   (at 25 °C)",
        caption: "Nernst equation; R=8.314, T=298 K, F=96485 C/mol",
      },
      {
        type: "formula",
        text: "ΔG = −nFE    ;    ΔG° = −nFE° = −RT ln K",
        caption: "Linking redox potential to free energy",
      },
      {
        type: "p",
        text: "Here n = electrons transferred, F = Faraday constant 96,485 C/mol. The cell potential E_cell = E_cathode − E_anode (both as reductions). Positive E_cell → spontaneous. pe = −log{e⁻} = E/(0.0591) — analogous to pH but for electrons. pe + pH = constant in many redox systems.",
      },
      {
        type: "table",
        headers: ["Half-reaction", "E° (V, 25 °C)", "Environmental Context"],
        rows: [
          ["O₂ + 4H⁺ + 4e⁻ → 2H₂O", "+1.23", "Aerobic waters — strongest oxidiser"],
          ["NO₃⁻ + 10H⁺ + 8e⁻ → NH₄⁺ + 3H₂O", "+0.88", "Nitrification (O₂ absent)"],
          ["MnO₂ + 4H⁺ + 2e⁻ → Mn²⁺ + 2H₂O", "+1.23", "Mn reduction in sediments"],
          ["Fe(OH)₃ + 3H⁺ + e⁻ → Fe²⁺ + 3H₂O", "+1.06 (pH 7: ~0.2)", "Fe reduction — waterlogged soils"],
          ["SO₄²⁻ + 10H⁺ + 8e⁻ → H₂S + 4H₂O", "+0.30 (pH 7: −0.22)", "Sulphate reduction (anoxic)"],
          ["CO₂ + 8H⁺ + 8e⁻ → CH₄ + 2H₂O", "−0.24", "Methanogenesis"],
          ["2H⁺ + 2e⁻ → H₂", "0.00", "Reference electrode (SHE)"],
        ],
        caption: "Standard reduction potentials (E°) at pH 0; environmental pH 7 values lower",
      },
      { type: "h2", text: "pe–pH (Pourbaix) Diagrams", id: "pourbaix" },
      {
        type: "p",
        text: "Pourbaix (pe-pH) diagrams show which species of an element is thermodynamically stable under given pH and redox conditions. Lines are computed by combining Nernst equation with acid–base equilibria. They are essential in environmental chemistry for predicting speciation across water/soil/sediment gradients.",
      },
      {
        type: "ul",
        items: [
          "Aerobic surface waters: high pe (>10), pH 6-9 → Fe as Fe(OH)₃, Mn as MnO₂, S as SO₄²⁻",
          "Suboxic sediments: pe 0-10 → Fe²⁺, Mn²⁺ released to pore water",
          "Anoxic sediments: pe < 0 → H₂S, CH₄, FeS, NH₄⁺ dominate",
          "Cr(VI) as CrO₄²⁻ stable at high pe (toxic, mobile); Cr(III) as Cr(OH)₃ at lower pe (insoluble, less toxic)",
          "As(V) as HAsO₄²⁻ stable in oxic waters; As(III) as H₃AsO₃ in reducing groundwater (Bangladesh crisis)",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE favourite: 'Calculate E for Fe³⁺ + e⁻ → Fe²⁺ when [Fe³⁺]/[Fe²⁺] = 0.01 (E° = +0.77 V).' E = 0.77 − (0.0591/1) log([Fe²⁺]/[Fe³⁺]) = 0.77 − 0.0591×log(100) = 0.77 − 0.118 = +0.652 V. Note: log Q uses products/reactants in the half-reaction as written.",
      },
      { type: "h2", text: "Environmental Applications", id: "applications" },
      {
        type: "ul",
        items: [
          "Heavy metal removal: precipitate as hydroxides (Fe³⁺, Al³⁺ coagulation), sulphides (PbS, HgS), or carbonates",
          "EDTA in detergents mobilises metals — environmental concern, now replaced with NTA",
          "Phosphate removal: Fe³⁺ + PO₄³⁻ → FePO₄(s); Al³⁺ + PO₄³⁻ → AlPO₄(s) (chemical P removal)",
          "Sulphate reduction in anoxic sewers/sediments: SO₄²⁻ → H₂S → corrosion & odour",
          "Iron oxidation: 4Fe²⁺ + O₂ + 4H⁺ → 4Fe³⁺ + 2H₂O (drives Fe hydroxide precip, P sorption)",
          "Denitrification: 5CH₃OH + 6NO₃⁻ → 5CO₂ + 3N₂ + 7H₂O + 6OH⁻ (wastewater N removal)",
          "Hexavalent Cr reduction: Cr(VI) → Cr(III) by Fe²⁺ or SO₂ before precipitation as Cr(OH)₃",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: Redox potential depends on pH. At pH 7, E(O₂/H₂O) = 1.23 − 0.0591×7 = 0.82 V, not 1.23 V. Always state the pH at which E° is quoted (standard E° is at pH 0). For environmental work use E°(pH 7) — 'biochemical standard potential'.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Complexation: M + L ⇌ ML with K_f (stepwise) and β_n = ∏K_i (overall)",
          "Chelating ligands (EDTA, humic acids) form very stable complexes (high log β)",
          "Toxicity correlates with free metal ion (Free Ion Activity Model, FIAM)",
          "Ksp governs precipitation (IP > Ksp precipitates); common-ion effect suppresses solubility",
          "Nernst: E = E° − (0.0591/n) log Q at 25 °C; ΔG = −nFE",
          "pe = −log{e⁻}; pe-pH (Pourbaix) diagrams predict speciation",
          "Aerobic (pe > 10): O₂, NO₃⁻, SO₄²⁻, Fe(OH)₃; Anoxic (pe < 0): H₂S, CH₄, NH₄⁺, Fe²⁺",
          "As(V)/As(III) and Cr(VI)/Cr(III) redox speciation governs toxicity & mobility",
        ],
      },
    ],
    formulas: [
      { name: "Formation constant", expression: "K_f = [ML]/([M][L])", description: "1:1 complex" },
      { name: "Overall β", expression: "β_n = K_1·K_2·...·K_n = [ML_n]/([M][L]^n)", description: "Product of stepwise constants" },
      { name: "Solubility product", expression: "Ksp = [A]^x[B]^y for A_xB_y(s)", description: "Solubility equilibrium" },
      { name: "Nernst equation", expression: "E = E° − (0.0591/n) log Q (25 °C)", description: "Redox potential" },
      { name: "Free energy & E", expression: "ΔG° = −nFE° = −RT ln K", description: "F = 96,485 C/mol" },
      { name: "pe definition", expression: "pe = −log a(e⁻) = E/0.0591", description: "Electron activity" },
      { name: "O₂ half-reaction", expression: "O₂ + 4H⁺ + 4e⁻ → 2H₂O; E° = +1.23 V (pH 0), +0.82 V at pH 7", description: "Aerobic boundary" },
    ],
    quickPoints: [
      "Complex: K_f = [ML]/([M][L]); β_n = ∏ K_i (chelates give high β)",
      "EDTA forms very stable complexes (log β 10-25 with metals)",
      "Free metal ion activity governs toxicity (FIAM)",
      "Ksp = [A]^x[B]^y; IP > Ksp → precipitates",
      "Common-ion effect: shared ion suppresses solubility",
      "Nernst: E = E° − (0.0591/n) log Q at 25 °C (R=8.314, F=96,485)",
      "pe-pH (Pourbaix) diagrams map stable species",
      "Aerobic (pe>10): NO₃⁻, SO₄²⁻, Fe(OH)₃; Anoxic: NH₄⁺, H₂S, Fe²⁺",
    ],
  },

  // ===========================================================
  // chem-m2-t7 — Inorganic Contaminants in Water
  // ===========================================================
  {
    id: "chem-m2-t7",
    moduleId: "chem-m2",
    subjectId: "chemistry",
    title: "Inorganic Contaminants in Water",
    slug: "inorganic-contaminants-water",
    readingTime: 8,
    summary:
      "Heavy metals (Pb, Hg, Cd, As, Cr), nitrate, fluoride, cyanide — sources, chemistry, speciation, toxicity, treatment technologies and IS/WHO limits.",
    gateTags: ["Inorganic contaminants"],
    content: [
      { type: "h2", text: "Classes of Inorganic Contaminants", id: "classes" },
      {
        type: "p",
        text: "Inorganic contaminants include heavy metals, metalloids, nutrients (N, P), salts (NaCl), fluorides, cyanides and radionuclides. Unlike organic pollutants, they cannot be degraded — only transformed between species or removed. Their toxicity, mobility and treatment depend strongly on speciation (oxidation state, complexation, pH).",
      },
      {
        type: "definition",
        term: "Heavy Metal",
        text: "A metallic element with density > 5 g/cm³ (or specific gravity > 5), typically a transition metal or post-transition element. Common environmental concerns: Pb, Hg, Cd, Cr, As, Cu, Zn, Ni, Co.",
      },
      { type: "h2", text: "Lead (Pb)", id: "lead" },
      {
        type: "ul",
        items: [
          "Sources: leaded petrol (phased out 2000s in India), lead-acid batteries, paint (pre-1970s), Pb pipes, ammo, solder",
          "Chemistry: Pb²⁺ dominant in water; Pb(OH)₂, PbCO₃, PbS minerals",
          "Speciation: at high pH → Pb(OH)₂, Pb(CO₃)₂²⁻; in chloride-rich water → PbCl⁺",
          "Toxicity: neurotoxin, particularly affects children — IQ loss, behavioural issues",
          "IS 10500 limit: 0.01 mg/L (acceptable), 0.05 mg/L (rejection)",
          "Treatment: coagulation with Fe/Al salts, activated carbon, ion exchange"
        ],
      },
      { type: "h2", text: "Mercury (Hg)", id: "mercury" },
      {
        type: "ul",
        items: [
          "Sources: chlor-alkali plants, gold mining (artisanal), coal combustion, fluorescent lamps, medical waste",
          "Speciation: Hg⁰ (volatile metal), Hg²⁺ (ionic), CH₃Hg⁺ (methylmercury — bioaccumulates)",
          "Methylation: anaerobic sulphate-reducing bacteria convert Hg²⁺ → CH₃Hg⁺ in sediments",
          "Minamata disease (Japan, 1950s): seafood CH₃Hg → neurological damage, deaths",
          "Biomagnification: CH₃Hg increases 10× per trophic level — top predators (tuna, swordfish) carry highest loads",
          "IS 10500 limit: 0.001 mg/L (1 μg/L) — very strict due to extreme toxicity",
          "Treatment: sulphide precipitation (HgS, Ksp = 10⁻⁵²), activated carbon, ion exchange"
        ],
      },
      { type: "h2", text: "Cadmium (Cd)", id: "cadmium" },
      {
        type: "ul",
        items: [
          "Sources: electroplating, Ni-Cd batteries, phosphate fertilisers, zinc smelting (by-product)",
          "Speciation: Cd²⁺ dominant; CdCl⁺ in chloride water; CdS precipitates in anoxic sediments",
          "Itai-itai disease (Japan, post-WWII): rice paddy Cd contamination → osteoporosis, kidney failure",
          "Toxicity: kidney damage (proteinuria), bone demineralisation, carcinogen",
          "Half-life in body: 10-30 years — cumulative toxin",
          "IS 10500 limit: 0.003 mg/L (3 μg/L)",
          "Treatment: hydroxide precipitation (Cd(OH)₂ at pH > 9), sulphide, ion exchange"
        ],
      },
      { type: "h2", text: "Arsenic (As) — Bengal Crisis", id: "arsenic" },
      {
        type: "p",
        text: "Arsenic contamination of groundwater is one of the world's worst mass poisoning events. In West Bengal and Bangladesh, 30-50 million people drink As-laden tube-well water (>10 μg/L).",
      },
      {
        type: "ul",
        items: [
          "Sources: natural — reductive dissolution of Fe-As oxyhydroxides in Holocene alluvial aquifers",
          "Speciation: As(V) arsenate H₂AsO₄⁻ (oxic, pH<7) or HAsO₄²⁻ (pH>7); As(III) arsenite H₃AsO₃ (reducing)",
          "As(III) is more toxic (10×), more mobile (neutral molecule), harder to remove",
          "Toxicity: skin lesions (keratosis, melanosis), cancers (skin, lung, bladder, liver), cardiovascular",
          "WHO / IS 10500 limit: 0.01 mg/L (10 μg/L) — acceptable; 0.05 mg/L cause for rejection",
          "Treatment: oxidation As(III) → As(V) (chlorine, KMnO₄); coagulation with Fe/Al; adsorption on activated alumina, FeOOH; ion exchange; RO"
        ],
      },
      {
        type: "table",
        headers: ["Metal", "Common Species", "IS 10500 Limit (mg/L)", "Target Organ / Effect"],
        rows: [
          ["Pb", "Pb²⁺, Pb(OH)₂, PbCO₃", "0.01 (rej 0.05)", "Nervous system (children IQ)"],
          ["Hg", "Hg²⁺, CH₃Hg⁺", "0.001", "Brain (Minamata), foetus"],
          ["Cd", "Cd²⁺, CdCl⁺", "0.003", "Kidney, bone (Itai-itai)"],
          ["As", "H₃AsO₃, H₂AsO₄⁻, HAsO₄²⁻", "0.01 (rej 0.05)", "Skin, cancer"],
          ["Cr", "Cr(VI) CrO₄²⁻; Cr(III) Cr(OH)₃", "0.05", "Cancer (Cr VI), skin"],
          ["Fe", "Fe²⁺, Fe³⁺, Fe(OH)₃", "0.3 (rej 1.0)", "Staining, taste (low tox)"],
          ["Mn", "Mn²⁺, MnO₂", "0.1 (rej 0.3)", "Neurotoxin (children)"],
          ["Cu", "Cu²⁺, Cu(OH)₂", "0.05 (rej 1.5)", "Liver (Wilson's disease)"],
          ["Zn", "Zn²⁺", "5 (rej 15)", "Low tox, taste"],
          ["Se", "SeO₃²⁻, SeO₄²⁻", "0.01", "Hair loss, selenosis"],
        ],
        caption: "Inorganic contaminants — species, limits and toxicity",
      },
      { type: "h2", text: "Nitrate (NO₃⁻)", id: "nitrate" },
      {
        type: "p",
        text: "Nitrate is the most common groundwater contaminant in rural India — from agricultural fertilisers, animal waste and septic systems. Highly water-soluble and mobile (no sorption to soil).",
      },
      {
        type: "ul",
        items: [
          "Sources: synthetic fertilisers (urea, ammonium nitrate), dairy/septic leachate, atmospheric N deposition",
          "Health concern: methaemoglobinaemia ('blue baby syndrome' in infants < 6 months)",
          "Mechanism: NO₃⁻ reduced to NO₂⁻ in infant gut; NO₂⁻ oxidises Hb (Fe²⁺) → metHb (Fe³⁺, can't carry O₂)",
          "IS 10500 limit: 45 mg/L as NO₃⁻ (= 10 mg/L as N)",
          "Eutrophication: NO₃⁻ discharge to lakes/coastal waters → algal blooms → hypoxia",
          "Treatment: ion exchange, biological denitrification, RO"
        ],
      },
      { type: "h2", text: "Fluoride (F⁻)", id: "fluoride" },
      {
        type: "ul",
        items: [
          "Sources: natural — weathering of fluorite (CaF₂), apatite, hornblende; coal combustion; phosphate fertiliser",
          "Geogenic contamination in India: Rajasthan, Gujarat, Andhra, Telangana, Tamil Nadu, Karnataka, Madhya Pradesh, Haryana — 19 states affected",
          "Health: < 0.5 mg/L → dental caries; 0.5–1.0 mg/L → optimal (prevents caries); > 1.5 mg/L → dental fluorosis; > 3 mg/L → skeletal fluorosis; > 10 mg/L → crippling fluorosis",
          "IS 10500 limit: 1.0 mg/L (acceptable), 1.5 mg/L (rejection)",
          "Chemistry: F⁻ binds Ca²⁺ → CaF₂ (Ksp = 3.9×10⁻¹¹); at low Ca²⁺ F⁻ is mobile",
          "Treatment: Nalgonda technique (alum + lime coagulation), activated alumina adsorption, ion exchange, RO, electrocoagulation"
        ],
      },
      { type: "h2", text: "Cyanide (CN⁻)", id: "cyanide" },
      {
        type: "ul",
        items: [
          "Sources: electroplating, gold mining (cyanide heap leaching), coke ovens, blast furnaces, accidental spills",
          "Speciation: HCN (pKa 9.2) — volatile & highly toxic; CN⁻ at high pH — less volatile",
          "Toxicity: blocks cytochrome c oxidase → cellular asphyxiation; LD₅₀ ≈ 1-2 mg/kg",
          "Acute fatal dose: 50-100 mg HCN",
          "Treatment: alkaline chlorination (CN⁻ → CNO⁻ → N₂ + CO₂); SO₂/air (Inco); H₂O₂ oxidation; biological treatment"
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE: Know the IS 10500 limits — F⁻ 1.0, NO₃⁻ 45, As 0.01, Pb 0.01, Cr 0.05, Hg 0.001 mg/L. As is a Bengal problem; F⁻ is a Rajasthan/Gujarat/Andhra problem; NO₃⁻ is Punjab/Haryana/Delhi problem. Speciation: As(III) > As(V) toxicity & mobility.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Treatment mnemonic for heavy metals: 'Coagulate-Adsorb-Exchange-Reduce' (CAER). Iron/aluminium salts coagulate; activated alumina/Fe-oxide adsorbs As & F⁻; cation exchange removes Pb²⁺/Cd²⁺; redox control (Cr(VI)→Cr(III)) precedes precipitation.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Heavy metals cannot be degraded — only speciated/removed",
          "Speciation governs toxicity: As(III) > As(V); Cr(VI) > Cr(III); CH₃Hg >> Hg²⁺",
          "Pb, Hg, Cd, As — most toxic; Hg bioaccumulates via CH₃Hg in food chain",
          "As Bengal crisis: reductive dissolution of Fe-As oxyhydroxides in reducing aquifers",
          "F⁻ geogenic: 19 Indian states affected; Nalgonda technique is the classic defluoridation",
          "NO₃⁻ causes methaemoglobinaemia (blue baby); limit 45 mg/L in India (10 mg N/L WHO)",
          "CN⁻ blocks cytochrome oxidase — alkaline chlorination is standard treatment",
          "IS 10500 limits: F⁻ 1.0, As 0.01, Pb 0.01, Hg 0.001 mg/L — memorise",
        ],
      },
    ],
    formulas: [
      { name: "Methaemoglobin formation", expression: "Hb-Fe²⁺ + NO₂⁻ → metHb-Fe³⁺ (no O₂ transport)", description: "Blue baby syndrome" },
      { name: "Arsenic(III) ↔ As(V)", expression: "H₃AsO₃ (reducing) ⇌ H₂AsO₄⁻/HAsO₄²⁻ (oxic)", description: "Speciation by redox" },
      { name: "Chromium speciation", expression: "CrO₄²⁻/Cr₂O₇²⁻ (Cr VI, oxic) ⇌ Cr(OH)₃ (Cr III, reducing)", description: "Mobility & toxicity" },
      { name: "CaF₂ solubility", expression: "Ksp(CaF₂) = [Ca²⁺][F⁻]² = 3.9×10⁻¹¹", description: "Geochemical control of F⁻" },
      { name: "Mercury methylation", expression: "Hg²⁺ + 2CH₃-X → CH₃Hg⁺ + ... (anaerobic SRB)", description: "Biomethylation in sediments" },
      { name: "Cyanide chlorination", expression: "CN⁻ + Cl₂ + 2OH⁻ → CNO⁻ + 2Cl⁻ + H₂O", description: "Stage 1; then CNO⁻ → N₂ + CO₂" },
    ],
    quickPoints: [
      "Heavy metals can't be degraded — only speciated/removed",
      "As(III) > As(V) toxicity; Cr(VI) > Cr(III); CH₃Hg >> Hg²⁺",
      "Hg biomagnifies via CH₃Hg → top predators (tuna, swordfish)",
      "As Bengal crisis: reductive dissolution of Fe-As oxyhydroxides in reducing aquifers",
      "F⁻ contamination in 19 Indian states — Nalgonda technique (alum + lime)",
      "NO₃⁻ → NO₂⁻ → metHb → blue baby; limit 45 mg/L (IS), 10 mg N/L (WHO)",
      "CN⁻ blocks cytochrome c oxidase — alkaline chlorination is treatment",
      "IS 10500: F⁻ 1.0, As 0.01, Pb 0.01, Hg 0.001 mg/L — memorise",
    ],
  },

  // ===========================================================
  // chem-m2-t8 — Organic Contaminants in Water
  // ===========================================================
  {
    id: "chem-m2-t8",
    moduleId: "chem-m2",
    subjectId: "chemistry",
    title: "Organic Contaminants in Water",
    slug: "organic-contaminants-water",
    readingTime: 9,
    summary:
      "Pesticides, VOCs, PAHs, PCBs, phenols, surfactants, emerging contaminants (PhACs, EDCs, PFAS), disinfection by-products, persistence/bioaccumulation, treatment and IS/WHO regulation.",
    gateTags: ["Organic contaminants"],
    content: [
      { type: "h2", text: "Categories of Organic Contaminants", id: "categories" },
      {
        type: "p",
        text: "Organic water contaminants span pesticides, industrial solvents (VOCs), petroleum products (PAHs, BTEX), halogenated persistent pollutants (PCBs, dioxins), phenols, surfactants and emerging contaminants (pharmaceuticals, endocrine disruptors, PFAS). Their behaviour depends on polarity (log K_ow), volatility (Henry's constant), biodegradability, and persistence. Stockholm Convention lists persistent organic pollutants (POPs).",
      },
      { type: "h2", text: "Pesticides", id: "pesticides" },
      {
        type: "table",
        headers: ["Class", "Examples", "Mode of Action", "Persistence", "Concern"],
        rows: [
          ["Organochlorine (OC)", "DDT, HCH (lindane), endosulfan, aldrin, dieldrin, heptachlor, chlordane, mirex", "Nervous system (Na+ channel)", "Very persistent (years), bioaccumulates", "Stockholm POPs — banned"],
          ["Organophosphate (OP)", "Malathion, parathion, chlorpyrifos, methyl parathion, dimethoate", "Acetylcholinesterase inhibitor", "Less persistent (weeks-months)", "Acute toxicity to farmers"],
          ["Carbamate", "Carbaryl (Sevin), aldicarb, carbofuran, methomyl", "Acetylcholinesterase inhibitor (reversible)", "Short (days-weeks)", "High mammalian toxicity"],
          ["Pyrethroid", "Permethrin, cypermethrin, deltamethrin", "Na+ channel (axon)", "Low (photolabile)", "Low mammal tox, fish-toxic"],
          ["Triazine herbicide", "Atrazine, simazine, cyanazine", "Photosystem II inhibitor", "Moderate (months in soil)", "Groundwater contamination"],
          ["Phenoxy herbicide", "2,4-D, 2,4,5-T (Agent Orange), MCPA", "Auxin mimic", "Low-moderate", "2,4,5-T contaminated with dioxin"],
          ["Phosphonate", "Glyphosate (Roundup)", "EPSPS enzyme inhibitor", "Strongly sorbed, fast degradation", "Probable carcinogen (IARC 2A)"],
        ],
        caption: "Pesticide classes and environmental behaviour",
      },
      {
        type: "p",
        text: "DDT (dichlorodiphenyltrichloroethane) — banned in India for agriculture since 1989, but still used for malaria vector control. Half-life in soil 2-15 years. Bioaccumulates (BCF ~50,000 in fish), biomagnifies in food chain. Eggshell thinning in birds (Bald eagle decline — Rachel Carson's Silent Spring, 1962).",
      },
      { type: "h2", text: "Volatile Organic Compounds (VOCs)", id: "vocs" },
      {
        type: "ul",
        items: [
          "Chlorinated solvents: TCE (trichloroethylene), PCE (perchloroethylene/tetrachloroethylene), carbon tetrachloride (CCl₄), chloroform (CHCl₃) — dry-cleaning, degreasing",
          "Aromatic BTEX: benzene (carcinogenic), toluene, ethylbenzene, xylene — petrol spills, leaking USTs",
          "MTBE (methyl tert-butyl ether): petrol oxygenate; very mobile, persistent, odour problem",
          "Vinyl chloride (chloroethene): from anaerobic dehalogenation of TCE/PCE — extremely carcinogenic",
          "1,4-Dioxane: stabiliser in chlorinated solvents — probable carcinogen, very mobile",
          "Henry's Law constants high → VOCs partition to air; DNAPL chlorinated solvents sink in aquifers (dense non-aqueous phase liquid)"
        ],
      },
      { type: "h2", text: "Polycyclic Aromatic Hydrocarbons (PAHs)", id: "pahs" },
      {
        type: "ul",
        items: [
          "Structure: 2-7 fused benzene rings (naphthalene 2-rings → coronene 7-rings)",
          "Sources: incomplete combustion (wood, fossil fuels, cigarettes, charcoal), oil spills, creosote, coal tar",
          "16 EPA priority PAHs: naphthalene, acenaphthene, fluorene, phenanthrene, anthracene, fluoranthene, pyrene, benzo[a]anthracene, chrysene, benzo[b/k]fluoranthene, benzo[a]pyrene, indeno[1,2,3-cd]pyrene, dibenzo[a,h]anthracene, benzo[g,h,i]perylene",
          "Benzo[a]pyrene (BaP): most studied, potent carcinogen, toxicity equivalent factor (TEF) = 1",
          "Hydrophobic (log K_ow 3-7); sorb strongly to soil/sediment organic matter",
          "Toxicity: photo-induced (UV activation), PAH-diols → carcinogenic metabolites via CYP450",
          "Biodegradation: 2-3 ring PAHs biodegradable; 5-6 ring PAHs very recalcitrant"
        ],
      },
      { type: "h2", text: "PCBs, Dioxins, Furans", id: "pcb-dioxin" },
      {
        type: "ul",
        items: [
          "PCBs (polychlorinated biphenyls): 209 congeners; dielectric fluids, hydraulic oils — banned 1970s-80s",
          "12 'dioxin-like' PCBs (coplanar) — TEF values 0.0001-0.5 (vs TCDD = 1)",
          "Dioxins (PCDDs): 75 congeners, 7 toxic (2,3,7,8-substituted); 2,3,7,8-TCDD most toxic synthetic",
          "Furans (PCDFs): 135 congeners, 10 toxic (2,3,7,8-substituted)",
          "Sources: waste incineration, paper bleaching, chemical manufacturing, forest fires",
          "Hydrophobic (log K_ow 6-8), persistent, bioaccumulative, biomagnifies",
          "Toxicity: Ah receptor mediated — chloracne, immunotoxicity, carcinogenic (IARC 1)",
          "TEF: Toxicity Equivalency Factor; multiply each congener's mass by its TEF to get TEQ"
        ],
      },
      { type: "h2", text: "Phenols & Surfactants", id: "phenols-surfactants" },
      {
        type: "ul",
        items: [
          "Phenol (C₆H₅OH): pKa = 10 — acidic; coal tar, chemical synthesis, disinfectant",
          "Chlorophenols: pentachlorophenol (PCP, wood preservative), 2,4-dichlorophenol; odour (taste threshold μg/L)",
          "Nitrophenols: parathion hydrolysis, manufacture",
          "Bisphenol A (BPA): polycarbonate plastics, epoxy resins — endocrine disruptor (EDC)",
          "Nonylphenol ethoxylates (NPEs): surfactants → biodegrade to nonylphenol (NP), persistent EDC",
          "Linear alkylbenzene sulphonates (LAS): biodegradable anionic surfactant (replaced ABS branched)",
          "PFAS (per- and polyfluoroalkyl substances): 'forever chemicals' — non-stick, firefighting foam; extremely persistent"
        ],
      },
      { type: "h2", text: "Disinfection By-Products (DBPs)", id: "dbps" },
      {
        type: "p",
        text: "Chlorination of water containing natural organic matter (NOM, e.g. humic substances) forms halogenated DBPs — regulated carcinogens. The 4 regulated DBP classes are: THMs, HAAs, chlorite/chlorate, bromate. Control: enhanced coagulation to remove NOM precursors; alternative disinfectants (chloramines, ozone, UV).",
      },
      {
        type: "table",
        headers: ["DBP Class", "Examples", "Limit (WHO/EPA)", "Formation"],
        rows: [
          ["Trihalomethanes (THMs)", "Chloroform CHCl₃, BDCM CHBrCl₂, DBCM, Bromoform CHBr₃", "80 μg/L (EPA total THM)", "Cl₂ + NOM → haloform"],
          ["Haloacetic acids (HAAs)", "Monochloroacetic, dichloroacetic, trichloroacetic (HAA5)", "60 μg/L (EPA HAA5)", "Cl₂ + NOM oxidation"],
          ["Bromate", "BrO₃⁻", "10 μg/L (EPA, WHO)", "O₃ + Br⁻ → BrO₃⁻"],
          ["Chlorite", "ClO₂⁻", "1 mg/L (EPA)", "ClO₂ disinfection by-product"],
          ["NDMA (N-nitrosodimethylamine)", "(CH₃)₂N-NO", "7 ng/L (California)", "Chloramination of N-containing effluents"],
        ],
        caption: "Regulated disinfection by-products in drinking water",
      },
      { type: "h2", text: "Emerging Contaminants (ECs)", id: "emerging" },
      {
        type: "ul",
        items: [
          "PhACs (pharmaceuticals): antibiotics, hormones, antidepressants, NSAIDs — excreted by humans/animals, not removed by conventional WWTPs",
          "EDCs (endocrine disrupting chemicals): BPA, phthalates, alkylphenols, natural/synthetic hormones (17β-estradiol, EE2)",
          "PFAS (per/polyfluoroalkyl substances): PFOS, PFOA — non-stick coatings, AFFF fire-fighting foam; extremely persistent, bioaccumulative, immunotoxic",
          "Personal care products (PCPs): triclosan (antimicrobial), parabens (preservatives), musks (fragrances)",
          "Microplastics (plastic < 5 mm): emerging concern; physical + vector for chemical transport",
          "Artificial sweeteners: sucralose, acesulfame — recalcitrant tracers of wastewater intrusion",
          "Antibiotic resistance genes (ARGs): emerging biological contaminant"
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE: Know the priority pollutant categories. Memorise: 16 EPA PAHs (naphthalene → benzo[g,h,i]perylene); 12 dioxin-like PCBs; 2,3,7,8-TCDD as reference toxin (TEF=1); THM limit 80 μg/L. POPs (Stockholm): 'dirty dozen' = aldrin, chlordane, DDT, dieldrin, endrin, heptachlor, mirex, toxaphene, PCBs, HCB, dioxins, furans.",
      },
      { type: "h2", text: "Treatment of Organic Contaminants", id: "treatment" },
      {
        type: "table",
        headers: ["Process", "Mechanism", "Best For", "Limitation"],
        rows: [
          ["Activated carbon (GAC/PAC)", "Hydrophobic adsorption", "Non-polar organics, pesticides, taste/odour", "Spent carbon regeneration"],
          ["Air stripping", "Henry's law (VOC → air)", "VOCs (TCE, BTEX)", "Off-gas treatment required"],
          ["Advanced oxidation (AOP)", "OH radical attack", "Refractory organics, dyes, EDCs", "Cost; by-products"],
          ["Biological treatment", "Microbial degradation", "Biodegradable organics (BOD)", "Slow; sensitive to toxics"],
          ["Membrane (RO/NF)", "Size exclusion", "Salts + organics + ECs", "Concentrate disposal"],
          ["Phytoremediation", "Plant uptake/metabolism", "Soil/sediment pesticides", "Slow; species-specific"],
          ["Zero-valent iron (ZVI)", "Reductive dechlorination", "Chlorinated solvents (TCE, PCE)", "Passivation over time"],
        ],
        caption: "Treatment technologies for organic contaminants",
      },
      {
        type: "callout",
        variant: "tip",
        text: "AOPs: Fenton (Fe²⁺ + H₂O₂ → ·OH), UV/H₂O₂, O₃/H₂O₂, TiO₂/UV, sonochemical. Hydroxyl radical ·OH = one of strongest oxidants (E° = 2.8 V), non-selective, attacks most organics → CO₂ + H₂O (mineralisation).",
      },
      { type: "h2", text: "Adsorption Isotherms (Activated Carbon)", id: "adsorption-isotherms" },
      {
        type: "p",
        text: "Adsorption is the accumulation of a solute at the surface of a solid adsorbent — the dominant mechanism in activated carbon treatment of water for removing organic contaminants (pesticides, taste/odour compounds, VOCs, EDCs), as well as in soil/sediment contaminant retention. An adsorption isotherm relates the equilibrium solid-phase concentration q_e (mg solute per g adsorbent) to the liquid-phase concentration C_e (mg/L) at constant temperature. Two empirical models are universally used: Freundlich (heterogeneous surface, multilayer) and Langmuir (homogeneous surface, monolayer with finite sites).",
      },
      {
        type: "definition",
        term: "Activated Carbon",
        text: "Porous carbon adsorbent (surface area 800–1500 m²/g) made by pyrolysis + steam activation of coal, coconut shell, wood. Two forms: PAC (powdered, <0.18 mm, dosed into water then filtered) and GAC (granular, 0.5–3 mm, packed in columns for continuous flow). Adsorbs non-polar organics via hydrophobic / van der Waals interactions; effectiveness ∝ K_ow of analyte.",
      },
      {
        type: "formula",
        text: "q_e = (C₀ − C_e) × V / m",
        caption: "Mass balance on adsorbent: q_e = solid-phase concentration (mg/g), C₀ = initial, C_e = equilibrium liquid concentration (mg/L), V = solution volume (L), m = adsorbent mass (g)",
      },
      { type: "h3", text: "Freundlich Isotherm", id: "freundlich" },
      {
        type: "p",
        text: "Empirical model for heterogeneous surfaces (most environmental adsorbents — activated carbon, soils, sediments). Assumes multilayer adsorption with exponentially decreasing adsorption energy as sites fill. Linearised form: log q_e = log k_F + (1/n) log C_e — slope = 1/n (intensity of adsorption), intercept = log k_F (capacity).",
      },
      {
        type: "formula",
        text: "q_e = k_F · C_e^(1/n)    (linearised: log q_e = log k_F + (1/n) · log C_e)",
        caption: "Freundlich: q_e (mg/g), C_e (mg/L); k_F = capacity constant (mg/g)·(L/mg)^(1/n); 1/n = intensity (0 < 1/n < 1 for favourable adsorption; 1/n = 1 → linear; 1/n → 0 → irreversible)",
      },
      { type: "h3", text: "Langmuir Isotherm", id: "langmuir" },
      {
        type: "p",
        text: "Theoretical model assuming: (i) homogeneous surface with identical adsorption sites, (ii) monolayer coverage only, (iii) no interaction between adsorbed molecules. The saturation monolayer capacity q_max is finite. Linearised form: C_e/q_e = 1/(q_max·b) + (1/q_max)·C_e — slope = 1/q_max, intercept = 1/(q_max·b).",
      },
      {
        type: "formula",
        text: "q_e = (q_max · b · C_e) / (1 + b · C_e)    (linearised: C_e/q_e = 1/(q_max·b) + C_e/q_max)",
        caption: "Langmuir: q_max = monolayer capacity (mg/g); b = Langmuir constant related to adsorption energy (L/mg). Separation factor R_L = 1/(1 + b·C₀): favourable if 0 < R_L < 1, irreversible at R_L = 0, unfavourable if R_L > 1, linear if R_L = 1",
      },
      {
        type: "example",
        title: "Freundlich Isotherm — Pesticide on Activated Carbon",
        text: "Atrazine adsorption on GAC: batch data fit to q_e = k_F·C_e^(1/n) gives k_F = 25.6 (mg/g)·(L/mg)^(1/n) and 1/n = 0.45. For C_e = 0.5 mg/L: q_e = 25.6 × 0.5^0.45 = 25.6 × 0.732 ≈ 18.7 mg/g. Since 0 < 1/n = 0.45 < 1, adsorption is favourable (heterogeneous surface).",
      },
      {
        type: "example",
        title: "Langmuir Isotherm — Phenol on PAC",
        text: "Phenol adsorption on PAC: q_max = 108 mg/g, b = 0.012 L/mg. At C_e = 50 mg/L: q_e = (108 × 0.012 × 50)/(1 + 0.012 × 50) = 64.8 / 1.6 = 40.5 mg/g. Fractional coverage θ = q_e/q_max = 40.5/108 ≈ 0.375 (37.5% of available sites occupied).",
      },
      {
        type: "table",
        headers: ["Aspect", "Freundlich", "Langmuir"],
        rows: [
          ["Surface", "Heterogeneous", "Homogeneous"],
          ["Layers", "Multilayer (assumed)", "Monolayer only"],
          ["Saturation q_max", "No finite maximum (q_e → ∞ as C_e → ∞)", "Finite q_max at high C_e"],
          ["Linear form", "log q_e vs log C_e (slope 1/n)", "C_e/q_e vs C_e (slope 1/q_max)"],
          ["Parameters", "k_F, 1/n", "q_max, b"],
          ["Best for", "Real activated carbon, soils, sediments", "Chemisorption, idealised monolayers"],
          ["Favourability test", "0 < 1/n < 1 favourable", "0 < R_L < 1 favourable"],
        ],
        caption: "Comparison of Freundlich and Langmuir adsorption isotherms",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE pattern: 'The following data were obtained for adsorption of compound X on activated carbon at 25 °C. Fit a Freundlich isotherm and find k_F and 1/n.' Plot log q_e vs log C_e → slope = 1/n, intercept = log k_F. For Langmuir: plot C_e/q_e vs C_e → slope = 1/q_max, intercept = 1/(q_max·b). Always check the linearised form's R² to judge which isotherm fits better.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Common pitfall: the Langmuir model predicts a finite monolayer capacity q_max, but the Freundlich model does NOT have a finite maximum — it predicts q_e → ∞ as C_e → ∞ (unphysical). Therefore Freundlich is valid only in the dilute range; Langmuir is more accurate near saturation. Activated carbon in real water treatment often follows a 'combined' (Sips or Toth) isotherm.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Pesticides: OC (persistent POP), OP & carbamate (cholinesterase), triazine herbicides",
          "DDT banned for agri (1989) but still for malaria; BCF ~50,000 in fish",
          "VOCs: chlorinated solvents (TCE, PCE, vinyl chloride), BTEX — DNAPLs sink in aquifers",
          "PAHs: 16 EPA priority; benzo[a]pyrene most toxic; combustion-origin; sorb to sediments",
          "PCDD/F: 2,3,7,8-TCDD most toxic synthetic; TEQ = Σ(mass × TEF)",
          "DBPs: THM (80 μg/L), HAA5 (60 μg/L), bromate (10 μg/L) — chlorination by-products",
          "Emerging: PhACs, EDCs (BPA, 17β-estradiol), PFAS (forever), microplastics, ARGs",
          "AOPs generate ·OH (E° = 2.8 V) for non-selective mineralisation of refractory organics",
        ],
      },
    ],
    formulas: [
      { name: "DDT bioaccumulation", expression: "BCF (fish) ≈ 50,000 for DDT", description: "Bioconcentration factor" },
      { name: "Biomagnification", expression: "[DDT]_top_predator ≈ 10⁶ × [DDT]_water", description: "Through food chain" },
      { name: "Karickhoff sorption", expression: "K_oc = 0.41 × K_ow; K_d = K_oc × f_oc", description: "Soil/sediment sorption" },
      { name: "Henry's Law (VOCs)", expression: "C_air = K_H × C_water", description: "VOC partitioning air/water" },
      { name: "TEQ calculation", expression: "TEQ = Σ (C_i × TEF_i)", description: "Dioxin-like PCB/PCDD toxic equivalent" },
      { name: "Fenton reaction", expression: "Fe²⁺ + H₂O₂ → Fe³⁺ + ·OH + OH⁻", description: "AOP — hydroxyl radical generation" },
      { name: "DNAPL density", expression: "ρ_DNAPL > 1000 kg/m³ (sinks in aquifer)", description: "TCE, PCE, CCl₄ sink" },
      { name: "Adsorbent mass balance", expression: "q_e = (C₀ − C_e) × V / m", description: "Solid-phase conc. (mg/g) at equilibrium" },
      { name: "Freundlich isotherm", expression: "q_e = k_F · C_e^(1/n)   ;   log q_e = log k_F + (1/n) log C_e", description: "Heterogeneous surface, multilayer; 0 < 1/n < 1 favourable" },
      { name: "Langmuir isotherm", expression: "q_e = (q_max · b · C_e)/(1 + b·C_e)   ;   C_e/q_e = 1/(q_max·b) + C_e/q_max", description: "Homogeneous monolayer; q_max = capacity, b = energy constant" },
      { name: "Langmuir separation factor", expression: "R_L = 1/(1 + b·C₀); favourable if 0 < R_L < 1", description: "Favourability criterion" },
    ],
    quickPoints: [
      "Pesticides: OC persistent (DDT, BCF 50000); OP/carbamate cholinesterase inhibitors",
      "VOCs (TCE, PCE, BTEX) form DNAPLs sinking in groundwater",
      "16 EPA PAHs; BaP TEF = 1 (most carcinogenic)",
      "2,3,7,8-TCDD most toxic synthetic; TEQ = Σ(congener × TEF)",
      "Stockholm POPs 'dirty dozen' — initial list",
      "THM limit 80 μg/L; HAA5 60 μg/L; bromate 10 μg/L (DBPs)",
      "Emerging: PhACs, EDCs (BPA, EE2), PFAS (forever), microplastics, ARGs",
      "AOPs ·OH (E° 2.8 V) mineralise refractory organics; Fenton: Fe²⁺ + H₂O₂",
    ],
  },
];
