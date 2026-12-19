import type { Topic } from "@/lib/types";

// ===========================================================
// chem-m2-t1 — Water Quality Parameters — COMPLETE MASTERCLASS
// Day-1 deep-dive: units & symbols from zero → physical →
// chemical → oxygen family → biological → BIS master table →
// lab methods → GATE traps → Section 4-9 bridges.
// (Spliced into chemM2 as its first topic entry.)
// ===========================================================

export const chemM2T1: Topic = {
  id: "chem-m2-t1",
  moduleId: "chem-m2",
  subjectId: "chemistry",
  title: "Water Quality Parameters — Complete Masterclass",
  slug: "water-quality-parameters",
  readingTime: 32,
  summary:
    "Day-1 masterclass: units & symbols from zero, physical, chemical & biological parameters, BIS 10500:2012 master table, lab methods & reagents, and the oxygen-demand family (DO·BOD·COD·TOC·ThOD) — the vocabulary of Sections 4–9.",
  gateTags: ["Water quality parameters", "Measurement", "BIS 10500", "BOD", "COD", "MPN"],
  content: [
    {
      type: "p",
      text: "This is the single most leveraged topic in Sections 2–3: every treatment process in Sections 4–9, every design calculation and every pollution question is written in the language of these parameters. Read §0 first — GATE numericals are not lost in the mathematics, they are lost in the units.",
    },

    // ==================== §0 UNITS & SYMBOLS ====================
    { type: "h2", text: "§0 · The Language First — Units & Symbols", id: "wqp-units" },
    {
      type: "p",
      text: "Before any parameter makes sense, own these five unit-ideas. They convert every numerical in this topic — hardness, alkalinity, BOD, COD — into a unit conversion you already know how to do.",
    },
    {
      type: "definition",
      term: "mg/L (mass concentration)",
      text: "Milligrams of solute per litre of solution. For dilute natural waters (density ≈ 1 kg/L), 1 mg/L = 1 g/m³ = 1 ppm (part per million). 1 μg/L = 10⁻³ mg/L = 1 ppb. Water-quality work is ALWAYS in mg/L unless told otherwise.",
    },
    {
      type: "definition",
      term: "Equivalent weight (EW) and meq/L",
      text: "EW = molar mass ÷ valence (charge) z. A milliequivalent per litre (meq/L) counts CHARGE, not mass: meq/L = mg/L ÷ EW. Ca²⁺ (MW 40, z 2) has EW 20; Mg²⁺ (MW 24.3) has EW 12.15; HCO₃⁻ (MW 61, z 1) has EW 61; CO₃²⁻ (MW 60) has EW 30; OH⁻ (MW 17) has EW 17.",
    },
    {
      type: "definition",
      term: "\"as CaCO₃\" — the universal reporting scale",
      text: "Hardness and alkalinity are reported as if all the charge came from CaCO₃ dissolved in water. CaCO₃ has MW 100 and z 2 → EW = 50. So 1 meq/L of ANYTHING = 50 mg/L as CaCO₃. This one fact unlocks every hardness/alkalinity numerical.",
    },
    {
      type: "formula",
      text: "mg/L as CaCO₃ = mg/L (as ion) × 50 / EW(ion) = meq/L × 50",
      caption: "The master conversion — hardness AND alkalinity, both directions",
    },
    {
      type: "steps",
      title: "The 3-step conversion recipe (works for hardness & alkalinity)",
      steps: [
        { label: "Step 1 — To meq/L", detail: "Divide the ion's mg/L by its equivalent weight: meq/L = mg/L ÷ EW" },
        { label: "Step 2 — To as CaCO₃", detail: "Multiply meq/L by 50 → mg/L as CaCO₃" },
        { label: "Step 3 — Sanity-check", detail: "Ca²⁺: 1 mg/L → 2.5 as CaCO₃; Mg²⁺: 1 mg/L → 4.12 as CaCO₃; HCO₃⁻: 1 mg/L → 0.82 as CaCO₃" },
      ],
    },
    {
      type: "example",
      title: "Worked conversion",
      text: "Mg²⁺ = 24.3 mg/L. EW(Mg²⁺) = 12.15 → meq/L = 24.3/12.15 = 2. Hardness contribution = 2 × 50 = 100 mg/L as CaCO₃. Note 1 mg Mg²⁺ ≡ 4.12 mg CaCO₃ (50/12.15) while 1 mg Ca²⁺ ≡ only 2.5 (50/20) — Mg is 'harder' per mg because it is lighter.",
    },
    {
      type: "table",
      headers: ["Symbol", "Meaning", "Unit", "Typical value / range"],
      rows: [
        ["pH", "−log₁₀ of H⁺ activity", "dimensionless", "6.5–8.5 (drinking)"],
        ["EC", "Electrical conductivity", "μS/cm at 25 °C", "50–1500 in natural waters"],
        ["TDS / TSS / TS", "Dissolved / Suspended / Total solids", "mg/L", "TDS drinking: 500 (acceptable)"],
        ["NTU", "Nephelometric turbidity unit", "NTU", "1 (acceptable), 5 (rejection)"],
        ["Hazen (TCU)", "Colour unit (Pt–Co scale)", "Hazen", "5 (acceptable), 15 (rejection)"],
        ["TON", "Threshold odour number", "dimensionless", "1–3 typical raw water"],
        ["DO", "Dissolved oxygen", "mg O₂/L", "9.2 at 20 °C (saturation)"],
        ["BOD₅", "5-day biochemical oxygen demand", "mg O₂/L", "1–2 clean stream; 200–400 raw sewage"],
        ["L₀ (or BOD_u)", "Ultimate / first-stage BOD", "mg O₂/L", "BOD₅ ≈ 0.68 L₀ (k = 0.1/day)"],
        ["k (k₁)", "BOD rate constant", "day⁻¹", "0.1 base-10 ≡ 0.23 base-e at 20 °C"],
        ["COD, TOC, ThOD", "Chemical / total organic carbon / theoretical oxygen demand", "mg O₂/L; mg C/L; mg O₂/L", "COD ≥ BOD always"],
        ["TH / CH / NCH", "Total / carbonate / non-carbonate hardness", "mg/L as CaCO₃", "TH: 200 acceptable, 600 rejection"],
        ["P & T", "Phenolphthalein & Total alkalinity (titration)", "mg/L as CaCO₃", "P to pH 8.3, T to pH 4.5"],
        ["MPN index", "Most probable number of coliforms", "per 100 mL", "0 for potable (95% confidence)"],
        ["CFU", "Colony-forming units (membrane filter)", "per 100 mL", "0 for potable"],
      ],
      caption: "Master symbol table — bookmark this, every numerical speaks this language",
    },
    {
      type: "callout",
      variant: "exam",
      text: "GATE tests units MORE than math: 'as CaCO₃' missing from your answer = 2–4× error; k in base-10 (0.1/day) vs base-e (0.23/day) = same physics, different bookkeeping; meq/L ↔ mg/L as CaCO₃ is just ×50 or ÷50.",
    },

    // ==================== §1 THE 3-CATEGORY MAP ====================
    { type: "h2", text: "§1 · The 3-Category Map — How Water Is Judged", id: "wqp-map" },
    {
      type: "p",
      text: "Every water-quality parameter belongs to one of three families, and each family is measured in a fundamentally different way. GATE loves combining 'which category' classification with one numerical from the same question stem.",
    },
    {
      type: "table",
      headers: ["Category", "What it answers", "How it is fundamentally measured", "Examples"],
      rows: [
        ["Physical", "Aesthetics — will I drink it? (look, taste, feel)", "Sensory or instrumental — directly measurable, NO chemical reaction involved", "Turbidity, colour, taste & odour, temperature, TDS, TSS, EC"],
        ["Chemical", "Health + treatment-design basis — what is dissolved?", "Concentration-based (mg/L) via titration, colorimetry/spectrophotometry, electrochemical or instrumental methods", "pH, hardness, alkalinity, Cl⁻, SO₄²⁻, F⁻, NO₃⁻, heavy metals, DO, BOD, COD, TOC"],
        ["Biological", "Pathogen risk — is there faecal contamination?", "Indicator-organism based (MPN or membrane filtration) — an INDIRECT proxy for pathogen risk, never a direct pathogen count", "Total coliform, E. coli, faecal coliform, HPC, pathogens (bacteria/viruses/protozoa)"],
      ],
      caption: "Physical = sensory/instrumental · Chemical = concentration-based · Biological = indicator-based",
    },
    {
      type: "callout",
      variant: "tip",
      text: "One-line memory: Physical = what you sense, Chemical = what's dissolved, Biological = who's living in it. DO/BOD/COD live in the chemical family even though BOD needs microbes — the measurement is an oxygen-demand (chemical) quantity.",
    },

    // ==================== §2 PHYSICAL ====================
    { type: "h2", text: "§2 · Physical Parameters — One by One", id: "wqp-physical" },
    { type: "h3", text: "Turbidity — the disinfection gatekeeper" },
    {
      type: "definition",
      term: "Turbidity",
      text: "The cloudiness of water caused by suspended colloidal matter (clay, silt, organic particles, plankton, microbes) that scatters light. Measured by NEPHELOMETRY — a nephelometer measures light scattered at 90° to the incident beam, reported as NTU (nephelometric turbidity units), calibrated against formazin polymer standards. (The old Jackson candle turbidimeter gave JTU ≈ silica equivalence — historically asked, now obsolete.)",
    },
    {
      type: "ul",
      items: [
        "BIS 10500:2012 — acceptable 1 NTU, permissible (rejection above) 5 NTU",
        "Why 1 NTU matters: turbidity SHIELDS pathogens from chlorine → disinfection efficiency collapses when turbidity rises; WHO wants < 1 NTU where disinfection is the only barrier",
        "Turbidity ≠ TSS: turbidity is an optical property of colloids; TSS is a gravimetric measurement of larger suspended solids",
      ],
    },
    { type: "h3", text: "Colour & Taste/Odour — the acceptance parameters" },
    {
      type: "ul",
      items: [
        "Colour: Pt–Co (platinum–cobalt) = Hazen scale; TRUE colour (after filtration, dissolved) vs APPARENT colour (unfiltered). BIS: acceptable 5, rejection above 15 Hazen. Yellow colour → iron/manganese or humics; yellow-green → algae; black → MnO₂/industrial",
        "Taste & odour: no numeric BIS scale — the requirement itself is qualitative: 'agreeable'. Quantified for design via TON = (A + B)/A, where A = sample volume and B = odour-free distilled water added to JUST reach the detection threshold",
        "Odour causes: alive algae (geosmin), decomposing organics (H₂S), industrial phenols (medicine taste even at μg/L with chlorination → chlorophenols)",
      ],
    },
    {
      type: "formula",
      text: "TON = (A + B) / A",
      caption: "A = mL of sample, B = mL of odour-free water added; TON 1 → no perceptible odour",
    },
    { type: "h3", text: "Temperature — the invisible director" },
    {
      type: "ul",
      items: [
        "No BIS limit — but temperature silently controls everything: DO saturation ↓ as T↑ (14.6 mg/L at 0 °C → 9.2 at 20 °C → 7.6 at 30 °C)",
        "Reaction & biological rates ↑ with T (BOD k rises ~4.7%/°C via θ = 1.047); viscosity ↓ (settling faster in warm water); organism growth shifts",
        "Most preferred domestic supply: 10–25 °C; > 25 °C tastes 'flat/warm', < 10 °C 'tasteless'",
      ],
    },
    { type: "h3", text: "The Solids Family — TS = TSS + TDS" },
    {
      type: "chart",
      chartType: "line",
      title: "DO Saturation vs Temperature (freshwater, 1 atm)",
      labels: ["0", "5", "10", "15", "20", "25", "30", "35"],
      series: [{ name: "DO saturation (mg/L)", values: [14.6, 12.8, 11.3, 10.2, 9.2, 8.3, 7.6, 7.0], color: "#0d9488" }],
      xLabel: "Temperature (°C)",
      yLabel: "DO (mg/L)",
      caption: "Hot water holds less oxygen — the single most-tested physical fact in stream-quality questions",
    },
    {
      type: "steps",
      title: "Solids determination (the GATE procedure)",
      steps: [
        { label: "1 · Total solids (TS)", detail: "Evaporate a well-mixed unfiltered sample at 103–105 °C, weigh residue → TS mg/L" },
        { label: "2 · Split by filtration", detail: "Filter through a 0.45 μm glass-fibre filter: the RETAINED dried residue = TSS (suspended, non-filterable); the FILTRATE's residue = TDS (dissolved, filterable)" },
        { label: "3 · Organic/inorganic split", detail: "Ignite each residue at 550 °C: mass lost = VOLATILE (VSS — organics, food for microbes), mass remaining = FIXED/ash (inorganics)" },
      ],
    },
    {
      type: "formula",
      text: "TS = TSS + TDS ;  TDS (mg/L) ≈ 0.64 × EC (μS/cm)",
      caption: "EC↔TDS factor ranges 0.55–0.75 depending on ionic composition; 0.64 is the standard quick estimate",
    },
    {
      type: "ul",
      items: [
        "TDS BIS: acceptable 500 mg/L, rejection above 2000 mg/L; > 500 gives a brackish/alkaline taste; < 500 tastes 'bland'",
        "EC is a PROXY for TDS — it measures how well water conducts (ions carry charge). Distilled water: 0.5–3 μS/cm; seawater ≈ 50,000 μS/cm",
        "TSS has NO BIS drinking limit — turbidity (5 NTU) acts as its surrogate in the standard",
      ],
    },
    {
      type: "callout",
      variant: "exam",
      text: "A sample reads 3 NTU → FAILS acceptable (1) but PASSES permissible (5): supply allowed only 'in the absence of any alternate source' and it needs coagulation–filtration to reach < 1 NTU so chlorination can work. This acceptable-vs-permissible judgement IS a GATE question format.",
    },

    // ==================== §3 CHEMICAL ====================
    { type: "h2", text: "§3 · Chemical Parameters — Health & Design Basis", id: "wqp-chemical" },
    { type: "h3", text: "pH — the only parameter with NO relaxation" },
    {
      type: "p",
      text: "pH = −log₁₀ a(H⁺). At 25 °C, Kw = [H⁺][OH⁻] = 10⁻¹⁴ → pH + pOH = 14 and neutrality is pH 7.00. BIS 10500:2012: acceptable 6.5–8.5 and there is NO permissible relaxation — both ends are strict. Measured electrometrically (glass electrode vs reference electrode) or by indicator papers for field work.",
    },
    {
      type: "callout",
      variant: "warning",
      text: "Neutrality is pH 7 only at 25 °C. Kw shrinks as temperature drops (pH_neutral = 7.47 at 0 °C) and grows as it rises (pH_neutral ≈ 6.1 at 100 °C). 'pH 7 is always neutral' is a planted trap.",
    },
    { type: "h3", text: "Hardness — the soap-consumer (Ca²⁺ + Mg²⁺ ONLY)" },
    {
      type: "definition",
      term: "Total Hardness (TH)",
      text: "Sum of polyvalent cation concentrations (essentially Ca²⁺ + Mg²⁺) expressed as mg/L as CaCO₃. Sources: limestone (CaCO₃), dolomite CaMg(CO₃)₂, gypsum CaSO₄·2H₂O dissolution. Na⁺, K⁺, Cl⁻, SO₄²⁻ NEVER cause hardness. BIS: acceptable 200, rejection above 600 mg/L as CaCO₃.",
    },
    {
      type: "definition",
      term: "Carbonate (temporary) vs Non-carbonate (permanent) hardness",
      text: "CH = min(TH, Alkalinity) — the hardness associated with HCO₃⁻/CO₃²⁻, removable by BOILING: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O and Mg(HCO₃)₂ → Mg(OH)₂↓ + 2CO₂↑. NCH = TH − CH (when TH > Alkalinity; else 0) — associated with SO₄²⁻/Cl⁻/NO₃⁻, NOT removed by boiling; needs lime–soda, ion exchange (zeolite/resin) or RO.",
    },
    {
      type: "formula",
      text: "TH = [Ca²⁺] × (50/20) + [Mg²⁺] × (50/12.15) = 2.5[Ca²⁺] + 4.12[Mg²⁺]",
      caption: "All in mg/L; multipliers are just EW(CaCO₃)/EW(ion)",
    },
    {
      type: "table",
      headers: ["Class", "TH (mg/L as CaCO₃)", "Reading of 200/600 limits"],
      rows: [
        ["Soft", "0–60", "Well within acceptable"],
        ["Moderately hard", "61–120", "Within acceptable"],
        ["Hard", "121–200", "Acceptable limit ends at 200"],
        ["Very hard", "201–600", "Above acceptable, below rejection — supply permissible zone"],
        ["Excessive", "> 600", "Cause for rejection"],
      ],
      caption: "Hardness classification vs BIS 10500:2012 limits",
    },
    {
      type: "callout",
      variant: "info",
      text: "EDTA complexometric titration (IS 3025-21): buffer to pH 10 with NH₄Cl + NH₄OH, add Eriochrome Black T (EBT). Ca²⁺/Mg²⁺–EBT complex is WINE-RED; EDTA chelates the metals more strongly → endpoint releases free EBT = SKY BLUE. 1 mL of 0.01 M EDTA ≡ 1 mg CaCO₃. For Ca-only: raise pH > 12 (Mg precipitates as Mg(OH)₂), titrate with murexide indicator; Mg hardness = TH − Ca hardness.",
    },
    { type: "h3", text: "Alkalinity — the acid-neutralising capacity" },
    {
      type: "p",
      text: "Alkalinity = water's capacity to neutralise strong acid, contributed by HCO₃⁻, CO₃²⁻ and OH⁻ (plus minor contributors like silicates, phosphates, organics), always reported as mg/L as CaCO₃. In most natural waters (pH 6–8.5) bicarbonate is the only form present. BIS: acceptable 200, rejection above 600 mg/L as CaCO₃.",
    },
    {
      type: "formula",
      text: "Alkalinity (mg/L as CaCO₃) = (mL of H₂SO₄/HCl × N × 50,000) / mL sample",
      caption: "Same titration skeleton as every 'mg/L as CaCO₃' calculation — 50,000 = EW(CaCO₃) × 1000",
    },
    {
      type: "table",
      headers: ["Titration result (as CaCO₃)", "OH⁻ alkalinity", "CO₃²⁻ alkalinity", "HCO₃⁻ alkalinity"],
      rows: [
        ["P = 0", "0", "0", "T (all bicarbonate)"],
        ["P < T/2", "0", "2P", "T − 2P"],
        ["P = T/2", "0", "T (all carbonate)", "0"],
        ["P > T/2", "2P − T", "2(T − P)", "0"],
        ["P = T", "T (all hydroxide)", "0", "0"],
      ],
      caption: "P–T speciation table: P = phenolphthalein alkalinity (titrate to pH 8.3, pink→colourless), T = total alkalinity (continue to methyl-orange end point ≈ pH 4.5). OH⁻ and HCO₃⁻ can never coexist (they neutralise each other).",
    },
    {
      type: "callout",
      variant: "exam",
      text: "The P–T table is a guaranteed 2-mark pattern: they give two titration volumes, ask for the three alkalinity forms. Remember the two impossible mixtures: OH⁻+HCO₃⁻ never coexist; P > T/2 ⇒ OH⁻ present ⇒ HCO₃⁻ = 0.",
    },
    { type: "h3", text: "Chloride, Sulphate, Fluoride, Nitrate — the anion quartet" },
    {
      type: "table",
      headers: ["Parameter", "Method & reagents", "BIS 10500:2012 (acceptable / rejection)", "Why GATE cares"],
      rows: [
        ["Chloride (Cl⁻)", "Mohr's argentometric method: titrate with AgNO₃, K₂CrO₄ indicator; end point = first persistent BRICK-RED Ag₂CrO₄ precipitate (works pH 6.5–9)", "250 / 1000 mg/L", "Sewage & industrial contamination indicator; > 250 tastes salty; brackish water"],
        ["Sulphate (SO₄²⁻)", "Turbidimetric with BaCl₂ (BaSO₄ suspension) or gravimetric", "200 / 400 mg/L", "> ~600 mg/L with Mg → laxative (Epsom-salt effect); > 500 tastes bitter"],
        ["Fluoride (F⁻)", "SPADNS colorimetric (zirconium–SPADNS lake, λ 570 nm) or ion-selective electrode", "1.0 / 1.5 mg/L", "< 0.5 → dental caries; > 1.5 → fluorosis (mottled teeth → skeletal at chronic high dose). Endemic belt: Rajasthan, AP, Telangana"],
        ["Nitrate (NO₃⁻)", "UV at 220 nm or salicylate/colorimetric; ion chromatography", "45 / 45 mg/L — NO relaxation", "Methaemoglobinaemia (blue-baby syndrome) in infants < 6 months; agricultural run-off signature"],
      ],
      caption: "The anion quartet — learn reagent + limits + one health hook each",
    },
    { type: "h3", text: "Iron, Manganese & Heavy metals — trace but strict" },
    {
      type: "table",
      headers: ["Metal", "BIS 10500:2012 (acceptable / permissible)", "Method", "Health / nuisance hook"],
      rows: [
        ["Iron (as Fe)", "0.3 / 0.3 — NO relaxation (2012 removed the older 1.0)", "1,10-phenanthroline colorimetry (λ 510 nm)", "Staining, metallic taste; red water"],
        ["Manganese (as Mn)", "0.1 / 0.3", "Persulphate/periodate colorimetry", "Black stains, central-nervous effects at high dose"],
        ["Arsenic (as As)", "0.01 / 0.05", "AAS/hydride generation", "Skin cancer, keratosis — West Bengal/Bihar belt groundwater"],
        ["Lead (as Pb)", "0.01 / 0.01 — NO relaxation (post-amendment; older books print 0.05)", "AAS", "Neurotoxin, especially children — no safe level"],
        ["Cadmium (as Cd)", "0.003 / 0.003 — NO relaxation", "AAS", "Itai-itai disease, kidney damage"],
        ["Chromium (as Cr)", "0.05 / 0.05 — NO relaxation", "AAS / diphenylcarbazide colorimetry (Cr(VI), λ 540 nm)", "Cr(VI) carcinogenic — tannery discharge"],
        ["Mercury (as Hg)", "0.001 / 0.001 — NO relaxation", "Cold-vapour AAS", "Minamata disease; bioaccumulates as methyl-Hg"],
      ],
      caption: "Heavy metals: measured by AAS/ICP (atomic absorption / inductively coupled plasma); limits are the exam question",
    },

    // ==================== §4 OXYGEN FAMILY ====================
    { type: "h2", text: "§4 · The Oxygen Family — DO · BOD · COD · TOC · ThOD", id: "wqp-oxygen" },
    {
      type: "p",
      text: "This cluster is the highest-yield numerical zone of Section 2 AND the operating vocabulary of wastewater engineering (Section 5). DO/BOD/COD are pollution & design parameters — they have NO BIS drinking-water limits (you don't drink BOD). Learn them as one family.",
    },
    { type: "h3", text: "DO — Dissolved Oxygen" },
    {
      type: "ul",
      items: [
        "Saturation values (freshwater, 1 atm): 14.6 (0 °C) · 12.8 (5) · 11.3 (10) · 10.2 (15) · 9.2 (20) · 8.3 (25) · 7.6 (30) · 7.0 (35 °C) mg/L — T↑ ⇒ sat↓; salinity↑ ⇒ sat↓; altitude↑ (P↓) ⇒ sat↓",
        "Clean surface water: 7–9 mg/L; fish need ≥ 4–5 mg/L; below 4 mg/L = stress, below 2 mg/L most fish die (anaerobes take over)",
        "% saturation = (measured DO / saturation DO at that T) × 100 — > 100% = supersaturation (algal blooms), < 60% = organic pollution stress",
        "Measured by (a) Winkler titration (iodometric) — the lab classic, (b) membrane-covered Clark-type DO probe — the field/continuous method",
      ],
    },
    {
      type: "steps",
      title: "Winkler method — the reaction chain (memorise as 4 moves)",
      steps: [
        { label: "1 · Fix the O₂", detail: "Add MnSO₄ then alkaline KI (+ NaN₃ azide to kill nitrite interference): Mn²⁺ + 2OH⁻ → Mn(OH)₂ (white), then dissolved O₂ oxidises it: 2Mn(OH)₂ + O₂ → 2MnO(OH)₂ — a BROWN precipitate. The oxygen is now chemically 'locked' (samples can be stored)" },
        { label: "2 · Liberate I₂", detail: "Acidify with conc. H₂SO₄: Mn(IV) oxidises I⁻ → I₂ (brown iodine). Stoichiometry: 1 mol O₂ ≡ 2 mol I₂" },
        { label: "3 · Titrate I₂", detail: "Titrate liberated iodine with standard Na₂S₂O₃ using STARCH indicator: I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻; end point blue → colourless. 1 mol I₂ ≡ 2 mol thiosulfate" },
        { label: "4 · Compute DO", detail: "DO = (mL Na₂S₂O₃ × N × 8000) / mL sample. 8000 = eq. wt. of O₂ in this reaction (32/4) × 1000. Handy: with 0.025 N thiosulfate and a 200 mL sample, DO (mg/L) = titre in mL, numerically" },
      ],
    },
    { type: "h3", text: "BOD — Biochemical Oxygen Demand" },
    {
      type: "definition",
      term: "BOD₅ (standard)",
      text: "The O₂ consumed by aerobic micro-organisms decomposing the organic matter of a sample held 5 DAYS at 20 °C in the DARK (dark = no algal O₂ production), in a 300 mL airtight BOD bottle. It measures only the BIODEGRADABLE fraction. Clean stream 1–2 mg/L; raw municipal sewage 200–400 mg/L (India typically 200–300); treated effluent standard < 30 mg/L (10 for eco-sensitive zones).",
    },
    {
      type: "formula",
      text: "BOD₅ = (D₁ − D₂) / P    where P = V_sample / V_bottle (dilution FRACTION, not %)",
      caption: "D₁ = initial DO of diluted sample; D₂ = DO after 5 days at 20 °C. Seeded correction: BOD₅ = [(D₁−D₂) − (B₁−B₂)f] / P",
    },
    {
      type: "formula",
      text: "BOD_t = L₀(1 − 10^(−kt)) = L₀(1 − e^(−k't))    ;    k(T) = k(20)·θ^(T−20), θ = 1.047",
      caption: "base-10 k ≈ 0.1/day ≡ base-e k' ≈ 0.23/day at 20 °C — SAME physics, check which one the question uses. BOD₅ = L₀(1 − 10^(−0.5)) ≈ 0.68 L₀",
    },
    {
      type: "diagram",
      visualId: "bod-curve",
    },
    {
      type: "ul",
      items: [
        "L₀ = ultimate (first-stage, carbonaceous) BOD — the total biodegradable organic matter; BOD₅ captures ~68% of it at k = 0.1/day",
        "BOD REMAINING at time t = L₀·10^(−kt); BOD EXERTED (used) = L₀ − remaining = L₀(1 − 10^(−kt))",
        "Second-stage (nitrogenous) BOD begins ~8–10 days when nitrifiers oxidise NH₄⁺ — one reason the test stops at 5 days",
        "Dilution water is seeded with bacterial culture for industrial/toxic samples; blank B₁–B₂ corrects for the seed's own demand",
      ],
    },
    { type: "h3", text: "COD — Chemical Oxygen Demand" },
    {
      type: "steps",
      title: "COD test (dichromate reflux, Standard Methods)",
      steps: [
        { label: "1 · Reflux", detail: "Sample + known excess K₂Cr₂O₇ + conc. H₂SO₄ + Ag₂SO₄ catalyst (oxidises straight-chain organics) + HgSO₄ (masks Cl⁻ interference) — 2 h reflux at ~147 °C" },
        { label: "2 · Back-titrate", detail: "Titrate the UNCONSUMED dichromate with standard FAS (ferrous ammonium sulphate) using ferroin indicator; run a distilled-water BLANK identically (end point: blue-green → reddish-brown)" },
        { label: "3 · Compute", detail: "COD = (a − b) × N × 8000 / V_sample(mL), where a = blank FAS titre, b = sample FAS titre. The 8000 again = (EW of O₂ = 8) × 1000" },
      ],
    },
    {
      type: "ul",
      items: [
        "COD ≥ BOD ALWAYS (dichromate also oxidises refractory/toxic organics microbes can't touch); typically COD/BOD ≈ 1.6–2.5 for raw municipal sewage",
        "Biodegradability index BOD₅/COD: > 0.4–0.5 → readily biodegradable (biological treatment is fine); 0.3–0.4 → moderate; < 0.3 → refractory/toxic (need chemical pretreatment)",
        "Speed comparison: BOD₅ 5 days · COD 2–3 hours · TOC minutes",
        "KMnO₄-based COD (older 'permanganate value') underestimates — dichromate is the legal standard",
      ],
    },
    { type: "h3", text: "TOC & ThOD" },
    {
      type: "ul",
      items: [
        "TOC: catalytic combustion ~680 °C converts all organic carbon → CO₂, measured by NDIR; fast but does NOT directly measure O₂ demand (correlations are empirical)",
        "ThOD: the exact STOICHIOMETRIC O₂ for complete mineralisation. Glucose: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O ⇒ 192 g O₂ per 180 g glucose ⇒ 1.067 g O₂ per g. Nitrogenous add-on: NH₃ → NO₃⁻ consumes 2 mol O₂ per mol N (nitrification)",
        "Order of magnitude for one waste: ThOD ≥ COD ≥ BOD_u ≥ BOD₅ (COD reaches ~80–90% of ThOD for biodegradable matter)",
      ],
    },
    {
      type: "chart",
      chartType: "bar",
      title: "Typical Wastewater Parameter Values (mg/L)",
      labels: ["BOD₅", "COD", "TOC", "TSS", "TDS"],
      series: [
        { name: "Raw sewage", values: [250, 500, 150, 220, 450], color: "#ef4444" },
        { name: "Treated effluent", values: [20, 75, 15, 15, 350], color: "#10b981" },
      ],
      xLabel: "Parameter",
      yLabel: "mg/L",
      caption: "Raw vs treated municipal wastewater — typical Indian STP values (CPCB)",
    },
    {
      type: "table",
      headers: ["", "BOD₅", "COD", "TOC", "ThOD"],
      rows: [
        ["What it measures", "Biodegradable organics", "ALL chemically oxidisable organics", "All organic carbon", "Stoichiometric O₂ need"],
        ["Agent / method", "Microbes + O₂ (5 d, 20 °C, dark)", "K₂Cr₂O₇/H₂SO₄ reflux 2 h", "Combustion 680 °C → NDIR", "Balanced equation"],
        ["Time", "5 days", "2–3 hours", "Minutes", "Pen and paper"],
        ["Unit", "mg O₂/L", "mg O₂/L", "mg C/L", "mg O₂/L"],
        ["GATE hook", "0.68 L₀; dilution P", "≥ BOD; ratio 1.6–2.5", "Fastest", "Glucose 1.067 g O₂/g"],
      ],
      caption: "The oxygen-demand family on one card",
    },

    // ==================== §5 BIOLOGICAL ====================
    { type: "h2", text: "§5 · Biological Parameters — The Indicator System", id: "wqp-biological" },
    {
      type: "p",
      text: "Detecting each pathogen directly is impractical — they are few, fragile, and hard to culture. Instead we measure INDICATOR ORGANISMS: microbes that are always present in faeces in huge numbers, survive at least as long as pathogens, are easy to detect, and are themselves non-pathogenic. The coliform group fills this role.",
    },
    {
      type: "ul",
      items: [
        "TOTAL COLIFORMS: Gram-negative, non-spore-forming rods that ferment lactose with gas + acid at 35 °C in 24–48 h — a broad group including soil types",
        "FAECAL (THERMOTOLERANT) COLIFORMS: the sub-group that also ferments at 44.5 °C — stronger evidence of warm-blooded-source pollution",
        "E. COLI: the faecal-specific member (indole +, β-glucuronidase +) — the definitive faecal indicator",
        "Faecal streptococci / Enterococci: secondary indicators, more chlorine-resistant than coliforms — useful when coliforms have already died",
      ],
    },
    {
      type: "callout",
      variant: "exam",
      text: "BIS 10500:2012 zero-tolerance clause: both TOTAL COLIFORMS and E. COLI 'shall not be detectable in any 100 mL sample'. The old '< 10/100 mL' belongs to IS 10500:1991 — a deliberate trap in options.",
    },
    { type: "h3", text: "How coliforms are counted — MPN vs Membrane Filtration" },
    {
      type: "table",
      headers: ["", "MPN (multiple-tube fermentation)", "Membrane filtration (MF)"],
      rows: [
        ["Principle", "Statistical estimate from POSITIVE (gas-producing) tubes", "DIRECT count of colonies"],
        ["Setup", "15 tubes = 5 tubes × 3 dilutions (typically 10, 1, 0.1 mL)", "Filter known volume through 0.45 μm membrane, incubate on m-Endo agar 35 °C/24 h"],
        ["Stages", "Presumptive (LSTB, gas) → Confirmed (BGLB / EMB) → Completed", "Single step + verification of sheen colonies"],
        ["Readout", "MPN index per 100 mL from MPN tables (95% confidence limits)", "CFU/100 mL = colonies × 100 / mL filtered (green-metallic-sheen colonies)"],
        ["Limits", "Turbid or toxic samples OK; slow (48 h+)", "Fast, precise — but clogged membranes & toxic metals interfere; needs low turbidity"],
      ],
      caption: "MPN vs MF — both are Section 3 staples; both feed Section 5 disinfection design",
    },
    {
      type: "ul",
      items: [
        "MPN is a most-PROBABLE-number statistical estimate, never a direct count — GATE has tested this wording",
        "Example: tube combination 5-2-0 (10/1/0.1 mL) → MPN index 50 per 100 mL → water is UNFIT (potable must be zero detectable)",
        "Heterotrophic plate count (HPC/SPC): total culturable bacteria — regrowth in distribution mains, not a faecal indicator",
      ],
    },
    { type: "h3", text: "The pathogens behind the indicators" },
    {
      type: "table",
      headers: ["Class", "Organisms", "Disease", "GATE hook"],
      rows: [
        ["Bacteria", "Vibrio cholerae · Salmonella typhi · Shigella spp. · E. coli O157:H7", "Cholera · typhoid · bacillary dysentery · gastroenteritis", "Classic waterborne trio"],
        ["Viruses", "Poliovirus · Hepatitis A & E · Rotavirus · Norovirus", "Poliomyelitis · infectious hepatitis · gastroenteritis", "Smaller than bacteria — harder to filter, more chlorine-resistant than coliforms"],
        ["Protozoa", "Entamoeba histolytica · Giardia lamblia · Cryptosporidium", "Amoebic dysentery · giardiasis · cryptosporidiosis", "CHLORINE-RESISTANT cysts/oocysts — need filtration, ozone or UV"],
        ["Helminths", "Ascaris · Schistosoma", "Ascariasis · schistosomiasis", "Enormous removal in any decent treatment; snail-host cycle"],
      ],
      caption: "Pathogen classes — the reason a 'safe coliform result' is not absolute safety",
    },
    {
      type: "callout",
      variant: "warning",
      text: "The indicator system's blind spot: coliforms are LESS chlorine-resistant than Giardia/Cryptosporidium oocysts. A 0-coliform, chlorinated water can still carry protozoa — this is why treatment plants add COAGULATION + FILTRATION before disinfection (log-removal credits) and why turbidity < 1 NTU is non-negotiable.",
    },

    // ==================== §6 SAMPLING ====================
    { type: "h2", text: "§6 · Sampling & Preservation — Garbage In, Garbage Out", id: "wqp-sampling" },
    {
      type: "steps",
      title: "The generic sampling → testing → classification flow",
      steps: [
        { label: "1 · Collect correctly", detail: "Biological → STERILE bottle (add Na₂S₂O₃ if residual chlorine is present, to neutralise it); metals → ACID-WASHED bottle, preserve with HNO₃ to pH < 2 (holds ~6 months); residual chlorine/photosensitive params → OPAQUE bottle, analyse immediately; general → fill with no air space, cool 4 °C dark" },
        { label: "2 · Apply the parameter-specific test", detail: "Nephelometric (turbidity) · titrimetric (alkalinity, hardness, chloride, DO) · colorimetric (F⁻, NO₃⁻, PO₄³⁻, Fe) · biological (MPN/MF) · instrumental (AAS/ICP for metals, GC-MS for organics)" },
        { label: "3 · Compare against BIS acceptable vs permissible", detail: "Classify: potable (≤ acceptable) / permissible-only-in-absence-of-alternative (≤ permissible) / reject (> permissible or violates a no-relaxation clause)" },
      ],
    },
    {
      type: "ul",
      items: [
        "Grab sample = one moment (rivers, taps); composite (24 h, flow-proportional) = wastewater & treatment-plant performance assessment",
        "Shortest hold times rule the schedule: DO and residual Cl — immediate; coliforms — 6 h (24 h max, chilled); BOD — 24 h at 4 °C",
        "Sample volume ≥ 2 L for routine physical+chemical work; never rinse bottles containing preservatives",
      ],
    },

    // ==================== §7 BIS MASTER TABLE ====================
    { type: "h2", text: "§7 · BIS 10500:2012 — The Master Table", id: "wqp-bis" },
    {
      type: "p",
      text: "The philosophy: ACCEPTABLE = the target quality (what you should get). PERMISSIBLE = the ceiling allowed ONLY in the absence of an alternate source, and only when nothing worse is available. 'No relaxation' = the limit is absolute — no exemption exists. Learn the numbers as pairs: acceptable/permissible.",
    },
    {
      type: "table",
      headers: ["Parameter", "Acceptable", "Permissible (rejection above)", "Note"],
      rows: [
        ["Turbidity", "1 NTU", "5 NTU", "Shields pathogens from chlorine"],
        ["Colour", "5 Hazen", "15 Hazen", "Pt–Co scale"],
        ["Taste & odour", "Agreeable", "Agreeable", "The requirement itself is qualitative"],
        ["TDS", "500 mg/L", "2000 mg/L", "≈ 0.64 × EC"],
        ["pH", "6.5–8.5", "NO relaxation", "Only parameter with a range limit"],
        ["Total hardness (as CaCO₃)", "200", "600", "mg/L as CaCO₃"],
        ["Total alkalinity (as CaCO₃)", "200", "600", "mg/L as CaCO₃"],
        ["Calcium (as Ca)", "75 mg/L", "200 mg/L", ""],
        ["Magnesium (as Mg)", "30 mg/L", "100 mg/L", ""],
        ["Chloride", "250 mg/L", "1000 mg/L", "Sewage/industrial indicator"],
        ["Sulphate", "200 mg/L", "400 mg/L", "> ~600 with Mg → laxative"],
        ["Fluoride", "1.0 mg/L", "1.5 mg/L", "< 0.5 caries; > 1.5 fluorosis"],
        ["Nitrate (as NO₃)", "45 mg/L", "45 mg/L — NO relaxation", "Blue-baby syndrome"],
        ["Iron (as Fe)", "0.3 mg/L", "0.3 — NO relaxation", "2012 removed older 1.0"],
        ["Manganese (as Mn)", "0.1 mg/L", "0.3 mg/L", ""],
        ["Arsenic (as As)", "0.01 mg/L", "0.05 mg/L", "Skin cancer belt: WB/Bihar"],
        ["Lead (as Pb)", "0.01 mg/L", "0.01 — NO relaxation", "Post-amendment; old books 0.05"],
        ["Cadmium", "0.003 mg/L", "0.003 — NO relaxation", ""],
        ["Chromium (as Cr)", "0.05 mg/L", "0.05 — NO relaxation", "Cr(VI) carcinogen"],
        ["Mercury", "0.001 mg/L", "0.001 — NO relaxation", "Minamata"],
        ["Total coliforms", "Not detectable in any 100 mL", "— (no relaxation)", "Zero-tolerance clause"],
        ["E. coli", "Not detectable in any 100 mL", "— (no relaxation)", "Zero-tolerance clause"],
      ],
      caption: "BIS 10500:2012 drinking-water master table (all mg/L unless stated; as amended)",
    },
    {
      type: "chart",
      chartType: "bar",
      title: "Acceptable vs Permissible — the headroom pattern",
      labels: ["TDS", "Chloride", "Hardness", "Alkalinity", "Sulphate", "Turbidity (×100)"],
      series: [
        { name: "Acceptable", values: [500, 250, 200, 200, 200, 100], color: "#10b981" },
        { name: "Permissible", values: [2000, 1000, 600, 600, 400, 500], color: "#f59e0b" },
      ],
      xLabel: "Parameter",
      yLabel: "mg/L (turbidity ×100 = NTU ×100)",
      caption: "The 'no relaxation club' is deliberately absent — pH, nitrate, coliforms, E. coli, Pb, Cd, Cr, Hg, Fe have NO second limit",
    },
    {
      type: "callout",
      variant: "exam",
      text: "THE NO-RELAXATION CLUB (a repeated MSQ): pH · Nitrate · Total coliforms · E. coli · Iron (0.3) · Lead (0.01) · Cadmium (0.003) · Chromium (0.05) · Mercury (0.001). If a question says 'which parameter has only ONE limit' — answer from this list.",
    },

    // ==================== §8 METHODS ====================
    { type: "h2", text: "§8 · Lab Methods & Reagents — The Matching Bank", id: "wqp-methods" },
    {
      type: "table",
      headers: ["Parameter", "Method", "Reagents", "Indicator → end point"],
      rows: [
        ["pH", "Electrometric", "Buffer std. 4, 7, 9.2", "Glass vs reference electrode"],
        ["Alkalinity", "Acid titration", "0.02 N H₂SO₄/HCl", "Phenolphthalein → pH 8.3; methyl orange → pH ~4.5"],
        ["Total hardness", "EDTA complexometric", "0.01 M EDTA, NH₄Cl+NH₄OH buffer (pH 10)", "EBT: wine-red → sky blue"],
        ["Ca hardness", "EDTA (Mg masked)", "NaOH to pH > 12", "Murexide: pink/purple → violet"],
        ["Chloride", "Mohr (argentometric)", "AgNO₃ + K₂CrO₄", "First persistent brick-red Ag₂CrO₄"],
        ["DO", "Winkler (azide mod.)", "MnSO₄ · alkali-KI-NaN₃ · H₂SO₄ · Na₂S₂O₃", "Starch: blue → colourless"],
        ["BOD₅", "Dilution + Winkler", "Seeded dilution water, 300 mL bottle", "DO before/after 5 d at 20 °C, dark"],
        ["COD", "Dichromate reflux", "K₂Cr₂O₇ · H₂SO₄ · Ag₂SO₄ (cat.) · HgSO₄ (Cl⁻ mask)", "Ferroin: blue-green → reddish-brown (FAS)"],
        ["TOC", "Combustion-NDIR", "Catalyst ~680 °C", "CO₂ detector"],
        ["Sulphate", "Turbidimetric", "BaCl₂ (BaSO₄ suspension)", "Nephelometer"],
        ["Fluoride", "SPADNS colorimetry", "Zr–SPADNS lake, λ 570 nm", "Colour fades with F⁻"],
        ["Nitrate", "UV / colorimetry", "λ 220 nm (direct UV)", "Calibration curve"],
        ["Phosphate", "Molybdenum-blue", "(NH₄)₆Mo₇O₂₄ + ascorbic acid, λ 880 nm", "Blue colour"],
        ["Ammonia", "Nessler / phenate", "K₂HgI₄ (Nessler), λ 410 nm", "Yellow-brown"],
        ["Iron", "Phenanthroline", "1,10-phenanthroline, λ 510 nm", "Orange-red Fe(II) complex"],
      ],
      caption: "Parameter ↔ reagent ↔ indicator — GATE's matching-question bank. Read chain-wise: reaction → purpose → end point → formula",
    },
    { type: "h3", text: "Beer–Lambert law — the engine behind every colour method" },
    {
      type: "p",
      text: "All colorimetric methods above share one law: absorbance A = log₁₀(I₀/I) = ε·b·c — absorbance is proportional to concentration c (mol/L), path length b (cm) and molar absorptivity ε (L·mol⁻¹·cm⁻¹). Build a calibration curve from standards, measure the unknown's A, read c = A/(ε·b). Tested directly: GATE ES 2026 Q.52 (chromate calibration graph, slope 0.208 L·mg⁻¹·cm⁻¹, A = 0.35 → c ≈ 1.68 mg/L).",
    },
    {
      type: "formula",
      text: "A = ε · b · c ;  T = I/I₀ = 10^(−A) ;  A = 2 − log₁₀(%T)",
      caption: "Valid for A < 1, monochromatic light at λ_max; deviations at high concentration, polychromatic light, chemical equilibria",
    },

    // ==================== §9 TRAPS + BRIDGES ====================
    { type: "h2", text: "§9 · GATE Traps & the Section 4–9 Bridges", id: "wqp-traps" },
    {
      type: "ul",
      items: [
        "TRAP 1 — 'as CaCO₃' forgotten: answer off by 2–4×. Every hardness/alkalinity option pair differs exactly this way",
        "TRAP 2 — Dilution factor P is a FRACTION (25/300), not a percentage; dividing instead of multiplying by it flips the answer",
        "TRAP 3 — k bookkeeping: base-10 k = 0.1/day ≡ base-e k' = 0.23/day. If a question mixes 0.1 with e^(−kt), it's testing exactly this",
        "TRAP 4 — Na⁺/K⁺ never cause hardness; SO₄²⁻/Cl⁻ never cause alkalinity (they're the NCH companions)",
        "TRAP 5 — OH⁻ + HCO₃⁻ can never coexist in the P–T speciation",
        "TRAP 6 — COD ≥ BOD always; ThOD ≥ COD roughly; BOD₅ = 0.68 L₀ (not 0.95) — 'BOD₅ is ~68% of ultimate' is a planted-wrong-number option",
        "TRAP 7 — 'coliforms ≤ 10/100 mL' is the DEAD 1991 standard; 2012 = not detectable in any 100 mL",
        "TRAP 8 — DO saturation DECREASES with temperature — 'warm water holds less oxygen' (and % saturation ≠ mg/L)",
        "TRAP 9 — The no-relaxation club (pH, NO₃⁻, coliforms, E. coli, Fe, Pb, Cd, Cr, Hg) — MSQ bait every 2–3 years",
        "TRAP 10 — Turbidity's real job: it's a DISINFECTION parameter, not just an aesthetic one — it shields microbes from chlorine",
      ],
    },
    {
      type: "table",
      headers: ["Today's parameter", "Unlocks in Sections 4–9"],
      rows: [
        ["BOD₅, COD, BOD/COD ratio", "Sec 5: treatability & process selection; WWTP sizing; effluent standards (BOD < 30)"],
        ["BOD kinetics k, L₀", "Sec 4/5: Streeter–Phelps DO-sag; biological reactor design"],
        ["Alkalinity + pH", "Sec 5: coagulation dose (alum eats alkalinity), anaerobic-digestion pH control, corrosion (Langelier)"],
        ["Hardness + CH/NCH", "Sec 5: lime–soda softening & ion-exchange design; scaling"],
        ["Turbidity + TSS", "Sec 5: coagulation–flocculation–filtration design; sludge masses"],
        ["Coliforms / MPN / MF", "Sec 5: disinfection (CT concept) & verification; Sec 4 water-quality classification"],
        ["DO & % saturation", "Sec 4: stream self-purification, fishable/swimmable criteria"],
        ["TDS/EC", "Sec 4: irrigation suitability (with SAR), RO/nanofiltration feed"],
        ["VSS (volatile suspended solids)", "Sec 5: biomass (MLVSS) — the living part of activated sludge"],
      ],
      caption: "Nothing you study today is 'only theory' — every parameter is load-bearing later",
    },
    { type: "hr" },
    { type: "h2", text: "Summary — Carry These Six" },
    {
      type: "ol",
      ordered: true,
      items: [
        "mg/L ≈ ppm; meq/L × 50 = mg/L as CaCO₃ — the master conversion",
        "TH = 2.5[Ca²⁺] + 4.12[Mg²⁺]; CH = min(TH, Alk); NCH = TH − CH; only Ca/Mg, only HCO₃⁻/CO₃²⁻/OH⁻",
        "P–T table drives alkalinity speciation; OH⁻ and HCO₃⁻ never coexist",
        "BOD₅ = (D₁−D₂)/P = 0.68 L₀ (k₁₀ = 0.1/day, θ = 1.047); COD ≥ BOD; BOD/COD > 0.4 = biodegradable",
        "DO sat ↓ with T (14.6 → 7.6 from 0 → 30 °C); % sat = DO/DO_sat × 100; Winkler fixes O₂ as brown MnO(OH)₂ → I₂ → thiosulfate",
        "Coliforms & E. coli: not detectable in any 100 mL — and a 0-coliform result still misses chlorine-resistant Giardia/Cryptosporidium",
      ],
    },
  ],
  formulas: [
    { name: "mg/L as CaCO₃ (master conversion)", expression: "mg/L as CaCO₃ = mg/L × 50/EW(ion) = meq/L × 50", description: "EW: Ca²⁺ 20 · Mg²⁺ 12.15 · HCO₃⁻ 61 · CO₃²⁻ 30 · OH⁻ 17" },
    { name: "Total Hardness", expression: "TH = [Ca²⁺]×(50/20) + [Mg²⁺]×(50/12.15)", description: "mg/L as CaCO₃; Na⁺/K⁺ never contribute" },
    { name: "Carbonate / Non-carbonate", expression: "CH = min(TH, Alk) ; NCH = TH − CH", description: "Temporary (boil-removable) vs permanent" },
    { name: "Alkalinity (titration)", expression: "Alk = (mL acid × N × 50,000)/mL sample", description: "P to pH 8.3, T to pH 4.5; both as CaCO₃" },
    { name: "Threshold odour number", expression: "TON = (A + B)/A", description: "A = sample mL, B = dilution water mL" },
    { name: "TDS–EC", expression: "TDS ≈ 0.64 × EC (μS/cm)", description: "Factor 0.55–0.75; 0.64 standard" },
    { name: "pH / Kw", expression: "pH + pOH = 14 (25 °C); Kw = 10⁻¹⁴", description: "Neutrality = pH 7 only at 25 °C" },
    { name: "BOD exerted (first-order)", expression: "BOD_t = L₀(1 − 10^(−kt)) ; remaining = L₀·10^(−kt)", description: "k₁₀ ≈ 0.1/day at 20 °C; BOD₅ ≈ 0.68 L₀" },
    { name: "BOD dilution method", expression: "BOD₅ = (D₁ − D₂)/P", description: "P = V_sample/V_bottle; seeded: subtract (B₁−B₂)f" },
    { name: "BOD temperature correction", expression: "k_T = k₂₀ × 1.047^(T−20)", description: "θ = 1.047" },
    { name: "Winkler DO", expression: "DO = (mL Na₂S₂O₃ × N × 8000)/mL sample", description: "1 O₂ ≡ 2 I₂ ≡ 4 S₂O₃²⁻; EW(O₂) here = 8" },
    { name: "% DO saturation", expression: "% sat = (DO_measured/DO_sat(T)) × 100", description: "DO_sat: 9.2 (20 °C), 8.3 (25 °C), 7.6 (30 °C)" },
    { name: "COD (dichromate)", expression: "COD = (a − b) × N × 8000/V(mL)", description: "a, b = FAS titres for blank & sample" },
    { name: "Biodegradability index", expression: "BI = BOD₅/COD", description: "> 0.4 readily biodegradable; < 0.3 refractory" },
    { name: "ThOD (glucose)", expression: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O ⇒ 1.067 g O₂/g", description: "Add 2 mol O₂/mol N if oxidised to NO₃⁻" },
    { name: "MF count", expression: "CFU/100 mL = colonies × 100/mL filtered", description: "0.45 μm membrane, m-Endo, green metallic sheen" },
    { name: "Beer–Lambert", expression: "A = ε·b·c ; A = 2 − log₁₀(%T)", description: "Calibration: c = A/slope (GATE 2026 Q.52)" },
  ],
  quickPoints: [
    "1 mg/L ≈ 1 ppm (dilute water); meq/L × 50 = mg/L as CaCO₃ — the one conversion that runs this whole topic",
    "TH = 2.5[Ca²⁺] + 4.12[Mg²⁺]; CH = min(TH, Alk); NCH = TH − CH",
    "P–T alkalinity: OH⁻ & HCO₃⁻ never coexist; P = 0 ⇒ all HCO₃⁻; P = T ⇒ all OH⁻",
    "BOD₅ = (D₁−D₂)/P; BOD₅ ≈ 0.68 L₀ at k₁₀ = 0.1/day (≡ 0.23 base-e); θ = 1.047",
    "COD ≥ BOD always; BOD₅/COD > 0.4 ⇒ biologically treatable; raw sewage 200–400 mg/L BOD",
    "DO sat: 14.6 (0 °C) · 9.2 (20 °C) · 8.3 (25 °C) · 7.6 (30 °C); fish ≥ 4–5 mg/L",
    "Winkler chain: MnSO₄ → alkali-KI(-NaN₃) → H₂SO₄ → starch → Na₂S₂O₃ (blue → colourless)",
    "Mohr: AgNO₃ + K₂CrO₄, brick-red Ag₂CrO₄ end point (chloride); EDTA + EBT pH 10, wine-red → blue (hardness); murexide pH > 12 (Ca-only)",
    "COD reagents: K₂Cr₂O₇ + H₂SO₄ + Ag₂SO₄ (catalyst) + HgSO₄ (Cl⁻ mask), FAS back-titrate",
    "BIS no-relaxation club: pH · NO₃⁻ (45) · coliforms & E. coli (0/100 mL) · Fe (0.3) · Pb (0.01) · Cd (0.003) · Cr (0.05) · Hg (0.001)",
    "Coliform-negative ≠ pathogen-safe: Giardia/Cryptosporidium cysts survive chlorination — filtration/ozone/UV needed",
    "MPN = 15 tubes (5×3 dilutions), 95% confidence statistical estimate; MF = 0.45 μm direct CFU count",
  ],
};
