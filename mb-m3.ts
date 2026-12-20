import type { Topic } from "@/lib/types";

export const mbM3: Topic[] = [
  // ============================================================
  // mb-m3-t1: Anabolism & Catabolism
  // ============================================================
  {
    id: "mb-m3-t1",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "Anabolism & Catabolism",
    slug: "anabolism-catabolism",
    readingTime: 7,
    summary:
      "Metabolism overview, anabolic vs catabolic pathways, energy coupling, ATP as energy currency, redox carriers (NADH/NADPH/FADH₂).",
    gateTags: ["Anabolism and catabolism"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Metabolism is the sum of all biochemical reactions that occur in a living cell. It is divided into two complementary branches: catabolism (degradative — large molecules broken down, releasing energy) and anabolism (biosynthetic — small precursors built up, consuming energy). The two are tightly coupled: catabolic pathways generate ATP and reducing equivalents (NADH, FADH₂) that drive anabolic reactions. The integration is achieved through common intermediates (e.g. pyruvate, acetyl-CoA) and shared cofactors (ATP, NAD⁺/NADH, NADP⁺/NADPH).",
      },
      {
        type: "definition",
        term: "Metabolism",
        text: "The totality of chemical reactions occurring in a cell, comprising catabolism (degradation, energy-yielding) and anabolism (biosynthesis, energy-consuming).",
      },
      {
        type: "h2",
        text: "Catabolism vs Anabolism",
        id: "comparison",
      },
      {
        type: "table",
        headers: ["Feature", "Catabolism", "Anabolism"],
        rows: [
          ["Direction", "Large → small molecules", "Small → large molecules"],
          ["Energy", "Exergonic (ΔG < 0); releases energy", "Endergonic (ΔG > 0); consumes energy"],
          ["Electrons", "Oxidation (donates e⁻); NAD⁺ → NADH", "Reduction (accepts e⁻); NADPH → NADP⁺"],
          ["Coupling", "ADP → ATP (phosphorylation)", "ATP → ADP + Pi"],
          ["Examples", "Glycolysis, TCA cycle, β-oxidation", "Gluconeogenesis, protein synthesis, fatty acid synthesis"],
          ["Pathway blocks", "Branch-point convergent", "Divergent (few precursors → many products)"],
          ["Enzymes unique to", "—", "Gluconeogenesis (PEPCK, FBPase), lipogenesis (ACC, FAS)"],
        ],
        caption: "Table 1 — Catabolism vs anabolism",
      },
      {
        type: "h2",
        text: "Energy Currency — ATP",
        id: "atp",
      },
      {
        type: "p",
        text: "Adenosine triphosphate (ATP) is the universal energy currency of cells. Hydrolysis of its terminal phosphoanhydride bond releases about 30.5 kJ/mol under standard conditions (ΔG°′), and substantially more (about 50 kJ/mol) under intracellular conditions because the products ADP and Pi are kept at low concentration.",
      },
      {
        type: "formula",
        text: "ATP + H₂O → ADP + Pi    ΔG°′ = −30.5 kJ/mol",
        caption: "Hydrolysis of ATP to ADP + inorganic phosphate",
      },
      {
        type: "formula",
        text: "ATP + H₂O → AMP + PPi    ΔG°′ = −45.6 kJ/mol",
        caption: "Hydrolysis of ATP to AMP + pyrophosphate (further PPi → 2 Pi drives reactions forward)",
      },
      {
        type: "h2",
        text: "Redox Carriers",
        id: "redox",
      },
      {
        type: "table",
        headers: ["Carrier", "Reduced form", "Oxidised form", "Role"],
        rows: [
          ["NAD⁺ / NADH", "NADH", "NAD⁺", "Electron carrier in catabolism (e.g. glycolysis, TCA)"],
          ["NADP⁺ / NADPH", "NADPH", "NADP⁺", "Electron donor in anabolism (e.g. biosynthesis, photosynthesis)"],
          ["FAD / FADH₂", "FADH₂", "FAD", "Prosthetic group (e.g. succinate dehydrogenase, acyl-CoA dehydrogenase)"],
          ["FMN / FMNH₂", "FMNH₂", "FMN", "Prosthetic group in Complex I"],
          ["Coenzyme Q (ubiquinone)", "UQH₂ (CoQH₂)", "UQ (CoQ)", "Mobile electron carrier in ETC"],
          ["Cytochrome c", "Fe²⁺", "Fe³⁺", "Mobile e⁻ carrier between Complex III and IV"],
        ],
        caption: "Table 2 — Major redox carriers",
      },
      {
        type: "formula",
        text: "NAD⁺ + 2 H → NADH + H⁺    (2e⁻ + 1H⁺)",
        caption: "Nicotinamide carriers transfer hydride (H⁻)",
      },
      {
        type: "h2",
        text: "Energy Coupling",
        id: "coupling",
      },
      {
        type: "p",
        text: "Endergonic reactions are driven by coupling to exergonic ones — typically ATP hydrolysis. Example: glucose + Pi → glucose-6-phosphate (ΔG°′ = +13.8 kJ/mol) is unfavourable, but coupled with ATP → ADP + Pi (ΔG°′ = −30.5 kJ/mol), the net reaction glucose + ATP → G6P + ADP has ΔG°′ = −16.7 kJ/mol (spontaneous).",
      },
      {
        type: "formula",
        text: "Glucose + ATP → Glucose-6-phosphate + ADP    ΔG°′ = −16.7 kJ/mol",
        caption: "Hexokinase reaction — driven by ATP hydrolysis",
      },
      {
        type: "h2",
        text: "Classification of Microbes by Energy & Carbon Source",
        id: "classification",
      },
      {
        type: "table",
        headers: ["Criterion", "Source", "Term", "Example"],
        rows: [
          ["Energy", "Light", "Phototroph", "Cyanobacteria, algae"],
          ["Energy", "Chemical", "Chemotroph", "E. coli, methanogens"],
          ["Electron", "Inorganic", "Lithotroph", "Nitrosomonas, Thiobacillus"],
          ["Electron", "Organic", "Organotroph", "Most bacteria, animals"],
          ["Carbon", "CO₂", "Autotroph", "Cyanobacteria, nitrifiers"],
          ["Carbon", "Organic", "Heterotroph", "E. coli, animals, fungi"],
        ],
        caption: "Table 3 — Nutritional classification (energy × electron × carbon)",
      },
      {
        type: "callout",
        variant: "exam",
        text: "Common combined terms: photoautotroph (cyanobacteria, plants), photoheterotroph (purple non-sulphur bacteria), chemoautotroph (Nitrosomonas, Thiobacillus — nitrifiers), chemoheterotroph (E. coli, animals). All four combinations exist among microbes — this diversity is unique to prokaryotes.",
      },
      {
        type: "h2",
        text: "Amphibolic Pathways",
        id: "amphibolic",
      },
      {
        type: "ul",
        items: [
          "Pathways with both catabolic and anabolic roles — TCA cycle is the classic example.",
          "TCA cycle intermediates (α-KG, succinyl-CoA, OAA) are precursors for amino acid biosynthesis.",
          "Anaplerotic reactions replenish TCA intermediates removed for biosynthesis — e.g. PEP carboxylase: PEP + CO₂ → OAA.",
          "Glycolysis is largely catabolic; gluconeogenesis uses different enzymes (PEPCK, FBPase) to bypass irreversible steps.",
        ],
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Metabolism = catabolism (degrade, release energy) + anabolism (build, consume energy).",
          "ATP hydrolysis releases ΔG°′ = −30.5 kJ/mol — universal energy currency.",
          "NADH/FADH₂ — catabolic electron carriers; NADPH — anabolic electron donor.",
          "TCA cycle is amphibolic — both catabolic and anabolic.",
          "Microbes classified by energy (photo-/chemo-), electron (litho-/organo-), carbon (auto-/hetero-) sources.",
        ],
      },
    ],
    formulas: [
      {
        name: "ATP hydrolysis",
        expression: "ATP + H₂O → ADP + Pi;  ΔG°′ = −30.5 kJ/mol",
        description: "Universal energy currency reaction.",
      },
      {
        name: "ATP → AMP + PPi",
        expression: "ATP + H₂O → AMP + PPi;  ΔG°′ = −45.6 kJ/mol",
        description: "Greater energy release; PPi hydrolysis pulls reaction.",
      },
      {
        name: "NAD⁺ reduction",
        expression: "NAD⁺ + 2H → NADH + H⁺",
        description: "Hydride transfer to nicotinamide.",
      },
      {
        name: "Coupled reaction (hexokinase)",
        expression: "Glucose + ATP → Glucose-6-P + ADP;  ΔG°′ = −16.7 kJ/mol",
        description: "Coupling drives unfavourable phosphorylation.",
      },
      {
        name: "Free energy relation",
        expression: "ΔG = ΔG°′ + RT ln Q",
        description: "Mass-action: actual ΔG depends on reactant concentrations.",
      },
    ],
    quickPoints: [
      "Catabolism = degrade + release energy; anabolism = build + consume energy.",
      "ATP hydrolysis ΔG°′ = −30.5 kJ/mol; ATP→AMP+PPi = −45.6 kJ/mol.",
      "NADH/FADH₂ = catabolic e⁻ carriers; NADPH = anabolic e⁻ donor.",
      "TCA cycle = amphibolic (both catabolic + anabolic).",
      "Photo-/chemo- = energy; litho-/organo- = electron; auto-/hetero- = carbon.",
      "Chemoautotrophs (nitrifiers) fix CO₂ using energy from NH₄⁺ oxidation.",
      "Coupling: exergonic ATP hydrolysis drives endergonic biosynthesis.",
      "Gluconeogenesis bypasses irreversible glycolysis steps with PEPCK/FBPase.",
    ],
  },

  // ============================================================
  // mb-m3-t2: Phosphorylation
  // ============================================================
  {
    id: "mb-m3-t2",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "Phosphorylation",
    slug: "phosphorylation-types",
    readingTime: 8,
    summary:
      "Three modes of phosphorylation: substrate-level, oxidative, photophosphorylation; chemiosmosis; ATP synthase; PMF; comparison across metabolic modes.",
    gateTags: ["Phosphorylation"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Phosphorylation is the synthesis of ATP from ADP and inorganic phosphate (Pi). Cells use three distinct mechanisms: substrate-level phosphorylation (direct transfer of phosphate from a high-energy intermediate), oxidative phosphorylation (energy from electron transport via PMF), and photophosphorylation (light-driven PMF). The latter two share a common mechanism — chemiosmotic coupling via proton motive force (Mitchell, 1961 Nobel).",
      },
      {
        type: "definition",
        term: "Phosphorylation (ATP synthesis)",
        text: "Endergonic formation of ATP from ADP + Pi; powered by (a) high-energy phosphorylated intermediates (substrate-level), (b) electron transport (oxidative), or (c) light-driven electron transport (photophosphorylation).",
      },
      {
        type: "h2",
        text: "Substrate-Level Phosphorylation (SLP)",
        id: "slp",
      },
      {
        type: "p",
        text: "ATP is formed by direct transfer of a phosphate group from a high-energy phosphorylated intermediate (e.g. 1,3-bisphosphoglycerate, PEP, succinyl-CoA) to ADP. No electron transport chain or proton gradient is required. SLP operates in both aerobic and anaerobic metabolism.",
      },
      {
        type: "formula",
        text: "1,3-Bisphosphoglycerate + ADP → 3-Phosphoglycerate + ATP    (Phosphoglycerate kinase)",
        caption: "Step 7 of glycolysis — generates 2 ATP per glucose",
      },
      {
        type: "formula",
        text: "Phosphoenolpyruvate (PEP) + ADP → Pyruvate + ATP    (Pyruvate kinase)",
        caption: "Step 10 of glycolysis — generates 2 ATP per glucose",
      },
      {
        type: "formula",
        text: "Succinyl-CoA + GDP + Pi → Succinate + GTP + CoA    (Succinyl-CoA synthetase)",
        caption: "TCA cycle step 5; GTP → ATP by nucleoside diphosphate kinase",
      },
      {
        type: "h2",
        text: "Oxidative Phosphorylation (OxPhos)",
        id: "oxphos",
      },
      {
        type: "p",
        text: "OxPhos is the major ATP-producing mechanism in aerobic cells. Electrons from NADH and FADH₂ are passed through the electron transport chain (Complex I → III → IV, or II → III → IV) to O₂. The energy released pumps protons across the membrane, generating a proton motive force (PMF) that drives ATP synthase.",
      },
      {
        type: "formula",
        text: "NADH + H⁺ + ½ O₂ + 3 ADP + 3 Pi → NAD⁺ + H₂O + 3 ATP",
        caption: "Overall: 1 NADH ≈ 3 ATP (P/O = 3)",
      },
      {
        type: "formula",
        text: "FADH₂ + ½ O₂ + 2 ADP + 2 Pi → FAD + H₂O + 2 ATP",
        caption: "Overall: 1 FADH₂ ≈ 2 ATP (P/O = 2; enters at Complex II)",
      },
      {
        type: "h2",
        text: "Photophosphorylation",
        id: "photophosphorylation",
      },
      {
        type: "p",
        text: "Photophosphorylation occurs in photosynthetic bacteria, cyanobacteria, algae and plants. Light excites chlorophyll, ejecting electrons that flow through an electron transport chain generating PMF, which drives ATP synthase. Two modes:",
      },
      {
        type: "ul",
        items: [
          "Cyclic photophosphorylation — electrons cycle from photosystem I (P700) through cytochrome b₆f and back. Produces only ATP; no NADPH or O₂. Common in many photosynthetic bacteria.",
          "Non-cyclic photophosphorylation — electrons flow from water (PSII, P680) → NADP⁺ (PSI, P700) producing ATP + NADPH + O₂. Found in cyanobacteria, algae, plants.",
        ],
      },
      {
        type: "formula",
        text: "Light → Photosystem → ETC → PMF → ATP synthase → ATP",
        caption: "Light energy converted to chemical (ATP) energy via chemiosmosis",
      },
      {
        type: "h2",
        text: "Chemiosmotic Theory (Peter Mitchell, 1961)",
        id: "chemiosmosis",
      },
      {
        type: "ul",
        items: [
          "Electron transport pumps protons across membrane, generating electrochemical gradient (PMF).",
          "PMF has two components: chemical (ΔpH) and electrical (Δψ).",
          "Protons return via ATP synthase (F₀F₁ complex) — drives ATP synthesis.",
          "Uncouplers (DNP, CCCP) collapse PMF → no ATP synthesis but electron transport continues.",
          "Key evidence: reconstituted artificial PMF drives ATP synthesis in dark.",
        ],
      },
      {
        type: "h2",
        text: "ATP Synthase (F₀F₁ Complex)",
        id: "atp-synthase",
      },
      {
        type: "ul",
        items: [
          "F₀ — transmembrane proton channel (subunit a + c-ring of 8–15 c subunits depending on organism).",
          "F₁ — peripheral catalytic head (α₃β₃γδε); β-subunits catalyse ATP synthesis.",
          "Rotary mechanism: H⁺ flow through F₀ rotates c-ring → rotates γ-subunit → conformational changes in β → ATP formed.",
          "Number of H⁺ per ATP = (c-ring subunits) / 3 ≈ 3–5.",
          "Reversible: F₁ can also hydrolyse ATP and pump H⁺ out (F₀F₁ ATPase direction).",
        ],
      },
      {
        type: "table",
        headers: ["Phosphorylation type", "Source of energy", "Location", "Examples"],
        rows: [
          ["Substrate-level", "High-energy phosphorylated intermediate", "Cytoplasm / matrix", "Glycolysis, TCA cycle"],
          ["Oxidative", "Electron transport (PMF)", "Plasma membrane (prok) / inner mito membrane (euk)", "Aerobic respiration"],
          ["Photophosphorylation", "Light → electron transport → PMF", "Thylakoid / chromatophore", "Cyanobacteria, algae, plants"],
        ],
        caption: "Table 1 — Three modes of phosphorylation",
      },
      {
        type: "h2",
        text: "P/O Ratio",
        id: "po-ratio",
      },
      {
        type: "definition",
        term: "P/O ratio",
        text: "Number of ATP molecules synthesised per pair of electrons (per O atom reduced). Theoretical: NADH → 3, FADH₂ → 2. Measured values are lower (≈2.5 and 1.5) in mammalian mitochondria due to proton leak and H⁺/ATP ratio of ~4.",
      },
      {
        type: "formula",
        text: "P/O (NADH) = 3   (theoretical, prokaryotic ideal)  ;  P/O (FADH₂) = 2",
        caption: "P/O ratio = ATP per pair of electrons",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) 3 modes of phosphorylation — substrate-level, oxidative, photophosphorylation; (2) Substrate-level sites in glycolysis (PGK step 7, PK step 10) and TCA (succinyl-CoA synthetase); (3) OxPhos P/O = 3 (NADH), 2 (FADH₂); (4) Chemiosmotic theory — Mitchell 1961; (5) F₀F₁ ATP synthase ~3–4 H⁺/ATP; (6) Cyclic photophos = ATP only; non-cyclic = ATP + NADPH + O₂.",
      },
      {
        type: "h2",
        text: "Uncouplers of OxPhos",
        id: "uncouplers",
      },
      {
        type: "ul",
        items: [
          "2,4-Dinitrophenol (DNP) — lipophilic proton carrier; carries H⁺ across membrane; collapses PMF.",
          "Carbonyl cyanide m-chlorophenyl hydrazone (CCCP), FCCP — protonophores.",
          "Oligomycin — directly inhibits F₀F₁ ATP synthase (blocks H⁺ channel).",
          "Cyanide, CO, azide — inhibit Complex IV (cytochrome c oxidase).",
          "Rotenone, amytal — inhibit Complex I.",
          "Antimycin A — inhibits Complex III.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — ATP from a glucose molecule (aerobic)",
        text: "Per glucose completely oxidised to CO₂ + H₂O: Glycolysis (cytoplasm): net +2 ATP (SLP) + 2 NADH. Pyruvate → acetyl-CoA (mitochondria): +2 NADH. TCA cycle (per acetyl-CoA): +3 NADH + 1 FADH₂ + 1 GTP → × 2 acetyl-CoA = 6 NADH + 2 FADH₂ + 2 GTP. Total SLP: 2 + 2 = 4 ATP. Total NADH: 2 + 2 + 6 = 10; Total FADH₂: 2. OxPhos (P/O=3,2): 10×3 + 2×2 = 30 + 4 = 34 ATP. Gross = 4 + 34 = 38 ATP. Real net (after NADH-shuttle cost ~2 ATP and other losses) ≈ 30–32 ATP in eukaryotes; ≈ 36–38 in prokaryotes (no shuttle cost).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "3 modes: substrate-level, oxidative, photophosphorylation.",
          "SLP occurs in glycolysis (2 sites) and TCA (1 site) — no PMF required.",
          "OxPhos: NADH = 3 ATP (P/O=3), FADH₂ = 2 ATP (P/O=2) theoretically.",
          "Chemiosmotic theory (Mitchell 1961) — PMF drives ATP synthase.",
          "F₀F₁ ATP synthase: ~3–4 H⁺ per ATP.",
          "Cyclic photophos = ATP only; non-cyclic = ATP + NADPH + O₂.",
          "Uncouplers (DNP) collapse PMF → no ATP, but ETC continues.",
        ],
      },
    ],
    formulas: [
      {
        name: "SLP (glycolysis PGK)",
        expression: "1,3-BPG + ADP → 3-PG + ATP (phosphoglycerate kinase)",
        description: "Substrate-level phosphorylation.",
      },
      {
        name: "SLP (glycolysis PK)",
        expression: "PEP + ADP → Pyruvate + ATP (pyruvate kinase)",
        description: "Substrate-level phosphorylation.",
      },
      {
        name: "SLP (TCA)",
        expression: "Succinyl-CoA + GDP + Pi → Succinate + GTP + CoA",
        description: "TCA cycle substrate-level phosphorylation.",
      },
      {
        name: "P/O ratio",
        expression: "P/O(NADH) = 3 ATP;  P/O(FADH₂) = 2 ATP",
        description: "ATP per electron pair.",
      },
      {
        name: "ATP synthase",
        expression: "ADP + Pi + nH⁺_out → ATP + nH⁺_in (n ≈ 3–4)",
        description: "Proton-driven rotary ATP synthase.",
      },
      {
        name: "PMF (Mitchell)",
        expression: "PMF = Δψ − (2.303 RT/F)·ΔpH",
        description: "Electrochemical H⁺ gradient.",
      },
    ],
    quickPoints: [
      "3 modes: substrate-level (direct P transfer), oxidative (PMF), photophosphorylation (light→PMF).",
      "SLP sites: glycolysis PGK (step 7) + PK (step 10); TCA succinyl-CoA synthetase (step 5).",
      "OxPhos: NADH → 3 ATP (P/O=3); FADH₂ → 2 ATP (P/O=2).",
      "Chemiosmotic theory — Peter Mitchell 1961 (Nobel 1978).",
      "F₀F₁ ATP synthase ~3–4 H⁺/ATP; c-ring rotation drives γ-subunit.",
      "Cyclic photophos (PSI only) = ATP only; non-cyclic = ATP + NADPH + O₂.",
      "DNP, CCCP = uncouplers; oligomycin inhibits F₀F₁; cyanide blocks Complex IV.",
      "Aerobic glucose: ~38 ATP theoretical (prokaryote); ~30–32 eukaryote.",
    ],
  },

  // ============================================================
  // mb-m3-t3: Glycolysis (EMP Pathway)
  // ============================================================
  {
    id: "mb-m3-t3",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "Glycolysis (EMP Pathway)",
    slug: "glycolysis",
    readingTime: 10,
    summary:
      "Embden–Meyerhof–Parnas pathway — 10-step conversion of glucose to pyruvate, net 2 ATP + 2 NADH, regulation, alternate pathways (ED, pentose phosphate).",
    gateTags: ["Glycolysis"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Glycolysis (Embden–Meyerhof–Parnas, EMP pathway) is the universal cytoplasmic pathway that converts one molecule of glucose (6C) into two molecules of pyruvate (3C), with net production of 2 ATP and 2 NADH. It operates in both aerobic and anaerobic conditions (no O₂ required) and is the gateway to all central metabolism: pyruvate enters the TCA cycle (aerobic), is reduced to lactate/ethanol (fermentation), or converted to acetyl-CoA.",
      },
      {
        type: "definition",
        term: "Glycolysis (EMP pathway)",
        text: "10-step cytoplasmic pathway converting glucose (C₆H₁₂O₆) to 2 pyruvate (C₃H₃O₃⁻), with net yield of 2 ATP (4 produced − 2 consumed) and 2 NADH. Universally present in living cells; does not require O₂.",
      },
      {
        type: "h2",
        text: "Overall Reaction",
        id: "overall",
      },
      {
        type: "formula",
        text: "Glucose + 2 NAD⁺ + 2 ADP + 2 Pi → 2 Pyruvate + 2 NADH + 2 H⁺ + 2 ATP + 2 H₂O",
        caption: "Net reaction of glycolysis (per glucose molecule)",
      },
      {
        type: "diagram",
        visualId: "glycolysis-pathway",
      },
      {
        type: "h2",
        text: "The 10 Steps",
        id: "steps",
      },
      {
        type: "steps",
        title: "Glycolysis step-by-step",
        steps: [
          { label: "1. Glucose → G6P", detail: "Hexokinase (ATP→ADP). Phosphorylation traps glucose in cell. Irreversible." },
          { label: "2. G6P → F6P", detail: "Phosphoglucose isomerase. Aldose → ketose rearrangement." },
          { label: "3. F6P → F1,6BP", detail: "Phosphofructokinase-1 (PFK-1) (ATP→ADP). Rate-limiting, committed step; allosterically regulated. Irreversible." },
          { label: "4. F1,6BP → DHAP + GAP", detail: "Aldolase. 6C → two 3C sugars (dihydroxyacetone-P + glyceraldehyde-3-P)." },
          { label: "5. DHAP → GAP", detail: "Triose phosphate isomerase. Only GAP continues; net 2 GAP per glucose." },
          { label: "6. GAP + Pi → 1,3-BPG + NADH", detail: "Glyceraldehyde-3-phosphate dehydrogenase. NAD⁺ → NADH; substrate phosphorylated (energy conserved)." },
          { label: "7. 1,3-BPG + ADP → 3-PG + ATP", detail: "Phosphoglycerate kinase. Substrate-level phosphorylation (ATP). ×2 per glucose." },
          { label: "8. 3-PG → 2-PG", detail: "Phosphoglycerate mutase. Phosphate moves from C3 to C2." },
          { label: "9. 2-PG → PEP + H₂O", detail: "Enolase. Dehydration; produces high-energy enol phosphate." },
          { label: "10. PEP + ADP → Pyruvate + ATP", detail: "Pyruvate kinase. Substrate-level phosphorylation. ×2 per glucose. Irreversible." },
        ],
      },
      {
        type: "h2",
        text: "Energy Bookkeeping",
        id: "energy",
      },
      {
        type: "table",
        headers: ["Step", "Reaction", "ATP change", "NADH change"],
        rows: [
          ["1", "Hexokinase", "−1", "0"],
          ["3", "PFK-1", "−1", "0"],
          ["6", "GAPDH (×2)", "0", "+2"],
          ["7", "PGK (×2)", "+2", "0"],
          ["10", "PK (×2)", "+2", "0"],
          ["Net per glucose", "—", "+2", "+2"],
        ],
        caption: "Table 1 — Energy accounting in glycolysis",
      },
      {
        type: "formula",
        text: "Net: Glucose + 2 ADP + 2 Pi + 2 NAD⁺ → 2 Pyruvate + 2 ATP + 2 NADH + 2 H⁺ + 2 H₂O",
        caption: "Per glucose: +2 ATP (SLP) + 2 NADH",
      },
      {
        type: "h2",
        text: "Three Irreversible / Regulated Steps",
        id: "regulation",
      },
      {
        type: "ul",
        items: [
          "Step 1 — Hexokinase (inhibited by G6P product).",
          "Step 3 — Phosphofructokinase-1 (PFK-1). The COMMITTED rate-limiting step. Activated by F2,6BP, AMP; inhibited by ATP, citrate.",
          "Step 10 — Pyruvate kinase. Activated by F1,6BP (feed-forward); inhibited by ATP, alanine.",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) 10 steps; 3 irreversible (hexokinase, PFK-1, pyruvate kinase); (2) Net yield per glucose = 2 ATP + 2 NADH + 2 pyruvate; (3) PFK-1 is the rate-limiting committed step; (4) Two substrate-level phosphorylation sites: step 7 (PGK) and step 10 (PK); (5) GAPDH (step 6) is the only oxidation step — generates NADH.",
      },
      {
        type: "h2",
        text: "Fate of Pyruvate",
        id: "pyruvate-fate",
      },
      {
        type: "table",
        headers: ["Condition", "Pyruvate becomes", "End products", "Organism / tissue"],
        rows: [
          ["Aerobic", "Acetyl-CoA (pyruvate dehydrogenase)", "CO₂ + H₂O (via TCA + ETC)", "All aerobes"],
          ["Anaerobic (yeast)", "Acetaldehyde → ethanol", "2 Ethanol + 2 CO₂", "Yeast (Saccharomyces)"],
          ["Anaerobic (muscle/bacteria)", "Lactate (lactate dehydrogenase)", "2 Lactate", "Muscle, Lactobacillus"],
          ["Anaerobic (mixed-acid)", "Acetyl-CoA → acetate, formate, lactate, succinate", "Mixed acids + ethanol", "E. coli"],
          ["Anaerobic (butanediol)", "Acetoin → 2,3-butanediol", "2,3-Butanediol + CO₂", "Enterobacter, Klebsiella"],
        ],
        caption: "Table 2 — Pyruvate fates across metabolism",
      },
      {
        type: "h2",
        text: "Alternate Pathways",
        id: "alternate",
      },
      {
        type: "h3",
        text: "Entner–Doudoroff (ED) Pathway",
        id: "ed-pathway",
      },
      {
        type: "ul",
        items: [
          "Glucose → 6-PG → KDPG (2-keto-3-deoxy-6-phosphogluconate) → pyruvate + GAP.",
          "Yields 1 ATP + 1 NADH + 1 NADPH per glucose (less efficient than EMP).",
          "Found in Pseudomonas, Zymomonas, Rhizobium, Agrobacterium, many archaea.",
          "Key enzyme: 2-keto-3-deoxy-6-phosphogluconate (KDPG) aldolase.",
        ],
      },
      {
        type: "h3",
        text: "Pentose Phosphate Pathway (PPP / HMP Shunt)",
        id: "ppp",
      },
      {
        type: "ul",
        items: [
          "Produces NADPH (anabolic reducing power) + ribose-5-phosphate (nucleotide precursor).",
          "Oxidative phase: G6P → 6-PG → ribulose-5-P + CO₂ + 2 NADPH.",
          "Non-oxidative phase: rearrangements catalysed by transketolase and transaldolase → GAP + F6P (can re-enter glycolysis).",
          "Does not produce ATP directly; produces 2 NADPH per G6P.",
        ],
      },
      {
        type: "h2",
        text: "Glycolysis in Wastewater Microbiology",
        id: "wwtp",
      },
      {
        type: "ul",
        items: [
          "Facultative bacteria (E. coli, Pseudomonas) in wastewater use glycolysis for rapid BOD removal under low DO.",
          "Phosphorus-accumulating organisms (PAOs) take up glucose under anaerobic conditions, store as PHA, with PHB formation linked to glycolytic intermediates.",
          "Denitrifiers generate NADH from glycolysis to reduce NO₃⁻ under anoxic conditions.",
          "Anaerobic digester acidogens ferment glucose (via glycolysis) to VFA.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Energy yield",
        text: "Glucose (180 g/mol) → 2 pyruvate. Net 2 ATP (substrate-level). If pyruvate enters TCA + ETC (aerobic): each NADH → 3 ATP; total = 2 (glycolysis SLP) + 2 NADH × 3 (OxPhos) + 2 pyruvate × 15 (TCA + PDH) = 2 + 6 + 30 = 38 ATP per glucose (prokaryotic; eukaryotic ≈ 30–32 due to NADH-shuttle costs).",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic for glycolysis intermediates: 'Good For Fun, Dancing Girls At Bars Have Punishments, Penance, Penalties' — Glucose → G6P → F6P → F1,6BP → DHAP/GAP → 1,3-BPG → 3-PG → 2-PG → PEP → Pyruvate.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Glycolysis: 10 steps; cytoplasmic; no O₂ required.",
          "Net per glucose: 2 pyruvate + 2 ATP (SLP) + 2 NADH.",
          "3 irreversible steps: hexokinase, PFK-1 (rate-limiting committed), pyruvate kinase.",
          "2 SLP sites: phosphoglycerate kinase (step 7), pyruvate kinase (step 10).",
          "1 oxidation step: glyceraldehyde-3-P dehydrogenase (step 6) → NADH.",
          "ED pathway yields 1 ATP + 1 NADPH (Pseudomonas); PPP yields 2 NADPH (anabolic).",
          "Pyruvate fate: aerobic → TCA; anaerobic → lactate, ethanol, mixed acids.",
        ],
      },
    ],
    formulas: [
      {
        name: "Overall glycolysis",
        expression: "Glucose + 2 ADP + 2 Pi + 2 NAD⁺ → 2 Pyruvate + 2 ATP + 2 NADH + 2 H⁺ + 2 H₂O",
        description: "Net reaction — net 2 ATP + 2 NADH per glucose.",
      },
      {
        name: "ATP consumed (preparatory phase)",
        expression: "ATP used = 2 (hexokinase + PFK-1)",
        description: "Phosphorylation investment phase.",
      },
      {
        name: "ATP produced (payoff phase)",
        expression: "ATP produced = 4 (2 PGK + 2 PK);  Net ATP = 4 − 2 = 2",
        description: "Substrate-level phosphorylation in payoff phase.",
      },
      {
        name: "NADH production",
        expression: "2 NADH per glucose (GAPDH ×2)",
        description: "Single oxidation step in glycolysis.",
      },
      {
        name: "ΔG°′ of glycolysis",
        expression: "ΔG°′ ≈ −85 kJ/mol glucose",
        description: "Sufficient to drive ATP synthesis.",
      },
      {
        name: "PFK-1 rate-limiting step",
        expression: "F6P + ATP → F1,6BP + ADP (PFK-1)",
        description: "Committed, regulated step.",
      },
    ],
    quickPoints: [
      "Glycolysis = 10-step EMP pathway; cytoplasmic; no O₂ required.",
      "Net yield per glucose: 2 pyruvate + 2 ATP + 2 NADH.",
      "3 irreversible steps: hexokinase, PFK-1 (rate-limiting), pyruvate kinase.",
      "2 SLP sites: step 7 (PGK) + step 10 (PK).",
      "1 oxidation step: step 6 (GAPDH) → 2 NADH.",
      "Preparatory phase (steps 1–5): uses 2 ATP; payoff phase (6–10): produces 4 ATP + 2 NADH.",
      "ED pathway (Pseudomonas) yields 1 ATP + 1 NADPH per glucose.",
      "PPP produces 2 NADPH per G6P + ribose-5-P for nucleotides.",
    ],
  },

  // ============================================================
  // mb-m3-t4: TCA Cycle (Krebs Cycle)
  // ============================================================
  {
    id: "mb-m3-t4",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "TCA Cycle (Krebs Cycle)",
    slug: "tca-cycle",
    readingTime: 10,
    summary:
      "8-step Krebs cycle (acetyl-CoA → 2 CO₂), 3 NADH + 1 FADH₂ + 1 GTP per acetyl-CoA, amphibolic role, anaplerotic reactions, regulation.",
    gateTags: ["TCA cycle"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "The tricarboxylic acid (TCA) cycle, also known as the Krebs cycle or citric acid cycle, is the central hub of aerobic metabolism. Discovered by Hans Krebs (Nobel 1953), it oxidises acetyl-CoA (2C) to two CO₂ molecules in a cyclical series of 8 reactions, generating 3 NADH, 1 FADH₂ and 1 GTP (→ATP) per acetyl-CoA. TCA intermediates are also precursors for amino acid and porphyrin biosynthesis — making it amphibolic (both catabolic and anabolic).",
      },
      {
        type: "definition",
        term: "TCA (Krebs) Cycle",
        text: "Cyclic 8-step pathway in mitochondrial matrix (euk) or cytoplasm (prok) that oxidises acetyl-CoA to 2 CO₂, yielding per acetyl-CoA: 3 NADH + 1 FADH₂ + 1 GTP (=ATP). Amphibolic and anaplerotic.",
      },
      {
        type: "h2",
        text: "Entry: Pyruvate → Acetyl-CoA",
        id: "pdh",
      },
      {
        type: "formula",
        text: "Pyruvate + CoA + NAD⁺ → Acetyl-CoA + CO₂ + NADH    (Pyruvate dehydrogenase complex)",
        caption: "Link reaction between glycolysis and TCA — generates 1 NADH per pyruvate",
      },
      {
        type: "p",
        text: "Pyruvate dehydrogenase (PDH) complex — large multi-enzyme complex (3 enzymes: E1 PDH, E2 dihydrolipoyl transacetylase, E3 dihydrolipoyl dehydrogenase); cofactors TPP, lipoic acid, CoA, FAD, NAD⁺. Irreversible reaction.",
      },
      {
        type: "h2",
        text: "The 8 Steps of the TCA Cycle",
        id: "steps",
      },
      {
        type: "steps",
        title: "TCA cycle step-by-step",
        steps: [
          { label: "1. Acetyl-CoA + OAA → Citrate", detail: "Citrate synthase. Condensation (2C + 4C = 6C). CoA released." },
          { label: "2. Citrate → Isocitrate", detail: "Aconitase. Isomerisation (dehydrate → rehydrate; Fe-S enzyme)." },
          { label: "3. Isocitrate → α-KG + CO₂", detail: "Isocitrate dehydrogenase. First oxidative decarboxylation; generates NADH." },
          { label: "4. α-KG → Succinyl-CoA + CO₂", detail: "α-Ketoglutarate dehydrogenase (similar to PDH; TPP, lipoate, FAD, NAD⁺, CoA). Second oxidative decarboxylation; generates NADH." },
          { label: "5. Succinyl-CoA → Succinate + GTP", detail: "Succinyl-CoA synthetase. Substrate-level phosphorylation (GTP → ATP)." },
          { label: "6. Succinate → Fumarate", detail: "Succinate dehydrogenase. Generates FADH₂ (enzyme is also Complex II of ETC)." },
          { label: "7. Fumarate → Malate", detail: "Fumarase. Hydration (trans addition of H₂O)." },
          { label: "8. Malate → OAA", detail: "Malate dehydrogenase. Generates NADH; regenerates oxaloacetate to continue cycle." },
        ],
      },
      {
        type: "h2",
        text: "Energy Yield per Acetyl-CoA",
        id: "energy",
      },
      {
        type: "table",
        headers: ["Step", "Product", "Per acetyl-CoA", "Per glucose (2 acetyl-CoA)"],
        rows: [
          ["3", "NADH", "1", "2"],
          ["4", "NADH", "1", "2"],
          ["5", "GTP (→ATP)", "1", "2"],
          ["6", "FADH₂", "1", "2"],
          ["8", "NADH", "1", "2"],
          ["Total per acetyl-CoA", "—", "3 NADH + 1 FADH₂ + 1 GTP", "—"],
          ["Total per glucose", "—", "—", "6 NADH + 2 FADH₂ + 2 GTP"],
        ],
        caption: "Table 1 — Energy products of TCA cycle",
      },
      {
        type: "formula",
        text: "Per acetyl-CoA: 3 NADH + 1 FADH₂ + 1 GTP (ATP) ≈ 12 ATP",
        caption: "Energy yield per acetyl-CoA entering TCA + ETC (P/O = 3, 2)",
      },
      {
        type: "h2",
        text: "Regulation of TCA Cycle",
        id: "regulation",
      },
      {
        type: "table",
        headers: ["Enzyme", "Activators", "Inhibitors"],
        rows: [
          ["Citrate synthase", "ADP", "ATP, NADH, succinyl-CoA, citrate"],
          ["Isocitrate dehydrogenase", "ADP, Ca²⁺", "ATP, NADH"],
          ["α-Ketoglutarate dehydrogenase", "Ca²⁺", "NADH, succinyl-CoA, ATP"],
        ],
        caption: "Table 2 — Key regulatory enzymes of TCA cycle",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) 8 steps; 2 CO₂ released (steps 3, 4); (2) Per acetyl-CoA: 3 NADH + 1 FADH₂ + 1 GTP (=ATP); (3) Per glucose: 6 NADH + 2 FADH₂ + 2 GTP; (4) Succinate dehydrogenase = Complex II of ETC (only membrane-bound TCA enzyme); (5) α-Ketoglutarate dehydrogenase resembles pyruvate dehydrogenase (same 5 cofactors).",
      },
      {
        type: "h2",
        text: "Amphibolic Nature",
        id: "amphibolic",
      },
      {
        type: "p",
        text: "The TCA cycle is amphibolic — it serves both catabolic (oxidising acetyl-CoA) and anabolic (providing precursors) roles:",
      },
      {
        type: "table",
        headers: ["TCA intermediate", "Biosynthetic product"],
        rows: [
          ["Citrate", "Fatty acids, sterols (exported to cytoplasm)"],
          ["α-Ketoglutarate", "Glutamate → glutamine, proline, arginine"],
          ["Succinyl-CoA", "Heme / porphyrin, globin"],
          ["Oxaloacetate", "Aspartate → lysine, threonine, isoleucine, methionine; gluconeogenesis"],
          ["Oxaloacetate → PEP", "Gluconeogenesis"],
        ],
        caption: "Table 3 — Anabolic roles of TCA intermediates",
      },
      {
        type: "h2",
        text: "Anaplerotic Reactions",
        id: "anaplerotic",
      },
      {
        type: "p",
        text: "When TCA intermediates are removed for biosynthesis, they must be replenished by anaplerotic (filling-up) reactions:",
      },
      {
        type: "ul",
        items: [
          "Pyruvate carboxylase: Pyruvate + CO₂ + ATP → OAA + ADP + Pi   (most important; biotin cofactor).",
          "PEP carboxylase: PEP + CO₂ → OAA + Pi   (prokaryotes, plants).",
          "PEP carboxykinase (reverse direction can be anaplerotic): OAA + GTP → PEP + CO₂ + GDP (also a gluconeogenic enzyme).",
          "Malic enzyme: Pyruvate + CO₂ + NADPH → Malate + NADP⁺.",
          "Glutamate dehydrogenase: α-KG + NH₄⁺ + NADPH → Glutamate + NADP⁺ (replenishes α-KG on reverse).",
        ],
      },
      {
        type: "formula",
        text: "Pyruvate + CO₂ + ATP + H₂O → OAA + ADP + Pi + 2 H⁺    (pyruvate carboxylase, biotin)",
        caption: "Most important anaplerotic reaction — replenishes oxaloacetate",
      },
      {
        type: "h2",
        text: "Glyoxylate Cycle (Bypass)",
        id: "glyoxylate",
      },
      {
        type: "ul",
        items: [
          "Allows plants, bacteria, fungi to convert 2-carbon compounds (acetate) into 4C TCA intermediates — bypassing the CO₂-releasing steps.",
          "Two unique enzymes: isocitrate lyase (ICL) and malate synthase (MS).",
          "Net: 2 acetyl-CoA → succinate (which → OAA → sugars).",
          "Absent in mammals — they cannot grow on acetate as sole carbon source.",
          "Critical for pathogenic bacteria (Mycobacterium tuberculosis) survival in macrophages using host lipids.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Total ATP per glucose",
        text: "Per glucose fully oxidised aerobically: Glycolysis net: 2 ATP + 2 NADH (cytoplasm). 2 Pyruvate → 2 acetyl-CoA (PDH): 2 NADH. 2× TCA: 2× (3 NADH + 1 FADH₂ + 1 GTP) = 6 NADH + 2 FADH₂ + 2 GTP. Total NADH = 2 + 2 + 6 = 10; FADH₂ = 2; substrate-level ATP = 2 + 2 = 4. OxPhos (P/O 3,2): 10×3 + 2×2 = 34. Total = 4 + 34 = 38 ATP (prokaryotic).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "TCA cycle = 8 steps; acetyl-CoA → 2 CO₂; cyclical.",
          "Per acetyl-CoA: 3 NADH + 1 FADH₂ + 1 GTP (≈12 ATP).",
          "Per glucose: 6 NADH + 2 FADH₂ + 2 GTP from TCA; plus 2 NADH from PDH; plus 2 NADH + 2 ATP from glycolysis → 38 ATP total (prokaryotic).",
          "Succinate dehydrogenase = Complex II (dual role).",
          "TCA is amphibolic — intermediates feed amino acid, fatty acid, porphyrin biosynthesis.",
          "Anaplerotic reactions (pyruvate carboxylase) replenish OAA.",
          "Glyoxylate cycle (ICL + malate synthase) bypasses decarboxylation — bacteria/fungi/plants only.",
        ],
      },
    ],
    formulas: [
      {
        name: "PDH (link reaction)",
        expression: "Pyruvate + CoA + NAD⁺ → Acetyl-CoA + CO₂ + NADH",
        description: "Pyruvate dehydrogenase complex.",
      },
      {
        name: "TCA overall per acetyl-CoA",
        expression: "Acetyl-CoA + 3 NAD⁺ + FAD + GDP + Pi + 2 H₂O → 2 CO₂ + CoA + 3 NADH + FADH₂ + GTP + 2 H⁺",
        description: "Net reaction per turn of TCA cycle.",
      },
      {
        name: "Per acetyl-CoA energy yield",
        expression: "3 NADH + 1 FADH₂ + 1 GTP ≈ 12 ATP",
        description: "Energy equivalence with OxPhos.",
      },
      {
        name: "Anaplerotic (pyruvate carboxylase)",
        expression: "Pyruvate + CO₂ + ATP + H₂O → OAA + ADP + Pi + 2 H⁺",
        description: "Biotin-dependent carboxylation.",
      },
      {
        name: "Glyoxylate shunt",
        expression: "2 Acetyl-CoA + NAD⁺ + 2 H₂O → Succinate + 2 CoA + NADH + 2 H⁺",
        description: "Bypasses CO₂-releasing steps; uses ICL + malate synthase.",
      },
    ],
    quickPoints: [
      "TCA = 8-step cyclical oxidation of acetyl-CoA → 2 CO₂.",
      "Per acetyl-CoA: 3 NADH + 1 FADH₂ + 1 GTP (≈12 ATP).",
      "Per glucose (2 turns): 6 NADH + 2 FADH₂ + 2 GTP from TCA.",
      "3 regulated steps: citrate synthase, isocitrate DH, α-KG DH.",
      "Succinate dehydrogenase = Complex II of ETC (only membrane-bound TCA enzyme).",
      "PDH and α-KG DH both need 5 cofactors: TPP, lipoate, CoA, FAD, NAD⁺.",
      "TCA is amphibolic (anabolic + catabolic); anaplerotic rxns replenish OAA.",
      "Glyoxylate cycle (ICL + malate synthase) — bacteria/fungi/plants only; absent in mammals.",
    ],
  },

  // ============================================================
  // mb-m3-t5: Electron Transport Chain
  // ============================================================
  {
    id: "mb-m3-t5",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "Electron Transport Chain",
    slug: "electron-transport-chain",
    readingTime: 10,
    summary:
      "Four multi-subunit complexes (I–IV), mobile carriers (CoQ, cytochrome c), proton pumping, ATP synthase, P/O ratio, inhibitors.",
    gateTags: ["Electron transport chain"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "The electron transport chain (ETC) is the series of protein complexes in the inner mitochondrial membrane (eukaryotes) or cytoplasmic membrane (prokaryotes) that transfers electrons from NADH and FADH₂ to the terminal acceptor O₂, releasing energy used to pump protons across the membrane. The resulting proton motive force (PMF) drives ATP synthase (Complex V). The ETC accounts for ~85% of ATP produced in aerobic respiration.",
      },
      {
        type: "definition",
        term: "Electron Transport Chain (ETC)",
        text: "A series of membrane-bound protein complexes (I, II, III, IV) and mobile carriers (CoQ, cytochrome c) that pass electrons from NADH/FADH₂ to O₂, pumping protons across the membrane to generate the proton motive force (PMF).",
      },
      {
        type: "h2",
        text: "Components of the ETC",
        id: "components",
      },
      {
        type: "table",
        headers: ["Component", "Function", "Protons pumped (per 2 e⁻)", "Prosthetic groups"],
        rows: [
          ["Complex I (NADH dehydrogenase)", "NADH → CoQ", "4 H⁺", "FMN, Fe-S"],
          ["Complex II (Succinate dehydrogenase)", "Succinate → CoQ (also TCA cycle enzyme)", "0", "FAD, Fe-S"],
          ["Coenzyme Q (ubiquinone)", "Mobile carrier; collects from I, II, III → IV", "—", "Quinone"],
          ["Complex III (cytochrome bc₁ complex)", "CoQH₂ → cytochrome c", "4 H⁺", "Heme b, c₁, Fe-S (Rieske)"],
          ["Cytochrome c", "Mobile carrier; III → IV", "—", "Heme c"],
          ["Complex IV (cytochrome c oxidase)", "Cyt c → O₂", "2 H⁺ (+2 used for H₂O)", "Heme a, a₃, Cu_A, Cu_B"],
          ["Complex V (ATP synthase / F₀F₁)", "PMF → ATP", "(consumes 3–4 H⁺/ATP)", "F₁ α₃β₃γδε + F₀ c-ring"],
        ],
        caption: "Table 1 — Components of the ETC",
      },
      {
        type: "h2",
        text: "Electron Flow",
        id: "flow",
      },
      {
        type: "formula",
        text: "NADH → Complex I → CoQ → Complex III → Cyt c → Complex IV → O₂",
        caption: "NADH route — pumps 10 H⁺ per pair of electrons (4 + 4 + 2)",
      },
      {
        type: "formula",
        text: "FADH₂ (from succinate) → Complex II → CoQ → Complex III → Cyt c → Complex IV → O₂",
        caption: "FADH₂ route — bypasses Complex I; pumps 6 H⁺ per pair (0 + 4 + 2)",
      },
      {
        type: "h2",
        text: "Proton Pumping & PMF",
        id: "pmf",
      },
      {
        type: "ul",
        items: [
          "Complex I pumps 4 H⁺ per 2e⁻; Complex III pumps 4 H⁺; Complex IV pumps 2 H⁺ (+ uses 2 H⁺ for H₂O formation in matrix).",
          "Total H⁺ pumped per NADH = 10 (4+4+2).",
          "Total H⁺ pumped per FADH₂ = 6 (0+4+2).",
          "These protons accumulate in intermembrane space (mito) or periplasm/outside (bacteria) — generating PMF.",
          "PMF drives protons back through Complex V (ATP synthase) → ATP.",
        ],
      },
      {
        type: "formula",
        text: "½ O₂ + 2 H⁺ + 2 e⁻ → H₂O    (Complex IV — terminal oxidation)",
        caption: "Final reduction of oxygen to water at Complex IV",
      },
      {
        type: "h2",
        text: "ATP Synthase — Complex V (F₀F₁)",
        id: "atp-synthase",
      },
      {
        type: "ul",
        items: [
          "F₀ — membrane-embedded proton channel; subunits a + b + c-ring (8–15 c subunits; species-specific).",
          "F₁ — peripheral catalytic head (α₃β₃γδε).",
          "H⁺ flow through F₀ → c-ring rotates → γ-subunit rotates → β-subunits undergo conformational change (L → T → O) → ATP released.",
          "Number of H⁺ per ATP = c-ring size / 3. Mammalian c8 ring = ~2.7 H⁺/ATP; plus 1 H⁺ for Pi import → ~3–4 H⁺ per ATP.",
          "Reversible: F₁ can hydrolyse ATP → ADP + Pi (F₀F₁ ATPase) and pump H⁺ out — happens in anaerobic fermentation.",
        ],
      },
      {
        type: "formula",
        text: "ADP + Pi + 3–4 H⁺_out → ATP + 3–4 H⁺_in + H₂O    (Complex V / F₀F₁)",
        caption: "Proton-driven ATP synthesis",
      },
      {
        type: "h2",
        text: "P/O Ratio",
        id: "po",
      },
      {
        type: "table",
        headers: ["Electron donor", "H⁺ pumped", "ATP (H⁺/3 ≈ 4)", "P/O ratio"],
        rows: [
          ["NADH", "10", "~2.5–3", "3 (theoretical), 2.5 (mammalian mito)"],
          ["FADH₂", "6", "~1.5–2", "2 (theoretical), 1.5 (mammalian)"],
          ["NADH (prokaryotic)", "10", "~3 (no shuttle cost)", "3"],
        ],
        caption: "Table 2 — P/O ratios",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Complexes I, III, IV pump protons; Complex II (succinate DH) does NOT; (2) Order: NADH → I → CoQ → III → cyt c → IV → O₂; (3) Total H⁺ pumped per NADH = 10 (4+4+2), per FADH₂ = 6 (0+4+2); (4) ATP synthase uses ~3–4 H⁺ per ATP; (5) P/O NADH = 3 (prokaryotic) or 2.5 (eukaryotic); FADH₂ = 2 or 1.5.",
      },
      {
        type: "h2",
        text: "Inhibitors of ETC",
        id: "inhibitors",
      },
      {
        type: "table",
        headers: ["Inhibitor", "Target", "Effect"],
        rows: [
          ["Rotenone, amytal, piericidin A", "Complex I", "Blocks NADH → CoQ; NADH accumulates"],
          ["Malonate", "Complex II", "Competitive inhibitor of succinate DH (analogue of succinate)"],
          ["Antimycin A", "Complex III", "Blocks CoQH₂ → cyt c"],
          ["Cyanide (CN⁻), CO, azide (N₃⁻)", "Complex IV (cytochrome oxidase)", "Blocks e⁻ to O₂; fatal — no ATP"],
          ["Oligomycin", "Complex V (F₀)", "Blocks H⁺ channel; ATP synthesis stops"],
          ["DNP (2,4-dinitrophenol), CCCP", "Uncoupler", "Carries H⁺ back across; collapses PMF; no ATP"],
          ["Atractyloside", "ADP/ATP translocase", "Blocks ADP entry / ATP exit"],
        ],
        caption: "Table 3 — ETC inhibitors",
      },
      {
        type: "h2",
        text: "Superoxide & ROS",
        id: "ros",
      },
      {
        type: "ul",
        items: [
          "Incomplete O₂ reduction at Complex IV produces superoxide (O₂•⁻) — typically 0.1–2% of O₂ consumed.",
          "Superoxide dismutase (SOD): 2 O₂•⁻ + 2 H⁺ → H₂O₂ + O₂.",
          "Catalase: 2 H₂O₂ → 2 H₂O + O₂.",
          "Peroxidase: H₂O₂ + 2 GSH → 2 H₂O + GSSG.",
          "Obligate anaerobes lack SOD/catalase — killed by O₂.",
        ],
      },
      {
        type: "h2",
        text: "Bacterial ETC Variations",
        id: "bacterial-etc",
      },
      {
        type: "ul",
        items: [
          "Located in cytoplasmic membrane (no mitochondria).",
          "Often branched (multiple terminal oxidases: cytochrome bo₃, bd).",
          "Alternative electron donors: H₂ (hydrogenases), Fe²⁺ (acidithiobacilli), NH₄⁺ (Nitrosomonas), NO₂⁻ (Nitrobacter), S° (thiobacilli), CO.",
          "Alternative electron acceptors: NO₃⁻, SO₄²⁻, CO₂, fumarate (anaerobic respiration).",
          "PMF also drives flagellar rotation and many transporters (LacY, etc.).",
        ],
      },
      {
        type: "example",
        title: "Worked Example — ATP from NADH",
        text: "Per NADH entering ETC: 10 H⁺ pumped (4 at I + 4 at III + 2 at IV). If ATP synthase requires 4 H⁺/ATP (3 for ATP synthesis + 1 for Pi/ADP transport in eukaryotes): 10 / 4 = 2.5 ATP per NADH (mammalian). In prokaryotes (no transport cost): 10 / 3 ≈ 3.3 ≈ 3 ATP per NADH.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "ETC has 4 multi-subunit complexes + 2 mobile carriers (CoQ, cytochrome c).",
          "Order: NADH → I → CoQ → III → cyt c → IV → O₂.",
          "H⁺ pumped per NADH = 10 (4+4+2); per FADH₂ = 6 (0+4+2).",
          "Complex II = succinate dehydrogenase (does NOT pump H⁺).",
          "Complex V (F₀F₁ ATP synthase) uses 3–4 H⁺ per ATP.",
          "P/O: NADH = 3 (prok) / 2.5 (euk); FADH₂ = 2 / 1.5.",
          "Cyanide, CO, azide inhibit Complex IV; rotenone inhibits I; antimycin A inhibits III; DNP uncouples.",
        ],
      },
    ],
    formulas: [
      {
        name: "ETC electron flow (NADH)",
        expression: "NADH → I → CoQ → III → cyt c → IV → O₂",
        description: "10 H⁺ pumped per NADH.",
      },
      {
        name: "ETC electron flow (FADH₂)",
        expression: "FADH₂ → II → CoQ → III → cyt c → IV → O₂",
        description: "6 H⁺ pumped per FADH₂.",
      },
      {
        name: "Complex IV reaction",
        expression: "½ O₂ + 2 H⁺ + 2 e⁻ → H₂O",
        description: "Terminal reduction of O₂.",
      },
      {
        name: "ATP synthase",
        expression: "ADP + Pi + 3–4 H⁺_out → ATP + 3–4 H⁺_in + H₂O",
        description: "F₀F₁ rotary mechanism.",
      },
      {
        name: "P/O (prokaryotic)",
        expression: "P/O (NADH) = 3;  P/O (FADH₂) = 2",
        description: "ATP per electron pair.",
      },
      {
        name: "H⁺ pumped total per NADH",
        expression: "4 (I) + 4 (III) + 2 (IV) = 10 H⁺ per NADH",
        description: "Proton accounting.",
      },
    ],
    quickPoints: [
      "4 complexes (I-IV) + 2 mobile carriers (CoQ, cyt c).",
      "Complex I pumps 4 H⁺; III pumps 4 H⁺; IV pumps 2 H⁺ per pair e⁻.",
      "Complex II (succinate DH) pumps 0 H⁺.",
      "Total H⁺/NADH = 10; FADH₂ = 6 (bypasses I).",
      "Complex V (F₀F₁ ATP synthase) uses 3–4 H⁺/ATP.",
      "P/O NADH = 3 (prok) / 2.5 (euk); FADH₂ = 2 / 1.5.",
      "Inhibitors: rotenone→I, malonate→II, antimycin A→III, cyanide/CO/azide→IV.",
      "DNP = uncoupler (collapses PMF, no ATP).",
    ],
  },

  // ============================================================
  // mb-m3-t6: Fermentation
  // ============================================================
  {
    id: "mb-m3-t6",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "Fermentation",
    slug: "fermentation",
    readingTime: 8,
    summary:
      "Fermentation — no external e⁻ acceptor; substrate-level phosphorylation; alcoholic, lactic, mixed-acid, butanediol, butyric fermentations; applications.",
    gateTags: ["Fermentation"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Fermentation is an anaerobic catabolic process in which organic substrates (usually sugars) are partially oxidised and the electrons are donated to an internal organic acceptor (usually pyruvate or a derivative), producing reduced end products (lactate, ethanol, etc.). The energy yield is modest (2 ATP per glucose via substrate-level phosphorylation in glycolysis) — no ETC, no O₂, no external e⁻ acceptor. The key purpose of fermentation is to regenerate NAD⁺ from NADH so glycolysis can continue.",
      },
      {
        type: "definition",
        term: "Fermentation",
        text: "Anaerobic catabolism in which organic substrates serve as both electron donor and electron acceptor (internal), yielding ATP only via substrate-level phosphorylation; no external e⁻ acceptor (no O₂, NO₃⁻, SO₄²⁻, CO₂).",
      },
      {
        type: "h2",
        text: "General Scheme",
        id: "scheme",
      },
      {
        type: "formula",
        text: "Glucose → 2 Pyruvate (glycolysis) → 2 Lactate / 2 Ethanol + 2 CO₂ / other products",
        caption: "Pyruvate is the branch-point; electron acceptor = pyruvate-derived product",
      },
      {
        type: "p",
        text: "All fermentation pathways start with glycolysis (net 2 ATP + 2 NADH + 2 pyruvate). The NADH must be re-oxidised to NAD⁺ to keep glycolysis running — this is achieved by reducing pyruvate (or its derivative) to a fermentative end product.",
      },
      {
        type: "h2",
        text: "Major Fermentation Types",
        id: "types",
      },
      {
        type: "table",
        headers: ["Type", "End products", "Key organism", "Application"],
        rows: [
          ["Alcoholic", "2 Ethanol + 2 CO₂", "Saccharomyces cerevisiae, Zymomonas mobilis", "Brewing, baking, bioethanol"],
          ["Homolactic", "2 Lactate", "Lactobacillus, Streptococcus", "Yoghurt, sauerkraut, silage"],
          ["Heterolactic", "Lactate + ethanol + CO₂", "Leuconostoc, Lactobacillus brevis", "Kefir, fermented vegetables"],
          ["Mixed-acid", "Lactate, acetate, ethanol, formate, succinate", "E. coli, Salmonella, Shigella", "Methyl red test (positive)"],
          ["Butanediol", "2,3-Butanediol + CO₂ + ethanol", "Enterobacter, Klebsiella, Serratia", "Voges–Proskauer test (positive)"],
          ["Butyric", "Butyrate + CO₂ + H₂", "Clostridium pasteurianum, butyricum", "Rancid butter smell"],
          ["Acetone–butanol–ethanol (ABE)", "Acetone + butanol + ethanol + CO₂ + H₂", "Clostridium acetobutylicum", "Industrial solvents (Weizmann process)"],
          ["Propionic acid", "Propionate + acetate + CO₂", "Propionibacterium", "Swiss cheese (eye formation)"],
        ],
        caption: "Table 1 — Major fermentation types",
      },
      {
        type: "h2",
        text: "Alcoholic Fermentation",
        id: "alcoholic",
      },
      {
        type: "steps",
        title: "Steps of alcoholic fermentation (yeast)",
        steps: [
          { label: "1. Glycolysis", detail: "Glucose → 2 pyruvate + 2 ATP + 2 NADH." },
          { label: "2. Pyruvate decarboxylation", detail: "Pyruvate → Acetaldehyde + CO₂ (pyruvate decarboxylase; TPP cofactor)." },
          { label: "3. Reduction", detail: "Acetaldehyde + NADH + H⁺ → Ethanol + NAD⁺ (alcohol dehydrogenase). Regenerates NAD⁺." },
        ],
      },
      {
        type: "formula",
        text: "Glucose → 2 Ethanol + 2 CO₂ + 2 ATP    (Saccharomyces cerevisiae)",
        caption: "Net: 2 ethanol + 2 CO₂; ATP via substrate-level phosphorylation only",
      },
      {
        type: "h2",
        text: "Homolactic Fermentation",
        id: "lactic",
      },
      {
        type: "formula",
        text: "Glucose → 2 Lactate + 2 ATP    (Lactobacillus, Streptococcus)",
        caption: "Lactate dehydrogenase reduces pyruvate directly; no CO₂ produced",
      },
      {
        type: "p",
        text: "In muscle during intense exercise, lactate dehydrogenase reduces pyruvate to lactate to regenerate NAD⁺ (no mitochondria available; oxygen debt). When O₂ returns, lactate is converted back to pyruvate (Cori cycle in liver).",
      },
      {
        type: "h2",
        text: "Mixed-Acid vs Butanediol Fermentation",
        id: "ma-bd",
      },
      {
        type: "table",
        headers: ["Test", "Mixed-acid (E. coli)", "Butanediol (Enterobacter)"],
        rows: [
          ["Methyl red (MR)", "Positive (red; pH < 4.4; high acid)", "Negative (yellow; pH > 6)"],
          ["Voges–Proskauer (VP)", "Negative", "Positive (pink; acetoin → diacetyl)"],
          ["CO₂ production", "1:1 ratio (formate → H₂ + CO₂)", "2 CO₂ per glucose (more gas)"],
          ["End products", "Lactate, acetate, formate, succinate, ethanol", "2,3-Butanediol, ethanol, lactate"],
        ],
        caption: "Table 2 — IMViC tests distinguishing enteric bacteria",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Fermentation = no external e⁻ acceptor; (2) All start with glycolysis (2 ATP); (3) Alcoholic: glucose → 2 ethanol + 2 CO₂ (yeast); (4) Homolactic: glucose → 2 lactate (Lactobacillus); (5) MR-VP tests distinguish E. coli (MR+, VP−) from Enterobacter (MR−, VP+); (6) Clostridium acetobutylicum — ABE fermentation.",
      },
      {
        type: "h2",
        text: "Butyric & ABE Fermentation",
        id: "butyric",
      },
      {
        type: "ul",
        items: [
          "Clostridium spp. (strict anaerobes) — butyric acid fermentation: Glucose → butyrate + 2 CO₂ + 2 H₂ (rancid butter smell).",
          "ABE fermentation (Clostridium acetobutylicum) — industrial process producing acetone + butanol + ethanol (typically 3:6:1 ratio).",
          "Weizmann process — used during WWI for acetone (cordite) and WWI/WWII for butanol (synthetic rubber).",
          "Acetone-butanol fermentation declines when petrochemicals became cheaper; revived for bio-butanol.",
        ],
      },
      {
        type: "h2",
        text: "Propionic Acid Fermentation",
        id: "propionic",
      },
      {
        type: "ul",
        items: [
          "Propionibacterium freudenreichii — used in Swiss cheese manufacture.",
          "3 Lactate → 2 propionate + 1 acetate + 1 CO₂ (Wood–Werkman cycle).",
          "CO₂ forms the characteristic eyes (holes) in Swiss cheese.",
          "Also carried out in rumen — propionate is a glucose precursor in ruminants.",
        ],
      },
      {
        type: "h2",
        text: "Energy Yield",
        id: "energy",
      },
      {
        type: "table",
        headers: ["Process", "ATP per glucose", "O₂ required", "External e⁻ acceptor"],
        rows: [
          ["Fermentation", "2 (substrate-level only)", "No", "No (internal)"],
          ["Anaerobic respiration", "2 (glycolysis) + variable (ETC with NO₃⁻/SO₄²⁻)", "No", "Yes (NO₃⁻/SO₄²⁻/CO₂)"],
          ["Aerobic respiration", "38 (prokaryotic)", "Yes", "O₂"],
        ],
        caption: "Table 3 — Energy yield comparison",
      },
      {
        type: "h2",
        text: "Industrial Applications",
        id: "applications",
      },
      {
        type: "ul",
        items: [
          "Brewing & wine — Saccharomyces cerevisiae; ethanol from glucose/fructose.",
          "Baking — yeast fermentation produces CO₂ (leavening).",
          "Dairy — Lactobacillus → yoghurt, cheese; Propionibacterium → Swiss cheese.",
          "Bioethanol — industrial fuel from corn/sugarcane (yeast or Zymomonas).",
          "Industrial solvents — ABE fermentation (Clostridium).",
          "Pickles / sauerkraut — Lactobacillus + Leuconostoc.",
          "Soy sauce / miso / tempeh — Aspergillus oryzae + bacteria.",
          "Anaerobic digesters — mixed microbial communities → biogas (CH₄ + CO₂).",
        ],
      },
      {
        type: "h2",
        text: "Environmental Engineering Relevance",
        id: "env",
      },
      {
        type: "ul",
        items: [
          "Acidogenic stage of anaerobic digestion — fermentation of organics to VFA + H₂.",
          "Fermentation of primary sludge — short-chain fatty acids feed methanogens.",
          "Hydrogen production — dark fermentation by Clostridium, Enterobacter (H₂ as clean fuel).",
          "Bioelectrochemical systems — fermenters provide substrate to electrogenic bacteria.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Yeast fermentation",
        text: "1 mole glucose (180 g) → 2 moles ethanol (2 × 46 = 92 g) + 2 moles CO₂ (2 × 44 = 88 g). Theoretical ethanol yield = 92/180 = 51.1% by weight. Industrial yields ≈ 90–95% of theoretical due to biomass formation and by-products. 1 kg glucose → 0.51 kg ethanol + 0.49 kg CO₂ (mass balanced, with 0.1 g yeast biomass).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Fermentation = no external e⁻ acceptor; ATP via substrate-level only (2 per glucose).",
          "Purpose: regenerate NAD⁺ from NADH to sustain glycolysis.",
          "Alcoholic: glucose → 2 ethanol + 2 CO₂ (yeast).",
          "Homolactic: glucose → 2 lactate (Lactobacillus).",
          "Mixed-acid (E. coli) vs Butanediol (Enterobacter) — distinguished by MR/VP.",
          "ABE fermentation (Clostridium acetobutylicum) — acetone + butanol + ethanol.",
          "Energy yield = 2 ATP/glucose (vs 38 aerobic).",
        ],
      },
    ],
    formulas: [
      {
        name: "Alcoholic fermentation",
        expression: "Glucose → 2 Ethanol + 2 CO₂ + 2 ATP (yeast)",
        description: "Saccharomyces cerevisiae.",
      },
      {
        name: "Homolactic fermentation",
        expression: "Glucose → 2 Lactate + 2 ATP (Lactobacillus)",
        description: "Lactate dehydrogenase regenerates NAD⁺.",
      },
      {
        name: "Mixed-acid (E. coli)",
        expression: "Glucose → Lactate + Acetate + Ethanol + Formate + Succinate",
        description: "Methyl red positive (acid); VP negative.",
      },
      {
        name: "Butanediol (Enterobacter)",
        expression: "Glucose → 2,3-Butanediol + Ethanol + CO₂",
        description: "VP positive; MR negative.",
      },
      {
        name: "Propionic (Swiss cheese)",
        expression: "3 Lactate → 2 Propionate + Acetate + CO₂",
        description: "Propionibacterium; forms cheese eyes.",
      },
      {
        name: "ABE fermentation",
        expression: "Glucose → Acetone + Butanol + Ethanol + CO₂ + H₂ (3:6:1 ratio)",
        description: "Clostridium acetobutylicum.",
      },
    ],
    quickPoints: [
      "Fermentation = no external e⁻ acceptor; 2 ATP per glucose (substrate-level only).",
      "Purpose: regenerate NAD⁺ from NADH (so glycolysis continues).",
      "Alcoholic (yeast): Glucose → 2 ethanol + 2 CO₂.",
      "Homolactic (Lactobacillus): Glucose → 2 lactate.",
      "Mixed-acid (E. coli) — MR positive; VP negative.",
      "Butanediol (Enterobacter) — MR negative; VP positive.",
      "ABE (Clostridium acetobutylicum) — acetone + butanol + ethanol.",
      "Yield: 2 ATP vs 38 (aerobic) — fermentation much less efficient.",
    ],
  },

  // ============================================================
  // mb-m3-t7: Anaerobic Respiration
  // ============================================================
  {
    id: "mb-m3-t7",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "Anaerobic Respiration",
    slug: "anaerobic-respiration",
    readingTime: 8,
    summary:
      "Anaerobic respiration uses external e⁻ acceptors other than O₂ (NO₃⁻, SO₄²⁻, CO₂, Fe³⁺); denitrification, methanogenesis, sulphate reduction; energetics & environmental significance.",
    gateTags: ["Anaerobic respiration"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Anaerobic respiration is the form of respiration in which the terminal electron acceptor is an inorganic molecule other than O₂ — typically NO₃⁻ (nitrate), SO₄²⁻ (sulphate), CO₂ (carbon dioxide), Fe(III), or fumarate. Like aerobic respiration, it involves an electron transport chain and generates a proton motive force to drive ATP synthesis; but the energy yield is lower because these acceptors have less positive reduction potentials than O₂. Anaerobic respiration is critical in environmental engineering — it underlies denitrification (N removal), methanogenesis (biogas), and sulphate reduction (odour, corrosion).",
      },
      {
        type: "definition",
        term: "Anaerobic Respiration",
        text: "Respiration in which the terminal electron acceptor is an inorganic molecule other than O₂ (e.g. NO₃⁻, SO₄²⁻, CO₂, Fe³⁺); involves ETC, PMF, oxidative phosphorylation; energy yield intermediate between aerobic respiration and fermentation.",
      },
      {
        type: "h2",
        text: "Standard Reduction Potentials",
        id: "potentials",
      },
      {
        type: "table",
        headers: ["Acceptor / donor pair", "E°′ (V)", "Energy available"],
        rows: [
          ["O₂ / H₂O", "+0.82", "Highest (aerobic)"],
          ["NO₃⁻ / N₂", "+0.74", "High (denitrification)"],
          ["Fe³⁺ / Fe²⁺", "+0.20", "Moderate (iron reduction)"],
          ["Fumarate / succinate", "+0.03", "Low (fumarate respiration)"],
          ["SO₄²⁻ / HS⁻", "−0.22", "Low (sulphate reduction)"],
          ["CO₂ / CH₄", "−0.24", "Lowest (methanogenesis)"],
        ],
        caption: "Table 1 — Reduction potentials of common e⁻ acceptors",
      },
      {
        type: "diagram",
        visualId: "redox-tower",
      },
      {
        type: "p",
        text: "Higher (more positive) reduction potential of the acceptor → more energy released → more ATP. Hence the order of preference: O₂ > NO₃⁻ > Fe³⁺ > SO₄²⁻ > CO₂ (thermodynamic hierarchy; observed in microbial ecology).",
      },
      {
        type: "h2",
        text: "Denitrification (Nitrate Respiration)",
        id: "denitrification",
      },
      {
        type: "p",
        text: "Denitrification is the sequential reduction of nitrate (NO₃⁻) to N₂ gas via NO₂⁻, NO, N₂O. It is performed by facultative anaerobic bacteria under anoxic conditions when O₂ is depleted but nitrate is available.",
      },
      {
        type: "formula",
        text: "NO₃⁻ → NO₂⁻ → NO → N₂O → N₂",
        caption: "Denitrification pathway — each step uses a different reductase",
      },
      {
        type: "table",
        headers: ["Step", "Reaction", "Enzyme", "Bacterium"],
        rows: [
          ["1", "NO₃⁻ → NO₂⁻", "Nitrate reductase (Nar)", "Pseudomonas denitrificans, Paracoccus"],
          ["2", "NO₂⁻ → NO", "Nitrite reductase (Nir)", "Paracoccus denitrificans"],
          ["3", "NO → N₂O", "Nitric oxide reductase (Nor)", "Pseudomonas stutzeri"],
          ["4", "N₂O → N₂", "Nitrous oxide reductase (Nos)", "Pseudomonas, Alcaligenes"],
        ],
        caption: "Table 2 — Denitrification enzymes",
      },
      {
        type: "formula",
        text: "5 CH₃OH + 6 NO₃⁻ → 5 CO₂ + 3 N₂ + 7 H₂O + 6 OH⁻",
        caption: "Methanol as electron donor; commonly used for denitrification in wastewater treatment",
      },
      {
        type: "callout",
        variant: "warning",
        text: "N₂O (nitrous oxide) is a potent greenhouse gas (~300× CO₂) and ozone-depleting substance. Incomplete denitrification (when Nos reductase is inhibited by low O₂ or copper deficiency) emits N₂O instead of N₂ — a growing environmental concern in WWTPs and fertilised agriculture.",
      },
      {
        type: "h2",
        text: "Sulphate Reduction",
        id: "sulphate",
      },
      {
        type: "p",
        text: "Sulphate-reducing bacteria (SRB) reduce SO₄²⁻ to H₂S under anaerobic conditions, using H₂ or organic compounds (lactate, pyruvate) as electron donors. The H₂S produced is toxic, corrosive and odorous — major problems in sewers and anaerobic digesters.",
      },
      {
        type: "formula",
        text: "SO₄²⁻ + 2 CH₂O → 2 HCO₃⁻ + H₂S    (Desulfovibrio, Desulfotomaculum)",
        caption: "Sulphate reduction with organic matter as electron donor",
      },
      {
        type: "ul",
        items: [
          "SRB are obligate anaerobes; sulphate is activated to APS (adenosine-5′-phosphosulphate) → reduced to SO₃²⁻ → to H₂S.",
          "Genera: Desulfovibrio, Desulfotomaculum, Desulfobacter.",
          "H₂S corrodes sewer concrete via conversion to H₂SO₄ by Thiobacillus (crown corrosion).",
          "SRB precipitate heavy metals as insoluble sulphides → used in bioremediation.",
          "H₂S is toxic (cytochrome oxidase inhibitor) — blackening of anaerobic sediments (FeS).",
        ],
      },
      {
        type: "h2",
        text: "Methanogenesis",
        id: "methanogenesis",
      },
      {
        type: "p",
        text: "Methanogens are archaea that produce CH₄ from CO₂+H₂ (hydrogenotrophic), formate, or acetate (acetoclastic). They are obligate anaerobes and the major biological source of atmospheric CH₄ (~70%).",
      },
      {
        type: "table",
        headers: ["Pathway", "Substrates", "Reaction", "Genera"],
        rows: [
          ["Hydrogenotrophic", "CO₂ + H₂", "CO₂ + 4 H₂ → CH₄ + 2 H₂O", "Methanobacterium, Methanothermobacter"],
          ["Acetoclastic", "Acetate", "CH₃COOH → CH₄ + CO₂", "Methanosarcina, Methanosaeta"],
          ["Methylotrophic", "Methanol, methylamines", "4 CH₃OH → 3 CH₄ + CO₂ + 2 H₂O", "Methanosarcina, Methanolobus"],
        ],
        caption: "Table 3 — Three pathways of methanogenesis",
      },
      {
        type: "callout",
        variant: "info",
        text: "Methanogens are Archaea, not Bacteria. Their unique biochemistry includes coenzyme M, F420, methanofuran, and tetrahydromethanopterin — cofactors not found elsewhere. The enzyme methyl-coenzyme M reductase (Mcr) catalyses the final step of methanogenesis.",
      },
      {
        type: "h2",
        text: "Iron Reduction & Other Acceptors",
        id: "iron",
      },
      {
        type: "ul",
        items: [
          "Fe(III) reduction: Geobacter, Shewanella — use Fe(III) as e⁻ acceptor; common in anoxic soils/sediments.",
          "Mn(IV) reduction: similar bacteria; insoluble MnO₂ → soluble Mn²⁺.",
          "Fumarate respiration: E. coli under anaerobic conditions — fumarate → succinate.",
          "Chlorate/perchlorate reduction: perchlorate (ClO₄⁻) → Cl⁻ + O₂; Dechloromonas.",
          "Halogenated compound reduction: reductive dehalogenation — Dehalococcoides (PCE → ethene).",
        ],
      },
      {
        type: "h2",
        text: "Energy Yields Comparison",
        id: "energy",
      },
      {
        type: "table",
        headers: ["Process", "ATP per glucose", "ΔG°′ (kJ/mol)"],
        rows: [
          ["Aerobic respiration (O₂)", "~38", "−2870"],
          ["Denitrification (NO₃⁻)", "~26", "−2680"],
          ["Sulphate reduction (SO₄²⁻)", "~5–10", "−490"],
          ["Methanogenesis (CO₂)", "~5", "−131 (per CH₄)"],
          ["Fermentation (no e⁻ acceptor)", "2", "−210"],
        ],
        caption: "Table 4 — Energy yield hierarchy",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Anaerobic respiration uses external e⁻ acceptor other than O₂; (2) Hierarchy of acceptor preference follows reduction potentials: O₂ > NO₃⁻ > Fe³⁺ > SO₄²⁻ > CO₂; (3) Denitrification: NO₃⁻ → N₂ via NO₂⁻, NO, N₂O (Pseudomonas); (4) SRB: SO₄²⁻ → H₂S (Desulfovibrio); (5) Methanogens are Archaea (Methanosarcina, Methanobacterium); (6) Energy yield lower than aerobic but more than fermentation.",
      },
      {
        type: "h2",
        text: "Environmental Engineering Applications",
        id: "applications",
      },
      {
        type: "ul",
        items: [
          "Biological nitrogen removal in WWTP: nitrification (aerobic) → denitrification (anoxic); total N → N₂ gas.",
          "Anaerobic digestion (methanogenesis) — stabilises sludge, produces biogas.",
          "Sulphate reduction in acid mine drainage — precipitates metals as sulphides.",
          "Anammox (Candidatus Brocadia) — anaerobic NH₄⁺ + NO₂⁻ → N₂; saves energy vs nitrification–denitrification.",
          "Reductive dechlorination of solvents (PCE/TCE) in contaminated aquifers.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — COD utilisation for denitrification",
        text: "For denitrification of 30 mg/L NO₃⁻-N to N₂ using methanol (CH₃OH): 5 CH₃OH + 6 NO₃⁻ → 5 CO₂ + 3 N₂ + 7 H₂O + 6 OH⁻. Stoichiometric methanol requirement: 5×32 = 160 g methanol per 6×14 = 84 g NO₃⁻-N → 1.9 g methanol per g NO₃⁻-N. So 30 mg/L NO₃⁻-N requires 30 × 1.9 = 57 mg/L methanol. (Practical design uses ~3 g methanol/g N to ensure complete denitrification.)",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Anaerobic respiration uses external e⁻ acceptor ≠ O₂ (NO₃⁻, SO₄²⁻, CO₂, Fe³⁺, etc.).",
          "ETC + PMF + oxidative phosphorylation — but lower energy yield than aerobic.",
          "Acceptor hierarchy: O₂ > NO₃⁻ > Fe³⁺ > SO₄²⁻ > CO₂ (by reduction potential).",
          "Denitrification: NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ (Pseudomonas, Paracoccus).",
          "Sulphate reduction: SO₄²⁻ → H₂S (Desulfovibrio).",
          "Methanogenesis: CO₂+H₂ or acetate → CH₄ (archaea).",
          "Anammox — short-circuit for N removal (NH₄⁺ + NO₂⁻ → N₂).",
        ],
      },
    ],
    formulas: [
      {
        name: "Denitrification (overall)",
        expression: "5 CH₃OH + 6 NO₃⁻ → 5 CO₂ + 3 N₂ + 7 H₂O + 6 OH⁻",
        description: "Methanol-driven denitrification.",
      },
      {
        name: "Sulphate reduction",
        expression: "SO₄²⁻ + 2 CH₂O → 2 HCO₃⁻ + H₂S",
        description: "SRB anaerobic respiration (Desulfovibrio).",
      },
      {
        name: "Methanogenesis (hydrogenotrophic)",
        expression: "CO₂ + 4 H₂ → CH₄ + 2 H₂O",
        description: "Hydrogenotrophic methanogens.",
      },
      {
        name: "Methanogenesis (acetoclastic)",
        expression: "CH₃COOH → CH₄ + CO₂",
        description: "Acetoclastic methanogens.",
      },
      {
        name: "Anammox",
        expression: "NH₄⁺ + NO₂⁻ → N₂ + 2 H₂O",
        description: "Anaerobic ammonium oxidation.",
      },
      {
        name: "Reductive dechlorination",
        expression: "PCE → TCE → DCE → VC → ethene (Dehalococcoides)",
        description: "Sequential dechlorination.",
      },
    ],
    quickPoints: [
      "Anaerobic respiration = external e⁻ acceptor ≠ O₂ (NO₃⁻, SO₄²⁻, CO₂, Fe³⁺, fumarate).",
      "Acceptor hierarchy (E°′): O₂ > NO₃⁻ > Fe³⁺ > SO₄²⁻ > CO₂.",
      "Denitrification: NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ (Pseudomonas).",
      "N₂O is a powerful greenhouse gas — incomplete denitrification emits it.",
      "Sulphate reduction → H₂S (Desulfovibrio) — toxic, corrosive, precipitates metals.",
      "Methanogens are Archaea — acetoclastic + hydrogenotrophic pathways.",
      "Anaerobic respiration > fermentation (energy) but < aerobic.",
      "Anammox = NH₄⁺ + NO₂⁻ → N₂ (saves energy vs nitrification-denitrification).",
    ],
  },

  // ============================================================
  // mb-m3-t8: Energy Balances
  // ============================================================
  {
    id: "mb-m3-t8",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "Energy Balances",
    slug: "energy-balances",
    readingTime: 7,
    summary:
      "ATP/glucose yield comparisons across metabolic modes (aerobic 38 vs anaerobic 2 vs fermentation 2), efficiency calculations, energy storage, bacterial growth yield.",
    gateTags: ["Energy balances"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Energy balance in microbial metabolism tracks the conversion of substrate free energy into ATP, biomass, and heat. Comparing the energy yields of aerobic respiration, anaerobic respiration and fermentation explains why aerobes dominate when O₂ is available, why anaerobic processes produce less sludge per unit COD removed, and why fermentation products accumulate in oxygen-depleted environments. This is also the basis for calculating sludge yield (Y) in wastewater treatment.",
      },
      {
        type: "definition",
        term: "Energy Balance",
        text: "Quantitative accounting of substrate free energy (ΔG) distribution into ATP synthesis, biomass synthesis, and heat losses during microbial metabolism.",
      },
      {
        type: "h2",
        text: "Aerobic vs Anaerobic — ATP Yields",
        id: "atp-yields",
      },
      {
        type: "table",
        headers: ["Metabolic mode", "Pathway", "ATP/glucose", "ΔG°′ (kJ/mol glucose)"],
        rows: [
          ["Aerobic respiration", "Glycolysis + TCA + ETC (O₂ acceptor)", "~38 (prokaryotic); 30–32 (eukaryotic)", "−2870"],
          ["Anaerobic — nitrate", "Glycolysis + TCA + ETC (NO₃⁻ acceptor)", "~26", "−2680"],
          ["Anaerobic — sulphate", "ETC (SO₄²⁻ acceptor)", "~5–10", "−490"],
          ["Anaerobic — methanogenesis", "Acetoclastic / hydrogenotrophic", "~5 (per mol CH₄)", "−131"],
          ["Fermentation", "Glycolysis only (substrate-level)", "2", "−210"],
        ],
        caption: "Table 1 — ATP yields across metabolic modes",
      },
      {
        type: "h2",
        text: "Detailed Aerobic ATP Accounting",
        id: "aerobic-accounting",
      },
      {
        type: "table",
        headers: ["Stage", "NADH", "FADH₂", "Substrate-level ATP", "Total ATP (prok)"],
        rows: [
          ["Glycolysis", "2", "0", "2", "2 + 2×3 = 8"],
          ["Pyruvate → Acetyl-CoA (×2)", "2", "0", "0", "2×3 = 6"],
          ["TCA (×2 turns)", "6", "2", "2 (GTP)", "6×3 + 2×2 + 2 = 24"],
          ["Total per glucose", "10", "2", "4", "38 ATP"],
        ],
        caption: "Table 2 — Aerobic ATP accounting (P/O = 3 for NADH, 2 for FADH₂)",
      },
      {
        type: "formula",
        text: "Total = 2 (Gly SLP) + 2 NADH × 3 (Gly OxPhos) + 2 NADH × 3 (PDH) + 6 NADH × 3 + 2 FADH₂ × 2 + 2 GTP = 2+6+6+18+4+2 = 38 ATP",
        caption: "Per glucose, aerobic respiration (prokaryotic)",
      },
      {
        type: "h2",
        text: "Why Eukaryotic Yield Is Lower (~30–32 ATP)",
        id: "shuttle",
      },
      {
        type: "ul",
        items: [
          "Cytosolic NADH (from glycolysis) cannot cross the inner mitochondrial membrane directly.",
          "Shuttle systems — malate–aspartate (yields ~2.5 ATP) or glycerol phosphate (yields ~1.5 ATP).",
          "Each shuttle costs ~1 ATP per cytosolic NADH compared to direct use.",
          "P/O ratio in mitochondria = 2.5 (NADH) and 1.5 (FADH₂); c-ring has 8 c subunits → 8 H⁺ per 3 ATP.",
          "Prokaryotic membrane has no shuttle cost — full 38 ATP achievable.",
        ],
      },
      {
        type: "h2",
        text: "Thermodynamic Efficiency",
        id: "efficiency",
      },
      {
        type: "p",
        text: "Efficiency = (energy captured as ATP) / (total energy released). For aerobic respiration of glucose:",
      },
      {
        type: "formula",
        text: "Efficiency = (38 ATP × 30.5 kJ/mol) / 2870 kJ/mol × 100% ≈ 40%",
        caption: "Aerobic efficiency — ~40% of glucose free energy captured in ATP",
      },
      {
        type: "table",
        headers: ["Mode", "ATP captured (kJ)", "Total ΔG (kJ)", "Efficiency"],
        rows: [
          ["Aerobic", "38×30.5 = 1159", "2870", "~40%"],
          ["Anaerobic (NO₃⁻)", "26×30.5 = 793", "2680", "~30%"],
          ["Fermentation (lactic)", "2×30.5 = 61", "210", "~29%"],
        ],
        caption: "Table 3 — Energy capture efficiency",
      },
      {
        type: "h2",
        text: "Growth Yield (Y)",
        id: "yield",
      },
      {
        type: "definition",
        term: "Observed growth yield (Yobs)",
        text: "Mass of biomass produced per unit mass of substrate consumed; units g VSS/g COD (or g dry cell/g substrate).",
      },
      {
        type: "formula",
        text: "Y = (x − x₀) / (S₀ − S)",
        caption: "Yield coefficient — biomass produced per substrate consumed",
      },
      {
        type: "p",
        text: "Y is directly linked to energy yield. Aerobic processes produce more ATP per substrate → more biomass → higher sludge yield (typically 0.4–0.6 g VSS/g BOD removed). Anaerobic processes produce less ATP → less biomass (typically 0.05–0.1 g VSS/g COD removed) — advantage of anaerobic digestion (less sludge disposal).",
      },
      {
        type: "table",
        headers: ["Process", "Yobs (g VSS/g COD)", "Reason"],
        rows: [
          ["Aerobic (activated sludge)", "0.4–0.6", "High ATP yield → more biomass"],
          ["Nitrification", "0.1–0.2", "Autotrophs — low energy yield"],
          ["Denitrification", "0.3–0.5", "Anoxic respiration — moderate"],
          ["Anaerobic digestion", "0.05–0.10", "Low ATP (methanogenesis) → low sludge"],
          ["Methanogenesis (pure)", "~0.03", "Minimal energy → minimal biomass"],
        ],
        caption: "Table 4 — Sludge yields across processes",
      },
      {
        type: "h2",
        text: "Maintenance Energy",
        id: "maintenance",
      },
      {
        type: "ul",
        items: [
          "Cells require energy for non-growth functions — turnover of macromolecules, osmotic regulation, motility.",
          "Maintenance coefficient (m) — substrate consumed per unit biomass per unit time (g COD / g VSS / d).",
          "True yield (Y_true) > observed yield (Y_obs) because some substrate is diverted to maintenance.",
          "Y_obs = Y_true × (1 − maintenance fraction).",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Aerobic ~38 ATP (prokaryotic) vs ~30–32 (eukaryotic); (2) Aerobic efficiency ~40%; (3) Y_obs = (x−x₀)/(S₀−S); (4) Aerobic Y_obs = 0.4–0.6 g VSS/g BOD; anaerobic = 0.05–0.1 g VSS/g COD (low sludge → anaerobic advantage); (5) Nitrifiers have low yield (0.1–0.2) because autotrophic; (6) Cytosolic NADH shuttle cost in eukaryotes.",
      },
      {
        type: "h2",
        text: "Energy Storage Compounds",
        id: "storage",
      },
      {
        type: "ul",
        items: [
          "Poly-β-hydroxybutyrate (PHB) — bacterial polyester; carbon/energy reserve; basis of biodegradable plastic.",
          "Glycogen — α-glucose polymer; reserve.",
          "Polyphosphate (volutin) — phosphate reserve; PAOs accumulate (drives EBPR).",
          "Wax esters / triacylglycerols — some bacteria (Rhodococcus) accumulate under N limitation.",
          "Polyhydroxyalkanoates (PHA) — family including PHB; commercial bioplastics.",
        ],
      },
      {
        type: "h2",
        text: "Heat Production",
        id: "heat",
      },
      {
        type: "ul",
        items: [
          "Approximately 60% of substrate energy is released as heat (40% captured in ATP).",
          "Composting — temperature rises to 55–70 °C (thermophilic phase) due to microbial heat.",
          "Anaerobic digesters release less heat — mesophilic (35 °C) digesters often need external heating.",
          "Industrial fermenters — cooling jackets required to remove metabolic heat (ΔT rises).",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Aerobic vs Anaerobic sludge",
        text: "An industry generates 1000 kg COD/day. Aerobic treatment: Y = 0.5 g VSS/g COD → produces 500 kg VSS/day sludge. Anaerobic treatment: Y = 0.08 g VSS/g COD → produces 80 kg VSS/day sludge + biogas. Anaerobic produces 6× less sludge — major disposal cost saving. Plus methane recovery (~0.35 m³ CH₄/kg COD removed → 350 m³ CH₄/day).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Aerobic respiration ~38 ATP (prok) / ~30–32 (euk); efficiency ~40%.",
          "Anaerobic respiration yields: NO₃⁻ ~26; SO₄²⁻ ~5–10; CO₂ ~5 (per CH₄).",
          "Fermentation = 2 ATP per glucose.",
          "Y_obs = (x − x₀) / (S₀ − S) — biomass per substrate.",
          "Aerobic Y_obs = 0.4–0.6; anaerobic = 0.05–0.1 (low sludge advantage).",
          "Nitrifier Y_obs = 0.1–0.2 (autotrophic, low energy).",
          "Eukaryotic ATP lower due to NADH-shuttle cost.",
        ],
      },
    ],
    formulas: [
      {
        name: "Aerobic ATP (prokaryotic)",
        expression: "Glucose → 6 CO₂ + 6 H₂O + 38 ATP",
        description: "Per glucose, fully aerobically oxidised.",
      },
      {
        name: "Aerobic efficiency",
        expression: "η = (38 × 30.5 kJ) / 2870 kJ × 100% ≈ 40%",
        description: "Fraction of substrate free energy captured as ATP.",
      },
      {
        name: "Yield coefficient",
        expression: "Y = (x − x₀) / (S₀ − S)",
        description: "Biomass produced per substrate consumed.",
      },
      {
        name: "True vs observed yield",
        expression: "Y_obs = Y_true − (m × θc)  ;  m = maintenance coefficient, θc = SRT",
        description: "Maintenance energy reduces observed yield at long SRT.",
      },
      {
        name: "Anaerobic ATP",
        expression: "Anaerobic: ~2 (fermentation) to ~26 (denitrification) ATP per glucose",
        description: "Lower than aerobic; varies by acceptor.",
      },
      {
        name: "Methane energy content",
        expression: "1 kg COD → 0.35 m³ CH₄ (STP);  CH₄ LHV ≈ 36 MJ/m³",
        description: "Biogas production stoichiometry.",
      },
    ],
    quickPoints: [
      "Aerobic: ~38 ATP (prok), ~30–32 (euk); efficiency ~40%.",
      "Anaerobic respiration: NO₃⁻ ~26, SO₄²⁻ ~5–10, CO₂ ~5 ATP per glucose equivalent.",
      "Fermentation = 2 ATP per glucose (only SLP).",
      "Y_obs = (x − x₀) / (S₀ − S) — biomass yield coefficient.",
      "Aerobic Y_obs = 0.4–0.6; anaerobic = 0.05–0.1 g VSS/g COD.",
      "Nitrifier Y = 0.1–0.2 (autotrophic, low energy).",
      "Eukaryotic ATP lower due to NADH shuttle cost (malate-aspartate, glycerol-P).",
      "1 kg COD → 0.35 m³ CH₄ (biogas potential).",
    ],
  },

  // ============================================================
  // mb-m3-t9: Enzymes & Enzyme Kinetics
  // ============================================================
  {
    id: "mb-m3-t9",
    moduleId: "mb-m3",
    subjectId: "microbiology",
    title: "Enzymes & Enzyme Kinetics",
    slug: "enzyme-kinetics",
    readingTime: 10,
    summary:
      "Enzyme classes (EC 1–6), Michaelis–Menten kinetics, Lineweaver–Burk plot, Km & Vmax, competitive/non-competitive/uncompetitive inhibition, factors affecting activity.",
    gateTags: ["Enzymes", "Enzyme kinetics"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Enzymes are biological catalysts — almost always proteins (some RNA = ribozymes) — that accelerate reactions by lowering activation energy (Ea) without changing ΔG. They are highly specific, often stereo-specific, and operate under mild conditions (aqueous, near-neutral pH, 25–37 °C). Enzyme kinetics describes the rate of an enzyme-catalysed reaction as a function of substrate concentration; the Michaelis–Menten equation is the central model. Understanding enzymes is critical for designing BOD tests, biosensors, and bioremediation.",
      },
      {
        type: "definition",
        term: "Enzyme",
        text: "A biological catalyst (mostly protein) that accelerates a chemical reaction by lowering activation energy without being consumed; highly specific; operates under mild conditions.",
      },
      {
        type: "h2",
        text: "Enzyme Classification (EC System)",
        id: "ec-classes",
      },
      {
        type: "table",
        headers: ["EC class", "Name", "Reaction type", "Example"],
        rows: [
          ["EC 1", "Oxidoreductases", "Oxidation–reduction (e⁻ transfer)", "Lactate dehydrogenase, catalase"],
          ["EC 2", "Transferases", "Transfer of functional groups (methyl, phosphate, glycosyl)", "Hexokinase, DNA polymerase"],
          ["EC 3", "Hydrolases", "Hydrolysis (cleavage with H₂O)", "Lysozyme, lipase, protease"],
          ["EC 4", "Lyases", "Addition/elimination to form double bonds; non-hydrolytic cleavage", "Aldolase, fumarase, decarboxylase"],
          ["EC 5", "Isomerases", "Isomerisation (rearrangement of atoms)", "Phosphoglucose isomerase, triose-P isomerase"],
          ["EC 6", "Ligases", "Ligation of two substrates with ATP hydrolysis", "DNA ligase, acetyl-CoA synthetase"],
        ],
        caption: "Table 1 — Six enzyme classes (IUBMB EC system)",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic: 'Over The Hill, Lazy Isomers Linger' = Oxidoreductases, Transferases, Hydrolases, Lyases, Isomerases, Ligases (EC 1–6).",
      },
      {
        type: "h2",
        text: "Michaelis–Menten Kinetics",
        id: "mm",
      },
      {
        type: "p",
        text: "Michaelis and Menten (1913) proposed a model based on the formation of an enzyme-substrate complex that breaks down to product + free enzyme:",
      },
      {
        type: "formula",
        text: "E + S ⇌ ES → E + P",
        caption: "Enzyme-substrate complex formation and product release",
      },
      {
        type: "p",
        text: "Applying the steady-state assumption (d[ES]/dt = 0), the rate equation is:",
      },
      {
        type: "formula",
        text: "v = Vmax · [S] / (Km + [S])",
        caption: "Michaelis–Menten equation — rate as function of [S]",
      },
      {
        type: "diagram",
        visualId: "michaelis-menten",
      },
      {
        type: "h2",
        text: "Key Parameters",
        id: "params",
      },
      {
        type: "definition",
        term: "Km (Michaelis constant)",
        text: "Substrate concentration at which the reaction rate is half of Vmax; inverse measure of enzyme's affinity for substrate (low Km = high affinity).",
      },
      {
        type: "definition",
        term: "Vmax",
        text: "Maximum reaction rate achieved at saturating substrate concentration; Vmax = kcat × [E]total.",
      },
      {
        type: "definition",
        term: "kcat (turnover number)",
        text: "Number of substrate molecules converted to product per enzyme molecule per unit time (s⁻¹); reflects enzyme's catalytic efficiency.",
      },
      {
        type: "formula",
        text: "When [S] = Km:  v = Vmax/2",
        caption: "Definition of Km — half-saturation",
      },
      {
        type: "formula",
        text: "Vmax = kcat · [E]total",
        caption: "Maximum rate depends on turnover number and enzyme concentration",
      },
      {
        type: "formula",
        text: "Catalytic efficiency = kcat / Km  (M⁻¹ s⁻¹)",
        caption: "Combines turnover and affinity; limited by diffusion (~10⁸–10⁹ M⁻¹s⁻¹)",
      },
      {
        type: "h2",
        text: "Lineweaver–Burk Plot",
        id: "lb",
      },
      {
        type: "p",
        text: "Linear form of the Michaelis–Menten equation — obtained by taking reciprocal of both sides:",
      },
      {
        type: "formula",
        text: "1/v = (Km / Vmax) · (1/[S]) + 1/Vmax",
        caption: "Lineweaver–Burk (double reciprocal) plot — y = mx + c form",
      },
      {
        type: "ul",
        items: [
          "Slope of line = Km / Vmax.",
          "y-intercept = 1 / Vmax.",
          "x-intercept = −1 / Km.",
          "Linear plot makes it easy to determine Km and Vmax from experimental data.",
        ],
      },
      {
        type: "table",
        headers: ["Plot", "X-axis", "Y-axis", "Linear?"],
        rows: [
          ["Lineweaver–Burk", "1/[S]", "1/v", "Yes"],
          ["Eadie–Hofstee", "[S]", "v/[S]", "Yes (slope −Km)"],
          ["Hanes–Woolf", "[S]", "[S]/v", "Yes"],
        ],
        caption: "Table 2 — Linearised plots of Michaelis–Menten",
      },
      {
        type: "h2",
        text: "Enzyme Inhibition",
        id: "inhibition",
      },
      {
        type: "table",
        headers: ["Inhibition type", "Binds to", "Effect on Km", "Effect on Vmax", "Lineweaver–Burk"],
        rows: [
          ["Competitive", "Free enzyme (active site)", "Apparent Km ↑", "Unchanged", "Lines intersect on y-axis"],
          ["Uncompetitive", "ES complex only", "Decreases", "Decreases", "Parallel lines"],
          ["Non-competitive (pure)", "Both E and ES (allosteric site)", "Unchanged", "Decreases", "Lines intersect on x-axis"],
          ["Mixed", "Both E and ES (different affinity)", "Increases or decreases", "Decreases", "Lines intersect left of y-axis"],
        ],
        caption: "Table 3 — Types of reversible enzyme inhibition",
      },
      {
        type: "h3",
        text: "Competitive inhibition",
        id: "competitive",
      },
      {
        type: "formula",
        text: "v = Vmax · [S] / (α·Km + [S])  ;  α = 1 + [I]/Ki",
        caption: "Apparent Km increases by α; Vmax unchanged",
      },
      {
        type: "ul",
        items: [
          "Inhibitor resembles substrate → competes for active site.",
          "Can be overcome by increasing [S].",
          "Example: malonate inhibits succinate dehydrogenase (analogue of succinate).",
          "Example: methotrexate inhibits dihydrofolate reductase (analogue of folate).",
        ],
      },
      {
        type: "h3",
        text: "Non-competitive inhibition",
        id: "noncompetitive",
      },
      {
        type: "formula",
        text: "v = Vmax · [S] / (Km + α'·[S])  ;  pure non-competitive: α = α'",
        caption: "Vmax decreases; Km unchanged",
      },
      {
        type: "ul",
        items: [
          "Inhibitor binds allosteric site (not active site).",
          "Cannot be overcome by increasing [S].",
          "Example: heavy metals (Hg²⁺, Pb²⁺) bind -SH groups; cyanide on cytochrome oxidase.",
        ],
      },
      {
        type: "h2",
        text: "Allosteric Enzymes",
        id: "allosteric",
      },
      {
        type: "ul",
        items: [
          "Multi-subunit enzymes with cooperative binding (sigmoidal v vs [S] curve).",
          "Show sigmoidal kinetics (Hill equation), not hyperbolic.",
          "Allosteric activators shift curve left (lower apparent Km).",
          "Allosteric inhibitors shift curve right.",
          "Examples: PFK-1 (activated by F2,6BP; inhibited by ATP, citrate); aspartate transcarbamoylase.",
        ],
      },
      {
        type: "formula",
        text: "Hill equation:  v / Vmax = [S]^n / (K₀.₅^n + [S]^n)",
        caption: "n = Hill coefficient; n>1 positive cooperativity; n=1 hyperbolic",
      },
      {
        type: "h2",
        text: "Factors Affecting Enzyme Activity",
        id: "factors",
      },
      {
        type: "ul",
        items: [
          "Temperature — rate increases (Arrhenius) up to optimum (~37 °C humans; 60–80 °C thermophiles); above optimum, denaturation reduces activity.",
          "pH — each enzyme has optimum (pepsin pH 2; trypsin pH 8; most intracellular enzymes pH 7); ionisation of active-site residues.",
          "Substrate concentration — saturation kinetics (Michaelis–Menten).",
          "Enzyme concentration — linear relationship at saturating [S].",
          "Inhibitors/activators — competitive, non-competitive, allosteric.",
          "Cofactors — metal ions (Mg²⁺, Zn²⁺, Fe²⁺) or coenzymes (NAD⁺, FAD, CoA, TPP).",
        ],
      },
      {
        type: "formula",
        text: "Q10 = rate(T+10 °C) / rate(T)  ≈ 2  (van't Hoff rule)",
        caption: "Rate roughly doubles per 10 °C rise (within physiological range)",
      },
      {
        type: "formula",
        text: "Arrhenius:  k = A · exp(−Ea / RT)",
        caption: "Temperature dependence of rate constant; Ea = activation energy",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) v = Vmax·[S]/(Km+[S]); (2) When [S]=Km, v = Vmax/2; (3) Competitive: Km↑, Vmax unchanged; (4) Non-competitive: Vmax↓, Km unchanged; (5) Uncompetitive: both ↓; (6) Lineweaver–Burk: 1/v = (Km/Vmax)(1/[S]) + 1/Vmax; (7) kcat/Km = catalytic efficiency; (8) Q10 ≈ 2 (van't Hoff); (9) Hexokinase & PFK-1 are classic regulatory enzymes.",
      },
      {
        type: "example",
        title: "Worked Example — Michaelis–Menten calculation",
        text: "An enzyme has Vmax = 100 μmol/min and Km = 2 mM. Find rate at [S] = 6 mM. v = Vmax × [S] / (Km + [S]) = 100 × 6 / (2 + 6) = 600 / 8 = 75 μmol/min. If a competitive inhibitor (α = 3) is added at [I]/Ki = 2: New apparent Km = α·Km = 3×2 = 6 mM. New rate = 100 × 6 / (6 + 6) = 50 μmol/min (lower, but Vmax unchanged).",
      },
      {
        type: "h2",
        text: "Environmental Engineering Applications",
        id: "applications",
      },
      {
        type: "ul",
        items: [
          "BOD test — measures oxygen consumed by microbial enzymes degrading organic matter over 5 days.",
          "Enzyme assays — urease (urea hydrolysis), dehydrogenase (microbial activity).",
          "Biosensors — urease, glucose oxidase, urease for specific analyte detection.",
          "Bioremediation — enzymes like oxygenases (Pseudomonas dioxygenases) catalyse aromatic ring cleavage.",
          "Anaerobic digestion — methanogenesis enzyme methyl-CoM reductase (Mcr).",
          "Immobilised enzymes — used in industrial wastewater treatment (e.g. laccase for dye decolourisation).",
        ],
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "6 EC classes: oxidoreductase, transferase, hydrolase, lyase, isomerase, ligase.",
          "v = Vmax·[S]/(Km+[S]); when [S]=Km, v=Vmax/2.",
          "Low Km = high affinity; Vmax = kcat × [E]total.",
          "Lineweaver–Burk: 1/v = (Km/Vmax)(1/[S]) + 1/Vmax.",
          "Competitive: Km↑, Vmax unchanged (active-site competition).",
          "Non-competitive: Vmax↓, Km unchanged (allosteric).",
          "Uncompetitive: both ↓ (binds ES only).",
          "Q10 ≈ 2 (rate doubles per 10 °C).",
        ],
      },
    ],
    formulas: [
      {
        name: "Michaelis–Menten",
        expression: "v = Vmax · [S] / (Km + [S])",
        description: "Rate vs substrate concentration.",
      },
      {
        name: "Lineweaver–Burk",
        expression: "1/v = (Km/Vmax) · (1/[S]) + 1/Vmax",
        description: "Linearised double-reciprocal plot.",
      },
      {
        name: "Vmax definition",
        expression: "Vmax = kcat · [E]total",
        description: "Max rate at saturating [S].",
      },
      {
        name: "Catalytic efficiency",
        expression: "kcat / Km  (M⁻¹ s⁻¹)",
        description: "Combines affinity and turnover.",
      },
      {
        name: "Competitive inhibition",
        expression: "v = Vmax · [S] / (α·Km + [S]);  α = 1 + [I]/Ki",
        description: "Km appears higher; Vmax unchanged.",
      },
      {
        name: "Arrhenius",
        expression: "k = A · exp(−Ea / RT)",
        description: "Temperature dependence of rate constant.",
      },
      {
        name: "Q10 (van't Hoff)",
        expression: "Q10 ≈ 2 (rate doubles per 10 °C)",
        description: "Empirical temperature rule.",
      },
      {
        name: "Hill equation (allosteric)",
        expression: "v/Vmax = [S]^n / (K₀.₅^n + [S]^n)",
        description: "Cooperative (sigmoidal) kinetics.",
      },
    ],
    quickPoints: [
      "6 EC classes: oxidoreductase, transferase, hydrolase, lyase, isomerase, ligase.",
      "Michaelis–Menten: v = Vmax·[S]/(Km+[S]).",
      "Km = [S] at v = Vmax/2; low Km = high affinity.",
      "Vmax = kcat × [E]total; catalytic efficiency = kcat/Km.",
      "Lineweaver–Burk: 1/v = (Km/Vmax)(1/[S]) + 1/Vmax.",
      "Competitive: Km↑, Vmax same; intersects on y-axis.",
      "Non-competitive: Vmax↓, Km same; intersects on x-axis.",
      "Q10 ≈ 2; Arrhenius k = A·exp(−Ea/RT).",
    ],
  },
];
