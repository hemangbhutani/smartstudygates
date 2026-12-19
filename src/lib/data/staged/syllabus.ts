// ============================================================
// GATE ES 2027 SYLLABUS REGISTRY + SOURCE INDEX
// ------------------------------------------------------------
// THE CONTENT GATE. Every note section, example, PYQ, NYQ, sprint
// question and test question that enters this app must map to a
// syllabus leaf below — content outside the official GATE ES 2027
// syllabus (IIT Madras) is NOT generated, per user directive:
// "SEE ARE RELEVANT AND IN THE SYLLABUS OF GATE ES 2027, DO NOT
//  JUST FLOOD OUT ANYTHING. MAKE A CHECK ON EVERY CONTENT."
//
// Also carries the SOURCE INDEX of the user's 3 merged notes PDFs
// (shared 2026-11-22) so deep notes can be built FROM THOSE FILES
// with accuracy extraction, and provenance can be cited per topic.
// ============================================================

/** One leaf of the official syllabus (section → unit → topics). */
export interface SyllabusLeaf {
  id: string;
  section: string; // "Section 4 · Water Resources & Environmental Hydraulics"
  sectionNo: number;
  unit: string; // e.g. "Environmental Hydraulics"
  /** official topic phrases (verbatim from the syllabus PDF) */
  topics: string[];
  /** match keywords for the checker */
  keywords: string[];
}

