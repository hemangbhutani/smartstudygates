import type { ModelRecord } from "./types";

// ============================================================
// GATE ES 2027 · MODEL NOTEBOOK — FM batch C (M13–M17)
// Flow measurement · Orifice/tank · Momentum · Laminar · Moody
// Block s4-hyd · Water cluster
// ============================================================

export const FM_MODELS_C: ModelRecord[] = [
  // ------------------------------------------------------------
  // M13 — VENTURIMETER & PITOT TUBE (flow measurement)
  // ------------------------------------------------------------
  {
    id: "FM-M13",
    family: "Venturimeter & Pitot Measurement",
    title: "Discharge through a venturimeter and the pitot-velocity reading",
    order: 13,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-bernoulli",
    subtopicId: "bern-devices",
    origin: "pyq",
    difficulty: "medium",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "A horizontal venturimeter (inlet 100 mm, throat 50 mm) carries water. A mercury differential manometer across inlet–throat reads 100 mm deflection. Take C_d = 0.98. Find the discharge. Then find the water velocity where a pitot tube with a still-water piezometer shows a 150 mm level difference.",
    given: [
      { symbol: "d₁", value: "100", unit: "mm", meaning: "inlet diameter" },
      { symbol: "d₂", value: "50", unit: "mm", meaning: "throat diameter" },
      { symbol: "x", value: "100", unit: "mm", meaning: "mercury manometer deflection" },
      { symbol: "C_d", value: "0.98", unit: "—", meaning: "coefficient of discharge of the venturi" },
      { symbol: "h_pitot", value: "150", unit: "mm", meaning: "pitot-vs-static level difference" }
    ],
    find: "Q through the venturi; v from the pitot pair.",
    solution: [
      {
        title: "Concept — Bernoulli turned into a meter",
        theory:
          "A venturimeter squeezes the flow through a throat; Bernoulli converts the resulting pressure drop into a velocity measurement. The manometer reads the inlet–throat pressure difference in mercury units; converting it to water head gives h. The theoretical discharge Q_th = A₁A₂·√(2gh)/(√(A₁² − A₂²)); reality is corrected by C_d. A pitot tube is the same idea at a point: it stops the flow (total head) next to a static tap (static head); the difference h is the kinetic head, v = √(2gh).",
        formula: {
          name: "Venturimeter & Pitot",
          expr: "Q = C_d·A₁A₂·√(2gh) / √(A₁² − A₂²) · v_pitot = C_v·√(2gh)",
          symbols: [
            { sym: "h", meaning: "pressure difference expressed as metres of the PIPE fluid" },
            { sym: "C_d", meaning: "discharge coefficient (real/theoretical flow)" },
            { sym: "C_v", meaning: "pitot velocity coefficient ≈ 0.98" },
            { sym: "A₁, A₂", meaning: "inlet & throat areas, m²" }
          ],
          note: "h from mercury reading: h = x·(S_m − 1) for water pipes = 12.6x."
        }
      },
      {
        title: "Convert the manometer reading to water head",
        calc: [
          "h = x(S_m − 1) = 0.10 × 12.6 = 1.26 m of water"
        ],
        result: "h = 1.26 m"
      },
      {
        title: "Areas",
        calc: [
          "A₁ = π/4 × 0.1² = 7.854×10⁻³ m²",
          "A₂ = π/4 × 0.05² = 1.963×10⁻³ m²"
        ]
      },
      {
        title: "Theoretical + actual discharge",
        calc: [
          "√(2gh) = √(2×9.81×1.26) = 4.977 m/s",
          "A₁A₂ = 1.542×10⁻⁵; √(A₁² − A₂²) = √(6.169×10⁻⁵ − 3.854×10⁻⁶) = 7.60×10⁻³",
          "Q_th = 1.542×10⁻⁵ × 4.977/7.60×10⁻³ = 10.10×10⁻³ m³/s",
          "Q = 0.98 × 10.10 = 9.90 L/s"
        ],
        result: "Q ≈ 9.9 L/s"
      },
      {
        title: "Pitot velocity",
        theory: "The pitot measures point VELOCITY (kinetic head alone); the venturi measures DISCHARGE (integrated over area) — mixing the two is the classic 1-mark trap.",
        calc: [
          "v = √(2g·h) = √(2 × 9.81 × 0.15)",
          "v = √2.943 = 1.72 m/s"
        ],
        result: "v ≈ 1.72 m/s (C_v·√2gh with C_v = 0.98 → 1.68 m/s)"
      }
    ],
    finalAnswer: "Venturi Q ≈ 9.9 L/s · Pitot v ≈ 1.7 m/s",
    pyqQIds: ["fm-bernoulli-q4", "fm-bernoulli-q5", "fm-bernoulli-q6"],
    variants: [
      {
        id: "FM-M13-v1",
        title: "Orificemeter version — higher loss",
        twist: "Same skeleton, C_d ≈ 0.6–0.65 and sharp-edged loss.",
        origin: "new-variant",
        statement: "Replace the venturi by an orifice meter (same diameters, same reading, C_d = 0.62). Find Q.",
        solution: [
          "Identical Q_th = 10.10 L/s (geometry + h unchanged)",
          "Q = 0.62 × 10.10 = 6.26 L/s",
          "Orifice: cheap, lossy; venturi: costly, efficient — the trade GATE asks."
        ],
        answer: "Q ≈ 6.26 L/s (vs 9.9 for venturi)"
      },
      {
        id: "FM-M13-v2",
        title: "Inclined venturi — add the datum term",
        twist: "z-difference enters the manometer conversion.",
        origin: "pyq-variant",
        pyqYear: "GATE-CE 2014",
        statement: "The same venturi is vertical, throat 0.3 m ABOVE inlet. Mercury reading still 100 mm. Find h and Q.",
        solution: [
          "Manometer on an inclined/vertical meter reads the TOTAL head difference directly (pressure + elevation):",
          "h_total = 12.6x already includes the lift when the manometer taps are at inlet/throat",
          "If taps at the same level: h = 12.6x − Δz = 1.26 − 0.3 = 0.96 m",
          "Q ∝ √h: Q = 9.9 × √(0.96/1.26) = 9.9 × 0.872 = 8.6 L/s"
        ],
        answer: "h = 0.96 m (taps levelled) ⇒ Q ≈ 8.6 L/s"
      },
      {
        id: "FM-M13-v3",
        title: "Pitot in air (compressible-lite)",
        twist: "Gas flow with the same √(2gh) but in air head.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2022",
        statement: "A pitot-static tube in an air stream (ρ = 1.2 kg/m³) reads 500 Pa. Find the velocity.",
        solution: [
          "h_air = Δp/γ_air = 500/(1.2 × 9.81) = 42.5 m of air",
          "v = √(2×9.81×42.5) = √833.7 = 28.9 m/s",
          "Direct: v = √(2Δp/ρ) = √(2×500/1.2) = 28.9 m/s ✓"
        ],
        answer: "v ≈ 28.9 m/s"
      }
    ],
    visuals: [
      { kind: "venturi", caption: "Venturimeter: inlet → throat contraction converts pressure drop to discharge; h = 12.6x for water." },
      { kind: "pitot", caption: "Pitot-static pair: total minus static head = v²/2g — point velocity, not discharge." }
    ],
    takeaways: [
      "Venturi: Q = C_d·A₁A₂√(2gh)/√(A₁²−A₂²); h = 12.6x (water + Hg).",
      "Pitot: v = √(2gh) — point velocity; discharge is venturi's job.",
      "Orifice C_d ≈ 0.62 (lossy) vs venturi ≈ 0.98 — one mark lives here."
    ],
    traps: [
      { trap: "Using x directly as h (mercury mm as water m).", fix: "h = (S_m − 1)x for water pipes." },
      { trap: "Plugging throat area alone as 'the area'.", fix: "The A₁A₂/√(A₁²−A₂²) form is the safe memory." },
      { trap: "Inverted/inclined meter datum ignored.", fix: "h includes/needs the Δz term — check tap levels." }
    ]
  },

  // ------------------------------------------------------------
  // M14 — ORIFICE FLOW, JETS & TANK EMPTYING
  // ------------------------------------------------------------
  {
    id: "FM-M14",
    family: "Orifice Discharge & Tank Emptying",
    title: "Jet velocity, contraction and the time to drain a tank",
    order: 14,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-bernoulli",
    subtopicId: "bern-orifice",
    origin: "pyq",
    difficulty: "medium",
    frequency: "mid",
    marksBand: "2 marks",
    statement:
      "A 2 m deep tank, cross-section 2 m², is filled with water and drained through a 25 mm sharp-edged orifice at the bottom (C_c = 0.62, C_v = 0.98). Find (i) the ideal jet velocity at the start, (ii) the actual discharge at the start, (iii) the time to empty from full to zero.",
    given: [
      { symbol: "H₀", value: "2", unit: "m", meaning: "initial head above the orifice" },
      { symbol: "A_t", value: "2", unit: "m²", meaning: "tank plan area (constant)" },
      { symbol: "d", value: "25", unit: "mm", meaning: "orifice diameter" },
      { symbol: "C_c", value: "0.62", unit: "—", meaning: "coefficient of contraction" },
      { symbol: "C_v", value: "0.98", unit: "—", meaning: "coefficient of velocity" }
    ],
    find: "v_ideal, Q_actual, t_empty.",
    solution: [
      {
        title: "Concept — Torricelli + the three coefficients",
        theory:
          "Free jet from an orifice: Bernoulli from the tank surface to the jet gives Torricelli's v_th = √(2gH). Reality subtracts twice: friction slows the jet (C_v), and the streamlines pinch after the hole so the effective jet area is smaller (C_c = a_j/A₀). Their product is the discharge coefficient C_d = C_c·C_v. For emptying, the head itself falls as the tank drains, so Q(H) = C_d·A·√(2gH) integrates with the shrinking volume A_t·dH — the 2 in the numerator of the emptying time is the integral of 1/√H.",
        formula: {
          name: "Orifice flow & emptying time",
          expr: "v_th = √(2gH) · Q = C_d·A₀√(2gH) · t = 2A_t/(C_d·A₀√(2g))·(√H₁ − √H₂)",
          symbols: [
            { sym: "C_d", meaning: "= C_v·C_c; sharp orifice ≈ 0.61" },
            { sym: "C_c", meaning: "contraction: a_jet/A₀ ≈ 0.62 sharp, →1 rounded/Borda mouthpiece" },
            { sym: "A_t", meaning: "constant tank area (variable area needs ∫A(H)dH)" },
            { sym: "H", meaning: "instantaneous head over the orifice" }
          ]
        }
      },
      {
        title: "Ideal jet velocity at start",
        calc: ["v_th = √(2 × 9.81 × 2) = √39.24 = 6.26 m/s"],
        result: "v_th = 6.26 m/s (actual: C_v·v_th = 6.13 m/s)"
      },
      {
        title: "Actual starting discharge",
        calc: [
          "C_d = C_v × C_c = 0.98 × 0.62 = 0.608",
          "A₀ = π/4 × 0.025² = 4.909×10⁻⁴ m²",
          "Q = 0.608 × 4.909×10⁻⁴ × 6.26 = 1.868×10⁻³ m³/s"
        ],
        result: "Q₀ ≈ 1.87 L/s"
      },
      {
        title: "Time to empty (H₁ = 2 → H₂ = 0)",
        calc: [
          "t = 2A_t√H₁/(C_d A₀ √(2g))",
          "= 2×2×√2 / (0.608 × 4.909×10⁻⁴ × 4.429)",
          "= 5.657 / 1.322×10⁻³ = 4279 s"
        ],
        result: "t ≈ 71.3 minutes"
      },
      {
        title: "Flow-pattern check",
        theory: "Vena contracta: the jet's narrowest section sits about d/2 downstream; measuring pressure there is how C_c is defined. Jet trajectory questions use projectile mechanics on v at the contracta.",
        calc: ["Jet at contracta: v = 6.13 m/s, a = C_c·A₀ = 3.04×10⁻⁴ m²; streamlines parallel ⇒ uniform jet"]
      }
    ],
    finalAnswer: "v_th = 6.26 m/s (6.13 actual) · Q₀ ≈ 1.87 L/s · empty in ≈ 71 min",
    pyqQIds: ["fm-bernoulli-q9"],
    variants: [
      {
        id: "FM-M14-v1",
        title: "Time to fall between two levels",
        twist: "Partial drain: √H₁ − √H₂ bracket.",
        origin: "pyq-variant",
        pyqYear: "GATE-CE 2010",
        statement: "Same tank: time for the head to fall from 2 m to 1 m?",
        solution: [
          "t = 2A_t(√H₁ − √H₂)/(C_d A₀ √(2g))",
          "= 2×2×(1.414 − 1)/(1.322×10⁻³) = 1.657/1.322×10⁻³",
          "= 1253 s ≈ 20.9 min",
          "Note: first half of the HEAD drains in 71% of... (√2−1)/√2 = 59% of the total time — high head drains disproportionately fast."
        ],
        answer: "t ≈ 20.9 min"
      },
      {
        id: "FM-M14-v2",
        title: "Jet range on the ground",
        twist: "Projectile mechanics bolted on.",
        origin: "new-variant",
        statement: "The orifice sits 3 m above the ground with 2 m head. Where does the jet land?",
        solution: [
          "v = 6.13 m/s horizontal; fall time from 3 m: t = √(2×3/9.81) = 0.782 s",
          "Range = v·t = 6.13 × 0.782 = 4.79 m"
        ],
        answer: "Range ≈ 4.8 m from the tank"
      },
      {
        id: "FM-M14-v3",
        title: "Constant inflow + outflow — equilibrium head",
        twist: "Steady state: Q_in = Q_out.",
        origin: "new-variant",
        statement: "The tank receives a steady 0.5 L/s inflow while draining through the same orifice. At what head does the level stabilize?",
        solution: [
          "Equilibrium: C_d A₀√(2gH) = 5×10⁻⁴",
          "0.608 × 4.909×10⁻⁴ × 4.429√H = 5×10⁻⁴",
          "1.322×10⁻³√H = 5×10⁻⁴ ⇒ √H = 0.378 ⇒ H = 0.143 m"
        ],
        answer: "H_eq ≈ 0.14 m"
      }
    ],
    visuals: [
      { kind: "orifice", caption: "Sharp orifice: vena contracta at d/2, C_c ≈ 0.62; Torricelli v = √(2gH) from the jet to the surface." }
    ],
    takeaways: [
      "C_d = C_v·C_c ≈ 0.61 for a sharp orifice.",
      "Emptying: t = 2A_t(√H₁ − √H₂)/(C_d A₀√2g) — the √ difference bracket.",
      "Head halves → time not linear; top of the tank drains fastest."
    ],
    traps: [
      { trap: "Using tank area instead of orifice area in Q.", fix: "Q uses the ORIFICE; dH uses the TANK." },
      { trap: "Treating C_d as C_v.", fix: "C_v for velocity; C_d = C_vC_c for discharge." }
    ]
  },

  // ------------------------------------------------------------
  // M15 — MOMENTUM EQUATION: JETS ON PLATES & BEND FORCES
  // ------------------------------------------------------------
  {
    id: "FM-M15",
    family: "Momentum Equation (Jet & Bend Forces)",
    title: "Force of a jet on plates — flat, inclined, moving — and on a pipe bend",
    order: 15,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-bernoulli",
    subtopicId: "bern-momentum",
    origin: "pyq",
    difficulty: "medium",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "A 50 mm diameter water jet at 20 m/s strikes (i) a fixed flat plate normal, (ii) the same plate moving away at 8 m/s, (iii) a fixed plate inclined 60° to the jet. Find the force on the plate in each case, and (iv) the anchor force on a 45° reducing bend (inlet 100 mm at 15 m/s, outlet 60 mm, gauge pressures 300 kPa in, 100 kPa out).",
    given: [
      { symbol: "d_j", value: "50", unit: "mm", meaning: "jet diameter" },
      { symbol: "v_j", value: "20", unit: "m/s", meaning: "jet velocity" },
      { symbol: "u_p", value: "8", unit: "m/s", meaning: "plate speed away from the jet" },
      { symbol: "θ", value: "60", unit: "°", meaning: "plate inclination to the jet axis" }
    ],
    find: "F for the four cases.",
    solution: [
      {
        title: "Concept — momentum flux is a force",
        theory:
          "Newton's second law on a control volume: the net force on the fluid equals the momentum outflow rate minus inflow rate, F = ṁ·Δv (per direction). A jet stopped dead by a plate loses ALL its axial momentum at the rate ρAv² — that IS the force the plate feels. An inclined plate sheds the normal component only (cosθ); a moving plate sees the RELATIVE velocity (v − u). For bends, pressure forces and momentum change must be combined — the pressure acts on the inlet/outlet cross-sections while the direction turns.",
        formula: {
          name: "Momentum flux family",
          expr: "F = ρA(v)² · moving: ρA(v−u)² · inclined: ρAv²·sinθ(or cosθ) · bend: F = pA + ṁv vectors",
          symbols: [
            { sym: "ρAv²", meaning: "momentum flux per unit area = dynamic thrust, N" },
            { sym: "ṁ = ρQ", meaning: "mass flow, kg/s — the multiplier of every Δv" },
            { sym: "v − u", meaning: "velocity RELATIVE to the moving plate" },
            { sym: "pA", meaning: "pressure force on a cross-section, N" }
          ],
          note: "Plate normal & stationary: F = ρAv². Normal-jet-on-inclined-plate: F_n = ρAv² sinθ."
        }
      },
      {
        title: "(i) Fixed flat plate, normal impact",
        calc: [
          "A = π/4 × 0.05² = 1.963×10⁻³ m²",
          "F = ρAv² = 1000 × 1.963×10⁻³ × 400",
          "F = 785.4 N"
        ],
        result: "F = 785.4 N"
      },
      {
        title: "(ii) Plate moving away at 8 m/s",
        theory: "The relative impact velocity is v − u = 12 m/s — the jet 'catches' the plate at only 12 m/s.",
        calc: ["F = ρA(v − u)² = 1000 × 1.963×10⁻³ × 144 = 282.7 N"],
        result: "F = 282.7 N"
      },
      {
        title: "(iii) Inclined plate (60° between jet and plate)",
        theory: "Only the momentum COMPONENT normal to the plate is destroyed; the tangential part slides off frictionlessly.",
        calc: [
          "Normal component of the jet momentum: v_n = v·sinθ (θ measured jet-to-plate)",
          "F_n = ρA v² sin60° = 785.4 × 0.866",
          "F_n = 680.6 N normal to the plate"
        ],
        result: "F_n = 680.6 N (plate reads this as its 'weight')"
      },
      {
        title: "(iv) Bend force — pressure + momentum together",
        theory:
          "Take the bend as the control volume. x-direction (inlet axis): inlet pressure force p₁A₁ pushes IN (+), outlet pushes out at −p₂A₂cos45°, momentum exits at −ṁv₂cos45°; y-direction symmetric. Anchor force = what the fluid hands to the bend = reaction to the sum.",
        calc: [
          "A₁ = 7.854×10⁻³, A₂ = 2.827×10⁻³ m²; Q = A₁v₁ = 0.1178 m³/s; ṁ = 117.8 kg/s; v₂ = Q/A₂ = 41.6 m/s",
          "Rx = p₁A₁ − p₂A₂cos45° − ṁv₂cos45° (inlet momentum fully in x)",
          "   = 300×10³×7.854×10⁻³ − 100×10³×2.827×10⁻³×0.707 − 117.8×41.6×0.707",
          "   = 2356 − 199.7 − 3465 = −1309 N (fluid pushes bend −x)",
          "Ry = −p₂A₂sin45° − ṁv₂sin45° + 0 = −199.7 − 3465 = −3665 N... plus inlet weight-side zero",
          "Anchor must supply +1309 x̂ and +3665 ŷ — magnitude ≈ √(1309²+3665²) = 3893 N"
        ],
        result: "Bend force ≈ 3.9 kN at 70° from the inlet axis"
      }
    ],
    finalAnswer: "(i) 785.4 N · (ii) 282.7 N · (iii) 680.6 N normal · (iv) ≈ 3.9 kN anchor resultant",
    pyqQIds: ["fm-bernoulli-q12"],
    variants: [
      {
        id: "FM-M15-v1",
        title: "Jet propulsion / cart recoil",
        twist: "Force ON the fluid-holder reversed — reaction drives the cart.",
        origin: "new-variant",
        statement: "The 50 mm, 20 m/s jet is fired from a stationary cart backward. What thrust does it give the cart?",
        solution: [
          "Thrust = ṁv = ρAv × v = 1000 × 1.963×10⁻³ × 20 × 20",
          "= 785.4 N forward (reaction)",
          "Same number as plate-force: stopping a jet = creating it — both destroy/create momentum at ρQv."
        ],
        answer: "Thrust = 785.4 N"
      },
      {
        id: "FM-M15-v2",
        title: "Series of plates (Pelton flavour)",
        twist: "Successive plates sweeping through the jet.",
        origin: "new-variant",
        statement: "A row of plates moves at 8 m/s through the jet (case ii) — what is the work rate?",
        solution: [
          "F = 282.7 N on each plate instantaneously; power = F·u = 282.7 × 8 = 2262 W",
          "Efficiency vs jet power (½ρAv³ = ½×1000×1.963×10⁻³×8000 = 7854 W): 29%",
          "Max work when u = v/2 — the Pelton-wheel optimum."
        ],
        answer: "P ≈ 2.26 kW · best at u = v/2"
      },
      {
        id: "FM-M15-v3",
        title: "Free jet splitting on a symmetric wedge",
        twist: "Momentum bookkeeping with TWO outlets.",
        origin: "new-variant",
        statement: "The jet hits a 60°-wedge apex, splitting equally into two half-thickness sheets along the faces. Net force on the wedge?",
        solution: [
          "Each sheet leaves along a face; x-momentum: in = ρQv; out = 0 (both leave ⊥-ish to x)",
          "F = ρQv = 785.4 N along the jet (identical to the flat plate — equal split cancels y)",
          "Any unequal split leaves a lateral force — the splitter-plate classic."
        ],
        answer: "F = 785.4 N axial (equal split ⇒ no side force)"
      }
    ],
    visuals: [
      { kind: "velocity-triangle", caption: "Momentum bookkeeping: jet stopped (ρAv²), moving plate (relative v−u), inclined (normal component), bend (pA + ṁΔv)." }
    ],
    takeaways: [
      "F = ṁΔv per axis — convert every scenario to momentum flux changes.",
      "Moving plate: use RELATIVE velocity (v − u), squared.",
      "Bends: pressure forces pA at sections + momentum turning — vector sum.",
      "u = v/2 maximises moving-plate power (Pelton logic)."
    ],
    traps: [
      { trap: "Using v² where (v−u)² belongs (moving plate).", fix: "Relative velocity first, always." },
      { trap: "Forgetting pA terms in bend force (momentum only).", fix: "Gauge pressures × their OWN areas at every section." },
      { trap: "Inclined-plate angle taken from the normal.", fix: "State clearly: θ_jet-to-plate → sinθ; θ_jet-to-normal → cosθ." }
    ]
  },

  // ------------------------------------------------------------
  // M16 — LAMINAR PIPE FLOW (HAGEN-POISEUILLE)
  // ------------------------------------------------------------
  {
    id: "FM-M16",
    family: "Laminar Pipe Flow (Hagen–Poiseuille)",
    title: "Pressure drop, velocity profile and discharge in laminar flow",
    order: 16,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-laminar",
    subtopicId: "lam-pipe",
    origin: "pyq",
    difficulty: "medium",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "Oil (μ = 0.1 Pa·s, ρ = 900 kg/m³) flows through a 20 mm diameter, 10 m long horizontal pipe at a mean velocity of 0.2 m/s. Verify the flow is laminar; find (i) the pressure drop, (ii) the maximum velocity, (iii) the discharge, (iv) the power required, (v) f in Darcy terms.",
    given: [
      { symbol: "μ", value: "0.1", unit: "Pa·s", meaning: "dynamic viscosity of oil" },
      { symbol: "ρ", value: "900", unit: "kg/m³", meaning: "oil density" },
      { symbol: "d", value: "20", unit: "mm", meaning: "pipe diameter" },
      { symbol: "L", value: "10", unit: "m", meaning: "pipe length" },
      { symbol: "v̄", value: "0.2", unit: "m/s", meaning: "mean velocity" }
    ],
    find: "Re, Δp, v_max, Q, P, f.",
    solution: [
      {
        title: "Concept — the parabolic law",
        theory:
          "In laminar pipe flow (Re < 2000) viscosity dominates: the steady parabolic profile u(r) = v_max(1 − (2r/d)²) has v_max = 2v̄. The exact Hagen–Poiseuille law Δp = 32μLv̄/d² falls straight out of force balance on a fluid cylinder and needs NO friction factor, NO Moody chart, NO roughness. Every 'laminar' GATE question is this formula plus the profile facts (v_max = 2v̄, α = 2, β = 4/3).",
        formula: {
          name: "Hagen–Poiseuille family",
          expr: "Δp = 32μLv̄/d² · Q = πΔp d⁴/(128μL) · f_Darcy = 64/Re",
          symbols: [
            { sym: "v̄", meaning: "MEAN velocity (half the centreline max)" },
            { sym: "α", meaning: "kinetic-energy correction = 2 (parabolic)" },
            { sym: "β", meaning: "momentum correction = 4/3 (parabolic)" },
            { sym: "f", meaning: "Darcy friction factor — laminar: 64/Re exactly" }
          ]
        }
      },
      {
        title: "Regime check",
        calc: [
          "Re = ρv̄d/μ = 900 × 0.2 × 0.02/0.1",
          "Re = 36 ⇒ strongly laminar"
        ],
        result: "Re = 36 ≪ 2000 ✓"
      },
      {
        title: "Pressure drop",
        calc: [
          "Δp = 32 × 0.1 × 10 × 0.2/(0.02)²",
          "Δp = 6.4/4×10⁻⁴ = 16 000 Pa"
        ],
        result: "Δp = 16 kPa"
      },
      {
        title: "Profile + discharge + power",
        calc: [
          "v_max = 2v̄ = 0.4 m/s",
          "Q = A·v̄ = 3.142×10⁻⁴ × 0.2 = 6.28×10⁻⁵ m³/s",
          "P = Q·Δp = 6.28×10⁻⁵ × 16 000 = 1.005 W"
        ],
        result: "v_max = 0.4 m/s · Q = 0.0628 L/s · P ≈ 1 W"
      },
      {
        title: "Darcy friction factor",
        calc: ["f = 64/Re = 64/36 = 1.78 (dimensionless)"],
        result: "f = 1.78"
      }
    ],
    finalAnswer: "Re = 36 laminar · Δp = 16 kPa · v_max = 0.4 m/s · Q ≈ 0.063 L/s · P ≈ 1 W · f = 1.78",
    pyqQIds: ["fm-laminar-q2", "fm-laminar-q3"],
    variants: [
      {
        id: "FM-M16-v1",
        title: "Laminar vertical — gravity as driver",
        twist: "Downflow: weight supplies part of Δp.",
        origin: "new-variant",
        statement: "The same pipe is vertical with oil flowing DOWN 10 m. What pump pressure is needed for the same v̄?",
        solution: [
          "Driving needs Δp_required = 32μLv̄/d² − ρgL (weight helps)",
          "= 16 000 − 900×9.81×10 = 16 000 − 88 290 = −72 290 Pa",
          "NEGATIVE ⇒ oil falls under its own weight, no pump needed; a brake of +72.3 kPa holds it at 0.2 m/s."
        ],
        answer: "No pump — self-flowing; needs 72.3 kPa braking instead"
      },
      {
        id: "FM-M16-v2",
        title: "Capillary/bore scaling d⁴",
        twist: "Discharge ∝ d⁴ at fixed Δp.",
        origin: "new-variant",
        statement: "If the pipe diameter doubles, by what factor does laminar Q rise at the same Δp?",
        solution: [
          "Q = πΔp d⁴/128μL ⇒ Q ∝ d⁴",
          "2⁴ = 16× the discharge",
          "This brutal d⁴ law is why capillaries block flow and why small pipes over-predict head loss in laminar regime."
        ],
        answer: "16× discharge"
      },
      {
        id: "FM-M16-v3",
        title: "Half-flow velocity ratio",
        twist: "Mean vs max vs r/R ratios.",
        origin: "pyq-variant",
        pyqYear: "GATE-CE 2009",
        statement: "In laminar pipe flow, at what r/R does the local velocity equal the mean?",
        solution: [
          "u(r) = v_max(1 − (r/R)²); mean = v_max/2",
          "1 − (r/R)² = ½ ⇒ (r/R)² = ½ ⇒ r/R = 0.707",
          "The 'mean-velocity ring' at r = 0.707R."
        ],
        answer: "r = 0.707R (the half-radius-ish ring)"
      }
    ],
    visuals: [
      { kind: "laminar-profile", caption: "Parabolic laminar profile: v_max = 2v̄ at the axis, u = 0 at the wall, mean-velocity ring at r = 0.707R." }
    ],
    takeaways: [
      "Δp = 32μLv̄/d² — no Moody, no roughness in laminar flow.",
      "v_max = 2v̄ · α = 2 · β = 4/3 · f = 64/Re.",
      "Q ∝ d⁴ (fixed Δp) — the d⁴ leverage."
    ],
    traps: [
      { trap: "Using f = 0.316/Re⁰·²⁵ (turbulent Blasius) in laminar flow.", fix: "Below Re 2000 it is exactly 64/Re." },
      { trap: "Calling v̄ the max velocity.", fix: "The parabola peaks at 2× the mean." },
      { trap: "Forgetting regime check before the formula.", fix: "First line of every pipe numerical: compute Re." }
    ]
  },

  // ------------------------------------------------------------
  // M17 — TURBULENT FLOW & THE MOODY CHART
  // ------------------------------------------------------------
  {
    id: "FM-M17",
    family: "Turbulent Flow & Moody Chart",
    title: "Friction factor regimes and head loss in turbulent flow",
    order: 17,
    clusterId: "water",
    blockId: "s4-hyd",
    topicId: "fm-laminar",
    subtopicId: "lam-turb",
    origin: "pyq",
    difficulty: "medium",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "Water flows through a 300 mm diameter, 200 m long commercial steel pipe (ε = 0.045 mm) at 1.5 m/s. Identify the regime and friction zone; find the friction factor (Moody), the head loss and the pressure drop.",
    given: [
      { symbol: "d", value: "300", unit: "mm", meaning: "pipe diameter" },
      { symbol: "L", value: "200", unit: "m", meaning: "pipe length" },
      { symbol: "ε", value: "0.045", unit: "mm", meaning: "equivalent roughness height (commercial steel)" },
      { symbol: "v", value: "1.5", unit: "m/s", meaning: "mean velocity" },
      { symbol: "ν", value: "1×10⁻⁶", unit: "m²/s", meaning: "kinematic viscosity of water" }
    ],
    find: "Regime, f, h_f, Δp.",
    solution: [
      {
        title: "Concept — three turbulent zones",
        theory:
          "Above Re ≈ 4000 the flow is turbulent and the friction factor depends on Re AND relative roughness ε/d through the Colebrook equation (the Moody chart's source): 1/√f = −2log(ε/(3.7d) + 2.51/(Re√f)). Three zones matter: (1) smooth-pipes (1/√f = 2logRe√f − 0.8) when ε is drowned by the viscous sublayer; (2) transition — BOTH terms active, read Moody; (3) fully rough (f depends on ε/d alone) when the sublayer is thinner than the roughness. Darcy–Weisbach h_f = f·L/d·v²/2g converts f to lost head.",
        formula: {
          name: "Darcy–Weisbach + Colebrook",
          expr: "h_f = f·(L/d)·v²/2g · 1/√f = −2log₁₀(ε/3.7d + 2.51/Re√f)",
          symbols: [
            { sym: "f", meaning: "Darcy friction factor (Moody ordinate) — NOT the Fanning f (¼ of it)" },
            { sym: "ε/d", meaning: "relative roughness" },
            { sym: "h_f", meaning: "friction head loss, m" }
          ],
          note: "Smooth-turbulent Blasius (Re < 10⁵): f = 0.316/Re^0.25."
        }
      },
      {
        title: "Regime + roughness numbers",
        calc: [
          "Re = vd/ν = 1.5 × 0.3/1×10⁻⁶ = 4.5×10⁵ ⇒ TURBULENT",
          "ε/d = 0.045/300 = 1.5×10⁻⁴"
        ],
        result: "Re = 4.5×10⁵ · ε/d = 0.00015 (transition-rough zone)"
      },
      {
        title: "Friction factor (Colebrook iteration)",
        calc: [
          "Guess f₀ = 0.015: RHS = −2log(1.5×10⁻⁴/3.7 + 2.51/(4.5×10⁵ × 0.1225))",
          "inside = 4.05×10⁻⁵ + 4.55×10⁻⁵ = 8.6×10⁻⁵ ⇒ 1/√f = 8.32 ⇒ f = 0.0145",
          "Second pass with f = 0.0145: 2.51/(4.5×10⁵×0.120) = 4.65×10⁻⁵; sum 8.7×10⁻⁵ ⇒ f ≈ 0.0145 converged",
          "Moody read: Re 4.5×10⁵, ε/d 1.5×10⁻⁴ → f ≈ 0.0145 ✓"
        ],
        result: "f ≈ 0.0145"
      },
      {
        title: "Head loss + pressure drop",
        calc: [
          "v²/2g = 2.25/19.62 = 0.1147 m",
          "h_f = f·L/d·v²/2g = 0.0145 × (200/0.3) × 0.1147 = 0.0145 × 666.7 × 0.1147",
          "h_f = 1.108 m",
          "Δp = ρg·h_f = 9810 × 1.108 = 10.87 kPa"
        ],
        result: "h_f ≈ 1.11 m · Δp ≈ 10.9 kPa"
      }
    ],
    finalAnswer: "Turbulent transition zone · f ≈ 0.0145 · h_f ≈ 1.11 m · Δp ≈ 10.9 kPa",
    pyqQIds: ["fm-laminar-q4"],
    variants: [
      {
        id: "FM-M17-v1",
        title: "Smooth-pipe Blasius quick answer",
        twist: "Re low enough for smooth-pipe law.",
        origin: "new-variant",
        statement: "Same flow in drawn tubing (ε ≈ 0): estimate f.",
        solution: [
          "Blasius: f = 0.316/(4.5×10⁵)^0.25 = 0.316/25.9",
          "f = 0.0122 — slightly less than the rough pipe's 0.0145",
          "Valid below Re ≈ 10⁵ strictly; here it still lands close (transition)."
        ],
        answer: "f ≈ 0.012 (smooth) vs 0.0145 (steel)"
      },
      {
        id: "FM-M17-v2",
        title: "Fully-rough plateau",
        twist: "High Re: f stops depending on Re.",
        origin: "new-variant",
        statement: "Same steel pipe at Re = 10⁷. What is f?",
        solution: [
          "Fully rough: 1/√f = −2log(ε/3.7d) = −2log(4.05×10⁻⁵) = 8.98",
          "f = 1/8.98² = 0.0124",
          "Re no longer matters — the f-curve flattens on Moody at high Re."
        ],
        answer: "f ≈ 0.0124 (Re-independent plateau)"
      },
      {
        id: "FM-M17-v3",
        title: "Laminar→turbulent head-loss ratio at same Q",
        twist: "Why turbulence costs more.",
        origin: "new-variant",
        statement: "Water at Re = 1800 (f = 64/Re) vs Re = 24 000 smooth-pipe in the same pipe: ratio of h_f?",
        solution: [
          "h_f ∝ f (same v, L, d): f_lam = 64/1800 = 0.0356",
          "f_turb = 0.316/24000^0.25 = 0.0255",
          "Ratio ≈ 1.39 — laminar head-loss is larger HERE because Re is tiny; the crossover lives near Re ≈ 2048/... (where 64/Re = Blasius ⇒ Re ≈ 2400).",
          "Careful: at the SAME Re, turbulent f is bigger; at the same PIPE, dropping Re can raise laminar f."
        ],
        answer: "h_f(lam, Re 1800)/h_f(turb, Re 24k) ≈ 1.4 — read the question twice"
      }
    ],
    visuals: [
      { kind: "moody", caption: "Moody chart: f vs Re with ε/d curves — smooth → transition → fully-rough plateau." }
    ],
    takeaways: [
      "Colebrook (Moody) f covers turbulent; 64/Re only laminar.",
      "ε/d = roughness/diameter — compute before touching the chart.",
      "Fully rough zone: f independent of Re.",
      "Darcy vs Fanning: factor of 4 — check which f the question wants."
    ],
    traps: [
      { trap: "Using 64/Re above Re = 4000.", fix: "That is laminar-only — Moody/Colebrook above 4000." },
      { trap: "Swapping ε and ε/d.", fix: "ε (m) is the height; ε/d is the ratio Moody needs." },
      { trap: "Forgetting the v²/2g in h_f.", fix: "h_f = f(L/d)(v²/2g) — the kinetic head is the multiplier." }
    ]
  }
];