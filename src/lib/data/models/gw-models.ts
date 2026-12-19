import type { ModelRecord } from "./types";

// ============================================================
// GATE ES 2027 · MODEL NOTEBOOK — GW batch (GW-M01–GW-M04)
// Groundwater Resources · block s4-ground · Water cluster
// ------------------------------------------------------------
// Every model's pyqQIds point at REAL bank questions
// (kind="pyq") — verified against content/ground-global.ts:
//   gw-aq-q2 (ES 2022 · 1m) · gw-aq-q3 (ES 2023 · 1m) · gw-aq-q5 (ES 2025 · 1m)
//   gw-dd-q1 (ES 2025 · 2m) · gw-dd-q2 (ES 2026 · 2m) · gw-dd-q3 (ES 2023 · 2m)
//   gw-dd-q4 (ES 2022 · 2m) · gw-dd-q5 (ES 2024 · 1m)
// Well hydraulics constants: ln 2000 = 7.601 · ln 2500 = 7.824 ·
// ln 3 = 1.099 · ln 1600 = 7.378 · 2π/2.303 = 2.72 · π/2.303 = 1.36.
// All arithmetic below recomputed by hand.
// ============================================================

export const GW_MODELS: ModelRecord[] = [
  // ------------------------------------------------------------
  // GW-M01 — AQUIFER CONSTANTS: T, S, SPECIFIC CAPACITY
  // ------------------------------------------------------------
  {
    id: "GW-M01",
    family: "Aquifer Properties",
    title: "Transmissivity T = K·b, storativity S and specific capacity of a confined aquifer",
    order: 32,
    clusterId: "water",
    blockId: "s4-ground",
    topicId: "gw-aquifers",
    subtopicId: "gw-aq-trans",
    origin: "pyq",
    difficulty: "easy",
    frequency: "mid",
    marksBand: "1 mark",
    statement:
      "A confined aquifer of saturated thickness b = 25 m has hydraulic conductivity K = 48 m/day and specific storage Ss = 2 × 10⁻⁶ m⁻¹. A production well tapping the same aquifer discharges 1440 m³/day at a steady drawdown of 4.8 m. Determine (i) the transmissivity T, (ii) the storativity S, and (iii) the specific capacity of the well.",
    given: [
      { symbol: "b", value: "25", unit: "m", meaning: "saturated thickness fixed by the confining beds" },
      { symbol: "K", value: "48", unit: "m/day", meaning: "hydraulic conductivity of the aquifer" },
      { symbol: "Ss", value: "2 × 10⁻⁶", unit: "m⁻¹", meaning: "specific storage (per metre of head decline per metre of thickness)" },
      { symbol: "Q", value: "1440", unit: "m³/day", meaning: "steady discharge of the production well" },
      { symbol: "s_w", value: "4.8", unit: "m", meaning: "steady drawdown at the pumping well" }
    ],
    find: "T (m²/day), S (dimensionless) and specific capacity Q/s_w (m³/day per m).",
    solution: [
      {
        title: "Concept — what the aquifer transmits vs what it stores",
        theory:
          "Transmissivity T = K·b is the aquifer's carrying capacity: the flow crossing a vertical strip of unit width through the full saturated thickness under unit gradient. Storativity S is the storage response: the volume released per unit plan area per unit decline of head. In a confined aquifer nothing drains — water comes only from skeleton compression and water expansion — so S = Ss·b lands in the tiny 10⁻⁵ to 10⁻³ band; in an unconfined aquifer the pores actually drain and S ≈ Sy = 0.01–0.30. Specific capacity Q/s_w is a WELL property (not an aquifer property) and it falls as Q rises because turbulent well losses grow as Q².",
        formula: {
          name: "Aquifer constant set",
          expr: "T = K·b  ·  S = Ss·b (confined)  ·  SC = Q/s_w",
          symbols: [
            { sym: "T", meaning: "transmissivity, m²/day — an area-rate, NOT a velocity" },
            { sym: "K", meaning: "hydraulic conductivity, m/day (LT⁻¹)" },
            { sym: "b", meaning: "saturated thickness, m" },
            { sym: "Ss", meaning: "specific storage = ρg(α + nβ), m⁻¹" },
            { sym: "SC", meaning: "specific capacity, m³/day per metre of drawdown" }
          ],
          note: "Confined: S = 10⁻⁵–10⁻³ (compression release). Unconfined: S ≈ Sy = 0.01–0.30 (gravity drainage)."
        }
      },
      {
        title: "Transmissivity",
        theory: "Multiply the conductivity by the full saturated thickness. In a confined aquifer b is fixed by the confining beds, so T stays constant while pumping; in an unconfined aquifer b shrinks with the water table and T falls.",
        calc: ["T = K·b = 48 × 25", "T = 1200 m²/day"],
        result: "T = 1200 m²/day — above the ~500 m²/day high-yield marker"
      },
      {
        title: "Storativity from specific storage",
        theory: "Confined storage is a compressibility effect: the specific storage Ss already contains the skeleton and water compressibilities, so S is Ss integrated over the thickness.",
        calc: ["S = Ss·b = (2 × 10⁻⁶) × 25", "S = 5 × 10⁻⁵ — inside the confined band 10⁻⁵ to 10⁻³"],
        result: "S = 5 × 10⁻⁵ (dimensionless)"
      },
      {
        title: "Specific capacity of the well",
        theory: "The well's report card is the discharge bought per metre of drawdown. It is the number that deteriorates as the aquifer or the screen ages, and it falls as the pumping rate Q rises.",
        calc: ["SC = Q/s_w = 1440/4.8", "SC = 300 m³/day per metre of drawdown"],
        result: "SC = 300 m³/day per m"
      },
      {
        title: "Cross-check — the storage number identifies the aquifer",
        theory:
          "A storage value of 0.2 in a question instantly means unconfined (S ≈ Sy); 5 × 10⁻⁵ means confined. The same family of constants splits the two velocities as well: the Darcy velocity v = Q/A spreads over the whole section, while the true water speed through the voids is v_s = v/n — always faster, because the flow area is only n·A.",
        calc: ["Unconfined twin: S ≈ Sy = 0.01–0.30", "Velocity twin: v_s = v/n (divide by n, never multiply)"],
        result: "Storage + velocity constants are the identification kit for any aquifer question"
      }
    ],
    finalAnswer: "T = 1200 m²/day · S = 5 × 10⁻⁵ (confined) · SC = 300 m³/day per m of drawdown",
    pyqQIds: ["gw-aq-q2", "gw-aq-q3", "gw-aq-q5"],
    variants: [
      {
        id: "GW-M01-v1",
        title: "Direct T = K·b from thickness and conductivity",
        twist: "Only the two factors are given — one multiplication.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2025",
        statement:
          "A confined aquifer of saturated thickness b = 30 m has hydraulic conductivity K = 40 m/day. Its transmissivity is ____ m²/day (nearest integer).",
        solution: [
          "T = K·b = 40 × 30 = 1200 m²/day.",
          "Unit check: (m/day) × m = m²/day — an area-rate, not a velocity.",
          "T above ~500 m²/day already marks a high-yield aquifer."
        ],
        answer: "T = 1200 m²/day"
      },
      {
        id: "GW-M01-v2",
        title: "Seepage velocity from the Darcy velocity",
        twist: "Same property family, the two-velocity conversion.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2023",
        statement:
          "In an aquifer with porosity n = 0.30, the Darcy (apparent) velocity is 0.6 m/day. The true seepage velocity of the groundwater is ____ m/day (1 decimal).",
        solution: [
          "Darcy velocity v = Q/A uses the total cross-section, solids included.",
          "The same discharge passes only the voids (area n·A): v_s = v/n.",
          "v_s = 0.6/0.30 = 2.0 m/day — always greater than v because 0 < n < 1."
        ],
        answer: "v_s = 2.0 m/day"
      },
      {
        id: "GW-M01-v3",
        title: "Drainable volume from a water-table drop",
        twist: "Storage constants in reverse — a volume question.",
        origin: "new-variant",
        statement:
          "Pumping lowers the water table of an unconfined aquifer (Sy = 0.18) uniformly by 2.0 m over an area of 250 ha. The volume of water drained from storage is ____ m³ (nearest integer).",
        solution: [
          "Water actually drained = Sy·A·Δh — specific yield, never porosity.",
          "A = 250 ha = 250 × 10⁴ m² = 2.5 × 10⁶ m².",
          "ΔV = 0.18 × 2.5 × 10⁶ × 2.0 = 9.0 × 10⁵ = 900,000 m³."
        ],
        answer: "ΔV = 900,000 m³"
      }
    ],
    visuals: [
      { kind: "well-drawdown", caption: "Cone of depression: the pumped well draws the piezometric surface (or water table) down by s_w at the well face; drawdown fades to zero at the radius of influence R, transmitting Q through every radial section." }
    ],
    takeaways: [
      "T = K·b in m²/day — constant while pumping in a confined aquifer, falling in an unconfined one as b shrinks.",
      "One storage number types the aquifer: 0.01–0.30 unconfined (S ≈ Sy); 10⁻⁵–10⁻³ confined (S = Ss·b, compression release).",
      "Specific capacity Q/s_w is the WELL's report card and falls as Q grows (well losses ∝ Q²); safe yield is the AQUIFER's recharge ceiling.",
      "v_s = v/n: the true groundwater speed always exceeds the Darcy velocity — divide by n, never multiply."
    ],
    traps: [
      { trap: "Multiplying by n when converting Darcy velocity to seepage velocity.", fix: "v_s = v/n — divide; with n = 0.30 and v = 0.6 m/day the answer is 2.0 m/day, not 0.18." },
      { trap: "Using porosity n where the recoverable water volume is asked.", fix: "Drainable volumes use Sy: ΔV = Sy·A·Δh — porosity counts stranded (retained) water too." },
      { trap: "Quoting the storativity of an unconfined aquifer as 10⁻⁵–10⁻³.", fix: "That is the confined compression band; unconfined S ≈ Sy = 0.01–0.30." }
    ]
  },

  // ------------------------------------------------------------
  // GW-M02 — THIEM CONFINED STEADY WELL
  // ------------------------------------------------------------
  {
    id: "GW-M02",
    family: "Thiem Confined Well",
    title: "Steady radial flow to a fully penetrating confined well",
    order: 33,
    clusterId: "water",
    blockId: "s4-ground",
    topicId: "gw-drawdown",
    subtopicId: "gw-dd-thiem",
    origin: "pyq",
    difficulty: "medium",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "A fully penetrating well of radius 0.15 m pumps a confined aquifer of thickness b = 25 m and hydraulic conductivity K = 20 m/day. At steady state the drawdown in the well is 4 m and the radius of influence is 300 m. Determine the steady discharge and the specific capacity of the well.",
    given: [
      { symbol: "r_w", value: "0.15", unit: "m", meaning: "well radius (already a radius, not a diameter)" },
      { symbol: "b", value: "25", unit: "m", meaning: "confined aquifer saturated thickness" },
      { symbol: "K", value: "20", unit: "m/day", meaning: "hydraulic conductivity" },
      { symbol: "s_w", value: "4", unit: "m", meaning: "steady drawdown at the pumping well" },
      { symbol: "R", value: "300", unit: "m", meaning: "radius of influence (drawdown zero at R)" }
    ],
    find: "Steady discharge Q (m³/day) and specific capacity Q/s_w.",
    solution: [
      {
        title: "Concept — confined means linear",
        theory:
          "The first line of any well numerical names the aquifer type, because that picks the equation. A confined aquifer has fixed thickness b, so its Dupuit-Thiem equation is LINEAR in drawdown: doubling s_w doubles Q. The unconfined twin enters heads SQUARED. Linearity is also why drawdowns from several wells simply add (superposition) in confined aquifers. Q is remarkably insensitive to R: doubling R from 250 m to 500 m moves ln(R/r_w) only from 7.82 to 8.52 and cuts Q by about 8% — never burn exam time refining the radius of influence.",
        formula: {
          name: "Thiem (confined) steady discharge",
          expr: "Q = 2πKb(H − h_w)/ln(R/r_w) = 2πT·s_w/ln(R/r_w)",
          symbols: [
            { sym: "T", meaning: "transmissivity = K·b, m²/day" },
            { sym: "s_w", meaning: "drawdown at the well = H − h_w, m" },
            { sym: "R", meaning: "radius of influence, m — the cone's outer edge" },
            { sym: "r_w", meaning: "well RADIUS, m (diameter/2)" }
          ],
          note: "Base-10 twin: Q = 2.72·T·s_w/log₁₀(R/r_w) — the rounded constant shifts the answer ≤ 0.4%."
        }
      },
      {
        title: "Transmissivity and log surgery",
        theory: "Collapse K and b into T first, then compute the ratio R/r_w before touching the log. Pre-memorised anchors carry the arithmetic: ln(2000) = 7.601, ln(2500) = 7.824.",
        calc: ["T = K·b = 20 × 25 = 500 m²/day", "R/r_w = 300/0.15 = 2000 → ln(2000) = 7.601"],
        result: "T = 500 m²/day · ln(R/r_w) = 7.601"
      },
      {
        title: "Discharge",
        theory: "Substitute into the confined Thiem equation — the discharge is the flow crossing every cylindrical section around the well at steady state.",
        calc: ["Q = 2π × 500 × 4/7.601", "Q = 12,566.4/7.601 = 1653 m³/day"],
        result: "Q ≈ 1653 m³/day"
      },
      {
        title: "Specific capacity",
        theory: "The well's performance index follows immediately from the same two numbers used in the discharge.",
        calc: ["SC = Q/s_w = 1653/4", "SC = 413 m³/day per metre of drawdown"],
        result: "SC ≈ 413 m³/day per m"
      }
    ],
    finalAnswer: "Q ≈ 1653 m³/day · SC ≈ 413 m³/day per m of drawdown",
    pyqQIds: ["gw-dd-q1", "gw-dd-q2", "gw-dd-q3"],
    variants: [
      {
        id: "GW-M02-v1",
        title: "Confined well discharge with T given directly",
        twist: "T supplied instead of K and b — one fewer step.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2025",
        statement:
          "A fully penetrating well of radius 0.15 m pumps a confined aquifer of transmissivity 300 m²/day. At steady state the drawdown in the well is 4 m and the radius of influence is 300 m. The steady discharge is ____ m³/day (nearest integer).",
        solution: [
          "Confined aquifer → linear Dupuit-Thiem: Q = 2πT·s_w/ln(R/r_w).",
          "R/r_w = 300/0.15 = 2000 → ln(2000) = 7.601.",
          "Q = 2π × 300 × 4/7.601 = 7539.8/7.601 = 991.8 ≈ 992 m³/day."
        ],
        answer: "Q ≈ 992 m³/day"
      },
      {
        id: "GW-M02-v2",
        title: "Thiem two-well pumping test — T from two drawdowns",
        twist: "R and H cancel by comparing two observation wells — the field-test route.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2026",
        statement:
          "A steady pumping test in a confined aquifer (Q = 1000 m³/day) uses two observation wells at r₁ = 30 m and r₂ = 90 m from the pumping well; the drawdown difference is s₁ − s₂ = 0.35 m. The transmissivity of the aquifer is ____ m²/day (nearest integer).",
        solution: [
          "Two observation wells → Thiem's method: T = Q·ln(r₂/r₁)/[2π(s₁ − s₂)].",
          "ln(90/30) = ln 3 = 1.099.",
          "T = 1000 × 1.099/(2π × 0.35) = 1098.6/2.199 = 499.6 ≈ 500 m²/day.",
          "Base-10 check: T = 2.303 × 1000 × log₁₀3/(2π × 0.35) = 499.6 — same answer."
        ],
        answer: "T ≈ 500 m²/day"
      },
      {
        id: "GW-M02-v3",
        title: "Reverse solve — drawdown produced by a known Q",
        twist: "Q given, s_w unknown — invert the equation.",
        origin: "new-variant",
        statement:
          "A confined aquifer has T = 500 m²/day. A well of DIAMETER 40 cm (radius of influence 400 m) is pumped at a steady 2000 m³/day. The steady drawdown at the well is ____ m (2 decimals).",
        solution: [
          "r_w = diameter/2 = 0.40/2 = 0.20 m — the radius, not the 40 cm diameter.",
          "R/r_w = 400/0.20 = 2000 → ln(2000) = 7.601.",
          "s_w = Q·ln(R/r_w)/(2πT) = 2000 × 7.601/(2π × 500) = 15,202/3141.6 = 4.84 m."
        ],
        answer: "s_w ≈ 4.84 m"
      }
    ],
    visuals: [
      { kind: "well-drawdown", caption: "Confined-aquifer cone of depression: the piezometric surface drops s_w at the well, recovering to the original head at the radius of influence R; flow is purely radial toward the well through the fixed thickness b." }
    ],
    takeaways: [
      "Confined → Q = 2πT·s_w/ln(R/r_w), LINEAR in drawdown; unconfined → squared heads H² − h_w².",
      "Two observation wells = Thiem's T = Q·ln(r₂/r₁)/[2π(s₁ − s₂)] — R and H cancel; one line of work.",
      "Q is insensitive to R (doubling R moves Q ~8%) — estimate R and move on.",
      "r_w is the RADIUS: a diameter fed into the log halves it and inflates Q."
    ],
    traps: [
      { trap: "Using the squared-head (unconfined) equation in a confined aquifer, or forgetting b.", fix: "Read the aquifer type FIRST: confined → linear drawdown with T = K·b; unconfined → H² − h_w²." },
      { trap: "Feeding the well DIAMETER as r_w.", fix: "r_w = diameter/2. A 40 cm well is r_w = 0.20 m — feeding 0.40 halves the log and inflates Q." },
      { trap: "Writing ln(r₁/r₂) or using (s₁ + s₂).", fix: "Always ln(r₂/r₁) with r₂ > r₁; subtract the drawdowns, never add them." }
    ]
  },

  // ------------------------------------------------------------
  // GW-M03 — DUPUIT UNCONFINED STEADY WELL
  // ------------------------------------------------------------
  {
    id: "GW-M03",
    family: "Dupuit Unconfined Well",
    title: "Steady radial flow to a fully penetrating well in an unconfined aquifer",
    order: 34,
    clusterId: "water",
    blockId: "s4-ground",
    topicId: "gw-drawdown",
    subtopicId: "gw-dd-steady",
    origin: "pyq",
    difficulty: "medium",
    frequency: "mid",
    marksBand: "2 marks",
    statement:
      "A tube well of diameter 20 cm fully penetrates an unconfined aquifer of hydraulic conductivity K = 20 m/day. Before pumping, the water table stands 20 m above the impervious base; at steady pumping the water column in the well is 15 m. Take the radius of influence as 250 m. Determine the steady discharge and the specific capacity of the well.",
    given: [
      { symbol: "d_w", value: "20", unit: "cm", meaning: "well diameter → r_w = 0.10 m (the RADIUS)" },
      { symbol: "K", value: "20", unit: "m/day", meaning: "hydraulic conductivity of the aquifer" },
      { symbol: "H", value: "20", unit: "m", meaning: "pre-pumping water table above the impervious base" },
      { symbol: "h_w", value: "15", unit: "m", meaning: "water column in the well during steady pumping" },
      { symbol: "R", value: "250", unit: "m", meaning: "radius of influence" }
    ],
    find: "Steady discharge Q (m³/day) and specific capacity Q/s_w.",
    solution: [
      {
        title: "Concept — unconfined means squared heads",
        theory:
          "An unconfined aquifer's saturated thickness shrinks toward the well, so the flow area per unit head falls twice as fast — the mathematics squares the heads. Dupuit's idealisation assumes horizontal flow (gradient = water-table slope), which is why it under-estimates the drawdown at the well face (a seepage face really exists) while the predicted discharge away from the well stays accurate — and discharge is what the designer needs. Both heads are measured from the IMPERVIOUS BASE, never from the ground surface.",
        formula: {
          name: "Dupuit (unconfined) steady discharge",
          expr: "Q = πK(H² − h_w²)/ln(R/r_w)",
          symbols: [
            { sym: "H", meaning: "water table at (and beyond) R, above the impervious base, m" },
            { sym: "h_w", meaning: "water level inside the well, above the impervious base, m" },
            { sym: "K", meaning: "hydraulic conductivity, m/day" },
            { sym: "r_w", meaning: "well radius = diameter/2, m" }
          ],
          note: "Base-10 twin: Q = 1.36·K(H² − h_w²)/log₁₀(R/r_w). Datum discipline: heads from the impervious base, entered SQUARED."
        }
      },
      {
        title: "Datum surgery and the log",
        theory: "Convert the diameter to the radius, then form H² − h_w² and the log ratio — the two quantities every Dupuit computation is built from.",
        calc: [
          "r_w = 20 cm/2 = 0.10 m",
          "H² − h_w² = 20² − 15² = 400 − 225 = 175 m²",
          "R/r_w = 250/0.10 = 2500 → ln(2500) = 7.824"
        ],
        result: "H² − h_w² = 175 m² · ln(R/r_w) = 7.824"
      },
      {
        title: "Discharge",
        theory: "Substitute into the squared-head equation; the π (or 1.36 base-10 form) carries the radial geometry.",
        calc: ["Q = π × 20 × 175/7.824", "Q = 10,995.6/7.824 = 1405 m³/day"],
        result: "Q ≈ 1405 m³/day"
      },
      {
        title: "Specific capacity",
        theory: "The drawdown here is the water-table drop at the well, s_w = H − h_w — the same head pair already squared.",
        calc: ["s_w = H − h_w = 20 − 15 = 5 m", "SC = Q/s_w = 1405/5 = 281 m³/day per metre"],
        result: "SC ≈ 281 m³/day per m"
      }
    ],
    finalAnswer: "Q ≈ 1405 m³/day · SC ≈ 281 m³/day per m of drawdown",
    pyqQIds: ["gw-dd-q4"],
    variants: [
      {
        id: "GW-M03-v1",
        title: "Classic squared-head discharge",
        twist: "Bigger saturated column — the ES 2022 template.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2022",
        statement:
          "A 20 cm well fully penetrates an unconfined aquifer of hydraulic conductivity K = 25 m/day. Before pumping the water table stands 30 m above the impervious base; during steady pumping the water column in the well is 20 m. Take R = 250 m. The steady discharge is ____ m³/day (nearest integer).",
        solution: [
          "r_w = 0.10 m; H² − h_w² = 900 − 400 = 500 m².",
          "ln(R/r_w) = ln(2500) = 7.824.",
          "Q = π × 25 × 500/7.824 = 39,269.9/7.824 = 5019 m³/day.",
          "Bonus: s_w = 10 m → SC ≈ 502 m³/day per metre."
        ],
        answer: "Q ≈ 5019 m³/day"
      },
      {
        id: "GW-M03-v2",
        title: "Unconfined two-well Thiem — K from two saturated depths",
        twist: "Field-test route with squared heads instead of drawdowns.",
        origin: "new-variant",
        statement:
          "A steady pumping test (Q = 1200 m³/day) in an unconfined aquifer uses observation wells at r₁ = 25 m and r₂ = 100 m; saturated depths above the impervious base are h₁ = 20 m and h₂ = 22 m. The hydraulic conductivity is ____ m/day (1 decimal).",
        solution: [
          "Unconfined two-well Thiem: K = Q·ln(r₂/r₁)/[π(h₂² − h₁²)].",
          "h₂² − h₁² = 484 − 400 = 84 m²; ln(100/25) = ln 4 = 1.386.",
          "K = 1200 × 1.386/(π × 84) = 1663.6/263.9 = 6.3 m/day — a fine-to-medium sand."
        ],
        answer: "K ≈ 6.3 m/day"
      },
      {
        id: "GW-M03-v3",
        title: "Drawdown given instead of the well water level",
        twist: "The stem hands you s_w, not h_w — convert before squaring.",
        origin: "new-variant",
        statement:
          "In an unconfined aquifer (K = 12 m/day) the water table stands H = 20 m above the impervious base. A fully penetrating well of diameter 25 cm pumps steadily with a drawdown of 4 m; R = 200 m. The steady discharge is ____ m³/day (nearest integer).",
        solution: [
          "h_w = H − s_w = 20 − 4 = 16 m (heads from the impervious base).",
          "H² − h_w² = 400 − 256 = 144 m²; r_w = 0.125 m → ln(200/0.125) = ln 1600 = 7.378.",
          "Q = π × 12 × 144/7.378 = 5428.7/7.378 = 736 m³/day."
        ],
        answer: "Q ≈ 736 m³/day"
      }
    ],
    visuals: [
      { kind: "well-drawdown", caption: "Water-table cone of depression: H = 20 m far from the well, h_w = 15 m in the well (heads from the impervious base), drawdown fading to zero at R = 250 m — saturated thickness shrinks toward the well, hence the squared heads." }
    ],
    takeaways: [
      "Unconfined → Q = πK(H² − h_w²)/ln(R/r_w); confined → linear 2πT·s_w/ln(R/r_w). The squaring is the whole difference.",
      "Heads are measured from the impervious base and entered SQUARED; if the stem gives s_w, first convert h_w = H − s_w.",
      "Dupuit under-estimates drawdown at the well face (seepage face) but predicts the discharge accurately — that is the accepted trade.",
      "The unconfined two-well twin: K = Q·ln(r₂/r₁)/[π(h₂² − h₁²)] — R cancels again."
    ],
    traps: [
      { trap: "Measuring heads from the ground surface instead of the impervious base.", fix: "Both H and h_w are saturated-column heights above the base — square them AFTER fixing the datum." },
      { trap: "Feeding the well diameter as r_w.", fix: "r_w = diameter/2: a 20 cm well is r_w = 0.10 m — feeding 0.20 halves the log and inflates Q." },
      { trap: "Using the linear confined equation for an unconfined aquifer.", fix: "Water-table wording, S ≈ 0.01–0.30, varying saturated thickness → squared heads, always." }
    ]
  },

  // ------------------------------------------------------------
  // GW-M04 — THEIS UNSTEADY DRAWDOWN (+ RECHARGE ESTIMATION)
  // ------------------------------------------------------------
  {
    id: "GW-M04",
    family: "Theis Unsteady Well",
    title: "Unsteady drawdown by the Theis well function (and its storage twin, recharge estimation)",
    order: 35,
    clusterId: "water",
    blockId: "s4-ground",
    topicId: "gw-drawdown",
    subtopicId: "gw-dd-unsteady",
    origin: "pyq",
    difficulty: "medium",
    frequency: "low",
    marksBand: "1–2 marks",
    statement:
      "A confined aquifer has transmissivity T = 500 m²/day and storativity S = 1 × 10⁻³. A well is pumped at a constant 2500 m³/day. At an observation well 200 m away, after 2 days of pumping, compute the well-function argument u and the drawdown s. Take W(0.01) = 4.038.",
    given: [
      { symbol: "T", value: "500", unit: "m²/day", meaning: "transmissivity of the confined aquifer" },
      { symbol: "S", value: "1 × 10⁻³", unit: "—", meaning: "storativity (dimensionless)" },
      { symbol: "Q", value: "2500", unit: "m³/day", meaning: "constant pumping rate" },
      { symbol: "r", value: "200", unit: "m", meaning: "distance of the observation well from the pump" },
      { symbol: "t", value: "2", unit: "day", meaning: "pumping time since start" }
    ],
    find: "The well-function argument u and the drawdown s (m) at r = 200 m after 2 days.",
    solution: [
      {
        title: "Concept — why unsteady analysis exists",
        theory:
          "Steady state never truly arrives in an extensive confined aquifer without recharge — the cone keeps expanding, so before equilibrium the drawdown at any distance grows with pumping time. The Theis solution (1935) describes that transient cone: s = (Q/4πT)·W(u) with u = r²S/(4Tt). Storativity appears ONLY here — a steady Thiem test can deliver T alone, while transient data yield both T and S. ES numericals are gentle: they hand you u or W(u) and expect mechanical substitution.",
        formula: {
          name: "Theis solution and its argument",
          expr: "s = (Q/4πT)·W(u),  u = r²S/(4Tt)",
          symbols: [
            { sym: "s", meaning: "drawdown at distance r after time t, m" },
            { sym: "W(u)", meaning: "well function = exponential integral E₁(u)" },
            { sym: "u", meaning: "dimensionless argument — falls as t grows or r shrinks" },
            { sym: "S", meaning: "storativity (confined: 10⁻⁵–10⁻³)" },
            { sym: "t", meaning: "time since pumping began" }
          ],
          note: "Small-u (Cooper-Jacob, u < 0.01): W(u) ≈ −0.5772 − ln u. Anchors: W(0.01) = 4.038 · W(0.05) = 2.468 · W(0.1) = 1.823."
        }
      },
      {
        title: "Compute the argument u",
        theory: "u is pure dimensionless bookkeeping — distance squared times storativity over four times transmissivity times time.",
        calc: [
          "u = r²S/(4Tt) = (200² × 1 × 10⁻³)/(4 × 500 × 2)",
          "u = 40/4000 = 0.01"
        ],
        result: "u = 0.01 → small-u Cooper-Jacob region (u < 0.01 boundary)"
      },
      {
        title: "Drawdown from the well function",
        theory: "The prefactor Q/4πT is fixed by the aquifer and the pump; the well function carries all the space-time behaviour.",
        calc: [
          "Q/(4πT) = 2500/(4π × 500) = 2500/6283.2 = 0.3979 m",
          "s = 0.3979 × 4.038 = 1.61 m"
        ],
        result: "s ≈ 1.61 m"
      },
      {
        title: "Cooper-Jacob cross-check",
        theory: "For u < 0.01 the well function collapses to −0.5772 − ln u, which is the basis of the straight-line pumping-test analysis. It also explains the trend: as t grows, u falls, W(u) grows, so the drawdown deepens with time.",
        calc: ["W(0.01) ≈ −0.5772 − ln(0.01) + 0.01 = −0.5772 + 4.6052 + 0.01 = 4.038 ✓", "Same logic in reverse (recharge): storage gained ΔV = Sy·A·Δh over a water-table rise"],
        result: "Check passes: W(0.01) = 4.038 exactly as tabulated"
      }
    ],
    finalAnswer: "u = 0.01 · s ≈ 1.61 m at r = 200 m after 2 days",
    pyqQIds: ["gw-dd-q5"],
    variants: [
      {
        id: "GW-M04-v1",
        title: "Recognise the well-function argument",
        twist: "Pure formula recognition — one mark, seconds of work.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2024",
        statement:
          "In the Theis solution for unsteady radial flow to a well in a confined aquifer, the well-function argument u equals:",
        solution: [
          "Theis: s = (Q/4πT)·W(u) with u = r²S/(4Tt).",
          "u is dimensionless; it falls as t grows or r shrinks — the cone deepens and expands with pumping time.",
          "The reciprocal 2.25Tt/(r²S) belongs inside the Cooper-Jacob log — a different equation."
        ],
        answer: "u = r²S/(4Tt)"
      },
      {
        id: "GW-M04-v2",
        title: "Time to reach the Cooper-Jacob region",
        twist: "Solve u = 0.01 for t instead of s.",
        origin: "new-variant",
        statement:
          "A confined aquifer (T = 500 m²/day, S = 1 × 10⁻³) is pumped at a constant rate. At an observation well r = 100 m away, after how much pumping time does the argument u first fall to 0.01?",
        solution: [
          "u = r²S/(4Tt) = 0.01 → t = r²S/(4T × 0.01).",
          "r²S = 100² × 10⁻³ = 10; 4T × 0.01 = 4 × 500 × 0.01 = 20.",
          "t = 10/20 = 0.5 day = 12 hours — from then on the straight-line (Cooper-Jacob) analysis is valid."
        ],
        answer: "t = 0.5 day (12 h)"
      },
      {
        id: "GW-M04-v3",
        title: "Recharge estimation — storage gained instead of released",
        twist: "The same storativity logic run in reverse after the monsoon.",
        origin: "new-variant",
        statement:
          "Following the monsoon the water table over an area of 200 ha rises by 2.5 m. The specific yield of the unconfined aquifer is 0.12. The volume of water added to storage (recharge) is ____ m³ (nearest integer).",
        solution: [
          "Water-table fluctuation method: ΔV = Sy·A·Δh — specific yield, never porosity.",
          "A = 200 ha = 2 × 10⁶ m².",
          "ΔV = 0.12 × 2 × 10⁶ × 2.5 = 6 × 10⁵ = 600,000 m³."
        ],
        answer: "ΔV = 600,000 m³"
      }
    ],
    visuals: [
      { kind: "well-drawdown", caption: "Expanding transient cone of depression: at time t the drawdown s(r, t) is largest at the well and zero beyond the current cone edge — the Theis solution describes the whole family of snapshots before steady state." }
    ],
    takeaways: [
      "THIEM = steady, two observation wells, delivers T only; THEIS = transient, W(u), delivers T and S — one word picks the formula.",
      "s = (Q/4πT)·W(u) with u = r²S/(4Tt); ES papers hand you u or W(u) — substitute mechanically and keep 3 significant figures.",
      "Cooper-Jacob (u < 0.01): W(u) ≈ −0.5772 − ln u; anchors W(0.01) = 4.038, W(0.1) = 1.823.",
      "Storage symmetry: what storativity releases under drawdown it absorbs under recharge — ΔV = Sy·A·Δh."
    ],
    traps: [
      { trap: "Swapping Thiem and Theis.", fix: "Steady two-well test → Thiem (T only); transient s vs t data → Theis (T and S)." },
      { trap: "Inverting the argument (u = 4Tt/r²S).", fix: "u = r²S/(4Tt) — distance terms on top; the reciprocal lives only inside the Cooper-Jacob log." },
      { trap: "Assuming W(u) falls as u falls.", fix: "The reverse: W(u) GROWS as u falls (W(0.01) = 4.038 > W(0.1) = 1.823) — drawdown deepens with time." }
    ]
  }
];
