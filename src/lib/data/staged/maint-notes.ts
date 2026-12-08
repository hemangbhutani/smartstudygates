// ============================================================
// S2 / S3 MAINTENANCE NOTES — Environmental Chemistry &
// Environmental Microbiology short revision sections
// ------------------------------------------------------------
// Used by the Add-on track (foundation) maintenance stage:
// the daily 10-min hold that keeps GATE ES Section 2 & 3
// marks secured. Three dense revision sections per subject,
// real formulas + numbers + GATE traps, no stubs.
// ============================================================

import type { MaintNotesContent } from "./types";

export const MAINT_GATE_TAG =
  "GATE ES · Section 2 (Chemistry) & Section 3 (Microbiology)";

export const MAINT_CONTENT: MaintNotesContent[] = [
  // ------------------- S2 — Environmental Chemistry -------------------
  {
    id: "s2",
    sections: [
      {
        id: "maint-s2-n1",
        label: "§1 Acid–base equilibria & the carbonate buffer",
        minutes: 3,
        desc: "pH, alkalinity speciation, the 4.5 / 8.3 / 4.5 titration endpoints → supports D13 Water Supply (coagulation pH control & alkalinity dosing)",
        points: [
          "pH = −log[H⁺]; neutral at 25 °C is 7.0 (Kw = 10⁻¹⁴). pH + pOH = 14 always.",
          "Carbonate system at pH 8.3 → [HCO₃⁻] dominant; pH > 10.3 → [CO₃²⁻] appears; pH < 4.5 → all H₂CO₃ (the titration endpoints).",
          "Alkalinity = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻] − [H⁺], reported as mg/L CaCO₃ (eq wt 50).",
          "P-alkalinity (pH 8.3): only CO₃²⁻ half + OH⁻; M-alkalinity (pH 4.5): total. P = 0 → no CO₃²⁻/OH⁻; P = M/2 → only CO₃²⁻; P > M/2 → OH⁻ + CO₃²⁻.",
          "GATE trap: report alkalinity as CaCO₃ — multiply eq/L by 50,000 mg/meq, NOT by 100 (that's hardness).",
        ],
      },
      {
        id: "maint-s2-n2",
        label: "§2 Hardness, solubility, redox & pE",
        minutes: 4,
        desc: "Ca²⁺/Mg²⁺ as CaCO₃, Ksp, the pE scale, Winkler DO → supports D13–D14 Water Supply (lime-soda softening & DO/iron removal)",
        points: [
          "Total hardness (mg/L CaCO₃) = (Ca²⁺ in mg/L × 50/20) + (Mg²⁺ × 50/12.15). Hardness > 200 = hard; > 600 = very hard.",
          "Carbonate hardness = min(total alk, total hardness); non-carbonate = total − carbonate (boiling doesn't remove it).",
          "Ksp: CaCO₃ = 4.8 × 10⁻⁹; CaSO₄ = 2.4 × 10⁻⁵; Mg(OH)₂ = 1.8 × 10⁻¹¹ (common-ion trap — adding Ca²⁺ shifts Mg(OH)₂? No, only its own ion).",
          "pE = −log{e⁻}; pE°(O₂/H₂O) = +13.75 at pH 7 (oxic); negative pE = anoxic/reducing (SO₄²⁻ → H₂S, NO₃⁻ → N₂).",
          "Winkler DO: Mn²⁺ + 2OH⁻ → Mn(OH)₂; Mn(OH)₂ + ½O₂ → MnO₂ (brown); + I⁻ + 2H⁺ → Mn²⁺ + I₂; thiosulfate titrates I₂ (1 O₂ ≡ 2 I₂ ≡ 4 S₂O₃²⁻).",
        ],
      },
      {
        id: "maint-s2-n3",
        label: "§3 Kinetics, thermo & heavy metals",
        minutes: 3,
        desc: "half-life, rate law, Arrhenius, BOD/COD redox links → supports D16 Wastewater (BOD kinetics & effluent standards)",
        points: [
          "First-order: C(t) = C₀ e⁻ᵏᵗ, t½ = 0.693/k. BOD k = 0.23 day⁻¹ at 20 °C (base-10 k₁ = 0.1).",
          "Temperature correction: k_T = k_20 × θ^(T−20), θ = 1.047 for BOD (standard APHA).",
          "Arrhenius: k = A·e^(−Ea/RT). Doubling k per 10 °C ≈ Q₁₀ = 2 (bacterial), ~3 for many abiotic.",
          "Heavy-metal limits BIS 10500 (acceptable/permissible, mg/L): Pb 0.01/—, Cd 0.003/—, As 0.01/0.05, Cr 0.05/—, Hg 0.001/— (all 'no relaxation' club except As).",
          "GATE trap: COD uses K₂Cr₂O₇ (strong — oxidises most organics), NOT KMnO₄ (permanganate value — only labile organics, much lower).",
        ],
      },
      {
        id: "maint-s2-n4",
        label: "§4 Organic carbon & BOD kinetics chemistry",
        minutes: 4,
        desc: "BOD5 vs ultimate BOD, k = 0.23/day, θ = 1.047 temperature correction, COD vs BOD vs TOC → supports D16 Wastewater treatment",
        points: [
          "BOD5 = L₀(1 − e^(−k·5)) with k = 0.23/day (base-e) at 20 °C → 1 − e^(−1.15) ≈ 0.683, so BOD5 ≈ 68% of L₀ and L₀ = BOD5 / 0.68 — never substitute BOD5 directly into oxygen-sag formulas that ask for ultimate BOD.",
          "Base-10 form: BOD_t = L₀(1 − 10^(−k₁·t)) with k₁ = 0.1/day at 20 °C; both forms give identical numbers (k = 2.303·k₁), but GATE usually quotes k₁ — switch base before computing.",
          "Temperature correction: k_T = k_20·θ^(T−20), θ = 1.047 for BOD (APHA standard); at 30 °C, k ≈ 0.23 × 1.047^10 ≈ 0.36/day, so a 5-day BOD at 30 °C captures ~83% of L₀ (more complete decomposition in the same window).",
          "COD (K₂Cr₂O₇, 2 h, ~150 °C) oxidises most organics — COD > BOD5 always; the COD:BOD5 ratio (~2–3 for municipal, > 10 for industrial) is the quick check for biodegradability.",
          "TOC measures organic carbon directly (mg C/L); BOD5 ≈ 1.7 × TOC for municipal wastewater as a rough conversion, but always measure COD/BOD separately when the source is unknown.",
          "GATE trap: BOD5 ≠ ultimate BOD — the '5' is the test duration (5 days), not the magnitude; quoting BOD5 as the L₀ in the Streeter–Phelps deficit overstates the deficit by ~47%.",
        ],
      },
    ],
  },
  // ------------------- S3 — Environmental Microbiology -------------------
  {
    id: "s3",
    sections: [
      {
        id: "maint-s3-n1",
        label: "§1 Cell structure, classification & metabolism",
        minutes: 3,
        desc: "prokaryote vs eukaryote, the Gram wall, catabolic vs anabolic paths → supports D16 Wastewater (ASP microbial ecology)",
        points: [
          "Prokaryote = no nuclear membrane; eukaryote (protozoa, fungi, algae) = true nucleus + organelles. Bacteria are prokaryotes, 0.5–5 µm.",
          "Gram stain: thick peptidoglycan (20–80 nm) → Gram + (purple); thin peptidoglycan + outer LPS membrane → Gram − (pink). The wall trap: Mycobacterium = acid-fast (waxy mycolic acid).",
          "Catabolism = energy release (glycolysis → pyruvate → Krebs → ETC, ~38 ATP/glucose aerobically); anabolism = biomass synthesis.",
          "Aerobes use O₂ as terminal e- acceptor; facultative switch to NO₃⁻/SO₄²⁻/CO₂ when anoxic; obligate anaerobes die in O₂.",
          "GATE trap: nitrifiers (Nitrosomonas NH₄⁺→NO₂⁻, Nitrobacter NO₂⁻→NO₃⁻) are AUTOTROPHS — they fix CO₂, not consume organics.",
        ],
      },
      {
        id: "maint-s3-n2",
        label: "§2 Growth kinetics — Monod, batch & CSTR",
        minutes: 4,
        desc: "growth phases, Monod µ = µmax S/(Ks+S), SRT vs HRT → supports D16 Wastewater (ASP design & sludge age)",
        points: [
          "Batch phases: lag → log/exponential → stationary → death. dX/dt = µX; X(t) = X₀ e^(µt); t_d = ln2/µ.",
          "Monod: µ = µmax·S/(Ks + S); at S = Ks, µ = µmax/2 (the half-saturation). µmax ≈ 0.5 h⁻¹ (aerobic), Ks ≈ 50–100 mg BOD/L.",
          "CSTR steady: µ = D = 1/θ_h (washout when D > µmax); substrate S = Ks·D/(µmax − D).",
          "Sludge age SRT (θc) = V·X / (Q_w·X_r); growth-yield relation: 1/θc = Y·U − k_d, where U = (S₀−S)/θ_h·X. ASP θc = 5–15 d; high-rate < 5 d; extended > 15 d.",
          "GATE trap: SRT ≠ HRT. SRT controls sludge age and the microbial community; HRT is just the liquid residence time V/Q.",
        ],
      },
      {
        id: "maint-s3-n3",
        label: "§3 Pathogens, coliforms & disinfection",
        minutes: 3,
        desc: "indicator logic, MPN table, Chick–Watson kinetics → supports D17 Wastewater + disinfection (final effluent polishing)",
        points: [
          "Total coliforms = indicator (Gram −, lactose-fermenting, gas at 35 °C). E. coli = faecal confirmation (IMViC ++−−). MPN/100 mL uses the 3-dilution × 5-tube table (95% confidence).",
          "Membrane filtration: 0.45 µm, 100 mL, count colonies on m-Endo (coliform) or m-FC (faecal) at 35 °C / 44.5 °C.",
          "Chick–Watson: N/N₀ = e^(−k·C^n·t); first-order in C and t when n = 1. Ct value (mg·min/L) — typical free-Cl₂ 4-log virus kill ≈ Ct = 4 at pH 6–8, 5 °C.",
          "Break-point chlorination curve: 5 zones — initial (Cl₂ destroyed by reductants), pre-breakpoint (chloramines), breakpoint (NH₃ fully oxidised, residual climbs), post-breakpoint (free HOCl dominates). Cl₂:NH₃-N mass ratio ≈ 7.6:1 stoichiometric; field ≈ 8–10:1.",
          "GATE trap: coliform count is reported PER 100 mL, never per mL; MPN is a statistical estimate, MF is a direct count — do not mix the units.",
        ],
      },
      {
        id: "maint-s3-n4",
        label: "§4 Nitrogen cycle & disinfection microbiology",
        minutes: 4,
        desc: "nitrification two-step, denitrification anoxic, coliform indicators, MPN vs MF, Chick–Watson → supports D16–D17 Wastewater + disinfection",
        points: [
          "Nitrification (aerobic, autotrophic): NH₄⁺ → NO₂⁻ (Nitrosomonas, µmax ≈ 0.5 day⁻¹) → NO₃⁻ (Nitrobacter) — two-step, needs O₂ (≈ 4.57 g O₂/g NH₃-N) and alkalinity (≈ 7.14 g CaCO₃/g NH₃-N consumed); SRT ≥ 8–10 d at 15 °C to retain slow nitrifiers.",
          "Denitrification (anoxic, heterotrophic): NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ (Pseudomonas spp.) — recovers ~2.86 g O₂-equivalent/g NO₃-N removed; needs a carbon source (methanol 2.5–3 g/g NO₃-N) and no free DO.",
          "Indicator organisms: total coliform (lactose-fermenting, 35 °C), faecal coliform/E. coli (44.5 °C, IMViC ++−−), enterococci for saline waters — coliform count reported PER 100 mL; BIS drinking-water limit: E. coli/100 mL = 0 (acceptable).",
          "MPN (most probable number): 3-dilution × 5-tube table, 95% CI statistical estimate; MF (membrane filtration) — 0.45 µm, 100 mL, m-Endo agar at 35 °C, count colonies directly. Do not mix: MPN ≠ CFU; the methods answer the same question with different precision.",
          "Chick–Watson disinfection: N/N₀ = e^(−k·C^n·t); first-order in C and t when n = 1; Ct value = concentration × contact time — free-Cl₂ 4-log virus Ct ≈ 4 mg·min/L at pH 6–8, 5 °C; chloramines need Ct ≈ 800+ (slow, mostly bacteria).",
          "GATE trap: breakpoint chlorination Cl₂:NH₃-N = 7.6:1 (mass) stoichiometric; before breakpoint the residual is combined chloramine (slow kill), after breakpoint it's free HOCl (fast kill) — quoting 'free residual' before breakpoint is a guaranteed error.",
        ],
      },
    ],
  },
];
