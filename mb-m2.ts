import type { Topic } from "@/lib/types";

export const mbM2: Topic[] = [
  // ============================================================
  // mb-m2-t1: Structure of Proteins
  // ============================================================
  {
    id: "mb-m2-t1",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Structure of Proteins",
    slug: "protein-structure",
    readingTime: 9,
    summary:
      "Amino acids, peptide bond, primary/secondary/tertiary/quaternary structure, denaturation and environmental engineering relevance (enzymes).",
    gateTags: ["Structure of proteins"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Proteins are the most abundant and functionally diverse macromolecules in cells, accounting for more than 50% of dry cell mass. They serve as enzymes (biocatalysts), structural elements, transporters, signalling molecules, regulators of gene expression, and antibodies. Microbial metabolism and growth are entirely dependent on enzymes — virtually all of which are proteins. Understanding protein structure is fundamental to microbial biochemistry.",
      },
      {
        type: "definition",
        term: "Protein",
        text: "A high-molecular-weight polymer of α-amino acids joined by peptide bonds; sequence defined by the gene coding for it.",
      },
      {
        type: "h2",
        text: "Amino Acid Building Blocks",
        id: "amino-acids",
      },
      {
        type: "p",
        text: "All proteins are built from 20 standard α-amino acids with the general formula H₂N–CHR–COOH. The α-carbon is chiral (except glycine) and naturally occurring amino acids are L-isomers. The R-group (side chain) determines the chemical character of each amino acid.",
      },
      {
        type: "table",
        headers: ["Class", "Examples", "Property"],
        rows: [
          ["Non-polar aliphatic", "Gly, Ala, Val, Leu, Ile, Met, Pro", "Hydrophobic"],
          ["Aromatic", "Phe, Tyr, Trp", "Hydrophobic / H-bond"],
          ["Polar uncharged", "Ser, Thr, Cys, Asn, Gln", "Hydrophilic"],
          ["Positively charged", "Lys, Arg, His", "Basic, hydrophilic"],
          ["Negatively charged", "Asp, Glu", "Acidic, hydrophilic"],
          ["Special", "Pro (cyclic imino)", "Introduces kinks; disrupts α-helix"],
        ],
        caption: "Table 1 — Classification of 20 standard amino acids",
      },
      {
        type: "formula",
        text: "Isoelectric point:  pH = pI  where  net charge = 0",
        caption: "At pI the amino acid is zwitterionic (no net migration in electric field)",
      },
      {
        type: "h2",
        text: "Peptide Bond",
        id: "peptide-bond",
      },
      {
        type: "p",
        text: "Amino acids are linked through peptide bonds formed by condensation between the α-carboxyl of one amino acid and the α-amino group of the next, with loss of one water molecule. The peptide bond is a partial double bond — rigid and planar — usually in the trans configuration.",
      },
      {
        type: "formula",
        text: "H₂N–CHR₁–COOH + H₂N–CHR₂–COOH → H₂N–CHR₁–CO–NH–CHR₂–COOH + H₂O",
        caption: "Peptide bond formation (condensation)",
      },
      {
        type: "h2",
        text: "Four Levels of Protein Structure",
        id: "four-levels",
      },
      {
        type: "h3",
        text: "1° — Primary structure",
        id: "primary",
      },
      {
        type: "ul",
        items: [
          "Linear sequence of amino acid residues linked by peptide bonds (only covalent level besides disulfide).",
          "Encoded by the gene; read from N-terminus to C-terminus.",
          "Determines all higher-order structure (Anfinsen's dogma).",
          "Number of possible sequences for an n-residue peptide = 20ⁿ.",
        ],
      },
      {
        type: "h3",
        text: "2° — Secondary structure",
        id: "secondary",
      },
      {
        type: "table",
        headers: ["Element", "Geometry", "Bonding", "Found in"],
        rows: [
          ["α-Helix", "Right-handed coil, 3.6 aa/turn, 0.54 nm pitch", "Backbone H-bonds (C=O of residue i with N–H of i+4)", "Keratin, myoglobin"],
          ["β-Sheet", "Extended strands; parallel or antiparallel", "Inter-strand backbone H-bonds", "Silk fibroin, β-keratin"],
          ["β-Turn", "4-residue tight turn", "H-bond between C=O(i) and N–H(i+3)", "Reverses chain direction"],
          ["Random coil", "Irregular", "No regular H-bond pattern", "Loops / linker regions"],
        ],
        caption: "Table 2 — Secondary-structure elements",
      },
      {
        type: "h3",
        text: "3° — Tertiary structure",
        id: "tertiary",
      },
      {
        type: "ul",
        items: [
          "Three-dimensional folding of a single polypeptide chain.",
          "Stabilised by R-group interactions: hydrophobic clustering (core), H-bonds, ionic (salt) bridges, van der Waals forces, and disulphide (–S–S–) bonds between Cys residues.",
          "Folding often assisted by chaperone proteins (e.g. GroEL/GroES).",
          "Result: compact globular (enzymes) or fibrous (collagen) proteins.",
        ],
      },
      {
        type: "h3",
        text: "4° — Quaternary structure",
        id: "quaternary",
      },
      {
        type: "ul",
        items: [
          "Arrangement of multiple polypeptide chains (subunits) into a multi-subunit complex.",
          "Subunits may be identical (homomer) or different (heteromer).",
          "Stabilised by non-covalent forces between subunits.",
          "Examples: haemoglobin (α₂β₂); RNA polymerase; ATP synthase (multi-subunit); GroEL (heptamer).",
        ],
      },
      {
        type: "h2",
        text: "Protein Denaturation",
        id: "denaturation",
      },
      {
        type: "p",
        text: "Denaturation is the loss of secondary, tertiary and quaternary structure (not primary) caused by disruption of non-covalent interactions and disulphide bonds, leading to loss of biological function. Common agents:",
      },
      {
        type: "ul",
        items: [
          "Heat — breaks weak bonds (kT exceeds interaction energy).",
          "Strong acids / bases — disrupt ionic interactions.",
          "Chaotropic agents — urea (8 M), guanidine HCl (6 M) disrupt H-bonds and hydrophobic interactions.",
          "Detergents — SDS binds and unfolds proteins.",
          "Heavy metals (Hg²⁺, Pb²⁺) — bind –SH groups, precipitate proteins.",
          "Reducing agents — β-mercaptoethanol cleaves disulphide bonds.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Renaturation: Anfinsen (Nobel 1972) showed that a denatured protein can sometimes refold to its native structure if the denaturant is removed — proving that primary sequence encodes all higher-order structure.",
      },
      {
        type: "h2",
        text: "Classification by Function",
        id: "function",
      },
      {
        type: "table",
        headers: ["Class", "Function", "Example"],
        rows: [
          ["Enzymes", "Catalysis", "DNA polymerase, urease, lysozyme"],
          ["Structural", "Cell / tissue scaffolding", "Tubulin, keratin, collagen"],
          ["Transport", "Carry small molecules / ions", "Haemoglobin, cytochromes"],
          ["Storage", "Store nutrients", "Ovalbumin, casein, ferritin"],
          ["Defence", "Immune response", "Antibodies (IgG)"],
          ["Regulatory", "Gene regulation / hormones", "Lac repressor, insulin"],
          ["Motility", "Cell movement", "Flagellin, actin, myosin"],
        ],
        caption: "Table 3 — Functional classes of proteins",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Peptide bond is a partial double bond / planar / trans; (2) α-helix has 3.6 residues per turn; (3) Number of tripeptides possible from 20 amino acids = 20³ = 8000; (4) Disulphide bond between Cys residues; (5) Denaturation destroys 2°, 3°, 4° but NOT 1°; (6) Urea denatures by disrupting H-bonds.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Proteins = polymers of 20 standard L-α-amino acids linked by peptide bonds.",
          "Four structural levels: 1° (sequence), 2° (α-helix/β-sheet), 3° (3D fold), 4° (multi-subunit).",
          "α-Helix: 3.6 residues/turn; right-handed; stabilised by backbone H-bonds.",
          "Tertiary structure driven by hydrophobic core; disulphide bonds covalent between Cys.",
          "Denaturation = loss of higher-order structure (not primary); urea/heat/SDS/heavy metals.",
          "Anfinsen: primary sequence encodes native fold.",
        ],
      },
    ],
    formulas: [
      {
        name: "Peptide bond formation",
        expression: "aa₁ + aa₂ → aa₁–aa₂ + H₂O",
        description: "Condensation between COOH and NH₂.",
      },
      {
        name: "Number of possible peptides (n residues)",
        expression: "N = 20ⁿ",
        description: "Combinatorial diversity of polypeptides.",
      },
      {
        name: "Isoelectric point",
        expression: "pH = pI → net charge 0",
        description: "pH at which the amino acid/protein has no net charge.",
      },
      {
        name: "α-Helix periodicity",
        expression: "3.6 residues per turn; 0.54 nm pitch",
        description: "Structural parameters of α-helix.",
      },
    ],
    quickPoints: [
      "20 standard L-α-amino acids; only glycine is achiral.",
      "Peptide bond is planar, trans, partial double-bond character.",
      "Four levels: 1° sequence, 2° α-helix/β-sheet, 3° 3D fold, 4° multi-subunit.",
      "α-helix: 3.6 residues/turn, 0.54 nm pitch; H-bond i↔i+4.",
      "Tertiary structure stabilised by hydrophobic core + disulphide bonds (Cys–S–S–Cys).",
      "Denaturation: heat, urea, SDS, heavy metals destroy 2°/3°/4° (not 1°).",
      "Anfinsen (Nobel 1972) — primary sequence determines native fold.",
      "Haemoglobin = α₂β₂ quaternary structure.",
    ],
  },

  // ============================================================
  // mb-m2-t2: Nucleic Acids — DNA & RNA
  // ============================================================
  {
    id: "mb-m2-t2",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Nucleic Acids — DNA & RNA",
    slug: "nucleic-acids-dna-rna",
    readingTime: 9,
    summary:
      "Nucleotide structure, Watson–Crick base pairing, DNA double helix (A/B/Z), RNA types (mRNA, tRNA, rRNA), replication / transcription / translation overview.",
    gateTags: ["Nucleic acid (DNA & RNA)"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Nucleic acids — deoxyribonucleic acid (DNA) and ribonucleic acid (RNA) — are the carriers of genetic information. Their chemistry (sugar, base, phosphate) directly underpins heredity, gene expression, and modern molecular biology techniques such as PCR, sequencing, and CRISPR-Cas. Microbial identification and metagenomics rely on 16S rRNA gene sequencing, which is grounded in nucleic acid chemistry.",
      },
      {
        type: "definition",
        term: "Nucleotide",
        text: "The monomer of nucleic acids; composed of a nitrogenous base, a pentose sugar (deoxyribose in DNA, ribose in RNA) and a phosphate group.",
      },
      {
        type: "h2",
        text: "Building Blocks",
        id: "blocks",
      },
      {
        type: "ul",
        items: [
          "Nitrogenous bases — Purines (Adenine, Guanine) and Pyrimidines (Cytosine, Thymine in DNA; Uracil in RNA).",
          "Pentose sugar — β-D-2-deoxyribose in DNA; β-D-ribose in RNA (additional 2′-OH makes RNA chemically labile and susceptible to alkaline hydrolysis).",
          "Phosphate group — links 5′-OH of one sugar to 3′-OH of next, forming a 3′→5′ phosphodiester backbone.",
        ],
      },
      {
        type: "table",
        headers: ["Feature", "DNA", "RNA"],
        rows: [
          ["Sugar", "Deoxyribose (no 2′-OH)", "Ribose (2′-OH)"],
          ["Bases", "A, G, C, T", "A, G, C, U"],
          ["Strands", "Usually double-stranded", "Usually single-stranded (folds back on itself)"],
          ["Pairing", "A=T (2 H-bonds), G≡C (3 H-bonds)", "A–U (2), G≡C (3)"],
          ["Helix", "B-form (right-handed, 10 bp/turn, 3.4 Å rise)", "A-form (11 bp/turn)"],
          ["Stability", "Stable (C–H at 2′)", "Labile (2′-OH attacks phosphodiester)"],
          ["Function", "Genetic information storage", "Expression, catalysis (ribozymes)"],
        ],
        caption: "Table 1 — DNA vs RNA",
      },
      {
        type: "h2",
        text: "Watson–Crick Double Helix",
        id: "double-helix",
      },
      {
        type: "ul",
        items: [
          "Two antiparallel strands coiled around a common axis (B-DNA: right-handed).",
          "Bases on inside (stacked π-π), sugar–phosphate backbone on outside.",
          "Base pairing: A–T (2 H-bonds), G–C (3 H-bonds) — Chargaff's rules: A=T and G=C.",
          "Major groove (~22 Å) and minor groove (~12 Å) — proteins bind in major groove.",
          "Pitch 3.4 nm = 10 bp/turn; diameter ≈ 2 nm.",
        ],
      },
      {
        type: "formula",
        text: "Tm = 2 °C × (A+T) + 4 °C × (G+C)   [Wallace rule for short oligos]",
        caption: "Melting temperature depends on GC content (more H-bonds → higher Tm)",
      },
      {
        type: "callout",
        variant: "info",
        text: "GC-rich DNA has a higher melting temperature (Tm) because G≡C pairs have 3 H-bonds vs 2 for A–T. Thermal stability increases with GC content.",
      },
      {
        type: "h3",
        text: "Three forms of DNA",
        id: "forms",
      },
      {
        type: "table",
        headers: ["Form", "Handedness", "bp/turn", "Conditions", "Found in"],
        rows: [
          ["B-DNA", "Right", "10", "Physiological, high humidity", "Most living cells"],
          ["A-DNA", "Right", "11", "Low humidity / high salt", "Dehydrated samples, DNA-RNA hybrids"],
          ["Z-DNA", "Left", "12", "High salt, alternating G-C", "Functional/regulatory regions"],
        ],
        caption: "Table 2 — Three helical forms of DNA",
      },
      {
        type: "h2",
        text: "Types of RNA",
        id: "rna-types",
      },
      {
        type: "table",
        headers: ["Type", "Function", "% of total RNA", "Size"],
        rows: [
          ["mRNA (messenger)", "Carries codon sequence from DNA to ribosome", "~5%", "Variable (gene length)"],
          ["tRNA (transfer)", "Carries amino acid to ribosome; anticodon", "~15%", "~75–90 nt; cloverleaf structure"],
          ["rRNA (ribosomal)", "Catalytic core of ribosome (peptidyl transferase)", "~80%", "16S, 23S, 5S (prokaryotes)"],
          ["snRNA (small nuclear)", "Spliceosome components (eukaryotes)", "small", "~150 nt"],
          ["miRNA / siRNA", "RNA interference (gene silencing)", "small", "~20–25 nt"],
          ["ribozymes", "Catalytic RNA", "small", "e.g. RNase P, hammerhead"],
        ],
        caption: "Table 3 — Types of RNA",
      },
      {
        type: "callout",
        variant: "exam",
        text: "16S rRNA is the gold-standard molecular marker for prokaryotic identification (Woese); 18S for eukaryotes. The prokaryotic ribosome is 70S (30S + 50S); the small subunit contains 16S rRNA, the large subunit contains 23S + 5S rRNA. Eukaryotic ribosome is 80S (40S with 18S + 60S with 28S, 5.8S, 5S).",
      },
      {
        type: "h2",
        text: "Central Dogma of Molecular Biology",
        id: "central-dogma",
      },
      {
        type: "formula",
        text: "DNA  →(replication)→  DNA  →(transcription)→  RNA  →(translation)→  Protein",
        caption: "Crick's central dogma (1958); reverse transcription (RNA→DNA) by retroviral reverse transcriptase is an exception",
      },
      {
        type: "h3",
        text: "Replication (DNA → DNA)",
        id: "replication",
      },
      {
        type: "ul",
        items: [
          "Semi-conservative — each daughter molecule has one parental + one newly synthesised strand (Meselson–Stahl, 1958).",
          "Catalysed by DNA polymerase (synthesises only 5′→3′, requires primer and template).",
          "Origin of replication (oriC in E. coli) → bidirectional replication fork.",
          "Leading strand (continuous, 5′→3′) and lagging strand (Okazaki fragments, joined by DNA ligase).",
          "Helicase (unwind), primase (RNA primer), topoisomerase (relieves supercoiling), SSB (single-strand binding).",
        ],
      },
      {
        type: "h3",
        text: "Transcription (DNA → RNA)",
        id: "transcription",
      },
      {
        type: "ul",
        items: [
          "Catalysed by RNA polymerase; synthesises RNA 5′→3′ using one DNA strand as template.",
          "Prokaryotic RNA polymerase has σ-factor for promoter recognition (TATAAT, −10; TTGACA, −35).",
          "Three stages: initiation → elongation → termination (Rho-dependent or intrinsic hairpin).",
          "In prokaryotes transcription and translation are coupled (no nucleus).",
        ],
      },
      {
        type: "h3",
        text: "Translation (mRNA → Protein)",
        id: "translation",
      },
      {
        type: "ul",
        items: [
          "Genetic code: triplet codon (3 nt → 1 amino acid); 64 codons — 61 sense + 3 stop.",
          "Start codon AUG (Methionine); stop codons UAA, UAG, UGA.",
          "Code is degenerate (multiple codons per amino acid) but unambiguous (each codon specifies only one aa).",
          "Read on ribosome (70S in prokaryotes); tRNA carries anticodon and amino acid.",
        ],
      },
      {
        type: "formula",
        text: "Codon count: 4³ = 64 codons  (61 sense + 3 stop)",
        caption: "Triplet genetic code (3 of 4 nucleotides per amino acid)",
      },
      {
        type: "h2",
        text: "Reverse Transcription & PCR",
        id: "reverse",
      },
      {
        type: "ul",
        items: [
          "Reverse transcriptase (RT) — RNA → DNA; found in retroviruses (HIV) and telomerase. Used in RT-PCR to make cDNA from mRNA.",
          "PCR (Polymerase Chain Reaction) — Mullis 1985; uses Taq polymerase (Thermus aquaticus, thermostable) to exponentially amplify DNA in cycles of denaturation (95 °C), annealing (~55 °C) and extension (72 °C).",
          "Each cycle doubles the target — N cycles produce 2ⁿ copies.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — PCR amplification",
        text: "Starting from a single double-stranded DNA template and running 30 PCR cycles, the theoretical yield = 2³⁰ ≈ 1.07 × 10⁹ copies. In practice, efficiency is ~85–95%, so the actual yield is lower (often calculated as (1+E)ⁿ where E = efficiency).",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) A=T (2 H-bonds), G≡C (3 H-bonds); (2) RNA has ribose + U instead of T; (3) 16S rRNA for prokaryotes, 18S for eukaryotes; (4) 64 codons (61 sense + 3 stop); (5) Start = AUG; Stop = UAA/UAG/UGA; (6) Prokaryotic ribosome 70S = 30S + 50S; (7) PCR uses Taq polymerase from Thermus aquaticus; (8) Reverse transcription is RNA→DNA (retroviruses).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "DNA = deoxyribose + A,G,C,T; usually ds; B-form right-handed helix.",
          "RNA = ribose + A,G,C,U; usually ss; multiple functional classes (mRNA, tRNA, rRNA).",
          "Base pairing: A–T (2 H-bonds), G–C (3 H-bonds) — A–U in RNA.",
          "Genetic code: triplet, 64 codons, 61 sense + 3 stop; start AUG.",
          "Central dogma: DNA → RNA → protein; reverse transcription is the exception.",
          "16S rRNA — gold-standard phylogenetic marker for prokaryotes.",
        ],
      },
    ],
    formulas: [
      {
        name: "Number of codons (triplet)",
        expression: "4³ = 64 codons (61 sense + 3 stop)",
        description: "Triplet genetic code from 4 nucleotides.",
      },
      {
        name: "PCR amplification",
        expression: "Y = X · 2ⁿ   (theoretical, n cycles)",
        description: "Exponential amplification by PCR.",
      },
      {
        name: "Wallace Tm rule (short oligos)",
        expression: "Tm = 2(A+T) + 4(G+C) °C",
        description: "Melting temperature estimate for <14 nt oligos.",
      },
      {
        name: "GC content",
        expression: "GC (%) = (G+C) / (A+T+G+C) × 100",
        description: "DNA base composition; ranges 25–75% across species.",
      },
      {
        name: "DNA helix (B-form)",
        expression: "10 bp/turn; 3.4 Å rise per bp; ~2 nm diameter",
        description: "Structural parameters of B-DNA.",
      },
    ],
    quickPoints: [
      "DNA sugar = deoxyribose (2′-H); RNA sugar = ribose (2′-OH).",
      "DNA bases A, G, C, T; RNA bases A, G, C, U.",
      "Base pairs: A=T (2 H-bonds), G≡C (3 H-bonds); A–U in RNA.",
      "DNA B-form: right-handed, 10 bp/turn, 3.4 Å rise.",
      "Prokaryotic ribosome = 70S (30S with 16S + 50S with 23S, 5S).",
      "Genetic code: triplet, 64 codons; start AUG, stops UAA/UAG/UGA.",
      "PCR uses Taq polymerase (Thermus aquaticus) — thermostable.",
      "16S rRNA = prokaryotic phylogenetic marker; 18S for eukaryotes.",
    ],
  },

  // ============================================================
  // mb-m2-t3: Lipids
  // ============================================================
  {
    id: "mb-m2-t3",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Lipids",
    slug: "lipids",
    readingTime: 7,
    summary:
      "Fatty acids, triglycerides, phospholipids, glycolipids, sterols; membrane lipid chemistry; archaeal ether lipids; saponification.",
    gateTags: ["Lipids"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Lipids are heterogeneous biomolecules that are insoluble in water but soluble in non-polar solvents (ether, chloroform, benzene). They serve three main functions: (1) energy storage (triglycerides), (2) structural components of membranes (phospholipids, glycolipids, sterols), and (3) signalling molecules (steroid hormones, prostaglandins). The unique chemistry of microbial membrane lipids — particularly the ether-linked isoprenoids of Archaea — is a cornerstone of microbial taxonomy.",
      },
      {
        type: "definition",
        term: "Lipid",
        text: "A biomolecule insoluble in water but soluble in non-polar solvents; functions in energy storage, membrane structure and cell signalling.",
      },
      {
        type: "h2",
        text: "Classification of Lipids",
        id: "classification",
      },
      {
        type: "table",
        headers: ["Class", "Sub-class", "Examples", "Function"],
        rows: [
          ["Simple", "Fatty acids", "Palmitic (C16:0), oleic (C18:1)", "Building blocks"],
          ["Simple", "Triacylglycerols", "Triglycerides / fats", "Energy storage"],
          ["Simple", "Waxes", "Beeswax, carnauba", "Protection / waterproofing"],
          ["Complex", "Phospholipids", "Phosphatidylcholine (lecithin)", "Membrane"],
          ["Complex", "Glycolipids", "Cerebrosides, lipopolysaccharide", "Membrane / cell wall"],
          ["Complex", "Sphingolipids", "Sphingomyelin", "Membrane (esp. nerve)"],
          ["Precursor / Derived", "Sterols", "Cholesterol, ergosterol", "Membrane fluidity"],
          ["Precursor / Derived", "Terpenes", "Carotenoids, rubber", "Pigments"],
        ],
        caption: "Table 1 — Classification of lipids",
      },
      {
        type: "h2",
        text: "Fatty Acids",
        id: "fatty-acids",
      },
      {
        type: "p",
        text: "Fatty acids are carboxylic acids with long hydrocarbon chains (4–24 carbons). Natural fatty acids usually have an even number of carbons (biosynthesised by 2-carbon extension via acetyl-CoA → malonyl-CoA). They are classified by chain length and degree of unsaturation.",
      },
      {
        type: "table",
        headers: ["Notation", "Common name", "C atoms : double bonds"],
        rows: [
          ["C16:0", "Palmitic", "16:0 (saturated)"],
          ["C18:0", "Stearic", "18:0 (saturated)"],
          ["C18:1 (9)", "Oleic", "18:1 (1 cis double bond at C9)"],
          ["C18:2 (9,12)", "Linoleic", "18:2 (essential)"],
          ["C18:3 (9,12,15)", "α-Linolenic", "18:3 (omega-3)"],
          ["C20:4", "Arachidonic", "20:4 (precursor of prostaglandins)"],
        ],
        caption: "Table 2 — Common fatty acids",
      },
      {
        type: "callout",
        variant: "info",
        text: "Saturated fatty acids (no double bonds) pack tightly and are solids at room temperature (e.g. butter). Unsaturated fatty acids have cis double bonds (kinks) that prevent tight packing — liquids at room temperature (e.g. olive oil). Trans fats are artificial and harmful.",
      },
      {
        type: "h2",
        text: "Triglycerides (Triacylglycerols)",
        id: "triglycerides",
      },
      {
        type: "p",
        text: "Glycerol (3 carbons, 3 OH groups) esterified with 3 fatty acids → triglyceride + 3 H₂O. Major energy reserve in animals and oilseed plants; yields ~38 kJ/g (more than twice the energy density of carbohydrates/proteins at ~17 kJ/g).",
      },
      {
        type: "formula",
        text: "Glycerol + 3 R-COOH → Triglyceride + 3 H₂O  (3 ester bonds)",
        caption: "Triglyceride formation by esterification",
      },
      {
        type: "formula",
        text: "Saponification:  Triglyceride + 3 NaOH → Glycerol + 3 R-COONa (soap)",
        caption: "Hydrolysis of ester bonds by strong base produces soap",
      },
      {
        type: "h2",
        text: "Phospholipids — The Membrane Building Blocks",
        id: "phospholipids",
      },
      {
        type: "p",
        text: "Phospholipids are the principal components of biological membranes. Their structure (amphipathic — hydrophilic head + hydrophobic tails) is what makes bilayer formation spontaneous in water.",
      },
      {
        type: "ul",
        items: [
          "Backbone: glycerol (in glycerophospholipids) or sphingosine (in sphingolipids).",
          "Two fatty acid chains esterified to positions 1 and 2 of glycerol.",
          "Phosphate group on position 3, often with another head-group (choline, ethanolamine, serine, inositol).",
          "Common phospholipids: phosphatidylcholine (PC, lecithin), phosphatidylethanolamine (PE), phosphatidylserine (PS), phosphatidylglycerol (PG), cardiolipin (diphosphatidylglycerol).",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "The amphipathic character (polar head + non-polar tails) of phospholipids causes them to spontaneously form bilayers in water, with hydrophilic heads facing the aqueous phase. This is the structural basis of all biological membranes.",
      },
      {
        type: "h2",
        text: "Sterols",
        id: "sterols",
      },
      {
        type: "ul",
        items: [
          "Sterols have a four-ring steroid nucleus (cyclopentanoperhydrophenanthrene) + hydroxyl group.",
          "Cholesterol — found in animal cell membranes; modulates fluidity.",
          "Ergosterol — found in fungal membranes (target of antifungal drugs like amphotericin B and azoles).",
          "Hopanoids — bacterial equivalent of sterols (e.g. diploptene); stabilise membranes in bacteria.",
          "Sterols absent in most prokaryotes (except some Mollicutes).",
        ],
      },
      {
        type: "h2",
        text: "Archaeal Membrane Lipids",
        id: "archaeal-lipids",
      },
      {
        type: "p",
        text: "Archaea have fundamentally different membrane lipids — a key taxonomic distinction from Bacteria and Eukarya.",
      },
      {
        type: "table",
        headers: ["Feature", "Bacteria / Eukarya", "Archaea"],
        rows: [
          ["Backbone", "Glycerol", "Glycerol"],
          ["Stereochemistry", "sn-glycerol-3-phosphate (G3P)", "sn-glycerol-1-phosphate (G1P) — enantiomer"],
          ["Linkage", "Ester (–COO–)", "Ether (–C–O–C–)"],
          ["Side chains", "Straight-chain fatty acids", "Branched isoprenoid (C20, C40)"],
          ["Membrane", "Bilayer (two leaflets)", "Bilayer OR monolayer (tetraether)"],
          ["Stability", "Lower", "Higher — resistant to heat, acid, alkali"],
        ],
        caption: "Table 3 — Bacterial vs archaeal membrane lipids",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE frequently tested: archaeal lipids are ether-linked (not ester) and have branched isoprenoid side chains. Tetraether lipids (C40) form a monolayer, providing thermostability in hyperthermophilic archaea like Sulfolobus.",
      },
      {
        type: "h2",
        text: "Lipopolysaccharide (LPS) — Outer Membrane Lipid",
        id: "lps",
      },
      {
        type: "ul",
        items: [
          "Unique to Gram-negative bacteria outer membrane.",
          "Has lipid A (endotoxin), core polysaccharide, O-antigen side chain.",
          "Lipid A is responsible for fever and shock in Gram-negative infections (septic shock).",
          "Removed by Limulus Amebocyte Lysate (LAL) test for endotoxin detection.",
        ],
      },
      {
        type: "h2",
        text: "Functions Summary",
        id: "functions",
      },
      {
        type: "ul",
        items: [
          "Energy storage (triglycerides — ~38 kJ/g vs 17 kJ/g for carbs/protein).",
          "Membrane structure (phospholipid bilayer, sterols for fluidity).",
          "Insulation & protection (subcutaneous fat, waxes on plant leaves).",
          "Signalling (steroid hormones, prostaglandins, leukotrienes).",
          "Cofactors (CoQ, vitamin K — electron carriers in ETC).",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Energy from fat",
        text: "A triglyceride with three palmitic acid chains (C16:0) has molecular weight ~807 g/mol. Complete β-oxidation of one palmitic acid yields 106 ATP. Three palmitic acids → 318 ATP from a single triglyceride molecule — more than 2× the ATP from a glucose molecule (~30–32 ATP).",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Triglyceride = glycerol + 3 fatty acids (ester bonds); (2) Saponification produces soap (Na/K salt of fatty acid); (3) Archaeal membrane = ether-linked, branched isoprenoid; (4) Phospholipids are amphipathic (form bilayer); (5) Ergosterol is fungal sterol (target of antifungals); (6) Lipid A of LPS is endotoxin.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Lipids are insoluble in water, soluble in non-polar solvents.",
          "Triglycerides = glycerol + 3 fatty acids via ester bonds; energy store (~38 kJ/g).",
          "Phospholipids form bilayers — basis of all membranes.",
          "Archaeal lipids: ether-linked, branched isoprenoids, may form monolayer (tetraether).",
          "Sterols modulate membrane fluidity — cholesterol (animals), ergosterol (fungi).",
          "LPS (lipid A) is the Gram-negative endotoxin.",
        ],
      },
    ],
    formulas: [
      {
        name: "Triglyceride formation",
        expression: "Glycerol + 3 R-COOH → Triglyceride + 3 H₂O",
        description: "Three ester bonds; condensation.",
      },
      {
        name: "Saponification",
        expression: "Triglyceride + 3 NaOH → Glycerol + 3 R-COONa (soap)",
        description: "Base hydrolysis of ester bonds.",
      },
      {
        name: "Energy density comparison",
        expression: "Fat ≈ 38 kJ/g  vs  Carbohydrate/Protein ≈ 17 kJ/g",
        description: "Fats > 2× energy density of carbs/proteins.",
      },
      {
        name: "Archaeal membrane",
        expression: "Glycerol–O–CH₂–isoprenoid (ether bond)",
        description: "Archaeal lipids use ether (not ester) linkage.",
      },
    ],
    quickPoints: [
      "Lipids insoluble in water; soluble in non-polar solvents.",
      "Triglyceride = glycerol + 3 fatty acids (ester bonds); ~38 kJ/g.",
      "Phospholipids amphipathic → form bilayer spontaneously.",
      "Saturated fatty acids = solids; unsaturated = liquids (cis double bonds).",
      "Archaeal lipids = ether-linked, branched isoprenoids; may form monolayer.",
      "Ergosterol = fungal sterol; target of antifungals (amphotericin B).",
      "Lipid A of LPS = endotoxin (Gram-negative outer membrane).",
      "Saponification = base hydrolysis of fat → soap (Na/K salt).",
    ],
  },

  // ============================================================
  // mb-m2-t4: Polysaccharides
  // ============================================================
  {
    id: "mb-m2-t4",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Polysaccharides",
    slug: "polysaccharides",
    readingTime: 6,
    summary:
      "Monosaccharide polymerisation, structural (cellulose, chitin, peptidoglycan) vs storage (starch, glycogen) polysaccharides; microbial exopolysaccharides.",
    gateTags: ["Polysaccharides"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Polysaccharides are long polymers of monosaccharide units joined by glycosidic bonds. They function either as energy storage (starch, glycogen) or as structural materials (cellulose, chitin, peptidoglycan). In microbiology, polysaccharides are critical: they form the bacterial cell wall (peptidoglycan), the outer capsule (glycocalyx), biofilm matrix, and carbon/energy reserves.",
      },
      {
        type: "definition",
       term: "Polysaccharide",
        text: "Carbohydrate polymer of >10 monosaccharide units linked by glycosidic bonds; functions as storage or structural macromolecule.",
      },
      {
        type: "h2",
        text: "Monosaccharide Building Blocks",
        id: "monosaccharides",
      },
      {
        type: "table",
        headers: ["Class", "Examples", "Found in"],
        rows: [
          ["Triose (C3)", "Glyceraldehyde, dihydroxyacetone", "Glycolysis intermediates"],
          ["Pentose (C5)", "Ribose, deoxyribose, xylose", "Nucleic acids, hemicellulose"],
          ["Hexose (C6)", "Glucose, fructose, galactose, mannose", "Storage and structural polysaccharides"],
          ["Heptose (C7)", "Sedoheptulose", "Calvin cycle / PPP"],
          ["Amino sugar", "N-acetylglucosamine (NAG), N-acetylmuramic acid (NAM)", "Peptidoglycan, chitin"],
          ["Uronic acid", "Glucuronic acid, galacturonic acid", "Hemicellulose, pectin, gum"],
        ],
        caption: "Table 1 — Common monosaccharides in biology",
      },
      {
        type: "h2",
        text: "Glycosidic Bond",
        id: "glycosidic",
      },
      {
        type: "p",
        text: "Glycosidic bonds form between the anomeric (C1) carbon of one sugar and a hydroxyl of another, with loss of water (condensation). The bond is named α or β based on the stereochemistry at C1, and (1→4), (1→6) etc. based on the position linked on the second sugar.",
      },
      {
        type: "formula",
        text: "C₆H₁₂O₆ + C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O   (glycosidic bond)",
        caption: "Condensation of two monosaccharides to a disaccharide",
      },
      {
        type: "callout",
        variant: "info",
        text: "Humans can digest α-glycosidic bonds (starch, glycogen) via amylase but cannot digest β-glycosidic bonds (cellulose) — we lack cellulase. Herbivores rely on symbiotic microbes (rumen bacteria, termite gut protists) to break down cellulose.",
      },
      {
        type: "h2",
        text: "Storage Polysaccharides",
        id: "storage",
      },
      {
        type: "table",
        headers: ["Polysaccharide", "Monomer", "Bond", "Found in"],
        rows: [
          ["Starch — amylose", "α-D-glucose", "α(1→4) linear", "Plants (storage)"],
          ["Starch — amylopectin", "α-D-glucose", "α(1→4) + α(1→6) branches (every 24–30)", "Plants (storage)"],
          ["Glycogen", "α-D-glucose", "α(1→4) + α(1→6) branches (every 8–12)", "Animals, bacteria — more branched than starch"],
          ["Paramylon", "β-D-glucose", "β(1→3)", "Euglenoids (storage)"],
          ["Laminarin", "β-D-glucose", "β(1→3) + β(1→6)", "Brown algae"],
        ],
        caption: "Table 2 — Storage polysaccharides",
      },
      {
        type: "h2",
        text: "Structural Polysaccharides",
        id: "structural",
      },
      {
        type: "table",
        headers: ["Polysaccharide", "Monomer", "Bond", "Found in"],
        rows: [
          ["Cellulose", "β-D-glucose", "β(1→4) linear", "Plant cell wall; most abundant biopolymer on Earth"],
          ["Chitin", "N-acetylglucosamine (NAG)", "β(1→4)", "Fungal cell wall; arthropod exoskeleton; 2nd most abundant"],
          ["Peptidoglycan (murein)", "NAG + NAM (alternating)", "β(1→4) backbone + peptide cross-links", "Bacterial cell wall"],
          ["Hemicellulose", "Xylose, mannose, etc.", "Mixed β(1→4), branches", "Plant cell wall"],
          ["Pectin", "Galacturonic acid", "α(1→4)", "Plant cell wall; middle lamella"],
          ["Lipopolysaccharide (LPS) sugar chain", "Various", "O-antigen repeat", "Gram-negative outer membrane"],
        ],
        caption: "Table 3 — Structural polysaccharides",
      },
      {
        type: "h2",
        text: "Peptidoglycan — Unique to Bacteria",
        id: "peptidoglycan",
      },
      {
        type: "p",
        text: "Peptidoglycan (murein) forms the rigid layer of the bacterial cell wall — it is the target of β-lactam antibiotics (penicillin) and the basis of the Gram stain. The structure is:",
      },
      {
        type: "ul",
        items: [
          "Backbone: alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) joined by β(1→4) glycosidic bonds.",
          "Each NAM has a short peptide chain (L-Ala–D-Glu–L-Lys/DAP–D-Ala–D-Ala) attached.",
          "Cross-linking of peptide chains between adjacent strands → 3-D mesh that resists osmotic pressure.",
          "Gram-positive: thick (20–80 nm) layer with extensive cross-linking and teichoic acids.",
          "Gram-negative: thin (7–8 nm) layer + outer membrane.",
          "Lysozyme cleaves β(1→4) bond between NAG and NAM → cell lysis (found in tears, saliva).",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Cellulose = β(1→4) glucose; starch = α(1→4) glucose; (2) Chitin = NAG β(1→4); (3) Peptidoglycan = NAG-NAM alternating backbone; (4) Lysozyme cleaves NAG-NAM bond; (5) Peptidoglycan is unique to Bacteria — Archaea have pseudopeptidoglycan (with N-acetyltalosaminuronic acid instead of NAM).",
      },
      {
        type: "h2",
        text: "Microbial Exopolysaccharides (EPS)",
        id: "eps",
      },
      {
        type: "ul",
        items: [
          "Capsule and slime layers — protect from phagocytosis, desiccation, bacteriophages; mediate adhesion (biofilm).",
          "Dextran (Leuconostoc mesenteroides) — used in biochemical gels, blood plasma expanders.",
          "Xanthan gum (Xanthomonas campestris) — food and oil-drilling thickener.",
          "Alginate (Pseudomonas aeruginosa) — biofilm matrix in cystic fibrosis lungs.",
          "Cellulose (Acetobacter xylinum) — bacterial cellulose in nata de coco.",
          "Hyaluronic acid (Streptococcus) — cosmetic / biomedical use.",
        ],
      },
      {
        type: "h2",
        text: "Other Important Bacterial Polysaccharides",
        id: "other",
      },
      {
        type: "ul",
        items: [
          "Teichoic acids — glycerol/ribitol phosphate polymers covalently linked to peptidoglycan in Gram-positive bacteria; antigenic.",
          "Lipoteichoic acids — anchored in membrane; antigenic, virulence factor.",
          "O-antigen of LPS — variable; basis for serotyping Gram-negatives (e.g. E. coli O157:H7).",
          "K-antigen — capsular antigen in Enterobacteriaceae.",
        ],
      },
      {
        type: "h2",
        text: "Functions Summary",
        id: "functions",
      },
      {
        type: "ul",
        items: [
          "Energy storage (starch in plants, glycogen in animals/bacteria).",
          "Structural (cellulose, chitin, peptidoglycan).",
          "Cell–cell recognition (glycoproteins, glycolipids — blood groups).",
          "Protection (capsule, biofilm matrix).",
          "Recognition / virulence (O-antigen, K-antigen).",
        ],
      },
      {
        type: "example",
        title: "Worked Example — β-bond digestibility",
        text: "Cellulose and starch have identical chemical formula (C₆H₁₀O₅)ₙ and both are glucose polymers. Their digestibility differs because humans produce α-amylase (cleaves α(1→4) bonds in starch) but lack cellulase (which cleaves β(1→4)). Cows rely on rumen microbes that have cellulase to access glucose from cellulose. This is why cattle can digest grass but humans cannot.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic for glycosidic bonds: 'α-eats, β-beats' — α-bonds in starch/glycogen are digestible; β-bonds in cellulose/chitin are structural (require microbial symbionts to digest).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Storage polysaccharides: starch (plants), glycogen (animals/bacteria) — α-bonds.",
          "Structural polysaccharides: cellulose (plants), chitin (fungi), peptidoglycan (bacteria) — β-bonds.",
          "Peptidoglycan = NAG-NAM alternating backbone + peptide cross-links (target of penicillin).",
          "Lysozyme cleaves NAG–NAM β(1→4) bond.",
          "Archaea have pseudopeptidoglycan (different sugar), not peptidoglycan.",
          "EPS = capsule / biofilm matrix; protects and adheres.",
        ],
      },
    ],
    formulas: [
      {
        name: "Glycosidic bond formation",
        expression: "Sugar₁–OH + HO–Sugar₂ → Sugar₁–O–Sugar₂ + H₂O",
        description: "Condensation of two monosaccharides.",
      },
      {
        name: "Cellulose / Starch empirical",
        expression: "(C₆H₁₀O₅)ₙ",
        description: "Polymer formula for glucose polymers (n = DP).",
      },
      {
        name: "Peptidoglycan repeat unit",
        expression: "–[NAG–β(1→4)–NAM]ₙ– + peptide cross-link",
        description: "Bacterial cell-wall backbone.",
      },
      {
        name: "Lysozyme cleavage",
        expression: "NAG–NAM (β1→4) → cleaved by lysozyme → cell lysis",
        description: "Hydrolysis of β(1→4) bond.",
      },
    ],
    quickPoints: [
      "Cellulose = β(1→4) glucose — plant cell wall, structural.",
      "Starch = α(1→4) glucose (amylose) + α(1→6) branches (amylopectin) — plant storage.",
      "Glycogen = α-bonded glucose, more branched than amylopectin — animal storage.",
      "Chitin = NAG β(1→4) — fungal cell wall, arthropod exoskeleton.",
      "Peptidoglycan = NAG–NAM β(1→4) backbone + peptide cross-links — bacteria only.",
      "Lysozyme hydrolyses NAG–NAM bond; found in tears/saliva.",
      "Archaea have pseudopeptidoglycan (NAT instead of NAM).",
      "EPS = dextran (Leuconostoc), xanthan (Xanthomonas), alginate (Pseudomonas).",
    ],
  },

  // ============================================================
  // mb-m2-t5: Cell Structure — Prokaryotic vs Eukaryotic
  // ============================================================
  {
    id: "mb-m2-t5",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Cell Structure — Prokaryotic vs Eukaryotic",
    slug: "cell-structure-prokaryotic-eukaryotic",
    readingTime: 9,
    summary:
      "Cell theory, structural organisation, prokaryotic vs eukaryotic differences, key organelles (ribosome, mesosome, nucleoid), plant vs animal cells.",
    gateTags: ["Structure of cell"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "The cell is the fundamental unit of life. All cells share a common plan — a selectively permeable membrane, cytoplasm, genetic material (DNA), and ribosomes — but vary enormously in internal organisation. The fundamental divide is between prokaryotic cells (Bacteria, Archaea — no true nucleus) and eukaryotic cells (Protista, Fungi, Plantae, Animalia — with membrane-bound organelles). This distinction underpins microbial taxonomy, physiology and antimicrobial strategy.",
      },
      {
        type: "definition",
        term: "Cell theory (Schleiden, Schwann, Virchow)",
        text: "(1) All living organisms are composed of cells; (2) the cell is the basic unit of life; (3) all cells arise from pre-existing cells (omnis cellula e cellula).",
      },
      {
        type: "h2",
        text: "Prokaryotic vs Eukaryotic — Detailed Comparison",
        id: "comparison",
      },
      {
        type: "diagram",
        visualId: "prokaryotic-cell",
      },
      {
        type: "table",
        headers: ["Feature", "Prokaryote (Bacteria/Archaea)", "Eukaryote (Fungi/Protozoa/Algae/Plant/Animal)"],
        rows: [
          ["Nucleus", "Absent — nucleoid region", "Present — membrane-bound"],
          ["Nuclear membrane", "Absent", "Present (double membrane)"],
          ["Nucleolus", "Absent", "Present (rRNA synthesis)"],
          ["DNA", "Single circular chromosome + plasmids", "Multiple linear chromosomes; histones in eukarya"],
          ["Membrane organelles", "Absent", "Present — ER, Golgi, mitochondria, chloroplasts, lysosomes"],
          ["Ribosome", "70S (30S+50S)", "80S cytoplasmic (40S+60S); 70S in mitochondria/chloroplasts"],
          ["Cell wall", "Peptidoglycan / pseudopeptidoglycan / protein", "Cellulose/chitin or absent"],
          ["Respiratory enzymes", "Plasma membrane (no mitochondria)", "Inner mitochondrial membrane"],
          ["Photosynthesis", "Plasma membrane infoldings (chromatophores)", "Chloroplasts"],
          ["Reproduction", "Asexual — binary fission", "Mitosis / meiosis; sexual & asexual"],
          ["Cell size", "0.5–5 μm (small)", "5–100 μm (10–1000× volume)"],
          ["Cytoskeleton", "Simple (FtsZ, MreB)", "Complex (microtubules, microfilaments, IF)"],
          ["Flagella", "Single protein (flagellin), no '9+2'", "'9+2' microtubule structure, membrane-bound"],
        ],
        caption: "Table 1 — Prokaryotic vs eukaryotic cells",
      },
      {
        type: "callout",
        variant: "info",
        text: "Mitochondria and chloroplasts contain their own circular DNA and 70S ribosomes — strong support for the endosymbiotic theory (Lynn Margulis): they evolved from free-living prokaryotes engulfed by a host cell.",
      },
      {
        type: "h2",
        text: "Prokaryotic Cell — Detailed Structure",
        id: "prokaryote",
      },
      {
        type: "h3",
        text: "Nucleoid",
        id: "nucleoid",
      },
      {
        type: "ul",
        items: [
          "Region of cytoplasm containing the single circular chromosome (~4.6 Mb in E. coli).",
          "Not bounded by a membrane; DNA is supercoiled and organised by proteins (HU, H-NS).",
          "Lacks nucleolus — no membrane, no defined rRNA synthesis region.",
        ],
      },
      {
        type: "h3",
        text: "Plasmids",
        id: "plasmids",
      },
      {
        type: "ul",
        items: [
          "Small, circular, extra-chromosomal DNA (1 kb – 100s kb).",
          "Carry accessory genes — antibiotic resistance (R plasmids), virulence, degradation pathways (e.g. TOL plasmid for toluene).",
          "Replicate independently of chromosome; transferred by conjugation (e.g. F plasmid).",
        ],
      },
      {
        type: "h3",
        text: "Mesosome",
        id: "mesosome",
      },
      {
        type: "ul",
        items: [
          "Infolding of plasma membrane in Gram-positive bacteria.",
          "Site of respiratory enzymes (analogous to mitochondrial cristae).",
          "Involved in cell division (septum formation) and chromosome replication.",
        ],
      },
      {
        type: "h3",
        text: "Inclusion bodies / Granules",
        id: "inclusions",
      },
      {
        type: "table",
        headers: ["Inclusion", "Composition", "Function"],
        rows: [
          ["Poly-β-hydroxybutyrate (PHB)", "Polyester (carbon)", "Carbon/energy reserve"],
          ["Glycogen", "α-glucose polymer", "Carbon reserve"],
          ["Polyphosphate (volutin)", "Linear phosphate", "Phosphate reserve (metachromatic granules)"],
          ["Sulphur granules", "Elemental S", "Energy reserve for sulphur oxidisers"],
          ["Magnetosomes", "Fe₃O₄ crystals", "Magnetotaxis (Aquaspirillum magnetotacticum)"],
          ["Carboxysomes", "Polyhedral bodies with RuBisCO", "CO₂ fixation (cyanobacteria)"],
          ["Gas vesicles", "Protein", "Buoyancy regulation"],
          ["Ribosomes", "70S", "Protein synthesis (cytoplasm)"],
        ],
        caption: "Table 2 — Prokaryotic inclusion bodies",
      },
      {
        type: "h3",
        text: "Surface Appendages",
        id: "appendages",
      },
      {
        type: "ul",
        items: [
          "Flagella — long whip-like; locomotion (rotary motor, H⁺/Na⁺ driven; basal body + hook + filament).",
          "Pili (fimbriae) — short, hair-like; adhesion, conjugation (sex pili).",
          "Fimbriae — short, numerous; attachment (e.g. uropathogenic E. coli to urinary tract).",
        ],
      },
      {
        type: "h2",
        text: "Eukaryotic Cell — Organelles",
        id: "eukaryote",
      },
      {
        type: "table",
        headers: ["Organelle", "Structure", "Function"],
        rows: [
          ["Nucleus", "Double membrane, nucleolus, chromatin", "DNA storage, transcription"],
          ["Rough ER", "Ribosome-studded", "Membrane/protein synthesis (secreted proteins)"],
          ["Smooth ER", "Lacks ribosomes", "Lipid synthesis, detoxification"],
          ["Golgi body", "Stacked cisternae", "Post-translational modification, sorting, packaging"],
          ["Mitochondrion", "Double membrane, cristae, matrix", "Aerobic respiration, ATP"],
          ["Chloroplast", "Double membrane + thylakoid", "Photosynthesis (algae/plants)"],
          ["Lysosome", "Single membrane, hydrolytic enzymes", "Digestion (animal cells)"],
          ["Peroxisome", "Single membrane, catalase, oxidases", "Fatty-acid β-oxidation, H₂O₂ detox"],
          ["Vacuole", "Single membrane, tonoplast", "Storage, osmoregulation (esp. plants/fungi)"],
          ["Cytoskeleton", "Microtubules (tubulin), microfilaments (actin), IF", "Cell shape, movement, intracellular transport"],
        ],
        caption: "Table 3 — Eukaryotic organelles",
      },
      {
        type: "h2",
        text: "Plant vs Animal vs Fungal Cells",
        id: "pva",
      },
      {
        type: "table",
        headers: ["Feature", "Plant", "Animal", "Fungal"],
        rows: [
          ["Cell wall", "Cellulose", "Absent", "Chitin"],
          ["Chloroplast", "Present", "Absent", "Absent"],
          ["Vacuole", "Large central", "Small/multiple", "Present"],
          ["Centrosome (centrioles)", "Absent (most)", "Present", "Absent"],
          ["Lysosome", "Absent", "Present", "Present"],
          ["Starch granules", "Present", "Glycogen", "Glycogen"],
        ],
        caption: "Table 4 — Plant vs animal vs fungal cell",
      },
      {
        type: "h2",
        text: "Endosymbiotic Theory",
        id: "endosymbiotic",
      },
      {
        type: "ul",
        items: [
          "Lynn Margulis (1967) — mitochondria evolved from α-proteobacterium engulfed by ancestral eukaryote.",
          "Chloroplasts evolved from cyanobacterium.",
          "Evidence: mitochondria/chloroplasts have circular DNA, 70S ribosomes, double membrane, reproduce by binary fission.",
          "Mitochondrial genes transferred to nucleus over evolutionary time — modern mitochondrial DNA is small (~16 kb in humans).",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) 70S ribosomes = prokaryotes + mitochondria/chloroplasts (NOT 80S); (2) Mesosome = respiratory site in Gram+ bacteria; (3) PHB granules = reserve; (4) Gas vacuoles for buoyancy in cyanobacteria; (5) Endosymbiosis evidence: double membrane + circular DNA + 70S ribosomes in mitochondria; (6) Bacterial chromosome is circular; (7) Plasmids carry resistance genes (R-factor).",
      },
      {
        type: "example",
        title: "Cell size comparison",
        text: "A typical E. coli cell is ~1 μm × 2 μm → volume ~1.5 μm³. A typical eukaryotic cell (e.g. yeast) is ~5–10 μm diameter → volume ~100–500 μm³. So eukaryotic cells have ~100× greater volume than prokaryotes; this is why diffusion alone is insufficient for eukaryotes and they require organelles (compartmentalisation).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Prokaryotes lack a nucleus; eukaryotes have membrane-bound organelles.",
          "70S ribosomes in prokaryotes + mitochondria/chloroplasts; 80S in eukaryotic cytoplasm.",
          "Mesosomes (Gram+) — respiration + septum formation.",
          "Plasmids — extra-chromosomal DNA carrying accessory genes (resistance, virulence).",
          "Endosymbiotic theory: mitochondria/chloroplasts evolved from bacteria.",
          "Cell wall: cellulose (plants), chitin (fungi), peptidoglycan (bacteria).",
        ],
      },
    ],
    formulas: [
      {
        name: "Surface-to-volume ratio",
        expression: "S/V = 4πr² / (4/3 πr³) = 3/r",
        description: "Smaller cells have higher S/V — favours nutrient uptake in prokaryotes.",
      },
      {
        name: "Cell volume (sphere)",
        expression: "V = (4/3) π r³",
        description: "Volume scales as cube of radius.",
      },
      {
        name: "Ribosome sedimentation",
        expression: "70S = 30S + 50S  ;  80S = 40S + 60S",
        description: "Svedberg units are not additive (depend on shape).",
      },
      {
        name: "Cell diameter scale",
        expression: "Prokaryote 0.5–5 μm; Eukaryote 5–100 μm",
        description: "Order-of-magnitude size difference.",
      },
    ],
    quickPoints: [
      "Cell theory: cells = basic unit; all cells from pre-existing cells (Virchow).",
      "Prokaryote: no nucleus, no membrane organelles, 70S ribosome, circular DNA.",
      "Eukaryote: true nucleus, organelles, 80S ribosome, linear chromosomes.",
      "70S ribosomes also in mitochondria & chloroplasts (endosymbiotic origin).",
      "Mesosome (Gram+) = infolding of plasma membrane; respiratory site.",
      "Plasmids = extra-chromosomal circular DNA; carry R/virulence/degradation genes.",
      "Plant cell wall = cellulose; Fungal = chitin; Bacterial = peptidoglycan.",
      "Endosymbiosis (Margulis) — mitochondria from α-proteobacteria; chloroplasts from cyanobacteria.",
    ],
  },

  // ============================================================
  // mb-m2-t6: Cytoplasmic Membrane — Structure & Function
  // ============================================================
  {
    id: "mb-m2-t6",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Cytoplasmic Membrane — Structure & Function",
    slug: "cytoplasmic-membrane",
    readingTime: 8,
    summary:
      "Fluid mosaic model, phospholipid bilayer, membrane proteins, transport (passive/active/group translocation), proton motive force, energy transduction.",
    gateTags: ["Cytoplasmic membrane"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "The cytoplasmic (plasma) membrane is a 7–8 nm thick, selectively permeable bilayer that encloses the cytoplasm of all cells. In prokaryotes (which lack mitochondria/chloroplasts) the plasma membrane also carries out respiration, photosynthesis, ATP synthesis and secretion — making it biochemically equivalent to the inner mitochondrial membrane of eukaryotes. The membrane maintains ion gradients, controls nutrient entry, senses the environment, and is the target of several disinfectants and antibiotics.",
      },
      {
        type: "definition",
        term: "Fluid Mosaic Model (Singer & Nicolson, 1972)",
        text: "Membrane = a phospholipid bilayer in which proteins float laterally; lipids and proteins are asymmetric, dynamic and dispersed as 'mosaic' patches.",
      },
      {
        type: "h2",
        text: "Membrane Composition",
        id: "composition",
      },
      {
        type: "table",
        headers: ["Component", "Bacterial membrane", "Archaeal membrane", "Eukaryotic membrane"],
        rows: [
          ["Lipid backbone", "Glycerol (sn-3)", "Glycerol (sn-1)", "Glycerol (sn-3)"],
          ["Linkage", "Ester", "Ether", "Ester"],
          ["Side chain", "Fatty acids (linear)", "Isoprenoids (branched)", "Fatty acids"],
          ["Sterols", "Absent (hopanoids replace)", "Absent", "Present (cholesterol/ergosterol)"],
          ["Membrane architecture", "Bilayer", "Bilayer or monolayer (tetraether)", "Bilayer"],
          ["Proteins (wt%)", "~50–70%", "~50%", "~50%"],
        ],
        caption: "Table 1 — Membrane composition across domains",
      },
      {
        type: "h2",
        text: "Membrane Proteins",
        id: "proteins",
      },
      {
        type: "ul",
        items: [
          "Integral (intrinsic) — span the bilayer; include transporters, channels, receptors. Removal requires detergents.",
          "Peripheral (extrinsic) — attached to surface by ionic/H-bond interactions; removable by mild osmotic shock or pH changes.",
          "Lipid-anchored — covalent lipid anchor (e.g. lipoprotein of Braun in E. coli).",
          "Asymmetric — inner vs outer leaflet have different lipid and protein composition.",
        ],
      },
      {
        type: "h2",
        text: "Functions of the Cytoplasmic Membrane",
        id: "functions",
      },
      {
        type: "ol",
        items: [
          "Permeability barrier — controls what enters/exits (hydrophobic molecules pass; hydrophilic require transporters).",
          "Selective transport of nutrients and ions (sugars, amino acids, K⁺, etc.).",
          "Energy conservation — establishes proton motive force (PMF) by electron transport; drives ATP synthesis and flagellar rotation.",
          "Biosynthesis — phospholipid, cell wall precursor (bactoprenol), and secreted protein synthesis.",
          "Respiratory electron transport chain (in prokaryotes — ETC resides here).",
          "Photosynthesis — chromatophores (invaginations) carry photosystems in purple bacteria.",
          "Secretion — Sec and Tat pathways export proteins across membrane.",
          "Signal transduction — sensor kinases (two-component systems).",
          "Cell division — formation of septum at FtsZ ring.",
        ],
        ordered: true,
      },
      {
        type: "h2",
        text: "Transport Mechanisms",
        id: "transport",
      },
      {
        type: "table",
        headers: ["Mechanism", "Energy", "Direction", "Carrier", "Example"],
        rows: [
          ["Simple diffusion", "None (concentration gradient)", "High → low (passive)", "None", "O₂, CO₂, H₂O (aquaporins)"],
          ["Facilitated diffusion", "None", "High → low (passive)", "Carrier/channel", "Glycerol uptake (E. coli GlpF)"],
          ["Active transport (primary)", "ATP / ion gradient", "Low → high (active)", "Permease/Pump", "Na⁺/K⁺ ATPase, ABC transporters"],
          ["Active transport (secondary)", "H⁺ or Na⁺ symport", "Low → high", "Symporter", "Lactose permease (LacY)"],
          ["Group translocation", "PEP (high-energy)", "Modified during transport", "PTS", "Glucose uptake (phosphotransferase)"],
          ["Ion channels", "Concentration gradient", "Passive (gated)", "Channel", "MscL mechanosensitive"],
        ],
        caption: "Table 2 — Membrane transport mechanisms",
      },
      {
        type: "callout",
        variant: "info",
        text: "Group translocation is unique to bacteria — the substrate is chemically modified (e.g. phosphorylated) during transport, so it cannot diffuse back out. The phosphoenolpyruvate (PEP) : sugar phosphotransferase system (PTS) is the classic example.",
      },
      {
        type: "h2",
        text: "Proton Motive Force (PMF)",
        id: "pmf",
      },
      {
        type: "p",
        text: "The proton motive force is the electrochemical gradient of H⁺ ions across the membrane, generated by electron transport. It has two components:",
      },
      {
        type: "ul",
        items: [
          "Chemical gradient — ΔpH (pH difference across membrane).",
          "Electrical gradient — Δψ (membrane potential, inside negative).",
        ],
      },
      {
        type: "formula",
        text: "PMF (in volts) = Δψ − (2.303 RT / F) · ΔpH  ≈ Δψ − 0.06 · ΔpH  (at 30 °C)",
        caption: "Proton motive force combines electrical (Δψ) and chemical (ΔpH) gradients",
      },
      {
        type: "p",
        text: "PMF drives: (1) ATP synthesis via ATP synthase (F₀F₁ complex); (2) flagellar motor rotation; (3) secondary active transport (symporters); (4) nutrient uptake.",
      },
      {
        type: "h2",
        text: "ATP Synthase (F₀F₁ Complex)",
        id: "atp-synthase",
      },
      {
        type: "ul",
        items: [
          "F₀ — membrane-embedded proton channel (subunits a, b, c-ring).",
          "F₁ — cytoplasmic catalytic head (α₃β₃γδε) that synthesises ATP.",
          "H⁺ flows down electrochemical gradient through F₀ → rotates γ-subunit → conformational change in β-subunit → ATP formed from ADP + Pi.",
          "Approximately 3–4 H⁺ required per ATP synthesised.",
        ],
      },
      {
        type: "formula",
        text: "ADP + Pi + (3–4) H⁺_out → ATP + (3–4) H⁺_in + H₂O",
        caption: "ATP synthesis coupled to proton flow through F₀F₁ ATP synthase",
      },
      {
        type: "h2",
        text: "Antiporters, Symporters, Uniporters",
        id: "porters",
      },
      {
        type: "ul",
        items: [
          "Symporter — carries two solutes in same direction (e.g. H⁺ + lactose, LacY).",
          "Antiporter — carries two solutes in opposite directions (e.g. Na⁺/H⁺ antiporter).",
          "Uniporter — carries one solute down its gradient (facilitated diffusion).",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Fluid mosaic model = Singer & Nicolson 1972; (2) Archaeal lipids: ether-linked, branched isoprenoid, can form monolayer (tetraether); (3) Group translocation = PTS (substrate modified during transport, requires PEP); (4) PMF drives ATP synthase, flagellar rotation, symport; (5) Membrane is selectively permeable; (6) Hopanoids stabilise bacterial membranes (replacing sterols).",
      },
      {
        type: "example",
        title: "Worked Example — PMF",
        text: "If Δψ = −120 mV and ΔpH = 0.5 (inside more alkaline), then PMF = −0.120 − 0.06·0.5 = −0.15 V (negative sign indicates inside is negative relative to outside). The free energy stored per mole of H⁺ is ΔG = −F·PMF = −96 485 × 0.15 ≈ −14.5 kJ/mol H⁺. Approximately 3 H⁺ per ATP → ~43 kJ/mol ATP (comparable to ΔG°' of ATP hydrolysis, ~30.5 kJ/mol).",
      },
      {
        type: "h2",
        text: "Membrane-Targeting Antimicrobials",
        id: "antimicrobials",
      },
      {
        type: "ul",
        items: [
          "Polymyxin B & colistin (polymyxin E) — cationic cyclic peptides that disrupt Gram-negative outer membrane; bind to LPS lipid A.",
          "Daptomycin — inserts into Gram-positive cytoplasmic membrane; causes depolarisation.",
          "Amphotericin B & nystatin — antifungals that bind ergosterol → pore formation.",
          "Disinfectants: alcohols, phenols, quaternary ammonium compounds — all act on membrane.",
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
          "Membrane = phospholipid bilayer + proteins (fluid mosaic model, Singer & Nicolson 1972).",
          "Archaeal membrane: ether-linked isoprenoids; can form monolayer (tetraether).",
          "Bacterial membrane: ester-linked fatty acids + hopanoids (no sterols).",
          "Functions: permeability, transport, energy conservation (PMF), biosynthesis.",
          "Transport types: passive (simple/facilitated) vs active (primary/secondary/group translocation).",
          "Group translocation = PTS, substrate modified during transport (requires PEP).",
          "PMF drives ATP synthase, flagellar motor, symporters.",
        ],
      },
    ],
    formulas: [
      {
        name: "Proton motive force",
        expression: "PMF = Δψ − (2.303 RT/F) · ΔpH ≈ Δψ − 0.06·ΔpH (30 °C)",
        description: "Electrochemical gradient of H⁺ across membrane.",
      },
      {
        name: "ATP synthesis (F₀F₁)",
        expression: "ADP + Pi + (3–4) H⁺_out → ATP + (3–4) H⁺_in + H₂O",
        description: "Chemiosmotic ATP synthesis.",
      },
      {
        name: "Free energy of PMF",
        expression: "ΔG = −F · PMF  (per mol H⁺)",
        description: "F = 96 485 C/mol.",
      },
      {
        name: "PMF components",
        expression: "PMF = Δψ (electrical) + ΔpH (chemical)",
        description: "Two components — voltage + pH gradient.",
      },
    ],
    quickPoints: [
      "Fluid mosaic model — Singer & Nicolson 1972.",
      "Membrane thickness ≈ 7–8 nm (lipid bilayer).",
      "Archaeal membranes: ether-linked, branched isoprenoids; tetraether → monolayer.",
      "Bacterial membranes: hopanoids substitute for sterols.",
      "Group translocation (PTS) modifies substrate during transport — unique to bacteria.",
      "LacY = lactose/H⁺ symporter; PTS for glucose phosphorylation.",
      "PMF = Δψ − 0.06·ΔpH; ~3–4 H⁺ per ATP.",
      "Polymyxin B & daptomycin target bacterial membranes; amphotericin B targets ergosterol.",
    ],
  },

  // ============================================================
  // mb-m2-t7: Cell Wall
  // ============================================================
  {
    id: "mb-m2-t7",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Cell Wall",
    slug: "cell-wall",
    readingTime: 8,
    summary:
      "Peptidoglycan structure, Gram-positive vs Gram-negative, teichoic acids, cell wall synthesis, action of lysozyme & penicillin, acid-fast cell wall.",
    gateTags: ["Cell wall"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "The bacterial cell wall is a rigid, mesh-like layer outside the cytoplasmic membrane. It gives the cell its shape (cocci, bacilli, spirilla), protects against osmotic lysis (internal osmotic pressure can be 5–20 atm), and is the target of major antibiotics (penicillin, vancomycin) and of the Gram stain. The chief component — peptidoglycan (murein) — is unique to Bacteria and absent in Archaea and Eukarya.",
      },
      {
        type: "definition",
        term: "Peptidoglycan (murein)",
        text: "A polymer of alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) joined by β(1→4) glycosidic bonds, with short peptide side-chains cross-linking adjacent strands; forms the rigid mesh of the bacterial cell wall.",
      },
      {
        type: "h2",
        text: "Peptidoglycan Structure",
        id: "pg-structure",
      },
      {
        type: "ul",
        items: [
          "Glycan backbone: alternating NAG and NAM residues joined β(1→4).",
          "Each NAM carries a tetrapeptide (typically L-Ala–D-Glu–L-Lys (or meso-DAP)–D-Ala).",
          "Cross-linking of tetrapeptides between adjacent glycan strands forms 3-D mesh.",
          "Cross-link type varies: direct (DAP–D-Ala) in Gram-negatives; via pentaglycine bridge in Staphylococcus aureus (Gram-positive).",
          "D-amino acids (D-Ala, D-Glu) — protect against proteases (which act on L-forms).",
          "meso-diaminopimelic acid (DAP) is unique to Gram-negative and some Gram-positive (Bacillus) cell walls.",
        ],
      },
      {
        type: "h2",
        text: "Gram-Positive vs Gram-Negative Cell Wall",
        id: "gram-comparison",
      },
      {
        type: "table",
        headers: ["Feature", "Gram-positive", "Gram-negative"],
        rows: [
          ["Peptidoglycan thickness", "20–80 nm (thick, 50–90% of wall)", "7–8 nm (thin, ~10%)"],
          ["Teichoic acids", "Present (wall + lipoteichoic)", "Absent"],
          ["Outer membrane", "Absent", "Present (asymmetric: LPS outer leaflet)"],
          ["Lipopolysaccharide (LPS)", "Absent", "Present (endotoxin)"],
          ["Periplasmic space", "Narrow / absent", "Wide (periplasm)"],
          ["Lipid content", "Low (~2%)", "High (~20%)"],
          ["Porins", "Absent", "Present in outer membrane"],
          ["Cross-link bridge", "Pentaglycine (in Staph)", "Direct DAP–D-Ala"],
          ["Cell wall (% dry weight)", "60–90%", "10–20%"],
          ["Example genera", "Staphylococcus, Bacillus, Streptococcus, Clostridium", "Escherichia, Pseudomonas, Salmonella, Neisseria"],
        ],
        caption: "Table 1 — Gram-positive vs Gram-negative cell wall",
      },
      {
        type: "diagram",
        visualId: "gram-compare",
      },
      {
        type: "h2",
        text: "Gram Stain Mechanism (Christian Gram, 1884)",
        id: "gram-stain",
      },
      {
        type: "steps",
        title: "Gram stain procedure",
        steps: [
          { label: "1. Crystal violet (primary stain)", detail: "Stains all cells purple — dye binds to cell wall." },
          { label: "2. Iodine (mordant)", detail: "Forms crystal violet–iodine (CV–I) complex inside cell — too large to escape thick peptidoglycan." },
          { label: "3. Alcohol / acetone (decolouriser)", detail: "Gram+: thick peptidoglycan dehydrates, traps CV–I → remains purple. Gram−: outer membrane extracted, thin peptidoglycan can't retain CV–I → colourless." },
          { label: "4. Safranin (counterstain)", detail: "Stains decolourised Gram-negative cells pink/red; Gram-positive already purple." },
        ],
      },
      {
        type: "table",
        headers: ["Step", "Reagent", "Gram-positive result", "Gram-negative result"],
        rows: [
          ["1", "Crystal violet (1 min)", "Purple", "Purple"],
          ["2", "Gram's iodine (1 min)", "Purple (CV–I complex)", "Purple (CV–I complex)"],
          ["3", "Ethanol/acetone (10–30 s)", "Purple (retained)", "Colourless (decolourised)"],
          ["4", "Safranin (30–60 s)", "Purple (unchanged)", "Pink / red"],
        ],
        caption: "Table 2 — Gram stain reactions step-by-step",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE favourite: the thick peptidoglycan of Gram-positive retains the crystal violet–iodine complex during alcohol decolourisation because it dehydrates and shrinks, trapping the complex. Gram-negative has thin peptidoglycan + outer membrane (which alcohol dissolves), so CV–I is washed out → counterstained pink by safranin.",
      },
      {
        type: "h2",
        text: "Teichoic Acids (Gram-Positive Only)",
        id: "teichoic",
      },
      {
        type: "ul",
        items: [
          "Polymers of glycerol or ribitol phosphate joined by phosphodiester bonds.",
          "Wall teichoic acid — covalently attached to peptidoglycan.",
          "Lipoteichoic acid — anchored in cytoplasmic membrane (extends through wall).",
          "Functions: antigenic; bind Mg²⁺ (ion reservoir); maintain cell wall structure; virulence factor.",
        ],
      },
      {
        type: "h2",
        text: "Cell Wall Synthesis & Antibiotic Targets",
        id: "synthesis",
      },
      {
        type: "steps",
        title: "Peptidoglycan synthesis (simplified)",
        steps: [
          { label: "1. Cytoplasmic stage", detail: "NAM-pentapeptide is built on UDP; NAG is added → UDP-MurNAc-pentapeptide + UDP-NAG." },
          { label: "2. Membrane stage", detail: "MurNAc-pentapeptide transferred to bactoprenol (undecaprenyl phosphate, C55 carrier lipid) → forms lipid I; NAG added → lipid II." },
          { label: "3. Flip & polymerisation", detail: "Lipid II flipped across membrane by MurJ; glycosyltransferases polymerise new disaccharide units onto existing glycan strand (transglycosylation)." },
          { label: "4. Cross-linking", detail: "Transpeptidation (penicillin-binding proteins, PBPs) cross-links peptide chains — forms 3-D mesh." },
        ],
      },
      {
        type: "table",
        headers: ["Antibiotic", "Target", "Stage inhibited"],
        rows: [
          ["Penicillin, ampicillin, cephalosporin (β-lactams)", "Transpeptidases (PBPs)", "Cross-linking"],
          ["Vancomycin", "D-Ala–D-Ala terminus (blocks substrate)", "Transglycosylation / transpeptidation"],
          ["Bacitracin", "Bactoprenol carrier recycling", "Membrane transport stage"],
          ["Cycloserine", "D-Ala racemase / ligase", "Cytoplasmic stage"],
          ["Lysozyme (enzyme, not antibiotic)", "β(1→4) NAG-NAM bond", "Hydrolysis of glycan backbone"],
        ],
        caption: "Table 3 — Cell-wall-targeting antimicrobials",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Lysozyme (in tears, saliva, egg white) hydrolyses the β(1→4) bond between NAG and NAM → weakens cell wall → cell lyses osmotically. In hypotonic solution, lysozyme-treated Gram-positive cells become protoplasts; Gram-negative become spheroplasts (still retaining outer membrane).",
      },
      {
        type: "h2",
        text: "Protoplast vs Spheroplast",
        id: "protoplast",
      },
      {
        type: "table",
        headers: ["Cell type", "Cell wall state", "From Gram", "Osmotic stability"],
        rows: [
          ["Normal cell", "Intact peptidoglycan", "+/−", "Stable"],
          ["Protoplast", "Completely removed", "Gram+", "Requires isotonic medium"],
          ["Spheroplast", "Partially removed (outer membrane retained)", "Gram−", "Requires isotonic medium"],
          ["L-form", "Spontaneous wall-deficient variant", "+/−", "Osmotically fragile"],
        ],
        caption: "Table 4 — Wall-deficient cell forms",
      },
      {
        type: "h2",
        text: "Acid-Fast Cell Wall",
        id: "acid-fast",
      },
      {
        type: "ul",
        items: [
          "Characteristic of Mycobacterium (TB, leprosy), Nocardia, Corynebacterium.",
          "Cell wall has mycolic acid — long (C60–C90) α-branched β-hydroxy fatty acid — interspersed with arabinogalactan and peptidoglycan.",
          "Waxy, hydrophobic layer resists drying, disinfectants and Gram stain.",
          "Ziehl–Neelsen acid-fast stain: carbol fuchsin + heat → acid alcohol decolourises non-acid-fast; methylene blue counterstain.",
          "Acid-fast bacilli appear red; others blue.",
        ],
      },
      {
        type: "h2",
        text: "Cell Wall of Other Microbes",
        id: "others",
      },
      {
        type: "table",
        headers: ["Organism", "Cell wall composition"],
        rows: [
          ["Fungi", "Chitin (NAG β(1→4)) + glucans"],
          ["Algae", "Cellulose (often with silica, CaCO₃, or alginates)"],
          ["Archaea", "Pseudopeptidoglycan (pseudomurein) — N-acetyltalosaminuronic acid; or protein S-layer"],
          ["Mycoplasma (bacteria)", "Absent — cholesterol-containing membrane; pleomorphic"],
          ["Plants", "Cellulose + hemicellulose + pectin + lignin (secondary wall)"],
        ],
        caption: "Table 5 — Cell wall composition across organisms",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Peptidoglycan = NAG-NAM β(1→4); (2) Gram+ thick (20–80 nm) + teichoic acid; (3) Gram− thin (7–8 nm) + outer membrane + LPS; (4) Penicillin blocks transpeptidation (cross-linking); (5) Vancomycin binds D-Ala-D-Ala; (6) Lysozyme cleaves NAG-NAM bond; (7) Acid-fast = mycolic acid (Mycobacterium); (8) Mycoplasma lacks cell wall (pleomorphic, needs cholesterol).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Peptidoglycan = NAG-NAM β(1→4) backbone + peptide cross-links; unique to Bacteria.",
          "Gram-positive: thick peptidoglycan + teichoic acid; retains crystal violet.",
          "Gram-negative: thin peptidoglycan + outer membrane + LPS; pink after safranin.",
          "Penicillin/vancomycin block cross-linking; lysozyme cleaves glycan backbone.",
          "Protoplast (Gram+), spheroplast (Gram−) — wall-deficient forms.",
          "Acid-fast (Mycobacterium) — mycolic acid, Ziehl–Neelsen stain.",
          "Archaea have pseudopeptidoglycan; fungi have chitin.",
        ],
      },
    ],
    formulas: [
      {
        name: "Glycan backbone repeat",
        expression: "–[NAG–β(1→4)–NAM]ₙ–",
        description: "Peptidoglycan glycan strand.",
      },
      {
        name: "Cross-link type (Gram+ S. aureus)",
        expression: "Pentaglycine bridge:  D-Ala–(Gly)₅–L-Lys",
        description: "Gram-positive cross-link via pentaglycine.",
      },
      {
        name: "Cross-link type (Gram−)",
        expression: "Direct: D-Ala–meso-DAP",
        description: "Gram-negative direct cross-link.",
      },
      {
        name: "Lysozyme cleavage",
        expression: "NAG–NAM β(1→4) → lysozyme → hydrolysis → cell lysis",
        description: "Hydrolysis of glycan backbone.",
      },
    ],
    quickPoints: [
      "Peptidoglycan = NAG + NAM β(1→4) + peptide cross-link.",
      "Gram+ thick (20–80 nm) + teichoic acid; Gram− thin (7–8 nm) + outer membrane.",
      "Gram stain: crystal violet → iodine → alcohol → safranin.",
      "Penicillin blocks transpeptidation (PBP cross-linking).",
      "Vancomycin binds D-Ala-D-Ala terminus (blocks substrate).",
      "Lysozyme hydrolyses NAG-NAM bond (in tears/saliva).",
      "Protoplast (Gram+); spheroplast (Gram− retaining outer membrane).",
      "Acid-fast (Mycobacterium) — mycolic acid; Ziehl–Neelsen stain.",
    ],
  },

  // ============================================================
  // mb-m2-t8: Outer Membrane (Gram-Negative)
  // ============================================================
  {
    id: "mb-m2-t8",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Outer Membrane (Gram-Negative)",
    slug: "outer-membrane",
    readingTime: 7,
    summary:
      "Asymmetric bilayer of Gram-negative outer membrane; LPS structure (O-antigen, core, lipid A); porins; periplasm; endotoxin activity.",
    gateTags: ["Outer membrane"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "The outer membrane (OM) is a second lipid bilayer found only in Gram-negative bacteria, external to the thin peptidoglycan layer. It is an asymmetric bilayer: the inner leaflet contains phospholipids (like the cytoplasmic membrane), but the outer leaflet contains lipopolysaccharide (LPS) — unique to Gram-negatives. The OM acts as a permeability barrier (especially against hydrophobic compounds and bile salts) and is the location of the endotoxin lipid A, responsible for Gram-negative septic shock.",
      },
      {
        type: "definition",
        term: "Outer Membrane",
        text: "The second (outer) lipid bilayer of Gram-negative bacteria, lying outside the thin peptidoglycan layer; outer leaflet composed of lipopolysaccharide (LPS), inner leaflet of phospholipid; contains porins and is linked to peptidoglycan by Braun's lipoprotein.",
      },
      {
        type: "h2",
        text: "Structure of the Outer Membrane",
        id: "structure",
      },
      {
        type: "ul",
        items: [
          "Asymmetric bilayer (≈7 nm thick).",
          "Inner leaflet — phosphatidylethanolamine (PE), phosphatidylglycerol (PG), cardiolipin.",
          "Outer leaflet — Lipopolysaccharide (LPS) — the defining feature.",
          "Outer membrane proteins (OMPs) — porins, OmpA, receptors.",
          "Braun's lipoprotein — covalently links OM to peptidoglycan (~1/3 of OM proteins in E. coli).",
          "Bayer's patches — zones of fusion between OM and cytoplasmic membrane (sites of export).",
        ],
      },
      {
        type: "h2",
        text: "Lipopolysaccharide (LPS) — Three Components",
        id: "lps",
      },
      {
        type: "p",
        text: "LPS is a large amphipathic molecule inserted in the outer leaflet of the OM. It has three covalently-linked regions:",
      },
      {
        type: "table",
        headers: ["Region", "Composition", "Function / Notes"],
        rows: [
          ["Lipid A (endotoxin)", "Phosphorylated glucosamine disaccharide + 6 fatty acyl chains (C12–C16)", "Anchors LPS in membrane; recognised by TLR4/MD2; triggers TNF-α, IL-1 release → septic shock"],
          ["Core polysaccharide", "KDO (3-deoxy-D-manno-oct-2-ulosonic acid), heptoses, hexoses, phosphate", "Less variable than O-antigen; KDO is unique to LPS"],
          ["O-antigen (O-specific side chain)", "Repeating oligosaccharide units (3–5 sugars), strain-variable", "Basis of serotyping (e.g. E. coli O157); antigenic; smooth vs rough colonies"],
        ],
        caption: "Table 1 — Three regions of LPS",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Lipid A is the endotoxin — released on lysis of Gram-negative cells. It binds to TLR4/MD-2/CD14 receptor complex on macrophages → triggers massive release of pro-inflammatory cytokines (TNF-α, IL-1, IL-6) → fever, hypotension, septic shock, DIC, multi-organ failure. Lethal dose in humans ~1 ng/kg.",
      },
      {
        type: "h2",
        text: "Porins",
        id: "porins",
      },
      {
        type: "ul",
        items: [
          "Trimeric β-barrel proteins forming water-filled channels through OM.",
          "General porins (OmpF, OmpC in E. coli) — passive diffusion of hydrophilic solutes <600 Da (sugars, amino acids, ions).",
          "Specific porins — bind and transport specific substrates (e.g. LamB for maltose, Tsx for nucleosides).",
          "Regulated by environmental osmolarity (OmpC in high-osmolarity; OmpF in low-osmolarity).",
          "Exclusion limit ~600 Da — excludes large antibiotics (e.g. vancomycin 1449 Da) → intrinsic resistance of Gram-negatives to vancomycin.",
        ],
      },
      {
        type: "h2",
        text: "Periplasm",
        id: "periplasm",
      },
      {
        type: "p",
        text: "The periplasm is the gel-like compartment between the cytoplasmic membrane and the OM (in Gram-negatives) — about 20–40% of cell volume. It is a oxidising environment containing:",
      },
      {
        type: "ul",
        items: [
          "Binding proteins — initial capture of sugars, amino acids, ions for ABC transporters.",
          "Hydrolytic enzymes — alkaline phosphatase, nucleases, proteases.",
          "Detoxifying enzymes — β-lactamases (degrade penicillin!), aminoglycoside-modifying enzymes.",
          "Periplasmic chaperones — SurA, Skp, FkpA; help fold outer membrane proteins.",
          "Osmoregulated porins — OmpC/OmpF.",
          "Enzymes for peptidoglycan synthesis.",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Outer membrane is Gram-negative only; (2) LPS = lipid A (endotoxin) + core + O-antigen; (3) Lipid A triggers TLR4/MD-2 — septic shock; (4) O-antigen is the basis of serotyping (e.g. E. coli O157:H7 — O157 = O-antigen, H7 = flagellar); (5) Porins exclude molecules >600 Da — explains intrinsic resistance to vancomycin; (6) β-lactamases are periplasmic.",
      },
      {
        type: "h2",
        text: "Endotoxin Detection — LAL Test",
        id: "lal",
      },
      {
        type: "ul",
        items: [
          "Limulus Amebocyte Lysate (LAL) test — uses lysate of amebocytes (blood cells) of horseshoe crab (Limulus polyphemus).",
          "Lipid A triggers gelation/clotting of LAL via Factor C → Factor B → proclotting enzyme → coagulogen → coagulin.",
          "Detects picogram levels of endotoxin — pharmacopoeial standard for injectable drugs, water for injection, medical devices.",
          "Replaced rabbit pyrogen test.",
        ],
      },
      {
        type: "h2",
        text: "OM-Disrupting Agents",
        id: "disrupters",
      },
      {
        type: "table",
        headers: ["Agent", "Mechanism", "Consequence"],
        rows: [
          ["EDTA (chelator)", "Removes Mg²⁺/Ca²⁺ stabilising LPS", "OM destabilised → releases LPS, increases permeability"],
          ["Polymyxin B / colistin", "Cationic cyclic peptide binds lipid A", "Pore formation, membrane disruption"],
          ["Bile salts / detergents", "Disrupt lipid bilayer", "Lysis of Gram-negatives"],
          ["Tris-EDTA", "Combined membrane permeabilisation", "Used in lab for spheroplasting"],
        ],
        caption: "Table 2 — Outer-membrane-targeting agents",
      },
      {
        type: "h2",
        text: "Smooth vs Rough LPS",
        id: "smooth-rough",
      },
      {
        type: "ul",
        items: [
          "Smooth (S) form — complete LPS with O-antigen; virulent (e.g. wild-type Salmonella).",
          "Rough (R) form — lacks O-antigen (mutation in core synthesis); avirulent; colonies appear rough.",
          "Re (deep rough) — only lipid A + KDO; most sensitive to complement and hydrophobic drugs.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — E. coli O157:H7",
        text: "The serotype designation O157:H7 indicates: O157 = the 157th variant of the O-antigen (somatic, LPS-borne); H7 = the 7th flagellar (H) antigen type. Thus both LPS O-antigen and flagellin are antigenic markers used for serotyping. E. coli O157:H7 is the enterohaemorrhagic strain (shiga toxin) responsible for food-borne outbreaks from undercooked beef.",
      },
      {
        type: "h2",
        text: "Functions Summary",
        id: "functions",
      },
      {
        type: "ul",
        items: [
          "Permeability barrier — excludes hydrophobic compounds (bile salts, antibiotics).",
          "Porin channels allow entry of small hydrophilic nutrients.",
          "Anchor for surface structures (pili, capsule).",
          "Site of LPS — endotoxin and serotype marker.",
          "Houses periplasm — hydrolytic enzymes, β-lactamases.",
          "Maintenance of cell envelope integrity (Braun's lipoprotein).",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Why Gram-negative bacteria are intrinsically resistant to vancomycin: vancomycin is a large (1 449 Da) glycopeptide that cannot pass through porin channels (cut-off ~600 Da). Gram-positive bacteria lack OM → vancomycin reaches peptidoglycan → effective.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Outer membrane (OM) — Gram-negative only; asymmetric bilayer.",
          "LPS = Lipid A (endotoxin) + core polysaccharide + O-antigen.",
          "Lipid A binds TLR4/MD-2 → septic shock.",
          "Porins (OmpF/OmpC) allow passage of molecules <600 Da.",
          "Braun's lipoprotein links OM to peptidoglycan.",
          "Periplasm contains binding proteins, hydrolytic enzymes, β-lactamases.",
          "LAL test detects endotoxin (Limulus amebocyte lysate).",
        ],
      },
    ],
    formulas: [
      {
        name: "LPS structure",
        expression: "LPS = Lipid A + Core polysaccharide + O-antigen",
        description: "Three covalently-linked regions of LPS.",
      },
      {
        name: "Porin exclusion limit",
        expression: "MW cutoff ≈ 600 Da",
        description: "Molecules larger than ~600 Da excluded → vancomycin (1449 Da) blocked.",
      },
      {
        name: "Braun's lipoprotein linkage",
        expression: "Lipoprotein–PG (covalent) ↔ OM",
        description: "Tether between outer membrane and peptidoglycan.",
      },
      {
        name: "Endotoxin detection (LAL)",
        expression: "Endotoxin (lipid A) + LAL → gel/clot",
        description: "Detection limit: pg/mL — pharmacopoeial standard.",
      },
    ],
    quickPoints: [
      "Outer membrane = Gram-negative only; asymmetric bilayer.",
      "LPS = Lipid A (endotoxin) + Core + O-antigen.",
      "Lipid A → TLR4/MD-2 → septic shock (TNF-α, IL-1).",
      "O-antigen = serotype basis (e.g. E. coli O157:H7).",
      "KDO (3-deoxy-D-manno-oct-2-ulosonic acid) — unique to LPS core.",
      "Porin exclusion limit ~600 Da → vancomycin excluded.",
      "Periplasm contains β-lactamases (penicillin-degrading).",
      "LAL test (Limulus) — gold standard endotoxin detection.",
    ],
  },

  // ============================================================
  // mb-m2-t9: Glycocalyx
  // ============================================================
  {
    id: "mb-m2-t9",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Glycocalyx",
    slug: "glycocalyx",
    readingTime: 6,
    summary:
      "Capsule vs slime layer, composition (polysaccharides, polypeptides), functions — adherence, protection, virulence, biofilm formation.",
    gateTags: ["Glycocalyx"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "The glycocalyx is the outermost layer of many cells — a polysaccharide (sometimes polypeptide) coat that surrounds the cell wall. It exists in two forms: the well-organised capsule (firmly attached, structured) and the loosely organised slime layer (diffuse, easily washed off). The glycocalyx is critical for virulence (immune evasion, adhesion), biofilm formation, and protection from desiccation and disinfectants.",
      },
      {
        type: "definition",
        term: "Glycocalyx",
        text: "A viscous, gelatinous layer of polysaccharide (and/or polypeptide) external to the cell wall; organised as capsule (firm, structured) or slime layer (loose, amorphous).",
      },
      {
        type: "h2",
        text: "Capsule vs Slime Layer",
        id: "capsule-vs-slime",
      },
      {
        type: "table",
        headers: ["Feature", "Capsule", "Slime layer"],
        rows: [
          ["Attachment", "Firmly attached to cell wall", "Loosely associated; easily washed off"],
          ["Organisation", "Compact, well-defined, structured", "Diffuse, amorphous"],
          ["Thickness", "0.2–10 μm (often >cell diameter)", "Variable, irregular"],
          ["Visibility", "Distinct halo in negative staining (India ink)", "Often invisible"],
          ["Function", "Anti-phagocytic, antigenic, virulence", "Adhesion to surfaces, biofilms"],
          ["Composition", "Polysaccharide (mostly) or polypeptide (Bacillus anthracis)", "Polysaccharide (mostly)"],
          ["Example", "Streptococcus pneumoniae capsule (virulence)", "Pseudomonas aeruginosa slime in biofilms"],
        ],
        caption: "Table 1 — Capsule vs slime layer",
      },
      {
        type: "h2",
        text: "Composition",
        id: "composition",
      },
      {
        type: "ul",
        items: [
          "Polysaccharide capsule — most common; e.g. hyaluronic acid (Streptococcus pyogenes), glucans (Streptococcus mutans — dental plaque).",
          "Polypeptide capsule — Bacillus anthracis capsule is poly-D-glutamic acid (D-Glu).",
          "Glycoproteins (eukaryotic glycocalyx) — typical of animal cell surfaces (e.g. blood group antigens).",
          "Capsule is often water-rich (95–99% water) → protects against desiccation.",
        ],
      },
      {
        type: "h2",
        text: "Functions of Glycocalyx",
        id: "functions",
      },
      {
        type: "ol",
        items: [
          "Protection from desiccation — high water content maintains hydration.",
          "Anti-phagocytic — prevents complement deposition and macrophage/neutrophil engulfment; main virulence factor of capsulated pathogens.",
          "Adhesion to surfaces — biofilm formation on teeth, medical devices, ship hulls.",
          "Resistance to disinfectants/antibiotics — diffusion barrier; biofilm mode increases resistance 10–1000×.",
          "Nutrient reserve — capsule material can be metabolised under starvation.",
          "Antigenic variability — capsule switching allows immune evasion (e.g. Neisseria meningitidis).",
          "Resistance to bacteriophages — masks receptor sites.",
          "Bacterial recognition — quorum sensing and conjugation cues.",
        ],
        ordered: true,
      },
      {
        type: "h2",
        text: "Capsule & Virulence",
        id: "virulence",
      },
      {
        type: "table",
        headers: ["Pathogen", "Capsule composition", "Disease"],
        rows: [
          ["Streptococcus pneumoniae", "Polysaccharide (>90 serotypes)", "Pneumonia, meningitis"],
          ["Neisseria meningitidis", "Polysaccharide (sialic acid mimic)", "Meningococcal meningitis"],
          ["Haemophilus influenzae type b (Hib)", "Polyribosyl ribitol phosphate (PRP)", "Meningitis (children)"],
          ["Klebsiella pneumoniae", "Polysaccharide", "Pneumonia, UTIs"],
          ["Bacillus anthracis", "Poly-D-glutamate (polypeptide)", "Anthrax"],
          ["Pseudomonas aeruginosa", "Alginate (mucoid strains)", "Cystic fibrosis lung infection"],
          ["Cryptococcus neoformans (fungus)", "Polysaccharide (GXM)", "Cryptococcal meningitis"],
        ],
        caption: "Table 2 — Capsulated pathogens",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Capsule is virulence factor — anti-phagocytic; (2) Capsule is antigenic — basis of vaccines (Hib, pneumococcal); (3) Bacillus anthracis capsule is poly-D-glutamate (polypeptide, not polysaccharide); (4) Streptococcus pneumoniae — Griffith's transformation experiment (1928) used capsule as the transforming factor marker (later Avery 1944 showed DNA was the transforming principle).",
      },
      {
        type: "h2",
        text: "Visualisation & Staining",
        id: "staining",
      },
      {
        type: "ul",
        items: [
          "Negative staining — India ink or nigrosin; capsule appears as clear halo around cell against dark background (capsule excludes dye).",
          "Capsule-specific stains — Maneval's, Anthony's stain.",
          "Quellung reaction — capsule swells in presence of specific anti-capsular antibody (used for S. pneumoniae serotyping).",
          "Slime layers — usually unstainable; detected by ruthenium red (polysaccharide stain) under EM.",
        ],
      },
      {
        type: "h2",
        text: "Biofilm Formation",
        id: "biofilm",
      },
      {
        type: "steps",
        title: "Stages of biofilm formation",
        steps: [
          { label: "1. Initial attachment", detail: "Planktonic cells adhere to a surface via pili, fimbriae, or glycocalyx slime. Reversible at this stage." },
          { label: "2. Irreversible attachment", detail: "Cells produce EPS (extracellular polymeric substance — polysaccharide + protein + DNA) and anchor firmly." },
          { label: "3. Maturation (microcolony)", detail: "Cells divide; biofilm grows in layers with channels for nutrient/O₂ diffusion; quorum sensing coordinates gene expression." },
          { label: "4. Mature biofilm", detail: "Three-dimensional 'mushroom' or 'tower' structures with water channels. Tolerant to antibiotics (10–1000× more than planktonic)." },
          { label: "5. Dispersal", detail: "Some cells detach (secrete enzymes that digest EPS) and seed new biofilm sites." },
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "Biofilms are clinically critical: Pseudomonas aeruginosa in cystic fibrosis lungs; Staphylococcus epidermidis on catheters; dental plaque (Streptococcus mutans); Legionella in cooling towers. Biofilm cells are 10–1000× more resistant to antibiotics than planktonic cells — making infections chronic.",
      },
      {
        type: "h2",
        text: "EPS — Extracellular Polymeric Substance",
        id: "eps",
      },
      {
        type: "ul",
        items: [
          "Composition: polysaccharides (70–95%), proteins, eDNA, lipids.",
          "Functions: structural scaffold, water retention, adsorption of nutrients, protection, exchange of genetic material (horizontal gene transfer).",
          "eDNA — important for structural integrity and HGT (transformation).",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Griffith experiment",
        text: "Griffith (1928) injected mice with: (a) live S-strain (capsulated S. pneumoniae) — mice died; (b) live R-strain (non-capsulated) — mice survived; (c) heat-killed S-strain — survived; (d) heat-killed S + live R — mice died, live S recovered. The 'transforming principle' from dead S converted R into S — Avery, MacLeod & McCarty (1944) later proved the transforming principle is DNA. The capsule (smooth colony morphology) was the visible marker.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Glycocalyx = capsule (firm) or slime layer (loose).",
          "Capsule — anti-phagocytic; main virulence factor.",
          "Bacillus anthracis capsule = poly-D-glutamic acid (polypeptide).",
          "Slime layer — biofilm matrix (EPS).",
          "Capsule visualised by negative staining (India ink).",
          "Biofilm cells 10–1000× more antibiotic-resistant than planktonic cells.",
          "Griffith (1928) used S. pneumoniae capsule as transformation marker.",
        ],
      },
    ],
    formulas: [
      {
        name: "EPS composition",
        expression: "EPS = polysaccharide (70–95%) + proteins + eDNA + lipids",
        description: "Biofilm matrix composition.",
      },
      {
        name: "Capsule water content",
        expression: "Capsule ≈ 95–99% water",
        description: "Hydrated gel protects from desiccation.",
      },
      {
        name: "Biofilm resistance factor",
        expression: "MIC_biofilm = 10–1000 × MIC_planktonic",
        description: "Biofilms tolerate far higher antibiotic concentrations.",
      },
      {
        name: "B. anthracis capsule",
        expression: "Poly-D-glutamic acid (D-Glu)ₙ",
        description: "Polypeptide capsule (unique — most capsules are polysaccharide).",
      },
    ],
    quickPoints: [
      "Glycocalyx = capsule (firm) + slime layer (loose).",
      "Capsule = anti-phagocytic → key virulence factor.",
      "Bacillus anthracis capsule = poly-D-glutamate (polypeptide).",
      "Negative staining (India ink) visualises capsule as clear halo.",
      "Quellung reaction = capsule swelling with anti-capsular Ab.",
      "Slime layer / EPS = biofilm matrix (polysaccharide + protein + eDNA).",
      "Biofilms are 10–1000× more antibiotic-resistant than planktonic cells.",
      "Griffith (1928) used S. pneumoniae capsule as transformation marker.",
    ],
  },

  // ============================================================
  // mb-m2-t10: Antimicrobial Resistance
  // ============================================================
  {
    id: "mb-m2-t10",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Antimicrobial Resistance",
    slug: "antimicrobial-resistance",
    readingTime: 9,
    summary:
      "Intrinsic vs acquired resistance; mechanisms (efflux, modification, target alteration, reduced permeability); β-lactamases; MRSA; MDR/XDR/TDR; AMR genes & their spread.",
    gateTags: ["Antimicrobial resistance"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Antimicrobial resistance (AMR) is the ability of a microorganism to withstand the effects of an antimicrobial that previously inhibited or killed it. AMR is one of the top 10 global health threats (WHO). It arises by two routes — intrinsic (innate property) or acquired (mutation or horizontal gene transfer) — and is selected for by antibiotic misuse in medicine, veterinary practice and agriculture. Mechanisms include enzymatic drug inactivation, target modification, efflux pumps, reduced permeability, and bypass pathways.",
      },
      {
        type: "definition",
        term: "Antimicrobial Resistance (AMR)",
        text: "The capacity of a microbe to survive and replicate in the presence of an antimicrobial agent that previously killed or inhibited it; arises by intrinsic mechanisms or by acquired genetic changes.",
      },
      {
        type: "h2",
        text: "Intrinsic vs Acquired Resistance",
        id: "intrinsic-acquired",
      },
      {
        type: "table",
        headers: ["Property", "Intrinsic", "Acquired"],
        rows: [
          ["Origin", "Chromosomal; species property", "Mutation or horizontal gene transfer (HGT)"],
          ["Heritability", "Stable (all cells of species)", "Spread by conjugation/transduction/transformation"],
          ["Examples", "Gram-negative vancomycin resistance (OM barrier); Mycoplasma penicillin resistance (no cell wall)", "MRSA (mecA gene); NDM-1 (β-lactamase); rifampicin resistance (rpoB mutation)"],
          ["Spread", "Vertical only", "Vertical + horizontal"],
          ["Detection", "Predictable from species ID", "Requires phenotypic/genotypic testing"],
        ],
        caption: "Table 1 — Intrinsic vs acquired resistance",
      },
      {
        type: "h2",
        text: "Mechanisms of Resistance",
        id: "mechanisms",
      },
      {
        type: "h3",
        text: "1. Enzymatic inactivation",
        id: "inactivation",
      },
      {
        type: "ul",
        items: [
          "β-Lactamases — hydrolyse β-lactam ring of penicillins/cephalosporins. Plasmid-encoded (TEM-1, SHV-1) or chromosomal (AmpC in Enterobacter, Pseudomonas). Extended-spectrum β-lactamases (ESBLs) — hydrolyse 3rd-gen cephalosporins. Carbapenemases (KPC, NDM-1, VIM, OXA-48) — last-resort resistance.",
          "Aminoglycoside-modifying enzymes — acetyltransferases (AAC), phosphotransferases (APH), nucleotidyltransferases (ANT).",
          "Chloramphenicol acetyltransferase (CAT).",
          "Erythromycin esterases (ere) and methyltransferases (erm) — the latter methylate 23S rRNA (target modification).",
        ],
      },
      {
        type: "h3",
        text: "2. Target modification",
        id: "target-modification",
      },
      {
        type: "ul",
        items: [
          "MRSA — mecA gene encodes PBP2a (altered penicillin-binding protein) with low affinity for β-lactams.",
          "Vancomycin resistance (VRE) — vanA/vanB operon changes D-Ala-D-Ala to D-Ala-D-Lac in peptidoglycan precursor (vancomycin cannot bind).",
          "Fluoroquinolone resistance — mutations in DNA gyrase (gyrA) and topoisomerase IV (parC).",
          "Rifampicin resistance — mutations in rpoB (RNA polymerase β-subunit).",
          "Linezolid resistance — mutations in 23S rRNA.",
          "Sulphonamide/trimethoprim resistance — altered DHPS/DHFR enzymes.",
        ],
      },
      {
        type: "h3",
        text: "3. Efflux pumps",
        id: "efflux",
      },
      {
        type: "table",
        headers: ["Family", "Example", "Substrates", "Energy"],
        rows: [
          ["MFS", "TetA, Bmr", "Tetracycline, fluoroquinolones", "H⁺ antiport"],
          ["RND", "AcrAB-TolC (Gram−)", "Multiple drugs, dyes, detergents", "H⁺ antiport"],
          ["MATE", "NorM", "Fluoroquinolones", "Na⁺/H⁺ antiport"],
          ["SMR", "Smr, EmrE", "Quaternary ammonium compounds", "H⁺ antiport"],
          ["ABC", "LmrA", "Multiple drugs", "ATP hydrolysis"],
          ["MATE-like PACE", "Acel", "Disinfectants (chlorhexidine)", "H⁺ antiport"],
        ],
        caption: "Table 2 — Major efflux pump families",
      },
      {
        type: "h3",
        text: "4. Reduced permeability",
        id: "permeability",
      },
      {
        type: "ul",
        items: [
          "Loss/alteration of porins — OmpF/OmpC down-regulation excludes β-lactams, fluoroquinolones.",
          "Outer membrane changes in Pseudomonas aeruginosa, Acinetobacter baumannii.",
          "Capsule / biofilm matrix — physical barrier reducing antibiotic penetration.",
        ],
      },
      {
        type: "h3",
        text: "5. Bypass / target protection",
        id: "bypass",
      },
      {
        type: "ul",
        items: [
          "Alternative target enzymes — e.g. altered DHFR (dihydrofolate reductase) for trimethoprim resistance.",
          "Target protection proteins — Tet(M), Tet(O) displace tetracycline from ribosome.",
          "Metabolic bypass — e.g. PABA overproduction to outcompete sulphonamides.",
        ],
      },
      {
        type: "h2",
        text: "β-Lactamases & ESBLs",
        id: "beta-lactamases",
      },
      {
        type: "table",
        headers: ["Class", "Substrate", "Example / Gene", "Inhibited by clavulanate?"],
        rows: [
          ["A (serine)", "Penicillins, some cephalosporins", "TEM-1, SHV-1, CTX-M (ESBL), KPC", "Yes (except KPC)"],
          ["B (metallo-)", "Carbapenems, all β-lactams except monobactams", "NDM-1, VIM, IMP", "No (requires EDTA/tazobactam none)"],
          ["C (serine, AmpC)", "Cephalosporins, penicillins", "AmpC (chromosomal in Enterobacter)", "No"],
          ["D (serine, oxacillinase)", "Oxacillin, cloxacillin", "OXA-48", "Variable"],
        ],
        caption: "Table 3 — Ambler classification of β-lactamases",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) β-lactamases hydrolyse the β-lactam ring; (2) ESBLs (e.g. CTX-M) hydrolyse 3rd-gen cephalosporins (but inhibited by clavulanate); (3) AmpC is chromosomal in Enterobacter, Pseudomonas (not inhibited by clavulanate); (4) NDM-1 (New Delhi metallo-β-lactamase, Class B) — plasmid-borne, carbapenemase, zinc-dependent, first reported 2008.",
      },
      {
        type: "h2",
        text: "Resistance Classification",
        id: "mdr-xdr",
      },
      {
        type: "table",
        headers: ["Term", "Definition"],
        rows: [
          ["MDR (multi-drug resistant)", "Resistant to ≥1 agent in ≥3 antimicrobial categories"],
          ["XDR (extensively drug-resistant)", "Resistant to ≥1 agent in all but ≤2 categories"],
          ["TDR / PDR (totally/pan-drug-resistant)", "Resistant to all agents in all categories"],
          ["MRSA (methicillin-resistant S. aureus)", "Resistant to all β-lactams via mecA (PBP2a)"],
          ["VRE (vancomycin-resistant Enterococcus)", "vanA/vanB → D-Ala-D-Lac"],
          ["MDR-TB", "Resistant to rifampicin + isoniazid (and others)"],
          ["XDR-TB", "MDR-TB + any fluoroquinolone + one injectable (amikacin/kanamycin/capreomycin)"],
        ],
        caption: "Table 4 — Resistance categories (WHO / ECDC)",
      },
      {
        type: "h2",
        text: "Spread of Resistance Genes",
        id: "spread",
      },
      {
        type: "ul",
        items: [
          "Conjugation — plasmid transfer via sex pilus (e.g. R plasmids); major route.",
          "Transduction — bacteriophage-mediated transfer.",
          "Transformation — uptake of free DNA from environment.",
          "Transposons / integrons — mobile genetic elements carrying resistance cassettes (e.g. Tn5253, intI1).",
          "Gene cassettes — captured by integrons (integrase IntI1), accumulate multiple resistance genes.",
        ],
      },
      {
        type: "h2",
        text: "Combating AMR",
        id: "combat",
      },
      {
        type: "ul",
        items: [
          "Antibiotic stewardship — judicious use; correct dose/duration; restrict broad-spectrum agents.",
          "Combination therapy — e.g. amoxicillin + clavulanate (β-lactamase inhibitor); rifampicin + isoniazid + pyrazinamide + ethambutol (RIPE) for TB.",
          "Infection control — hand hygiene, isolation, environmental cleaning.",
          "Surveillance — WHO GLASS network.",
          "New drugs — ceftaroline (active against MRSA), ceftazidime-avibactam (KPC inhibitor), meropenem-vaborbactam.",
          "Phage therapy, antimicrobial peptides, CRISPR-based antimicrobials — emerging.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — MRSA mechanism",
        text: "Methicillin-resistant Staphylococcus aureus (MRSA) carries the mecA gene (often on SCCmec cassette, acquired by horizontal gene transfer). mecA encodes PBP2a (penicillin-binding protein 2a), an altered transpeptidase with very low affinity for all β-lactams. As a result, β-lactams cannot inhibit cell wall synthesis → MRSA is resistant to all penicillins, cephalosporins (except ceftaroline — 5th gen, binds PBP2a), and carbapenems. Treatment: vancomycin, linezolid, daptomycin.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "The WHO has listed 'ESKAPE' pathogens as the most critical AMR threat: Enterococcus faecium (VRE), Staphylococcus aureus (MRSA), Klebsiella pneumoniae (ESBL, carbapenemase), Acinetobacter baumannii (carbapenem-resistant), Pseudomonas aeruginosa (MDR), Enterobacter spp. (AmpC, carbapenemase).",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Intrinsic = chromosomal/innate; acquired = mutation or HGT.",
          "Mechanisms: (1) enzymatic inactivation, (2) target modification, (3) efflux, (4) reduced permeability, (5) bypass.",
          "β-Lactamases hydrolyse β-lactam ring; ESBLs (CTX-M) destroy 3rd-gen cephalosporins.",
          "NDM-1 — metallo-β-lactamase (Class B), carbapenemase, plasmid-borne.",
          "MRSA — mecA → PBP2a (low affinity for β-lactams).",
          "VRE — vanA/vanB → D-Ala-D-Lac (vancomycin cannot bind).",
          "ESKAPE pathogens are the priority AMR threats (WHO).",
        ],
      },
    ],
    formulas: [
      {
        name: "MIC definition",
        expression: "MIC = minimum inhibitory concentration (mg/L)",
        description: "Lowest antibiotic concentration that prevents visible growth.",
      },
      {
        name: "MBC",
        expression: "MBC = minimum bactericidal concentration (≥ MIC)",
        description: "Lowest concentration killing ≥99.9% of inoculum.",
      },
      {
        name: "Disc diffusion (Kirby–Bauer)",
        expression: "Zone diameter → interpret as S / I / R per CLSI breakpoints",
        description: "Standard agar disc diffusion method.",
      },
      {
        name: "β-Lactamase reaction",
        expression: "β-Lactam ring + H₂O → β-Lactamase → inactive open ring",
        description: "Hydrolysis inactivates penicillin/cephalosporin.",
      },
      {
        name: "MRSA resistance",
        expression: "mecA → PBP2a (low affinity for β-lactams)",
        description: "Altered target → β-lactam resistance.",
      },
      {
        name: "VRE resistance",
        expression: "D-Ala–D-Ala → D-Ala–D-Lac (vanA/vanB)",
        description: "Vancomycin cannot bind altered substrate.",
      },
    ],
    quickPoints: [
      "Intrinsic = chromosomal; acquired = mutation or HGT (conjugation/transduction/transformation).",
      "5 mechanisms: enzymatic inactivation, target modification, efflux, reduced permeability, bypass.",
      "β-lactamases hydrolyse β-lactam ring; ESBLs (CTX-M) destroy 3rd-gen cephalosporins.",
      "NDM-1 = Class B metallo-β-lactamase, carbapenemase, plasmid-borne, Zn-dependent.",
      "MRSA = mecA → PBP2a (altered target, low β-lactam affinity).",
      "VRE = vanA/vanB → D-Ala-D-Lac in peptidoglycan (vancomycin cannot bind).",
      "Aminoglycoside resistance = AAC/APH/ANT modifying enzymes.",
      "ESKAPE: Enterococcus, Staph aureus, Klebsiella, Acinetobacter, Pseudomonas, Enterobacter.",
    ],
  },

  // ============================================================
  // mb-m2-t11: Quorum Sensing
  // ============================================================
  {
    id: "mb-m2-t11",
    moduleId: "mb-m2",
    subjectId: "microbiology",
    title: "Quorum Sensing",
    slug: "quorum-sensing",
    readingTime: 8,
    summary:
      "Quorum sensing principle, autoinducers (AHL, AI-2, AIP), LuxI/LuxR system, biofilm formation, virulence regulation, applications in medicine and environment.",
    gateTags: ["Quorum sensing"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Quorum sensing (QS) is the bacterial communication system that allows cells to coordinate gene expression in a population-density-dependent manner. Each cell secretes a small signalling molecule (autoinducer); at low density, the signal diffuses away; above a threshold ('quorum'), the accumulated signal binds intracellular receptors and triggers coordinated expression of target genes (virulence, biofilm, bioluminescence, antibiotic production). Discovered in Vibrio fischeri (marine bioluminescence), QS is now known to control many environmentally and clinically important behaviours.",
      },
      {
        type: "definition",
        term: "Quorum Sensing",
        text: "A cell–cell communication mechanism in bacteria that regulates gene expression in response to population density, via secretion and detection of small diffusible signalling molecules called autoinducers.",
      },
      {
        type: "h2",
        text: "Key Components of QS",
        id: "components",
      },
      {
        type: "ul",
        items: [
          "Autoinducer (AI) — the signalling molecule, secreted and detected by cells.",
          "Synthase enzyme — produces the AI (e.g. LuxI, LuxS, AgrD).",
          "Receptor / regulator — binds AI and modulates gene expression (e.g. LuxR, AgrA).",
          "Target gene promoter — to which the AI-receptor complex binds.",
          "Autoinduction loop — AI binding → more AI synthase → rapidly escalating signal (positive feedback).",
        ],
      },
      {
        type: "h2",
        text: "Three Major QS Systems",
        id: "systems",
      },
      {
        type: "table",
        headers: ["System", "Autoinducer", "Synthase", "Receptor", "Bacteria"],
        rows: [
          ["LuxI/LuxR (AHL)", "Acyl-homoserine lactone (AHL)", "LuxI", "LuxR (cytoplasmic)", "Gram-negatives (Vibrio fischeri, Pseudomonas)"],
          ["AI-2 (LuxS)", "Furanosyl borate diester (AI-2)", "LuxS", "LuxP/Q (membrane)", "Both Gram+ and Gram− (interspecies)"],
          ["Agr (oligopeptide)", "Autoinducing peptide (AIP)", "AgrD → AgrB → AgrC", "AgrC/AgrA (two-component)", "Gram-positives (Staphylococcus aureus)"],
        ],
        caption: "Table 1 — Three major quorum sensing systems",
      },
      {
        type: "h3",
        text: "LuxI/LuxR — model AHL system",
        id: "luxir",
      },
      {
        type: "ul",
        items: [
          "LuxI — synthesises AHL (acyl-homoserine lactone) from S-adenosylmethionine (SAM) and acyl-ACP.",
          "AHL diffuses freely across membranes — no transporter needed.",
          "LuxR — cytoplasmic receptor; at high AHL concentration, LuxR-AHL complex binds target DNA → activates transcription.",
          "Targets: bioluminescence (luxCDABE operon) in Vibrio fischeri.",
          "Different bacterial species use AHLs with different acyl chain lengths → species-specific languages.",
        ],
      },
      {
        type: "h3",
        text: "AI-2 — interspecies signal",
        id: "ai2",
      },
      {
        type: "ul",
        items: [
          "LuxS synthesises AI-2 (4,5-dihydroxy-2,3-pentanedione, DPD → cyclic furanosyl borate diester).",
          "Found in both Gram+ and Gram− — 'universal' bacterial language.",
          "Detected by LuxP (periplasmic binding protein) and LuxQ (sensor kinase) in Vibrionaceae; LsrB in Enterobacteriaceae.",
          "Allows mixed-species communities to coordinate behaviour.",
        ],
      },
      {
        type: "h3",
        text: "Agr system (Staphylococcus aureus)",
        id: "agr",
      },
      {
        type: "ul",
        items: [
          "AgrD precursor peptide → processed and exported by AgrB → secreted AIP (cyclic thiolactone).",
          "AIP detected by AgrC (sensor kinase) → AgrA (response regulator) → RNAIII.",
          "RNAIII — non-coding RNA; activates virulence genes (toxins, proteases, haemolysins) and represses adhesion factors.",
          "Switch from adhesive (biofilm) to invasive (planktonic, toxin-producing) phenotype.",
        ],
      },
      {
        type: "h2",
        text: "Functions Controlled by QS",
        id: "functions",
      },
      {
        type: "ol",
        items: [
          "Bioluminescence — Vibrio fischeri in squid light organ; only lights up at high cell density (luxCDABE).",
          "Virulence factor expression — Pseudomonas aeruginosa (elastase, pyocyanin, toxins); S. aureus (TSST-1, α-haemolysin).",
          "Biofilm formation & maturation — P. aeruginosa, S. mutans (dental plaque).",
          "Antibiotic production — Streptomyces (streptomycin); Erwinia (carbapenem).",
          "Conjugation — Ti plasmid transfer in Agrobacterium tumefaciens (tra genes, regulated by TraI/TraR AHL system).",
          "Sporulation — Bacillus, Clostridium (Peptide-based Phr-Rap systems).",
          "Competence — Streptococcus pneumoniae (ComCDE; ComX).",
          "Motility / swarming — Proteus mirabilis, Serratia.",
        ],
        ordered: true,
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) AHL (acyl-homoserine lactone) is the autoinducer for Gram-negatives (LuxI/LuxR); (2) AI-2 is universal — for interspecies communication; (3) AIP (oligopeptide) is Gram-positive signal (Agr system); (4) Model organism: Vibrio fischeri (bioluminescence); (5) QS coordinates biofilm maturation and virulence — key targets for anti-virulence drugs.",
      },
      {
        type: "h2",
        text: "Quorum Quenching (QQ)",
        id: "qq",
      },
      {
        type: "p",
        text: "Quorum quenching is the disruption of QS signalling — a promising anti-virulence strategy that does NOT kill bacteria (and so exerts less selective pressure for resistance).",
      },
      {
        type: "ul",
        items: [
          "Enzymatic degradation of AIs — AHL lactonases (AiiA from Bacillus), AHL acylases, lactonases.",
          "Receptor competition — synthetic AHL analogues that bind LuxR without activating.",
          "Inhibition of AI synthesis — LuxS inhibitors.",
          "Natural QQ compounds — garlic extract, patulin, furanones (Delisea pulchra marine alga).",
        ],
      },
      {
        type: "h2",
        text: "QS in Environmental Engineering",
        id: "environment",
      },
      {
        type: "ul",
        items: [
          "Wastewater biofilm formation — QS regulates EPS production and granule formation in aerobic granular sludge.",
          "Corrosion control — sulphate-reducing bacteria biofilms on steel pipelines are QS-regulated; QQ reduces corrosion.",
          "Membrane biofouling — QQ applied to MBR (membrane bioreactor) reduces fouling.",
          "Bioremediation — QS may regulate catabolic gene expression in degraders (e.g. Pseudomonas putida on phenol).",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Vibrio fischeri bioluminescence",
        text: "V. fischeri lives symbiotically in the light organ of the Hawaiian bobtail squid (Euprymna scolopes). At low cell density (free-living), little AHL is produced; luxCDABE (luciferase) is not expressed — no light. Inside the squid light organ (high cell density >10⁹ cells/mL), AHL accumulates, binds LuxR, and the luxICDABEG operon is activated → light. The light provides counter-illumination camouflage for the squid at night. This was the first QS system characterised (Nealson, Eberhard, Hastings 1970s).",
      },
      {
        type: "callout",
        variant: "tip",
        text: "QS represents a paradigm shift from 'kill the bacteria' (antibiotics) to 'silence the bacteria' (anti-virulence). Because QS inhibitors don't kill bacteria directly, they may exert less selective pressure for resistance — a strategy increasingly relevant given AMR.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Quorum sensing = density-dependent gene regulation via secreted autoinducers.",
          "AHL (LuxI/LuxR) — Gram-negatives; AIP (Agr) — Gram-positives; AI-2 (LuxS) — universal interspecies.",
          "Model: Vibrio fischeri bioluminescence in squid.",
          "QS controls biofilm maturation, virulence, conjugation, sporulation, antibiotic production.",
          "Pseudomonas aeruginosa uses LasI/LasR (3-oxo-C12-HSL) and RhlI/RhlR (C4-HSL) for virulence.",
          "Quorum quenching (QQ) = anti-virulence strategy; less selective pressure for resistance.",
          "QQ applied to MBRs reduces membrane biofouling.",
        ],
      },
    ],
    formulas: [
      {
        name: "AHL synthesis",
        expression: "SAM + acyl-ACP → AHL + holo-ACP + MTA (LuxI)",
        description: "Acyl-homoserine lactone biosynthesis.",
      },
      {
        name: "AI-2 synthesis",
        expression: "S-ribosylhomocysteine → homocysteine + AI-2 (LuxS)",
        description: "LuxS-catalysed AI-2 production.",
      },
      {
        name: "Quorum threshold",
        expression: "When [AI]_local ≥ threshold → receptor activation → gene expression",
        description: "Population-density threshold principle.",
      },
      {
        name: "Autoinduction feedback",
        expression: "AI binds LuxR → luxI ↑ → more AI → signal amplifies",
        description: "Positive feedback loop.",
      },
    ],
    quickPoints: [
      "QS = density-dependent bacterial communication via autoinducers.",
      "AHL (LuxI/LuxR) = Gram-negatives; AIP (Agr) = Gram-positives; AI-2 (LuxS) = universal.",
      "Model organism: Vibrio fischeri (squid light organ).",
      "LuxI = AHL synthase; LuxR = AHL-binding transcriptional regulator.",
      "Pseudomonas aeruginosa: LasIR (3-oxo-C12-HSL) + RhlIR (C4-HSL) regulate virulence.",
      "S. aureus Agr system switches adhesive → invasive phenotype via RNAIII.",
      "Quorum quenching (QQ) = anti-virulence strategy; less resistance pressure.",
      "QQ applied to MBRs / pipelines reduces biofouling & MIC (microbially-influenced corrosion).",
    ],
  },
];
