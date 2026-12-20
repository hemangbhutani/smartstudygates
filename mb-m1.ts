import type { Topic } from "@/lib/types";

export const mbM1: Topic[] = [
  // ============================================================
  // mb-m1-t1: Characteristics of Diverse Microbial Groups
  // ============================================================
  {
    id: "mb-m1-t1",
    moduleId: "mb-m1",
    subjectId: "microbiology",
    title: "Characteristics of Diverse Microbial Groups",
    slug: "microbial-groups-characteristics",
    readingTime: 11,
    summary:
      "Bacteria, archaea, fungi, protozoa, algae & viruses — morphology, physiology, reproduction & ecological roles in environmental systems.",
    gateTags: ["Characteristics of diverse groups of microorganisms"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Microorganisms are the most abundant and metabolically diverse life forms on Earth. They span three domains — Bacteria, Archaea and Eukarya — and include acellular entities such as viruses. In environmental engineering, microorganisms drive critical processes such as wastewater treatment, bioremediation, nutrient cycling, and fermentation. Understanding their distinguishing characteristics is essential for designing and operating any biological treatment system.",
      },
      {
        type: "p",
        text: "A microorganism is generally defined as a living entity that is microscopic (typically <1 mm) and unicellular or acellular. Microbes may be prokaryotic (Bacteria, Archaea) or eukaryotic (fungi, protozoa, algae). Viruses, viroids and prions are acellular infectious agents that straddle the boundary between living and non-living. The following sections summarise the key groups relevant to GATE Environmental Science.",
      },
      {
        type: "definition",
        term: "Microorganism",
        text: "A microscopic organism, unicellular or acellular, that may be prokaryotic (bacteria, archaea) or eukaryotic (fungi, protozoa, algae); viruses are non-cellular infectious agents.",
      },
      {
        type: "h2",
        text: "Major Microbial Groups",
        id: "groups",
      },
      {
        type: "table",
        headers: ["Group", "Cell type", "Size", "Cell wall", "Key feature"],
        rows: [
          ["Bacteria", "Prokaryote", "0.5–5 μm", "Peptidoglycan", "70S ribosomes; circular dsDNA"],
          ["Archaea", "Prokaryote", "0.5–5 μm", "Pseudopeptidoglycan / protein", "Ether-linked membrane lipids; extremophiles"],
          ["Fungi", "Eukaryote", "5–50 μm (yeast), >mm (mould)", "Chitin", "Heterotrophic; absorptive nutrition"],
          ["Protozoa", "Eukaryote", "2–1000 μm", "Absent (pellicle)", "Motile; phagotrophic; e.g. amoeba"],
          ["Algae", "Eukaryote", "1 μm – metres", "Cellulose / silica", "Photosynthetic; CO₂ fixers"],
          ["Viruses", "Acellular", "20–300 nm", "Absent (capsid)", "Obligate intracellular parasite"],
        ],
        caption: "Table 1 — Major microbial groups and their distinguishing features",
      },
      {
        type: "h3",
        text: "Bacteria",
        id: "bacteria",
      },
      {
        type: "ul",
        items: [
          "Prokaryotic, unicellular, reproduce asexually by binary fission.",
          "Cell wall contains peptidoglycan (murein); Gram stain divides them into Gram-positive and Gram-negative.",
          "Shapes: cocci (spherical), bacilli (rod), spirilla (spiral), vibrios (comma), spirochetes.",
          "Metabolically diverse: phototrophs, chemoautotrophs, heterotrophs; aerobic, anaerobic, facultative.",
          "Examples in environmental engineering: Nitrosomonas, Nitrobacter (nitrification), Pseudomonas (biodegradation), Methanosarcina (methanogenesis), Escherichia coli (indicator).",
        ],
      },
      {
        type: "h3",
        text: "Archaea",
        id: "archaea",
      },
      {
        type: "ul",
        items: [
          "Prokaryotic but distinct from bacteria: membrane lipids are ether-linked (not ester-linked) and branched (isoprenoid); cell wall lacks peptidoglycan.",
          "Ribosomes are 70S but biochemically closer to eukaryotic ribosomes.",
          "Three major groups: methanogens (anaerobic CH₄ producers), halophiles (salt-loving), thermophiles (heat-loving).",
          "Methanogens (e.g. Methanobacterium, Methanosarcina) are critical to anaerobic digesters producing biogas.",
          "Not known to cause human disease — important distinction from bacteria.",
        ],
      },
      {
        type: "h3",
        text: "Fungi",
        id: "fungi",
      },
      {
        type: "ul",
        items: [
          "Eukaryotic, heterotrophic (osmotrophic — absorb dissolved nutrients), cell wall of chitin.",
          "Two morphological forms: yeasts (unicellular) and moulds (filamentous hyphae forming mycelium).",
          "Reproduce by spores (asexual and/or sexual); tolerant of low pH and low moisture.",
          "Decompose complex polymers (cellulose, lignin) — important in composting and in treatment of acidic/low-pH wastewaters.",
          "Examples: Aspergillus, Penicillium, Trichoderma, white-rot fungi (Phanerochaete chrysosporium — degrades lignin & xenobiotics).",
        ],
      },
      {
        type: "h3",
        text: "Protozoa",
        id: "protozoa",
      },
      {
        type: "ul",
        items: [
          "Unicellular eukaryotes, lacking a cell wall; motile by cilia, flagella or pseudopodia.",
          "Predominantly heterotrophic, phagotrophic — they prey on bacteria.",
          "Ecological role in activated sludge: graze on suspended bacteria, reducing turbidity and effluent BOD.",
          "Major groups: amoebae (Sarcodina), flagellates (Mastigophora), ciliates (Ciliophora — e.g. Paramecium, Vorticella), sporozoans (Apicomplexa — e.g. Plasmodium).",
          "Indicator of sludge age and process health — ciliates dominate a healthy, well-operated activated sludge plant.",
        ],
      },
      {
        type: "h3",
        text: "Algae",
        id: "algae",
      },
      {
        type: "ul",
        items: [
          "Photosynthetic eukaryotes (with exception of cyanobacteria, which are prokaryotic).",
          "Cell wall of cellulose (often with silica, as in diatoms, or calcium carbonate, as in coccolithophores).",
          "Range from unicellular (Chlorella, diatoms) to multicellular (kelp).",
          "Generate O₂ during daylight; consume O₂ at night — important in oxidation ponds.",
          "Excessive growth → eutrophication (algal blooms; red tides caused by dinoflagellates).",
        ],
      },
      {
        type: "h3",
        text: "Viruses",
        id: "viruses",
      },
      {
        type: "ul",
        items: [
          "Acellular infectious agents — nucleic acid (DNA or RNA, single- or double-stranded) enclosed in a protein capsid; some have a lipid envelope.",
          "Obligate intracellular parasites — cannot reproduce outside a host cell.",
          "Bacteriophages (phages) infect bacteria and are used in phage therapy and as tracers/surrogates.",
          "Important waterborne viruses: Hepatitis A & E, Rotavirus, Norovirus, Poliovirus, Coxsackievirus.",
          "Too small to be retained by ordinary bacterial filters (0.45 μm); require ultrafiltration or specialized adsorption-elution methods.",
        ],
      },
      {
        type: "h2",
        text: "Comparison: Prokaryotes vs Eukaryotes",
        id: "comparison",
      },
      {
        type: "table",
        headers: ["Feature", "Prokaryotes (Bacteria, Archaea)", "Eukaryotes (Fungi, Protozoa, Algae)"],
        rows: [
          ["Nucleus", "Absent (nucleoid region)", "True, membrane-bound nucleus"],
          ["Membrane organelles", "Absent", "Present (mitochondria, ER, Golgi)"],
          ["Ribosome", "70S (30S + 50S)", "80S (40S + 60S); organelle ribosomes 70S"],
          ["DNA", "Single circular chromosome", "Multiple linear chromosomes"],
          ["Cell wall", "Peptidoglycan / pseudopeptidoglycan", "Chitin / cellulose / absent"],
          ["Reproduction", "Asexual (binary fission)", "Asexual + sexual"],
          ["Size", "0.5–5 μm", "5–100 μm"],
        ],
        caption: "Table 2 — Prokaryotic vs eukaryotic features",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE PYQs repeatedly test: (1) which group has chitin cell wall → Fungi; (2) archaeal membrane ether/ester linkage; (3) which group is the smallest → viruses; (4) which group contains 70S ribosomes in both prokaryotes and eukaryotic organelles (mitochondria/chloroplasts).",
      },
      {
        type: "h2",
        text: "Environmental Significance",
        id: "significance",
      },
      {
        type: "ul",
        items: [
          "Bacteria & archaea carry out nearly all degradation in wastewater treatment and anaerobic digestion.",
          "Fungi decompose lignocellulose and tolerate acidic/heavy-metal-contaminated wastewaters.",
          "Protozoa control bacterial populations and clarify effluent.",
          "Algae fix CO₂ and supply O₂ in oxidation ponds; cyanobacteria fix atmospheric N₂.",
          "Viruses are the most critical target in drinking-water disinfection (chlorine, UV, ozone).",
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
          "Microbes span 3 domains (Bacteria, Archaea, Eukarya); viruses are acellular.",
          "Bacteria = peptidoglycan wall; Fungi = chitin; Algae = cellulose; Archaea = pseudopeptidoglycan or protein.",
          "Archaeal membranes use ether-linked isoprenoid lipids (often tetraether monolayers in thermophiles).",
          "70S ribosomes = prokaryotes + mitochondria/chloroplasts; 80S = eukaryotic cytoplasm.",
          "Protozoa (especially ciliates) are bioindicators of healthy activated sludge.",
          "Cyanobacteria are photosynthetic prokaryotes that fix both CO₂ and N₂.",
        ],
      },
    ],
    formulas: [
      {
        name: "Cell size scale",
        expression: "1 mm = 10³ μm = 10⁶ nm",
        description: "Size hierarchy used to compare bacteria (μm) and viruses (nm).",
      },
      {
        name: "Magnification (microscopy)",
        expression: "M = Objective × Eyepiece",
        description: "Total light-microscope magnification.",
      },
      {
        name: "Resolving power",
        expression: "d = 0.5 λ / NA,  NA = n·sin(θ)",
        description: "Abbe limit of resolution; NA = numerical aperture.",
      },
    ],
    quickPoints: [
      "Smallest microbe: viruses (20–300 nm); largest single cell: ostrich egg / algal kelp.",
      "Bacteria & archaea are prokaryotic (no nucleus); fungi, protozoa, algae are eukaryotic.",
      "Cell wall composition — bacteria: peptidoglycan; fungi: chitin; algae: cellulose; archaea: pseudopeptidoglycan/protein.",
      "Archaea membrane lipids are ether-linked (not ester-linked); branched isoprenoids.",
      "Protozoa are predatory on bacteria — they clarify effluent in activated sludge.",
      "Cyanobacteria (blue-green algae) are photosynthetic prokaryotes that fix N₂.",
      "Fungi tolerate acidic pH and degrade lignocellulose — useful in composting.",
      "Viruses are obligate intracellular parasites containing either DNA or RNA (never both).",
    ],
  },

  // ============================================================
  // mb-m1-t2: Classification of Microorganisms
  // ============================================================
  {
    id: "mb-m1-t2",
    moduleId: "mb-m1",
    subjectId: "microbiology",
    title: "Classification of Microorganisms",
    slug: "microorganism-classification",
    readingTime: 9,
    summary:
      "Taxonomic hierarchy, 3-domain system (Woese), Bergey's Manual, phenotypic vs molecular classification, 16S rRNA sequencing.",
    gateTags: ["Classification of microorganisms"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Classification (taxonomy) is the science of organising microorganisms into groups based on shared characteristics. It serves three purposes: identification (recognising an organism), nomenclature (naming it) and classification (placing it in a hierarchy). Modern microbial taxonomy combines phenotypic, genotypic and phylogenetic information; the 3-domain system proposed by Carl Woese in 1990 — based on 16S rRNA gene sequences — is the current framework for microbial classification.",
      },
      {
        type: "definition",
        term: "Taxonomy",
        text: "Theoretical and practical science of classification, nomenclature and identification of organisms; combines phenotypic, genotypic and phylogenetic data.",
      },
      {
        type: "h2",
        text: "Taxonomic Hierarchy",
        id: "hierarchy",
      },
      {
        type: "p",
        text: "The classical Linnaean hierarchy, in descending order from broadest to most specific, is:",
      },
      {
        type: "ol",
        items: [
          "Domain (Domain: Bacteria, Archaea, Eukarya)",
          "Kingdom (e.g. Eubacteria, Protista, Fungi)",
          "Phylum / Division",
          "Class",
          "Order",
          "Family",
          "Genus",
          "Species",
          "Strain (sub-species — common in microbiology)",
        ],
        ordered: true,
      },
      {
        type: "callout",
        variant: "tip",
        text: "Mnemonic: 'Dear King Philip Came Over For Good Soup' = Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species.",
      },
      {
        type: "p",
        text: "The scientific name of an organism is binomial — Genus (capitalised, italic) + species epithet (lowercase, italic). Example: Escherichia coli, Pseudomonas aeruginosa, Nitrosomonas europaea.",
      },
      {
        type: "h2",
        text: "Woese's Three-Domain System",
        id: "three-domain",
      },
      {
        type: "p",
        text: "Carl Woese and George Fox (1977) used small-subunit ribosomal RNA (16S in prokaryotes, 18S in eukaryotes) sequence comparisons to show that prokaryotes actually consist of two fundamentally distinct groups — Bacteria and Archaea — leading to a new taxonomic rank above Kingdom: the Domain.",
      },
      {
        type: "table",
        headers: ["Property", "Bacteria", "Archaea", "Eukarya"],
        rows: [
          ["Cell wall", "Peptidoglycan", "Pseudopeptidoglycan / protein / glycoprotein", "Cellulose / chitin / absent"],
          ["Membrane lipids", "Ester-linked, unbranched", "Ether-linked, branched isoprenoids", "Ester-linked, unbranched"],
          ["Ribosome", "70S", "70S (but eukaryote-like features)", "80S"],
          ["tRNA initiator", "Formyl-methionine", "Methionine", "Methionine"],
          ["Introns", "Rare", "Rare", "Common"],
          ["Pathogens", "Many", "None known", "Many"],
          ["rRNA (SSU)", "16S", "16S", "18S"],
        ],
        caption: "Table 1 — Three-domain system (Woese, 1990)",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE favourite: 'Which feature distinguishes Archaea from Bacteria?' Answer — ether-linked, branched (isoprenoid) membrane lipids and absence of peptidoglycan. Archaea are NOT known to cause disease.",
      },
      {
        type: "h2",
        text: "Five-Kingdom System (Whittaker, 1969)",
        id: "five-kingdom",
      },
      {
        type: "ul",
        items: [
          "Monera — prokaryotes (bacteria and archaea, before they were split).",
          "Protista — unicellular eukaryotes (protozoa, slime moulds, simple algae).",
          "Fungi — heterotrophic, absorptive eukaryotes with chitin cell wall.",
          "Plantae — multicellular photosynthetic eukaryotes.",
          "Animalia — multicellular heterotrophic eukaryotes.",
        ],
      },
      {
        type: "h2",
        text: "Bergey's Manual of Systematic Bacteriology",
        id: "bergey",
      },
      {
        type: "p",
        text: "Bergey's Manual is the standard reference for bacterial classification. The 2nd edition classifies bacteria based on 16S rRNA phylogeny and divides prokaryotes into two domains and 26 phyla. It comes in two versions:",
      },
      {
        type: "ul",
        items: [
          "Bergey's Manual of Systematic Bacteriology (research / taxonomy focus).",
          "Bergey's Manual of Determinative Bacteriology (identification — diagnostic focus).",
        ],
      },
      {
        type: "h2",
        text: "Classification Approaches",
        id: "approaches",
      },
      {
        type: "table",
        headers: ["Approach", "Basis", "Examples / Tools"],
        rows: [
          ["Phenotypic", "Observable traits — morphology, staining, metabolism", "Gram stain, colony form, fermentative profile"],
          ["Genotypic", "DNA / RNA composition", "G+C %, DNA–DNA hybridisation, 16S rRNA"],
          ["Phylogenetic", "Evolutionary relationships", "16S/18S rRNA trees, whole-genome comparison"],
          ["Chemotaxonomic", "Cellular chemical composition", "Fatty acid methyl ester (FAME) profile, peptidoglycan type"],
          ["Numerical", "Many unweighted traits clustered statistically", "Sneath & Sokal similarity coefficients"],
        ],
        caption: "Table 2 — Methods used in microbial classification",
      },
      {
        type: "h3",
        text: "16S rRNA — the gold-standard molecular marker",
        id: "16s",
      },
      {
        type: "ul",
        items: [
          "Present in all prokaryotes; functionally conserved — no horizontal gene transfer.",
          "Contains both conserved regions (for universal PCR primers) and variable regions (for taxonomy).",
          "Used to define Operational Taxonomic Units (OTUs); 97% similarity traditionally = species.",
          "Eukaryotic equivalent: 18S rRNA (cytoplasmic) and ITS region for fungi.",
        ],
      },
      {
        type: "formula",
        text: "G + C (%) = (G + C) / (A + T + G + C) × 100",
        caption: "Guanine plus cytosine content of DNA — varies from ~25% to ~75% across species",
      },
      {
        type: "callout",
        variant: "info",
        text: "If two organisms share >70% DNA-DNA hybridisation and ≥97% 16S rRNA similarity, they are typically considered the same species.",
      },
      {
        type: "h2",
        text: "Concept of Species in Microbes",
        id: "species-concept",
      },
      {
        type: "ul",
        items: [
          "Bacterial species: a collection of strains sharing many stable properties and differing significantly from other strains.",
          "Type strain: the reference strain on which the species description is based; deposited in culture collections (e.g. ATCC, MTCC).",
          "Strain: descendants of a single pure isolate; biovar (biochemical), serovar (antigenic), pathovar (pathogenic) are sub-specific categories.",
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
          "Linnaean hierarchy: Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species.",
          "Woese's 3-domain system based on 16S/18S rRNA — Bacteria, Archaea, Eukarya.",
          "Archaea distinguished by ether-linked, branched membrane lipids and absence of peptidoglycan.",
          "Bergey's Manual — standard reference for bacterial taxonomy.",
          "Bacterial species defined by ≥97% 16S rRNA similarity and ≥70% DNA–DNA hybridisation.",
          "Binomial nomenclature: Genus (capitalised) + species (lowercase), both italicised.",
        ],
      },
    ],
    formulas: [
      {
        name: "G+C content",
        expression: "G+C (%) = (G+C)/(A+T+G+C) × 100",
        description: "DNA base composition; species-specific, varies 25–75%.",
      },
      {
        name: "Species similarity (rRNA)",
        expression: "16S rRNA similarity ≥ 97% → same species",
        description: "Conventional OTU/species threshold.",
      },
      {
        name: "DNA–DNA hybridisation species cut-off",
        expression: "DDH ≥ 70% → same species",
        description: "Complements 16S rRNA threshold for fine resolution.",
      },
    ],
    quickPoints: [
      "Taxonomy = classification + nomenclature + identification.",
      "Hierarchy: Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species.",
      "Three domains (Woese 1990) based on 16S/18S rRNA: Bacteria, Archaea, Eukarya.",
      "Archaea have ether-linked, branched membrane lipids — no peptidoglycan.",
      "Bergey's Manual — definitive reference for bacterial classification.",
      "Bacterial species ≈ ≥97% 16S rRNA + ≥70% DNA–DNA hybridisation.",
      "Binomial: Genus (capitalised, italic) + species (lowercase, italic) — e.g. Escherichia coli.",
      "Strain sub-categories: biovar, serovar, pathovar, phagovar.",
    ],
  },

  // ============================================================
  // mb-m1-t3: Microbial Diversity
  // ============================================================
  {
    id: "mb-m1-t3",
    moduleId: "mb-m1",
    subjectId: "microbiology",
    title: "Microbial Diversity",
    slug: "microbial-diversity",
    readingTime: 7,
    summary:
      "Species richness & evenness, Shannon–Wiener and Simpson indices, extremophiles, microbial diversity in environmental systems, metagenomics.",
    gateTags: ["Microbial diversity"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Microbial diversity refers to the variety and variability of microorganisms — at genetic, species, and ecosystem levels. It is the largest component of global biodiversity: estimates suggest <1% of microbes are culturable, and a single gram of soil may contain 10⁹–10¹⁰ cells representing thousands of species. Microbial diversity underpins the stability and resilience of environmental bioprocesses such as wastewater treatment and bioremediation.",
      },
      {
        type: "definition",
        term: "Microbial Diversity",
        text: "Range of different microbial types (species, genera, functional groups) and their relative abundances in a given environment; measured at genetic, taxonomic and functional levels.",
      },
      {
        type: "h2",
        text: "Three Components of Diversity",
        id: "components",
      },
      {
        type: "ul",
        items: [
          "Genetic diversity — variation within a species (strain-level genomic differences).",
          "Species (taxonomic) diversity — number and relative abundance of species.",
          "Ecosystem (habitat) diversity — variety of habitats supporting distinct communities.",
        ],
      },
      {
        type: "h2",
        text: "Richness vs Evenness",
        id: "richness-evenness",
      },
      {
        type: "p",
        text: "Species diversity has two distinct components:",
      },
      {
        type: "ul",
        items: [
          "Richness (S) — total number of distinct species in a community.",
          "Evenness (Equitability) — how evenly individuals are distributed among species.",
        ],
      },
      {
        type: "p",
        text: "A community of 10 species with 100 individuals each has high evenness; one where a single species dominates with 990 individuals and the other 9 species share 10 has low evenness. Both have the same richness.",
      },
      {
        type: "h2",
        text: "Diversity Indices",
        id: "indices",
      },
      {
        type: "h3",
        text: "Shannon–Wiener Index (H′)",
        id: "shannon",
      },
      {
        type: "formula",
        text: "H′ = −Σ (pi · ln pi)",
        caption: "where pi = ni/N; ni = count of species i; N = total count",
      },
      {
        type: "p",
        text: "Combines richness and evenness. For most ecosystems H′ ranges between 1.5 (low diversity) and 3.5 (high diversity). Higher values indicate higher diversity. Uses natural log; with log₂ the maximum is log₂(S).",
      },
      {
        type: "h3",
        text: "Simpson's Diversity Index",
        id: "simpson",
      },
      {
        type: "formula",
        text: "D = 1 − Σ (pi)² = 1 − Σ (ni(ni−1))/(N(N−1))",
        caption: "D = Simpson's index; pi = ni/N",
      },
      {
        type: "p",
        text: "Weights common species more heavily, so is less sensitive to rare species than Shannon. D ranges 0 (low diversity) to ~1 (high diversity). Sometimes reported as 1/D or Simpson's reciprocal index.",
      },
      {
        type: "h3",
        text: "Pielou's Evenness Index",
        id: "pielou",
      },
      {
        type: "formula",
        text: "J = H′ / H′max = H′ / ln(S)",
        caption: "J ranges 0–1; H′max = ln(S) is the maximum possible Shannon value",
      },
      {
        type: "table",
        headers: ["Index", "Formula", "Sensitive to", "Range"],
        rows: [
          ["Shannon H′", "−Σ pi ln pi", "Rare species", "1.5–3.5 (typical)"],
          ["Simpson D", "1 − Σ pi²", "Dominant species", "0–1"],
          ["Margalef d", "(S−1)/ln N", "Richness only", "increases with S"],
          ["Pielou J", "H′/ln(S)", "Evenness only", "0–1"],
        ],
        caption: "Table 1 — Common diversity indices",
      },
      {
        type: "example",
        title: "Worked Example — Shannon Index",
        text: "A sample contains 3 species with counts 50, 30, 20 (N = 100). pi = 0.5, 0.3, 0.2.\nH′ = −[0.5 ln 0.5 + 0.3 ln 0.3 + 0.2 ln 0.2]\n   = −[0.5·(−0.693) + 0.3·(−1.204) + 0.2·(−1.609)]\n   = −[−0.347 − 0.361 − 0.322] = 1.03.\nH′max = ln(3) = 1.099.  Evenness J = 1.03/1.099 = 0.937 — highly even community.",
      },
      {
        type: "h2",
        text: "Extremophiles",
        id: "extremophiles",
      },
      {
        type: "p",
        text: "Microbes thriving in extreme physical/chemical environments. Mostly archaea, but several bacteria and fungi too. They are biotechnologically valuable (Taq polymerase from Thermus aquaticus is the basis of PCR).",
      },
      {
        type: "table",
        headers: ["Category", "Optimum", "Example genus"],
        rows: [
          ["Thermophile", ">55 °C (Hyperthermophile >80 °C)", "Thermus, Pyrococcus, Sulfolobus"],
          ["Psychrophile", "<15 °C", "Pseudomonas, Psychrobacter"],
          ["Halophile", "≥2 M NaCl", "Halobacterium, Dunaliella"],
          ["Acidophile", "pH <3", "Thiobacillus, Sulfolobus, Acidithiobacillus"],
          ["Alkaliphile", "pH >9", "Bacillus alcalophilus"],
          ["Barophile (piezophile)", ">100 atm", "deep-sea bacteria"],
          ["Radiophile", "high radiation", "Deinococcus radiodurans"],
        ],
        caption: "Table 2 — Categories of extremophiles",
      },
      {
        type: "h2",
        text: "Metagenomics (Culture-Independent Diversity)",
        id: "metagenomics",
      },
      {
        type: "ol",
        items: [
          "Sample collection from environment (soil, water, gut, sludge).",
          "Direct DNA extraction from the sample (lyses all cells).",
          "Shotgun sequencing or 16S rRNA amplicon sequencing (Illumina/Nanopore).",
          "Bioinformatics: assembly, OTU/ASV clustering, taxonomic assignment.",
          "Functional annotation and pathway prediction.",
        ],
        ordered: true,
      },
      {
        type: "callout",
        variant: "info",
        text: "Metagenomics revealed that >99% of microbes are 'unculturable' by standard methods — the Great Plate Count Anomaly.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Shannon vs Simpson — which is more sensitive to rare species (Shannon). (2) Evenness range 0–1. (3) Thermophiles — source of Taq polymerase (Thermus aquaticus). (4) Acidithiobacillus ferrooxidans used in biomining.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Microbial diversity = richness (number of species) × evenness (relative abundances).",
          "Shannon H′ = −Σ pi ln pi; sensitive to rare species; typical 1.5–3.5.",
          "Simpson D = 1 − Σ pi²; sensitive to dominant species; range 0–1.",
          "Pielou evenness J = H′/ln(S); ranges 0–1.",
          "Extremophiles — Taq polymerase from Thermus aquaticus (PCR).",
          "Metagenomics bypasses culturing; revealed the Great Plate Count Anomaly.",
        ],
      },
    ],
    formulas: [
      {
        name: "Shannon diversity",
        expression: "H′ = −Σ pi · ln(pi)",
        description: "Diversity combining richness and evenness.",
      },
      {
        name: "Simpson diversity",
        expression: "D = 1 − Σ pi²",
        description: "Probability two individuals drawn are different species.",
      },
      {
        name: "Pielou evenness",
        expression: "J = H′ / ln(S)",
        description: "Shannon relative to maximum (0–1).",
      },
      {
        name: "Margalef richness",
        expression: "d = (S − 1) / ln(N)",
        description: "Species richness corrected for sample size.",
      },
    ],
    quickPoints: [
      "Diversity = richness × evenness.",
      "Shannon H′ = −Σ pi ln pi — sensitive to rare species.",
      "Simpson D = 1 − Σ pi² — sensitive to dominant species.",
      "Pielou evenness J = H′/ln(S), ranges 0–1.",
      "Thermophiles: Thermus aquaticus (Taq polymerase); Sulfolobus (acidothermophile).",
      "Acidithiobacillus ferrooxidans — biomining (leaching of Cu, U).",
      "<1% of environmental bacteria are culturable (Great Plate Count Anomaly).",
      "Metagenomics sequences total environmental DNA directly.",
    ],
  },

  // ============================================================
  // mb-m1-t4: Role in Wastewater Treatment
  // ============================================================
  {
    id: "mb-m1-t4",
    moduleId: "mb-m1",
    subjectId: "microbiology",
    title: "Role in Wastewater Treatment",
    slug: "microbes-wastewater-treatment",
    readingTime: 9,
    summary:
      "Aerobic (activated sludge, trickling filter, oxidation pond) and anaerobic (digester, UASB) processes; key microbial genera; floc formation; sludge age.",
    gateTags: ["Role in wastewater treatment"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Wastewater treatment is essentially a microbial process — bacteria, archaea, fungi and protozoa degrade organic matter, nitrify ammonia, denitrify nitrate, and remove phosphorus. Engineers design reactors that provide the optimum environment (pH, O₂, temperature, residence time) for the desired microbial community. Selection of aerobic vs anaerobic processes depends on wastewater strength, temperature, land availability and energy recovery goals.",
      },
      {
        type: "definition",
        term: "Activated Sludge",
        text: "A suspended-growth aerobic biological process in which a mixed culture of microbes (chiefly bacteria) flocculates around suspended solids, adsorbs and oxidises organic matter; the resulting biomass is separated by sedimentation and partly recycled to maintain solids inventory.",
      },
      {
        type: "h2",
        text: "Microbial Functional Groups in Treatment",
        id: "functional-groups",
      },
      {
        type: "table",
        headers: ["Group", "Function", "Key genera", "Process"],
        rows: [
          ["Heterotrophs (aerobic)", "BOD removal", "Pseudomonas, Bacillus, Zoogloea", "Activated sludge, TF"],
          ["Nitrifiers", "NH₄⁺ → NO₂⁻ → NO₃⁻", "Nitrosomonas, Nitrobacter", "Nitrification"],
          ["Denitrifiers", "NO₃⁻ → N₂", "Pseudomonas, Paracoccus, Thiobacillus", "Anoxic denitrification"],
          ["Poly-P bacteria (PAOs)", "Enhanced biological P removal", "Candidatus Accumulibacter", "EBPR"],
          ["Methanogens", "Organics → CH₄ + CO₂", "Methanosarcina, Methanobacterium", "Anaerobic digestion"],
          ["SRB", "SO₄²⁻ → H₂S", "Desulfovibrio", "Sulphate reduction"],
          ["Protozoa (ciliates)", "Prey on bacteria; clarify effluent", "Vorticella, Paramecium", "Activated sludge"],
          ["Filamentous bacteria", "Floc backbone / bulking", "Microthrix, Nostocoida", "Sludge settleability"],
        ],
        caption: "Table 1 — Microbial functional groups in wastewater treatment",
      },
      {
        type: "h2",
        text: "Aerobic Treatment Processes",
        id: "aerobic",
      },
      {
        type: "h3",
        text: "Activated Sludge Process (ASP)",
        id: "asp",
      },
      {
        type: "ul",
        items: [
          "Aeration tank: mixed liquor suspended solids (MLSS) = 2000–5000 mg/L; HRT 4–8 h; F/M ratio 0.2–0.5.",
          "Microbes (mostly bacteria) form flocs; protozoa (ciliates) graze on dispersed bacteria and improve clarity.",
          "Secondary clarifier separates biomass; return activated sludge (RAS) recycles biomass; waste activated sludge (WAS) controls SRT.",
          "Sludge volume index (SVI) <100 mL/g indicates good settling; >150 indicates bulking (filamentous overgrowth).",
        ],
      },
      {
        type: "h3",
        text: "Trickling Filter (Attached Growth)",
        id: "tf",
      },
      {
        type: "ul",
        items: [
          "Wastewater percolates over a bed of coarse media (rock, plastic) coated with a biofilm.",
          "Biofilm consists of bacteria, fungi, protozoa, algae, insect larvae — a complete ecosystem.",
          "As biofilm thickens, innermost layers become anaerobic and slough off — natural biomass control.",
          "Lower energy (no aeration); tolerant of shock loads.",
        ],
      },
      {
        type: "h3",
        text: "Oxidation Pond / Waste Stabilisation Pond",
        id: "pond",
      },
      {
        type: "ul",
        items: [
          "Shallow (1–1.5 m) basins; long HRT (10–40 days).",
          "Surface algae photosynthesise (release O₂); bacteria use O₂ to degrade organics.",
          "Symbiotic bacteria-algae system; facultative pond has aerobic top + anaerobic bottom.",
          "Pathogen die-off due to UV, predation and temperature.",
        ],
      },
      {
        type: "h2",
        text: "Anaerobic Treatment Processes",
        id: "anaerobic",
      },
      {
        type: "h3",
        text: "Anaerobic Digestion — Four Stages",
        id: "ad-stages",
      },
      {
        type: "steps",
        title: "Stages of anaerobic digestion",
        steps: [
          { label: "1. Hydrolysis", detail: "Biopolymers (carbohydrates, proteins, lipids) → monomers (sugars, amino acids, fatty acids). Hydrolytic bacteria excrete extracellular enzymes." },
          { label: "2. Acidogenesis", detail: "Acidogens ferment monomers → volatile fatty acids (VFA: acetate, propionate, butyrate), H₂, CO₂, NH₃, H₂S." },
          { label: "3. Acetogenesis", detail: "Obligate H₂-producing acetogens (e.g. Syntrophomonas) convert VFAs to acetate + H₂ + CO₂. Syntrophic with methanogens." },
          { label: "4. Methanogenesis", detail: "Two routes: (a) H₂/CO₂ → CH₄ by hydrogenotrophic methanogens; (b) acetate → CH₄ + CO₂ by acetoclastic methanogens (Methanosarcina, Methanosaeta). Rate-limiting step." },
        ],
      },
      {
        type: "p",
        text: "Biogas composition: CH₄ ≈ 55–70%, CO₂ ≈ 30–45%, traces of H₂S, NH₃, N₂. Methane has a calorific value of ~36 MJ/m³.",
      },
      {
        type: "h3",
        text: "UASB (Up-flow Anaerobic Sludge Blanket)",
        id: "uasb",
      },
      {
        type: "ul",
        items: [
          "Wastewater flows upward through a dense blanket of granular sludge (1–3 mm granules).",
          "Granules contain all four trophic groups in syntrophy — high SRT at low HRT (4–12 h).",
          "Biogas is separated by a gas-liquid-solid separator (GLSS).",
          "Treats high-strength industrial wastewaters (distillery, dairy, pulp & paper).",
        ],
      },
      {
        type: "h2",
        text: "Nitrification & Denitrification",
        id: "n-dn",
      },
      {
        type: "formula",
        text: "NH₄⁺ + 1.5 O₂ → NO₂⁻ + 2 H⁺ + H₂O    (Nitrosomonas)",
        caption: "Ammonia oxidation to nitrite",
      },
      {
        type: "formula",
        text: "NO₂⁻ + 0.5 O₂ → NO₃⁻    (Nitrobacter)",
        caption: "Nitrite oxidation to nitrate",
      },
      {
        type: "formula",
        text: "5 CH₃OH + 6 NO₃⁻ → 5 CO₂ + 3 N₂ + 7 H₂O + 6 OH⁻    (denitrification with methanol as C source)",
        caption: "Heterotrophic denitrification",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Nitrifiers are slow-growing autotrophs — sensitive to low DO (<1.5 mg/L), toxic metals, and pH shifts. Nitrification requires SRT > minimum μ of nitrifiers (typically 3–5 days at 15 °C, ~10–15 d at 10 °C).",
      },
      {
        type: "h2",
        text: "Operational Indices & Design Parameters",
        id: "params",
      },
      {
        type: "table",
        headers: ["Parameter", "Symbol", "Typical value", "Meaning"],
        rows: [
          ["Food-to-microorganism ratio", "F/M", "0.2–0.5 d⁻¹", "kg BOD / (kg MLSS · d)"],
          ["Sludge residence time", "SRT / θc", "5–15 d (ASP), >20 d (nitrifying)", "Solids retention"],
          ["Hydraulic residence time", "θ = V/Q", "4–8 h (ASP)", "Liquid retention"],
          ["MLSS", "—", "2000–5000 mg/L", "Biomass in aeration tank"],
          ["MLVSS", "—", "0.7–0.8 × MLSS", "Volatile (organic) fraction"],
          ["Sludge volume index", "SVI", "<100 (good), >150 (bulking)", "mL occupied by 1 g sludge after 30 min settling"],
          ["Sludge yield", "Yobs", "0.3–0.5 kg VSS/kg BOD", "Observed biomass yield"],
        ],
        caption: "Table 2 — Key design parameters",
      },
      {
        type: "h2",
        text: "Bulking & Foaming Problems",
        id: "bulking",
      },
      {
        type: "ul",
        items: [
          "Filamentous bulking: overgrowth of filamentous bacteria (Microthrix, Nocardia) interferes with compaction; SVI rises.",
          "Foaming / scum: caused by Nocardia, Microthrix (actinomycetes) stabilising foam.",
          "Pin floc: deficiency of filaments — small weak flocs that don't settle.",
          "Control: selector tanks (high F/M favours floc-formers), chlorination of return sludge, polymer addition.",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE focus: (1) Genera Nitrosomonas (NH₄⁺→NO₂⁻) and Nitrobacter (NO₂⁻→NO₃⁻); (2) BOD removal = aerobic; (3) Methanogens are archaea; (4) SVI >150 indicates bulking; (5) F/M = Q·S₀ / (V·X); (6) Ciliates indicate a healthy sludge; flagellates indicate overload/start-up.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Aerobic processes (ASP, TF, oxidation pond) mineralise organics to CO₂ + H₂O + biomass.",
          "Nitrification: Nitrosomonas → nitrite; Nitrobacter → nitrate.",
          "Denitrification requires anoxic conditions and an organic C source.",
          "Anaerobic digestion: 4 stages → biogas (55–70% CH₄).",
          "UASB uses granular sludge — high SRT, low HRT.",
          "EBPR uses PAOs that release P anaerobically and take up excess P aerobically.",
          "Ciliates = healthy sludge; filaments = bulking; flagellates = overload.",
        ],
      },
    ],
    formulas: [
      {
        name: "F/M ratio",
        expression: "F/M = Q · S₀ / (V · X)",
        description: "Food (BOD) to microorganism (MLVSS) ratio.",
      },
      {
        name: "Hydraulic residence time",
        expression: "θ = V / Q",
        description: "Liquid retention time in reactor.",
      },
      {
        name: "Sludge residence time",
        expression: "θc = V · X / (Qw · Xw + Qe · Xe)",
        description: "Solids retention time / sludge age.",
      },
      {
        name: "Nitrification step 1",
        expression: "NH₄⁺ + 1.5 O₂ → NO₂⁻ + 2 H⁺ + H₂O (Nitrosomonas)",
        description: "Ammonia → nitrite.",
      },
      {
        name: "Nitrification step 2",
        expression: "NO₂⁻ + 0.5 O₂ → NO₃⁻ (Nitrobacter)",
        description: "Nitrite → nitrate.",
      },
      {
        name: "SVI",
        expression: "SVI = V₃₀ (mL of settled sludge) / MLSS (g/L)",
        description: "Sludge settleability — units mL/g.",
      },
    ],
    quickPoints: [
      "ASP F/M = 0.2–0.5 d⁻¹; MLSS = 2000–5000 mg/L; HRT 4–8 h.",
      "Nitrification: Nitrosomonas (NH₄⁺→NO₂⁻), Nitrobacter (NO₂⁻→NO₃⁻).",
      "Denitrification is anoxic, needs organic carbon as electron donor.",
      "Anaerobic digestion: hydrolysis → acidogenesis → acetogenesis → methanogenesis.",
      "Biogas ≈ 60% CH₄, 40% CO₂; methanogens are Archaea.",
      "UASB granules contain all 4 trophic groups in syntrophy.",
      "SVI <100 = good settling; >150 = bulking (filamentous overgrowth).",
      "EBPR PAOs: P-release anaerobic / P-uptake aerobic; Candidatus Accumulibacter.",
    ],
  },

  // ============================================================
  // mb-m1-t5: Role in Bioremediation
  // ============================================================
  {
    id: "mb-m1-t5",
    moduleId: "mb-m1",
    subjectId: "microbiology",
    title: "Role in Bioremediation",
    slug: "microbes-bioremediation",
    readingTime: 8,
    summary:
      "Biostimulation, bioaugmentation, intrinsic bioremediation; biodegradation of oil, pesticides, plastics & heavy metals; key pathways and engineering applications.",
    gateTags: ["Role in bioremediation"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Bioremediation is the use of microorganisms (or plants — phytoremediation) to degrade, transform or immobilise environmental pollutants, returning contaminated soil, water or air to a less hazardous state. It is a green, cost-effective alternative to physical-chemical methods such as incineration or pump-and-treat. Microbes use pollutants as carbon source, electron donor/acceptor, or co-metabolise them with primary substrates.",
      },
      {
        type: "definition",
        term: "Bioremediation",
        text: "The managed use of microorganisms (or their enzymes) to degrade, detoxify or immobilise environmental pollutants to acceptable, regulatory levels.",
      },
      {
        type: "h2",
        text: "Types of Bioremediation",
        id: "types",
      },
      {
        type: "table",
        headers: ["Type", "Definition", "Example"],
        rows: [
          ["Intrinsic bioremediation", "Natural attenuation by indigenous microbes (no intervention)", "Petroleum biodegradation in uncontaminated soils"],
          ["Biostimulation", "Add nutrients (N, P), O₂ or electron acceptors to stimulate native microbes", "Exxon Valdez spill — N/P fertiliser on beaches"],
          ["Bioaugmentation", "Add specialised exogenous microbes to degrade specific pollutants", "Addition of dehalogenating cultures to TCE-contaminated aquifers"],
          ["Bioventing", "Forced aeration of unsaturated zone to stimulate aerobic degradation", "Petroleum-hydrocarbon-contaminated soils"],
          ["Biosparging", "Injection of air below water table to strip + aerate", "BTEX in groundwater"],
          ["Bioattenuation", "Monitored natural attenuation (MNA) with no active intervention", "Plume management"],
          ["Phytoremediation", "Use of plants (often with rhizosphere microbes)", "Sunflowers for Cd; poplars for TCE; Pteris vittata (fern) for As"],
        ],
        caption: "Table 1 — Bioremediation strategies",
      },
      {
        type: "h2",
        text: "Modes of Biodegradation",
        id: "modes",
      },
      {
        type: "ul",
        items: [
          "Use as carbon & energy source — organism mineralises the compound completely to CO₂ + H₂O (+ biomass). Example: Pseudomonas putida on toluene.",
          "Co-metabolism — compound is transformed fortuitously by enzymes induced for another substrate; no carbon/energy benefit. Example: methanotrophs oxidising TCE via methane monooxygenase.",
          "Use as electron acceptor — anaerobic respiration. Example: reductive dechlorination of PCE/TCE to ethene by Dehalococcoides ethenogenes.",
          "Immobilisation — microbes precipitate or bind the pollutant, reducing bioavailability. Example: sulphate-reducing bacteria precipitating metals as sulphides.",
        ],
      },
      {
        type: "h2",
        text: "Biodegradation of Petroleum Hydrocarbons",
        id: "oil",
      },
      {
        type: "p",
        text: "Petroleum is a complex mixture of alkanes, cycloalkanes, aromatics (BTEX), polycyclic aromatics (PAHs), resins and asphaltenes. Biodegradability decreases in the order: n-alkanes > branched alkanes > low-MW aromatics > cycloalkanes > PAHs. Biodegradation is fastest under aerobic conditions.",
      },
      {
        type: "ul",
        items: [
          "Alkanes: Pseudomonas, Acinetobacter, Rhodococcus — attack via monooxygenases yielding alcohols → fatty acids → β-oxidation → TCA.",
          "BTEX (benzene, toluene, ethylbenzene, xylene): aerobic degradation by Pseudomonas, Burkholderia.",
          "PAHs (naphthalene, phenanthrene, pyrene): slower; white-rot fungi (Phanerochaete) use lignin peroxidase to cleave aromatic rings.",
          "Anaerobic degradation possible with NO₃⁻, SO₄²⁻, Fe(III) as electron acceptors (slower).",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Optimal C:N:P ratio for hydrocarbon biodegradation ≈ 100:10:1 (the 'Redfield-like' ratio for biostimulation). Adding N/P fertiliser (e.g. Inipol EAP 22) to oil-spill beaches dramatically increases biodegradation rates.",
      },
      {
        type: "h2",
        text: "Biodegradation of Pesticides",
        id: "pesticides",
      },
      {
        type: "table",
        headers: ["Class", "Examples", "Microbe / Mechanism"],
        rows: [
          ["Organochlorines", "DDT, lindane, dieldrin, PCBs", "Reductive dechlorination (anaerobic) → aerobic ring cleavage"],
          ["Organophosphates", "Parathion, malathion, chlorpyrifos", "Hydrolysis by organophosphate hydrolase (OPH); Flavobacterium, Pseudomonas"],
          ["Carbamates", "Carbaryl (Sevin), aldicarb", "Hydrolysis by carbamate hydrolase"],
          ["Phenoxy herbicides", "2,4-D, 2,4,5-T", "tfd pathway in Cupriavidus necator JMP134"],
          ["Triazines", "Atrazine, simazine", "atzA/atzB/atzC genes; Pseudomonas sp. ADP"],
        ],
        caption: "Table 2 — Biodegradation of major pesticide classes",
      },
      {
        type: "h2",
        text: "Plastic Biodegradation",
        id: "plastics",
      },
      {
        type: "ul",
        items: [
          "PET (polyethylene terephthalate): Ideonella sakaiensis 201-F6 — produces PETase and MHETase converting PET to monomers (2016, Kyoto).",
          "PE (polyethylene): slow; waxworms (Galleria) and their gut microbiota; Rhodococcus ruber.",
          "PU (polyurethane): Pestalotiopsis microspora (fungus) — degrades polyester PU.",
          "PVC, PS: very slow biodegradation; active research.",
        ],
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE-recent trend: 'Ideonella sakaiensis' was asked in GATE 2018 as the PET-degrading bacterium. Memorise this genus–substrate pair.",
      },
      {
        type: "h2",
        text: "Heavy Metals — Microbial Transformations",
        id: "metals",
      },
      {
        type: "p",
        text: "Metals cannot be 'degraded' to CO₂ — they are transformed between oxidation states or chemical species, changing mobility and toxicity. Microbial transformations include:",
      },
      {
        type: "ul",
        items: [
          "Oxidation: Fe(II) → Fe(III) by Acidithiobacillus ferrooxidans (acid-mine drainage).",
          "Reduction: Cr(VI) → Cr(III) by Pseudomonas, Shewanella — Cr(III) is less toxic and less soluble.",
          "Methylation: Hg²⁺ → methyl-Hg by sulphate reducers (Desulfovibrio) under anaerobic conditions — methyl-Hg is more toxic and bioaccumulates.",
          "Biosorption: passive binding of dissolved metal to cell wall/exopolysaccharides — Bacillus, algae, fungi.",
          "Sulphide precipitation: SRB produce H₂S → metal sulphides (very low solubility, immobilise metals).",
        ],
      },
      {
        type: "h2",
        text: "Engineering Applications",
        id: "applications",
      },
      {
        type: "ul",
        items: [
          "Biofilters — VOC-laden air passed through a packed bed; microbes degrade VOCs (e.g. toluene, H₂S).",
          "Bioreactors — slurry-phase or solid-phase treatment of contaminated soil.",
          "Permeable reactive barriers — containing dechlorinating microbes for groundwater plumes.",
          "Land farming — contaminated soil spread in thin layers, tilled, fertilised, aerated.",
          "Composting — thermophilic degradation of organic pollutants co-composted with manure.",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Hydrocarbon biostimulation",
        text: "An oil-contaminated soil has 5 000 mg/kg TPH and total organic carbon of 5 000 mg/kg. To maintain C:N:P ≈ 100:10:1 for biostimulation, we need N = 500 mg/kg and P = 50 mg/kg. Adding ammonium nitrate (NH₄NO₃, 35% N) requires 500/0.35 ≈ 1 429 mg/kg fertiliser; triple superphosphate (20% P) requires 50/0.20 = 250 mg/kg.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Limitations: not all compounds biodegrade (recalcitrant xenobiotics), kinetics are slow at low temperature/low cell density, metabolites may be more toxic than parent (e.g. vinyl chloride from TCE reductive dechlorination), and metals can only be transformed — not eliminated.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Biostimulation adds nutrients/electron acceptors; bioaugmentation adds specialised microbes.",
          "C:N:P ratio of 100:10:1 favours hydrocarbon degradation.",
          "Pseudomonas putida degrades BTEX/toluene via tod pathway.",
          "White-rot fungi (Phanerochaete) use lignin peroxidase for PAHs.",
          "Ideonella sakaiensis degrades PET (PETase + MHETase).",
          "Metals: microbes transform valence state (Cr(VI)→Cr(III)) or precipitate as sulphides; cannot mineralise metals.",
          "Methylation of mercury by SRB increases toxicity (methyl-Hg).",
        ],
      },
    ],
    formulas: [
      {
        name: "Biostimulation C:N:P ratio",
        expression: "C : N : P ≈ 100 : 10 : 1",
        description: "Optimal nutrient ratio for hydrocarbon biodegradation.",
      },
      {
        name: "Reductive dechlorination (PCE → ethene)",
        expression: "PCE → TCE → DCE → VC → ethene",
        description: "Sequential dechlorination by Dehalococcoides.",
      },
      {
        name: "Sulphide precipitation (metal removal)",
        expression: "M²⁺ + S²⁻ → MS(s) ↓",
        description: "SRB produce S²⁻ which precipitates metal as insoluble sulphide.",
      },
      {
        name: "Cr(VI) reduction",
        expression: "CrO₄²⁻ (Cr(VI), toxic) → Cr³⁺ (Cr(III), insoluble, less toxic)",
        description: "Microbial reduction by Pseudomonas, Shewanella.",
      },
    ],
    quickPoints: [
      "Biostimulation: add N/P/O₂ to native microbes; bioaugmentation: add specific degraders.",
      "Optimal C:N:P ≈ 100:10:1 for hydrocarbon biodegradation.",
      "Pseudomonas is a versatile degrader (oil, pesticides, BTEX).",
      "Ideonella sakaiensis — PET degradation (PETase/MHETase).",
      "Phanerochaete chrysosporium (white-rot fungus) — lignin + PAH degradation via peroxidases.",
      "Dehalococcoides ethenogenes — reductive dechlorination of PCE/TCE.",
      "Acidithiobacillus ferrooxidans — biomining & acid-mine drainage.",
      "Metals cannot be mineralised — only transformed to less-toxic forms.",
    ],
  },

  // ============================================================
  // mb-m1-t6: Role in Biogeochemical Cycling
  // ============================================================
  {
    id: "mb-m1-t6",
    moduleId: "mb-m1",
    subjectId: "microbiology",
    title: "Role in Biogeochemical Cycling",
    slug: "biogeochemical-cycling",
    readingTime: 11,
    summary:
      "Carbon, nitrogen, sulphur and phosphorus cycles — key microbial transformations, enzymes and genera; environmental engineering implications.",
    gateTags: ["Biogeochemical cycling"],
    content: [
      {
        type: "h2",
        text: "Introduction",
        id: "intro",
      },
      {
        type: "p",
        text: "Biogeochemical cycles are the pathways by which essential elements move between biotic and abiotic compartments of Earth. Microorganisms are the principal drivers because of their metabolic diversity — they catalyse redox reactions that are thermodynamically possible but kinetically inhibited in the absence of enzymes. The cycles of carbon (C), nitrogen (N), sulphur (S) and phosphorus (P) are the most important for environmental engineering because they control soil fertility, greenhouse-gas emissions, wastewater treatment and eutrophication.",
      },
      {
        type: "definition",
        term: "Biogeochemical cycle",
        text: "Cyclic exchange of an element between biological, geological and chemical reservoirs of Earth, mediated largely by microorganisms.",
      },
      {
        type: "h2",
        text: "Carbon Cycle",
        id: "carbon-cycle",
      },
      {
        type: "ol",
        items: [
          "CO₂ fixation (autotrophy): photosynthesis (cyanobacteria, algae) and chemosynthesis (nitrifiers, thiobacilli).",
          "Organic matter synthesis: CO₂ → biomass (carbohydrates, proteins, lipids).",
          "Respiration & decomposition: organic C → CO₂ via glycolysis, TCA, ETC (aerobic) or fermentation/methanogenesis (anaerobic).",
          "Methanogenesis: acetate/H₂+CO₂ → CH₄ by archaeal methanogens (strict anaerobes).",
          "Methanotrophy: CH₄ → CO₂ by methanotrophs (Methylococcus, Methylosinus) — the only biological sink for atmospheric CH₄.",
          "Carbonate precipitation: CO₂ + Ca²⁺ → CaCO₃ by cyanobacteria (e.g. stromatolites).",
        ],
        ordered: true,
      },
      {
        type: "table",
        headers: ["Process", "Reaction", "Microbe"],
        rows: [
          ["Photosynthesis", "6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂", "Cyanobacteria, algae"],
          ["Aerobic respiration", "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O", "All aerobes"],
          ["Methanogenesis (acetoclastic)", "CH₃COOH → CH₄ + CO₂", "Methanosarcina, Methanosaeta"],
          ["Methanogenesis (hydrogenotrophic)", "4 H₂ + CO₂ → CH₄ + 2 H₂O", "Methanobacterium"],
          ["Methanotrophy", "CH₄ + 2 O₂ → CO₂ + 2 H₂O", "Methylococcus, Methylosinus"],
          ["Fermentation", "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂", "Yeast, Saccharomyces"],
        ],
        caption: "Table 1 — Key carbon-cycle transformations",
      },
      {
        type: "callout",
        variant: "info",
        text: "Methanogens and methanotrophs together shape atmospheric methane concentration (~1.8 ppm pre-industrial, ~1.9 ppm today). Wetlands and ruminants are major biological CH₄ sources; upland soils (methanotrophs) are the only biological sink.",
      },
      {
        type: "h2",
        text: "Nitrogen Cycle",
        id: "nitrogen-cycle",
      },
      {
        type: "diagram",
        visualId: "nitrogen-cycle",
      },
      {
        type: "p",
        text: "Nitrogen exists in oxidation states from −3 (NH₃) to +5 (NO₃⁻). The N cycle has six microbial steps:",
      },
      {
        type: "steps",
        title: "Steps of the nitrogen cycle",
        steps: [
          { label: "1. Nitrogen fixation", detail: "N₂ → 2 NH₃ (catalysed by nitrogenase). Free-living: Azotobacter (aerobic), Clostridium (anaerobic), Beijerinckia. Symbiotic: Rhizobium (legumes), Frankia (actinorhizal). Cyanobacteria (Anabaena, Nostoc) fix N₂ in heterocysts." },
          { label: "2. Ammonification / Mineralisation", detail: "Organic-N (R-NH₂) → NH₄⁺ by decomposers (Bacillus, Pseudomonas). Releases N from dead biomass back to inorganic pool." },
          { label: "3. Nitrification (aerobic, 2-step)", detail: "Step A: NH₄⁺ → NO₂⁻ by ammonia-oxidising bacteria/archaea (Nitrosomonas, Nitrosospira, Nitrosopumilus) via ammonia monooxygenase and hydroxylamine oxidoreductase. Step B: NO₂⁻ → NO₃⁻ by Nitrobacter, Nitrospira." },
          { label: "4. Denitrification (anoxic)", detail: "NO₃⁻ → NO₂⁻ → NO → N₂O → N₂. Genera: Pseudomonas denitrificans, Paracoccus denitrificans, Thiobacillus denitrificans. Major N-loss from soils; N₂O is a greenhouse gas." },
          { label: "5. Anammox (anaerobic)", detail: "NH₄⁺ + NO₂⁻ → N₂ + 2 H₂O. Discovered in 1995 (Strous et al.). Carried out by planctomycete bacteria: Candidatus Brocadia, Kuenenia, Anammoxoglobus. Used in DEMON/SBR for N removal from high-NH₄⁺ wastewaters." },
          { label: "6. DNRA (dissimilatory nitrate reduction to ammonium)", detail: "NO₃⁻ → NH₄⁺ (anaerobic). Bacteria: Clostridium, Desulfovibrio. Conservs N in the system rather than losing it as N₂." },
        ],
      },
      {
        type: "formula",
        text: "N₂ + 8 H⁺ + 8 e⁻ + 16 ATP → 2 NH₃ + H₂ + 16 ADP + 16 Pi",
        caption: "Biological nitrogen fixation by nitrogenase — extremely energy-expensive",
      },
      {
        type: "formula",
        text: "NH₄⁺ + NO₂⁻ → N₂ + 2 H₂O   (Anammox)",
        caption: "Anaerobic ammonium oxidation — combines NH₄⁺ and NO₂⁻ directly to N₂",
      },
      {
        type: "callout",
        variant: "exam",
        text: "GATE favourite N-cycle questions: (1) Nitrification order = Nitrosomonas (NH₄⁺→NO₂⁻) then Nitrobacter (NO₂⁻→NO₃⁻); (2) N₂-fixation requires nitrogenase (Mo-Fe protein); (3) Anammox is anaerobic and discovery ~1995; (4) Denitrification is anoxic and yields N₂ (+N₂O intermediate).",
      },
      {
        type: "h2",
        text: "Sulphur Cycle",
        id: "sulphur-cycle",
      },
      {
        type: "ol",
        items: [
          "Mineralisation: organic-S → H₂S by decomposers.",
          "Sulphide oxidation: H₂S → S⁰ → SO₄²⁻ by colourless sulphur bacteria (Thiobacillus, Beggiatoa) and photosynthetic sulphur bacteria (Chromatium, Chlorobium — anaerobic).",
          "Sulphate reduction: SO₄²⁻ → H₂S by sulphate-reducing bacteria (SRB) — Desulfovibrio, Desulfotomaculum (anaerobic). Causes odour, corrosion and metal sulphide precipitation.",
          "Disproportionation: elemental S → H₂S + SO₄²⁻.",
        ],
        ordered: true,
      },
      {
        type: "formula",
        text: "2 H₂S + O₂ → 2 S⁰ + 2 H₂O    (sulphide → elemental S; Beggiatoa)",
        caption: "Step 1 of chemolithotrophic sulphide oxidation",
      },
      {
        type: "formula",
        text: "2 S⁰ + 3 O₂ + 2 H₂O → 2 H₂SO₄    (elemental S → sulphate; Acidithiobacillus thiooxidans)",
        caption: "Acid generation — important in acid mine drainage",
      },
      {
        type: "formula",
        text: "SO₄²⁻ + 2 CH₂O → 2 HCO₃⁻ + H₂S    (sulphate reduction; Desulfovibrio)",
        caption: "Anaerobic respiration with sulphate as electron acceptor",
      },
      {
        type: "callout",
        variant: "warning",
        text: "H₂S produced by SRB is toxic and causes odour, corrosion of concrete sewers (crown corrosion via H₂SO₄ produced by Thiobacillus) and 'sulphide' wastewater problems.",
      },
      {
        type: "h2",
        text: "Phosphorus Cycle",
        id: "phosphorus-cycle",
      },
      {
        type: "ul",
        items: [
          "P has no gaseous phase — cycle is sedimentary (unlike C, N, S).",
          "Weathering of phosphate minerals (apatite) releases soluble PO₄³⁻.",
          "Mineralisation: organic-P → PO₄³⁻ by phosphatase-producing microbes.",
          "Immobilisation: microbes assimilate PO₄³⁻ into biomass.",
          "Phosphate solubilisation: microbes (Pseudomonas, Bacillus, Aspergillus) secrete organic acids that dissolve insoluble Ca₃(PO₄)₂ — basis of phosphate biofertilisers.",
          "Polyphosphate accumulation: PAOs accumulate poly-P as energy store (drives EBPR in wastewater treatment).",
        ],
      },
      {
        type: "table",
        headers: ["Cycle", "Key reaction", "Principal microbe", "Engineering relevance"],
        rows: [
          ["Carbon", "CO₂ ↔ CH₄ ↔ organic-C", "Cyanobacteria, methanogens", "Climate change, anaerobic digestion"],
          ["Nitrogen", "N₂ ↔ NH₃ ↔ NO₂⁻ ↔ NO₃⁻ ↔ N₂", "Nitrosomonas, Nitrobacter, Pseudomonas", "Wastewater N-removal, fertiliser"],
          ["Sulphur", "H₂S ↔ S⁰ ↔ SO₄²⁻", "Thiobacillus, Desulfovibrio", "Sewer corrosion, odour control"],
          ["Phosphorus", "PO₄³⁻ ↔ organic-P ↔ poly-P", "PAOs, Aspergillus", "EBPR, eutrophication"],
        ],
        caption: "Table 2 — Summary of major biogeochemical cycles",
      },
      {
        type: "h2",
        text: "Iron Cycle",
        id: "iron-cycle",
      },
      {
        type: "ul",
        items: [
          "Fe(II) oxidation: Acidithiobacillus ferrooxidans, Gallionella (aerobic, acidic).",
          "Fe(III) reduction: Shewanella, Geobacter (anaerobic respiration using Fe(III) as electron acceptor).",
          "Banded iron formations (BIFs) — geological record of ancient microbial Fe oxidation.",
          "Iron-bacteria cause ochre deposits in water pipes and wells (e.g. Gallionella, Leptothrix).",
        ],
      },
      {
        type: "example",
        title: "Worked Example — Anammox stoichiometry",
        text: "Anammox reaction: NH₄⁺ + NO₂⁻ → N₂ + 2 H₂O.\nFor 100 mg/L NH₄⁺-N to be removed, 100 mg/L NO₂⁻-N must be supplied (1:1 molar N ratio).\nTotal N removed = 200 mg/L → 100% conversion to N₂ gas.",
      },
      {
        type: "callout",
        variant: "exam",
        text: "Memorise these organism ↔ function pairs: Nitrosomonas = NH₄⁺→NO₂⁻, Nitrobacter = NO₂⁻→NO₃⁻, Rhizobium = symbiotic N-fixation, Azotobacter = free-living aerobic N-fixation, Clostridium = free-living anaerobic N-fixation, Thiobacillus = sulphide/S oxidation, Desulfovibrio = sulphate reduction, Methanosarcina = methanogenesis.",
      },
      {
        type: "h2",
        text: "Key Takeaways",
        id: "summary",
      },
      {
        type: "ul",
        items: [
          "Microbes drive C, N, S, P cycles via redox transformations.",
          "N-cycle: N₂ fixation → mineralisation → nitrification → denitrification/anammox.",
          "Methanogens and methanotrophs control atmospheric CH₄.",
          "SRB produce H₂S (corrosion) and precipitate metals as sulphides.",
          "P-cycle has no gaseous phase — sedimentary only.",
          "Anammox (Brocadia etc.) is anaerobic, used in modern N-removal reactors.",
          "Acidithiobacillus ferrooxidans → acid-mine drainage & biomining.",
        ],
      },
    ],
    formulas: [
      {
        name: "Nitrogen fixation",
        expression: "N₂ + 8 H⁺ + 8 e⁻ + 16 ATP → 2 NH₃ + H₂ + 16 ADP + 16 Pi",
        description: "Nitrogenase-catalysed biological N₂ fixation.",
      },
      {
        name: "Nitrification (combined)",
        expression: "NH₄⁺ + 2 O₂ → NO₃⁻ + 2 H⁺ + H₂O",
        description: "Two-step oxidation: Nitrosomonas then Nitrobacter.",
      },
      {
        name: "Anammox",
        expression: "NH₄⁺ + NO₂⁻ → N₂ + 2 H₂O",
        description: "Anaerobic ammonium oxidation to N₂.",
      },
      {
        name: "Sulphate reduction",
        expression: "SO₄²⁻ + 2 CH₂O → 2 HCO₃⁻ + H₂S",
        description: "SRB anaerobic respiration using sulphate.",
      },
      {
        name: "Methanogenesis (hydrogenotrophic)",
        expression: "4 H₂ + CO₂ → CH₄ + 2 H₂O",
        description: "Hydrogenotrophic methanogens.",
      },
      {
        name: "Methanogenesis (acetoclastic)",
        expression: "CH₃COOH → CH₄ + CO₂",
        description: "Acetoclastic methanogens — Methanosarcina, Methanosaeta.",
      },
    ],
    quickPoints: [
      "N-fixation: N₂ → NH₃ by nitrogenase (Rhizobium, Azotobacter, cyanobacteria).",
      "Nitrification: Nitrosomonas (NH₄⁺→NO₂⁻) then Nitrobacter (NO₂⁻→NO₃⁻).",
      "Denitrification: NO₃⁻ → N₂ under anoxic conditions (Pseudomonas denitrificans).",
      "Anammox: NH₄⁺ + NO₂⁻ → N₂ (anaerobic; Candidatus Brocadia).",
      "Methanogenesis is anaerobic; methanogens are Archaea.",
      "Sulphate reduction → H₂S (corrosive, toxic); Desulfovibrio.",
      "Sulphide oxidation → H₂SO₄ by Acidithiobacillus (acid mine drainage).",
      "P-cycle has no gas phase; PO₄³⁻ solubilised by microbial organic acids.",
    ],
  },
];
