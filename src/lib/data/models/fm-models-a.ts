import type { ModelRecord } from "./types";

// ============================================================
// GATE ES 2027 · MODEL NOTEBOOK — FM batch A (M01–M06)
// Fluid properties · Pressure scales · Manometry
// Block s4-hyd · Water cluster · Sections 4–5
//
// Every model's pyqQIds point at REAL bank questions
// (kind="pyq") — the notebook resolves them live so each model
// is ANSWERED FROM PYQs (year + official answer shown).
// ============================================================

export const FM_MODELS_A: ModelRecord[] = [
  // ------------------------------------------------------------
  // M01 — PROPERTY CONVERSION CHAIN (ρ ↔ γ ↔ S ↔ v)
  // ------------------------------------------------------------
  {
    id: "FM-M01",
    family: "Fluid Property Conversions",
    title: "The ρ → γ → S → v conversion chain on a sample of fluid",
    order: 1,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-props",
    subtopicId: "props-basic",
    origin: "pyq",
    difficulty: "easy",
    frequency: "high",
    marksBand: "1 mark",
    statement:
      "An oil of specific gravity 0.9 occupies a volume of 5 m³ at 20 °C. Determine (i) its density, (ii) specific weight, (iii) total mass, (iv) total weight, and (v) specific volume.",
    given: [
      { symbol: "S", value: "0.9", unit: "—", meaning: "specific gravity (relative density) of oil" },
      { symbol: "V", value: "5", unit: "m³", meaning: "volume of oil sample" },
      { symbol: "g", value: "9.81", unit: "m/s²", meaning: "gravitational acceleration" },
      { symbol: "ρ_w", value: "1000", unit: "kg/m³", meaning: "reference density of water (4 °C)" },
      { symbol: "γ_w", value: "9.81", unit: "kN/m³", meaning: "specific weight of water" }
    ],
    find: "ρ, γ, m, W, v for the oil — the full property chain.",
    solution: [
      {
        title: "Concept — four ways to describe 'how much fluid'",
        theory:
          "Density says how much MASS sits in a metre cube; specific weight says how much WEIGHT gravity pulls out of the same metre cube; specific gravity compares the fluid to water; specific volume is the inverse of density (volume per unit mass). They are four views of one fact, so any one of them determines all the others through three bridges: γ = ρg, S = ρ/ρ_w = γ/γ_w, and v = 1/ρ. GATE never asks all four — it asks exactly one conversion and hopes you slip a factor of g.",
        formula: {
          name: "The conversion triangle",
          expr: "γ = ρ·g  ·  S = ρ/ρ_w = γ/γ_w  ·  v = 1/ρ",
          symbols: [
            { sym: "ρ", meaning: "density, kg/m³" },
            { sym: "γ", meaning: "specific weight, N/m³ (γ = ρg — multiply by g exactly ONCE)" },
            { sym: "S", meaning: "specific gravity, dimensionless" },
            { sym: "v", meaning: "specific volume, m³/kg" }
          ],
          note: "S has no units — '0.9' never carries kg or N."
        }
      },
      {
        title: "Density from specific gravity",
        theory: "Specific gravity is a ratio to water's density, so multiply water's density by S.",
        formula: { name: "Density", expr: "ρ = S · ρ_w", symbols: [{ sym: "ρ_w", meaning: "1000 kg/m³ reference" }] },
        calc: ["ρ = 0.9 × 1000", "ρ = 900 kg/m³"],
        result: "ρ = 900 kg/m³"
      },
      {
        title: "Specific weight from density",
        theory: "Weight per unit volume = mass per unit volume acted on by gravity.",
        formula: { name: "Specific weight", expr: "γ = ρ·g", symbols: [{ sym: "g", meaning: "9.81 m/s²" }] },
        calc: ["γ = 900 × 9.81 = 8829 N/m³", "γ = 8.829 kN/m³"],
        result: "γ = 8.83 kN/m³"
      },
      {
        title: "Total mass and total weight",
        theory: "Mass fills the volume at density; weight is that mass times g (or directly γV).",
        formula: { name: "Extent conversions", expr: "m = ρV · W = γV = mg", symbols: [{ sym: "V", meaning: "5 m³ sample volume" }] },
        calc: ["m = 900 × 5 = 4500 kg", "W = 8.829 × 5 = 44.15 kN"],
        result: "m = 4500 kg (4.5 t) · W = 44.15 kN"
      },
      {
        title: "Specific volume (the reciprocal)",
        theory: "Specific volume is volume per unit mass — density flipped over.",
        formula: { name: "Specific volume", expr: "v = 1/ρ", symbols: [{ sym: "v", meaning: "m³/kg" }] },
        calc: ["v = 1/900 = 1.11 × 10⁻³ m³/kg"],
        result: "v = 1.11 × 10⁻³ m³/kg"
      }
    ],
    finalAnswer: "ρ = 900 kg/m³ · γ = 8.83 kN/m³ · m = 4500 kg · W = 44.15 kN · v = 1.11 × 10⁻³ m³/kg",
    pyqQIds: ["fm-props-q4"],
    variants: [
      {
        id: "FM-M01-v1",
        title: "Mercury column — weight of a barometer tube-full",
        twist: "Same chain with S = 13.6 (mercury) instead of oil.",
        origin: "new-variant",
        statement: "Find the density and specific weight of mercury (S = 13.6).",
        solution: [
          "ρ = 13.6 × 1000 = 13 600 kg/m³",
          "γ = 13.6 × 9.81 = 133.4 kN/m³",
          "These two constants end half of all manometer questions."
        ],
        answer: "ρ_Hg = 13 600 kg/m³ · γ_Hg = 133.4 kN/m³"
      },
      {
        id: "FM-M01-v2",
        title: "Mass of a water tank in kg and kN",
        twist: "Water itself, but volume in litres — a unit trap.",
        origin: "new-variant",
        statement: "A tank holds 2500 L of water. Find its mass and weight.",
        solution: [
          "2500 L = 2.5 m³ (1 m³ = 1000 L — the trap is forgetting the ÷1000)",
          "m = 1000 × 2.5 = 2500 kg",
          "W = 9.81 × 2.5 = 24.5 kN"
        ],
        answer: "m = 2500 kg · W = 24.53 kN"
      },
      {
        id: "FM-M01-v3",
        title: "Two-fluid column balance",
        twist: "Water and oil stacked in a tube — balance heights via S.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2024",
        statement: "A tube contains 2 m of water balanced by an oil column of the same base pressure. If S_oil = 0.8, find the oil column height.",
        solution: [
          "Same hydrostatic pressure at the base: γ_w h_w = γ_oil h_oil",
          "9.81 × 2 = (0.8 × 9.81) × h_oil",
          "h_oil = 2 / 0.8 = 2.5 m",
          "Rule: the lighter fluid needs a TALLER column — height ∝ 1/S."
        ],
        answer: "h_oil = 2.5 m"
      }
    ],
    visuals: [],
    takeaways: [
      "γ = ρg and S = ρ/ρ_w — apply g exactly once, never twice.",
      "S is dimensionless; 'specific gravity 0.9' carries no units.",
      "Lighter fluid → taller balancing column (h ∝ 1/S)."
    ],
    traps: [
      { trap: "Multiplying by g twice (kg/m³ → N/m³ → 'kN/m³' again).", fix: "Write the unit next to every intermediate number." },
      { trap: "Litre → m³ slip (2500 L is 2.5 m³, not 2500 m³).", fix: "1 L = 10⁻³ m³ — divide by 1000 exactly once." }
    ]
  },

  // ------------------------------------------------------------
  // M02 — VISCOSITY & NEWTON'S LAW OF VISCOSITY
  // ------------------------------------------------------------
  {
    id: "FM-M02",
    family: "Newton's Law of Viscosity",
    title: "Shear stress and drag force on a plate sliding over an oil film",
    order: 2,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-props",
    subtopicId: "props-viscosity",
    origin: "pyq",
    difficulty: "easy",
    frequency: "high",
    marksBand: "1–2 marks",
    statement:
      "A square plate 0.8 m × 0.8 m slides at 1.2 m/s over a 1.5 mm thick oil film (μ = 0.65 Pa·s) whose lower surface is fixed. Compute the shear stress, the drag force, and the power needed to keep the plate moving.",
    given: [
      { symbol: "A", value: "0.64", unit: "m²", meaning: "plate area (0.8 × 0.8)" },
      { symbol: "u", value: "1.2", unit: "m/s", meaning: "plate (top-surface) velocity" },
      { symbol: "dy", value: "1.5", unit: "mm", meaning: "film thickness = velocity-gap" },
      { symbol: "μ", value: "0.65", unit: "Pa·s", meaning: "dynamic (absolute) viscosity of oil" }
    ],
    find: "τ (shear stress), F (drag), P (power).",
    solution: [
      {
        title: "Concept — viscosity is momentum friction",
        theory:
          "The plate drags the oil next to it; that layer drags the layer below, and so on — a velocity ladder forms from u at the plate down to 0 at the fixed wall. Newton's law of viscosity states that the shear stress needed to maintain this ladder is proportional to how steeply velocity changes with distance: τ = μ (du/dy). Oil with μ = 0.65 Pa·s is 650 times thicker-frictioned than water (μ ≈ 10⁻³ Pa·s).",
        formula: {
          name: "Newton's law of viscosity",
          expr: "τ = μ · (du/dy)",
          symbols: [
            { sym: "τ", meaning: "shear stress, Pa = N/m²" },
            { sym: "μ", meaning: "dynamic viscosity, Pa·s (= N·s/m² = 10 poise)" },
            { sym: "du/dy", meaning: "velocity gradient (rate of shear strain), s⁻¹" }
          ],
          note: "Linear profile → du/dy = u/y (the gap average gradient is exact)."
        }
      },
      {
        title: "Shear stress",
        theory: "Velocity rises linearly from 0 to 1.2 m/s across 1.5 mm, so the gradient is u/y.",
        calc: [
          "du/dy = 1.2 / 0.0015 = 800 s⁻¹",
          "τ = 0.65 × 800 = 520 Pa"
        ],
        result: "τ = 520 Pa (N/m²)"
      },
      {
        title: "Drag force on the plate",
        theory: "Shear stress acts on every square metre of the wetted underside.",
        formula: { name: "Drag", expr: "F = τ · A", symbols: [{ sym: "A", meaning: "wetted area, m²" }] },
        calc: ["F = 520 × 0.64 = 332.8 N"],
        result: "F = 332.8 N"
      },
      {
        title: "Power required",
        theory: "Power = force × velocity in the direction of motion.",
        formula: { name: "Power", expr: "P = F · u", symbols: [{ sym: "P", meaning: "W (J/s)" }] },
        calc: ["P = 332.8 × 1.2 = 399.4 W"],
        result: "P ≈ 0.40 kW"
      }
    ],
    finalAnswer: "τ = 520 Pa · F = 332.8 N · P ≈ 0.4 kW",
    pyqQIds: ["fm-props-q1", "fm-props-q2", "fm-props-q3"],
    variants: [
      {
        id: "FM-M02-v1",
        title: "CGS units — poise and stokes",
        twist: "Viscosity given in CGS; answer needed in SI.",
        origin: "pyq-variant",
        pyqYear: "GATE-CE 2011",
        statement: "An oil has μ = 2 poise and density 900 kg/m³. Find μ in SI and the kinematic viscosity in stokes.",
        solution: [
          "1 poise = 0.1 Pa·s → μ = 0.2 Pa·s",
          "ν = μ/ρ = 0.2/900 = 2.22 × 10⁻⁴ m²/s",
          "1 stoke = 10⁻⁴ m²/s → ν = 2.22 stokes"
        ],
        answer: "μ = 0.2 Pa·s · ν = 2.22 stokes (2.22 × 10⁻⁴ m²/s)"
      },
      {
        id: "FM-M02-v2",
        title: "Two plates, reverse drag (Couette flow)",
        twist: "Both plates move — one held stationary by an external force.",
        origin: "new-variant",
        statement: "A belt moves at 3 m/s over a stationary plate through a 2 mm film of μ = 0.5 Pa·s. Find the shear on the stationary plate.",
        solution: [
          "du/dy = 3/0.002 = 1500 s⁻¹",
          "τ = 0.5 × 1500 = 750 Pa — same gradient, both surfaces feel 750 Pa.",
          "The film is symmetric: it drags the fixed plate forward exactly as it retards the belt."
        ],
        answer: "τ = 750 Pa on each surface"
      },
      {
        id: "FM-M02-v3",
        title: "Rheology match — identify the fluid class",
        twist: "Concept flip: no numbers, curve recognition.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2024",
        statement: "A fluid shows a straight τ–du/dy line that starts from a finite τ₀ on the stress axis. Classify it.",
        solution: [
          "Straight line but offset → stress exists even at zero strain rate",
          "That intercept is a YIELD stress → Bingham plastic (toothpaste, drilling mud)",
          "Through origin = Newtonian · bending down = pseudoplastic · bending up = dilatant"
        ],
        answer: "Bingham plastic (yield stress τ₀, then linear slope = μ)"
      }
    ],
    visuals: [],
    takeaways: [
      "τ = μ du/dy with a LINEAR film profile → gradient = u/y.",
      "1 Pa·s = 10 poise; 1 stoke = 10⁻⁴ m²/s; ν = μ/ρ.",
      "Liquid μ falls with T; gas μ rises with T.",
      "Power = F·u closes the question — GATE loves the last line."
    ],
    traps: [
      { trap: "mm film left in mm (gradient off by 1000).", fix: "Convert the gap to metres BEFORE dividing." },
      { trap: "Using ν (kinematic) where μ (dynamic) belongs.", fix: "Check units: Pa·s vs m²/s." }
    ]
  },

  // ------------------------------------------------------------
  // M03 — SURFACE TENSION & CAPILLARITY
  // ------------------------------------------------------------
  {
    id: "FM-M03",
    family: "Surface Tension & Capillarity",
    title: "Capillary rise and excess pressure in droplets, bubbles and jets",
    order: 3,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-props",
    subtopicId: "props-surface",
    origin: "pyq",
    difficulty: "easy",
    frequency: "mid",
    marksBand: "1–2 marks",
    statement:
      "A clean glass tube of 2 mm bore is dipped vertically in water at 20 °C (σ = 0.073 N/m, contact angle ≈ 0°). Find the capillary rise. Also find the pressure inside a 1 mm water droplet and a 1 mm soap bubble for the same σ.",
    given: [
      { symbol: "d", value: "2", unit: "mm", meaning: "tube bore (diameter)" },
      { symbol: "σ", value: "0.073", unit: "N/m", meaning: "surface tension of water at 20 °C" },
      { symbol: "θ", value: "0", unit: "°", meaning: "contact angle water–clean glass (complete wetting)" },
      { symbol: "ρ_w", value: "1000", unit: "kg/m³", meaning: "water density" }
    ],
    find: "Capillary rise h; droplet excess pressure; soap-bubble excess pressure.",
    solution: [
      {
        title: "Concept — why a liquid climbs a thin tube",
        theory:
          "Surface tension σ (N/m) is the contractive force per unit length acting IN the liquid surface. In a narrow tube the water surface must curve (a meniscus); a curved surface sustains a pressure difference Δp = σ(1/R₁ + 1/R₂) across it (Laplace). For a spherical meniscus of contact angle θ in a tube of diameter d, the pressure jump sucks the column up until its hydrostatic weight balances: σπd·cosθ = ρg·h·(πd²/4) → h = 4σcosθ/(ρgd). Wetting (θ < 90°) rises; non-wetting (θ > 90°, mercury) depresses.",
        formula: {
          name: "Capillary rise / depression",
          expr: "h = 4σ·cosθ / (ρ·g·d)",
          symbols: [
            { sym: "σ", meaning: "surface tension, N/m" },
            { sym: "θ", meaning: "contact angle measured through the liquid" },
            { sym: "d", meaning: "tube DIAMETER, m" },
            { sym: "h", meaning: "rise (+) or depression (−), m" }
          ],
          note: "θ < 90° → cosθ > 0 → RISE · θ > 90° → cosθ < 0 → DEPRESSION."
        }
      },
      {
        title: "Capillary rise of water in the 2 mm tube",
        calc: [
          "h = 4 × 0.073 × cos 0° / (1000 × 9.81 × 0.002)",
          "h = 0.292 / 19.62",
          "h = 0.01488 m"
        ],
        result: "h ≈ 14.9 mm rise"
      },
      {
        title: "Excess pressure inside a droplet",
        theory:
          "A droplet has ONE surface. Cutting it into halves: pressure force Δp·(πd²/4) balances the ring of surface tension σ·πd acting around the equator → Δp = 4σ/d. A soap bubble has TWO surfaces (inner + outer) → 8σ/d; a free cylindrical jet has one curved direction → 2σ/d.",
        formula: {
          name: "Laplace pressure jumps",
          expr: "droplet Δp = 4σ/d · bubble Δp = 8σ/d · jet Δp = 2σ/d",
          symbols: [
            { sym: "d", meaning: "diameter, m (use d, not radius)" },
            { sym: "Δp", meaning: "pressure INSIDE minus outside, Pa" }
          ]
        },
        calc: ["Δp_droplet = 4 × 0.073 / 0.001 = 292 Pa"],
        result: "Droplet (1 mm): Δp = 292 Pa"
      },
      {
        title: "Soap bubble — double surface",
        calc: ["Δp_bubble = 8 × 0.073 / 0.001 = 584 Pa"],
        result: "Bubble (1 mm): Δp = 584 Pa (exactly twice the droplet)"
      }
    ],
    finalAnswer: "h ≈ 14.9 mm rise · droplet Δp = 292 Pa · bubble Δp = 584 Pa",
    pyqQIds: ["fm-props-q5"],
    variants: [
      {
        id: "FM-M03-v1",
        title: "Halve the bore → double the climb",
        twist: "Inverse-diameter law.",
        origin: "new-variant",
        statement: "What happens to the capillary rise if the tube bore is halved to 1 mm?",
        solution: [
          "h ∝ 1/d (all else fixed)",
          "h' = 4σ/(ρg·d/2) = 2h → 29.8 mm",
          "Capillary errors in piezometers are why manometer tubes are 10 mm+, not 2 mm."
        ],
        answer: "h doubles to ≈ 29.8 mm"
      },
      {
        id: "FM-M03-v2",
        title: "Mercury depression in glass",
        twist: "Non-wetting liquid — sign flip.",
        origin: "new-variant",
        statement: "A 2 mm glass tube dips in mercury (σ = 0.48 N/m, θ = 130°, ρ = 13 600 kg/m³). Find the level change.",
        solution: [
          "cos 130° = −0.643 (θ > 90°, non-wetting)",
          "h = 4 × 0.48 × (−0.643) / (13 600 × 9.81 × 0.002)",
          "h = −1.237 / 266.8 = −4.6 mm"
        ],
        answer: "Depression ≈ 4.6 mm (level FALLS in the tube)"
      },
      {
        id: "FM-M03-v3",
        title: "Force to pull a ring / plate from water",
        twist: "Surface tension as a force: F = σ × perimeter.",
        origin: "new-variant",
        statement: "A thin ring of 60 mm circumference is pulled from water. What extra force does surface tension add?",
        solution: [
          "Two surfaces wet the ring (inside + outside edges)",
          "F = σ × perimeter × 2 = 0.073 × 0.060 × 2",
          "F = 0.00876 N ≈ 8.8 mN"
        ],
        answer: "F = 2σ·(perimeter) ≈ 8.8 mN"
      }
    ],
    visuals: [],
    takeaways: [
      "h = 4σcosθ/(ρgd) — diameter (not radius) in the denominator.",
      "Droplet 4σ/d · bubble 8σ/d · jet 2σ/d — count the surfaces.",
      "Mercury in glass depresses; water in clean glass rises.",
      "σ falls with temperature and → 0 at boiling."
    ],
    traps: [
      { trap: "Using radius in h = 4σcosθ/(ρgd).", fix: "The 4 already encodes diameter — d = 2R." },
      { trap: "Forgetting the sign of cosθ for mercury.", fix: "θ > 90° ⇒ depression — write the minus." }
    ]
  },

  // ------------------------------------------------------------
  // M04 — BULK MODULUS & COMPRESSIBILITY
  // ------------------------------------------------------------
  {
    id: "FM-M04",
    family: "Bulk Modulus & Compressibility",
    title: "Pressure needed to compress water by a given fraction",
    order: 4,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-props",
    subtopicId: "props-bulk",
    origin: "pyq",
    difficulty: "easy",
    frequency: "low",
    marksBand: "1 mark",
    statement:
      "Water has a bulk modulus of elasticity E_v = 2.1 GPa. (i) What pressure increase is required to compress a volume of water by 1%? (ii) At what speed does a pressure wave travel through the water? (iii) What happens to the required pressure if the water contains 2% entrained air bubbles?",
    given: [
      { symbol: "E_v", value: "2.1", unit: "GPa", meaning: "bulk modulus of elasticity of water" },
      { symbol: "ΔV/V", value: "0.01", unit: "—", meaning: "target volumetric strain (1%)" },
      { symbol: "ρ_w", value: "1000", unit: "kg/m³", meaning: "water density" }
    ],
    find: "Δp for 1% compression, sound speed c, air-mixture effect.",
    solution: [
      {
        title: "Concept — how stiff is a liquid?",
        theory:
          "The bulk modulus measures a fluid's resistance to being squeezed: E_v = −V·(dp/dV) — pressure rise per fractional volume LOSS. Its reciprocal is the compressibility (1/E_v). Water at 2.1 GPa is half as stiff as steel-to-water comparison (steel ≈ 200 GPa) yet 20 000× stiffer than air at atmospheric pressure — this is why liquids transmit pressure waves quickly and why water hammer is violent.",
        formula: {
          name: "Bulk modulus working form",
          expr: "E_v = −Δp / (ΔV/V)  ⇒  Δp = E_v · (ΔV/V)",
          symbols: [
            { sym: "E_v", meaning: "bulk modulus, Pa (stiffness)" },
            { sym: "ΔV/V", meaning: "fractional volume change (negative when compressed)" },
            { sym: "1/E_v", meaning: "compressibility, Pa⁻¹ (squishiness)" }
          ]
        }
      },
      {
        title: "Pressure for 1% compression",
        calc: ["Δp = 2.1 × 10⁹ × 0.01", "Δp = 2.1 × 10⁷ Pa = 21 MPa"],
        result: "Δp = 21 MPa (≈ 210 atmospheres for a mere 1% squeeze)"
      },
      {
        title: "Pressure-wave (sound) speed",
        theory: "A weak pressure wave travels at c = √(E_v/ρ) — stiffness pushes, density resists.",
        formula: { name: "Wave speed", expr: "c = √(E_v/ρ)", symbols: [{ sym: "c", meaning: "speed of sound in the fluid, m/s" }] },
        calc: ["c = √(2.1 × 10⁹ / 1000)", "c = √(2.1 × 10⁶) = 1449 m/s"],
        result: "c ≈ 1449 m/s"
      },
      {
        title: "Effect of entrained air",
        theory:
          "Air's effective bulk modulus at atmospheric pressure is only about γ·p ≈ 1.4 × 10⁵ Pa. A 2% air volume makes the mixture's effective E_v collapse toward ~7 MPa — the wave speed crashes from 1449 m/s to a few tens of m/s, and water-hammer pressures collapse with it.",
        result: "Mixture E_eff ≈ 7 MPa → c collapses to ~25–30 m/s — enormous softening."
      }
    ],
    finalAnswer: "Δp = 21 MPa · c ≈ 1449 m/s · 2% air → stiffness (and wave speed) collapse by ~50×",
    pyqQIds: ["fm-props-q6"],
    variants: [
      {
        id: "FM-M04-v1",
        title: "Density rise under pressure",
        twist: "Same law applied to ρ instead of V.",
        origin: "new-variant",
        statement: "Water at 5 MPa gauge: by what fraction does its density rise?",
        solution: [
          "Δρ/ρ = Δp/E_v = 5 × 10⁶ / 2.1 × 10⁹",
          "= 2.38 × 10⁻³ ≈ 0.24%"
        ],
        answer: "Δρ/ρ ≈ 0.24% — why water is treated as incompressible in FM pipe flow"
      },
      {
        id: "FM-M04-v2",
        title: "Gas wave speed",
        twist: "Change of medium — air instead of water.",
        origin: "new-variant",
        statement: "Find the sound speed in air (γ = 1.4, p = 101.3 kPa, ρ = 1.2 kg/m³).",
        solution: [
          "For a gas the process modulus is γp",
          "c = √(γp/ρ) = √(1.4 × 101300 / 1.2)",
          "c = √(118 200) ≈ 344 m/s"
        ],
        answer: "c ≈ 344 m/s at 20 °C"
      }
    ],
    visuals: [],
    takeaways: [
      "Δp = E_v·(ΔV/V) — water needs 21 MPa per 1% squeeze.",
      "c = √(E_v/ρ); for gases c = √(γp/ρ) = √(γRT).",
      "Vapour pressure rises with T; local p < p_v ⇒ cavitation."
    ],
    traps: [
      { trap: "Using 1% as 0.1 (order-of-magnitude slip).", fix: "1% = 10⁻² — count the zeros." },
      { trap: "Mixing compressibility with viscosity.", fix: "Compressibility = volume response; viscosity = shear response." }
    ]
  },

  // ------------------------------------------------------------
  // M05 — HYDROSTATIC LAW & PRESSURE SCALES
  // ------------------------------------------------------------
  {
    id: "FM-M05",
    family: "Hydrostatic Law & Pressure Scales",
    title: "Pressure at depth, gauge vs absolute, and the mercury barometer",
    order: 5,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-manometry",
    subtopicId: "man-law",
    origin: "pyq",
    difficulty: "easy",
    frequency: "high",
    marksBand: "1–2 marks",
    statement:
      "A tank holds 4 m of water open to the atmosphere. (i) Find the gauge and absolute pressure at its base (barometric pressure 101.3 kPa). (ii) To what height would mercury (S = 13.6) rise in a barometer at this atmospheric pressure?",
    given: [
      { symbol: "h", value: "4", unit: "m", meaning: "depth of water above the base point" },
      { symbol: "γ_w", value: "9.81", unit: "kN/m³", meaning: "specific weight of water" },
      { symbol: "p_atm", value: "101.3", unit: "kPa", meaning: "atmospheric (barometric) pressure" },
      { symbol: "S_Hg", value: "13.6", unit: "—", meaning: "specific gravity of mercury" }
    ],
    find: "Base gauge + absolute pressure; barometric mercury height.",
    solution: [
      {
        title: "Concept — the hydrostatic ladder",
        theory:
          "In a static fluid, weight stacks up: every metre of depth adds γ·1 Pa of pressure, in every direction equally (Pascal). The hydrostatic law dp/dz = −γ integrates to p = p₀ + γh. 'Gauge' pressure counts from atmospheric (0 at the free surface); 'absolute' counts from vacuum. Manometer problems live entirely on gauge pressures — only cavitation and vapour-pressure questions demand absolute.",
        formula: {
          name: "Hydrostatic law",
          expr: "p = p₀ + γ·h  (gauge: p₀ = 0 ⇒ p = γh)",
          symbols: [
            { sym: "γ", meaning: "specific weight of the fluid, N/m³" },
            { sym: "h", meaning: "vertical depth BELOW the reference surface, m" },
            { sym: "p₀", meaning: "pressure acting on the reference surface, Pa" }
          ],
          note: "p_abs = p_gauge + p_atm (≈ 101.3 kPa at sea level)."
        }
      },
      {
        title: "Gauge pressure at the base",
        calc: ["p_g = γ_w × h = 9.81 × 4", "p_g = 39.24 kPa"],
        result: "p_gauge = 39.24 kPa"
      },
      {
        title: "Absolute pressure at the base",
        calc: ["p_abs = 39.24 + 101.3", "p_abs = 140.5 kPa"],
        result: "p_abs ≈ 140.5 kPa (≈ 1.39 atm)"
      },
      {
        title: "Barometer height",
        theory:
          "A barometer is the hydrostatic law in reverse: the atmosphere pushes a mercury column up until γ_Hg·h_bal = p_atm. Mercury is chosen because S = 13.6 makes h a handy 0.76 m — water would need 10.33 m.",
        formula: { name: "Barometric height", expr: "h_bal = p_atm / (S·γ_w)", symbols: [{ sym: "S·γ_w", meaning: "γ_Hg = 13.6 × 9.81 = 133.4 kN/m³" }] },
        calc: ["h_bal = 101.3 / 133.4 = 0.760 m"],
        result: "h_bal = 760 mm of mercury — the standard atmosphere"
      }
    ],
    finalAnswer: "p_gauge = 39.24 kPa · p_abs = 140.5 kPa · h_bal = 760 mm Hg",
    pyqQIds: ["fm-manometry-q2", "fm-manometry-q6"],
    variants: [
      {
        id: "FM-M05-v1",
        title: "Depth of water for a given gauge pressure",
        twist: "Invert the law — find h from p.",
        origin: "new-variant",
        statement: "A gauge reads 58.86 kPa at the bottom of a tank. What is the water depth?",
        solution: ["h = p/γ = 58.86/9.81 = 6.0 m"],
        answer: "h = 6 m"
      },
      {
        id: "FM-M05-v2",
        title: "Pressure at altitude — falling with height",
        twist: "Negative h (above the surface).",
        origin: "pyq-variant",
        pyqYear: "GATE-CE 2015",
        statement: "At what height above a reservoir surface does the (constant-density) atmosphere drop by 10 kPa?",
        solution: [
          "h = Δp/γ_air = 10 000 / (1.2 × 9.81)",
          "h = 10 000 / 11.77 = 850 m",
          "Real atmosphere thins exponentially; constant-ρ is only valid for a few hundred metres."
        ],
        answer: "≈ 850 m (constant-density idealisation)"
      },
      {
        id: "FM-M05-v3",
        title: "Vapour-pressure / cavitation check",
        twist: "Pressure scale question in disguise.",
        origin: "new-variant",
        statement: "Water at 20 °C (p_v = 2.34 kPa abs) flows where local absolute pressure falls to 2.0 kPa. What happens?",
        solution: [
          "p_local (2.0 kPa) < p_v (2.34 kPa) — the liquid cannot stay liquid",
          "Vapour bubbles nucleate ⇒ cavitation (pitting of pumps/propellers)",
          "Prevention = keep NPSH: p_atm − p_v + static head above the required margin."
        ],
        answer: "Cavitation begins — local p below vapour pressure"
      }
    ],
    visuals: [],
    takeaways: [
      "p = γh (gauge) — depth only, no shape of the tank matters.",
      "p_abs = p_g + 101.3 kPa; barometer: 760 mm Hg.",
      "Cavitation ⇔ local p_abs < p_v(T)."
    ],
    traps: [
      { trap: "Adding atmospheric pressure inside manometer arithmetic.", fix: "Work gauge throughout; convert only at the end if asked." },
      { trap: "Using depth along a slope instead of vertical depth.", fix: "h is VERTICAL distance below the free surface." }
    ]
  },

  // ------------------------------------------------------------
  // M06 — U-TUBE DIFFERENTIAL MANOMETER
  // ------------------------------------------------------------
  {
    id: "FM-M06",
    family: "Differential Manometer (U-Tube)",
    title: "Pressure difference between two pipes through a mercury U-tube",
    order: 6,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-manometry",
    subtopicId: "man-utube",
    origin: "pyq",
    difficulty: "medium",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "A mercury U-tube differential manometer connects two horizontal pipes A and B, both carrying water and at the same level. The mercury reading (difference of mercury levels) is x = 100 mm. Find the pressure difference p_A − p_B.",
    given: [
      { symbol: "x", value: "100", unit: "mm", meaning: "manometer deflection (Δ of mercury levels)" },
      { symbol: "S_m", value: "13.6", unit: "—", meaning: "specific gravity of mercury (manometer fluid)" },
      { symbol: "s", value: "1.0", unit: "—", meaning: "specific gravity of water (pipe fluid, both sides)" },
      { symbol: "Δz", value: "0", unit: "m", meaning: "pipes at the same datum" }
    ],
    find: "p_A − p_B from the manometer reading.",
    solution: [
      {
        title: "Concept — walking the manometer",
        theory:
          "A differential manometer is a pressure balance written by walking through the fluid: start at one pipe, add pressure going DOWN each limb, subtract going UP, and equate to the other pipe's pressure. Every mercury step of height z contributes γ_m·z; every water step contributes γ_w·z. The mercury sits lower on the high-pressure side — GATE's figure tells you which side that is; if not, assume p_A > p_B and check the sign at the end.",
        formula: {
          name: "U-tube differential (same fluid both sides, same datum)",
          expr: "p_A − p_B = (γ_m − γ_w) · x = (S_m − s)·γ_w·x",
          symbols: [
            { sym: "x", meaning: "mercury-level difference (deflection), m" },
            { sym: "γ_m", meaning: "S_m·γ_w = 13.6 × 9.81 = 133.4 kN/m³ (mercury)" },
            { sym: "s", meaning: "specific gravity of the PIPE fluid (here water = 1)" }
          ],
          note: "General walk: p_A − p_B = x·γ_m·(1) − (water columns cancel when both pipes are level)."
        }
      },
      {
        title: "Walk the loop (why the water cancels)",
        theory:
          "Path: pipe A → down the left water column to mercury → across the mercury to below the right limb → up to pipe B. The two water columns are mirror images because the pipes sit at the same datum, so their γ_w terms cancel; only the mercury step x survives, and it is counted with its full specific weight.",
        calc: [
          "p_A = p_B + γ_m·x − γ_w·x  (right limb's mercury sits x higher)",
          "p_A − p_B = (13.6 − 1.0) × 9.81 kN/m³ × 0.10 m",
          "p_A − p_B = 12.6 × 9.81 × 0.10"
        ],
        result: "p_A − p_B = 12.36 kPa (A is the high-pressure pipe)"
      },
      {
        title: "Sanity check — units and magnitude",
        theory:
          "12.36 kPa ≈ 1.26 m of water: a 100 mm mercury reading equals 1.26 m water head (the 12.6× lever). Manometers multiply small pressure differences into readable deflections.",
        calc: ["h_eq = 12.36/9.81 = 1.26 m of water", "1 mm Hg ⇔ 12.6 mm H₂O for water pipes"]
      }
    ],
    finalAnswer: "p_A − p_B = (S_m − s)·γ_w·x = 12.6 × 9.81 × 0.10 = 12.36 kPa",
    pyqQIds: ["fm-manometry-q3", "fm-manometry-q4"],
    variants: [
      {
        id: "FM-M06-v1",
        title: "Two different fluids (water vs oil pipe)",
        twist: "s ≠ 1 on one limb — the (S_m − s) lever changes.",
        origin: "pyq-variant",
        pyqYear: "GATE-CE 2003",
        statement: "Pipe A carries water, pipe B carries oil of S = 0.9, same datum, mercury reading x = 100 mm. Now what is p_A − p_B?",
        solution: [
          "Effective lever = S_m·x − s_B·x with both measured from the datum walk:",
          "p_A − p_B = (S_m − s_oil)·γ_w·x = (13.6 − 0.9) × 9.81 × 0.1",
          "= 12.7 × 9.81 × 0.1 = 12.46 kPa",
          "The lighter oil column 'helps' the pressure difference slightly."
        ],
        answer: "p_A − p_B = 12.46 kPa"
      },
      {
        id: "FM-M06-v2",
        title: "Pipes at different elevations",
        twist: "Datum term z appears in the walk.",
        origin: "new-variant",
        statement: "Same water pipes, but B sits 1 m ABOVE A. Mercury reading x = 100 mm. Find p_A − p_B.",
        solution: [
          "Full walk: p_A − p_B = (γ_m − γ_w)x + γ_w·Δz (Δz = z_B − z_A)",
          "= 12.36 + 9.81 × (−1)",
          "= 12.36 − 9.81 = 2.55 kPa",
          "The 1 m lift of water cancels most of the mercury signal."
        ],
        answer: "p_A − p_B = 2.55 kPa"
      },
      {
        id: "FM-M06-v3",
        title: "Inverted differential manometer (gas/lighter fluid)",
        twist: "Mercury on top, gas pipes below — sign logic flips.",
        origin: "new-variant",
        statement: "An inverted U-tube with oil (S = 0.8) as gauge fluid connects two water pipes; reading x = 150 mm. Find p_A − p_B.",
        solution: [
          "Gauge fluid is LIGHTER than water → p_A − p_B = −(γ_w − γ_oil)x = −(1 − 0.8) × 9.81 × 0.15",
          "p_A − p_B = −0.294 kPa ⇒ p_B exceeds p_A by 294 Pa",
          "Inverted manometers suit small gas-side differences."
        ],
        answer: "p_B − p_A = 0.294 kPa (sign reversed by the inverted geometry)"
      }
    ],
    visuals: [
      { kind: "manometer", caption: "U-tube differential manometer: mercury deflection x between two water pipes at the same datum — walk pressure down each limb and back." }
    ],
    takeaways: [
      "Same fluid, same level: Δp = (S_m − s)γ_w·x — memorise the 12.6 lever for water.",
      "Always walk the loop; never trust a remembered sign convention.",
      "1 mm Hg reading ⇔ 12.6 mm water for water pipes."
    ],
    traps: [
      { trap: "Using x(γ_m − γ_w) when pipes are at DIFFERENT levels (missing γ_w·Δz).", fix: "Write the full walk: p_A + down-terms = p_B + up-terms." },
      { trap: "Reading x as half the total mercury travel.", fix: "x is the difference of the two mercury levels." }
    ]
  }
];