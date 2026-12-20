import type { Topic } from "@/lib/types";

export const chemM1: Topic[] = [
  // ===========================================================
  // chem-m1-t1 — Chemical Bonding — Covalent & Ionic
  // ===========================================================
  {
    id: "chem-m1-t1",
    moduleId: "chem-m1",
    subjectId: "chemistry",
    title: "Chemical Bonding — Covalent & Ionic",
    slug: "chemical-bonding",
    readingTime: 9,
    summary:
      "Octet rule, Lewis structures, ionic vs covalent bonding, electronegativity, polarity, dipole moment, coordinate bonds and their environmental relevance in pollutant mobility and speciation.",
    gateTags: ["Covalent bonding", "Ionic bonding"],
    content: [
      { type: "h2", text: "Introduction to Chemical Bonding", id: "intro" },
      {
        type: "p",
        text: "A chemical bond is the force of attraction that holds two or more atoms together in a stable molecule or compound. Atoms combine to lower the total energy of the system, most often by attaining a noble-gas (ns²np⁶) electronic configuration — the underlying basis of the octet rule. In environmental chemistry, the type of bond directly governs solubility, mobility, volatility and toxicity of a pollutant in water, soil and air.",
      },
      {
        type: "p",
        text: "Three principal bond types arise depending on electronegativity difference (ΔEN) between the combining atoms: ionic (ΔEN > ~1.7), polar covalent (0.4 < ΔEN < 1.7) and pure covalent (ΔEN < 0.4). Intermediate bonds share characteristics of both extremes, which is why most real-world bonds — including those in H₂O, CO₂, NH₃, NO₃⁻ — are polar covalent rather than purely ionic or covalent.",
      },
      {
        type: "definition",
        term: "Chemical Bond",
        text: "The attractive electrostatic force (ionic) or shared electron pair (covalent) that stabilizes two or more atoms into a molecule or lattice, lowering the system's potential energy.",
      },
      { type: "h2", text: "Octet Rule & Lewis Theory", id: "octet-lewis" },
      {
        type: "p",
        text: "G. N. Lewis (1916) proposed that atoms combine by sharing or transferring valence electrons so each atom attains 8 electrons in the outer shell (or 2 for H, Li, Be). Lewis (electron-dot) structures depict valence electrons as dots around atomic symbols. Exceptions exist — expanded octets in P, S, Cl (e.g., SF₆, PCl₅) and electron-deficient molecules (BF₃) — and must be remembered for GATE.",
      },
      {
        type: "formula",
        text: "FC = V − (L + S/2)",
        caption: "Formal Charge = Valence e⁻ − (Lone-pair e⁻ + ½ Shared e⁻)",
      },
      {
        type: "p",
        text: "Formal charge (FC) helps select the most stable Lewis structure: the structure with FC closest to zero on each atom, and negative charge on the more electronegative atom, is preferred. Sum of all FCs equals the overall molecular charge.",
      },
      { type: "h2", text: "Ionic Bonding", id: "ionic" },
      {
        type: "p",
        text: "An ionic bond forms by complete transfer of one or more electrons from a metal (low ionisation potential) to a non-metal (high electron affinity). The resulting oppositely charged ions arrange in a 3-D crystal lattice held by isotropic Coulombic forces. Example: Na + Cl → Na⁺Cl⁻ (face-centred cubic lattice, lattice energy ≈ 787 kJ/mol).",
      },
      {
        type: "steps",
        title: "Formation of Sodium Chloride",
        steps: [
          { label: "Ionisation", detail: "Na → Na⁺ + e⁻   (ΔH = +496 kJ/mol, ionisation enthalpy)" },
          { label: "Electron gain", detail: "Cl + e⁻ → Cl⁻   (ΔH = −349 kJ/mol, electron affinity)" },
          { label: "Lattice formation", detail: "Na⁺ + Cl⁻ → NaCl(s)   (ΔH = −787 kJ/mol, lattice energy) — drives overall spontaneity" },
        ],
      },
      {
        type: "formula",
        text: "U = −(N_A · M · z⁺ · z⁻ · e²) / (4πε₀r₀)",
        caption: "Born–Landé lattice energy; M = Madelung constant, r₀ = interionic distance",
      },
      {
        type: "p",
        text: "Properties of ionic compounds: high melting/boiling points, hard but brittle, conduct electricity only in molten or aqueous state (free ions), soluble in polar solvents like water — a key reason why ionic pollutants (e.g., Pb²⁺, Cd²⁺, NO₃⁻) are mobile in groundwater.",
      },
      { type: "h2", text: "Covalent Bonding", id: "covalent" },
      {
        type: "p",
        text: "Covalent bonds form by sharing of one or more electron pairs between two non-metals so each atom achieves an octet (or duplet). Single bonds share 1 pair (σ), double bonds 2 pairs (σ+π), triple bonds 3 pairs (σ+2π). Bond strength increases and bond length decreases with bond order: C–C (347 kJ/mol, 154 pm) < C=C (614 kJ/mol, 134 pm) < C≡C (839 kJ/mol, 120 pm).",
      },
      { type: "h3", text: "Polarity & Electronegativity" },
      {
        type: "p",
        text: "Linus Pauling's electronegativity (χ) quantifies an atom's ability to attract bonding electrons. When two atoms of different χ form a covalent bond, the shared pair is displaced toward the more electronegative atom, creating a polar covalent bond with partial charges δ⁺ and δ⁻. The dipole moment (μ) measures this polarity.",
      },
      {
        type: "formula",
        text: "μ = q × d   (in Debye, 1 D = 3.336 × 10⁻³⁰ C·m)",
        caption: "Dipole moment = charge × bond distance",
      },
      {
        type: "formula",
        text: "% Ionic Character = (μ_observed / μ_ionic) × 100",
        caption: "μ_ionic = e·d assumes full unit charges",
      },
      {
        type: "table",
        headers: ["Property", "Ionic Bond", "Covalent Bond"],
        rows: [
          ["Formed between", "Metal + Non-metal", "Non-metal + Non-metal"],
          ["Mechanism", "Electron transfer", "Electron sharing"],
          ["ΔEN threshold", "> 1.7", "< 1.7 (mostly < 0.4 non-polar)"],
          ["Bond direction", "Non-directional", "Directional (fixed geometry)"],
          ["Melting point", "High (e.g. NaCl 801 °C)", "Low to moderate (e.g. CO₂ sublimes −78.5 °C at 1 atm)"],
          ["Electrical conductivity", "Only molten / aqueous", "Generally insulators (except graphite)"],
          ["Solubility", "Soluble in polar solvents", "Soluble in non-polar solvents"],
          ["Examples", "NaCl, CaCO₃, MgSO₄", "H₂O, CO₂, CH₄, O₂, NH₃"],
        ],
        caption: "Ionic vs Covalent Bond — Key differences",
      },
      { type: "h2", text: "Coordinate (Dative) Bond", id: "coordinate" },
      {
        type: "p",
        text: "A coordinate covalent bond is a special covalent bond where both shared electrons come from a single atom (donor with a lone pair) to an electron-deficient acceptor. Once formed it is indistinguishable from a regular covalent bond. Examples: NH₄⁺ (N→H), H₃O⁺ (O→H), metal–ligand complexes like [Cu(NH₃)₄]²⁺, and Fe–O bonds in haemoglobin. Coordinate bonds dominate the speciation of heavy metals in natural waters (humic acids, EDTA, OH⁻ as ligands).",
      },
      { type: "h2", text: "Environmental Significance", id: "env-significance" },
      {
        type: "p",
        text: "The nature of bonding controls the fate and transport of every environmental chemical. Ionic species (NO₃⁻, Cl⁻, Pb²⁺, CrO₄²⁻) dissolve readily in water, are highly mobile in aquifers, and are bioavailable. Covalent non-polar pollutants (PCBs, DDT, PAHs, dioxins) are hydrophobic, sorb strongly to soil organic matter, and bioaccumulate in fat — explaining their persistence and biomagnification. Polar covalent molecules (phenols, alcohols, BTEX) partition between water and organic phases depending on log K_ow.",
      },
      {
        type: "ul",
        items: [
          "Ionic pollutants → high aqueous solubility, low soil sorption, high leaching potential",
          "Non-polar covalent pollutants → high log K_ow, bioaccumulate, sorb to organic matter",
          "Coordinate bonds govern metal–ligand speciation: free ion vs complexed forms differ in toxicity",
          "Hard–soft acid–base (HSAB) principle predicts metal–ligand affinity (e.g. Hg²⁺ soft → binds S in proteins)",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE tip: For NAT questions on bond polarity, recall Pauling ΔEN values — F (4.0), O (3.5), Cl (3.0), N (3.0), C (2.5), H (2.1). H₂O is bent (μ = 1.85 D) but CO₂ is linear and μ = 0 — polarity is a vector sum, not atom-level property.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Common mistake: confusing lattice energy sign convention. Lattice energy U is negative (exothermic) when forming the lattice from gaseous ions; the magnitude (positive value quoted) refers to |U|. Always read the convention used in the question.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Bonds form to lower energy by attaining stable (noble-gas) configurations",
          "ΔEN decides bond type: < 0.4 covalent, 0.4–1.7 polar covalent, > 1.7 ionic",
          "Formal charge FC = V − (L + S/2) selects the best Lewis structure",
          "Lattice energy (Born–Landé) drives ionic bond formation enthalpy",
          "Polarity vectorially determines molecular dipole — geometry matters",
          "Coordinate bonds dominate metal speciation & complexation in water/soil",
          "Bond type controls pollutant mobility: ionic → aqueous; covalent non-polar → bioaccumulative",
        ],
      },
    ],
    formulas: [
      { name: "Formal Charge", expression: "FC = V − (L + S/2)", description: "V=valence e⁻, L=lone-pair e⁻, S=shared e⁻" },
      { name: "Dipole Moment", expression: "μ = q × d", description: "1 D = 3.336 × 10⁻³⁰ C·m" },
      { name: "% Ionic Character", expression: "%IC = (μ_obs / μ_ionic) × 100", description: "Compares observed dipole to fully ionic prediction" },
      { name: "Born–Landé Lattice Energy", expression: "U = −(N_A·M·z⁺·z⁻·e²)/(4πε₀r₀)·(1 − 1/n)", description: "M = Madelung constant, n = Born exponent" },
      { name: "Bond Order", expression: "BO = (N_b − N_a)/2", description: "N_b = bonding e⁻, N_a = antibonding e⁻ (MO theory)" },
    ],
    quickPoints: [
      "Octet rule: atoms gain/lose/share to attain ns²np⁶",
      "Ionic: metal + non-metal, electron transfer, high MP, conduct when molten/aqueous",
      "Covalent: non-metal + non-metal, electron sharing, directional geometry",
      "ΔEN > 1.7 → ionic; 0.4–1.7 → polar covalent; < 0.4 → non-polar covalent",
      "Coordinate bond: both electrons from one atom (donor) — NH₄⁺, H₃O⁺, metal complexes",
      "Polarity is a vector — CO₂ (linear) is non-polar despite polar C=O bonds",
      "Ionic pollutants are water-mobile; non-polar covalent pollutants bioaccumulate",
      "HSAB principle predicts metal–ligand complex stability (soft-soft, hard-hard)",
    ],
  },

  // ===========================================================
  // chem-m1-t2 — Chemical Equations & Stoichiometry
  // ===========================================================
  {
    id: "chem-m1-t2",
    moduleId: "chem-m1",
    subjectId: "chemistry",
    title: "Chemical Equations & Stoichiometry",
    slug: "chemical-equations-stoichiometry",
    readingTime: 7,
    summary:
      "Balancing chemical reactions, mole concept, molar mass, limiting reagent, theoretical & actual yields, stoichiometric calculations for environmental reactions (BOD, nitrification, neutralisation).",
    gateTags: ["Chemical equations", "Stoichiometry"],
    content: [
      { type: "h2", text: "Chemical Equations", id: "equations" },
      {
        type: "p",
        text: "A chemical equation symbolically represents a reaction using formulae of reactants and products with stoichiometric coefficients, satisfying the laws of conservation of mass and atoms. State symbols (s, l, g, aq) and conditions (Δ, catalyst, hν) are added for completeness. An equation is balanced when the number of atoms of each element and the total charge is identical on both sides.",
      },
      {
        type: "definition",
        term: "Stoichiometry",
        text: "The quantitative relationship between reactants and products in a balanced chemical equation, expressed in moles, masses, volumes (for gases) or concentrations.",
      },
      { type: "h2", text: "Mole Concept & Molar Mass", id: "mole" },
      {
        type: "p",
        text: "One mole contains exactly 6.02214076 × 10²³ entities (Avogadro's number, N_A) — the count that links atomic-scale masses to laboratory-scale grams. The molar mass (M) of a substance in g/mol equals its molecular weight numerically.",
      },
      {
        type: "formula",
        text: "n = mass (g) / M (g/mol) = N / N_A",
        caption: "Moles = mass / molar mass = particle count / Avogadro's number",
      },
      {
        type: "formula",
        text: "For gases at STP (0 °C, 1 atm): 1 mol = 22.4 L  (at 25 °C, 1 atm: 24.45 L)",
        caption: "Molar volume of an ideal gas",
      },
      {
        type: "table",
        headers: ["Quantity", "Symbol", "SI Unit", "Relation"],
        rows: [
          ["Avogadro number", "N_A", "mol⁻¹", "6.022 × 10²³"],
          ["Moles", "n", "mol", "mass / M"],
          ["Molar mass", "M", "g/mol", "mass / n"],
          ["Molar volume (gas, STP)", "V_m", "L/mol", "22.4 (STP)"],
          ["Molarity", "C", "mol/L", "n_solute / V_solution (L)"],
        ],
        caption: "Fundamental stoichiometric quantities",
      },
      { type: "h2", text: "Balancing Reactions", id: "balancing" },
      {
        type: "p",
        text: "Reactions are balanced by inspection (for simple cases) or by half-reaction / oxidation-number method for redox equations. Always balance atoms first, then charge. Environmental redox examples include nitrification, denitrification and the chromate–Cr(III) conversion.",
      },
      {
        type: "example",
        title: "Balanced Nitrification",
        text: "NH₄⁺ + 2 O₂ → NO₃⁻ + 2 H⁺ + H₂O   — 1 mol NH₄⁺ consumes 2 mol O₂ (≈ 4.57 g O₂ per g NH₄⁺-N), giving the theoretical nitrogenous BOD (NBOD) used in DO modelling.",
      },
      { type: "h2", text: "Limiting Reagent & Yield", id: "limiting-yield" },
      {
        type: "p",
        text: "The limiting reagent is the reactant that is completely consumed first, thereby limiting the amount of product formed. Excess reagent remains unreacted. Theoretical yield is the maximum product possible from the limiting reagent; actual yield is what is experimentally obtained, and percentage yield = (actual / theoretical) × 100.",
      },
      {
        type: "example",
        title: "Limiting Reagent — Lime Softening",
        text: "Ca²⁺ + 2 HCO₃⁻ + Ca(OH)₂ → 2 CaCO₃(s) + 2 H₂O. If water has 2 mmol/L Ca²⁺ and 5 mmol/L HCO₃⁻, and 1.5 mmol/L lime is added: stoichiometry needs 2 mmol/L HCO₃⁻ per 1 mmol/L Ca²⁺, so Ca²⁺ requires 4 mmol/L HCO₃⁻; HCO₃⁻ (5 mmol/L) is in excess. Lime needed = 2 mmol/L Ca²⁺ × 1 mol Ca(OH)₂/1 mol Ca²⁺ = 2 mmol/L; only 1.5 mmol/L added → lime is limiting → 1.5 mmol/L Ca²⁺ precipitated, leaving 0.5 mmol/L Ca²⁺.",
      },
      { type: "h2", text: "Environmental Stoichiometry Applications", id: "applications" },
      {
        type: "ul",
        items: [
          "Carbonaceous BOD: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O (1 mol glucose = 192 g O₂ demand = 1.07 g O₂ / g COD)",
          "Nitrification: 1 g NH₄⁺-N requires 4.57 g O₂ (theoretical)",
          "Denitrification: 5 C + 4 NO₃⁻ + 2 H₂O → 5 CO₂ + 2 N₂ + 4 OH⁻ (2.86 g O₂ equiv removed per g NO₃⁻-N)",
          "Acid neutralisation: CaCO₃ + 2 H⁺ → Ca²⁺ + CO₂ + H₂O (1 mol CaCO₃ ≡ 2 eq alkalinity, M = 100 g/eq)",
          "Chlorination: Cl₂ + H₂O ⇌ HOCl + HCl; HOCl ⇌ H⁺ + OCl⁻",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Shortcut for BOD/COD stoichiometry: theoretical oxygen demand (ThOD) per gram of compound = (mass of O₂ needed) ÷ (molar mass of compound). For glucose: 6×32/180 = 1.067 g O₂ / g glucose — a frequently tested NAT.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE frequently asks: 'A 100 mg/L glucose solution is fully oxidised — what is the COD?' Answer: 100 × (192/180) = 106.7 mg/L O₂. Memorise common ratios: glucose 1.067, acetate 1.067 (CH₃COO⁻), NH₄⁺-N 4.57.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Balanced equation conserves mass, atoms and charge",
          "1 mol = N_A particles = molar mass in grams = 22.4 L gas at STP",
          "Limiting reagent determines theoretical yield; % yield = actual/theoretical × 100",
          "ThOD/COD/BOD stoichiometry underpins water-quality engineering",
          "Nitrification O₂ demand = 4.57 g O₂ per g NH₄⁺-N — a classic GATE constant",
          "Equivalents: 1 eq = amount reacting with 1 mol H⁺ or 1 mol e⁻",
        ],
      },
    ],
    formulas: [
      { name: "Mole–mass relation", expression: "n = mass / M", description: "Moles from mass and molar mass" },
      { name: "Avogadro relation", expression: "N = n × N_A", description: "Particle count from moles; N_A = 6.022×10²³" },
      { name: "Molar volume (STP)", expression: "V_m = 22.4 L/mol", description: "Ideal gas at 0 °C, 1 atm" },
      { name: "% Yield", expression: "%Y = (actual / theoretical) × 100", description: "Reaction efficiency" },
      { name: "ThOD", expression: "ThOD = (mass O₂ needed) / (molar mass of compound)", description: "Theoretical oxygen demand per gram" },
      { name: "Nitrification oxygen demand", expression: "1 g NH₄⁺-N ≡ 4.57 g O₂", description: "Stoichiometric NBOD constant" },
    ],
    quickPoints: [
      "Conserve atoms AND charge when balancing redox equations",
      "N_A = 6.022 × 10²³; 1 mol gas = 22.4 L at STP",
      "Limiting reagent sets theoretical yield",
      "% yield = actual / theoretical × 100",
      "Glucose ThOD = 1.067 g O₂ / g glucose",
      "Nitrification O₂ demand = 4.57 g O₂ per g NH₄⁺-N",
      "Denitrification removes 2.86 g O₂ equiv per g NO₃⁻-N",
      "Equivalent weight = Molar mass / n (n = H⁺/e⁻ transferred per mole)",
    ],
  },

  // ===========================================================
  // chem-m1-t3 — Concentration & Activity
  // ===========================================================
  {
    id: "chem-m1-t3",
    moduleId: "chem-m1",
    subjectId: "chemistry",
    title: "Concentration & Activity",
    slug: "concentration-activity",
    readingTime: 8,
    summary:
      "Molarity, molality, normality, ppm/ppb, mg/L, mole fraction, ionic strength, activity coefficients and Debye–Hückel limiting law — essential for accurate equilibrium calculations in natural waters.",
    gateTags: ["Concentration", "Activity"],
    content: [
      { type: "h2", text: "Concentration Units", id: "concentration-units" },
      {
        type: "p",
        text: "Concentration quantifies the amount of solute per unit volume or mass of solution. Environmental chemistry uses an unusually diverse set of units because pollutants span 9 orders of magnitude (mg/L for major ions down to ng/L for dioxins). Choosing the right unit matters — mg/L is convenient but not temperature-independent, whereas molality and mole fraction are.",
      },
      {
        type: "table",
        headers: ["Unit", "Symbol", "Definition", "Common Use"],
        rows: [
          ["Molarity", "M (mol/L)", "moles solute / L solution", "Reactions, titrations, equilibrium"],
          ["Molality", "m (mol/kg)", "moles solute / kg solvent", "Colligative properties, T-independent"],
          ["Normality", "N (eq/L)", "equivalents / L solution", "Acid–base, redox titrations"],
          ["Mole fraction", "x", "n_i / Σ n", "Gas mixtures, Raoult's law"],
          ["Mass fraction", "w", "mass_i / total mass", "% w/w"],
          ["ppm", "mg/L (water)", "1 mg solute / kg solution", "Trace contaminants in water"],
          ["ppb", "μg/L", "1 μg / kg solution", "Pesticides, heavy metals"],
          ["ppt", "ng/L", "1 ng / kg solution", "Dioxins, EDCs"],
        ],
        caption: "Concentration units used in environmental chemistry",
      },
      {
        type: "p",
        text: "For dilute aqueous solutions (ρ ≈ 1 kg/L), mg/L ≈ ppm and μg/L ≈ ppb. For gases, ppm = μL gas per L air (volume/volume at same T, P). To convert ppm (gas) to μg/m³: μg/m³ = ppm × M / 24.45 (at 25 °C, 1 atm).",
      },
      {
        type: "formula",
        text: "μg/m³ = ppm × M (g/mol) / 24.45  (at 25 °C, 1 atm)",
        caption: "Convert gas-phase ppm to μg/m³",
      },
      {
        type: "p",
        text: "Normality (N) = n × Molarity, where n = number of replaceable H⁺/OH⁻ (acid–base) or electrons transferred (redox). For CaCO₃ (M = 100, n = 2) → 1 N CaCO₃ = 50 g/L = 50,000 mg/L; the convention 'mg/L as CaCO₃' for hardness & alkalinity arises here.",
      },
      { type: "h2", text: "Activity & Activity Coefficient", id: "activity" },
      {
        type: "p",
        text: "In real solutions, ions interact electrostatically so their effective concentration differs from the analytical (stoichiometric) concentration. Activity (a) is this effective concentration; activity coefficient (γ) is the ratio a/c. For ideal (very dilute) solutions γ → 1; for typical natural waters γ ≈ 0.7–0.95.",
      },
      {
        type: "definition",
        term: "Activity (a)",
        text: "Effective thermodynamic concentration of a species; a = γ · c/c° (c° = 1 M standard state), dimensionless. In equilibrium constants activities (not concentrations) appear.",
      },
      {
        type: "formula",
        text: "a_i = γ_i · [i]    (γ → 1 as I → 0)",
        caption: "Activity = activity coefficient × molar concentration",
      },
      { type: "h3", text: "Ionic Strength" },
      {
        type: "p",
        text: "Ionic strength (I) measures the total concentration of ions weighted by the square of their charges — it captures the electrostatic 'thickness' of the solution. Higher I compresses the double layer, lowers γ, and changes apparent equilibrium constants (e.g. apparent Ksp increases with I).",
      },
      {
        type: "formula",
        text: "I = ½ Σ c_i · z_i²",
        caption: "Ionic strength; c_i = molar conc, z_i = charge",
      },
      {
        type: "example",
        title: "Ionic Strength of 0.01 M CaCl₂",
        text: "I = ½ [0.01·(2)² + 0.02·(1)²] = ½ [0.04 + 0.02] = 0.03 M. Note: each CaCl₂ yields 1 Ca²⁺ (z=2) and 2 Cl⁻ (z=1), so [Cl⁻] = 0.02 M. This is why even modest salt concentrations give surprisingly high ionic strengths.",
      },
      { type: "h3", text: "Debye–Hückel Theory" },
      {
        type: "p",
        text: "The Debye–Hückel limiting law (1923) gives the activity coefficient for very dilute solutions (I < 0.001 M). The extended form (Davies equation) is used in natural waters up to I ≈ 0.5 M.",
      },
      {
        type: "formula",
        text: "log γ_i = −A · z_i² · √I   (Debye–Hückel limiting law)",
        caption: "A = 0.509 (water, 25 °C)",
      },
      {
        type: "formula",
        text: "log γ_i = −A·z_i²·[√I/(1+√I) − 0.3 I]   (Davies equation, I ≤ 0.5 M)",
        caption: "Extended form used for natural waters",
      },
      {
        type: "table",
        headers: ["Ionic Strength I (M)", "Typical γ (z=1)", "Typical γ (z=2)", "Water Type"],
        rows: [
          ["0.0001", "0.99", "0.96", "Pure rainwater"],
          ["0.001", "0.96", "0.86", "Soft lake water"],
          ["0.01", "0.90", "0.66", "River water"],
          ["0.1", "0.78", "0.37", "Hard groundwater"],
          ["0.7", "0.75", "0.35", "Seawater (Davies breaks down)"],
        ],
        caption: "Activity coefficients in natural waters (illustrative)",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: Always use activities (not concentrations) in Ksp, Ka, Kw calculations. Ignoring γ for Ca²⁺ in seawater can shift the apparent solubility product of CaCO₃ by an order of magnitude.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE tip: Memorise A = 0.509 (water, 25 °C, molal scale). For monovalent ions, γ ≈ 10^(−0.509√I); at I = 0.01 → γ ≈ 0.89. Many NAT problems require you to compute γ first, then K'_sp = Ksp/(γ_cation · γ_anion).",
      },
      { type: "h2", text: "Environmental Relevance", id: "env-relevance" },
      {
        type: "ul",
        items: [
          "Activity corrections are essential in seawater (I ≈ 0.7 M) and brines",
          "Apparent solubility products K'sp = Ksp/(γ+ · γ−) increase with ionic strength (salting-in)",
          "Speciation codes (MINEQL, PHREEQC) compute activity coefficients via Davies or Pitzer models",
          "pH as measured by glass electrode is operationally −log a(H⁺), not −log [H⁺]",
        ],
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Common units: M, m, N, x, ppm, ppb — pick based on matrix & concentration range",
          "For dilute aqueous solutions mg/L = ppm; for gases use μg/m³ = ppm × M/24.45",
          "Activity a = γ·c; γ → 1 as I → 0 (infinite dilution)",
          "Ionic strength I = ½ Σ c_i z_i² — sums charge-squared weighted concentrations",
          "Debye–Hückel: log γ = −A z² √I (A = 0.509 in water at 25 °C)",
          "Always use activities in equilibrium constants; concentration gives apparent constants",
        ],
      },
    ],
    formulas: [
      { name: "Molarity", expression: "M = n_solute / V_solution(L)", description: "mol/L" },
      { name: "Molality", expression: "m = n_solute / kg_solvent", description: "Temperature-independent" },
      { name: "Normality", expression: "N = n_eq / V_solution(L)", description: "eq/L; n_eq = n × H⁺/e⁻ transferred" },
      { name: "Ionic Strength", expression: "I = ½ Σ c_i z_i²", description: "Charge-weighted concentration" },
      { name: "Activity", expression: "a = γ · c", description: "γ → 1 as I → 0" },
      { name: "Debye–Hückel limiting law", expression: "log γ = −A z² √I", description: "A = 0.509 (water, 25 °C)" },
      { name: "Davies equation", expression: "log γ = −A z² [√I/(1+√I) − 0.3 I]", description: "Valid up to I ≈ 0.5 M" },
      { name: "ppm → μg/m³ (gas)", expression: "μg/m³ = ppm × M / 24.45", description: "At 25 °C, 1 atm" },
    ],
    quickPoints: [
      "Molarity = mol/L; molality = mol/kg solvent (T-independent)",
      "Normality = n × Molarity; n = H⁺/OH⁻/e⁻ per mole",
      "For dilute water mg/L = ppm; for gas μg/m³ = ppm × M/24.45",
      "Activity a = γ · c; γ < 1 in real ionic solutions",
      "Ionic strength I = ½ Σ c_i z_i²",
      "Debye–Hückel: log γ = −A z² √I; A = 0.509 in water at 25 °C",
      "Use activities (not concentrations) in Ksp, Ka, Nernst calculations",
      "Apparent K' increases with ionic strength (salting-in of salts)",
    ],
  },

  // ===========================================================
  // chem-m1-t4 — Structure & Chemistry of Organic Molecules
  // ===========================================================
  {
    id: "chem-m1-t4",
    moduleId: "chem-m1",
    subjectId: "chemistry",
    title: "Structure & Chemistry of Organic Molecules",
    slug: "organic-molecules-chemistry",
    readingTime: 10,
    summary:
      "Functional groups, isomerism, polarity, hydrophobicity (log K_ow), persistence and key organic pollutant classes — PAHs, PCBs, dioxins, pesticides, BTEX — central to environmental fate and toxicity.",
    gateTags: ["Structure of organic molecules", "Chemistry of organic molecules"],
    content: [
      { type: "h2", text: "Why Organic Chemistry Matters Environmentally", id: "intro" },
      {
        type: "p",
        text: "Of the >100,000 commercial chemicals, organic compounds dominate environmental concern because carbon's tetravalency and catenation create huge structural diversity — from simple alkanes to macromolecules. The functional group attached to the carbon skeleton governs reactivity, polarity, biodegradability and toxicity. Understanding the relationship between structure, polarity and partitioning is essential for predicting pollutant fate.",
      },
      {
        type: "p",
        text: "Two key descriptors — octanol–water partition coefficient (K_ow) and biodegradability — are read directly from structure. Low polarity (no / few polar groups, large hydrocarbon skeleton) → high log K_ow → bioaccumulation & soil sorption; high polarity / ionised groups → water mobility & biodegradability.",
      },
      {
        type: "definition",
        term: "Functional Group",
        text: "An atom or group of atoms in a molecule that confers characteristic chemical reactivity regardless of the carbon skeleton to which it is attached (e.g., –OH alcohol, –COOH carboxyl, –NH₂ amine, –NO₂ nitro).",
      },
      { type: "h2", text: "Major Functional Groups", id: "functional-groups" },
      {
        type: "table",
        headers: ["Functional Group", "General Formula", "Example", "Environmental Role"],
        rows: [
          ["Alcohol", "R–OH", "Methanol CH₃OH", "Polar, water-soluble, biodegradable"],
          ["Phenol", "Ar–OH", "Phenol C₆H₅OH", "Acidic (pKa ≈ 10), toxic disinfectant"],
          ["Aldehyde", "R–CHO", "Formaldehyde HCHO", "Reactive, carcinogenic, water-soluble"],
          ["Ketone", "R–CO–R'", "Acetone (CH₃)₂CO", "Solvent, water-miscible"],
          ["Carboxylic acid", "R–COOH", "Acetic acid CH₃COOH", "Weak acid, biodegradable"],
          ["Ester", "R–COO–R'", "Ethyl acetate", "Fruity odor, hydrolyses in water"],
          ["Amine", "R–NH₂", "Aniline C₆H₅NH₂", "Basic, toxic to aquatic life"],
          ["Nitro", "R–NO₂", "Nitrobenzene", "Resistant, toxic, mutagenic"],
          ["Halide (–Cl, –Br)", "R–X", "DDT, PCBs, TCE", "Persistent, bioaccumulative"],
          ["Ether", "R–O–R'", "Dioxins (PCDD/F)", "Very stable, toxic"],
        ],
        caption: "Key functional groups and their environmental behaviour",
      },
      { type: "h2", text: "Isomerism", id: "isomerism" },
      {
        type: "p",
        text: "Isomers share the same molecular formula but differ in structure, leading to very different physical, chemical and toxicological properties — a fact central to environmental risk assessment. Structural isomers differ in connectivity; stereoisomers differ in spatial arrangement.",
      },
      {
        type: "ul",
        items: [
          "Structural (constitutional) isomers — different connectivity: n-butane vs isobutane; o-, m-, p-xylene",
          "Chain isomerism — straight vs branched (n-hexane vs 2-methylpentane)",
          "Position isomerism — same skeleton, group moved (1-propanol vs 2-propanol)",
          "Functional isomerism — same formula, different functional group (ethanol vs dimethyl ether)",
          "Geometric (cis–trans / E-Z) — across a double bond (cis- vs trans-1,2-dichloroethene)",
          "Optical (enantiomers) — chiral centre (e.g. α-HCH vs β-HCH; (R)- vs (S)-lindane differ in toxicity)",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: cis/trans-1,2-dichloroethene have identical formula (C₂H₂Cl₂) but different dipole moments, boiling points and biodegradability — trans is non-polar (μ=0), cis is polar (μ ≈ 1.9 D). GATE may ask which isomer is more water-soluble.",
      },
      { type: "h2", text: "Polarity & Partitioning — K_ow", id: "polarity" },
      {
        type: "p",
        text: "The octanol–water partition coefficient K_ow = [solute]_octanol / [solute]_water at equilibrium is the single most useful predictor of environmental partitioning. log K_ow < 1 → hydrophilic, water-mobile; 1 < log K_ow < 3 → moderate sorption; > 3 → hydrophobic, bioaccumulative, sorbs to soil & sediment organic matter.",
      },
      {
        type: "formula",
        text: "K_ow = [C]_octanol / [C]_water   ;   log K_ow = log([C]_o / [C]_w)",
        caption: "Octanol–water partition coefficient — measures hydrophobicity",
      },
      {
        type: "formula",
        text: "K_oc ≈ 0.41 × K_ow   (Karickhoff relation, soil organic carbon)",
        caption: "Estimate soil sorption from K_ow",
      },
      {
        type: "formula",
        text: "BCF ≈ 0.79 × K_ow  (Mackay, fish bioconcentration)",
        caption: "Bioconcentration factor from K_ow",
      },
      {
        type: "table",
        headers: ["Compound", "log K_ow", "Behaviour"],
        rows: [
          ["Methanol", "−0.74", "Hydrophilic, very mobile in water"],
          ["Benzene", "2.13", "Moderate; volatile & soluble"],
          ["Toluene", "2.73", "Moderate; floats on water"],
          ["Phenol", "1.46", "Polar, water-soluble, biodegradable"],
          ["Naphthalene (PAH)", "3.3", "Sorbs to sediments"],
          ["Pyrene (PAH)", "4.9", "Strongly sorbed, bioaccumulative"],
          ["DDT", "6.0", "Very hydrophobic, bioaccumulates"],
          ["PCB-153", "6.8", "Persistent, biomagnifies"],
          ["2,3,7,8-TCDD (dioxin)", "7.0", "Extremely bioaccumulative & toxic"],
        ],
        caption: "log K_ow of common environmental pollutants",
      },
      { type: "h2", text: "Key Pollutant Classes", id: "pollutant-classes" },
      {
        type: "ul",
        items: [
          "BTEX (Benzene, Toluene, Ethylbenzene, Xylene) — petrol oxygenates; volatile, groundwater contaminants",
          "PAHs (Polycyclic aromatic hydrocarbons) — incomplete combustion; naphthalene → benzo[a]pyrene (carcinogenic)",
          "PCBs (Polychlorinated biphenyls) — 209 congeners, dielectric fluids, persistent & bioaccumulative",
          "Dioxins/Furans (PCDD/PCDF) — combustion by-products, 2,3,7,8-TCDD is the most toxic synthetic compound (TEF = 1)",
          "Organochlorine pesticides — DDT, lindane (HCH), endosulfan; banned under Stockholm Convention (POP)",
          "Organophosphates — malathion, parathion, chlorpyrifos; acetylcholinesterase inhibitors, less persistent",
          "Triazine herbicides — atrazine, simazine; widely detected in groundwater",
          "VOCs — chloroform, TCE, PCE, vinyl chloride; from solvents & disinfection by-products",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE frequently asks ranking by K_ow, bioaccumulation or persistence. Memory ladder: methanol < phenol < benzene < toluene < naphthalene < phenanthrene < DDT < PCB < dioxin. Higher chlorination ⇒ higher log K_ow ⇒ more bioaccumulative.",
      },
      { type: "h2", text: "Persistence, Bioaccumulation, Toxicity (PBT)", id: "pbt" },
      {
        type: "p",
        text: "Stockholm Convention on Persistent Organic Pollutants (POPs) targets chemicals meeting three criteria: (P) persistence (half-life > 2 months in water, > 6 months in soil/sediment), (B) bioaccumulation (BCF > 5000, log K_ow > 5), and (T) toxicity (chronic or ecotoxic). The 'dirty dozen' initial list (DDT, PCBs, dioxins, etc.) has been expanded to >30 substances.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic for POPs: 'HCH, DDT, PCBs, Dioxins, Furans, Aldrin, Dieldrin, Endrin, Chlordane, Heptachlor, Mirex, Toxaphene'. Chlorination + aromaticity = persistent & bioaccumulative.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Functional groups decide reactivity, polarity, biodegradability",
          "Isomers share formula but differ in properties — stereoisomers can differ in toxicity",
          "K_ow is the master descriptor of hydrophobicity & environmental partitioning",
          "log K_ow < 1 hydrophilic; > 3 bioaccumulative; > 5 POP-class",
          "Higher chlorination and aromaticity ⇒ persistence & bioaccumulation",
          "POPs (Stockholm Convention) — PBT criteria; classic 'dirty dozen'",
          "Karickhoff: K_oc ≈ 0.41 K_ow; Mackay: BCF ≈ 0.79 K_ow",
        ],
      },
    ],
    formulas: [
      { name: "Octanol–water partition coefficient", expression: "K_ow = [C]_octanol / [C]_water", description: "Hydrophobicity descriptor" },
      { name: "log K_ow", expression: "log K_ow = log([C]_o / [C]_w)", description: "Used in most environmental models" },
      { name: "Karickhoff relation", expression: "K_oc ≈ 0.41 × K_ow", description: "Soil organic carbon sorption" },
      { name: "Mackay BCF", expression: "BCF ≈ 0.79 × K_ow", description: "Bioconcentration in fish" },
      { name: "Soil–water distribution", expression: "K_d = K_oc × f_oc", description: "f_oc = fraction organic carbon in soil" },
    ],
    quickPoints: [
      "Functional group dictates reactivity & polarity",
      "Isomers differ in properties — geometry affects toxicity (e.g. cis vs trans-DCE)",
      "K_ow = [octanol]/[water]; log K_ow master descriptor of hydrophobicity",
      "log K_ow < 1 water-mobile; > 3 sorbs to soil; > 5 bioaccumulative (POP)",
      "Karickhoff: K_oc ≈ 0.41 K_ow; Mackay BCF ≈ 0.79 K_ow",
      "POPs meet PBT criteria (P, B, T) — Stockholm Convention list",
      "Higher chlorination ⇒ higher K_ow ⇒ more persistent/bioaccumulative",
      "PAHs, PCBs, dioxins — persistent carcinogenic aromatic pollutants",
    ],
  },

  // ===========================================================
  // chem-m1-t5 — Chemical Equilibria
  // ===========================================================
  {
    id: "chem-m1-t5",
    moduleId: "chem-m1",
    subjectId: "chemistry",
    title: "Chemical Equilibria",
    slug: "chemical-equilibria",
    readingTime: 9,
    summary:
      "Law of mass action, Kc, Kp, Ksp, reaction quotient Q, Le Chatelier's principle, relation to Gibbs free energy (ΔG° = −RT ln K), factors affecting equilibrium, environmental applications.",
    gateTags: ["Chemical equilibria"],
    content: [
      { type: "h2", text: "Dynamic Equilibrium", id: "intro" },
      {
        type: "p",
        text: "A reversible reaction aA + bB ⇌ cC + dD reaches dynamic equilibrium when the forward and reverse rates equalise, so net concentrations stop changing even though molecules continue to react. The equilibrium state is the thermodynamic minimum of Gibbs free energy for the system at fixed T and P. Guldberg and Waage's Law of Mass Action (1864) expresses this quantitatively.",
      },
      {
        type: "definition",
        term: "Law of Mass Action",
        text: "At equilibrium, the ratio of the product of activities of products to those of reactants (each raised to its stoichiometric coefficient) is a constant at constant temperature, called the equilibrium constant K.",
      },
      { type: "h2", text: "Equilibrium Constants Kc, Kp, Kx", id: "constants" },
      {
        type: "p",
        text: "Kc uses molar concentrations (for solutions), Kp partial pressures (for gases), Kx mole fractions (for mixtures). All are related through the ideal gas law and total pressure.",
      },
      {
        type: "formula",
        text: "Kc = [C]^c [D]^d / ([A]^a [B]^b)",
        caption: "Concentration-based equilibrium constant",
      },
      {
        type: "formula",
        text: "Kp = Kc (RT)^Δn   where Δn = (c+d) − (a+b) for gases",
        caption: "Relation between Kp and Kc",
      },
      {
        type: "formula",
        text: "Kx = Kp / P^Δn",
        caption: "Mole-fraction form",
      },
      {
        type: "p",
        text: "Solids and pure liquids have unit activity and are omitted from K expressions. For heterogeneous equilibria such as CaCO₃(s) ⇌ CaO(s) + CO₂(g), Kp = p(CO₂) only — and at fixed T the CO₂ pressure is uniquely determined (the decomposition temperature).",
      },
      { type: "h2", text: "Reaction Quotient Q", id: "reaction-quotient" },
      {
        type: "p",
        text: "Q has the same form as K but uses instantaneous (non-equilibrium) activities. Comparing Q with K predicts the direction a reaction will proceed:",
      },
      {
        type: "ul",
        items: [
          "Q < K → reaction proceeds forward (more products form)",
          "Q = K → system at equilibrium, no net change",
          "Q > K → reaction proceeds in reverse (more reactants form)",
        ],
      },
      {
        type: "formula",
        text: "ΔG = ΔG° + RT ln Q   ;   at equilibrium ΔG = 0, Q = K",
        caption: "Gibbs free energy in terms of Q",
      },
      {
        type: "formula",
        text: "ΔG° = −RT ln K    ⇒    K = exp(−ΔG°/RT)",
        caption: "Link between thermodynamics and equilibrium",
      },
      { type: "h2", text: "Solubility Product Ksp", id: "ksp" },
      {
        type: "p",
        text: "For a sparingly soluble salt A_xB_y(s) ⇌ x A^y+(aq) + y B^x−(aq), the solubility product Ksp = [A]^x [B]^y. If the ion product IP = [A]^x[B]^y exceeds Ksp, precipitation occurs; if IP < Ksp, the salt dissolves. Ksp is temperature-dependent (usually increases with T for endothermic dissolution).",
      },
      {
        type: "example",
        title: "Solubility of CaF₂",
        text: "Ksp(CaF₂) = 3.9 × 10⁻¹¹ at 25 °C. Let s = molar solubility; then [Ca²⁺] = s, [F⁻] = 2s. Ksp = s × (2s)² = 4s³ → s = (Ksp/4)^(1/3) = (9.75×10⁻¹²)^(1/3) ≈ 2.14×10⁻⁴ M. In water with 1 mg/L F⁻ (=5.26×10⁻⁵ M), common-ion effect reduces Ca²⁺ solubility: [Ca²⁺] = Ksp/[F⁻]² = 3.9×10⁻¹¹/(1.05×10⁻⁴)² ≈ 3.5×10⁻³ M.",
      },
      { type: "h2", text: "Le Chatelier's Principle", id: "le-chatelier" },
      {
        type: "p",
        text: "If a system at equilibrium is subjected to a change in concentration, pressure, or temperature, the equilibrium shifts in the direction that minimises the change. This principle explains how environmental systems respond to perturbations.",
      },
      {
        type: "table",
        headers: ["Stress", "Shift Direction", "Effect on K", "Environmental Example"],
        rows: [
          ["↑ [reactant]", "Forward (→ products)", "K unchanged", "Adding CO₂ shifts carbonate → HCO₃⁻"],
          ["↑ [product]", "Reverse (→ reactants)", "K unchanged", "Common-ion effect in softening"],
          ["↑ Pressure", "Toward fewer gas moles", "K unchanged", "N₂ + 3H₂ ⇌ 2NH₃ (Haber)"],
          ["↑ Temperature", "Endothermic direction", "K changes", "Heating CaCO₃ ⇌ CaO + CO₂ → forward"],
          ["Add catalyst", "No shift (rates both ↑)", "K unchanged", "Doesn't move equilibrium"],
        ],
        caption: "Le Chatelier's principle — response to common stresses",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: A catalyst changes only kinetics, not equilibrium position. Adding inert gas at constant volume also does not shift equilibrium (partial pressures unchanged); only at constant pressure (with volume change) does it shift toward more moles of gas.",
      },
      { type: "h2", text: "Temperature Dependence — van 't Hoff", id: "vant-hoff" },
      {
        type: "formula",
        text: "ln(K₂/K₁) = −(ΔH°/R) × (1/T₂ − 1/T₁)",
        caption: "van 't Hoff equation — temperature dependence of K",
      },
      {
        type: "p",
        text: "For exothermic reactions (ΔH° < 0), increasing T decreases K (shift backward). For endothermic reactions (ΔH° > 0), increasing T increases K. This is why silicate weathering (endothermic) is faster in warm tropical climates.",
      },
      { type: "h2", text: "Environmental Applications", id: "applications" },
      {
        type: "ul",
        items: [
          "CO₂ dissolution: CO₂(g) ⇌ CO₂(aq) — temperature-sensitive (cold water holds more CO₂)",
          "Carbonate buffering: H₂CO₃ ⇌ H⁺ + HCO₃⁻ ⇌ 2H⁺ + CO₃²⁻ (governs water pH)",
          "Ammonia equilibrium: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ — pH 9.25 pKa; below pH 9.25 NH₄⁺ dominates (non-toxic), above pH 9.25 NH₃ (toxic to fish)",
          "Phosphate sorption on Fe/Al oxides ⇌ desorption — pH-dependent P availability",
          "Metal complexation M + L ⇌ ML (β stability constant)",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE frequently asks: 'Given ΔG° = +X kJ/mol at 298 K, calculate K.' Use K = exp(−ΔG°/RT). With ΔG° in kJ, convert to J. R = 8.314 J/(mol·K). For ΔG° = −5.7 kJ/mol at 298 K: K = exp(5700/(8.314×298)) = exp(2.30) ≈ 10.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Law of mass action: K = product of activities raised to stoichiometric coefficients",
          "Kp = Kc(RT)^Δn; solids & pure liquids have unit activity",
          "Q < K forward; Q = K equilibrium; Q > K reverse",
          "ΔG° = −RT ln K — fundamental link between thermodynamics & equilibrium",
          "Ksp determines precipitation (IP > Ksp) or dissolution (IP < Ksp)",
          "Le Chatelier: equilibrium shifts to oppose applied stress; catalyst has no effect on K",
          "van 't Hoff: ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁)",
        ],
      },
    ],
    formulas: [
      { name: "Equilibrium constant (conc)", expression: "Kc = [C]^c[D]^d / ([A]^a[B]^b)", description: "Law of mass action" },
      { name: "Kp–Kc relation", expression: "Kp = Kc(RT)^Δn", description: "Δn = (moles gas products) − (moles gas reactants)" },
      { name: "Reaction quotient", expression: "Q = [C]^c[D]^d / ([A]^a[B]^b) (instantaneous)", description: "Q vs K predicts direction" },
      { name: "Gibbs–K link", expression: "ΔG° = −RT ln K", description: "Standard free energy ↔ equilibrium" },
      { name: "Live free energy", expression: "ΔG = ΔG° + RT ln Q", description: "Free energy at any composition" },
      { name: "van 't Hoff", expression: "ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁)", description: "Temperature dependence of K" },
      { name: "Solubility product", expression: "Ksp = [A]^x[B]^y for A_xB_y(s)", description: "Solubility equilibrium" },
    ],
    quickPoints: [
      "K = product of activities^stoich. coeff. (solids, liquids = unit activity)",
      "Kp = Kc(RT)^Δn where Δn = gas product moles − gas reactant moles",
      "Q vs K: Q<K forward, Q=K equilibrium, Q>K reverse",
      "ΔG° = −RT ln K (R = 8.314 J/mol·K, T in Kelvin)",
      "ΔG = ΔG° + RT ln Q — drives direction; ΔG=0 at equilibrium",
      "Le Chatelier: shift opposes stress; catalyst doesn't affect K",
      "van 't Hoff: ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁)",
      "Precipitation when ionic product IP > Ksp; dissolution when IP < Ksp",
    ],
  },

  // ===========================================================
  // chem-m1-t6 — Thermodynamics of Chemical Reactions
  // ===========================================================
  {
    id: "chem-m1-t6",
    moduleId: "chem-m1",
    subjectId: "chemistry",
    title: "Thermodynamics of Chemical Reactions",
    slug: "thermodynamics-reactions",
    readingTime: 10,
    summary:
      "Laws of thermodynamics, internal energy, enthalpy, entropy, Gibbs & Helmholtz free energy, ΔG = ΔH − TΔS, spontaneity criteria, standard states, Hess's law, Gibbs–Helmholtz equation and environmental applications.",
    gateTags: ["Thermodynamics of chemical reactions"],
    content: [
      { type: "h2", text: "Why Thermodynamics in Environmental Chemistry", id: "intro" },
      {
        type: "p",
        text: "Thermodynamics tells us whether a reaction can occur spontaneously (ΔG < 0) and how far it will proceed (equilibrium constant). It cannot tell how fast it will occur — that is the realm of kinetics. In environmental systems many thermodynamically favourable reactions (e.g. oxidation of cellulose, denitrification) need biological or catalytic pathways to proceed at meaningful rates. The four state functions — U, H, S, G — are the working currency of all environmental equilibrium calculations.",
      },
      {
        type: "definition",
        term: "State Function",
        text: "A property whose value depends only on the current state of the system, not on the path taken to reach it (e.g. U, H, S, G, T, P, V). Heat (q) and work (w) are path functions.",
      },
      { type: "h2", text: "First Law of Thermodynamics", id: "first-law" },
      {
        type: "p",
        text: "Energy is conserved. For any process, the change in internal energy ΔU equals the heat added to the system minus the work done by the system. ΔU is a state function; q and w are path-dependent.",
      },
      {
        type: "formula",
        text: "ΔU = q − w   ;   w = ∫ P_ext dV (PV work)",
        caption: "First law of thermodynamics",
      },
      {
        type: "formula",
        text: "ΔH = ΔU + Δ(PV) ≈ ΔU + Δn_g RT  (constant T)",
        caption: "Enthalpy change includes PV work for gas mole change",
      },
      {
        type: "p",
        text: "At constant pressure (most environmental processes), the heat exchanged equals enthalpy change ΔH. Exothermic reactions release heat (ΔH < 0); endothermic absorb heat (ΔH > 0). Standard enthalpy of formation ΔH_f° of elements in their reference state is zero by convention.",
      },
      { type: "h2", text: "Hess's Law", id: "hess-law" },
      {
        type: "p",
        text: "Because H is a state function, the enthalpy change of a reaction is independent of the path. We can sum enthalpies of intermediate steps to obtain the overall ΔH. This allows calculation of enthalpies that cannot be measured directly.",
      },
      {
        type: "formula",
        text: "ΔH°_rxn = Σ ν ΔH_f°(products) − Σ ν ΔH_f°(reactants)",
        caption: "Standard reaction enthalpy from formation enthalpies",
      },
      {
        type: "example",
        title: "Enthalpy of Combustion of Glucose",
        text: "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O. Using ΔH_f° values (kJ/mol): glucose −1273, CO₂ −393.5, H₂O(l) −285.8, O₂ 0. ΔH° = [6(−393.5) + 6(−285.8)] − [−1273 + 0] = [−2361 − 1715] − [−1273] = −2803 kJ/mol. Per gram: −2803/180 = −15.6 kJ/g — matches the caloric value of carbohydrates.",
      },
      { type: "h2", text: "Second Law & Entropy", id: "second-law" },
      {
        type: "p",
        text: "The entropy S of the universe always increases for a spontaneous process: ΔS_universe = ΔS_system + ΔS_surroundings > 0. Entropy is a measure of molecular disorder or the number of accessible microstates (S = k_B ln Ω, Boltzmann). At equilibrium, ΔS_universe = 0.",
      },
      {
        type: "formula",
        text: "ΔS°_rxn = Σ ν S°(products) − Σ ν S°(reactants)",
        caption: "Standard entropy change",
      },
      {
        type: "p",
        text: "Standard molar entropies S° are absolute (third law: S = 0 at 0 K for a perfect crystal). Unlike ΔH_f°, S° of elements in their standard state is NOT zero — e.g. S°(O₂, g) = 205 J/(mol·K).",
      },
      { type: "h2", text: "Gibbs Free Energy & Spontaneity", id: "gibbs" },
      {
        type: "p",
        text: "At constant T and P (typical environmental conditions), the Gibbs free energy G = H − TS combines enthalpy and entropy into a single criterion for spontaneity. A process is spontaneous when ΔG < 0, at equilibrium when ΔG = 0, and non-spontaneous when ΔG > 0.",
      },
      {
        type: "formula",
        text: "G = H − TS   ⇒   ΔG = ΔH − TΔS   (constant T)",
        caption: "Gibbs–Helmholtz equation — master relation",
      },
      {
        type: "table",
        headers: ["ΔH", "ΔS", "ΔG = ΔH − TΔS", "Spontaneity", "Example"],
        rows: [
          ["− (exo)", "+", "− always", "Spontaneous at all T", "Combustion of CH₄"],
          ["+ (endo)", "+", "− only at high T", "Spontaneous at high T", "CaCO₃ decomposition"],
          ["− (exo)", "−", "− only at low T", "Spontaneous at low T", "Water freezing below 0 °C"],
          ["+ (endo)", "−", "+ always", "Never spontaneous", "Splitting water without electrolysis"],
        ],
        caption: "Spontaneity table — dependence on signs of ΔH and ΔS",
      },
      {
        type: "p",
        text: "The temperature at which a system switches from spontaneous to non-spontaneous (or vice versa) is found by setting ΔG = 0: T_eq = ΔH/ΔS. Below this T the enthalpy term dominates; above it the entropy term dominates.",
      },
      {
        type: "formula",
        text: "T_eq = ΔH / ΔS   (where ΔG = 0)",
        caption: "Equilibrium temperature for sign reversal",
      },
      { type: "h2", text: "Third Law of Thermodynamics", id: "third-law" },
      {
        type: "p",
        text: "The entropy of a perfect crystalline substance is zero at absolute zero (0 K), establishing an absolute entropy scale. Real substances have residual entropy due to disorder, but the law gives the reference. The third law also implies that absolute zero cannot be reached in a finite number of steps (Nernst heat theorem).",
      },
      { type: "h2", text: "Standard States & Free Energy of Formation", id: "standard-states" },
      {
        type: "p",
        text: "A standard state specifies: pure substance at 1 bar pressure; solute at 1 M activity; gas at 1 bar partial pressure; all at the specified T (usually 25 °C / 298.15 K unless stated). ΔG_f° of an element in its reference state is zero.",
      },
      {
        type: "formula",
        text: "ΔG°_rxn = Σ ν ΔG_f°(products) − Σ ν ΔG_f°(reactants)",
        caption: "Standard Gibbs free energy change",
      },
      {
        type: "formula",
        text: "ΔG° = ΔH° − TΔS°  ⇒  ΔG° = −RT ln K",
        caption: "Links thermodynamics to equilibrium constant",
      },
      {
        type: "example",
        title: "Is H₂O(l) → H₂O(g) spontaneous at 25 °C?",
        text: "ΔH°_vap = +44 kJ/mol; ΔS°_vap = +118.9 J/(mol·K). ΔG° = 44000 − 298×118.9 = 44000 − 35432 = +8568 J/mol > 0 → not spontaneous at 25 °C (water doesn't boil at room temperature at 1 atm). At 100 °C (373 K): ΔG = 44000 − 373×118.9 = 44000 − 44350 ≈ −350 J/mol → near equilibrium (boiling point).",
      },
      { type: "h2", text: "Gibbs–Helmholtz & Temperature Dependence", id: "g-h-temperature" },
      {
        type: "formula",
        text: "(∂(ΔG/T)/∂T)_P = −ΔH/T²",
        caption: "Gibbs–Helmholtz equation",
      },
      {
        type: "p",
        text: "This integrates to give the van 't Hoff equation (already covered). For environmental engineering, ΔG° values at non-standard T can be estimated if ΔH° and ΔS° are assumed constant over a small T range.",
      },
      { type: "h2", text: "Environmental Applications", id: "env-applications" },
      {
        type: "ul",
        items: [
          "ΔG° = 0 at equilibrium → all K calculations (precipitation, acid–base, redox)",
          "Photosynthesis: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ is non-spontaneous (ΔG° = +2870 kJ) — driven by solar energy",
          "Respiration: reverse of above, ΔG° = −2870 kJ/mol, fuels all life",
          "Calcite dissolution: CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻; ΔG° ≈ +47 kJ/mol (non-spontaneous at standard state, but driven by CO₂)",
          "Stratospheric ozone formation: 3 O₂ → 2 O₃, ΔG° = +326 kJ (driven by UV photons)",
          "ATP hydrolysis ΔG° ≈ −30.5 kJ/mol — biological energy currency",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE tip — Memorise sign conventions: ΔG° = ΔH° − TΔS°; spontaneous ⇔ ΔG < 0. For K: ΔG° = −RT ln K. If ΔG° = 0 → K = 1; ΔG° < 0 → K > 1; ΔG° > 0 → K < 1. Watch units (kJ vs J).",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Common error: A negative ΔG does NOT guarantee a fast reaction. Example: H₂ + ½O₂ → H₂O(l) has ΔG° = −237 kJ/mol, yet a mixture of H₂ and O₂ is stable indefinitely without a spark. Spontaneity ≠ rate.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "1st law: ΔU = q − w (energy conserved)",
          "2nd law: ΔS_universe > 0 for spontaneous processes",
          "3rd law: S = 0 for perfect crystal at 0 K (absolute entropy scale)",
          "ΔG = ΔH − TΔS — spontaneity at constant T, P",
          "ΔG < 0 spontaneous; = 0 equilibrium; > 0 non-spontaneous",
          "ΔG° = −RT ln K links thermodynamics to equilibrium",
          "Hess's law: ΔH is path-independent; sum enthalpies for multi-step paths",
          "T_eq = ΔH/ΔS — temperature where ΔG changes sign",
        ],
      },
    ],
    formulas: [
      { name: "First law", expression: "ΔU = q − w", description: "Energy conservation" },
      { name: "Enthalpy", expression: "ΔH = ΔU + Δn_g RT", description: "Constant-T, constant-P heat" },
      { name: "Hess's law", expression: "ΔH°_rxn = ΣνΔH_f°(prod) − ΣνΔH_f°(react)", description: "Sum of formation enthalpies" },
      { name: "Gibbs free energy", expression: "ΔG = ΔH − TΔS", description: "Spontaneity criterion" },
      { name: "Standard free energy of reaction", expression: "ΔG°_rxn = ΣνΔG_f°(prod) − ΣνΔG_f°(react)", description: "From formation data" },
      { name: "Gibbs–equilibrium link", expression: "ΔG° = −RT ln K", description: "R = 8.314 J/(mol·K)" },
      { name: "Equilibrium temperature", expression: "T_eq = ΔH / ΔS", description: "Where ΔG = 0" },
      { name: "Gibbs–Helmholtz", expression: "(∂(ΔG/T)/∂T)_P = −ΔH/T²", description: "T-dependence of G" },
    ],
    quickPoints: [
      "ΔU = q − w; at constant P, ΔH = q",
      "ΔS_universe > 0 for any spontaneous process",
      "ΔG = ΔH − TΔS — master spontaneity equation",
      "ΔG<0 spontaneous, =0 equilibrium, >0 non-spontaneous",
      "ΔG° = −RT ln K (R=8.314 J/mol·K)",
      "Hess's law: ΔH_rxn = sum of ΔH_f°(products) − reactants",
      "T_eq = ΔH/ΔS — temperature where ΔG changes sign",
      "Spontaneous ≠ fast — kinetics decides rate, not thermodynamics",
    ],
  },

  // ===========================================================
  // chem-m1-t7 — Kinetics of Chemical Reactions
  // ===========================================================
  {
    id: "chem-m1-t7",
    moduleId: "chem-m1",
    subjectId: "chemistry",
    title: "Kinetics of Chemical Reactions",
    slug: "reaction-kinetics",
    readingTime: 9,
    summary:
      "Rate laws, reaction order, integrated rate equations, half-life, Arrhenius equation, activation energy, collision & transition-state theory, catalysis, and environmental reaction kinetics (BOD first-order decay, stratospheric O₃).",
    gateTags: ["Kinetics of chemical reactions"],
    content: [
      { type: "h2", text: "Reaction Rate & Rate Law", id: "rate-law" },
      {
        type: "p",
        text: "Chemical kinetics describes how fast a reaction proceeds and the mechanism by which it occurs. The rate of reaction r is defined as the change in concentration of a reactant or product per unit time. For aA → products, r = −(1/a) d[A]/dt. The rate law expresses r as a function of reactant concentrations raised to powers called reaction orders.",
      },
      {
        type: "definition",
        term: "Rate Law",
        text: "The mathematical relation r = k[A]^m[B]^n, where k is the rate constant (temperature-dependent), and m, n are reaction orders determined experimentally (not from stoichiometry, except for elementary steps).",
      },
      {
        type: "formula",
        text: "r = k [A]^m [B]^n",
        caption: "General rate law; overall order = m + n",
      },
      {
        type: "p",
        text: "Reaction order is an experimentally determined exponent — it equals the stoichiometric coefficient only for an elementary (single-step) reaction. Most environmental reactions are multi-step complex processes whose observed orders can be fractional or even negative.",
      },
      { type: "h2", text: "Integrated Rate Equations", id: "integrated" },
      {
        type: "table",
        headers: ["Order", "Rate Law", "Integrated Form", "Half-life t₁/₂", "Linear Plot"],
        rows: [
          ["0", "r = k", "[A] = [A]₀ − kt", "[A]₀/(2k)", "[A] vs t (slope −k)"],
          ["1", "r = k[A]", "ln[A] = ln[A]₀ − kt", "ln 2 / k ≈ 0.693/k", "ln[A] vs t (slope −k)"],
          ["2", "r = k[A]²", "1/[A] = 1/[A]₀ + kt", "1/(k[A]₀)", "1/[A] vs t (slope +k)"],
          ["n (n≠1)", "r = k[A]^n", "[A]^(1−n) = [A]₀^(1−n) − (n−1)kt", "([A]₀^(1−n))(2^(n−1)−1)/((n−1)k)", "[A]^(1−n) vs t"],
        ],
        caption: "Integrated rate laws and half-lives",
      },
      {
        type: "p",
        text: "Half-life t₁/₂ is the time required for [A] to fall to half its initial value. Only for first-order reactions is t₁/₂ independent of [A]₀ — this is why radioactivity, first-order BOD decay and many drug metabolisms use t₁/₂ as a convenient constant.",
      },
      {
        type: "formula",
        text: "First-order: [A]_t = [A]₀ · e^(−kt)   ;   t₁/₂ = ln 2 / k ≈ 0.693/k",
        caption: "First-order decay — most common in environmental systems",
      },
      {
        type: "example",
        title: "BOD First-Order Decay",
        text: "BOD exerted in t days: BOD_t = L₀(1 − e^(−k₁t)), where L₀ = ultimate BOD, k₁ = deoxygenation coefficient (typical 0.1–0.4 day⁻¹ at 20 °C). For k₁ = 0.23 day⁻¹: BOD₅ = L₀(1 − e^(−0.23×5)) = L₀(1 − e^(−1.15)) = L₀ × 0.683. So the standard 5-day BOD captures ~68% of ultimate BOD.",
      },
      { type: "h2", text: "Arrhenius Equation", id: "arrhenius" },
      {
        type: "p",
        text: "The rate constant k depends exponentially on temperature through the Arrhenius equation. Activation energy E_a is the minimum energy reactant molecules must possess to react (the 'energy barrier'). Pre-exponential factor A (frequency factor) reflects collision frequency and orientation.",
      },
      {
        type: "formula",
        text: "k = A · e^(−E_a/RT)",
        caption: "Arrhenius equation; R = 8.314 J/(mol·K)",
      },
      {
        type: "formula",
        text: "ln k = ln A − E_a/(RT)",
        caption: "Linear form: ln k vs 1/T gives slope −E_a/R",
      },
      {
        type: "formula",
        text: "ln(k₂/k₁) = (E_a/R) × (1/T₁ − 1/T₂)",
        caption: "Two-point Arrhenius — predict k at new T",
      },
      {
        type: "p",
        text: "A useful rule of thumb: for many reactions, k roughly doubles for every 10 °C rise in temperature (Q₁₀ ≈ 2). This is why biodegradation slows dramatically in cold groundwater and accelerates in warm tropical soils.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE commonly tests: 'A reaction has E_a = 50 kJ/mol. By what factor does k increase when T rises from 300 K to 310 K?' Use ln(k₂/k₁) = (50000/8.314)(1/300 − 1/310) = 6014 × (0.003333 − 0.003226) = 6014 × 1.075×10⁻⁴ = 0.647. k₂/k₁ = e^0.647 ≈ 1.91 — roughly doubles (Q₁₀ ≈ 2).",
      },
      { type: "h2", text: "Collision & Transition State Theory", id: "theory" },
      {
        type: "ul",
        items: [
          "Collision theory: rate ∝ (collision frequency) × (fraction with E > E_a) × (steric factor p)",
          "Fraction with sufficient energy = e^(−E_a/RT)",
          "Transition-state theory: reactants form an activated complex [AB]‡ in equilibrium with reactants; rate = (k_B T/h) × [AB]‡",
          "Eyring equation: k = (k_B T/h) × e^(−ΔG‡/RT) where ΔG‡ is Gibbs energy of activation",
        ],
      },
      { type: "h2", text: "Catalysis", id: "catalysis" },
      {
        type: "p",
        text: "A catalyst provides an alternative reaction pathway with lower E_a, accelerating both forward and reverse rates equally — it does NOT change the equilibrium constant or ΔG°. Catalysts are not consumed. Catalysts may be homogeneous (same phase as reactants) or heterogeneous (different phase, e.g. Pt in catalytic converters). Enzymes are biological catalysts that can speed reactions by 10⁶–10¹².",
      },
      {
        type: "formula",
        text: "k_cat / k_uncat = e^((E_a,uncat − E_a,cat)/RT)",
        caption: "Rate enhancement from catalysis",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Critical misconception: A catalyst does NOT shift equilibrium — it speeds attainment of equilibrium from both directions. For catalytic converters, the same catalyst converts CO + O₂ → CO₂ and the reverse; only the conditions (P, T, concentration) decide direction.",
      },
      { type: "h2", text: "Environmental Reaction Kinetics", id: "env-kinetics" },
      {
        type: "ul",
        items: [
          "BOD first-order decay: k₁ ≈ 0.1–0.4 day⁻¹ (20 °C); doubles per ~10 °C rise",
          "Radioactive decay (e.g. ¹⁴C, t₁/₂ = 5730 yr; tritium 12.3 yr; ²²⁶Ra 1600 yr) — pure first-order",
          "Stratospheric ozone: O + O₃ → 2 O₂ (catalysed by Cl, NOx) — elementary rate law",
          "Hydrolysis of pesticides (organophosphates) — first-order in pesticide & [OH⁻] or [H⁺]",
          "Photolysis of NO₂: NO₂ + hν → NO + O — rate ∝ light intensity × [NO₂]",
          "Atmospheric oxidation of SO₂: SO₂ + OH· → HSO₃· → ... (second-order overall)",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic: first-order → linear ln[A] vs t; half-life independent of [A]₀. Zero-order → linear [A] vs t; half-life ∝ [A]₀. Second-order → linear 1/[A] vs t; half-life ∝ 1/[A]₀.",
      },
      { type: "h2", text: "Nuclear Decay & Radioactivity (Supplementary)", id: "nuclear-decay" },
      {
        type: "p",
        text: "Radioactive decay is the archetype first-order process — each unstable nucleus decays spontaneously with a constant probability per unit time, independent of chemical state, temperature, or concentration. Although nuclear chemistry is not explicitly listed in the GATE ES 2027 syllabus, YouTube Lectures 26–30 of the playlist cover radioactivity in depth, and the underlying mathematics (first-order kinetics, half-life, exponential decay) is identical to BOD, microbial death, and many environmental attenuation processes. Radionuclides are also relevant as trace atmospheric/soil/water contaminants (²²²Rn, ²²⁶Ra, ⁴⁰K, ¹⁴C, ¹³⁷Cs, ⁹⁰Sr).",
      },
      {
        type: "definition",
        term: "Radioactive Decay",
        text: "Spontaneous emission of ionising radiation (α, β, γ) from an unstable atomic nucleus as it transforms into a more stable nuclide. The decay constant λ (s⁻¹) is the probability per unit time that a given nucleus will decay. Decay is strictly first-order: dN/dt = −λN.",
      },
      {
        type: "formula",
        text: "N(t) = N₀ · e^(−λt)    ;    dN/dt = −λN",
        caption: "First-order radioactive decay; N₀ = initial number of nuclei, λ = decay constant (s⁻¹)",
      },
      {
        type: "formula",
        text: "t₁/₂ = ln 2 / λ ≈ 0.693 / λ    ;    τ = 1/λ (mean life)",
        caption: "Half-life = time for N to fall to N₀/2; mean life τ = 1/λ ≈ 1.443 × t₁/₂",
      },
      {
        type: "formula",
        text: "A = λ · N    (activity in Bq)",
        caption: "Activity = number of disintegrations per second; 1 Bq = 1 disintegration/s",
      },
      {
        type: "definition",
        term: "Activity (A) & Units",
        text: "Activity = the rate at which nuclei disintegrate: A = λN (disintegrations per second, Bq). 1 Becquerel (Bq) = 1 disintegration/s (SI unit). 1 Curie (Ci) = 3.7 × 10¹⁰ Bq — historical unit based on 1 g of ²²⁶Ra. 1 Ci = 3.7 × 10¹⁰ dps; sub-multiples: mCi (3.7 × 10⁷ dps), μCi (3.7 × 10⁴ dps).",
      },
      {
        type: "table",
        headers: ["Nuclide", "Half-life t₁/₂", "Decay Mode", "Environmental Source"],
        rows: [
          ["¹⁴C", "5730 yr", "β⁻", "Cosmic-ray N₂ → ¹⁴C; radiocarbon dating"],
          ["³H (tritium)", "12.3 yr", "β⁻", "Cosmic rays; nuclear weapons fallout"],
          ["⁴⁰K", "1.25 × 10⁹ yr", "β⁻ / EC", "Primordial; main natural body dose"],
          ["²²⁶Ra", "1600 yr", "α", "Uranium-238 decay chain; groundwater"],
          ["²²²Rn", "3.82 day", "α", "Radium decay; indoor air lung-cancer risk"],
          ["²³⁸U", "4.47 × 10⁹ yr", "α", "Primordial; rock phosphate, groundwater"],
          ["²³⁵U", "7.04 × 10⁸ yr", "α", "Primordial; nuclear fuel"],
          ["²³²Th", "1.41 × 10¹⁰ yr", "α", "Primordial; monazite sands (Kerala)"],
          ["⁹⁰Sr", "28.8 yr", "β⁻", "Fission product; bones (like Ca)"],
          ["¹³⁷Cs", "30.1 yr", "β⁻, γ", "Fission product; Chernobyl/Fukushima"],
          ["¹³¹I", "8.02 day", "β⁻, γ", "Fission product; thyroid exposure"],
          ["²³⁹Pu", "2.41 × 10⁴ yr", "α", "Reactor-bred; nuclear weapons"],
        ],
        caption: "Common environmental radionuclides and their half-lives",
      },
      {
        type: "table",
        headers: ["Property", "α (alpha)", "β (beta)", "γ (gamma)"],
        rows: [
          ["Identity", "⁴He nucleus (2p⁺ + 2n)", "e⁻ (β⁻) or e⁺ (β⁺)", "Photon (EM radiation)"],
          ["Charge / mass", "+2, 4 amu", "−1 / +1, ~0 amu", "0, 0"],
          ["Speed", "~5–10% c", "~90% c", "c (speed of light)"],
          ["Penetration (air)", "few cm", "few m", "very far (>100 m)"],
          ["Penetration (matter)", "stopped by paper / skin", "stopped by ~1 cm Al", "needs ~10 cm Pb / 1 m concrete"],
          ["Ionising power", "highest (dense)", "moderate", "lowest per photon"],
          ["Biological hazard", "Internal (inhalation/ingestion)", "External + internal", "External whole-body dose"],
          ["Typical example", "²²⁶Ra → ²²²Rn + ⁴He", "¹⁴C → ¹⁴N + e⁻ + ν̄", "⁶⁰Co* → ⁶⁰Ni + 2γ"],
        ],
        caption: "Properties of α, β, γ radiation",
      },
      {
        type: "example",
        title: "Radioactive Decay Calculation",
        text: "A ¹³⁷Cs source has initial activity A₀ = 1.0 mCi = 3.7 × 10⁷ dps. After t = 60.2 yr (2 half-lives): N = N₀ × (1/2)² = N₀/4 → A = A₀/4 = 0.25 mCi. Decay constant λ = ln 2 / t₁/₂ = 0.693/30.1 yr = 0.0230 yr⁻¹ = 7.30 × 10⁻¹⁰ s⁻¹. Number of atoms at A₀ = 1 mCi: N = A/λ = 3.7×10⁷ / 7.30×10⁻¹⁰ ≈ 5.07 × 10¹⁶ atoms of ¹³⁷Cs.",
      },
      {
        type: "example",
        title: "Radiocarbon Dating (¹⁴C)",
        text: "Living tissue maintains ¹⁴C/¹²C ≈ 1.2 × 10⁻¹² (cosmic-ray steady state). On death, ¹⁴C decays (t₁/₂ = 5730 yr) without replenishment. An archaeological wood sample has 25% of the modern ¹⁴C activity. Number of half-lives: (1/2)^n = 0.25 → n = 2 → age = 2 × 5730 = 11,460 yr. More precisely: t = −(t₁/₂/ln 2) × ln(A/A₀) = −(5730/0.693) × ln(0.25) = 8270 × 1.386 = 11,460 yr.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Environmental relevance: ²²²Rn (radon gas, t₁/₂ 3.82 day) is the leading natural background radiation source (WHO: indoor radon causes lung cancer — 2nd leading cause after smoking). ⁴⁰K in body contributes ~50% of internal radiation dose. ¹³⁷Cs + ⁹⁰Sr from nuclear weapons tests (1950s-60s) and Chernobyl (1986) remain detectable in soils/sediments — used as chronostratigraphic markers.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "Decay calculation pattern (GATE ES / GATE Chemistry): 'A radioisotope has t₁/₂ = 10 yr. What fraction remains after 30 yr?' Use N/N₀ = (1/2)^(t/t₁/₂) = (1/2)^(30/10) = (1/2)³ = 1/8 = 0.125 = 12.5%. Or via N = N₀·e^(−λt), λ = 0.693/10 = 0.0693 yr⁻¹, N/N₀ = e^(−0.0693×30) = e^(−2.079) = 0.125. Same answer.",
      },
      { type: "h2", text: "Michaelis–Menten (brief)", id: "michaelis-menten" },
      {
        type: "p",
        text: "Enzyme-catalysed reactions follow Michaelis–Menten kinetics: v = V_max·[S]/(K_m + [S]). At low [S] it reduces to first-order in [S]; at high [S] it saturates (zero-order). This is also the form of Monod microbial growth kinetics — covered in microbiology.",
      },
      {
        type: "formula",
        text: "v = V_max · [S] / (K_m + [S])",
        caption: "Michaelis–Menten; K_m = [S] at half V_max",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Rate law r = k[A]^m[B]^n; order = m + n (experimental, not stoichiometric)",
          "1st order: ln[A] = ln[A]₀ − kt; t₁/₂ = 0.693/k (independent of [A]₀)",
          "0th order: [A] = [A]₀ − kt; t₁/₂ = [A]₀/(2k)",
          "2nd order: 1/[A] = 1/[A]₀ + kt; t₁/₂ = 1/(k[A]₀)",
          "Arrhenius: k = A e^(−E_a/RT); Q₁₀ ≈ 2 (rate doubles per 10 °C rise)",
          "Catalyst lowers E_a, speeds both directions equally — does NOT change K",
          "BOD follows first-order: BOD_t = L₀(1 − e^(−k₁t)); BOD₅ captures ~68% of L₀",
        ],
      },
    ],
    formulas: [
      { name: "Rate law", expression: "r = k [A]^m [B]^n", description: "Order = m+n (experimental)" },
      { name: "First-order integrated", expression: "[A]_t = [A]₀ e^(−kt)", description: "ln[A] = ln[A]₀ − kt" },
      { name: "First-order half-life", expression: "t₁/₂ = ln 2 / k ≈ 0.693/k", description: "Independent of [A]₀" },
      { name: "Second-order integrated", expression: "1/[A] = 1/[A]₀ + kt", description: "Half-life = 1/(k[A]₀)" },
      { name: "Zero-order integrated", expression: "[A] = [A]₀ − kt", description: "Half-life = [A]₀/(2k)" },
      { name: "Arrhenius", expression: "k = A e^(−E_a/RT)", description: "Temperature dependence of rate" },
      { name: "Two-point Arrhenius", expression: "ln(k₂/k₁) = (E_a/R)(1/T₁ − 1/T₂)", description: "Predict k at new T" },
      { name: "BOD first-order", expression: "BOD_t = L₀ (1 − e^(−k₁t))", description: "Standard BOD kinetics" },
      { name: "Michaelis–Menten", expression: "v = V_max [S] / (K_m + [S])", description: "Enzyme kinetics (also Monod)" },
      { name: "Nuclear decay law", expression: "N(t) = N₀ · e^(−λt)  ;  dN/dt = −λN", description: "λ = decay constant (s⁻¹); pure first-order" },
      { name: "Nuclear half-life", expression: "t₁/₂ = ln 2 / λ ≈ 0.693 / λ  ;  τ = 1/λ", description: "Mean life τ ≈ 1.443 t₁/₂" },
      { name: "Activity", expression: "A = λ · N", description: "Activity (Bq); 1 Ci = 3.7×10¹⁰ Bq" },
      { name: "Decay fraction", expression: "N/N₀ = (1/2)^(t / t₁/₂) = e^(−λt)", description: "Fraction remaining after time t" },
      { name: "Radiocarbon age", expression: "t = −(t₁/₂ / ln 2) × ln(A/A₀)", description: "¹⁴C dating (A = sample activity, A₀ = modern)" },
    ],
    quickPoints: [
      "Rate law r = k[A]^m[B]^n — order determined experimentally",
      "1st order: t₁/₂ = 0.693/k — independent of initial concentration",
      "0th order: [A] = [A]₀ − kt; t₁/₂ = [A]₀/(2k)",
      "2nd order: 1/[A] = 1/[A]₀ + kt; t₁/₂ = 1/(k[A]₀)",
      "Arrhenius k = A·e^(−Ea/RT); Q₁₀ ≈ 2 — catalyst lowers Ea but does NOT shift equilibrium",
      "BOD_t = L₀(1 − e^(−k₁t)); BOD₅ captures ~68% of L₀ at k₁ = 0.23 d⁻¹",
      "Nuclear decay: N = N₀·e^(−λt); t₁/₂ = 0.693/λ; A = λN (Bq); 1 Ci = 3.7×10¹⁰ Bq",
      "α = He nucleus (low penetration, high ionisation); β = e⁻ (moderate); γ = photon (high penetration, Pb/concrete shield)",
    ],
  },
];