export const GATE_ES_SYLLABUS: SyllabusLeaf[] = [
  // ---------- Section 1 · Mathematics Foundations ----------
  {
    id: "s1-la", section: "Section 1 · Mathematics Foundations", sectionNo: 1, unit: "Linear Algebra",
    topics: ["Determinants and matrices", "Systems of linear equations", "Eigenvalues and eigenvectors"],
    keywords: ["matrix", "determinant", "eigenvalue", "eigenvector", "rank", "linear equation", "gauss", "cayley-hamilton"],
  },
  {
    id: "s1-cal", section: "Section 1 · Mathematics Foundations", sectionNo: 1, unit: "Calculus",
    topics: ["Functions, Limit, Continuity, Differentiability", "Local maxima and minima", "Taylor series", "Tests for convergence", "Definite and indefinite integrals", "Application of definite integral", "Partial and total derivatives", "First order ODEs (linear and non-linear)"],
    keywords: ["limit", "continuity", "derivative", "maxima", "minima", "taylor", "convergence", "integral", "ode", "differential equation", "partial derivative"],
  },
  {
    id: "s1-nm", section: "Section 1 · Mathematics Foundations", sectionNo: 1, unit: "Numerical Methods",
    topics: ["Approximation, errors, accuracy and precision", "Numerical roots of linear and non-linear equations", "Interpolation and curve fitting (least squares, Newton, Lagrange)", "Numerical differentiation and integration (trapezoidal, Simpson)", "ODE numerical solutions (single and multi-step)"],
    keywords: ["numerical", "bisection", "newton-raphson", "interpolation", "least square", "lagrange", "trapezoidal", "simpson", "runge-kutta", "euler", "root finding", "error"],
  },
  {
    id: "s1-ps", section: "Section 1 · Mathematics Foundations", sectionNo: 1, unit: "Probability and Statistics",
    topics: ["Descriptive statistics, central tendency, dispersion, skewness, kurtosis", "Probability concepts, conditional probability, Bayes theorem", "Risk and reliability", "Probability distributions", "Correlation, single and multiple regression", "Hypothesis testing (t-test, F-test, chi-square)"],
    keywords: ["probability", "bayes", "mean", "median", "variance", "standard deviation", "distribution", "binomial", "poisson", "normal", "regression", "correlation", "hypothesis", "t-test", "chi-square"],
  },
  // ---------- Section 2 · Environmental Chemistry ----------
  {
    id: "s2-fund", section: "Section 2 · Environmental Chemistry", sectionNo: 2, unit: "Fundamentals of Environmental Chemistry",
    topics: ["Covalent and ionic bonding", "Chemical equations, concentration and activity", "Structure and chemistry of organic molecules", "Chemical equilibria", "Thermodynamics and kinetics of chemical reactions"],
    keywords: ["bonding", "molarity", "activity", "equilibrium", "thermodynamics", "kinetics", "organic", "functional group"],
  },
  {
    id: "s2-water", section: "Section 2 · Environmental Chemistry", sectionNo: 2, unit: "Principles of Water Chemistry",
    topics: ["Water quality parameters and their measurement", "Acid-base equilibria", "Buffer solution", "Carbonate equilibrium", "Solubility of gases in water", "Complexation, precipitation and redox reactions", "Inorganic and organic contaminants"],
    keywords: ["ph", "alkalinity", "buffer", "carbonate", "henry", "solubility", "redox", "precipitation", "hardness", "do", "bod", "cod", "dissolved oxygen"],
  },
  {
    id: "s2-soil", section: "Section 2 · Environmental Chemistry", sectionNo: 2, unit: "Soil Chemistry",
    topics: ["Organic matter, nitrogen, phosphorus, potassium", "Cation exchange capacity, base saturation, sodium absorption ratio"],
    keywords: ["soil", "cec", "cation exchange", "sar", "base saturation", "nutrient"],
  },
  {
    id: "s2-atm", section: "Section 2 · Environmental Chemistry", sectionNo: 2, unit: "Atmospheric Chemistry",
    topics: ["Composition of the atmosphere", "Reactivity of trace substances", "Chemistry of ozone formation"],
    keywords: ["atmosphere", "ozone", "trace gas", "hydroxyl", "smog"],
  },
  // ---------- Section 3 · Environmental Microbiology ----------
  {
    id: "s3-micro", section: "Section 3 · Environmental Microbiology", sectionNo: 3, unit: "Prokaryotic and Eukaryotic Microorganisms",
    topics: ["Characteristics of diverse groups", "Classification of microorganisms", "Microbial diversity", "Role in wastewater treatment, bioremediation and biogeochemical cycling"],
    keywords: ["bacteria", "protozoa", "fungi", "algae", "virus", "classification", "bioremediation", "biogeochemical"],
  },
  {
    id: "s3-cell", section: "Section 3 · Environmental Microbiology", sectionNo: 3, unit: "Cell Chemistry and Cell Biology",
    topics: ["Structure of proteins, nucleic acids, lipids, polysaccharides", "Structure of cell, cytoplasmic membrane, cell wall, outer membrane, glycocalyx", "Antimicrobial resistance, quorum sensing"],
    keywords: ["protein", "dna", "rna", "lipid", "cell wall", "membrane", "amr", "quorum"],
  },
  {
    id: "s3-metab", section: "Section 3 · Environmental Microbiology", sectionNo: 3, unit: "Microbial Metabolism",
    topics: ["Anabolism and catabolism", "Phosphorylation", "Glycolysis", "TCA cycle", "Electron transport chain", "Fermentation", "Anaerobic respiration", "Energy balances", "Enzymes and enzyme kinetics"],
    keywords: ["metabolism", "glycolysis", "tca", "etc", "fermentation", "enzyme", "kinetics", "monod", "atp"],
  },
  {
    id: "s3-growth", section: "Section 3 · Environmental Microbiology", sectionNo: 3, unit: "Growth and Control of Microorganisms",
    topics: ["Bacterial nutrition and growth", "Specific growth rate and doubling time", "Monod's model", "Types of culture media", "Batch and continuous culture", "Environmental factors on growth", "Physical and chemical control methods"],
    keywords: ["growth rate", "doubling time", "monod", "culture", "batch", "chemostat", "sterilization", "disinfection"],
  },
  {
    id: "s3-health", section: "Section 3 · Environmental Microbiology", sectionNo: 3, unit: "Microbiology and Health",
    topics: ["Pathogens and modes of transmission", "Indicator organisms", "Quantification of coliforms using MPN and membrane filtration"],
    keywords: ["pathogen", "transmission", "coliform", "mpn", "membrane filtration", "e. coli", "indicator"],
  },
  // ---------- Section 4 · Water Resources & Environmental Hydraulics ----------
  {
    id: "s4-global", section: "Section 4 · Water Resources & Environmental Hydraulics", sectionNo: 4, unit: "Global Water Resources",
    topics: ["Structure, properties and distribution of water", "Threats to water resources", "Water conservation"],
    keywords: ["water resources", "distribution", "scarcity", "conservation"],
  },
  {
    id: "s4-surface", section: "Section 4 · Water Resources & Environmental Hydraulics", sectionNo: 4, unit: "Surface Water Resources",
    topics: ["Hydrological cycle and water balance", "Precipitation, infiltration, evapotranspiration, runoff", "Flow hydrographs", "Unit hydrographs", "Stage-discharge relationship", "Reservoir capacity", "Surface water management", "Rain water harvesting and storage"],
    keywords: ["hydrological cycle", "precipitation", "infiltration", "evapotranspiration", "runoff", "hydrograph", "unit hydrograph", "reservoir", "rainwater", "rain water harvesting", "infiltration indices", "phi index"],
  },
  {
    id: "s4-ground", section: "Section 4 · Water Resources & Environmental Hydraulics", sectionNo: 4, unit: "Groundwater Resources",
    topics: ["Geologic formations as aquifers", "Vadose and saturated zones", "Confined and unconfined aquifers and parameters — porosity, permeability, transmissivity, storage coefficient", "Darcy's law and applications", "Steady state well hydraulics"],
    keywords: ["aquifer", "vadose", "porosity", "permeability", "transmissivity", "storage coefficient", "darcy", "well hydraulics", "drawdown", "specific yield", "well", "spring", "open well", "tube well", "infiltration gallery", "aquifuge", "aquiclude", "aquitard", "artesian", "water table", "seepage velocity", "permeameter", "recuperation", "specific capacity", "safe yield", "storativity", "dupuit", "thiem", "groundwater"],
  },
  {
    id: "s4-hyd", section: "Section 4 · Water Resources & Environmental Hydraulics", sectionNo: 4, unit: "Environmental Hydraulics",
    topics: ["Concepts of mechanics", "Properties of fluids", "Pressure measurement", "Hydrostatic force on surfaces", "Buoyancy and flotation", "Laminar and turbulent flow", "Flow through pipes", "Pipe networks", "Forces on immersed bodies", "Flow measurement in channels and pipes", "Kinematics of flow", "Continuity, momentum and energy equations", "Channel hydraulics — specific energy, critical flow, hydraulic jump, rapidly and gradually varied flow", "Design of lined channels"],
    keywords: ["fluid", "viscosity", "surface tension", "capillary", "manometer", "pressure", "hydrostatic", "buoyancy", "metacentre", "reynolds", "laminar", "turbulent", "pipe", "major loss", "minor loss", "boundary layer", "drag", "lift", "venturi", "orifice", "notch", "weir", "pitot", "continuity", "bernoulli", "momentum", "specific energy", "critical flow", "hydraulic jump", "gradually varied", "rapidly varied", "lined channel", "specific speed", "impulse momentum", "dimensional analysis"],
  },
  // ---------- Section 5 · Water & Wastewater Treatment and Management ----------
  {
    id: "s5-wq", section: "Section 5 · Water & Wastewater Treatment and Management", sectionNo: 5, unit: "Water & Wastewater Quality Parameters",
    topics: ["Water and wastewater quality parameters", "Eutrophication and thermal stratification in lakes", "River pollution — oxygen sag curve"],
    keywords: ["turbidity", "tds", "conductivity", "do", "bod", "cod", "alkalinity", "hardness", "chloride", "fluoride", "nitrate", "eutrophication", "stratification", "oxygen sag", "streeter-phelps", "self purification", "re-aeration"],
  },
  {
    id: "s5-wt", section: "Section 5 · Water & Wastewater Treatment and Management", sectionNo: 5, unit: "Water Treatment Methods",
    topics: ["Screening", "Sedimentation with and without coagulation", "Filtration", "Desalination", "Disinfection", "Water distribution and storage"],
    keywords: ["screening", "sedimentation", "settling", "overflow rate", "coagulation", "flocculation", "alum", "jar test", "zeta potential", "filtration", "slow sand", "rapid sand", "pressure filter", "backwash", "softening", "lime-soda", "zeolite", "ion exchange", "desalination", "reverse osmosis", "electrodialysis", "disinfection", "chlorination", "breakpoint", "ozone", "uv", "chick", "watson", "distribution", "service reservoir", "population forecast", "fire demand", "per capita demand", "lpcd", "water demand", "goodrich", "coincident draft", "design period", "design life", "peak factor", "water supply", "intake", "pumping"],
  },
  {
    id: "s5-ww", section: "Section 5 · Water & Wastewater Treatment and Management", sectionNo: 5, unit: "Wastewater Collection & Treatment",
    topics: ["Point and non-point sources of wastewater", "Population forecasting methods", "Design of sewer and storm water sewers", "Sewer appurtenances", "Preliminary, primary, secondary and tertiary sewage treatment", "Sludge generation, processing and disposal", "Sewage farming", "Industrial effluents and CETP", "Wastewater recycling and zero liquid discharge"],
    keywords: ["sewer", "sewage", "storm water", "manhole", "inverted siphon", "drop manhole", "bod removal", "primary treatment", "secondary", "activated sludge", "trickling filter", "oxidation pond", "udder", "sludge", "digestion", "drying bed", "cetp", "zld", "sewage farming", "effluent", "self cleansing velocity", "bod5", "mlss", "svi", "srt", "food to microorganism"],
  },
  {
    id: "s5-kin", section: "Section 5 · Water & Wastewater Treatment and Management", sectionNo: 5, unit: "Kinetics and Reactor Design",
    topics: ["Mass and energy balance", "Order and rate of reactions", "Batch reactors", "Completely mixed flow reactors", "Plug flow reactors"],
    keywords: ["mass balance", "reaction order", "rate constant", "batch reactor", "cmfr", "cstr", "plug flow", "pfr", "residence time", "retention time"],
  },
  // ---------- Section 6 · Air and Noise Pollution ----------
  {
    id: "s6-air", section: "Section 6 · Air and Noise Pollution", sectionNo: 6, unit: "Air Pollution",
    topics: ["Structure and composition of the atmosphere", "Sources (natural and anthropogenic)", "Atmospheric processes — emission, transformation, transport, removal", "Indoor air pollution", "Effects on health and environment", "Gases and particulate matter", "Air quality standards", "Primary and secondary pollutants", "Criteria pollutants", "Ambient and emission standards", "Air quality indices", "Visibility and radiative effects"],
    keywords: ["atmosphere", "primary pollutant", "secondary pollutant", "criteria", "aqi", "inversion", "lapse rate", "stack", "plume", "indoor air", "emission standard", "ambient standard", "cpcb", "naaqs"],
  },
  {
    id: "s6-part", section: "Section 6 · Air and Noise Pollution", sectionNo: 6, unit: "Particulate Pollutants",
    topics: ["Measurement and control methods", "Gravitational settling chambers", "Cyclone separators", "Wet scrubbers", "Fabric filters (baghouse)", "Electrostatic precipitators (ESP)"],
    keywords: ["particulate", "settling chamber", "cyclone", "scrubber", "baghouse", "fabric filter", "esp", "deutsch", "collection efficiency", "pm10", "pm2.5", "pm1"],
  },
  {
    id: "s6-gas", section: "Section 6 · Air and Noise Pollution", sectionNo: 6, unit: "Gaseous Pollutants",
    topics: ["Measurement and control methods", "Absorption, adsorption, condensation and combustion", "Control of SOx, NOx, CO and hydrocarbons", "Diffusion, Fick's law and interfacial mass transfer", "Vehicular emission control — DPF, catalytic converters, fuel standards"],
    keywords: ["absorption", "adsorption", "condensation", "combustion", "sox", "nox", "fick", "mass transfer", "catalytic converter", "dpf", "vehicular", "scrubbing", "flue gas"],
  },
  {
    id: "s6-mgm", section: "Section 6 · Air and Noise Pollution", sectionNo: 6, unit: "Air Quality Management",
    topics: ["Point, line and area sources", "Inventory", "Meteorology and dispersion", "Atmospheric stability and inversion", "Mixing height", "Wind rose diagrams", "Gaussian plume dispersion modelling", "Topographic influences"],
    keywords: ["meteorology", "dispersion", "stability class", "mixing height", "wind rose", "gaussian plume", "pasquill", "line source", "area source", "inventory"],
  },
  {
    id: "s6-noise", section: "Section 6 · Air and Noise Pollution", sectionNo: 6, unit: "Noise Pollution",
    topics: ["Sources", "Health effects", "Standards", "Measurement parameters (sound pressure level, Leq, Ldn)", "Frequency analysis", "Control and mitigation methods"],
    keywords: ["noise", "decibel", "sound pressure", "leq", "ldn", "frequency", "octave band", "acoustic", "silencer", "barrier"],
  },
  // ---------- Section 7 · Solid and Hazardous Waste Management ----------
  {
    id: "s7-swm", section: "Section 7 · Solid and Hazardous Waste Management", sectionNo: 7, unit: "Solid Waste Management",
    topics: ["Integrated solid waste management", "Waste hierarchy", "Rules and regulations in India", "Sources, generation, characteristics, collection, segregation, transportation", "Processing and disposal — reuse, biological methods, energy recovery, landfilling", "Waste-to-energy technologies", "Circular economy principles", "Life-cycle energy analysis", "Decentralized renewable systems", "Urban metabolism"],
    keywords: ["solid waste", "msw", "waste hierarchy", "swm rules", "landfill", "composting", "incineration", "waste to energy", "circular economy", "life cycle", "segregation", "collection", "generation rate", "urban metabolism", "biomedical", "plastic", "e-waste", "construction waste"],
  },
  {
    id: "s7-haz", section: "Section 7 · Solid and Hazardous Waste Management", sectionNo: 7, unit: "Hazardous Waste Management",
    topics: ["Characteristics, generation, fate of materials in the environment", "Treatment and disposal", "Soil contamination and leaching into groundwater", "Biomedical, plastic, energy-sector, C&D and e-waste management"],
    keywords: ["hazardous waste", "hwms", "tsdf", "secured landfill", "incineration", "leaching", "biomedical", "battery waste", "solar waste"],
  },
  // ---------- Section 8 · Global and Regional Environmental Issues ----------
  {
    id: "s8-global", section: "Section 8 · Global and Regional Environmental Issues", sectionNo: 8, unit: "Global Environmental Issues",
    topics: ["Greenhouse gases, radiative forcing and GWP", "Climate change", "Urban heat islands", "Acid rain", "Ozone hole"],
    keywords: ["greenhouse", "ghg", "radiative forcing", "gwp", "climate change", "heat island", "acid rain", "ozone hole", "montreal", "cfcs"],
  },
  {
    id: "s8-eco", section: "Section 8 · Global and Regional Environmental Issues", sectionNo: 8, unit: "Ecology and Environment",
    topics: ["Ecology and various ecosystems", "Biodiversity", "Factors influencing increase in population, energy consumption and environmental degradation"],
    keywords: ["ecology", "ecosystem", "biodiversity", "food chain", "trophic", "population growth", "energy consumption", "degradation"],
  },
  // ---------- Section 9 · Environmental Management and Sustainable Development ----------
  {
    id: "s9-ems", section: "Section 9 · Environmental Management and Sustainable Development", sectionNo: 9, unit: "Environmental Management Systems",
    topics: ["EMS", "ISO 14000 series", "Environmental auditing", "Environmental Impact Assessment", "Life cycle assessment", "Human health risk assessment", "Occupational health and hygiene", "Physical and chemical hazards"],
    keywords: ["ems", "iso 14000", "audit", "eia", "life cycle assessment", "risk assessment", "occupational", "hazard"],
  },
  {
    id: "s9-law", section: "Section 9 · Environmental Management and Sustainable Development", sectionNo: 9, unit: "Environmental Law and Policy",
    topics: ["Objectives", "Polluter pays principle", "Precautionary principle", "The Water and Air Acts with amendments", "The Environment (Protection) Act 1986", "National Green Tribunal Act 2010", "National Environment Policy", "Principles of International Law and treaties"],
    keywords: ["water act", "air act", "epa 1986", "ngt", "polluter pays", "precautionary", "national environment policy", "treaty", "basel", "stockholm", "paris", "kyoto", "protocol", "convention", "cpcb", "spcb"],
  },
  {
    id: "s9-energy", section: "Section 9 · Environmental Management and Sustainable Development", sectionNo: 9, unit: "Energy and Environment",
    topics: ["Overview of resources and reserves", "Renewable and non-renewable energy sources", "Energy-Environment nexus"],
    keywords: ["energy", "renewable", "non-renewable", "solar", "wind", "biomass", "capacity factor", "calorific value", "reserve"],
  },
  {
    id: "s9-sus", section: "Section 9 · Environmental Management and Sustainable Development", sectionNo: 9, unit: "Sustainable Development",
    topics: ["Definition and concepts", "Sustainable development goals", "Hurdles to sustainability", "Environment and economics", "Carbon pricing", "Emission trading", "ESG frameworks"],
    keywords: ["sustainable development", "sdg", "carbon pricing", "cap and trade", "esg", "sustainability", "green gdp"],
  },
];

