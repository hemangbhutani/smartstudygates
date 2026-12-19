because particulates clog the membrane. MPN is also used in food microbiology (e.g. Salmonella detection in milk). Modern chromogenic substrates (Colilert) combine presumptive + confirmed in 18 h.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "MPN = statistical estimate of viable coliforms per 100 mL (Poisson).",
          "Three steps: Presumptive (LTB) → Confirmed (BGLB) → Completed (EMB + Gram stain).",
          "Faecal coliform confirmation: EC broth at 44.5 ± 0.2 °C → gas = positive.",
          "Standard 15-tube (5×3) format with 10/1/0.1 mL inocula.",
          "MPN table combos: 5-3-1 → 110 MPN/100 mL; 5-2-1 → 70 MPN/100 mL.",
          "Thomas equation: MPN/100 ≈ (P × 100)/√(N × Vt) for non-standard volumes.",
          "Volume scaling: 100/10/1 mL → MPN ÷ 10; 1/0.1/0.01 mL → MPN × 10.",
          "MPN preferred for turbid / low-density / particulate-rich samples; wide CI.",
        ],
      },
    ],
    formulas: [
      {
        name: "MPN normalisation",
        expression: "MPN/100 mL = (MPN index × 100) / (V₁ + V₂ + V₃)",
        description: "Convert MPN table value to per-100-mL basis.",
      },
      {
        name: "Thomas equation",
        expression: "MPN/100 mL ≈ (P × 100) / √(N × Vt)",
        description: "Approximate MPN; P = positive tubes, N = tubes per dilution, Vt = total volume of positive tubes.",
      },
      {
        name: "Poisson probability of positive tube",
        expression: "P(+) = 1 − e^(−λ·v)",
        description: "Statistical basis of MPN.",
      },
      {
        name: "Binomial for k of n positives",
        expression: "P(k|n) = C(n,k) · [1 − e^(−λv)]ᵏ · [e^(−λv)]^(n−k)",
        description: "Probability of observing k positives in n tubes.",
      },
      {
        name: "Volume scaling",
        expression: "10× volumes → MPN ÷ 10; 0.1× volumes → MPN × 10",
        description: "Adjusting for non-standard inocula volumes.",
      },
      {
        name: "Faecal coliform temperature",
        expression: "T = 44.5 ± 0.2 °C (EC broth)",
        description: "Selective temperature for faecal coliform confirmation.",
      },
    ],
    quickPoints: [
      "MPN = statistical estimate (Poisson) of coliforms per 100 mL.",
      "3 steps: Presumptive (LTB) → Confirmed (BGLB) → Completed (EMB + Gram).",
      "Faecal coliform: EC broth at 44.5 ± 0.2 °C.",
      "Standard 5×3 (15-tube) format with 10/1/0.1 mL.",
      "Combos: 5-3-1 → 110; 5-2-1 → 70 MPN/100 mL.",
      "Thomas eqn: MPN/100 ≈ (P × 100)/√(N × Vt).",
      "Volume scaling: 100/10/1 mL → MPN ÷ 10; 1/0.1/0.01 mL → MPN × 10.",
      "MPN preferred for turbid/particulate samples; MF gives direct count.",
    ],
  },

  // ============================================================
  // mb-m5-t4: Membrane Filtration Technique
  // ============================================================
  {
    id: "mb-m5-t4",
    moduleId: "mb-m5",
    subjectId: "microbiology",
    title: "Membrane Filtration Technique",
    slug: "membrane-filtration-technique",
    readingTime: 8,
    summary:
      "MF principle, 0.45 μm filter, m-Endo agar, MF calculations (CFU/100 mL), comparison with MPN.",
    gateTags: ["Membrane filtration techniques"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "The Membrane Filtration (MF) technique is a direct enumeration method in which a known volume of sample is filtered through a sterile membrane (typically 0.45 μm pore size), and the membrane is then placed on a selective agar medium. After incubation, characteristic colonies are counted and reported as CFU/100 mL. MF is the standard method for routine drinking water monitoring — faster, cheaper, and more reproducible than MPN.",
      },
      {
        type: "definition",
        term: "Membrane filtration (MF)",
        text: "A direct plating method in which a measured volume of water is drawn through a 0.45 μm membrane filter that retains bacteria; the filter is placed on a selective agar medium and incubated, and resulting colonies are counted.",
      },
      {
        type: "h2",
        text: "Principle",
        id: "principle",
      },
      {
        type: "ul",
        items: [
          "Cellulose nitrate or cellulose acetate membrane with pore size 0.45 μm — retains bacteria (>0.5 μm typically) but lets water pass.",
          "Effective filtration area ≈ 9.6 cm² for standard 47 mm diameter disc.",
          "Filters can be sterilised by autoclaving (121 °C, 15 min) or pre-sterilised.",
          "After filtration, membrane is placed on absorbent pad soaked with selective broth OR directly on agar plate (m-Endo for total coliforms, m-FC for faecal coliforms, m-Enterococcus for enterococci).",
          "Incubation: 35 ± 0.5 °C × 22–24 h (total coliforms) or 44.5 ± 0.2 °C × 22–24 h (faecal coliforms).",
          "Count sheen-producing colonies (metallic green-gold on m-Endo) → coliforms.",
        ],
      },
      {
        type: "h2",
        text: "Procedure",
        id: "procedure",
      },
      {
        type: "steps",
        title: "MF procedure (APHA 9222)",
        steps: [
          {
            label: "Step 1 — Sample preparation",
            detail: "If sample has high bacterial density (e.g. raw wastewater), dilute with sterile buffered water (1:10, 1:100, etc.). If low density (drinking water), filter 100 mL directly. Add sterile dilution water (~30 mL) to filtration funnel before adding sample to ensure even distribution.",
          },
          {
            label: "Step 2 — Filtration",
            detail: "Place sterile 0.45 μm cellulose membrane (47 mm) on filter base, attach funnel. Pour sample + dilution water, apply vacuum (~25 kPa / 0.25 atm). Rinse funnel walls 3× with 20–30 mL sterile dilution water.",
          },
          {
            label: "Step 3 — Transfer to medium",
            detail: "Aseptically lift membrane with sterile forceps, roll onto pre-soaked pad in sterile petri dish (or directly onto agar plate — m-Endo LES for total coliforms; m-FC agar for faecal coliforms). Ensure no air bubbles between membrane and agar.",
          },
          {
            label: "Step 4 — Incubation",
            detail: "Total coliforms: 35 ± 0.5 °C × 22–24 h (invert plates, humid chamber). Faecal coliforms: 44.5 ± 0.2 °C × 22–24 h (water bath or incubator — m-FC plates must be sealed with waterproof tape or submerged in water bath).",
          },
          {
            label: "Step 5 — Counting",
            detail: "Count colonies under 10–15× magnification: total coliforms = pink to dark red colonies with green metallic sheen on m-Endo. Faecal coliforms = blue colonies on m-FC. Use Quebec colony counter or magnifying lens.",
          },
          {
            label: "Step 6 — Confirmation (if needed)",
            detail: "Pick typical colonies; inoculate LTB (gas = coliform), BGLB (confirm), and EC broth at 44.5 °C (faecal coliform). For E. coli confirmation: streak on Nutrient agar + IMViC tests.",
          },
        ],
      },
      {
        type: "h2",
        text: "Count Calculation — CFU/100 mL",
        id: "calculation",
      },
      {
        type: "formula",
        text: "CFU/100 mL = (colony count × 100) / sample volume filtered (mL)",
        caption: "Standard CFU/100 mL calculation",
      },
      {
        type: "formula",
        text: "If dilution d applied: CFU/100 mL = (colony count × 100) / (V × d)",
        caption: "Adjusted for sample dilution",
      },
      {
        type: "p",
        text: "Only counts from filters with 20–80 coliform colonies (or 20–200 total colonies) are considered statistically reliable. Too few (<20) gives poor precision; too many (>80) leads to colony crowding and undercounting. Multiple dilutions ensure one filter falls in the valid range.",
      },
      {
        type: "h2",
        text: "Worked Examples",
        id: "examples",
      },
      {
        type: "example",
        title: "Example 1 — Drinking water MF",
        text: "100 mL of finished drinking water is filtered; 7 coliform colonies grow on m-Endo at 35 °C/24 h.\n\nCFU/100 mL = (7 × 100) / 100 = 7 CFU/100 mL.\n\nThis exceeds the IS 10500 acceptable limit (0 / 100 mL) but is within the cause-for-rejection limit; investigate the source.",
      },
      {
        type: "example",
        title: "Example 2 — Dilution in raw wastewater",
        text: "Wastewater is diluted 1:1000 (d = 0.001). 50 mL of diluted sample is filtered → 45 colonies on m-Endo.\n\nActual CFU/100 mL = (45 × 100) / (50 × 0.001) = 4500 / 0.05 = 90,000 CFU/100 mL.\n\nSince 45 colonies is within the valid range (20–80), this count is statistically reliable.",
      },
      {
        type: "example",
        title: "Example 3 — Multiple dilution volumes",
        text: "A water sample is tested with 3 volumes: 100 mL, 10 mL, 1 mL → counts of 8, 1, 0 coliform colonies respectively.\n\nUse the 100 mL filter: CFU/100 mL = (8 × 100)/100 = 8 CFU/100 mL.\n\nNote: if 100 mL filter gives 0 colonies, report as '<1 CFU/100 mL' (the detection limit for that volume). If 10 mL filter has 2 colonies: (2 × 100)/10 = 20 CFU/100 mL.",
      },
      {
        type: "h2",
        text: "Media for Different Target Organisms",
        id: "media",
      },
      {
        type: "table",
        headers: ["Medium", "Target", "Temperature", "Colony appearance"],
        rows: [
          ["m-Endo agar (LES)", "Total coliforms", "35 ± 0.5 °C, 22–24 h", "Pink-dark red with green metallic sheen"],
          ["m-FC agar", "Faecal coliforms", "44.5 ± 0.2 °C, 22–24 h", "Blue colonies (acid from lactose + aniline blue dye)"],
          ["m-Enterococcus agar", "Enterococci", "35 ± 0.5 °C, 44–48 h", "Light to dark red colonies"],
          ["m-EI agar (EPA 1600)", "Enterococci", "41 ± 0.5 °C, 24 h", "Blue haloes (β-glucosidase)"],
          ["m-TEC agar", "E. coli", "44.5 °C, 24 h", "Yellow after urease substrate"],
          ["MI agar (Colilert-like)", "Total coliforms + E. coli", "35 °C, 24 h", "Total coliforms fluorescent (β-gal); E. coli fluorescent + blue"],
          ["Chromocult", "Total coliforms + E. coli", "37 °C, 24 h", "Pink/red total coliforms; dark blue E. coli"],
        ],
        caption: "Table 1 — Membrane filtration media for indicator organisms",
      },
      {
        type: "h2",
        text: "MF vs MPN — Comparison",
        id: "comparison",
      },
      {
        type: "table",
        headers: ["Feature", "Membrane Filtration (MF)", "MPN (Multiple Tube)"],
        rows: [
          ["Result type", "Direct count (CFU/100 mL)", "Statistical estimate (MPN/100 mL)"],
          ["Time", "24 h", "48–96 h (3-step)"],
          ["Precision", "High (narrow CI)", "Low (wide CI ~±0.5 log)"],
          ["Labour", "Low", "High (many tubes)"],
          ["Glassware", "Minimal", "Many tubes, Durham tubes"],
          ["Detection limit", "~1 CFU/100 mL (100 mL filtered)", "~2 MPN/100 mL (5×3 format)"],
          ["Best for", "Clean water, low turbidity", "Turbid samples, low densities, samples with particulates"],
          ["Sample volume", "Up to 100 mL standard", "10/1/0.1 mL standard"],
          ["Recovery of injured bacteria", "Lower (stresses from filtration + selective medium)", "Higher (recovery in non-selective broth)"],
          ["Reproducibility", "High", "Lower"],
          ["Standard ref", "APHA 9222 / IS 15185", "APHA 9221 / IS 1622"],
        ],
        caption: "Table 2 — Comparison of MF and MPN methods for coliform enumeration",
      },
      {
        type: "callout",
        variant: "warning",
        text: "MF is unreliable for: (1) Turbid samples — particulates clog membrane and shield bacteria; (2) Waters with high non-coliform background (>200 CFU/100 mL) — non-coliforms overgrow and obscure coliforms; (3) Waters with injured coliforms — selective medium kills them. In these cases, use MPN or chromogenic substrates (Colilert).",
      },
      {
        type: "h2",
        text: "Quality Control",
        id: "qc",
      },
      {
        type: "ul",
        items: [
          "Sterility control: filter 100 mL of sterile dilution water, incubate → should give 0 colonies (verifies sterility of equipment and media).",
          "Positive control: filter known culture of E. coli (ATCC 11775) and Enterococcus faecalis → expected colony morphology.",
          "Negative control: filter Pseudomonas aeruginosa (ATCC 27853) → no sheen on m-Endo.",
          "Verification: pick 10% of typical colonies for confirmation (BGLB broth, EC broth at 44.5 °C).",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) MF: 0.45 μm cellulose acetate/nitrate membrane (47 mm diameter); (2) m-Endo agar at 35 °C → total coliforms with green metallic sheen; m-FC agar at 44.5 °C → blue faecal coliforms; (3) Calculation: CFU/100 mL = (count × 100)/volume filtered (mL); (4) Valid count range: 20–80 coliform colonies per filter; (5) MF vs MPN — MF faster (24 h), direct count, narrow CI; MPN slower (48–96 h), statistical, wider CI; (6) MF not suitable for turbid samples — use MPN; (7) Detection limit: 1 CFU/100 mL (100 mL sample).",
      },
      {
        type: "h2",
        text: "Environmental Application",
        id: "application",
      },
      {
        type: "p",
        text: "The MF method (IS 15185:2002 in India; APHA 9222B in the US) is the standard for routine drinking water monitoring because of its simplicity, low cost, and ability to test larger volumes (100 mL standard). Treated drinking water should give 0 CFU/100 mL (IS 10500). For bathing beaches, MI agar detects enterococci (marine water) and E. coli (fresh water). For wastewater effluents, MF works well after final chlorination where bacterial densities are 10–500 CFU/100 mL. Tertiary treatment with UV further reduces counts.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "MF: 0.45 μm membrane filter (47 mm); retains bacteria; sample passes through.",
          "m-Endo at 35 °C → total coliforms (green metallic sheen).",
          "m-FC at 44.5 °C → faecal coliforms (blue colonies).",
          "CFU/100 mL = (colony count × 100) / sample volume (mL).",
          "Valid count range: 20–80 coliform colonies per filter.",
          "MF: faster (24 h), direct count, narrow CI; MPN: slower (48–96 h), statistical, wider CI.",
          "MF NOT suitable for turbid water, high non-coliform background, or injured bacteria.",
          "Detection limit: 1 CFU/100 mL (100 mL filtered).",
        ],
      },
    ],
    formulas: [
      {
        name: "CFU/100 mL calculation",
        expression: "CFU/100 mL = (colony count × 100) / sample volume (mL)",
        description: "Standard MF calculation.",
      },
      {
        name: "CFU with dilution",
        expression: "CFU/100 mL = (colony count × 100) / (V × d)",
        description: "Adjusted for sample dilution d.",
      },
      {
        name: "Filter pore size",
        expression: "0.45 μm (cellulose acetate/nitrate, 47 mm)",
        description: "Standard MF membrane specifications.",
      },
      {
        name: "m-Endo incubation",
        expression: "35 ± 0.5 °C × 22–24 h (total coliforms)",
        description: "Conditions for total coliform enumeration by MF.",
      },
      {
        name: "m-FC incubation",
        expression: "44.5 ± 0.2 °C × 22–24 h (faecal coliforms)",
        description: "Conditions for faecal coliform enumeration by MF.",
      },
      {
        name: "Valid count range",
        expression: "20–80 coliform colonies per filter",
        description: "Statistical reliability range for MF.",
      },
      {
        name: "Detection limit",
        expression: "1 CFU / 100 mL (filtering 100 mL)",
        description: "Minimum detection limit for MF in drinking water.",
      },
    ],
    quickPoints: [
      "MF: 0.45 μm cellulose membrane, 47 mm; retains bacteria.",
      "m-Endo at 35 °C → total coliforms (metallic green sheen).",
      "m-FC at 44.5 °C → faecal coliforms (blue colonies).",
      "CFU/100 mL = (count × 100) / volume filtered (mL).",
      "Valid count: 20–80 coliform colonies per filter.",
      "MF: 24 h, direct count, narrow CI — faster than MPN.",
      "MPN: 48–96 h, statistical, wider CI (±0.5 log).",
      "MF unsuitable for turbid/particulate samples — use MPN.",
    ],
  },
];
