import type { Topic } from "@/lib/types";

export const mbM4: Topic[] = [
  // ============================================================
  // mb-m4-t1: Bacterial Nutrition & Growth
  // ============================================================
  {
    id: "mb-m4-t1",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Bacterial Nutrition & Growth",
    slug: "bacterial-nutrition-growth",
    readingTime: 8,
    summary:
      "Nutritional classification (C/energy/electron), macronutrients/micronutrients, growth phases.",
    gateTags: ["Bacterial nutrition and growth"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Bacterial growth is the coordinated increase in cell mass and cell number, ultimately expressed as a population increase. Unlike multicellular organisms, bacteria grow primarily by binary fission — one cell divides into two identical daughter cells. To grow, a bacterium must obtain from its environment all the chemical elements required for biomass (C, H, O, N, P, S, K, Mg, Ca, Fe and trace elements) plus an energy source. The nutritional classification scheme (energy × electron × carbon source) is fundamental for designing culture media and for understanding microbial processes in wastewater treatment, bioremediation and biogeochemical cycling.",
      },
      {
        type: "definition",
        term: "Bacterial growth",
        text: "Orderly increase in all chemical components of a population, resulting in cell multiplication. Growth rate is usually measured as the rate of increase in cell number or biomass per unit time.",
      },
      {
        type: "h2",
        text: "Nutritional Requirements",
        id: "nutrients",
      },
      {
        type: "h3",
        text: "Macronutrients (required in large amounts)",
      },
      {
        type: "table",
        headers: ["Element", "Cell % dry wt", "Source / Form", "Function"],
        rows: [
          ["C", "~50%", "CO₂ or organic C (glucose)", "Backbone of all biomolecules"],
          ["O", "~20%", "H₂O, O₂, organic", "Respiration, cell constituents"],
          ["N", "~14%", "NH₄⁺, NO₃⁻, N₂, organic N", "Amino acids, nucleotides, ATP"],
          ["H", "~8%", "H₂O, H⁺, organic", "Bonds, redox, pH"],
          ["P", "~3%", "PO₄³⁻", "Nucleic acids, ATP, phospholipids"],
          ["S", "~1%", "SO₄²⁻, H₂S, cysteine", "Amino acids (Cys, Met), Coenzyme A"],
          ["K", "~1%", "K⁺", "Enzyme cofactor, osmotic balance"],
          ["Mg", "~0.5%", "Mg²⁺", "Ribosome stabilisation, enzyme cofactor"],
          ["Ca", "~0.5%", "Ca²⁺", "Spore formation, signalling"],
          ["Fe", "~0.2%", "Fe²⁺ / Fe³⁺", "Cytochromes, Fe-S clusters"],
        ],
        caption: "Table 1 — Macronutrients in bacterial biomass (approximate dry-weight %)",
      },
      {
        type: "h3",
        text: "Micronutrients / Trace Elements",
      },
      {
        type: "ul",
        items: [
          "Zn, Mn, Mo, Cu, Co, Ni, B, V, Se — required at μM to nM concentrations.",
          "Mostly enzyme cofactors: Mo in nitrogenase and nitrate reductase; Co in vitamin B₁₂; Ni in urease; Cu in cytochrome oxidase; Zn in many DNA-binding proteins.",
          "Deficiency of trace metals often limits microbial activity in oligotrophic waters and pure cultures.",
        ],
      },
      {
        type: "h3",
        text: "Growth Factors (organic compounds required in small amounts)",
      },
      {
        type: "ul",
        items: [
          "Amino acids — e.g. some Lactobacilli cannot synthesise certain amino acids.",
          "Purines & pyrimidines — nucleotide precursors.",
          "Vitamins — Coenzyme precursors (e.g. thiamine → TPP, riboflavin → FAD, niacin → NAD⁺, cobalamin → B₁₂ coenzyme).",
          "Organisms requiring growth factors are fastidious (e.g. Lactobacillus, Streptococcus, Treponema).",
        ],
      },
      {
        type: "h2",
        text: "Nutritional Classification",
        id: "classification",
      },
      {
        type: "table",
        headers: ["Criterion", "Source", "Term", "Example"],
        rows: [
          ["Energy", "Light", "Phototroph", "Cyanobacteria, purple bacteria"],
          ["Energy", "Chemical", "Chemotroph", "E. coli, Nitrosomonas"],
          ["Electron", "Inorganic", "Lithotroph", "Nitrosomonas, Thiobacillus, H₂-oxidisers"],
          ["Electron", "Organic", "Organotroph", "E. coli, most pathogens"],
          ["Carbon", "CO₂", "Autotroph", "Cyanobacteria, nitrifiers, methanogens"],
          ["Carbon", "Organic", "Heterotroph", "E. coli, fungi, animals"],
        ],
        caption: "Table 2 — Combined nutritional categories",
      },
      {
        type: "callout",
        variant: "info",
        text: "All four combinations of energy × carbon source exist among microbes: photoautotroph (cyanobacteria, algae, plants), photoheterotroph (purple non-sulphur bacteria like Rhodobacter), chemoautotroph (Nitrosomonas, Thiobacillus, methanogens), chemoheterotroph (E. coli, animals). This metabolic versatility is unique to prokaryotes and is exploited in biological wastewater treatment.",
      },
      {
        type: "h2",
        text: "Growth by Binary Fission",
        id: "binary-fission",
      },
      {
        type: "p",
        text: "Bacteria grow by binary fission — DNA replicates, the cell elongates, a septum forms, and the cell divides into two equal daughters. Under optimal conditions, the population doubles at regular intervals. The time required for one cell to become two is the generation (doubling) time, td. For E. coli in rich medium, td ≈ 20 min; for Mycobacterium tuberculosis, td ≈ 18–24 h; for typical wastewater bacteria, td = 1–10 h.",
      },
      {
        type: "formula",
        text: "N = N₀ · 2ⁿ   (where n = number of generations)",
        caption: "Population growth — exponential in optimal conditions",
      },
      {
        type: "h2",
        text: "Phases of Bacterial Growth (Overview)",
        id: "phases",
      },
      {
        type: "table",
        headers: ["Phase", "Description", "μ (specific growth rate)"],
        rows: [
          ["Lag", "No division; cells adapt, synthesise enzymes", "μ ≈ 0"],
          ["Log/Exponential", "Constant maximum division rate", "μ = μmax"],
          ["Stationary", "Growth rate = death rate; population constant", "μ = 0 (net)"],
          ["Death", "Death rate exceeds growth; population declines", "μ < 0"],
        ],
        caption: "Table 3 — Four phases of a typical batch culture growth curve",
      },
      {
        type: "diagram",
        visualId: "growth-curve",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Nutritional classification (photo/chemo × litho/organo × auto/hetero) — know at least one example per category; (2) Macronutrient dry-weight % of bacterial cell: C ~50%, N ~14%, P ~3%; (3) Generation time concept N = N₀·2ⁿ; (4) Binary fission is the dominant mode in bacteria; (5) Fastidious organisms need pre-formed growth factors (vitamins, amino acids).",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "Nutritional classification directly informs wastewater treatment: BOD (Biochemical Oxygen Demand) is the oxygen consumed by chemoheterotrophs degrading organic matter. Nitrification (NH₄⁺ → NO₂⁻ → NO₃⁻) is performed by chemoautotrophs (Nitrosomonas, Nitrobacter), whose slow growth (td = 8–24 h) limits nitrifier activity in treatment plants. Anammox bacteria (chemoautotrophs) — discovered 1999 — directly combine NH₄⁺ + NO₂⁻ → N₂ and offer energy savings in sidestream treatment.",
      },
      {
        type: "example",
        title: "Worked Example — Nutritional classification of a nitrifier",
        text: "Nitrosomonas europaea oxidises ammonia: NH₄⁺ + 1.5 O₂ → NO₂⁻ + 2 H⁺ + H₂O. It derives energy from a chemical (NH₄⁺) → chemotroph; uses an inorganic electron donor (NH₄⁺) → lithotroph; fixes CO₂ via Calvin cycle for cell carbon → autotroph. Combined: chemo-litho-autotroph. The slow td (~8–10 h) explains why nitrifiers are easily washed out of high-rate reactors and why a long SRT (>10 days) is needed for nitrification in activated sludge.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Bacterial cell dry weight: ~50% C, ~14% N, ~3% P, ~1% S, ~1% K.",
          "Classification: energy (photo/chemo) × electron (litho/organo) × carbon (auto/hetero).",
          "Four combined classes: photoautotroph, photoheterotroph, chemoautotroph, chemoheterotroph.",
          "Growth factors (vitamins, amino acids, bases) — needed by fastidious bacteria (Lactobacillus).",
          "Binary fission → N = N₀·2ⁿ; typical E. coli td ≈ 20 min, nitrifiers td = 8–24 h.",
          "Wastewater BOD is driven by chemoheterotrophs; nitrification by chemoautotrophs.",
          "Trace metals (Mo, Co, Cu, Zn, Ni) are essential enzyme cofactors.",
          "Anammox bacteria are chemo-litho-autotrophs combining NH₄⁺ + NO₂⁻ → N₂.",
        ],
      },
    ],
    formulas: [
      {
        name: "Population doubling",
        expression: "N = N₀ · 2ⁿ   (n = generations)",
        description: "Exponential growth by binary fission.",
      },
      {
        name: "Macronutrient composition",
        expression: "Cell ≈ 50% C, 14% N, 3% P, 1% S (dry wt)",
        description: "Approximate dry-weight composition of bacterial biomass.",
      },
      {
        name: "Generation time",
        expression: "td = (t₂ − t₁) / n",
        description: "Mean time per generation; relates to specific growth rate μ via td = ln2/μ.",
      },
    ],
    quickPoints: [
      "Cell dry wt: ~50% C, ~14% N, ~3% P, ~1% S, ~1% K.",
      "Energy × electron × carbon → photo/chemo × litho/organo × auto/hetero.",
      "Cyanobacteria = photo-litho-autotroph; E. coli = chemo-organo-heterotroph.",
      "Nitrifiers (Nitrosomonas) = chemo-litho-autotroph; td ≈ 8–24 h.",
      "Binary fission → N = N₀·2ⁿ; E. coli td ≈ 20 min in rich medium.",
      "Fastidious bacteria require pre-formed amino acids/vitamins.",
      "Trace metals: Mo (nitrogenase), Co (B₁₂), Ni (urease), Cu (cytochrome oxidase).",
      "Anammox: NH₄⁺ + NO₂⁻ → N₂ + 2 H₂O (chemo-litho-autotrophic).",
    ],
  },

  // ============================================================
  // mb-m4-t2: Specific Growth Rate & Doubling Time
  // ============================================================
  {
    id: "mb-m4-t2",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Specific Growth Rate & Doubling Time",
    slug: "specific-growth-rate-doubling-time",
    readingTime: 7,
    summary:
      "μ = (ln x2 − ln x1)/(t2−t1), td = ln2/μ, exponential growth, yield coefficient Y.",
    gateTags: ["Specific growth rate", "Doubling time"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "During exponential (log) growth, the population increases at a rate proportional to the current population. This first-order relationship gives a constant specific growth rate, μ (per hour), which is independent of population size. From μ we derive the doubling (generation) time td — the most widely used kinetic parameter in microbiology and environmental biotechnology. Calculation of μ and td from growth data is a frequent GATE ES numerical-answer question.",
      },
      {
        type: "definition",
        term: "Specific growth rate (μ)",
        text: "Rate of increase of biomass per unit biomass per unit time: μ = (1/x)(dx/dt). Units: time⁻¹ (typically h⁻¹).",
      },
      {
        type: "definition",
        term: "Doubling (generation) time (td)",
        text: "Time required for a population to double in number/biomass. Related to μ by td = ln 2 / μ = 0.693 / μ.",
      },
      {
        type: "h2",
        text: "Exponential Growth Equation",
        id: "exponential",
      },
      {
        type: "p",
        text: "Starting from the first-order growth law dx/dt = μ·x, integration from x₀ at t=0 to x at time t gives the exponential growth equation. Taking natural logs yields a linear form useful for fitting μ from experimental data.",
      },
      {
        type: "formula",
        text: "x = x₀ · e^(μ·t)   ⇒   ln x = ln x₀ + μ·t",
        caption: "Exponential growth — log-linear form",
      },
      {
        type: "formula",
        text: "μ = (ln x₂ − ln x₁) / (t₂ − t₁)",
        caption: "Specific growth rate from two points in log phase",
      },
      {
        type: "formula",
        text: "td = ln 2 / μ = 0.693 / μ",
        caption: "Doubling time from specific growth rate",
      },
      {
        type: "h2",
        text: "Yield Coefficient (Y)",
        id: "yield",
      },
      {
        type: "p",
        text: "The observed yield coefficient relates biomass formed to substrate consumed. It is a key parameter for design of biological reactors. For a typical aerobic heterotroph growing on glucose, Y ≈ 0.4–0.6 g VSS/g COD; for anaerobic processes, Y ≈ 0.05–0.10 g VSS/g COD (most energy lost as CH₄).",
      },
      {
        type: "formula",
        text: "Y = (x − x₀) / (S₀ − S)",
        caption: "Observed yield coefficient (biomass formed per substrate consumed)",
      },
      {
        type: "formula",
        text: "dx/dt = −Y · dS/dt   ⇒   rx = −Y · rs",
        caption: "Biomass growth is stoichiometrically tied to substrate utilisation",
      },
      {
        type: "h2",
        text: "Substrate Utilisation & Maintenance",
        id: "maintenance",
      },
      {
        type: "p",
        text: "Not all substrate goes to new biomass — a fraction is respired to satisfy maintenance energy demand (kd). The true growth yield (Ymax) and the observed yield (Yobs) are related by Pirt's maintenance equation. In wastewater treatment, Yobs is typically 0.6–0.8 × Ymax.",
      },
      {
        type: "formula",
        text: "1/Yobs = 1/Ymax + (kd / μ)",
        caption: "Pirt's maintenance energy model",
      },
      {
        type: "h2",
        text: "Numerical Examples",
        id: "examples",
      },
      {
        type: "example",
        title: "Example 1 — Calculate μ and td",
        text: "A bacterial culture has 1.0 × 10⁴ cells/mL at t = 0 and 6.4 × 10⁷ cells/mL at t = 4 h (log phase). Find μ and td.\n\nμ = (ln 6.4×10⁷ − ln 1.0×10⁴) / (4 − 0) = (18.98 − 9.21) / 4 = 9.77 / 4 = 2.44 h⁻¹.\n\ntd = ln2 / μ = 0.693 / 2.44 = 0.284 h ≈ 17 min.\n\nCheck: ratio 6.4×10⁷/1.0×10⁴ = 6400 = 2¹²·⁵; n = log₂(6400) = 12.5 generations; td = 4/12.5 = 0.32 h ≈ 19 min (small rounding diff).",
      },
      {
        type: "example",
        title: "Example 2 — Yield coefficient",
        text: "A reactor contains 200 mg/L glucose initially and 30 mg/L finally. Biomass increases from 50 mg/L to 130 mg/L. Calculate Y.\n\nY = Δx/ΔS = (130 − 50) / (200 − 30) = 80 / 170 = 0.47 mg biomass / mg glucose. ✓",
      },
      {
        type: "example",
        title: "Example 3 — Population after time t",
        text: "If μ = 0.5 h⁻¹ and x₀ = 10³ cells/mL, find x at t = 6 h.\n\nx = x₀ · e^(μt) = 10³ · e^(0.5 × 6) = 10³ · e³ = 10³ · 20.09 ≈ 2 × 10⁴ cells/mL. Alternatively: n = 6/td = 6/(0.693/0.5) = 6/1.386 = 4.33 generations; x = 10³ · 2^4.33 = 10³ · 20.1 ≈ 2 × 10⁴.",
      },
      {
        type: "table",
        headers: ["Organism / Condition", "td (typical)", "μ (h⁻¹)"],
        rows: [
          ["E. coli (rich medium, 37 °C)", "~20 min", "~2.1"],
          ["E. coli (minimal medium)", "~60 min", "0.69"],
          ["Saccharomyces cerevisiae", "~90 min", "0.46"],
          ["Nitrosomonas (nitrifier)", "8–24 h", "0.03–0.09"],
          ["Mycobacterium tuberculosis", "~18 h", "0.04"],
          ["Activated sludge (mixed, SRT 4 d)", "~2–4 h", "0.17–0.35"],
        ],
        caption: "Table 1 — Typical doubling times of common microorganisms",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: Be able to compute μ from two population data points using μ = (ln x₂ − ln x₁)/(t₂−t₁), and td = 0.693/μ. Watch for traps: (a) hours vs minutes, (b) cell numbers vs biomass, (c) ln vs log₁₀ — use ln only. Yield coefficient Y = Δx/ΔS is common in 2-mark NAT. Remember: typical E. coli td ≈ 20 min; nitrifiers td ≈ 8–24 h.",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "In activated sludge, the food-to-microorganism (F/M) ratio and sludge retention time (SRT) are tightly coupled to μ. For complete carbon removal, μ > 1/SRT is required. Nitrification requires SRT ≥ 4 days (winter) to ~10 days to out-compete washout of slow-growing nitrifiers (μmax ≈ 0.4 day⁻¹ at 20 °C, ~0.1 day⁻¹ at 10 °C).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Exponential growth: x = x₀·e^(μt); log-linear form ln x = ln x₀ + μt.",
          "Specific growth rate μ = (ln x₂ − ln x₁)/(t₂ − t₁).",
          "Doubling time td = ln2/μ = 0.693/μ.",
          "Yield coefficient Y = Δx/ΔS (typical aerobic Y ≈ 0.4–0.6; anaerobic Y ≈ 0.05–0.10).",
          "Maintenance: 1/Yobs = 1/Ymax + (kd/μ) (Pirt's relation).",
          "Nitrifiers (td ≈ 8–24 h) need long SRT (>4–10 days).",
          "E. coli td ≈ 20 min; activated sludge td ≈ 2–4 h.",
        ],
      },
    ],
    formulas: [
      {
        name: "Exponential growth",
        expression: "x = x₀ · e^(μ·t)  ⇒  ln x = ln x₀ + μt",
        description: "First-order growth; log-linear form to extract μ.",
      },
      {
        name: "Specific growth rate",
        expression: "μ = (ln x₂ − ln x₁) / (t₂ − t₁)",
        description: "Slope of ln x vs t plot in log phase.",
      },
      {
        name: "Doubling time",
        expression: "td = ln 2 / μ = 0.693 / μ",
        description: "Time for one generation.",
      },
      {
        name: "Yield coefficient (observed)",
        expression: "Y = (x − x₀) / (S₀ − S)",
        description: "Biomass formed per substrate consumed.",
      },
      {
        name: "Pirt's maintenance",
        expression: "1/Yobs = 1/Ymax + (kd / μ)",
        description: "Maintenance energy reduces observed yield.",
      },
    ],
    quickPoints: [
      "μ = (ln x₂ − ln x₁)/(t₂ − t₁) — slope of ln x vs t.",
      "td = ln2 / μ = 0.693 / μ — always in same time units as μ.",
      "Exponential growth: x = x₀ · e^(μt).",
      "Y = Δx/ΔS; aerobic ≈ 0.5 g/g, anaerobic ≈ 0.08 g/g.",
      "Maintenance reduces yield: 1/Yobs = 1/Ymax + kd/μ.",
      "E. coli td ≈ 20 min; nitrifiers td ≈ 8–24 h.",
      "For washout prevention in chemostat: μ = D.",
      "Nitrification needs SRT > 4 days (warm) / 10 days (cold).",
    ],
  },

  // ============================================================
  // mb-m4-t3: Monod's Model
  // ============================================================
  {
    id: "mb-m4-t3",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Monod's Model",
    slug: "monod-model",
    readingTime: 8,
    summary:
      "Monod equation μ = μmax·S/(Ks+S), Ks significance, application in bioreactors & wastewater.",
    gateTags: ["Monod's model"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Jacques Monod (1942, 1949) observed that bacterial specific growth rate μ depends on the limiting substrate concentration S in a saturable, hyperbolic manner — mathematically identical in form to Michaelis–Menten enzyme kinetics. The Monod equation is the cornerstone of bioreactor design and the kinetic basis of activated sludge, trickling filters, and anaerobic digesters. Note: Monod is empirical; Michaelis–Menten is mechanistic.",
      },
      {
        type: "definition",
        term: "Monod equation",
        text: "μ = μmax · S / (Ks + S), where μmax is the maximum specific growth rate (h⁻¹), S is the substrate concentration (mg/L), and Ks is the half-saturation (substrate affinity) constant — the S at which μ = μmax/2.",
      },
      {
        type: "h2",
        text: "Monod Equation",
        id: "monod-equation",
      },
      {
        type: "formula",
        text: "μ = μmax · S / (Ks + S)",
        caption: "Monod — substrate-limited specific growth rate",
      },
      {
        type: "formula",
        text: "When S = Ks:  μ = μmax · Ks / (Ks + Ks) = μmax / 2",
        caption: "Ks is the substrate concentration at which μ = μmax/2",
      },
      {
        type: "diagram",
        visualId: "monod-curve",
      },
      {
        type: "p",
        text: "Limiting behaviour: (i) When S ≫ Ks (substrate-saturated), μ → μmax (zero-order in S). (ii) When S ≪ Ks (substrate-limited), μ → (μmax/Ks)·S — first-order in S, linear regime. The Ks value reflects affinity: low Ks = high affinity (organism thrives at low S, e.g. oligotrophs).",
      },
      {
        type: "h2",
        text: "Parameters: μmax and Ks",
        id: "parameters",
      },
      {
        type: "table",
        headers: ["Organism / Process", "Substrate", "μmax (h⁻¹)", "Ks (mg/L)"],
        rows: [
          ["E. coli (aerobic)", "Glucose", "~0.8–1.0", "~1–10"],
          ["E. coli", "Lactose", "~0.6", "~20"],
          ["Nitrosomonas", "NH₄⁺-N", "~0.04", "~1.0"],
          ["Nitrobacter", "NO₂⁻-N", "~0.06", "~1.0–5"],
          ["Activated sludge (mixed)", "COD", "~0.2–0.6", "~10–60"],
          ["Methanogens", "Acetate", "~0.01–0.05", "~30–300"],
        ],
        caption: "Table 1 — Typical Monod parameters (20 °C, indicative)",
      },
      {
        type: "callout",
        variant: "info",
        text: "Low Ks = high substrate affinity. Oligotrophic bacteria in lakes and oceans have Ks in the μg/L range; copiotrophs in sewage have Ks in mg/L range. This explains why oligotrophs out-compete copiotrophs in low-nutrient environments (e.g. drinking water, oligotrophic lakes).",
      },
      {
        type: "h2",
        text: "Biomass Growth & Substrate Consumption",
        id: "growth-consumption",
      },
      {
        type: "formula",
        text: "dx/dt = μ · x = μmax · (S / (Ks + S)) · x",
        caption: "Biomass growth rate coupled to Monod μ",
      },
      {
        type: "formula",
        text: "dS/dt = − (1/Y) · μ · x = − (μmax/Y) · (S/(Ks + S)) · x",
        caption: "Substrate utilisation; Y = true yield",
      },
      {
        type: "formula",
        text: "Y = (x − x₀) / (S₀ − S)",
        caption: "Observed yield coefficient",
      },
      {
        type: "h2",
        text: "Effect of Temperature",
        id: "temperature",
      },
      {
        type: "p",
        text: "μmax depends on temperature via the Arrhenius relation. For every 10 °C drop, μmax of activated sludge typically halves (θ10 ≈ 1.04). For nitrifiers, θ10 ≈ 1.10 — more temperature-sensitive.",
      },
      {
        type: "formula",
        text: "μmax(T) = μmax(20 °C) · θ^(T − 20)",
        caption: "Arrhenius / modified temperature correction",
      },
      {
        type: "h2",
        text: "Linearised Forms for Parameter Estimation",
        id: "linearisation",
      },
      {
        type: "p",
        text: "Monod equation can be linearised analogous to Lineweaver–Burk, Hanes–Woolf, or Eadie–Hofstee. These linear plots are used to estimate μmax and Ks from batch or chemostat data.",
      },
      {
        type: "table",
        headers: ["Linear form", "Plot", "Slope", "Intercept"],
        rows: [
          ["Lineweaver–Burk", "1/μ vs 1/S", "Ks/μmax", "1/μmax"],
          ["Hanes–Woolf", "S/μ vs S", "1/μmax", "Ks/μmax"],
          ["Eadie–Hofstee", "μ vs μ/S", "−Ks", "μmax"],
        ],
        caption: "Table 2 — Linearised Monod forms for parameter estimation",
      },
      {
        type: "example",
        title: "Worked Example — Monod parameter estimation",
        text: "A chemostat at 25 °C gives the following steady-state data:\n  S = 5 mg/L → μ = 0.20 h⁻¹\n  S = 25 mg/L → μ = 0.33 h⁻¹\n\nUse Lineweaver–Burk: 1/μ = (Ks/μmax)·(1/S) + 1/μmax.\n  1/0.20 = 5 = (Ks/μmax)·(1/5) + 1/μmax  → 5 = 0.2·(Ks/μmax) + 1/μmax\n  1/0.33 = 3.03 = (Ks/μmax)·(1/25) + 1/μmax → 3.03 = 0.04·(Ks/μmax) + 1/μmax\n\nSubtract: 1.97 = 0.16·(Ks/μmax) → Ks/μmax = 12.31; 1/μmax = 5 − 0.2·12.31 = 2.54 → μmax ≈ 0.39 h⁻¹; Ks = 12.31 × 0.39 ≈ 4.8 mg/L.\n\nCheck: at S = Ks = 4.8 mg/L, μ should be μmax/2 = 0.20 ✓.",
      },
      {
        type: "example",
        title: "Worked Example — Find μ given S",
        text: "Given μmax = 0.5 h⁻¹, Ks = 10 mg/L, S = 30 mg/L.\n\nμ = 0.5 × 30 / (10 + 30) = 15 / 40 = 0.375 h⁻¹.\n\ntd = 0.693 / 0.375 = 1.85 h ≈ 111 min.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Form: μ = μmax·S/(Ks+S) — same form as Michaelis–Menten; (2) At S = Ks, μ = μmax/2; (3) At S ≫ Ks, μ → μmax; at S ≪ Ks, μ is first-order in S; (4) Lineweaver–Burk form: 1/μ = (Ks/μmax)(1/S) + 1/μmax; (5) Low Ks → high substrate affinity (oligotrophs); (6) Nitrifier μmax ≈ 0.04 h⁻¹, Ks ≈ 1 mg/L NH₄⁺-N.",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "Monod kinetics form the basis for bioreactor design equations. In a completely mixed activated sludge (CSTR) at steady state, the effluent substrate concentration is independent of influent concentration: S = Ks·D/(μmax − D). For a plug-flow reactor (PFR), effluent S is lower for the same volume — hence the A²/ O and oxidation ditch processes favour plug-flow-like behaviour. Anaerobic digesters use Monod with two populations (acidogens + methanogens) coupled in series.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Monod: μ = μmax·S/(Ks + S) — empirical, saturable.",
          "At S = Ks, μ = μmax/2 (definition of Ks).",
          "S ≫ Ks → μ → μmax (zero-order); S ≪ Ks → μ ≈ (μmax/Ks)·S (first-order).",
          "Lineweaver–Burk: 1/μ = (Ks/μmax)(1/S) + 1/μmax.",
          "Low Ks = high substrate affinity (oligotrophs).",
          "Temperature correction: μmax(T) = μmax(20 °C)·θ^(T−20); θ ≈ 1.04 (heterotrophs), 1.10 (nitrifiers).",
          "Coupled with yield: dS/dt = −(μ/Y)·x.",
        ],
      },
    ],
    formulas: [
      {
        name: "Monod equation",
        expression: "μ = μmax · S / (Ks + S)",
        description: "Specific growth rate as function of substrate concentration.",
      },
      {
        name: "Half-saturation constant",
        expression: "At S = Ks: μ = μmax / 2",
        description: "Definition of Ks.",
      },
      {
        name: "Biomass growth rate",
        expression: "dx/dt = μ · x = μmax · S / (Ks + S) · x",
        description: "Growth rate of biomass.",
      },
      {
        name: "Substrate utilisation",
        expression: "dS/dt = − (μmax / Y) · S / (Ks + S) · x",
        description: "Coupled to biomass growth via Y.",
      },
      {
        name: "Lineweaver–Burk (Monod)",
        expression: "1/μ = (Ks/μmax)·(1/S) + 1/μmax",
        description: "Linear plot for μmax and Ks estimation.",
      },
      {
        name: "Temperature correction",
        expression: "μmax(T) = μmax(20 °C) · θ^(T − 20)",
        description: "Arrhenius-type temperature correction.",
      },
      {
        name: "Observed yield",
        expression: "Y = (x − x₀) / (S₀ − S)",
        description: "Biomass per substrate utilised.",
      },
    ],
    quickPoints: [
      "Monod: μ = μmax·S/(Ks+S) — same form as Michaelis–Menten.",
      "Ks = substrate concentration at which μ = μmax/2.",
      "S ≫ Ks → μ → μmax (zero-order); S ≪ Ks → first-order in S.",
      "Lineweaver–Burk: 1/μ = (Ks/μmax)(1/S) + 1/μmax.",
      "Low Ks = high affinity (oligotrophs); high Ks = copiotrophs.",
      "Nitrifier Ks ≈ 1 mg NH₄⁺-N/L; activated sludge Ks ≈ 40 mg COD/L.",
      "Biomass growth: dx/dt = μmax·S/(Ks+S)·x; substrate use dS/dt = −(μ/Y)·x.",
      "Temperature: μmax(T) = μmax(20°C)·θ^(T−20); θ=1.04 (het), 1.10 (nitrifier).",
    ],
  },

  // ============================================================
  // mb-m4-t4: Types of Culture Media
  // ============================================================
  {
    id: "mb-m4-t4",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Types of Culture Media",
    slug: "culture-media-types",
    readingTime: 8,
    summary:
      "Classification by composition (complex/defined), physical state (liquid/solid), function (selective/differential).",
    gateTags: ["Types of culture media"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "A culture medium is a solid, semi-solid, or liquid preparation containing the nutrients required for microbial growth. The choice of medium determines which organisms will grow and how they appear, and is therefore central to environmental microbiology (water quality testing, pathogen isolation, bioremediation monitoring). Media can be classified by composition, physical state, or functional purpose — most real media fall into several categories simultaneously.",
      },
      {
        type: "definition",
        term: "Culture medium",
        text: "A nutrient preparation (liquid or solid) that supports the growth of microorganisms under controlled conditions. Solid media use agar (1.5–2%) as solidifying agent.",
      },
      {
        type: "h2",
        text: "Classification by Composition",
        id: "composition",
      },
      {
        type: "table",
        headers: ["Type", "Composition", "Examples", "Use"],
        rows: [
          ["Defined / Synthetic", "Exact chemical identity; known amounts", "Glucose-minimal salts medium", "Physiology, mutant selection"],
          ["Complex / Non-defined", "Contains yeast extract, peptone, beef extract — exact composition unknown", "Nutrient broth, LB, Tryptic soy", "Routine cultivation, fastidious organisms"],
          ["Differential", "Contains indicator to distinguish organisms", "MacConkey, EMB, Blood agar", "Distinguish coliforms, haemolysis"],
          ["Selective", "Contains agents that inhibit some, allow others", "SS agar, TCBS, Mannitol salt", "Isolate pathogens from mixed flora"],
          ["Enrichment", "Liquid, additional nutrients for fastidious", "Selenite broth (Salmonella), Alkaline peptone (Vibrio)", "Boost target organism prior to plating"],
        ],
        caption: "Table 1 — Classification of culture media by composition/function",
      },
      {
        type: "h2",
        text: "Classification by Physical State",
        id: "physical-state",
      },
      {
        type: "ul",
        items: [
          "Liquid medium (broth) — no solidifier; used for inoculum build-up, BOD tests, MPN.",
          "Solid medium — 1.5–2% agar; used for colony isolation, enumeration, identification.",
          "Semi-solid — 0.3–0.5% agar; used for motility tests (stab culture), stab preservation.",
          "Agar is a polysaccharide from red algae (Gelidium, Gracilaria); melts at ~85 °C, solidifies at ~40 °C — organisms can be added below this temperature (pour plate).",
        ],
      },
      {
        type: "h2",
        text: "Functional Classification",
        id: "functional",
      },
      {
        type: "table",
        headers: ["Medium", "Selective for / against", "Differential feature"],
        rows: [
          ["MacConkey agar", "Bile salts + crystal violet inhibit Gram+", "Lactose + neutral red → pink colonies (lactose fermenters)"],
          ["EMB agar", "Dyes (eosin, methylene blue) inhibit Gram+", "Lactose fermenters → green metallic sheen (E. coli)"],
          ["m-Endo agar", "Selective for coliforms", "Fermentation → dark colonies with green sheen"],
          ["SS agar", "Bile salts + brilliant green inhibit coliforms", "H₂S producers → black colonies (Salmonella)"],
          ["Mannitol salt agar", "7.5% NaCl inhibits most", "Staph. aureus → yellow (mannitol fermenter)"],
          ["TCBS agar", "High pH (8.6) + bile; for Vibrio", "Sucrose fermentation → yellow colonies"],
          ["Blood agar", "Non-selective", "β-haemolysis (clear) / α (partial) / γ (none)"],
          ["M-FC broth", "Selective for faecal coliforms (44.5 °C)", "Gas production in Durham tube"],
        ],
        caption: "Table 2 — Common selective/differential media used in environmental microbiology",
      },
      {
        type: "h2",
        text: "Common Media in Water Microbiology",
        id: "water-media",
      },
      {
        type: "ul",
        items: [
          "Lauryl tryptose broth (LTB) — presumptive coliform test (MPN).",
          "Brilliant green lactose bile (BGLB) broth — confirmed coliform test.",
          "EC broth — faecal coliforms at 44.5 °C.",
          "m-Endo agar — membrane filtration for total coliforms (red colonies with green metallic sheen).",
          "m-FC agar — faecal coliforms (blue colonies at 44.5 °C).",
          "m-Enterococcus agar — enterococci (red colonies).",
          "Chromogenic/fluorogenic substrates (ONPG, MUG) — β-galactosidase (coliforms), β-glucuronidase (E. coli — fluoresces under UV).",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Most-probable-number (MPN) uses LTB → BGLB → EC broth sequence. Membrane filtration (MF) uses m-Endo agar (total coliforms) or m-FC agar (faecal coliforms at 44.5 °C). ONPG/MUG tests detect enzymatic activity of β-galactosidase (coliforms) and β-glucuronidase (E. coli-specific).",
      },
      {
        type: "h2",
        text: "Special Media",
        id: "special-media",
      },
      {
        type: "ul",
        items: [
          "Enriched medium — supplemented with blood, serum, vitamins (e.g. Blood agar, Chocolate agar for fastidious pathogens like Neisseria, Haemophilus).",
          "Anaerobic medium — contains reducing agents (thioglycollate, cysteine); e.g. Robertson's cooked meat.",
          "Transport medium — preserves viability without multiplication (Stuart's, Cary-Blair for stool specimens).",
          "Sugar fermentation broth — basal medium + specific sugar + Durham tube + pH indicator.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Distinguishing E. coli from Klebsiella on MacConkey",
        text: "On MacConkey agar (bile salts + crystal violet → inhibit Gram-positives; lactose + neutral red → distinguish fermenters): both E. coli and Klebsiella are lactose-fermenting Gram-negative rods, so both form pink colonies. They look identical on MacConkey. To differentiate, use IMViC tests: E. coli is + + − −; Klebsiella is − − + +. On EMB agar, E. coli produces a characteristic green metallic sheen, Klebsiella is mucoid without sheen.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Three classifications — composition (defined/complex), physical (liquid/solid/semi-solid with agar %), function (selective/differential/enriched); (2) MacConkey: bile salts + crystal violet (selective) + lactose + neutral red (differential) → pink colonies = lactose fermenter; (3) EMB: green metallic sheen = E. coli; (4) m-Endo agar for total coliforms; m-FC for faecal coliforms at 44.5 °C; (5) Agar solidifies at ~40 °C and melts at ~85 °C.",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "Drinking water testing per IS 10500 and APHA Standard Methods requires selective-differential media for coliform detection: m-Endo agar (MF method) at 37 °C for 24 h → count red colonies with sheen as total coliforms. Faecal coliforms are confirmed by sub-culturing onto m-FC agar at 44.5 °C (or use EC broth with gas production at 44.5 °C). The chromogenic Colilert (ONPG + MUG) gives simultaneous detection of total coliforms (yellow) and E. coli (fluorescent).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Three classifications: composition (defined/complex), physical state (liquid/solid/semi-solid), function (selective/differential/enriched).",
          "Agar: solidifying agent (1.5–2%); melts ~85 °C, solidifies ~40 °C.",
          "MacConkey = bile + crystal violet + lactose + neutral red → pink = lactose fermenter.",
          "EMB: green metallic sheen indicates E. coli.",
          "m-Endo agar (total coliforms, 37 °C); m-FC agar (faecal coliforms, 44.5 °C → blue).",
          "ONPG + MUG → yellow total coliforms + fluorescent E. coli (Colilert).",
          "Selective medium: inhibits unwanted; Differential medium: distinguishes.",
          "BGLB broth confirms coliforms; EC broth at 44.5 °C confirms faecal coliforms.",
        ],
      },
    ],
    formulas: [
      {
        name: "Agar concentration",
        expression: "1.5–2% solid, 0.3–0.5% semi-solid",
        description: "Agar % for solid vs semi-solid media.",
      },
      {
        name: "Faecal coliform temperature",
        expression: "T = 44.5 ± 0.2 °C (m-FC, EC broth)",
        description: "Selective incubation for faecal coliforms.",
      },
      {
        name: "Total coliform temperature",
        expression: "T = 35 ± 0.5 °C (m-Endo, 24 h)",
        description: "Standard for total coliform enumeration by MF.",
      },
    ],
    quickPoints: [
      "3 classifications: composition × physical state × function.",
      "Agar 1.5–2% solid, 0.3–0.5% semi-solid; melts 85 °C, sets 40 °C.",
      "MacConkey: pink = lactose fermenter (E. coli, Klebsiella).",
      "EMB: green metallic sheen = E. coli.",
      "m-Endo agar at 37 °C → total coliforms (sheen).",
      "m-FC agar at 44.5 °C → faecal coliforms (blue).",
      "Colilert: ONPG (total coliform yellow) + MUG (E. coli UV fluorescent).",
      "BGLB confirms coliforms; EC broth at 44.5 °C confirms faecal coliforms.",
    ],
  },

  // ============================================================
  // mb-m4-t5: Batch Culture
  // ============================================================
  {
    id: "mb-m4-t5",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Batch Culture",
    slug: "batch-culture",
    readingTime: 7,
    summary:
      "Closed system, 4 growth phases (lag/log/stationary/death), growth kinetics, applications.",
    gateTags: ["Batch culture"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "A batch culture is a closed system in which a fixed volume of sterile medium is inoculated with bacteria and incubated — no fresh medium is added and no culture is removed (except for sampling). As nutrients are consumed and waste products accumulate, the population passes through four characteristic growth phases: lag, exponential (log), stationary, and death. The batch culture is the simplest model of microbial growth and is widely used in laboratory studies, fermentations, and industrial processes.",
      },
      {
        type: "definition",
        term: "Batch culture",
        text: "A closed microbial cultivation system in which all nutrients are present initially at fixed concentrations; no input/output during the cultivation except gas exchange.",
      },
      {
        type: "h2",
        text: "Phases of the Growth Curve",
        id: "phases",
      },
      {
        type: "table",
        headers: ["Phase", "Cell activity", "Population", "μ"],
        rows: [
          ["Lag", "Adapting; synthesising enzymes/RNA; no division yet", "Constant", "≈ 0"],
          ["Accelerated", "Transition; cells just starting to divide", "Slowly increasing", "0 < μ < μmax"],
          ["Log / Exponential", "Maximum μ; balanced growth", "Exponential ↑", "= μmax"],
          ["Deceleration", "Nutrient depletion, waste accumulation", "Slowing growth", "μmax > μ > 0"],
          ["Stationary", "Growth rate = death rate; secondary metabolism", "Constant", "Net ≈ 0"],
          ["Death", "Death rate > growth rate; cells lose viability", "Exponential ↓", "< 0"],
        ],
        caption: "Table 1 — Six phases recognised in detailed batch culture analysis",
      },
      {
        type: "h3",
        text: "Detailed phase descriptions",
      },
      {
        type: "ul",
        items: [
          "Lag phase — duration depends on inoculum age, medium complexity, and prior growth conditions. Young inoculum → short lag; old inoculum → long lag.",
          "Log phase — cells divide at constant μmax; population is most metabolically active and uniform → best for biochemical studies, antibiotic sensitivity (MIC), growth kinetics.",
          "Stationary phase — nutrient depletion (C, N, P, O₂) and accumulation of toxic products (acids, H₂O₂, ethanol). Cells produce secondary metabolites (antibiotics, pigments) and stress-response proteins. Sporulation begins in Bacillus spp.",
          "Death phase — cell lysis; some cells viable but non-culturable (VBNC). Cryptic growth: survivors use nutrients released by lysed cells.",
        ],
      },
      {
        type: "h2",
        text: "Mathematics of Log Phase",
        id: "math",
      },
      {
        type: "formula",
        text: "x = x₀ · e^(μ·t)   ⇒   ln x = ln x₀ + μ·t",
        caption: "Exponential growth — log phase",
      },
      {
        type: "formula",
        text: "μ = (ln x₂ − ln x₁) / (t₂ − t₁)   ;   td = 0.693 / μ",
        caption: "Specific growth rate and doubling time",
      },
      {
        type: "formula",
        text: "n = (log₁₀ x − log₁₀ x₀) / 0.301   ;   G = (t − t₀) / n",
        caption: "Number of generations n (using log₁₀) and generation time G",
      },
      {
        type: "h2",
        text: "Death Phase Kinetics",
        id: "death",
      },
      {
        type: "p",
        text: "Death typically follows first-order kinetics with a specific death rate kd. Population declines exponentially: x = xs · e^(−kd·t) where xs is the stationary-phase population. Some cells enter a viable-but-non-culturable (VBNC) state — alive but unable to grow on standard media.",
      },
      {
        type: "formula",
        text: "x(t) = xs · e^(−kd·t)",
        caption: "Death phase — exponential decline",
      },
      {
        type: "h2",
        text: "Substrate & Product Profile",
        id: "profile",
      },
      {
        type: "ul",
        items: [
          "Substrate S declines monotonically (fastest during log phase).",
          "Biomass x rises, peaks at the start of stationary phase.",
          "Primary products (e.g. ethanol, lactate) accumulate during log/early stationary.",
          "Secondary products (antibiotics like penicillin, streptomycin) accumulate in late stationary.",
          "Dissolved oxygen often becomes limiting at high cell density → end of log phase.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Find μ, td, and final biomass",
        text: "In a 1-L batch culture of E. coli, OD₆₀₀ = 0.1 at t = 1 h and OD₆₀₀ = 0.8 at t = 3 h (log phase). OD₆₀₀ = 0.1 corresponds to ~5×10⁷ cells/mL.\n\nμ = (ln 0.8 − ln 0.1) / (3 − 1) = (−0.223 − (−2.303)) / 2 = 2.08 / 2 = 1.04 h⁻¹.\n\ntd = 0.693 / 1.04 = 0.667 h ≈ 40 min.\n\nIf the culture is harvested at OD₆₀₀ = 1.5 (still log phase), at t = ?\nFrom x = x₀·e^(μt): 1.5 = 0.1·e^(1.04t) → ln(15) = 1.04t → t = 2.71 / 1.04 = 2.6 h additional (so total ≈ 3.6 h from start of measurement).",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Four phases — lag, log (exponential), stationary, death — and their characteristics; (2) Lag phase μ ≈ 0, log phase μ = μmax, stationary net μ = 0, death μ < 0; (3) Exponential growth equation x = x₀·e^(μt) with μ = (ln x₂ − ln x₁)/(t₂−t₁); (4) Generation time G = (t−t₀)/n with n = (log x − log x₀)/0.301; (5) Secondary metabolites (antibiotics) accumulate in stationary phase.",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "Most lab-scale BOD bottles, Erlenmeyer shake-flask biodegradation studies, and antibiotic production fermenters operate as batch cultures. Wastewater sequencing batch reactors (SBRs) are operational batch systems that cycle through fill → react → settle → draw → idle. Nitrification and denitrification are achieved in sequence by switching aeration on/off within a single SBR cycle.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Batch culture = closed system; no input/output during cultivation.",
          "Four phases: lag (μ≈0), log (μ=μmax), stationary (net μ=0), death (μ<0).",
          "Log phase: x = x₀·e^(μt); μ = (ln x₂ − ln x₁)/(t₂−t₁); td = 0.693/μ.",
          "Generation time G = (t−t₀)/n where n = (log x − log x₀)/0.301.",
          "Death phase follows first-order: x = xs·e^(−kd·t).",
          "Secondary metabolites (antibiotics, pigments) accumulate in stationary phase.",
          "SBR (sequencing batch reactor) is an environmental application.",
        ],
      },
    ],
    formulas: [
      {
        name: "Exponential growth (log phase)",
        expression: "x = x₀ · e^(μ·t)",
        description: "Cell concentration as function of time in log phase.",
      },
      {
        name: "Specific growth rate",
        expression: "μ = (ln x₂ − ln x₁) / (t₂ − t₁)",
        description: "Slope of ln x vs t in log phase.",
      },
      {
        name: "Doubling time",
        expression: "td = ln 2 / μ = 0.693 / μ",
        description: "Time for one generation.",
      },
      {
        name: "Number of generations",
        expression: "n = (log₁₀ x − log₁₀ x₀) / 0.301",
        description: "Using base-10 logs; 0.301 = log₁₀ 2.",
      },
      {
        name: "Generation time",
        expression: "G = (t − t₀) / n",
        description: "Mean generation time over n doublings.",
      },
      {
        name: "Death phase kinetics",
        expression: "x(t) = xs · e^(−kd · t)",
        description: "First-order decline in viable counts.",
      },
    ],
    quickPoints: [
      "Batch culture = closed system; 4 phases: lag, log, stationary, death.",
      "Lag phase: μ ≈ 0; cells adapt & synthesise enzymes.",
      "Log phase: μ = μmax; balanced growth; x = x₀·e^(μt).",
      "td = 0.693/μ; n = (log x − log x₀)/0.301.",
      "Stationary: growth = death; secondary metabolites (antibiotics) peak.",
      "Death: first-order decline x = xs·e^(−kd·t); VBNC state possible.",
      "OD₆₀₀ ≈ linearly proportional to dry biomass up to ~0.6.",
      "SBR (sequencing batch reactor) is the wastewater application.",
    ],
  },

  // ============================================================
  // mb-m4-t6: Continuous Culture (Chemostat)
  // ============================================================
  {
    id: "mb-m4-t6",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Continuous Culture (Chemostat)",
    slug: "continuous-culture-chemostat",
    readingTime: 9,
    summary:
      "Chemostat theory, D vs μ, washout dilution rate, steady state, applications in research/industry.",
    gateTags: ["Continuous culture"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "A continuous culture is an open system in which fresh sterile medium is continuously added and an equal volume of culture (cells + spent medium + product) is simultaneously removed, maintaining a constant working volume. The most common design, the chemostat (Novick & Szilard, 1950; Monod, 1950), controls the specific growth rate by limiting one substrate (the growth-limiting nutrient). It is the experimental realisation of Monod kinetics and the conceptual basis of continuous-flow biological wastewater treatment (activated sludge, trickling filters).",
      },
      {
        type: "definition",
        term: "Chemostat",
        text: "A continuous stirred-tank bioreactor (CSTR) in which fresh medium is fed at a constant flow rate F, with overflow maintaining constant volume V. The dilution rate D = F/V sets the specific growth rate at steady state.",
      },
      {
        type: "h2",
        text: "Mass Balance — Biomass & Substrate",
        id: "mass-balance",
      },
      {
        type: "p",
        text: "For a chemostat of working volume V, feed flow F, feed substrate S₀ (with no biomass in feed), the dynamic mass balances on biomass x and substrate S are:",
      },
      {
        type: "formula",
        text: "dx/dt = μ · x − D · x = (μ − D) · x",
        caption: "Biomass balance — growth minus washout",
      },
      {
        type: "formula",
        text: "dS/dt = D · (S₀ − S) − (μ · x / Y)",
        caption: "Substrate balance — input minus consumption",
      },
      {
        type: "formula",
        text: "D = F / V",
        caption: "Dilution rate (units: h⁻¹)",
      },
      {
        type: "h2",
        text: "Steady State",
        id: "steady-state",
      },
      {
        type: "p",
        text: "At steady state, dx/dt = 0 and dS/dt = 0. The key result is that the specific growth rate equals the dilution rate. Since μ depends on S via Monod, the reactor self-selects the substrate concentration that satisfies this equality.",
      },
      {
        type: "formula",
        text: "At steady state: μ = D",
        caption: "Cells grow at the rate they are being washed out",
      },
      {
        type: "formula",
        text: "S* = Ks · D / (μmax − D)",
        caption: "Steady-state substrate concentration (from Monod + μ = D)",
      },
      {
        type: "formula",
        text: "x* = Y · (S₀ − S*)",
        caption: "Steady-state biomass concentration",
      },
      {
        type: "h2",
        text: "Washout Dilution Rate (Dcrit)",
        id: "washout",
      },
      {
        type: "p",
        text: "If D exceeds the maximum specific growth rate μmax, cells cannot grow fast enough to replace those washed out — biomass concentration drops to zero and the reactor fails. This defines the critical dilution rate, Dcrit.",
      },
      {
        type: "formula",
        text: "Dcrit = μmax · S₀ / (Ks + S₀)",
        caption: "Critical dilution rate — washout when D > Dcrit",
      },
      {
        type: "p",
        text: "For S₀ ≫ Ks (typical), Dcrit ≈ μmax. To operate safely, D is kept below 80 % of Dcrit.",
      },
      {
        type: "h2",
        text: "Cell Productivity (Cell Output)",
        id: "productivity",
      },
      {
        type: "formula",
        text: "P = D · x* = D · Y · (S₀ − Ks·D/(μmax − D))",
        caption: "Cell productivity (g/L/h) — has a maximum at intermediate D",
      },
      {
        type: "p",
        text: "The cell productivity P = D·x* is maximised at D* = μmax·(1 − √(Ks/(Ks + S₀))), which is below Dcrit. This D* gives the maximum output of biomass per unit volume per hour.",
      },
      {
        type: "h2",
        text: "Comparison with Turbidostat",
        id: "turbidostat",
      },
      {
        type: "table",
        headers: ["Feature", "Chemostat", "Turbidostat"],
        rows: [
          ["Limiting factor", "Single growth-limiting substrate", "None — all nutrients in excess"],
          ["Control variable", "Feed flow rate F (fixed)", "Cell density via turbidity feedback"],
          ["Growth rate", "μ = D < μmax", "μ ≈ μmax"],
          ["Use", "Physiology studies, wastewater modelling", "Selection of fast-growing strains"],
        ],
        caption: "Table 1 — Chemostat vs turbidostat",
      },
      {
        type: "example",
        title: "Worked Example — Steady-state biomass & substrate",
        text: "A 2 L chemostat is fed at F = 0.6 L/h with S₀ = 1000 mg/L glucose. Monod: μmax = 0.5 h⁻¹, Ks = 25 mg/L, Y = 0.5 g biomass/g glucose.\n\nD = F/V = 0.6/2 = 0.3 h⁻¹. Since D < μmax (0.3 < 0.5) — steady state is feasible.\n\nS* = Ks · D / (μmax − D) = 25 × 0.3 / (0.5 − 0.3) = 7.5 / 0.2 = 37.5 mg/L.\n\nx* = Y·(S₀ − S*) = 0.5 × (1000 − 37.5) = 481 mg/L.\n\nDcrit = μmax·S₀/(Ks + S₀) = 0.5 × 1000 / 1025 = 0.488 h⁻¹.\n\nProductivity = D · x* = 0.3 × 481 = 144 mg/L/h.",
      },
      {
        type: "example",
        title: "Worked Example — Washout calculation",
        text: "For a chemostat with μmax = 1.0 h⁻¹, Ks = 10 mg/L, S₀ = 200 mg/L, the critical dilution rate is:\n\nDcrit = 1.0 × 200 / (10 + 200) = 200/210 = 0.952 h⁻¹.\n\nIf F/V = 1.0 h⁻¹ > Dcrit → cells wash out; biomass x* = 0, S* = S₀ = 200 mg/L.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) At steady state μ = D — central chemostat result; (2) S* = Ks·D/(μmax − D); (3) x* = Y·(S₀ − S*); (4) Washout: Dcrit = μmax·S₀/(Ks+S₀), x* → 0 if D > Dcrit; (5) Cell productivity P = D·x* is maximised at D* = μmax·(1 − √(Ks/(Ks+S₀))); (6) Wastewater activated sludge is an industrial chemostat — SRT replaces 1/D as the controlling residence time.",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "The activated sludge process is a continuous-flow bioreactor: feed substrate (influent BOD) is continuously consumed by biomass (MLVSS) in the aeration tank. The hydraulic retention time θ = V/Q corresponds to 1/D, while the sludge retention time (SRT) θc = V·X/(Qw·Xw) governs biomass. Nitrification requires long SRT (>4 days, warm; >10 days, cold) to keep slow-growing nitrifiers from washing out — directly an application of chemostat Dcrit.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Continuous culture = open system; chemostat is the CSTR form.",
          "At steady state: μ = D (Monod self-selects substrate S*).",
          "S* = Ks·D/(μmax − D); x* = Y·(S₀ − S*).",
          "Washout when D > Dcrit = μmax·S₀/(Ks + S₀); x* → 0, S* → S₀.",
          "Cell productivity P = D·x* maximised at D* = μmax·(1 − √(Ks/(Ks+S₀))).",
          "Turbidostat: feedback on turbidity; growth near μmax.",
          "Activated sludge is the engineering equivalent: HRT=V/Q; SRT=V·X/(Qw·Xw).",
        ],
      },
    ],
    formulas: [
      {
        name: "Dilution rate",
        expression: "D = F / V",
        description: "Reciprocal of hydraulic retention time.",
      },
      {
        name: "Biomass balance",
        expression: "dx/dt = (μ − D) · x",
        description: "Growth minus washout.",
      },
      {
        name: "Substrate balance",
        expression: "dS/dt = D·(S₀ − S) − (μ·x / Y)",
        description: "Input minus consumption.",
      },
      {
        name: "Steady-state specific growth rate",
        expression: "μ = D  (steady state)",
        description: "Cells grow at the rate they are washed out.",
      },
      {
        name: "Steady-state substrate",
        expression: "S* = Ks · D / (μmax − D)",
        description: "Substrate self-selected by chemostat.",
      },
      {
        name: "Steady-state biomass",
        expression: "x* = Y · (S₀ − S*)",
        description: "Yield applied to consumed substrate.",
      },
      {
        name: "Critical dilution rate (washout)",
        expression: "Dcrit = μmax · S₀ / (Ks + S₀)",
        description: "Above this D, biomass washes out.",
      },
      {
        name: "Maximum productivity dilution rate",
        expression: "D* = μmax · (1 − √(Ks / (Ks + S₀)))",
        description: "Maximises D · x*.",
      },
    ],
    quickPoints: [
      "D = F/V; at steady state μ = D.",
      "S* = Ks·D/(μmax − D); x* = Y·(S₀ − S*).",
      "Washout when D > Dcrit = μmax·S₀/(Ks + S₀).",
      "Productivity P = D·x*; maximum at D* = μmax·(1 − √(Ks/(Ks+S₀))).",
      "Chemostat: one growth-limiting nutrient; Turbidostat: feedback on density.",
      "Activated sludge HRT = V/Q ≈ 1/D; SRT = V·X/(Qw·Xw).",
      "Nitrification needs SRT > 4 days (warm) / 10 days (cold).",
      "Dcrit approaches μmax when S₀ ≫ Ks.",
    ],
  },

  // ============================================================
  // mb-m4-t7: Effects of Environmental Factors on Growth
  // ============================================================
  {
    id: "mb-m4-t7",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Effects of Environmental Factors on Growth",
    slug: "environmental-factors-growth",
    readingTime: 8,
    summary:
      "Temperature (psychrophile-thermophile), pH, osmotic pressure, O₂ (aerobe/anaerobe), radiation effects.",
    gateTags: ["Effects of environmental factors on growth"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Microorganisms in nature experience fluctuating temperature, pH, osmotic pressure, oxygen, light and radiation. Each organism has a characteristic cardinal range: minimum, optimum, maximum — beyond which growth is impaired. Knowledge of these ranges is critical for designing biological treatment, controlling pathogens, and predicting microbial activity in soil and water. The same physical factors also form the basis of physical methods of microbial control (next topic).",
      },
      {
        type: "h2",
        text: "1. Temperature",
        id: "temperature",
      },
      {
        type: "table",
        headers: ["Group", "Min (°C)", "Optimum (°C)", "Max (°C)", "Examples"],
        rows: [
          ["Psychrophile", "≤ 0", "10–15", "~20", "Polaromonas, Psychrobacter"],
          ["Psychrotroph (facultative)", "0–5", "20–25", "30–35", "Pseudomonas fluorescens, Listeria"],
          ["Mesophile", "10–15", "25–40", "40–45", "E. coli, Salmonella, Staphylococcus"],
          ["Thermophile", "40–45", "50–65", "~70", "Bacillus stearothermophilus, Thermus aquaticus"],
          ["Hyperthermophile", "≥ 65", "80–100", "≥ 110", "Pyrococcus, Thermotoga, Aquifex"],
        ],
        caption: "Table 1 — Cardinal temperatures for microbial groups",
      },
      {
        type: "callout",
        variant: "info",
        text: "Arrhenius relation: μmax(T) = μmax(20°C)·θ^(T−20); typical θ ≈ 1.04 (heterotrophs), 1.10 (nitrifiers). Below 4 °C most mesophiles stop dividing — the basis of refrigeration. Above 60 °C, mesophilic proteins denature, membranes become too fluid.",
      },
      {
        type: "h2",
        text: "2. pH (Acidity / Alkalinity)",
        id: "pH",
      },
      {
        type: "table",
        headers: ["Group", "Optimum pH", "Examples"],
        rows: [
          ["Acidophile", "0–5", "Thiobacillus (pH ~2), Picrophilus (pH 0.7), Lactobacillus"],
          ["Neutrophile", "6–8", "Most bacteria (E. coli optimum 6.5–7.5)"],
          ["Alkaliphile", "8.5–11", "Bacillus alcalophilus, Vibrio cholerae (opt 8.0–9.0)"],
          ["Fungi", "5–6", "Yeasts & moulds (prefer slight acidity)"],
        ],
        caption: "Table 2 — pH-based microbial groups",
      },
      {
        type: "p",
        text: "Internal pH is maintained near neutral (≈7.6–7.8) even in extreme acidophiles/alkaliphiles via proton pumps. Acid tolerance is important in pickling, sourdough, and bioremediation of acid-mine drainage (where Thiobacillus ferrooxidans thrives at pH 2).",
      },
      {
        type: "h2",
        text: "3. Oxygen Requirement",
        id: "oxygen",
      },
      {
        type: "table",
        headers: ["Group", "O₂ need", "Toxicity", "Examples"],
        rows: [
          ["Obligate aerobe", "Requires O₂", "—", "Mycobacterium tuberculosis, Pseudomonas"],
          ["Facultative anaerobe", "Grows with or without O₂ (better with)", "Produces SOD + catalase", "E. coli, Staphylococcus, yeast"],
          ["Microaerophile", "Requires low O₂ (5–10%)", "Sensitive to 21% O₂", "Campylobacter, Helicobacter pylori"],
          ["Obligate anaerobe", "O₂ is toxic (kills)", "Lacks SOD/catalase", "Clostridium, methanogens"],
          ["Aerotolerant anaerobe", "Grows with or without; not killed", "Has SOD only", "Streptococcus, Lactobacillus"],
        ],
        caption: "Table 3 — Classification by oxygen requirement",
      },
      {
        type: "h3",
        text: "Reactive oxygen species (ROS) & protective enzymes",
      },
      {
        type: "ul",
        items: [
          "O₂ → superoxide (O₂⁻) → hydrogen peroxide (H₂O₂) → hydroxyl radical (·OH) — all toxic.",
          "Superoxide dismutase (SOD): O₂⁻ + 2H⁺ → H₂O₂ + O₂.",
          "Catalase: 2 H₂O₂ → 2 H₂O + O₂.",
          "Peroxidase: H₂O₂ + 2 GSH → 2 H₂O + GSSG.",
          "Obligate anaerobes lack SOD/catalase → cannot survive in O₂.",
        ],
      },
      {
        type: "h2",
        text: "4. Osmotic Pressure / Water Activity (aw)",
        id: "osmotic",
      },
      {
        type: "ul",
        items: [
          "Most bacteria require aw ≥ 0.91; fungi tolerate aw ≥ 0.70.",
          "Halotolerant (Staph. aureus tolerates 7.5% NaCl — used in Mannitol salt agar).",
          "Halophiles require NaCl (extreme halophiles like Halobacterium need 20–25% NaCl).",
          "Osmophiles tolerate high sugar (osmophilic yeasts in honey/jam).",
          "Drying, salting, sugaring are food preservation methods that lower aw.",
        ],
      },
      {
        type: "h2",
        text: "5. Radiation & Light",
        id: "radiation",
      },
      {
        type: "table",
        headers: ["Radiation", "Effect", "Application"],
        rows: [
          ["UV (260 nm)", "Pyrimidine dimers in DNA → mutation/death", "Sterilise surfaces, water disinfection (254 nm)"],
          ["Ionising (γ, X-ray)", "DNA strand breaks, ROS generation", "Sterilise medical supplies, food irradiation"],
          ["Visible (400–700 nm)", "Photosynthesis (cyanobacteria, algae)", "Primary production in aquatic systems"],
          ["Microwave / IR", "Heating", "Moist heat sterilisation"],
        ],
        caption: "Table 4 — Radiation effects on microbes",
      },
      {
        type: "callout",
        variant: "info",
        text: "Photoreactivation (light-dependent DNA repair, 300–500 nm) and nucleotide excision repair (dark repair) can reverse UV damage — this is why UV-disinfected water should be kept dark until use, or dosed above the photorepair threshold.",
      },
      {
        type: "h2",
        text: "6. Hydrostatic Pressure & Other Factors",
        id: "other",
      },
      {
        type: "ul",
        items: [
          "Barophiles (piezophiles) require high pressure (deep ocean, 100–1000 atm); grow optimally at >400 atm.",
          "Carbon dioxide: capnophiles (5–10% CO₂, e.g. Neisseria, Brucella).",
          "Heavy metals: resistant strains carry plasmid-borne resistance (e.g. mercury reductase merA).",
          "Biotic factors: antibiotics, bacteriocins, predation by protozoa/bdellovibrio.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Effect of temperature on nitrification",
        text: "Activated sludge at 20 °C achieves full nitrification with nitrifier μmax = 0.4 day⁻¹. If the wastewater temperature drops to 10 °C in winter, what is the new μmax (θ = 1.10)?\n\nμmax(10°C) = μmax(20°C) · θ^(T−20) = 0.4 · 1.10^(10−20) = 0.4 · 1.10^(−10) = 0.4 / 1.10¹⁰ = 0.4 / 2.594 = 0.154 day⁻¹.\n\nMinimum SRT for washout prevention: SRT > 1/μmax ≈ 6.5 days (at 20 °C) → 6.5 days; at 10 °C → 1/0.154 ≈ 6.5 days × 2.6 = 6.5 / 0.154 ≈ 6.5 days → 6.5 days × 2.6 = 6.5 days → SRT > 6.5 days; in practice 10–15 days to allow for endogenous decay (kd ≈ 0.05 day⁻¹), net μ = μmax − kd ≈ 0.10 day⁻¹ → SRTmin ≈ 10 days.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Cardinal temperatures: psychrophile (≤20 max), mesophile (25–40 opt), thermophile (50–65 opt), hyperthermophile (≥80 opt); (2) pH groups: acidophile, neutrophile, alkaliphile — know examples; (3) Oxygen: obligate aerobe, facultative, microaerophile, obligate anaerobe — know SOD & catalase role; (4) Arrhenius temperature correction θ ≈ 1.04 (heterotroph), 1.10 (nitrifier); (5) UV (260 nm) → pyrimidine dimers; photoreactivation repair; (6) Water activity aw: bacteria need ≥0.91, fungi ≥0.70.",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "Biological wastewater treatment design uses temperature corrections (θ = 1.04 for BOD removal, 1.10 for nitrification). Thermophilic anaerobic digesters (55 °C) operate faster (μmax × 2 vs mesophilic 35 °C) and produce more hygienic sludge, but are less stable. UV disinfection (254 nm, dose ≥40 mJ/cm² for 4-log virus inactivation) is standard for tertiary treatment. Acid-mine drainage remediation relies on acid-tolerant sulfate-reducing bacteria.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Cardinal temperatures: psychrophile (max ≤20 °C), mesophile (opt 37 °C), thermophile (opt 50–65 °C), hyperthermophile (opt ≥80 °C).",
          "pH groups: acidophile (opt ≤5), neutrophile (6–8), alkaliphile (≥9).",
          "Oxygen groups: aerobe, facultative, microaerophile, obligate anaerobe, aerotolerant.",
          "ROS defence: SOD (O₂⁻ → H₂O₂), catalase (H₂O₂ → H₂O + O₂).",
          "Halophiles (need NaCl); osmophiles (high sugar).",
          "UV 254–260 nm → pyrimidine dimers; γ-rays → DNA breaks.",
          "Temperature correction: μmax(T) = μmax(20°C)·θ^(T−20); θ = 1.04 (het), 1.10 (nitrifier).",
        ],
      },
    ],
    formulas: [
      {
        name: "Cardinal temperatures (psychrophile)",
        expression: "Topt ≤ 15 °C; Tmax ≤ 20 °C",
        description: "Cold-adapted bacteria.",
      },
      {
        name: "Cardinal temperatures (mesophile)",
        expression: "Topt = 25–40 °C",
        description: "Most pathogens and E. coli.",
      },
      {
        name: "Cardinal temperatures (thermophile)",
        expression: "Topt = 50–65 °C",
        description: "Bacillus stearothermophilus, Thermus aquaticus.",
      },
      {
        name: "Temperature correction (Arrhenius)",
        expression: "μmax(T) = μmax(20 °C) · θ^(T − 20)",
        description: "θ ≈ 1.04 (heterotrophs), 1.10 (nitrifiers).",
      },
      {
        name: "SOD reaction",
        expression: "2 O₂⁻ + 2 H⁺ → H₂O₂ + O₂",
        description: "Superoxide dismutase.",
      },
      {
        name: "Catalase reaction",
        expression: "2 H₂O₂ → 2 H₂O + O₂",
        description: "Detoxifies H₂O₂.",
      },
      {
        name: "UV disinfection dose",
        expression: "Dose = I × t  (mJ/cm²)",
        description: "Typical 40 mJ/cm² for 4-log virus inactivation.",
      },
    ],
    quickPoints: [
      "Psychrophile Tmax ≤20 °C; mesophile Topt 25–40 °C; thermophile 50–65 °C; hyperthermophile ≥80 °C.",
      "Acidophile (pH ≤5), neutrophile (6–8), alkaliphile (≥9).",
      "O₂: aerobe, facultative, microaerophile, obligate anaerobe, aerotolerant.",
      "SOD: O₂⁻ → H₂O₂; catalase: H₂O₂ → H₂O + O₂.",
      "Obligate anaerobes lack SOD/catalase — O₂ is toxic.",
      "Halophiles need NaCl; Mannitol salt 7.5% selects Staphylococcus.",
      "UV 254–260 nm → pyrimidine dimers; photoreactivation reverses.",
      "θ = 1.04 (het) and 1.10 (nitrifier) for Arrhenius temperature correction.",
    ],
  },

  // ============================================================
  // mb-m4-t8: Control of Microbes — Physical Methods
  // ============================================================
  {
    id: "mb-m4-t8",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Control of Microbes — Physical Methods",
    slug: "physical-control-microbes",
    readingTime: 9,
    summary:
      "Heat (moist/dry), pasteurization, tyndallization, radiation (UV/γ), filtration, low-temperature preservation.",
    gateTags: ["Control using physical methods"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Physical methods of microbial control use heat, radiation, filtration, or osmotic/desiccation pressure to reduce or eliminate microbial populations. They leave no chemical residue — a major advantage in food, pharmaceutical, and water treatment applications. Understanding the inactivation kinetics (D-value, Z-value) is essential for designing sterilisation processes. This topic complements the chemical methods in the next topic.",
      },
      {
        type: "definition",
        term: "Sterilisation vs disinfection",
        text: "Sterilisation = complete destruction of all viable life forms (including spores, viruses). Disinfection = reduction of pathogenic microorganisms to a level considered safe (spores may survive). Decontamination = removal or inactivation to a safe level.",
      },
      {
        type: "h2",
        text: "1. Heat — Moist",
        id: "moist-heat",
      },
      {
        type: "table",
        headers: ["Method", "Conditions", "Kills", "Use"],
        rows: [
          ["Boiling", "100 °C, 10–30 min", "Vegetative cells, some viruses", "Domestic disinfection"],
          ["Autoclaving", "121 °C, 15 psi (1.05 atm), 15 min", "Vegetative + spores", "Media, surgical instruments"],
          ["Tyndallisation", "100 °C, 30 min × 3 days (with overnight incubation)", "Vegetative + spores (after germination)", "Heat-labile media"],
          ["Pasteurisation (LTLT)", "63 °C, 30 min", "Pathogens; not spores", "Milk (batch)"],
          ["Pasteurisation (HTST)", "72 °C, 15 sec", "Coxiella, Mycobacterium, Salmonella", "Milk (continuous)"],
          ["Ultra-high temp (UHT)", "140 °C, 4 sec + aseptic pack", "Commercial sterility", "Long-life milk"],
          ["Tyndallisation alt", "100 °C × 3, 24 h gap", "Spore formers", "Sugar/gelatin media"],
        ],
        caption: "Table 1 — Moist-heat sterilisation methods",
      },
      {
        type: "p",
        text: "Moist heat is far more effective than dry heat at the same temperature because steam transfers heat rapidly via condensation and denatures proteins via hydrolysis. The autoclave at 121 °C for 15 min is the laboratory standard.",
      },
      {
        type: "h2",
        text: "2. Heat — Dry",
        id: "dry-heat",
      },
      {
        type: "table",
        headers: ["Method", "Conditions", "Use"],
        rows: [
          ["Hot-air oven", "160–170 °C, 2 h", "Glassware, metal instruments, oils (no moisture)"],
          ["Flaming", "Direct Bunsen flame", "Inoculating loop, forceps"],
          ["Incineration", "Burning to ash", "Contaminated disposables, carcasses"],
        ],
        caption: "Table 2 — Dry-heat sterilisation",
      },
      {
        type: "h2",
        text: "3. Inactivation Kinetics — D-value & Z-value",
        id: "kinetics",
      },
      {
        type: "definition",
        term: "D-value (decimal reduction time)",
        text: "Time required at a given temperature to reduce the microbial population by 90 % (i.e. one log). For example, D₁₂₁ of Geobacillus stearothermophilus spores ≈ 1.5 min — the biological indicator for autoclave validation.",
      },
      {
        type: "definition",
        term: "Z-value",
        text: "Temperature increase required to reduce D-value by 90 % (one log). Typical Z for bacterial spores ≈ 10 °C.",
      },
      {
        type: "formula",
        text: "N(t) = N₀ · 10^(−t / D)",
        caption: "Survivors after time t at a fixed temperature (D = decimal reduction time)",
      },
      {
        type: "formula",
        text: "D₂ = D₁ · 10^((T₁ − T₂) / Z)",
        caption: "D-value change with temperature; Z = temperature for 10-fold change in D",
      },
      {
        type: "formula",
        text: "F-value (F₀) = D₁₂₁ · log(N₀ / Nf)   ;   F₀ = 12 D at 121 °C is a typical sterilisation target",
        caption: "Equivalent sterilisation exposure time at 121 °C",
      },
      {
        type: "h2",
        text: "4. Pasteurisation",
        id: "pasteurisation",
      },
      {
        type: "p",
        text: "Pasteurisation reduces pathogens and spoilage organisms without sterilising. It targets non-spore-formers such as Mycobacterium tuberculosis, Salmonella, Coxiella burnetii (the most heat-resistant pathogen — basis for 72 °C / 15 sec HTST).",
      },
      {
        type: "ul",
        items: [
          "LTLT (Low-Temperature Long Time): 63 °C, 30 min (batch).",
          "HTST (High-Temperature Short Time): 72 °C, 15 sec (continuous plate heat exchanger).",
          "UHT (Ultra-High Temperature): 135–150 °C, 2–8 sec + aseptic packaging — commercial sterility.",
          "Flash pasteurisation: 71.5 °C, 15 sec for beer.",
        ],
      },
      {
        type: "h2",
        text: "5. Radiation",
        id: "radiation",
      },
      {
        type: "table",
        headers: ["Type", "Wavelength / Source", "Mechanism", "Use"],
        rows: [
          ["UV", "254 nm (mercury lamp)", "Pyrimidine dimers in DNA", "Air, water, surfaces (biosafety cabinets)"],
          ["Ionising (γ)", "Co-60 or Cs-137", "DNA strand breaks, ROS", "Medical plastics, food (spices)"],
          ["Ionising (e-beam)", "5–10 MeV electrons", "Direct DNA damage", "Mail sterilisation, food"],
          ["Microwave", "2.45 GHz", "Heat generation in water", "Moist heat via microwave"],
        ],
        caption: "Table 3 — Radiation methods",
      },
      {
        type: "callout",
        variant: "info",
        text: "UV dose for water disinfection: 16 mJ/cm² for 99% (2-log) bacterial kill; 40 mJ/cm² for 4-log virus inactivation; 16–40 mJ/cm² is the standard UV dose range for drinking water. Shadowing and turbidity reduce UV efficacy — filtration prior to UV is essential.",
      },
      {
        type: "h2",
        text: "6. Filtration",
        id: "filtration",
      },
      {
        type: "ul",
        items: [
          "Depth filters (ceramic, sintered glass, sand) — remove particles by tortuous path.",
          "Membrane filters — 0.22 μm removes bacteria; 0.45 μm for coliform enumeration; HEPA 0.3 μm for air (99.97% efficiency).",
          "HEPA filters in biosafety cabinets remove airborne microbes.",
          "Membrane filtration for water bacteriology uses 0.45 μm cellulose nitrate/acetate filters — see Module 5.",
          "Used for heat-labile liquids (antibiotics, serum, culture media with thermolabile components).",
          "Ultrafiltration (≤0.001 μm) removes viruses; nanofiltration removes divalent ions.",
        ],
      },
      {
        type: "h2",
        text: "7. Low Temperature & Desiccation",
        id: "low-temp",
      },
      {
        type: "table",
        headers: ["Method", "Effect", "Application"],
        rows: [
          ["Refrigeration (4 °C)", "Bacteriostatic (slows growth)", "Food preservation, sample storage"],
          ["Freezing (−20 °C)", "Bacteriostatic (slower); some kill by ice crystals", "Long-term storage, food"],
          ["Lyophilisation (freeze-drying)", "Suspends metabolism; preserves viability", "Culture collection (long-term)"],
          ["Desiccation (drying)", "Removes water (aw <0.6)", "Grains, dried foods, jerky"],
          ["Osmotic pressure (salt/sugar)", "Plasmolysis", "Cured meats, jams, pickles"],
        ],
        caption: "Table 4 — Low-temperature & desiccation methods",
      },
      {
        type: "example",
        title: "Worked Example — D-value calculation",
        text: "An autoclave at 121 °C reduces a spore population from 10⁶ to 10² CFU/mL in 6 min. What is D₁₂₁?\n\nD = t / log reduction = 6 / (6 − 2) = 6 / 4 = 1.5 min.\n\nSo D₁₂₁ = 1.5 min. To achieve a 12-log reduction (Salmonella, etc.), the required time = 12 × 1.5 = 18 min. The standard autoclave cycle of 15 min at 121 °C achieves ~10-log reduction.",
      },
      {
        type: "example",
        title: "Worked Example — Z-value & temperature change",
        text: "D₁₂₁ = 1.5 min for a spore. Z = 10 °C. Find D₁₂₆ and D₁₁₁.\n\nD₁₂₆ = D₁₂₁ · 10^((T₁ − T₂)/Z) = 1.5 · 10^((121 − 126)/10) = 1.5 · 10^(−0.5) = 1.5 / 3.162 = 0.474 min.\n\nD₁₁₁ = 1.5 · 10^((121 − 111)/10) = 1.5 · 10^1 = 15 min.\n\nSo 5 °C increase → D drops 3.16×; 10 °C drop → D increases 10×.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Autoclave 121 °C, 15 psi, 15 min — gold standard; (2) D-value = time for 1-log (90%) reduction; Z-value = temperature change for 1-log change in D; (3) N = N₀·10^(−t/D); (4) HTST pasteurisation 72 °C / 15 sec kills Coxiella; LTLT 63 °C / 30 min; (5) UV 254 nm causes pyrimidine dimers; 16 mJ/cm² for 2-log bacteria, 40 mJ/cm² for 4-log virus; (6) 0.22 μm filter sterilises liquids; 0.45 μm for coliform enumeration; (7) Lyophilisation for culture preservation.",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "UV disinfection of treated wastewater effluent (especially prior to discharge to recreational waters) uses low-pressure mercury lamps at 254 nm with a typical dose of 20–40 mJ/cm². Heat drying of sludge to >80 °C produces Class A biosolids (EPA 503). Pasteurisation of digester effluent at 70 °C for 30 min inactivates Ascaris eggs. Filtration (sand + membrane) provides drinking water treatment without chemical addition.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Moist heat autoclave: 121 °C, 15 psi, 15 min — kills spores.",
          "Dry heat: 160 °C, 2 h — for glass/metal.",
          "D-value = time for 1-log kill at fixed T; Z-value = ΔT for 1-log change in D.",
          "N(t) = N₀·10^(−t/D); D₁₂₁ spore ≈ 1.5 min (Geobacillus).",
          "HTST: 72 °C/15 sec; LTLT: 63 °C/30 min; UHT: 140 °C/4 sec.",
          "UV 254 nm — pyrimidine dimers; 16 mJ/cm² = 2-log bacteria; 40 mJ/cm² = 4-log virus.",
          "0.22 μm filter sterilises; 0.45 μm for coliforms; HEPA 0.3 μm (99.97%).",
          "Lyophilisation preserves cultures long-term; freezing/refrigeration is bacteriostatic.",
        ],
      },
    ],
    formulas: [
      {
        name: "Autoclave standard",
        expression: "121 °C, 15 psi (1.05 atm), 15 min",
        description: "Standard moist-heat sterilisation — kills spores.",
      },
      {
        name: "Survivor curve",
        expression: "N(t) = N₀ · 10^(−t / D)",
        description: "Log-linear death kinetics.",
      },
      {
        name: "D-value vs temperature",
        expression: "D₂ = D₁ · 10^((T₁ − T₂) / Z)",
        description: "Z = temperature change for 10-fold D change.",
      },
      {
        name: "F₀ sterilisation value",
        expression: "F₀ = D₁₂₁ · log(N₀ / Nf)",
        description: "Equivalent sterilisation time at 121 °C.",
      },
      {
        name: "UV dose",
        expression: "UV Dose = I × t  (mJ/cm²)",
        description: "Intensity × exposure time; 40 mJ/cm² typical.",
      },
      {
        name: "Membrane pore sizes",
        expression: "Sterile 0.22 μm; coliforms 0.45 μm; viruses <0.001 μm",
        description: "Filter porosity by application.",
      },
    ],
    quickPoints: [
      "Autoclave: 121 °C, 15 psi, 15 min — kills spores.",
      "Dry heat: 160 °C, 2 h — for glass/metal.",
      "D-value = time for 90% kill; Z-value = ΔT for 90% change in D.",
      "N(t) = N₀·10^(−t/D); D₁₂₁ spores ≈ 1.5 min (Geobacillus).",
      "HTST 72 °C/15 sec; LTLT 63 °C/30 min; UHT 140 °C/4 sec.",
      "UV 254 nm; 16 mJ/cm² (2-log bacteria); 40 mJ/cm² (4-log virus).",
      "0.22 μm sterilises; 0.45 μm for coliforms; HEPA 0.3 μm (99.97%).",
      "Pasteurisation target: Coxiella burnetii (most heat-resistant pathogen).",
    ],
  },

  // ============================================================
  // mb-m4-t9: Control of Microbes — Chemical Methods
  // ============================================================
  {
    id: "mb-m4-t9",
    moduleId: "mb-m4",
    subjectId: "microbiology",
    title: "Control of Microbes — Chemical Methods",
    slug: "chemical-control-microbes",
    readingTime: 9,
    summary:
      "Disinfectants (phenols, alcohols, halogens, aldehydes), D-value, Z-value, CT concept, modes of action.",
    gateTags: ["Control using chemical methods"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Chemical agents (disinfectants, antiseptics, sterilants, preservatives) reduce microbial load by inactivating essential cell components — membranes, proteins, nucleic acids. Unlike physical methods, chemical agents leave residues that may be toxic to humans or the environment, so choosing the right agent and concentration for the right application is critical. The effectiveness of a disinfectant is quantified by the CT value (concentration × time), an idea also used in water treatment (chlorination, ozone, UV).",
      },
      {
        type: "definition",
        term: "Disinfectant vs antiseptic",
        text: "Disinfectants are chemicals applied to inanimate objects/surfaces (stronger, often toxic). Antiseptics are chemicals applied to living tissue (milder). Sanitisers reduce microbial load to safe levels (food contact). Sterilants destroy all life including spores (e.g. ethylene oxide, glutaraldehyde 2%).",
      },
      {
        type: "h2",
        text: "Classes of Disinfectants",
        id: "classes",
      },
      {
        type: "table",
        headers: ["Class", "Examples", "Mode of action", "Use"],
        rows: [
          ["Phenolics", "Phenol, cresol, Lysol, hexachlorophene", "Disrupt membrane, denature proteins", "Surfaces, soaps"],
          ["Alcohols", "Ethanol 70%, isopropanol", "Denature proteins & dissolve lipids", "Skin antiseptic, lab surfaces"],
          ["Halogens", "Chlorine (NaOCl, HOCl), iodine, chloramine", "Oxidise –SH groups, halogenate proteins", "Water disinfection, wounds"],
          ["Aldehydes", "Formaldehyde (37% formalin), glutaraldehyde 2%", "Cross-link proteins & nucleic acids (alkylate)", "Sterilisation of equipment"],
          ["Heavy metals", "HgCl₂, silver nitrate, copper salts", "Bind –SH; precipitate proteins", "Antiseptic (Ag), algicide (Cu)"],
          ["Quaternary ammonium compounds (QAC)", "Benzalkonium chloride, CPC", "Disrupt membrane (cationic surfactant)", "Floor disinfectants"],
          ["Oxidising agents", "H₂O₂ (3–6%), peracetic acid, ozone, KMnO₄", "Generate ROS; oxidise biomolecules", "Wounds, water, food"],
          ["Dyes", "Crystal violet, acriflavine", "Bind DNA; intercalate", "Selective media, antiseptic"],
          ["Alkylating agents", "Ethylene oxide (EtO), β-propiolactone", "Alkylate –SH, –NH₂, –COOH", "Sterilise heat-sensitive plastics"],
          ["Acids/alkalis", "Sorbic/benzoic acid; NaOH, NH₄OH", "Lower/raise pH beyond tolerance", "Food preservatives"],
        ],
        caption: "Table 1 — Major classes of chemical antimicrobial agents",
      },
      {
        type: "h2",
        text: "Mode of Action — Detailed",
        id: "mechanism",
      },
      {
        type: "ul",
        items: [
          "Membrane disruption — phenols, QAC, alcohols: release intracellular contents, dissipate PMF.",
          "Protein denaturation — acids, alcohols, heat: hydrogen & ionic bonds broken; loss of tertiary structure.",
          "Protein cross-linking — aldehydes (formaldehyde, glutaraldehyde): form methylene bridges between –NH₂ groups; kill spores at high concentration & long exposure.",
          "Oxidation — halogens, H₂O₂, ozone: attack –SH groups in enzymes; oxidise lipids (peroxidation), DNA.",
          "Alkylation — ethylene oxide, β-propiolactone: replace labile H with alkyl groups; mutagenic to DNA.",
          "Nucleic acid binding — dyes (crystal violet, acriflavine): intercalate, prevent replication.",
        ],
      },
      {
        type: "h2",
        text: "Factors Affecting Disinfectant Efficacy",
        id: "factors",
      },
      {
        type: "ul",
        items: [
          "Concentration (C) and contact time (t) — combined in CT value.",
          "Temperature — higher T → faster kill (Q₁₀ ≈ 2–3 for disinfectant reactions).",
          "pH — chlorine (HOCl) is most effective at pH 6–7.5; phenols work better at acidic pH.",
          "Nature of microorganism — Gram+ more susceptible (no outer membrane); spores & mycobacteria resist.",
          "Presence of organic matter — proteins bind/inactivate disinfectants (hence pre-cleaning of surfaces).",
          "Water hardness — Ca²⁺/Mg²⁺ reduce efficacy of QAC and soaps.",
        ],
      },
      {
        type: "h2",
        text: "Chlorine Chemistry in Water Treatment",
        id: "chlorine",
      },
      {
        type: "p",
        text: "Chlorine is the most widely used disinfectant for drinking water. At pH 7, added chlorine exists mainly as HOCl (hypochlorous acid) and OCl⁻ (hypochlorite ion); HOCl is 80–100× more potent than OCl⁻. Below pH 6, almost all is HOCl; above pH 9, almost all is OCl⁻. The equilibrium pKa is 7.5.",
      },
      {
        type: "formula",
        text: "HOCl ⇌ H⁺ + OCl⁻    pKa = 7.5  (at 25 °C)",
        caption: "HOCl (more potent) ↔ OCl⁻ (less potent)",
      },
      {
        type: "formula",
        text: "CT = C × t   (mg·min/L)",
        caption: "Disinfection effectiveness = concentration × contact time",
      },
      {
        type: "formula",
        text: "Chick's law: N(t) = N₀ · e^(−k·t)    ;    Watson's relation: CT = constant for given log reduction",
        caption: "Chick–Watson model: log kill is proportional to CT",
      },
      {
        type: "table",
        headers: ["Disinfectant", "CT (mg·min/L) for 99% (2-log) kill", "Notes"],
        rows: [
          ["Free chlorine (HOCl)", "~5 at pH 6, 20 °C", "Effective against bacteria, viruses; weak vs Cryptosporidium"],
          ["Chloramine (combined)", "~100–500", "Weaker; long residual; less DBP"],
          ["Chlorine dioxide", "~2–5", "Strong; effective vs Giardia, Crypto"],
          ["Ozone", "~0.5–2", "Strongest; no residual; inactivates Crypto"],
          ["UV", "16 mJ/cm² for 2-log bacteria", "No chemical residual"],
        ],
        caption: "Table 2 — CT values for 99% inactivation (EPA, indicative)",
      },
      {
        type: "h2",
        text: "Disinfection By-products (DBPs)",
        id: "dbp",
      },
      {
        type: "ul",
        items: [
          "Trihalomethanes (THMs — CHCl₃, CHBrCl₂, CHBr₂Cl, CHBr₃) — regulated ≤80 μg/L (WHO 300).",
          "Haloacetic acids (HAA5 — MCA, DCA, TCA, MBA, DBA) — regulated ≤60 μg/L.",
          "Chlorite (ClO₂⁻) — from ClO₂ use; regulated ≤1 mg/L.",
          "Bromate (BrO₃⁻) — from ozonation of Br⁻-containing water; regulated ≤10 μg/L.",
          "NDMA (N-nitrosodimethylamine) — emerging; chloramination of N-containing organic matter.",
        ],
      },
      {
        type: "h2",
        text: "Efficacy Testing",
        id: "testing",
      },
      {
        type: "ul",
        items: [
          "Phenol coefficient (Rideal–Walker) — ratio of dilution of test disinfectant vs phenol giving same kill in 7.5 min; >1 = more potent.",
          "Use-dilution test (AOAC) — stainless steel carriers inoculated with Salmonella or Staph; efficacy measured by survival.",
          "In-use test — sample from used disinfectant in hospital; check for contamination.",
          "Time-kill assay — log CFU vs time at fixed concentration.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — CT for water disinfection",
        text: "Drinking water requires 4-log virus inactivation. Free chlorine at 1.0 mg/L achieves 4-log virus kill at CT = 6 mg·min/L (pH 6–8, 5 °C). What contact time is required?\n\nt = CT / C = 6 / 1.0 = 6 min.\n\nFor Giardia cysts (more resistant) at 5 °C, CT = 200 mg·min/L → t = 200 min. So a clearwell with t₁₀ = 30 min at 1 mg/L (CT = 30 mg·min/L) achieves virus but not Giardia kill → use chloramine (longer residual) or UV backup.",
      },
      {
        type: "example",
        title: "Worked Example — Phenol coefficient",
        text: "Phenol dilution 1:90 kills S. typhi in 7.5 min; test disinfectant X dilution 1:450 kills S. typhi in 7.5 min. Phenol coefficient = 450/90 = 5.0. So disinfectant X is 5× more potent than phenol against S. typhi.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Major classes of disinfectants & their mode of action (membrane disrupt vs oxidise vs alkylate vs cross-link); (2) CT = C × t (mg·min/L) for water disinfection — Chick–Watson; (3) HOCl ⇌ OCl⁻ at pKa 7.5 — HOCl more potent at low pH; (4) Free Cl₂ CT ≈ 5 (virus), 200 (Giardia); ozone CT ≈ 1; UV = 40 mJ/cm²; (5) DBPs: THM ≤80, HAA5 ≤60 μg/L; (6) Aldehydes (glutaraldehyde 2%) are sporicidal; ethylene oxide is a sterilant; (7) 70% ethanol is optimal (100% dehydrates without penetrating).",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "Drinking water treatment uses chlorine (gas or sodium hypochlorite), chloramine (for distribution residual), chlorine dioxide, ozone, or UV depending on raw water quality and treatment goals. Wastewater chlorination prior to discharge controls pathogens but is being replaced by UV to avoid chlorinated DBPs in receiving waters. Sludge can be lime-stabilised (pH >12 for 2 h) to inactivate pathogens. Hospital and laboratory disinfection uses QAC, phenolics, and 70% ethanol for surfaces; glutaraldehyde for endoscopes.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Disinfectant (inanimate) vs antiseptic (tissue) vs sterilant (kills spores).",
          "Mode of action: membrane disrupt (phenol/QAC/alcohol), oxidise (Cl/H₂O₂/ozone), cross-link (aldehyde), alkylate (EtO).",
          "CT = C × t; Chick's law N(t) = N₀·e^(−k·t); Watson CT = constant for log reduction.",
          "Chlorine: HOCl ⇌ OCl⁻ at pKa 7.5; HOCl is 80–100× more potent.",
          "Free Cl₂ CT (mg·min/L): virus ~6, Giardia ~200 (5 °C); ozone ~1; UV 16 mJ/cm².",
          "DBPs: THM ≤80 μg/L, HAA5 ≤60 μg/L, bromate ≤10 μg/L, chlorite ≤1 mg/L.",
          "70% ethanol optimal; 2% glutaraldehyde is sporicidal; EtO is a sterilant.",
          "Phenol coefficient = disinfectant dilution / phenol dilution for same kill in 7.5 min.",
        ],
      },
    ],
    formulas: [
      {
        name: "CT value (Chick–Watson)",
        expression: "CT = C × t   (mg·min/L)",
        description: "Disinfection effectiveness = concentration × time.",
      },
      {
        name: "Chick's law",
        expression: "N(t) = N₀ · e^(−k · t)",
        description: "First-order kill kinetics.",
      },
      {
        name: "Hypochlorous acid equilibrium",
        expression: "HOCl ⇌ H⁺ + OCl⁻    (pKa = 7.5)",
        description: "HOCl is more potent disinfectant.",
      },
      {
        name: "Disinfectant survivor curve",
        expression: "N(t) = N₀ · 10^(−t / D)",
        description: "Same D-value concept as heat kill.",
      },
      {
        name: "Phenol coefficient",
        expression: "PC = (dilution of test) / (dilution of phenol) for same kill in 7.5 min",
        description: "Rideal–Walker test.",
      },
      {
        name: "DBP limits (drinking water)",
        expression: "THM ≤80 μg/L; HAA5 ≤60 μg/L; BrO₃⁻ ≤10 μg/L",
        description: "Regulated DBPs.",
      },
    ],
    quickPoints: [
      "Disinfectant = inanimate; antiseptic = tissue; sterilant = sporicidal.",
      "Modes: membrane disrupt (phenol/QAC), oxidise (Cl/ozone), cross-link (aldehyde), alkylate (EtO).",
      "CT = C × t; Chick's N = N₀·e^(−k·t).",
      "HOCl ⇌ OCl⁻ at pKa 7.5; HOCl is 80–100× more potent.",
      "Free Cl₂ CT: virus 6, Giardia 200 mg·min/L; ozone ~1; UV 40 mJ/cm².",
      "THM ≤80 μg/L; HAA5 ≤60; bromate ≤10; chlorite ≤1 mg/L.",
      "70% ethanol optimal; 2% glutaraldehyde = sporicidal; EtO = sterilant.",
      "Phenol coefficient compares potency vs phenol (Rideal–Walker).",
    ],
  },
];