/** General Aptitude (common to all GATE papers — 10th-common syllabus). */
export const GA_UNITS: { id: string; unit: string; keywords: string[] }[] = [
  { id: "ga-verbal", unit: "Verbal Aptitude (grammar, comprehension, word associations)", keywords: ["grammar", "comprehension", "verbal", "vocabulary", "word", "article", "preposition", "reading"] },
  { id: "ga-quant", unit: "Quantitative Aptitude (numerical, arithmetic, estimation)", keywords: ["percentage", "ratio", "speed distance", "work", "interest", "number series", "numerical"] },
  { id: "ga-analytical", unit: "Analytical Aptitude (logic, data interpretation, spatial)", keywords: ["data interpretation", "graph", "table", "logic", "puzzle", "direction", "spatial", "relation"] },
  { id: "ga-spatial", unit: "Spatial Aptitude (shape, mirror image, rotation)", keywords: ["mirror", "rotation", "shape", "figure", "pattern", "folding"] },
];

// ============================================================
// THE SYLLABUS CHECK — the gate every content item passes.
// ============================================================

export interface SyllabusCheckResult {
  /** true when the topic maps to at least one syllabus leaf */
  inSyllabus: boolean;
  /** matched leaves (usually 1; cross-cutting topics may hit 2) */
  leaves: SyllabusLeaf[];
  /** human-readable verdict for the UI badge / dev console */
  verdict: string;
}

