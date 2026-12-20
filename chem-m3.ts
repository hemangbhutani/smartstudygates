import type { Topic } from "@/lib/types";

export const chemM3: Topic[] = [
  // ===========================================================
  // chem-m3-t1 — Soil Organic Matter
  // ===========================================================
  {
    id: "chem-m3-t1",
    moduleId: "chem-m3",
    subjectId: "chemistry",
    title: "Soil Organic Matter",
    slug: "soil-organic-matter",
    readingTime: 7,
    summary:
      "Composition of soil organic matter, humus formation, humic/fulvic/humin fractions, C:N ratio, decomposition processes, role in nutrient retention and pollutant sorption.",
    gateTags: ["Organic matter"],
    content: [
      { type: "h2", text: "What is Soil Organic Matter (SOM)?", id: "intro" },
      {
        type: "p",
        text: "Soil organic matter (SOM) is the organic fraction of soil — plant, animal and microbial residues in various stages of decomposition. Although SOM typically constitutes only 1–6% of soil mass by weight, it controls 60–80% of soil's cation exchange capacity, water-holding capacity, aggregation and pollutant binding. SOM consists of: (i) fresh residues (10-20%), (ii) active fraction (decomposing, 30-50%), and (iii) humus (stable, 60-70%).",
      },
      {
        type: "definition",
        term: "Humus",
        text: "The dark, amorphous, stable end-product of microbial decomposition of plant and animal residues — a complex mixture of high-molecular-weight organic acids (humic acid, fulvic acid, humin) rich in aromatic rings, carboxyl (–COOH) and phenolic –OH groups.",
      },
      { type: "h2", text: "Fractions of Humus", id: "humus-fractions" },
      {
        type: "p",
        text: "Humus is operationally separated by solubility in acid and base into three fractions:",
      },
      {
        type: "table",
        headers: ["Fraction", "Solubility", "MW (Da)", "Colour", "Properties"],
        rows: [
          ["Fulvic acid", "Soluble in acid AND base", "1,000-10,000", "Yellow-brown", "Lowest MW, most oxygenated, soluble at all pH → most mobile"],
          ["Humic acid", "Soluble in base, precipitates in acid (pH < 2)", "10,000-100,000", "Dark brown-black", "High MW, predominant in soils; dominant sorbent"],
          ["Humin", "Insoluble in acid AND base", "100,000+", "Black", "Highest MW, most stable; bound to clay minerals"],
        ],
        caption: "Three humus fractions by solubility",
      },
      {
        type: "p",
        text: "Fulvic acids are smaller, more oxygenated and more soluble — hence more mobile in soil profiles. Humic acids are the most environmentally significant fraction in topsoil. Humin is so stable (residence time 100s-1000s of years) that it is the long-term carbon sink.",
      },
      { type: "h2", text: "C:N Ratio", id: "cn-ratio" },
      {
        type: "p",
        text: "The carbon-to-nitrogen (C:N) ratio of organic matter controls the rate of decomposition and N mineralisation. Soil microbes need ~8 C for energy and ~1 C for synthesis (C:N ≈ 8:1 in microbial biomass). When residues have C:N > 30:1, microbes immobilise soil N (decomposition slows); when C:N < 20:1, N is mineralised and released as NH₄⁺.",
      },
      {
        type: "formula",
        text: "C:N ratio = (mass of organic C) / (mass of total N)",
        caption: "Mass ratio in soil or residue",
      },
      {
        type: "table",
        headers: ["Material", "C:N Ratio", "Decomposition Effect"],
        rows: [
          ["Microbial biomass", "~8:1", "Reference"],
          ["Soil humus (stable)", "10:1", "Slow release; high N"],
          ["Alfalfa hay", "13:1", "Rapid mineralisation"],
          ["Cow manure", "20:1", "Balanced"],
          ["Wheat straw", "80:1", "N immobilisation"],
          ["Sawdust", "400:1", "Strong N immobilisation — add N to compost"],
          ["Newspaper", "800:1", "Very high — needs extra N"],
        ],
        caption: "C:N ratios and decomposition behaviour",
      },
      { type: "h2", text: "Decomposition Process", id: "decomposition" },
      {
        type: "steps",
        title: "Stages of Decomposition",
        steps: [
          { label: "Leaching", detail: "Soluble sugars, amino acids, minerals washed out by water" },
          { label: "Fragmentation", detail: "Physical breakdown by soil fauna (earthworms, termites, mites)" },
          { label: "Primary decomposition", detail: "Fungi & bacteria attack cellulose, hemicellulose, proteins (weeks-months)" },
          { label: "Secondary decomposition", detail: "Lignin, waxes, resins broken down slowly by specialised fungi (months-years)" },
          { label: "Humification", detail: "Microbial re-synthesis → complex aromatic humus polymers (years)" },
          { label: "Mineralisation", detail: "Final breakdown of humus to CO₂, H₂O, NH₄⁺, PO₄³⁻ (decades-centuries)" },
        ],
      },
      { type: "h2", text: "Functions of SOM", id: "functions" },
      {
        type: "ul",
        items: [
          "Improves soil structure (aggregate stability, aeration, water infiltration)",
          "Holds 20× its weight in water — drought resistance",
          "Provides CEC (60-80% of total CEC in tropical soils): 150-300 cmol(+)/kg for humus vs 30-100 for clays",
          "Slow release of N, P, S through mineralisation",
          "Buffers soil pH (humic acids have pKa 4-5; pH buffering in acid soils)",
          "Chelates micronutrients (Fe, Zn, Cu, Mn) preventing precipitation",
          "Binds non-polar organic pollutants ( pesticides, PAHs) via partitioning — K_oc ~ 0.41·K_ow",
          "Binds heavy metals via –COOH, –OH, –NH₂ groups — immobilises Pb, Cd, Cu",
          "Source of food and energy for soil biota (microbes, earthworms)",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE: Humus CEC is 150–300 cmol(+)/kg — much higher than even vermiculite (100-150) or smectite (80-100). This is why SOM is the dominant CEC source in highly weathered tropical Oxisols/Ultisols (low-CEC clays).",
      },
      { type: "h2", text: "SOM and Pollutant Binding", id: "pollutant-binding" },
      {
        type: "p",
        text: "SOM is the dominant sorbent for non-polar organic pollutants (pesticides, PAHs) in soil. The soil-water distribution coefficient K_d = K_oc × f_oc, where f_oc is the fraction organic carbon and K_oc is the organic-carbon partition coefficient (Karickhoff: K_oc ≈ 0.41 K_ow). When f_oc > 0.001 (0.1%), SOM controls sorption; below this, clay mineral surfaces dominate.",
      },
      {
        type: "formula",
        text: "K_d = K_oc × f_oc    ;    K_oc ≈ 0.41 × K_ow (Karickhoff)",
        caption: "Soil-water partitioning for hydrophobic organics",
      },
      { type: "h2", text: "Carbon Sequestration", id: "carbon-sequestration" },
      {
        type: "p",
        text: "Soil is the largest terrestrial carbon pool — ~1,500 Gt C in SOM vs ~800 Gt in atmospheric CO₂. Increasing SOM (e.g. no-till farming, cover crops, biochar amendment) is a recognised carbon sequestration strategy. Biochar (pyrolysed biomass) is highly recalcitrant (residence time 100-1000 years) and acts as a 'super-humus' with very high CEC and sorption capacity.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic for humus fraction MW order: 'Humin (highest) > Humic > Fulvic (lowest)'. And for solubility: 'Fulvic soluble in all, Humic in base only, Humin in none'.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "SOM = fresh residues + active fraction + humus (60-70%); typically 1-6% soil mass",
          "Humus fractions: fulvic (soluble all pH), humic (soluble base), humin (insoluble)",
          "C:N ratio controls decomposition: <20:1 mineralises N, >30:1 immobilises N",
          "Humus CEC 150-300 cmol(+)/kg — dominates CEC in low-CEC tropical soils",
          "Karickhoff: K_d = K_oc × f_oc; K_oc ≈ 0.41 K_ow",
          "Humic acids chelate heavy metals & bind non-polar organics",
          "Soil C pool ~1500 Gt C — 2× atmospheric; biochar is recalcitrant C sink",
        ],
      },
    ],
    formulas: [
      { name: "C:N ratio", expression: "C:N = (mass C) / (mass N)", description: "Mass ratio of organic carbon to nitrogen" },
      { name: "Karickhoff sorption", expression: "K_d = K_oc × f_oc; K_oc ≈ 0.41 × K_ow", description: "Soil-water partitioning" },
      { name: "Humus CEC", expression: "CEC_humus = 150-300 cmol(+)/kg", description: "Higher than clay minerals" },
      { name: "SOM fractionation", expression: "SOM = residues (10-20%) + active (30-50%) + humus (60-70%)", description: "Operational pools" },
    ],
    quickPoints: [
      "SOM = 1-6% soil mass but controls 60-80% of CEC",
      "Humus fractions: fulvic (soluble all pH) < humic (soluble base only) < humin (insoluble)",
      "MW order: humin > humic > fulvic",
      "C:N < 20 → N mineralisation; C:N > 30 → N immobilisation",
      "Sawdust C:N = 400:1 — needs extra N for composting",
      "Humus CEC = 150-300 cmol(+)/kg — higher than clays",
      "K_d = K_oc × f_oc; K_oc ≈ 0.41 K_ow (Karickhoff)",
      "Soil C pool ~1500 Gt — 2× atmospheric C; biochar for sequestration",
    ],
  },

  // ===========================================================
  // chem-m3-t2 — Nitrogen in Soil
  // ===========================================================
  {
    id: "chem-m3-t2",
    moduleId: "chem-m3",
    subjectId: "chemistry",
    title: "Nitrogen in Soil",
    slug: "soil-nitrogen",
    readingTime: 8,
    summary:
      "N forms in soil, mineralisation-immobilisation, nitrification (NH₄⁺ → NO₂⁻ → NO₃⁻), denitrification, biological N fixation, N cycle chemistry, losses (leaching, volatilisation) and environmental impacts.",
    gateTags: ["Nitrogen"],
    content: [
      { type: "h2", text: "Nitrogen Forms in Soil", id: "n-forms" },
      {
        type: "p",
        text: "Nitrogen is the most limiting nutrient for plant growth in most agricultural soils. It exists in soil in both organic (>90%) and inorganic (<10%) forms. The inorganic forms — NH₄⁺ (ammonium) and NO₃⁻ (nitrate) — are directly plant-available; organic N must first be mineralised. The dynamic transformations between these forms constitute the nitrogen cycle.",
      },
      {
        type: "table",
        headers: ["N Form", "Oxidation State", "Pool Size", "Mobility", "Plant Available?"],
        rows: [
          ["Organic N (proteins, amino acids, humus)", "−3 to +3", "~90% of total N", "Immobile (sorbed)", "No (must mineralise)"],
          ["NH₄⁺ (ammonium)", "−3", "1-5%", "Low (sorbed to CEC sites)", "Yes"],
          ["NO₃⁻ (nitrate)", "+5", "1-5%", "High (mobile in solution)", "Yes"],
          ["NO₂⁻ (nitrite, transient)", "+3", "Trace", "Mobile", "Toxic to plants"],
          ["N₂ (atmospheric)", "0", "Atmosphere", "Gas", "No (only via N-fixation)"],
          ["N₂O, NO, NO₂ (gases)", "+1 to +4", "Trace", "Gas", "—"],
        ],
        caption: "Forms of N in soil by oxidation state",
      },
      { type: "h2", text: "Mineralisation & Immobilisation", id: "mineralisation" },
      {
        type: "p",
        text: "Mineralisation is the microbial conversion of organic N → NH₄⁺ (ammonification). It occurs in two enzymatic steps: (1) proteases hydrolyse proteins → amino acids, (2) amino acid deaminases release NH₃ → NH₄⁺. The reverse — immobilisation — is microbial incorporation of inorganic N into biomass. Whether mineralisation or immobilisation dominates depends on the C:N ratio of available substrate.",
      },
      {
        type: "formula",
        text: "R-CH(NH₂)-COOH + ½ O₂ → R-CO-COOH + NH₄⁺    (ammonification)",
        caption: "Amino acid → keto acid + NH₄⁺ (deamination)",
      },
      {
        type: "ul",
        items: [
          "C:N < 20:1 → mineralisation dominates → NH₄⁺ released (e.g. legumes, manure)",
          "C:N 20-30:1 → balance",
          "C:N > 30:1 → immobilisation dominates → microbes consume NH₄⁺ & NO₃⁻ (e.g. straw, sawdust)",
          "Mineralisation rate ≈ 1-3% of organic N per year (temperate soils)"
        ],
      },
      { type: "h2", text: "Nitrification", id: "nitrification" },
      {
        type: "p",
        text: "Nitrification is the biological oxidation of NH₄⁺ to NO₃⁻, carried out by specialised chemoautotrophic bacteria. It is a two-step process: (1) NH₄⁺ → NO₂⁻ by Nitrosomonas, Nitrosospira (ammonia oxidisers, AOB); (2) NO₂⁻ → NO₃⁻ by Nitrobacter (nitrite oxidisers, NOB). NO₂⁻ rarely accumulates because step 2 is faster than step 1.",
      },
      {
        type: "formula",
        text: "Step 1: 2 NH₄⁺ + 3 O₂ → 2 NO₂⁻ + 4 H⁺ + 2 H₂O    (Nitrosomonas)",
        caption: "Energy yield: ΔG ≈ −270 kJ/mol NH₄⁺",
      },
      {
        type: "formula",
        text: "Step 2: 2 NO₂⁻ + O₂ → 2 NO₃⁻    (Nitrobacter)",
        caption: "Energy yield: ΔG ≈ −80 kJ/mol NO₂⁻",
      },
      {
        type: "formula",
        text: "Overall: NH₄⁺ + 2 O₂ → NO₃⁻ + 2 H⁺ + H₂O",
        caption: "Acidifying — releases 2 H⁺ per NH₄⁺ oxidised",
      },
      {
        type: "p",
        text: "Nitrification is critical in wastewater treatment (removes N as N₂ via subsequent denitrification) but causes two environmental problems: (1) generates acidity (2 mol H⁺ per mol NH₄⁺), (2) produces N₂O as a side-product (~0.5-2% of NH₄⁺ oxidised) — a potent greenhouse gas (GWP 298). Nitrification is inhibited by acetylene (C₂H₂) and chlorate (ClO₃⁻).",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE favourite: 'NH₄⁺ + 2 O₂ → NO₃⁻ + 2H⁺ + H₂O. For every mg/L NH₄⁺-N nitrified, how much alkalinity (as CaCO₃) is consumed?' 1 mol NH₄⁺-N produces 2 mol H⁺. 1 mg NH₄⁺-N = 1/14 mmol. Consumes 2 × 1/14 = 0.143 meq/L alkalinity = 0.143 × 50 = 7.14 mg/L as CaCO₃. So 1 mg NH₄⁺-N consumes 7.14 mg/L alkalinity as CaCO₃.",
      },
      { type: "h2", text: "Denitrification", id: "denitrification" },
      {
        type: "p",
        text: "Denitrification is the microbial reduction of NO₃⁻ → N₂ (or N₂O) under anaerobic conditions, performed by heterotrophic bacteria (Pseudomonas denitrificans, Paracoccus, Thiobacillus). It is the only process that returns N to the atmosphere — closing the N cycle. Important in wetlands, rice paddies, riparian zones, and engineered wastewater treatment.",
      },
      {
        type: "formula",
        text: "5 CH₃OH + 6 NO₃⁻ → 5 CO₂ + 3 N₂ + 7 H₂O + 6 OH⁻    (heterotrophic)",
        caption: "Methanol as electron donor; produces OH⁻ (raises pH)",
      },
      {
        type: "formula",
        text: "5 S + 6 NO₃⁻ + 2 H₂O → 5 SO₄²⁻ + 3 N₂ + 4 H⁺    (autotrophic, Thiobacillus)",
        caption: "Sulphur as electron donor (rare, used in wastewater)",
      },
      {
        type: "p",
        text: "Denitrification requires: (1) anaerobic conditions (Eh < +200 mV, no O₂), (2) electron donor (organic C or reduced S/Fe), (3) nitrate availability, (4) denitrifying bacteria. Releases N₂O if incomplete — second-largest agricultural source of N₂O.",
      },
      { type: "h2", text: "Biological Nitrogen Fixation (BNF)", id: "bnf" },
      {
        type: "p",
        text: "Biological nitrogen fixation is the conversion of atmospheric N₂ to NH₃ by the nitrogenase enzyme in certain bacteria and archaea. Globally BNF provides ~120 Tg N/yr — comparable to industrial Haber-Bosch (110 Tg N/yr). Reaction:",
      },
      {
        type: "formula",
        text: "N₂ + 8 H⁺ + 8 e⁻ + 16 ATP → 2 NH₃ + H₂ + 16 ADP + 16 P_i    (nitrogenase)",
        caption: "Highly energy-intensive; Fe-Mo cofactor",
      },
      {
        type: "table",
        headers: ["Type", "Microorganism", "Host", "N Fixed (kg N/ha/yr)"],
        rows: [
          ["Symbiotic", "Rhizobium, Bradyrhizobium", "Legumes (pea, beans, clover)", "50-300"],
          ["Symbiotic", "Frankia", "Actinorhizal (alder, Casuarina)", "40-150"],
          ["Symbiotic", "Cyanobacteria (Anabaena)", "Azolla (water fern)", "50-100"],
          ["Associative", "Azospirillum", "Cereal roots (maize, wheat)", "10-30"],
          ["Free-living", "Azotobacter, Beijerinckia", "Soil", "5-20"],
          ["Free-living", "Clostridium pasteurianum", "Anaerobic soil", "1-5"],
          ["Phototrophic", "Cyanobacteria (Nostoc)", "Soil/water surface", "10-30"],
        ],
        caption: "BNF systems and their N contribution",
      },
      { type: "h2", text: "N Losses from Soil", id: "n-losses" },
      {
        type: "ul",
        items: [
          "Leaching: NO₃⁻ (mobile) leaches to groundwater — drinking water concern (blue baby)",
          "Ammonia volatilisation: NH₄⁺ ⇌ NH₃(g) ↑ (favoured at pH > 7.5, on surface-applied urea)",
          "Denitrification: NO₃⁻ → N₂ + N₂O — N loss (and GHG emission)",
          "Runoff: N dissolved in surface runoff → eutrophication",
          "Ammonium fixation: NH₄⁺ trapped in interlayer of illite, vermiculite (K-fixed clays)",
          "Crop removal: harvested grain/biomass removes N",
        ],
      },
      {
        type: "formula",
        text: "Urea hydrolysis: (NH₂)₂CO + 2 H₂O → 2 NH₃ + CO₂    (urease enzyme)",
        caption: "Surface-applied urea → NH₃ volatilisation loss",
      },
      { type: "h2", text: "Environmental Impacts", id: "env-impacts" },
      {
        type: "ul",
        items: [
          "NO₃⁻ leaching → methaemoglobinaemia (blue baby) & eutrophication",
          "N₂O emission — GWP 298 (CO₂-eq), stratospheric O₃ depleter (largest agricultural source)",
          "NH₃ volatilisation → atmospheric NH₃ → acid rain (NH₄⁺ + SO₄²⁻ aerosols) and N-deposition",
          "Acidification of soils from nitrification: 2 H⁺ released per NH₄⁺ oxidised",
          "Hypoxia — Gulf of Mexico 'dead zone' from Mississippi N load"
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "Common mistake: 'Nitrification' (NH₄⁺ → NO₃⁻) is OXIDATION; 'denitrification' (NO₃⁻ → N₂) is REDUCTION. Both are microbial processes, but opposite redox directions. Nitrification needs O₂ (aerobic); denitrification needs no O₂ (anaerobic).",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "N in soil: organic (>90%) + NH₄⁺ (sorbed) + NO₃⁻ (mobile)",
          "Mineralisation (organic → NH₄⁺) favoured by low C:N (<20:1)",
          "Nitrification: 2-step chemoautotrophic, NH₄⁺ → NO₂⁻ → NO₃⁻ (Nitrosomonas, Nitrobacter)",
          "Nitrification releases 2 H⁺ per NH₄⁺ → acidifies; 1 mg NH₄⁺-N consumes 7.14 mg/L alk as CaCO₃",
          "Denitrification: NO₃⁻ → N₂ (+N₂O) under anaerobic — only N-return to atmosphere",
          "BNF: N₂ + 8H⁺ + 8e⁻ + 16 ATP → 2 NH₃ + H₂ (nitrogenase, Fe-Mo cofactor)",
          "Urea hydrolysis: (NH₂)₂CO + 2H₂O → 2 NH₃ + CO₂ (urease, surface volatilisation)",
          "N₂O GWP = 298; stratospheric O₃ depleter; major agricultural source",
        ],
      },
    ],
    formulas: [
      { name: "Mineralisation", expression: "R-CH(NH₂)-COOH + ½ O₂ → R-CO-COOH + NH₄⁺", description: "Ammonification (amino acid deamination)" },
      { name: "Nitrification step 1", expression: "2 NH₄⁺ + 3 O₂ → 2 NO₂⁻ + 4 H⁺ + 2 H₂O (Nitrosomonas)", description: "Ammonia oxidation" },
      { name: "Nitrification step 2", expression: "2 NO₂⁻ + O₂ → 2 NO₃⁻ (Nitrobacter)", description: "Nitrite oxidation" },
      { name: "Nitrification overall", expression: "NH₄⁺ + 2 O₂ → NO₃⁻ + 2 H⁺ + H₂O", description: "Acidifying; releases 2 H⁺ per NH₄⁺" },
      { name: "Denitrification", expression: "5 CH₃OH + 6 NO₃⁻ → 5 CO₂ + 3 N₂ + 7 H₂O + 6 OH⁻", description: "Heterotrophic with methanol" },
      { name: "BNF (nitrogenase)", expression: "N₂ + 8 H⁺ + 8 e⁻ + 16 ATP → 2 NH₃ + H₂ + 16 ADP + 16 P_i", description: "Biological N fixation" },
      { name: "Urea hydrolysis", expression: "(NH₂)₂CO + 2 H₂O → 2 NH₃ + CO₂", description: "Urease-mediated volatilisation source" },
      { name: "Alkalinity consumed", expression: "1 mg/L NH₄⁺-N → 7.14 mg/L alkalinity as CaCO₃", description: "Stoichiometry" },
    ],
    quickPoints: [
      "Soil N: >90% organic; <10% inorganic (NH₄⁺ sorbed + NO₃⁻ mobile)",
      "Mineralisation (organic→NH₄⁺) favours C:N < 20:1",
      "Nitrification: NH₄⁺ → NO₂⁻ (Nitrosomonas) → NO₃⁻ (Nitrobacter); aerobic",
      "Nitrification releases 2 H⁺ per NH₄⁺; 1 mg/L NH₄⁺-N consumes 7.14 mg/L alk as CaCO₃",
      "Denitrification: NO₃⁻ → N₂ under anaerobic (Pseudomonas); returns N to atmosphere",
      "BNF: N₂ + 8H⁺ + 8e⁻ + 16 ATP → 2 NH₃ + H₂ (nitrogenase)",
      "Urea hydrolysis: (NH₂)₂CO + 2H₂O → 2NH₃ + CO₂ (urease, NH₃ volatilisation)",
      "N₂O GWP = 298; stratospheric O₃ depleter; major agricultural source",
    ],
  },

  // ===========================================================
  // chem-m3-t3 — Phosphorus in Soil
  // ===========================================================
  {
    id: "chem-m3-t3",
    moduleId: "chem-m3",
    subjectId: "chemistry",
    title: "Phosphorus in Soil",
    slug: "soil-phosphorus",
    readingTime: 7,
    summary:
      "Organic & inorganic P forms, sorption/fixation by Fe/Al/Ca minerals, Olsen/Bray extractable P, soil P cycle, eutrophication linkage, P availability by pH.",
    gateTags: ["Phosphorus"],
    content: [
      { type: "h2", text: "Phosphorus in Soil", id: "intro" },
      {
        type: "p",
        text: "Phosphorus is the second most limiting nutrient for plant growth after nitrogen. Unlike N, P has no atmospheric gas phase — its cycle is largely geochemical and biological within soil-water-sediment systems. The distinctive feature of soil P chemistry is its strong fixation by Fe, Al and Ca minerals, which limits plant-available P to <1% of total P. This is why P-fertiliser use efficiency is typically only 15-30%.",
      },
      {
        type: "definition",
        term: "Phosphorus Fixation",
        text: "The sorption and precipitation of soluble P onto soil minerals (Fe/Al oxides in acid soils, CaCO₃ in calcareous soils), making P unavailable to plants. Reversible only slowly, over months-years.",
      },
      { type: "h2", text: "Forms of Soil Phosphorus", id: "p-forms" },
      {
        type: "table",
        headers: ["Form", "% of Total P", "Solubility", "Plant Available?"],
        rows: [
          ["Solution P (H₂PO₄⁻, HPO₄²⁻)", "<1%", "Soluble", "Yes (immediate)"],
          ["Labile P (weakly sorbed)", "5-15%", "Easily desorbed", "Yes (days-weeks)"],
          ["Fe/Al-bound P (acid soils)", "20-50%", "Strongly sorbed", "No"],
          ["Ca-bound P (apatite, calcareous)", "10-50%", "Dissolves at low pH", "Slow"],
          ["Organic P (phytin, nucleic acids)", "30-65%", "Must mineralise", "Slow"],
          ["Residual (occluded, residual)", "10-20%", "Very recalcitrant", "No"],
        ],
        caption: "Soil P pools by availability",
      },
      {
        type: "p",
        text: "Inorganic P (orthophosphate H₂PO₄⁻/HPO₄²⁻) is the form taken up by plants. Organic P must first be mineralised by phosphatase enzymes to release ortho-P. At pH 6-7, H₂PO₄⁻ dominates; at pH > 7.2, HPO₄²⁻ dominates.",
      },
      {
        type: "formula",
        text: "H₃PO₄ ⇌ H⁺ + H₂PO₄⁻ ⇌ 2H⁺ + HPO₄²⁻ ⇌ 3H⁺ + PO₄³⁻",
        caption: "Phosphoric acid dissociation; pKa1 = 2.15, pKa2 = 7.2, pKa3 = 12.4",
      },
      { type: "h2", text: "P Fixation Mechanisms", id: "p-fixation" },
      {
        type: "p",
        text: "P fixation is the major constraint on P availability. Mechanisms differ between acid and calcareous soils:",
      },
      {
        type: "ul",
        items: [
          "Acid soils (pH < 6): Fe/Al oxides & hydroxides (goethite, gibbsite) and 1:1 clays (kaolinite) sorb P via ligand exchange: ≡Fe-OH + H₂PO₄⁻ → ≡Fe-H₂PO₄ + OH⁻",
          "Strong acid: P precipitates as variscite AlPO₄·2H₂O or strengite FePO₄·2H₂O",
          "Calcareous soils (pH > 7.5): Ca²⁺ reacts with P → dicalcium phosphate → octacalcium phosphate → hydroxyapatite Ca₁₀(PO₄)₆(OH)₂ (very insoluble, Ksp = 10⁻⁵⁹)",
          "Maximum availability: pH 6.0-7.0 (between Fe/Al fixation and Ca fixation)",
        ],
      },
      {
        type: "formula",
        text: "≡Fe-OH + H₂PO₄⁻ → ≡Fe-H₂PO₄ + OH⁻   (ligand exchange, acid soils)",
        caption: "P sorption on Fe-oxide surfaces",
      },
      {
        type: "formula",
        text: "5 Ca²⁺ + 3 PO₄³⁻ + OH⁻ → Ca₅(PO₄)₃OH (hydroxyapatite)   Ksp ≈ 10⁻⁵⁹",
        caption: "Very insoluble — P lock-up in calcareous soils",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE: Maximum P availability occurs at pH 6-7 (between Al/Fe fixation at low pH and Ca fixation at high pH). Below pH 5.5, Al toxicity + P fixation; above 7.5, Ca phosphate precipitation. Optimal liming to pH ~6.5.",
      },
      { type: "h2", text: "P Extraction Methods", id: "p-tests" },
      {
        type: "p",
        text: "Because P is held in many forms, different extractants target different pools. Soil test P methods correlate with plant-available P:",
      },
      {
        type: "table",
        headers: ["Method", "Extractant", "Soil Type Suited", "Targets"],
        rows: [
          ["Olsen P", "0.5 M NaHCO₃ (pH 8.5)", "Calcareous, neutral, alkaline", "Labile P; widely used in India"],
          ["Bray-1 P", "0.03 M NH₄F + 0.025 M HCl", "Acid soils (pH < 6.5)", "Al/Fe-bound P"],
          ["Bray-2 P", "0.3 M NH₄F + 0.1 M HCl", "Acid, strong extraction", "More strongly-held P"],
          ["Mehlich-1", "0.05 M HCl + 0.0125 M H₂SO₄", "Acid sandy soils", "Double acid extract"],
          ["Mehlich-3", "0.2 M CH₃COOH + 0.015 M NH₄F + 0.013 M HNO₃ + 0.25 M NH₄NO₃ + EDTA", "Wide range", "Universal extractant"],
          ["Morgan", "0.5 M NaOAc + 0.52 M CH₃COOH (pH 4.8)", "Acid, organic", "Many nutrients"],
          ["Water / CaCl₂", "0.01 M CaCl₂", "All — but very low values", "Soil solution P (intensity factor)"],
        ],
        caption: "Soil-test phosphorus extractants",
      },
      { type: "h2", text: "P Cycle in Soil", id: "p-cycle" },
      {
        type: "steps",
        title: "Soil Phosphorus Cycle",
        steps: [
          { label: "Weathering", detail: "Apatite Ca₅(PO₄)₃F/OH dissolves slowly — releases P (geological timescale)" },
          { label: "Fertiliser input", detail: "Superphosphate (Ca(H₂PO₄)₂), DAP (NH₄H₂PO₄), SSP — applied P" },
          { label: "Plant uptake", detail: "Roots absorb H₂PO₄⁻ / HPO₄²⁻ via specific transporters" },
          { label: "Organic returns", detail: "Crop residues, animal manure, microbial biomass return organic P" },
          { label: "Mineralisation", detail: "Phosphatase enzymes mineralise organic P → H₂PO₄⁻ (active fraction)" },
          { label: "Sorption/fixation", detail: "H₂PO₄⁻ sorbs to Fe/Al/Ca surfaces, precipitates — slow immobilisation" },
          { label: "Losses", detail: "Erosion (sediment-bound P) > leaching (NO₃⁻-like mobile, but P sorbs strongly)" },
        ],
      },
      { type: "h2", text: "P and Eutrophication", id: "eutrophication" },
      {
        type: "p",
        text: "Phosphorus is the LIMITING NUTRIENT in most freshwater systems — adding P to lakes triggers eutrophication (algal blooms → hypoxia → fish kills). Liebig's Law of Minimum: P is limiting in lakes, N is limiting in marine/coastal systems. This is why P-removal from wastewater is critical for freshwater quality.",
      },
      {
        type: "formula",
        text: "Liebig's Law of Minimum: Growth = f(most limiting nutrient)",
        caption: "P limits freshwater; N limits marine/coastal",
      },
      {
        type: "ul",
        items: [
          "Eutrophication threshold: total P > 0.02 mg/L (20 μg/L) in lakes",
          "Harmful algal blooms (HABs): cyanobacteria (Microcystis) — microcystin toxin",
          "P sources: agricultural runoff (fertilisers, manure), WWTP effluents, detergents (STPP, now banned)",
          "Lake Erie, Lake Taihu (China), Bengaluru lakes — eutrophication crises",
          "P removal in WWTP: enhanced biological P removal (EBPR) — polyphosphate-accumulating organisms (PAOs)",
          "Chemical P removal: Fe³⁺ + PO₄³⁻ → FePO₄(s); Al³⁺ + PO₄³⁻ → AlPO₄(s)"
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic: 'Phosphorus Cycle has no gas phase' — P has no atmospheric component (unlike C, N, S). It cycles between minerals, soil solution and biota. Losses are mainly by erosion (sediment-bound), not leaching or volatilisation.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "Soil P: <1% in solution (plant available), 30-65% organic, rest in mineral-bound pools",
          "Orthophosphate speciation: H₂PO₄⁻ (pH 2.15-7.2), HPO₄²⁻ (pH 7.2-12.4)",
          "P fixation: Fe/Al oxides in acid soils, CaCO₃/apatite in calcareous",
          "Maximum P availability at pH 6.0-7.0",
          "Olsen P (NaHCO₃) — neutral/alkaline; Bray-1 (NH₄F+HCl) — acid soils",
          "P cycle has NO gas phase — losses by erosion, not leaching",
          "P limits freshwater eutrophication; N limits marine/coastal",
          "EBPR (PAOs) and chemical precipitation (Fe/Al) — wastewater P removal",
        ],
      },
    ],
    formulas: [
      { name: "Phosphoric acid dissociation", expression: "H₃PO₄ ⇌ H₂PO₄⁻ ⇌ HPO₄²⁻ ⇌ PO₄³⁻", description: "pKa1=2.15, pKa2=7.2, pKa3=12.4" },
      { name: "Ligand exchange sorption", expression: "≡Fe-OH + H₂PO₄⁻ → ≡Fe-H₂PO₄ + OH⁻", description: "P sorption on Fe-oxide (acid soils)" },
      { name: "Hydroxyapatite", expression: "5 Ca²⁺ + 3 PO₄³⁻ + OH⁻ → Ca₅(PO₄)₃OH  (Ksp ≈ 10⁻⁵⁹)", description: "Very insoluble — calcareous soil fixation" },
      { name: "Variscite", expression: "Al³⁺ + H₂PO₄⁻ + 2 H₂O → AlPO₄·2H₂O", description: "Acid soil P precipitation" },
      { name: "Chemical P removal", expression: "Fe³⁺ + PO₄³⁻ → FePO₄(s); Al³⁺ + PO₄³⁻ → AlPO₄(s)", description: "WWTP P precipitation" },
      { name: "Liebig's Law", expression: "Growth = f(most limiting nutrient)", description: "P-limited freshwater; N-limited marine" },
    ],
    quickPoints: [
      "Soil P: <1% available; 30-65% organic; rest in mineral-bound forms",
      "P species by pH: H₂PO₄⁻ (pH 2-7), HPO₄²⁻ (pH 7-12), PO₄³⁻ (>12)",
      "P fixation: Fe/Al oxides in acid soils, Ca in calcareous — strong lock-up",
      "Maximum P availability pH 6-7 (between Fe/Al and Ca fixation)",
      "Olsen P (NaHCO₃) for calcareous; Bray-1 (NH₄F+HCl) for acid soils",
      "P cycle has NO gas phase — losses mainly by erosion (sediment-bound)",
      "P is limiting nutrient in freshwater eutrophication (>20 μg/L → bloom)",
      "Chemical P removal: Fe³⁺ or Al³⁺ precipitates; EBPR uses PAOs",
    ],
  },

  // ===========================================================
  // chem-m3-t4 — Potassium in Soil
  // ===========================================================
  {
    id: "chem-m3-t4",
    moduleId: "chem-m3",
    subjectId: "chemistry",
    title: "Potassium in Soil",
    slug: "soil-potassium",
    readingTime: 6,
    summary:
      "K forms in soil (solution, exchangeable, non-exchangeable, structural), K cycle, fixation in 2:1 clay interlayers, plant uptake, role in enzyme activation and osmoregulation, K-fertilisers.",
    gateTags: ["Potassium"],
    content: [
      { type: "h2", text: "Potassium in Soil", id: "intro" },
      {
        type: "p",
        text: "Potassium (K⁺) is the third major macronutrient (after N and P). Unlike N and P, K exists in soil exclusively in the K⁺ ionic form — there is no organic K of significance. The 4 forms of soil K are differentiated by their accessibility to plants and ease of extraction. K is essential for enzyme activation (>80 enzymes), osmoregulation, stomatal control and protein synthesis — but is not incorporated into organic structures (unlike N in proteins, P in nucleic acids).",
      },
      {
        type: "definition",
        term: "Potassium Fixation",
        text: "The entrapment of K⁺ ions in the hexagonal cavities of 2:1 clay minerals (illite, vermiculite), converting solution/exchangeable K into non-exchangeable, slowly available forms. Reversible only over months-years.",
      },
      { type: "h2", text: "Four Forms of Soil Potassium", id: "k-forms" },
      {
        type: "table",
        headers: ["Form", "% of Total K", "Plant Available?", "Extraction"],
        rows: [
          ["Solution K (in soil water)", "0.1-0.2%", "Yes (immediate)", "Water / CaCl₂"],
          ["Exchangeable K (on CEC sites)", "1-2%", "Yes (rapid)", "1 M NH₄OAc (ammonium acetate)"],
          ["Non-exchangeable (fixed) K", "1-10%", "Slowly (weeks-months)", "1 M HNO₃ (boiling)"],
          ["Structural / mineral K", "85-95%", "No (geological weathering)", "HF / Na₂CO₃ fusion"],
        ],
        caption: "Four pools of soil potassium",
      },
      {
        type: "p",
        text: "The four forms are in dynamic equilibrium: solution K ↔ exchangeable K ↔ non-exchangeable K ↔ structural K. Plant uptake depletes solution K; replenished from exchangeable pool within hours, from non-exchangeable within days-weeks, and from structural only over years (weathering).",
      },
      {
        type: "formula",
        text: "K_solution ⇌ K_exchangeable ⇌ K_non-exchangeable ⇌ K_structural",
        caption: "Dynamic equilibrium among K pools",
      },
      { type: "h2", text: "K Fixation in 2:1 Clays", id: "k-fixation-clays" },
      {
        type: "p",
        text: "The unique behaviour of K arises from its ionic radius (1.33 Å), which fits perfectly into the hexagonal cavities (~1.4 Å) of 2:1 clay minerals (illite, vermiculite, weathered mica). When these clays dry (e.g. in summer), interlayers collapse and trap K⁺. Re-wetting partially releases K, but fixation is significant in Vertisols (smectitic) and Illitic soils.",
      },
      {
        type: "table",
        headers: ["Clay Mineral", "CEC (cmol/kg)", "K Fixation Capacity", "K Release"],
        rows: [
          ["Kaolinite (1:1)", "3-15", "Very low", "Slow"],
          ["Smectite/Montmorillonite (2:1)", "80-100", "Low-moderate", "Moderate"],
          ["Illite (2:1, K-rich)", "10-40", "Already K-saturated", "Releases K"],
          ["Vermiculite (2:1)", "100-150", "Very high", "Slow"],
          ["Hydrous mica", "30-50", "High", "Slow"],
        ],
        caption: "Clay mineral K fixation/release characteristics",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE: K⁺ ionic radius (1.33 Å) matches the 1.4 Å hexagonal hole in 2:1 clay siloxane cavities — this is the basis of K fixation. Vermiculite fixes K most strongly. NH₄⁺ (1.48 Å ionic radius) competes with K⁺ for the same sites — adding (NH₄)₂SO₄ can release fixed K.",
      },
      { type: "h2", text: "K Cycle in Soil", id: "k-cycle" },
      {
        type: "steps",
        title: "Potassium Cycle",
        steps: [
          { label: "Mineral weathering", detail: "K-feldspar (KAlSi₃O₈), mica (muscovite) → slowly release K⁺ (geological)" },
          { label: "Fertiliser input", detail: "KCl (muriate of potash, MOP), K₂SO₄ (sulphate of potash, SOP)" },
          { label: "Crop residue return", detail: "Plant residues return K (high in cereal straw — 1-3% K)" },
          { label: "Animal manure", detail: "Farmyard manure, composts add K" },
          { label: "Plant uptake", detail: "Active uptake via K transporters — roots deplete rhizosphere K" },
          { label: "Fixation/release", detail: "Clay interlayers trap or release K depending on moisture & K concentration" },
          { label: "Losses", detail: "Leaching (K⁺ mobile, especially sandy soils); erosion (clay-bound K)" },
        ],
      },
      { type: "h2", text: "Functions of K in Plants", id: "k-functions" },
      {
        type: "ul",
        items: [
          "Activates >80 enzymes (especially those involved in starch synthesis, photosynthesis)",
          "Osmoregulation — controls stomatal opening (K⁺ flux into guard cells → turgor → opens stomata)",
          "Charge balance — counter-ion for NO₃⁻ transport from roots to shoots",
          "Protein synthesis — ribosome activation needs K⁺",
          "Photosynthesis — ATP synthesis in chloroplasts requires K⁺",
          "Disease resistance — strengthens cell walls, reduces lodging",
          "Translocation of sugars from leaves to fruits/seeds (phloem loading)",
          "Drought tolerance — maintains turgor under water stress",
        ],
      },
      { type: "h2", text: "K Deficiency Symptoms", id: "k-deficiency" },
      {
        type: "ul",
        items: [
          "Chlorosis (yellowing) followed by necrosis at leaf margins (tips) of older leaves — K is mobile, translocated to younger leaves",
          "Stunted growth, weak stems (lodging in cereals)",
          "Reduced disease & pest resistance",
          "Poor fruit/grain quality (tomato ripening disorders, small grain size)",
          "Wilting despite adequate soil moisture — impaired osmoregulation"
        ],
      },
      { type: "h2", text: "K Fertilisers", id: "k-fertilisers" },
      {
        type: "table",
        headers: ["Fertiliser", "Formula", "K₂O %", "Other Nutrient"],
        rows: [
          ["Muriate of Potash (MOP)", "KCl", "60%", "Cl (45%); chlorophobic crops sensitive"],
          ["Sulphate of Potash (SOP)", "K₂SO₄", "50%", "S (18%); premium, for high-value crops"],
          ["Potassium Magnesium Sulphate (K-Mag/Sul-Po-Mag)", "K₂SO₄·2MgSO₄", "22%", "Mg (11%) + S (22%)"],
          ["Potassium Nitrate", "KNO₃", "46% K₂O", "N (13%); greenhouse, fertigation"],
          ["Monopotassium Phosphate (MKP)", "KH₂PO₄", "34% K₂O", "P (52% P₂O₅)"],
          ["Wood ash", "K₂CO₃ etc.", "~5-10%", "Ca, Mg, micronutrients; raises pH"],
        ],
        caption: "Common K fertilisers and compositions",
      },
      { type: "h2", text: "K Soil Tests & Recommendations", id: "k-tests" },
      {
        type: "ul",
        items: [
          "1 M NH₄OAc (ammonium acetate, pH 7) extracts exchangeable K — standard soil test",
          "Critical level: < 80 mg/kg exchangeable K = deficient (most crops)",
          "Sufficiency range: 100-200 mg/kg exchangeable K",
          "Q/I (Quantity/Intensity) isotherm — measures K buffer capacity (Beckett)",
          "HNO₃-extractable K (non-exchangeable) — important for high-K-demand crops (sugarcane, banana)",
          "Soils with high illite/vermiculite: high fixation → split K applications",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic: K cycle '4 pools': Solution (small, immediate) → Exchangeable (NH₄OAc-extracted, hours-days) → Non-exchangeable/fixed (HNO₃-extracted, weeks-months) → Structural (HF-extracted, geological).",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Pitfall: K fertiliser recommendation is based on exchangeable K (NH₄OAc), not total K. Total K in soil can be 1-2% (10,000-20,000 mg/kg) but plant-available may be <100 mg/kg. Most soil K is locked in K-feldspar and mica structures.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "K exists as 4 pools: solution (0.1-0.2%) → exchangeable (1-2%) → non-exchangeable fixed (1-10%) → structural (85-95%)",
          "K⁺ radius (1.33 Å) matches hexagonal cavities of 2:1 clays → fixation",
          "Vermiculite fixes K most strongly; illite releases K; kaolinite neither fixes nor releases",
          "NH₄⁺ competes with K⁺ for exchange sites (similar radius) — affects availability",
          "Exchangeable K extracted by 1 M NH₄OAc — soil test standard",
          "K activates >80 enzymes; osmoregulation (stomata); no organic K in plants",
          "Fertilisers: MOP (KCl 60% K₂O), SOP (K₂SO₄ 50% K₂O)",
          "Deficiency: marginal chlorosis on OLDER leaves (K is mobile within plant)",
        ],
      },
    ],
    formulas: [
      { name: "K pool equilibrium", expression: "K_solution ⇌ K_exch ⇌ K_non-exch ⇌ K_structural", description: "Dynamic 4-pool equilibrium" },
      { name: "K-fixation (clay)", expression: "≡Si-O-Si + K⁺ → ≡Si-O-K (trapped in cavity)", description: "K⁺ fits 1.4 Å hexagonal cavity of 2:1 clay" },
      { name: "K mass balance", expression: "Total K ≈ K_solution + K_exch + K_non-exch + K_structural", description: "Sum of 4 pools" },
      { name: "KCl dissolution", expression: "KCl → K⁺ + Cl⁻", description: "MOP — major K fertiliser" },
      { name: "K uptake", expression: "K⁺ + carrier protein + ATP → K⁺ (inside root cell)", description: "Active uptake via transporters" },
    ],
    quickPoints: [
      "K pools: solution (0.1-0.2%) → exchangeable (NH₄OAc) → non-exchangeable (HNO₃) → structural (HF)",
      "K⁺ radius 1.33 Å fits 2:1 clay hexagonal cavity (1.4 Å) — fixation mechanism",
      "Vermiculite fixes K most strongly; illite releases K; kaolinite neither fixes nor releases",
      "NH₄⁺ competes with K⁺ for exchange sites (similar radius 1.48 Å)",
      "Standard soil test: 1 M NH₄OAc for exchangeable K; critical level 80 mg/kg",
      "K activates >80 enzymes, osmoregulation (stomata), no organic K",
      "MOP (KCl, 60% K₂O) and SOP (K₂SO₄, 50% K₂O) — main K fertilisers",
      "Deficiency: marginal chlorosis on OLDER leaves (K mobile within plant)",
    ],
  },

  // ===========================================================
  // chem-m3-t5 — Cation Exchange Capacity & Base Saturation
  // ===========================================================
  {
    id: "chem-m3-t5",
    moduleId: "chem-m3",
    subjectId: "chemistry",
    title: "Cation Exchange Capacity & Base Saturation",
    slug: "cec-base-saturation",
    readingTime: 9,
    summary:
      "Cation exchange principles, CEC measurement & units (cmol(+)/kg, meq/100g), base cations, base saturation %, CEC of clays & humus, factors affecting CEC, agricultural & environmental significance.",
    gateTags: ["Cation exchange capacity", "Base saturation"],
    content: [
      { type: "h2", text: "Cation Exchange Phenomenon", id: "intro" },
      {
        type: "p",
        text: "Soil colloids — clay minerals and humus — carry permanent negative charges that adsorb positively charged cations (Ca²⁺, Mg²⁺, K⁺, Na⁺, NH₄⁺, H⁺, Al³⁺) from soil solution. These cations are held electrostatically in a diffuse double layer and can reversibly exchange with cations in solution. This is cation exchange — a fundamental process in soil fertility, nutrient retention and pollutant immobilisation. Without CEC, all nutrient cations would leach away.",
      },
      {
        type: "definition",
        term: "Cation Exchange Capacity (CEC)",
        text: "The total quantity of cations that a soil can adsorb on its negatively charged colloidal surfaces, expressed in centimoles of positive charge per kilogram (cmol(+)/kg) or milliequivalents per 100 g (meq/100g). 1 cmol(+)/kg = 1 meq/100g.",
      },
      { type: "h2", text: "Units and Conversion", id: "units" },
      {
        type: "p",
        text: "CEC is expressed as the amount of charge (not mass) — the equivalent weight concept. For Ca²⁺ (M = 40), 1 equivalent = 40/2 = 20 g. So 1 cmol(+)/kg Ca²⁺ = 0.2 g Ca²⁺/kg = 200 mg Ca²⁺/kg.",
      },
      {
        type: "formula",
        text: "Equivalent weight = Molar mass / charge (z)",
        caption: "Ca²⁺: 40/2 = 20 g/eq; Al³⁺: 27/3 = 9 g/eq; Na⁺: 23/1 = 23 g/eq",
      },
      {
        type: "formula",
        text: "1 cmol(+)/kg = 1 meq/100g = 1 mol(+)/kg × 10⁻²",
        caption: "Equivalent CEC units",
      },
      {
        type: "table",
        headers: ["Cation", "Molar Mass (g/mol)", "Charge", "Eq. Weight (g/eq)", "1 cmol(+)/kg = (mg/kg)"],
        rows: [
          ["Ca²⁺", "40", "+2", "20", "200"],
          ["Mg²⁺", "24.3", "+2", "12.15", "121.5"],
          ["K⁺", "39.1", "+1", "39.1", "391"],
          ["Na⁺", "23", "+1", "23", "230"],
          ["NH₄⁺", "18", "+1", "18", "180"],
          ["H⁺", "1", "+1", "1", "10"],
          ["Al³⁺", "27", "+3", "9", "90"],
          ["Fe³⁺", "55.8", "+3", "18.6", "186"],
        ],
        caption: "Equivalent weights of common exchangeable cations",
      },
      { type: "h2", text: "CEC of Soil Components", id: "cec-components" },
      {
        type: "table",
        headers: ["Colloid", "CEC (cmol(+)/kg)", "Charge Origin"],
        rows: [
          ["Humus (organic matter)", "150-300", "pH-dependent: –COOH, –OH deprotonation"],
          ["Vermiculite", "100-150", "Permanent (isomorphous substitution)"],
          ["Smectite/Montmorillonite", "80-100", "Permanent (Mg²⁺ for Al³⁺ in octahedral)"],
          ["Illite", "10-40", "Permanent (K⁺ loss from interlayer)"],
          ["Kaolinite", "3-15", "Mostly pH-dependent (edge –OH)"],
          ["Fe/Al oxides (goethite, gibbsite)", "1-5", "Variable (positive below PZC, negative above)"],
          ["Allophane", "10-50", "Variable (amorphous)"],
          ["Sesquioxides (tropical Oxisols)", "1-5", "Variable"],
        ],
        caption: "CEC of common soil colloids",
      },
      { type: "h2", text: "Origin of Negative Charge", id: "charge-origin" },
      {
        type: "p",
        text: "Soil colloid negative charge arises from two mechanisms:",
      },
      {
        type: "ul",
        items: [
          "Permanent (constant) charge — from isomorphous substitution in 2:1 clay crystal lattice during formation: Mg²⁺ for Al³⁺ (smectite), Al³⁺ for Si⁴⁺ (vermiculite). Substitution of lower-charge ion leaves permanent negative charge, independent of soil pH.",
          "Variable (pH-dependent) charge — from protonation/deprotonation of –OH groups on edges of clay minerals, on humus –COOH, –OH, and on Fe/Al oxide surfaces. Increases with pH (more –OH deprotonated). Most tropical Oxisols/Ultisols are variable-charge soils.",
        ],
      },
      {
        type: "formula",
        text: "CEC_total = CEC_permanent + CEC_variable (pH-dependent)",
        caption: "Total CEC is the sum of permanent and variable-charge CEC",
      },
      { type: "h2", text: "Exchangeable Bases & Base Saturation", id: "base-saturation" },
      {
        type: "p",
        text: "Exchangeable 'base' cations are Ca²⁺, Mg²⁺, K⁺, Na⁺ (sometimes including NH₄⁺). 'Acid' cations are H⁺ and Al³⁺. Base saturation (% BS) is the percentage of CEC occupied by base cations. Soils with %BS > 80% are fertile; < 50% indicate acidity and need liming.",
      },
      {
        type: "formula",
        text: "Base Saturation (%) = (Σ exchangeable bases / CEC) × 100",
        caption: "Exchangeable bases = Ca²⁺ + Mg²⁺ + K⁺ + Na⁺",
      },
      {
        type: "example",
        title: "CEC & Base Saturation Calculation",
        text: "A soil has exchangeable cations (cmol(+)/kg): Ca²⁺ = 8, Mg²⁺ = 3, K⁺ = 0.5, Na⁺ = 0.5, Al³⁺ = 2, H⁺ = 1. Total CEC = 8+3+0.5+0.5+2+1 = 15 cmol(+)/kg. Exchangeable bases = 8+3+0.5+0.5 = 12 cmol(+)/kg. Base saturation = (12/15)×100 = 80%. → fertile soil, no liming needed. Acid saturation = (Al³⁺+H⁺)/CEC = (2+1)/15 = 20%.",
      },
      { type: "h2", text: "Cation Selectivity — Lyotropic Series", id: "selectivity" },
      {
        type: "p",
        text: "Cations are not equally held — clays show selectivity. The lyotropic series (relative replaceability) is:",
      },
      {
        type: "formula",
        text: "Li⁺ < Na⁺ < K⁺ < Rb⁺ < Cs⁺ < H⁺ < Mg²⁺ < Ca²⁺ < Sr²⁺ < Ba²⁺ < Al³⁺",
        caption: "Higher charge and smaller hydrated radius = stronger held",
      },
      {
        type: "p",
        text: "Higher-charged cations (Al³⁺ > Ca²⁺ > K⁺) are held more strongly and replace lower-charged ones. Smaller hydrated radius (K⁺ < Na⁺) is held more tightly than larger (Na⁺). This is why liming (Ca²⁺) displaces Al³⁺ in acid soils, and why gypsum (CaSO₄) displaces Na⁺ from sodic soils.",
      },
      { type: "h2", text: "Gapon & Vanselow Selectivity Coefficients", id: "selectivity-coeff" },
      {
        type: "p",
        text: "Exchange equilibrium between two cations A and B on the exchanger is described by selectivity coefficients. Gapon (used in sodicity, SAR):",
      },
      {
        type: "formula",
        text: "K_G = [Na⁺_exch / √(Ca²⁺_exch + Mg²⁺_exch)] × [√{Ca²⁺+Mg²⁺}_soln / Na⁺_soln]",
        caption: "Gapon selectivity coefficient (basis of SAR)",
      },
      { type: "h2", text: "Measurement of CEC", id: "cec-measurement" },
      {
        type: "p",
        text: "CEC is measured by displacing all native cations with a saturating solution of one cation (e.g., 1 M NH₄OAc pH 7), then displacing the saturating cation with another (e.g., 1 M KCl) and measuring the displaced amount. The sum of displaced Ca²⁺, Mg²⁺, K⁺, Na⁺ gives 'effective CEC' (ECEC); the displaced NH₄⁺ gives total CEC. Methods differ in pH: NH₄OAc pH 7 (standard), NH₄OAc pH 8.2 (basify), BaCl₂ (unbuffered, effective).",
      },
      { type: "h2", text: "Environmental Significance", id: "env-significance" },
      {
        type: "ul",
        items: [
          "High CEC soils (smectite, humus-rich) retain nutrients against leaching → fertile, less fertiliser needed",
          "Low CEC soils (sandy, kaolinitic, tropical Oxisols) lose nutrients rapidly → frequent small fertiliser doses",
          "Heavy metal retention: Pb²⁺, Cd²⁺, Cu²⁺ exchange onto CEC sites → immobilise contaminants",
          "NH₄⁺ retention on CEC vs NO₃⁻ leaching (anion not held) — N management implication",
          "Buffering of soil pH: high CEC resists pH change",
          "Cation exchange in soils controls uptake by plants — uptake depletes solution K, replenished from exchangeable pool",
          "Soil remediation: cation exchange resins / zeolites used for heavy metal immobilisation"
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE favourite: 'A soil has 4 cmol(+)/kg Ca²⁺, 2 cmol(+)/kg Mg²⁺, 0.4 cmol(+)/kg K⁺, 0.6 cmol(+)/kg Na⁺, and 3 cmol(+)/kg Al³⁺+H⁺. Find CEC and % base saturation.' CEC = sum = 10 cmol(+)/kg. Bases = 4+2+0.4+0.6 = 7. %BS = 7/10 × 100 = 70%. → moderately fertile.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Lyotropic series memory: 'Higher charge and lower hydrated radius = stronger held'. So Al³⁺ > Ca²⁺ > Mg²⁺ > K⁺ > Na⁺ > H⁺ in retention strength. Liming (Ca²⁺) replaces Al³⁺ in acid soils (note: Al³⁺ held more strongly, but high [Ca²⁺] drives exchange).",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "CEC = total cations a soil can adsorb; units cmol(+)/kg = meq/100g",
          "Equivalent weight = Molar mass / charge; Ca²⁺ = 20, Mg²⁺ = 12.15, Na⁺ = 23, K⁺ = 39.1",
          "CEC of colloids: humus (150-300) > vermiculite > smectite > illite > kaolinite > Fe/Al oxides",
          "Permanent charge = isomorphous substitution (2:1 clays); Variable = pH-dependent (humus, edges, oxides)",
          "Base saturation = Σ exchangeable bases / CEC × 100; fertile soils > 80%",
          "Lyotropic series: Al³⁺ > Ca²⁺ > Mg²⁺ > K⁺ > Na⁺ > H⁺ (higher charge = stronger)",
          "CEC measured by NH₄OAc saturation-displacement method (pH 7)",
          "High CEC soils retain nutrients & heavy metals; low CEC soils (tropical) lose nutrients rapidly",
        ],
      },
    ],
    formulas: [
      { name: "Equivalent weight", expression: "Eq wt = M/z", description: "Molar mass / charge" },
      { name: "CEC units", expression: "1 cmol(+)/kg = 1 meq/100g", description: "Equivalent expressions" },
      { name: "Total CEC", expression: "CEC = Σ exch. cations = Ca²⁺+Mg²⁺+K⁺+Na⁺+H⁺+Al³⁺", description: "Sum of all exchangeable cations" },
      { name: "Base saturation", expression: "%BS = (Σ bases / CEC) × 100", description: "Fertility indicator" },
      { name: "Effective CEC", expression: "ECEC = Σ bases + extractable Al³⁺ + H⁺ (unbuffered)", description: "At actual soil pH" },
      { name: "Gapon coefficient", expression: "K_G = (Na_exch / √(Ca+Mg)_exch) × (√(Ca+Mg)_soln / Na_soln)", description: "Used in SAR derivation" },
      { name: "Lyotropic series", expression: "Li⁺ < Na⁺ < K⁺ < Mg²⁺ < Ca²⁺ < Ba²⁺ < Al³⁺", description: "Replaceability order" },
    ],
    quickPoints: [
      "CEC units: cmol(+)/kg = meq/100g; Ca²⁺ eq wt 20, Mg²⁺ 12.15, Na⁺ 23",
      "CEC ranges: humus (150-300) > vermiculite (100-150) > smectite (80-100) > illite (10-40) > kaolinite (3-15)",
      "Permanent charge from isomorphous substitution; variable from –COOH, –OH deprotonation",
      "Bases (Ca²⁺, Mg²⁺, K⁺, Na⁺); Acids (H⁺, Al³⁺)",
      "Base saturation = Σ bases / CEC × 100; fertile > 80%",
      "Lyotropic series: higher charge and lower hydrated radius = stronger held",
      "Liming (Ca²⁺) displaces Al³⁺ in acid soils; gypsum displaces Na⁺ in sodic soils",
      "Standard CEC measurement: NH₄OAc (pH 7) saturation-displacement method",
    ],
  },

  // ===========================================================
  // chem-m3-t6 — Sodium Absorption Ratio (SAR)
  // ===========================================================
  {
    id: "chem-m3-t6",
    moduleId: "chem-m3",
    subjectId: "chemistry",
    title: "Sodium Absorption Ratio (SAR)",
    slug: "sodium-absorption-ratio",
    readingTime: 7,
    summary:
      "SAR formula, sodic vs saline soils, exchangeable sodium percentage (ESP), soil structure degradation, RSC (residual sodium carbonate), irrigation water classification, reclamation (gypsum).",
    gateTags: ["Sodium absorption ratio"],
    content: [
      { type: "h2", text: "The Sodium Problem in Soils", id: "intro" },
      {
        type: "p",
        text: "Excessive Na⁺ in irrigation water or soil causes structural degradation — Na⁺ disperses clay particles, breaks down aggregates, reduces permeability and causes surface crusting. This is sodicity, distinct from salinity (excess total salts). The Sodium Adsorption Ratio (SAR) quantifies the relative proportion of Na⁺ to divalent Ca²⁺ and Mg²⁺ in solution, predicting whether Na⁺ will exchange onto soil CEC sites and damage structure.",
      },
      {
        type: "definition",
        term: "Sodium Adsorption Ratio (SAR)",
        text: "The ratio of Na⁺ concentration to the square root of the average of Ca²⁺ and Mg²⁺ concentrations (each in meq/L or mmol(+)/L) in soil solution or irrigation water: SAR = [Na⁺] / √(([Ca²⁺]+[Mg²⁺])/2). It predicts the tendency of Na⁺ to enter the exchange complex.",
      },
      { type: "h2", text: "SAR Formula", id: "sar-formula" },
      {
        type: "formula",
        text: "SAR = [Na⁺] / √(([Ca²⁺] + [Mg²⁺]) / 2)",
        caption: "Concentrations in meq/L (= mmol(+)/L) at 25 °C",
      },
      {
        type: "p",
        text: "The square-root average reflects valence dilution: divalent cations are held twice as strongly as monovalent Na⁺, so the effective counter-ion concentration is the average divided by 2. The square root arises from the Gapon exchange equilibrium (Ca-Na exchange reaction stoichiometry).",
      },
      {
        type: "example",
        title: "SAR Calculation",
        text: "Irrigation water has Na⁺ = 23 mg/L, Ca²⁺ = 40 mg/L, Mg²⁺ = 24 mg/L. Convert to meq/L: Na⁺ = 23/23 = 1.0; Ca²⁺ = 40/20 = 2.0; Mg²⁺ = 24/12.15 = 1.98 ≈ 2.0 meq/L. SAR = 1.0 / √((2.0+2.0)/2) = 1.0 / √2 = 0.71. → Excellent water class (SAR < 10).",
      },
      { type: "h2", text: "Relation between SAR & ESP", id: "sar-esp" },
      {
        type: "p",
        text: "Exchangeable Sodium Percentage (ESP) is the percentage of CEC occupied by Na⁺ — measured directly from soil extract. ESP is laborious to measure; SAR is easily obtained from a saturation extract or irrigation water sample. The two are empirically related by the US Salinity Lab relation:",
      },
      {
        type: "formula",
        text: "ESP ≈ (100 × SAR) / (1 + (0.015 × SAR))    (US Salinity Lab, 1954)",
        caption: "Empirical SAR → ESP conversion",
      },
      {
        type: "p",
        text: "At low SAR (<30), ESP ≈ SAR. Soil is 'sodic' when ESP ≥ 15 (or SAR ≥ 13). SAR is a practical proxy used in routine irrigation water classification.",
      },
      { type: "h2", text: "Saline, Sodic, and Saline-Sodic Soils", id: "soil-classification" },
      {
        type: "table",
        headers: ["Soil Type", "EC (dS/m)", "ESP (%)", "pH", "Characteristics"],
        rows: [
          ["Normal", "< 4", "< 15", "6.5-7.5", "Productive, well-structured"],
          ["Saline", "> 4", "< 15", "< 8.5", "White salt crust; high salts; flocculated structure; can be reclaimed by leaching"],
          ["Sodic (non-saline)", "< 4", "> 15", "> 8.5", "Dispersed, low permeability, dark crust; needs gypsum + leaching"],
          ["Saline-sodic", "> 4", "> 15", "< 8.5 (drops on leaching)", "Both problems; careful reclamation — gypsum then leach, else becomes sodic"],
        ],
        caption: "US Salinity Lab classification of problem soils",
      },
      { type: "h2", text: "Irrigation Water Quality Classification", id: "water-quality" },
      {
        type: "p",
        text: "US Salinity Lab classifies irrigation water on a 2-axis diagram: salinity (EC) and sodicity hazard (SAR). C4-S4 water is unsuitable for irrigation; C2-S1 is good for most crops and soils.",
      },
      {
        type: "table",
        headers: ["SAR", "Na Hazard", "EC (dS/m)", "Salinity Hazard", "Suitability"],
        rows: [
          ["S1: 0-10", "Low", "C1: 0-0.25", "Low", "Safe for all soils/crops"],
          ["S2: 10-18", "Medium", "C2: 0.25-0.75", "Medium", "Sensitive crops affected"],
          ["S3: 18-26", "High", "C3: 0.75-2.25", "High", "Need amendments + drainage"],
          ["S4: > 26", "Very high", "C4: > 2.25", "Very high", "Generally unsuitable"],
        ],
        caption: "US Salinity Lab irrigation water classification",
      },
      { type: "h2", text: "Residual Sodium Carbonate (RSC)", id: "rsc" },
      {
        type: "p",
        text: "When irrigation water contains more CO₃²⁻ + HCO₃⁻ than Ca²⁺ + Mg²⁺, the excess carbonate precipitates Ca and Mg as CaCO₃ and MgCO₃ on concentration by evaporation — increasing the SAR (sodicity risk). The Residual Sodium Carbonate (RSC) measures this hazard:",
      },
      {
        type: "formula",
        text: "RSC = [CO₃²⁻ + HCO₃⁻] − [Ca²⁺ + Mg²⁺]   (meq/L)",
        caption: "If RSC > 2.5 meq/L → unsuitable; 1.25-2.5 marginal; < 1.25 safe",
      },
      { type: "h2", text: "Why Excess Na⁺ Damages Soil Structure", id: "na-damage" },
      {
        type: "ul",
        items: [
          "Na⁺ has a large hydration shell and lower charge density than Ca²⁺ — weakly held in diffuse layer",
          "High Na⁺/Ca²⁺ ratio expands the diffuse double layer → clay particles repel each other → dispersion",
          "Dispersed clay clogs soil pores → reduces hydraulic conductivity & aeration",
          "Surface crusting after rain, hard-setting when dry, poor seedling emergence",
          "High pH (8.5-10) from Na₂CO₃ hydrolysis: Na₂CO₃ + H₂O ⇌ 2NaOH + CO₂",
          "Micronutrient deficiencies (Fe, Zn, Mn) at high pH"
        ],
      },
      { type: "h2", text: "Reclamation of Sodic Soils", id: "reclamation" },
      {
        type: "p",
        text: "Sodic soil reclamation requires (1) replacing exchangeable Na⁺ with Ca²⁺ (soluble Ca source) and (2) leaching out the displaced Na⁺. Gypsum (CaSO₄·2H₂O) is the most common amendment because it provides Ca²⁺ without raising pH (unlike lime CaCO₃ which is too slow).",
      },
      {
        type: "formula",
        text: "2 Na⁺_exch + CaSO₄ → Ca²⁺_exch + Na₂SO₄ (leached)",
        caption: "Gypsum amendment reaction",
      },
      {
        type: "p",
        text: "Gypsum requirement (GR) = amount of gypsum needed to lower ESP from current to target value (usually 10). Formula:",
      },
      {
        type: "formula",
        text: "GR (t/ha) = (1.725 × d × ρ_b × CEC × (ESP_i − ESP_f)) / 100",
        caption: "d = depth (m), ρ_b = bulk density (Mg/m³), CEC in cmol(+)/kg",
      },
      {
        type: "ul",
        items: [
          "Gypsum (CaSO₄·2H₂O): soluble enough; 5-15 t/ha typical rate",
          "Pyrite (FeS₂) — oxidises to FeSO₄ + H₂SO₄ → provides Ca²⁺ + acidity",
          "Sulphuric acid (H₂SO₄) — direct acidification; dissolves native CaCO₃",
          "Elemental S — oxidised by Thiobacillus to H₂SO₄ over months",
          "Organic amendments (FYM, compost) — improve aggregation & microbial activity",
          "Rice cultivation — puddling + leaching helps Na removal"
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE favourite: 'A water sample has Na⁺ = 460 mg/L, Ca²⁺ = 40 mg/L, Mg²⁺ = 24 mg/L. Calculate SAR.' Convert to meq/L: Na⁺ = 460/23 = 20; Ca²⁺ = 40/20 = 2; Mg²⁺ = 24/12.15 = 1.98 ≈ 2. SAR = 20/√((2+2)/2) = 20/√2 = 14.1. → S2 (medium Na hazard). Use with caution on sensitive soils; gypsum amendment recommended.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Common pitfall: SAR formula uses meq/L (= mmol(+)/L), NOT mg/L directly. Always convert mg/L → meq/L by dividing by equivalent weight (Na⁺ 23, Ca²⁺ 20, Mg²⁺ 12.15) before applying the SAR formula. Also use average of Ca+Mg inside the square root — many students forget the /2.",
      },
      { type: "hr" },
      { type: "h2", text: "Summary & Key Takeaways", id: "summary" },
      {
        type: "ul",
        items: [
          "SAR = [Na⁺] / √(([Ca²⁺]+[Mg²⁺])/2), with concentrations in meq/L",
          "SAR is a proxy for ESP via ESP ≈ 100·SAR/(1+0.015·SAR)",
          "Sodic soil: ESP ≥ 15 (or SAR ≥ 13); Saline: EC > 4 dS/m, ESP < 15",
          "Na⁺ disperses clay by expanding diffuse double layer → low permeability",
          "RSC = (CO₃²⁻ + HCO₃⁻) − (Ca²⁺ + Mg²⁺); RSC > 2.5 = unsuitable",
          "Irrigation water: S1 (<10) low, S2 (10-18) medium, S3 (18-26) high, S4 (>26) very high Na hazard",
          "Reclamation: Gypsum (CaSO₄·2H₂O) replaces Na⁺; leach out Na₂SO₄",
          "Gypsum requirement = function of bulk density, CEC, depth, ESP drop needed",
        ],
      },
    ],
    formulas: [
      { name: "SAR", expression: "SAR = [Na⁺] / √(([Ca²⁺] + [Mg²⁺]) / 2)", description: "All concentrations in meq/L" },
      { name: "SAR-ESP relation", expression: "ESP ≈ (100·SAR)/(1 + 0.015·SAR)", description: "US Salinity Lab empirical" },
      { name: "RSC", expression: "RSC = [CO₃²⁻ + HCO₃⁻] − [Ca²⁺ + Mg²⁺]", description: "Residual sodium carbonate; meq/L" },
      { name: "Gypsum reaction", expression: "2 Na⁺_exch + CaSO₄ → Ca²⁺_exch + Na₂SO₄", description: "Sodic soil reclamation" },
      { name: "Na₂CO₃ hydrolysis", expression: "Na₂CO₃ + H₂O ⇌ 2 NaOH + CO₂ (pH > 8.5)", description: "Sodic soil alkalinity source" },
      { name: "Gypsum Requirement", expression: "GR (t/ha) = 1.725 × d × ρ_b × CEC × (ESP_i − ESP_f)/100", description: "Amount of gypsum needed" },
    ],
    quickPoints: [
      "SAR = [Na⁺]/√(([Ca²⁺]+[Mg²⁺])/2), all in meq/L (divide mg/L by eq wt)",
      "Sodic soil: ESP ≥ 15 (or SAR ≥ 13); Saline soil: EC > 4 dS/m",
      "Saline-sodic requires gypsum + leaching (else becomes sodic)",
      "SAR-to-ESP: ESP ≈ 100·SAR/(1+0.015·SAR)",
      "RSC > 2.5 meq/L unsuitable; < 1.25 safe",
      "Na⁺ disperses clay → breaks aggregates → low permeability & crusting",
      "Na₂CO₃ hydrolysis → high pH (>8.5); micronutrient deficiencies",
      "Reclamation: gypsum (CaSO₄·2H₂O) replaces Na⁺; leach out Na₂SO₄",
    ],
  },
];
