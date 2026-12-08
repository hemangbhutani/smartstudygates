// ============================================================
// GATE ES 2027 · BLOCK-LEVEL LEARNING OBJECTIVES
// ------------------------------------------------------------
// Authored block-level LOs — the broader outcomes a block
// delivers (one layer above topic LOs). Rendered as the
// PRIMARY "Block learning objectives" card on the Block
// Dashboard; the aggregated-from-topics card is the fallback
// for blocks without authored LOs yet.
//
// Grounded in: the official GATE ES 2027 syllabus (Sections
// 1–9), the 55 water-cluster chapter LOs (lo-coverage.ts from
// DOC-20261018 "The Definitive Guide"), and the PYQ trend
// bank (pyq-library.ts — FM 64Q, OCF 21Q 4-yr streak, QCW 33Q,
// Hydro wells 8Q/5yr, etc.).
// ============================================================

export const BLOCK_OBJECTIVES: Record<string, string[]> = {
  /* ---------- WATER CLUSTER · Section 4 (Resources + Hydraulics) ---------- */

  "s4-hyd": [
    "Master the fluid-property vocabulary (ρ, γ, μ, ν, σ, E_v) and Newton's viscosity law — the foundation every FM question leans on.",
    "Solve every pressure-measurement geometry — single/multi-fluid manometers, differential and micro-manometers — and predict hydrostatic forces on plane, curved and composite surfaces.",
    "Apply the kinematic + continuity toolkit (stream function ψ, potential φ, Q = AV) and the Bernoulli + momentum equations to venturimeters, orificemeters, pitots, jets and bends.",
    "Quantify pipe-flow losses (Darcy-Weisbach, Hagen-Poiseuille, minor losses) and open-channel flow (Manning, Chezy, specific energy, critical depth, hydraulic jump, GVF profiles) — the block's ~64 PYQs live here.",
    "Decide flow regime (laminar/turbulent via Re), pick model laws (Re/Fr/Weber/Mach), and read the Moody chart across all four zones.",
  ],
  "s4-surface": [
    "Close the hydrological water-balance (P − losses = runoff + Δstorage) and compute mean areal precipitation by the arithmetic, Thiessen-polygon and isohyetal methods.",
    "Separate baseflow from direct runoff via the hydrograph; apply Horton infiltration (f = f_c + (f₀−f_c)e^−kt), Φ-index and evapotranspiration estimates.",
    "Derive the unit hydrograph and use superposition to build the direct-runoff hydrograph for any effective-rainfall excess.",
    "Convert storm rainfall to peak runoff by the rational method Q = C i A and stage→discharge rating curves; size reservoir capacity from a mass curve.",
  ],
  "s4-ground": [
    "Distinguish vadose vs saturated zones and classify aquifers, aquitards, aquicludes and aquifuges.",
    "Compute porosity, specific yield/retention, storage coefficient and transmissivity, and state what each physically represents.",
    "Apply Darcy's law (V = Ki) and tell Darcy (bulk) velocity from seepage (interstitial) velocity; separate hydraulic conductivity K from intrinsic permeability k.",
    "Solve Thiem steady-state well equations (confined & unconfined) and draw the cone of depression — wells are the cluster's #1 PYQ family (8 PYQs / 5 yr).",
    "Explain Ghyben-Herzberg saltwater intrusion and recharge management for safe yield.",
  ],
  "s4-global": [
    "Recall the global water distribution (oceans/ice/groundwater/surface) and the accessible-freshwater fraction.",
    "Classify water stress from per-capita availability via the Falkenmark indicator (threshold: 1700 m³/person/yr).",
    "Compute rooftop rainwater-harvesting potential (A × R × runoff-coefficient) and list demand/supply conservation measures.",
    "Identify threats to water resources — over-abstraction, pollution, salinization, climate change.",
  ],

  /* ---------- WATER CLUSTER · Section 5 (Quality + Treatment) ---------- */

  "s5-wq": [
    "Identify the physical, chemical, aggregate-organic and microbiological water-quality parameters and their measurement methods.",
    "Apply acid-base equilibria, buffer solutions and the carbonate system to natural-water pH chemistry.",
    "Compute and interpret BOD, COD, ThOD, TOC and the BOD/COD biodegradability ratio with temperature-corrected k.",
    "Model the Streeter-Phelps oxygen-sag curve (D_t, critical time, maximum deficit) for a receiving stream.",
    "Explain eutrophication (limiting nutrient, trophic states) and lake thermal stratification/overturn — both official Section-5 items.",
  ],
  "s5-wt": [
    "Lay out the conventional water-treatment train and select intake screens from approach velocity.",
    "Design sedimentation basins by overflow rate using Stokes' law for discrete settling.",
    "Size coagulation-flocculation units from the velocity gradient G and the Gt product.",
    "Distinguish rapid vs slow sand filters (filtration rate, backwashing, head loss) and apply chlorination chemistry (HOCl/OCl⁻ speciation, breakpoint, demand, residual, CT).",
    "Evaluate RO desalination and distribution layouts (Hardy-Cross, service storage) for the supply side.",
  ],
  "s5-ww": [
    "Compute design sewage flow from population forecasts and distinguish point vs non-point sources.",
    "Design sanitary & storm sewers for self-cleansing velocity using Manning's and the rational Q = C i A.",
    "Sequence the treatment stages (preliminary → tertiary) and quantify BOD & SS removal at each stage.",
    "Size activated-sludge & trickling-filter units (detention time, F/M, MLSS, sludge age) — the heaviest PYQ family in wastewater.",
    "Manage sludge (thickening, anaerobic digestion, dewatering, disposal) and apply the CETP model + ZLD train for industrial effluents.",
  ],
  "s5-kin": [
    "Write a mass balance on a control volume under steady-state & conservative simplifications.",
    "State the rate law, reaction order and the units of the rate constant per order.",
    "Integrate the batch-reactor rate equations to find time-to-target conversion.",
    "Apply the CMFR (CSTR) design equation C = C_in/(1 + kτ) and the PFR equation C = C_in e^(−kτ) for first-order reactions.",
    "Explain why a PFR needs less volume than a CMFR for the same removal — the classic 2-mark comparison.",
  ],

  /* ---------- MATHS + GA CLUSTER · Section 1 + GA ---------- */

  "s1-la": [
    "Solve systems of linear equations by Gaussian elimination and matrix inversion, and interpret consistency (unique/infinite/no solution).",
    "Compute determinants and use Cramer's rule for small systems.",
    "Find eigenvalues and eigenvectors, and apply the Cayley-Hamilton theorem to compute matrix powers and inverses.",
    "Diagonalise symmetric matrices and use it for quadratic-form classification.",
  ],
  "s1-de": [
    "Solve first-order ODEs (separable, linear integrating-factor, exact) that recur in environmental modelling.",
    "Solve linear second-order ODEs with constant coefficients (homogeneous + particular).",
    "Apply the Laplace transform to initial-value problems.",
  ],
  "s1-ps": [
    "Compute probabilities under the classic distributions (Binomial, Poisson, Normal) and read standard tables.",
    "Estimate means, variances and confidence intervals from sample data.",
    "Apply linear regression and correlation to fit and interpret experimental data.",
  ],
  "s1-cal": [
    "Carry out the limit, derivative and integral repertoire that the GATE maths section leans on.",
    "Solve maxima/minima and rate problems with single-variable calculus.",
    "Evaluate multivariable partial derivatives, gradients and double integrals.",
  ],
  "s1-nm": [
    "Find roots of equations by bisection, Newton-Raphson and secant methods.",
    "Interpolate (Lagrange, Newton) and integrate numerically (trapezoidal, Simpson's).",
    "Solve first-order ODEs numerically (Euler, Runge-Kutta).",
  ],
  "ga-apt": [
    "Solve numerical-ability problems (percentages, ratios, averages, time-work, mixtures) at GATE pace.",
    "Crack logical-reasoning sets (series, coding, blood relations, directions, syllogisms).",
    "Handle verbal ability (grammar, sentence completion, analogies) accurately.",
  ],

  /* ---------- FOUNDATION CLUSTER · Sections 2, 3, 8 ---------- */

  "s2-fund": [
    "Distinguish covalent & ionic bonding and predict bond type from electronegativity.",
    "Balance chemical equations and compute concentrations/activities with proper units.",
    "Sketch the structure & chemistry of organic molecules relevant to the environment.",
    "Apply chemical equilibria, thermodynamics (ΔG, K) and reaction kinetics to environmental reactions.",
  ],
  "s2-water": [
    "List the water-quality parameters and their measurement methods.",
    "Work acid-base equilibria, buffer solutions and the carbonate system.",
    "Quantify solubility of gases in water and complexation/precipitation/redox reactions.",
    "Identify inorganic & organic contaminants and their significance.",
  ],
  "s2-soil": [
    "Characterise soil organic matter and the N, P, K macronutrient cycle.",
    "Compute cation exchange capacity (CEC) and base saturation.",
    "Apply the sodium absorption ratio (SAR) to judge sodicity hazard.",
  ],
  "s2-atm": [
    "Describe the composition of the atmosphere and its vertical structure.",
    "Explain the reactivity of trace substances (NOx, SOx, VOC, radicals).",
    "Outline the chemistry of ozone formation (tropospheric & stratospheric).",
  ],
  "s3-micro": [
    "Contrast prokaryotic & eukaryotic cells and place life in the three domains.",
    "Survey the major microbial groups (bacteria, archaea, fungi, algae, protozoa, viruses) and their defining features.",
    "Explain classification from binomial names to 16S rRNA sequencing and diversity indices.",
    "Relate microbial activity to wastewater treatment, bioremediation and C/N/S biogeochemical cycling.",
  ],
  "s3-cell": [
    "Identify the four biomolecule classes and their monomer building blocks.",
    "Map the cell envelope (membrane, wall, outer membrane, glycocalyx) across prokaryotes & eukaryotes.",
    "Locate internal features (nucleoid, endospores, storage, organelles) and their functions.",
  ],
  "s3-metab": [
    "Distinguish catabolism from anabolism and explain ATP coupling.",
    "Trace glucose through glycolysis → TCA → ETC and tally ATP/NADH/FADH₂ (38 ATP aerobic).",
    "Compare fermentation, anaerobic & aerobic respiration by terminal acceptor and ATP yield.",
    "Rank the environmental redox tower (denitrification, sulphate reduction, methanogenesis).",
    "Apply Michaelis-Menten kinetics and tell competitive from non-competitive inhibition.",
  ],
  "s3-growth": [
    "Classify microbes by energy/carbon source and list macro/micronutrients.",
    "Interpret the 4-phase bacterial growth curve and link log phase to constant μ.",
    "Compute generations, μ and doubling time from cell-count data (N = N₀ 2ⁿ; td = 0.693/μ).",
    "Apply the Monod model and the chemostat steady-state μ = D.",
    "Distinguish physical vs chemical control and sterilization vs disinfection (D, z, CT).",
  ],
  "s3-health": [
    "Identify waterborne pathogens and the fecal-oral transmission route.",
    "Justify indicator organisms and list ideal-indicator properties.",
    "Distinguish total vs fecal coliforms vs E. coli (temperature + fermentation).",
    "Estimate coliform density by MPN (Thomas formula) and membrane filtration (CFU/100 mL).",
    "State drinking-water standards (IS 10500, WHO) and interpret results.",
  ],
  "s8-global": [
    "Explain the greenhouse effect, climate-forcing gases and the global carbon cycle.",
    "Describe stratospheric ozone depletion and the CFC mechanism.",
    "Outline acid rain formation, transport and ecological effects.",
  ],
  "s8-eco": [
    "Apply the concepts of population, community and ecosystem ecology.",
    "Use energy flow, food chains and ecological pyramids.",
    "Intermate species interactions and ecological succession.",
  ],

  /* ---------- POLLUTION + SWM CLUSTER · Sections 6, 7, 9 ---------- */

  "s6-air": [
    "Classify air pollutants (primary/secondary, gaseous/particulate) and their sources.",
    "Apply the Gaussian plume dispersion model and understand stability classes.",
    "Design control devices (settling chambers, cyclones, ESP, baghouses, scrubbers) by collection efficiency.",
  ],
  "s6-part": [
    "Define PM₁₀, PM₂.₅, TSP and their health/atmospheric significance.",
    "Apply the aerodynamic-diameter concept and Stokes settling for particle control.",
    "Interpret national ambient air-quality standards (NAAQS) and emission inventories.",
  ],
  "s6-gas": [
    "Compute stack emissions (SO₂, NOx, CO, CO₂) from fuel analysis and emission factors.",
    "Apply absorption, adsorption and combustion for gaseous pollutant control.",
    "Quantify the greenhouse-gas inventory (IPCC method) and carbon footprint.",
  ],
  "s6-mgm": [
    "Apply the air-quality-index (AQI) and interpret exceedance statistics.",
    "Design an ambient monitoring network (siting, QA/QC, calibration).",
    "Evaluate source-receptor models and emission-reduction strategies.",
  ],
  "s6-noise": [
    "Work the decibel scale, sound-power/sound-pressure levels and additions.",
    "Predict traffic/industrial noise via the standard models.",
    "Apply noise standards (ambient, occupational) and control (barriers, enclosure, silencers).",
  ],
  "s7-swm": [
    "Characterise municipal solid waste (composition, generation rate, sampling) and the 3R hierarchy.",
    "Design collection systems (route optimisation, transfer stations).",
    "Size processing & disposal options (composting, RDF, WTE, sanitary landfill) with leachate & gas management.",
  ],
  "s7-haz": [
    "Classify hazardous waste by the hazard characteristics (ignitable, corrosive, reactive, toxic) and lists.",
    "Design secure landfills (double-liner, leachate collection, RCRA-style).",
    "Apply treatment, stabilisation and the manifest/cradle-to-grave tracking system.",
  ],
  "s9-ems": [
    "Build an ISO 14001 EMS (plan-do-check-act) and the environmental-audit cycle.",
    "Conduct EIA — screening, scoping, impact prediction, mitigation, EMP and public hearing.",
    "Apply life-cycle assessment (LCA) — goal/scope, inventory, impact, interpretation.",
  ],
  "s9-law": [
    "Recite the Water Act, Air Act, Environment (Protection) Act and the constitutional provisions (Article 48A, 51A(g)).",
    "Apply the powers of the CPCB/SPCB and the consent mechanism.",
    "Distinguish the Public-Liability Insurance Act and the National Green Tribunal Act.",
  ],
  "s9-energy": [
    "Quantify energy scenarios (primary, delivered, useful) and the energy-GDP nexus.",
    "Compare conventional vs renewable generation (solar, wind, biomass, small-hydro) on capacity factor & footprint.",
    "Apply energy-conservation measures and the energy-audit methodology.",
  ],
  "s9-sus": [
    "Define sustainable development and the Brundtland triple-bottom-line.",
    "Apply the carrying-capacity concept and ecological footprint.",
    "Integrate the SDGs into environmental decision-making and corporate ESG reporting.",
  ],
};

export function blockObjectives(blockId: string): string[] {
  return BLOCK_OBJECTIVES[blockId] ?? [];
}

export function hasBlockObjectives(blockId: string): boolean {
  return (BLOCK_OBJECTIVES[blockId]?.length ?? 0) > 0;
}

export const AUTHORED_BLOCK_COUNT = Object.keys(BLOCK_OBJECTIVES).length;
export const AUTHORED_BLOCK_LO_TOTAL = Object.values(BLOCK_OBJECTIVES).reduce((n, los) => n + los.length, 0);