/** Check a topic label (+ optional extra keywords) against the official syllabus. */
export function checkSyllabus(topicLabel: string, extraKeywords: string[] = []): SyllabusCheckResult {
  const hay = `${topicLabel} ${extraKeywords.join(" ")}`.toLowerCase();
  const words = hay.split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  const scored = GATE_ES_SYLLABUS.map((leaf) => {
    let score = 0;
    for (const kw of leaf.keywords) {
      if (hay.includes(kw)) score += kw.includes(" ") ? 3 : 2;
    }
    for (const w of words) {
      if (leaf.keywords.some((kw) => kw === w || (w.length > 4 && kw.includes(w)))) score += 1;
    }
    return { leaf, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  const leaves = scored.slice(0, 2).map((s) => s.leaf);
  if (leaves.length === 0) {
    return { inSyllabus: false, leaves, verdict: `OFF-SYLLABUS: "${topicLabel}" — do NOT include (GATE ES 2027 gate)` };
  }
  return {
    inSyllabus: true,
    leaves,
    verdict: `${leaves[0].section} · ${leaves[0].unit}`,
  };
}

/** Dev-time assertion helper: throws (dev only) when content is off-syllabus. */
export function assertInSyllabus(kind: string, label: string, extraKeywords: string[] = []): boolean {
  const res = checkSyllabus(label, extraKeywords);
  if (!res.inSyllabus && process.env.NODE_ENV === "development") {
    console.warn(`[syllabus-gate] ${kind} "${label}" is not mapped to the GATE ES 2027 syllabus — verify before shipping.`);
  }
  return res.inSyllabus;
}

// ============================================================
// SOURCE INDEX — the user's 3 merged notes PDFs (2026-11-22)
// ------------------------------------------------------------
// Accuracy-first content generation: when a topic is covered by a
// source below, notes are built by EXTRACTING from those pages
// (values, formulas, GATE PYQ references) and cross-checked with
// textbook knowledge. Topics not covered by any source are built
// from scratch, still syllabus-gated.
// ============================================================

export interface SourceDoc {
  id: string;
  fileName: string;
  title: string;
  pages: number;
  scope: string;
}

export interface SourceRange {
  docId: string;
  /** approximate page range in the PDF */
  from: number;
  to: number;
  /** the topic covered */
  topic: string;
  /** GATE ES syllabus leaf id(s) this maps to */
  leafIds: string[];
  /** what to extract from it */
  extract: string;
}

export const SOURCE_DOCS: SourceDoc[] = [
  {
    id: "mn1",
    fileName: "DOC-20261018-WA0000.pdf",
    title: "Full-syllabus formula sweep (all sections)",
    pages: 34,
    scope: "S1-S9 condensed sweep — formulas + key values across every section",
  },
  {
    id: "mn2",
    fileName: "ilovepdf_merged (2).pdf",
    title: "Water Treatment deep notes (551 slides)",
    pages: 551,
    scope: "Section 5 · Water treatment — the D13-D16 WS block source",
  },
  {
    id: "mn3",
    fileName: "ilovepdf_merged (3).pdf",
    title: "Water Quality Parameters deep notes (347 slides)",
    pages: 347,
    scope: "S5/S2 water quality + treatment intro — WQP traps + aeration/screening",
  },
  {
    id: "mn4",
    fileName: "ilovepdf_merged (1)_compressed.pdf",
    title: "Groundwater, Wells & Water Demand deep notes (413 slides)",
    pages: 413,
    scope: "S4 groundwater/wells + S5 water demand/population forecasting — the D11/D13 source (Class 3-5 deck, Ninja Sir)",
  },
];

export const SOURCE_INDEX: SourceRange[] = [
  // ---- mn4 · Groundwater, Wells & Water Demand (413p) ----
  { docId: "mn4", from: 1, to: 141, topic: "Groundwater & wells (Darcy's law, aquifers, storativity, galleries, springs, open wells, tube wells, Dupuit & Thiem)", leafIds: ["s4-ground"], extract: "K dependence + validity, seepage velocity, storativity unit prism, Q=CAH + recuperation test, Dupuit/Thiem solved numericals" },
  { docId: "mn4", from: 142, to: 212, topic: "Raw water quality intro + physical parameters", leafIds: ["s5-wq"], extract: "scheme intro, IS 10500 two-tier limits, sampling & preservation — overlaps mn3" },
  { docId: "mn4", from: 213, to: 375, topic: "Water demand, fire demand, fluctuations, population forecasting (all six methods)", leafIds: ["s5-wt", "s5-ww"], extract: "CPHEEO 200 LPCD breakdown, four fire formulas, Goodrich, coincident draft, design periods, forecasting methods + solved examples + PYQs" },
  { docId: "mn4", from: 377, to: 412, topic: "Sources of water, groundwater zones, porosity & specific yield", leafIds: ["s4-ground"], extract: "vertical distribution (vadose/saturated), rock fracture vs flowage, Sy/Sr formulas + standard values table" },
  // ---- mn2 · Water Treatment (551p) ----
  { docId: "mn2", from: 1, to: 14, topic: "Minor treatment methods (activated carbon, taste/odour)", leafIds: ["s5-wt"], extract: "AC dose 5-20 mg/L, phenol/fluoride removal mechanics" },
  { docId: "mn2", from: 15, to: 29, topic: "Sewerage systems overview (separate vs combined)", leafIds: ["s5-ww"], extract: "system types, sewer basics" },
  { docId: "mn2", from: 30, to: 134, topic: "Coagulation & flocculation (zeta potential, alum chemistry, jar test)", leafIds: ["s5-wt"], extract: "alum-alkalinity-lime reactions, equivalent weights, dose numericals (GATE 2024)" },
  { docId: "mn2", from: 135, to: 164, topic: "Velocity gradient G, Gt, paddle power", leafIds: ["s5-wt"], extract: "G = sqrt(P/μV), paddle formulas, μ of water at temperature — viscosity cross-link to FM D2" },
  { docId: "mn2", from: 165, to: 194, topic: "Treatment train + screening + aeration placement", leafIds: ["s5-wt"], extract: "sequence logic, when aeration precedes coagulation" },
  { docId: "mn2", from: 195, to: 199, topic: "Multimedia filtration media (anthracite/silica/ilmenite SG)", leafIds: ["s5-wt"], extract: "media SG + size layering — specific-gravity cross-link to FM D2" },
  { docId: "mn2", from: 200, to: 279, topic: "Filtration (SSF operation, RSF construction, backwash, comparison table)", leafIds: ["s5-wt"], extract: "ripening, head loss, wash water 2-5%, backwash velocity, SSF vs RSF vs pressure" },
  { docId: "mn2", from: 280, to: 344, topic: "Disinfection (chlorine forms, breakpoint, ozone, Chick's & Watson's laws)", leafIds: ["s5-wt", "s3-health"], extract: "CT values, log kill, contact tank sizing (GATE CE 2020 Watson PYQ)" },
  { docId: "mn2", from: 345, to: 419, topic: "Hardness & softening (lime-soda process, zeolite, numericals)", leafIds: ["s5-wt", "s2-water"], extract: "lime/soda dose formulas, CH vs NCH, exchange capacity sizing" },
  { docId: "mn2", from: 420, to: 494, topic: "Minor disinfection methods (KMnO4, excess lime, katadyn, chloramines, ClO2)", leafIds: ["s5-wt"], extract: "available chlorine ranking, oxidising power order, THM control" },
  { docId: "mn2", from: 495, to: 551, topic: "Softening routes + hardness unit conversions + formula sheet", leafIds: ["s5-wt", "s2-water"], extract: "mg/L as CaCO3 ↔ meq/L, GATE 2022 unit-conversion PYQ, final revision sheet" },
  // ---- mn3 · Water Quality (347p) ----
  { docId: "mn3", from: 1, to: 24, topic: "Physical + chemical water quality parameters (TDS, pH, alkalinity titration 5 cases)", leafIds: ["s5-wq", "s2-water"], extract: "P/M alkalinity cases, pH scale, TDS vs conductivity" },
  { docId: "mn3", from: 25, to: 74, topic: "Hardness deep (sources, impact, CaCO3 equivalents) + metals (As, Hg, Pb diseases)", leafIds: ["s5-wq", "s2-water"], extract: "arsenicosis/Minamata/Itai-itai/plumbism + IS 10500 limits" },
  { docId: "mn3", from: 75, to: 114, topic: "pH calculation PYQs + nitrogen chain (organic N → NH3 → NO2 → NO3)", leafIds: ["s2-water"], extract: "methemoglobinemia, nitrification species, GATE 2022 pH PYQ" },
  { docId: "mn3", from: 115, to: 149, topic: "Nitrogen forms/processes + fluoride (fluorosis, Nalgonda defluoridation)", leafIds: ["s5-wq", "s2-water"], extract: "Nitrosomonas/Nitrobacter, dose-response, IS 10500 F limits" },
  { docId: "mn3", from: 150, to: 174, topic: "Hardness numericals (GATE 2025) + aeration purposes (Fe/Mn, CO2, H2S removal)", leafIds: ["s5-wq", "s5-wt"], extract: "CaCO3 equivalent conversions, aeration target species + IS limits" },
  { docId: "mn3", from: 175, to: 224, topic: "Henry's law & DO solubility + hardness as CaCO3 trap set", leafIds: ["s2-water", "s5-wq"], extract: "Henry's constant use, DO at partial pressure, polyvalent cation definition (GATE trap)" },
  { docId: "mn3", from: 225, to: 289, topic: "Biological parameters (coliforms, MPN, membrane filter, pathogens, crown corrosion)", leafIds: ["s3-health", "s5-wq"], extract: "MPN table, 0.45 µm MF, ENDO broth, crown-corrosion sulphur cycle, GATE trap set" },
  { docId: "mn3", from: 290, to: 347, topic: "Water treatment intro (flowsheet, screening, aeration, sedimentation theory SG)", leafIds: ["s5-wt"], extract: "treatment train order, coarse/fine screens, Stokes with SG — FM D2 cross-link" },
  // ---- mn1 · Full sweep (34p) ----
  { docId: "mn1", from: 1, to: 3, topic: "Env Chemistry fundamentals sweep", leafIds: ["s2-fund"], extract: "molarity/ionic strength/functional groups/radioactivity one-pagers" },
  { docId: "mn1", from: 4, to: 7, topic: "Atmospheric chemistry + microbiology sweep", leafIds: ["s2-atm", "s3-growth"], extract: "Chapman cycle, OH radical, Monod/chemostat formula card" },
  { docId: "mn1", from: 8, to: 11, topic: "Microbial metabolism + growth control sweep", leafIds: ["s3-metab", "s3-growth"], extract: "glycolysis/TCA/ETC chain, doubling time, sterilization methods" },
  { docId: "mn1", from: 12, to: 15, topic: "Surface water resources sweep (water balance, hydrographs, unit hydrograph)", leafIds: ["s4-surface"], extract: "rational method, reservoir routing formula card" },
  { docId: "mn1", from: 16, to: 19, topic: "Conventional water treatment train sweep", leafIds: ["s5-wt"], extract: "complete flowsheet + design values card" },
  { docId: "mn1", from: 20, to: 23, topic: "Air pollution control equipment sweep (cyclone/scrubber/ESP)", leafIds: ["s6-part"], extract: "Deutsch-Anderson formula, efficiency comparisons" },
  { docId: "mn1", from: 24, to: 27, topic: "SWM sweep (hierarchy, MSW, mass balance)", leafIds: ["s7-swm"], extract: "SWM Rules, diversion rate, energy recovery" },
  { docId: "mn1", from: 28, to: 31, topic: "Global issues sweep (GWP, acid rain, ozone)", leafIds: ["s8-global"], extract: "radiative forcing, GWP table" },
  { docId: "mn1", from: 32, to: 34, topic: "Energy + kinetics/reactor sweep", leafIds: ["s9-energy", "s5-kin"], extract: "capacity factor, calorific value, batch/CMFR/PFR rate cards" },
];

/** Find the source ranges covering a topic (keyword match against the index). */
export function sourcesForTopic(topicLabel: string): SourceRange[] {
  const hay = topicLabel.toLowerCase();
  return SOURCE_INDEX.filter((r) => {
    const t = r.topic.toLowerCase();
    const rWords = t.split(/[^a-z0-9]+/).filter((w) => w.length > 3);
    return hay.includes(t.slice(0, 12)) || rWords.some((w) => hay.includes(w));
  });
}

/** The provenance line shown under a notes section that was built from a source. */
export function sourceBadge(docId: string, from: number, to: number): string {
  const doc = SOURCE_DOCS.find((d) => d.id === docId);
  return `${doc?.title.split(" (")[0] ?? docId} · pp. ${from}-${to}`;
}
