import type { ModelRecord } from "./types";

// ============================================================
// GATE ES 2027 · MODEL NOTEBOOK — SWM batch (SW-M01–SW-M03)
// ------------------------------------------------------------
// SW-M01 Generation & collection arithmetic (sw-system)
// SW-M02 Landfill airspace, footprint & design life (sw-landfill)
// SW-M03 C/N blending · incinerator energy · LFG (sw-process)
// Block s7-swm · pollution_swm cluster
// Value pack quoted throughout: per-capita MSW 0.4–0.6 kg/cap/d,
// density ladder loose 150–300 / in-truck ~400 / in-place
// 400–500 kg/m³, cover 15–20%, C/N optimum 25–30,
// LFG 50–60% CH₄ + 40–50% CO₂, 1 m³ CH₄ ≈ 10 kWh.
// ============================================================

export const SWM_MODELS: ModelRecord[] = [
  // ------------------------------------------------------------
  // SW-M01 — WASTE GENERATION & COLLECTION ARITHMETIC
  // ------------------------------------------------------------
  {
    id: "SW-M01",
    family: "Waste Generation Arithmetic",
    title: "City waste generation, collection efficiency and vehicle trips",
    order: 61,
    clusterId: "pollution_swm",
    blockId: "s7-swm",
    topicId: "sw-system",
    subtopicId: "swsys-gen",
    origin: "pyq",
    difficulty: "easy",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "A city of 600,000 residents generates municipal solid waste at 0.5 kg per capita per day. The collection system achieves 80% efficiency, and each compactor vehicle carries 6 tonnes of waste per trip (a 15 m³ body at an in-vehicle density of about 400 kg/m³). Determine (a) the city's daily generation, (b) the tonnage actually collected, (c) the volume of collected waste per day and (d) the number of vehicle trips required per day.",
    given: [
      { symbol: "P", value: "600000", unit: "—", meaning: "city population" },
      { symbol: "w", value: "0.5", unit: "kg/capita/day", meaning: "per-capita generation rate (Indian urban band 0.4–0.6)" },
      { symbol: "η_col", value: "0.80", unit: "—", meaning: "collection efficiency (collected/generated)" },
      { symbol: "C_v", value: "6", unit: "t/trip", meaning: "payload per collection vehicle" },
      { symbol: "ρ_v", value: "400", unit: "kg/m³", meaning: "in-vehicle compacted waste density" }
    ],
    find: "W (t/day), W_collected (t/day), V_collected (m³/day) and N (trips/day).",
    solution: [
      {
        title: "Concept — generation is one multiplication",
        theory:
          "City-scale waste arithmetic starts from W = P × w: every resident contributes a fixed daily mass. Indian urban rates sit in the 0.4–0.6 kg/capita/day band (metros toward 0.7), so 0.5 is the standard GATE working value. The product comes out in kg/day and must be converted to tonnes exactly once, at the end.",
        formula: {
          name: "City generation",
          expr: "W = P × w",
          symbols: [
            { sym: "P", meaning: "population served" },
            { sym: "w", meaning: "per-capita generation rate, kg/capita/day" },
            { sym: "W", meaning: "daily generation, kg/day" }
          ],
          note: "divide by 1000 for tonnes/day"
        },
        calc: [
          "W = 600,000 × 0.5 = 300,000 kg/day",
          "W = 300 t/day"
        ],
        result: "W = 300 t/day generated"
      },
      {
        title: "Concept — collection efficiency scales generation DOWN",
        theory:
          "Only 70–80% of Indian urban waste is actually collected; the uncollected remainder is littered or openly dumped. Efficiency is a multiplier on the generated mass, never a divisor. The collected tonnage is what feeds vehicles, transfer stations and the landfill — and the uncollected gap is a planning number in its own right.",
        formula: {
          name: "Collected waste",
          expr: "W_collected = η_col × W_generated",
          symbols: [
            { sym: "η_col", meaning: "collection efficiency (0.7–0.8 in Indian cities)" },
            { sym: "W_generated", meaning: "P × w" }
          ]
        },
        calc: [
          "W_collected = 0.80 × 300 = 240 t/day",
          "Uncollected = 300 − 240 = 60 t/day (litter / open dumping)"
        ],
        result: "W_collected = 240 t/day"
      },
      {
        title: "Volume at the in-vehicle density",
        theory:
          "Trucks are volumetric boxes, so mass must pass through the density ladder: loose waste (150–300 kg/m³) is compacted to around 400 kg/m³ inside the collection vehicle (heavy compactors reach ~480). The stage decides the density — this is transport, so the in-vehicle value applies, not the loose value and not the landfill value.",
        formula: {
          name: "Waste volume",
          expr: "V = M / ρ",
          symbols: [
            { sym: "M", meaning: "mass of waste, kg" },
            { sym: "ρ", meaning: "density of the stage, kg/m³" }
          ],
          note: "loose 150–300 · in-truck ~400–480 · landfill-compacted 400–500"
        },
        calc: [
          "V = 240,000 kg ÷ 400 kg/m³",
          "V = 600 m³/day"
        ],
        result: "V_collected = 600 m³/day"
      },
      {
        title: "Vehicle trips per day",
        theory:
          "The final move divides the daily collected tonnage by the payload of one vehicle. Trips are whole numbers in practice — a 0.4 truck is still a truck and a driver. The same division sizes crews, garages and transfer-station bays.",
        calc: [
          "N = 240 t/day ÷ 6 t/trip",
          "N = 40 trips/day (check: 600 m³ ÷ 15 m³ body = 40 loads)"
        ],
        result: "N = 40 trips/day"
      }
    ],
    finalAnswer:
      "W = 300 t/day generated · 240 t/day collected (60 t/day uncollected) · 600 m³/day collected volume · 40 vehicle trips per day.",
    pyqQIds: ["sw-system-q4"],
    variants: [
      {
        id: "SW-M01-v1",
        title: "Design-year projection",
        twist: "Both P and w grow — recompute, never reuse today's tonnage.",
        origin: "new-variant",
        statement:
          "The master city grows to 900,000 residents by the design year and the per-capita rate rises to 0.55 kg/capita/day; collection efficiency stays 80% and vehicles still carry 6 t/trip. Find the design-year generation, collected tonnage and trips per day.",
        given: [
          { symbol: "P", value: "900000", unit: "—", meaning: "design-year population" },
          { symbol: "w", value: "0.55", unit: "kg/capita/day", meaning: "risen per-capita rate" },
          { symbol: "η_col", value: "0.80", unit: "—", meaning: "collection efficiency" },
          { symbol: "C_v", value: "6", unit: "t/trip", meaning: "vehicle payload" }
        ],
        solution: [
          "W' = 900,000 × 0.55 = 495,000 kg/day = 495 t/day.",
          "Collected = 0.80 × 495 = 396 t/day.",
          "Trips = 396 ÷ 6 = 66 per day.",
          "Versus today's 240 t/day: 396/240 = 1.65 — a 65% rise driven by both P and w."
        ],
        answer: "495 t/day generated · 396 t/day collected · 66 trips/day (65% above today)."
      },
      {
        id: "SW-M01-v2",
        title: "The 2021 PYQ itself",
        twist: "Stops one move early: collected tonnage only.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2021",
        statement:
          "A city of 500,000 residents generates MSW at 0.5 kg per capita per day. If the collection efficiency is 80%, the quantity of MSW actually collected per day is ____ tonnes.",
        given: [
          { symbol: "P", value: "500000", unit: "—", meaning: "city population" },
          { symbol: "w", value: "0.5", unit: "kg/capita/day", meaning: "per-capita rate" },
          { symbol: "η_col", value: "0.80", unit: "—", meaning: "collection efficiency" }
        ],
        solution: [
          "Generation: W = 500,000 × 0.5 = 250,000 kg/day = 250 t/day.",
          "Collected = 0.80 × 250 = 200 t/day.",
          "The remaining 50 t/day is the uncollected fraction; dividing by 0.80 (→ 312.5 t) is the designed trap."
        ],
        answer: "200 t/day collected"
      },
      {
        id: "SW-M01-v3",
        title: "Two-zone city — rates never average",
        twist: "Zones with different per-capita rates; sum tonnages, not rates.",
        origin: "new-variant",
        statement:
          "A 600,000-resident city has a core zone of 400,000 people generating at 0.45 kg/capita/day and a suburb of 200,000 people at 0.60 kg/capita/day. Find the total generation.",
        given: [
          { symbol: "P_core", value: "400000", unit: "—", meaning: "core-zone population" },
          { symbol: "w_core", value: "0.45", unit: "kg/capita/day", meaning: "core-zone rate" },
          { symbol: "P_sub", value: "200000", unit: "—", meaning: "suburb population" },
          { symbol: "w_sub", value: "0.60", unit: "kg/capita/day", meaning: "suburb rate" }
        ],
        solution: [
          "Core: 400,000 × 0.45 = 180,000 kg/day = 180 t/day.",
          "Suburb: 200,000 × 0.60 = 120,000 kg/day = 120 t/day.",
          "Total W = 180 + 120 = 300 t/day.",
          "Averaging rates first: (0.45 + 0.60)/2 = 0.525 → 0.525 × 600,000 = 315 t/day — wrong."
        ],
        answer: "300 t/day (Σ(P_i × w_i), never the averaged rate)"
      }
    ],
    visuals: [
      {
        kind: "graph",
        caption:
          "The generation chain: P × w → tonnes/day; × η_col → collected; ÷ ρ_stage → volume; ÷ payload → trips. One multiplication and three divisions run every SW caselet."
      }
    ],
    takeaways: [
      "W = P × w is the whole engine — Indian urban w = 0.4–0.6 kg/capita/day; write the band before the first number.",
      "Collected = η × generated (η ≈ 0.7–0.8); efficiency only scales generation down, never up.",
      "Mass ↔ volume via the density ladder: loose 150–300, in-truck ~400–480, landfill-compacted 400–500 kg/m³ — the stage picks the density.",
      "Trips = collected tonnes ÷ payload — whole vehicles only (round up)."
    ],
    traps: [
      {
        trap: "Applying collection efficiency backwards — dividing by 0.80 (300/0.8 = 375 t) instead of multiplying.",
        fix: "Collected = η × generated; efficiency shrinks the generated mass, it never inflates it."
      },
      {
        trap: "Averaging the per-capita rates of two zones and multiplying once (0.525 × 600,000 = 315 t).",
        fix: "Tonnages add, rates never do: W = Σ(P_i × w_i) zone by zone, then sum."
      },
      {
        trap: "A kg/t slip (answering 300,000) or using loose density for the in-truck volume.",
        fix: "Keep a unit beside every number and match ρ to the stage before dividing."
      }
    ]
  },

  // ------------------------------------------------------------
  // SW-M02 — LANDFILL AIRSPACE, FOOTPRINT & DESIGN LIFE
  // ------------------------------------------------------------
  {
    id: "SW-M02",
    family: "Landfill Sizing",
    title: "Volume, footprint and design life of a sanitary landfill",
    order: 62,
    clusterId: "pollution_swm",
    blockId: "s7-swm",
    topicId: "sw-landfill",
    subtopicId: "swlf-site",
    origin: "pyq",
    difficulty: "medium",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "A city of 500,000 residents generates MSW at 0.5 kg per capita per day; 80% is collected and delivered to a sanitary landfill that must serve a 20-year design life. The compacted in-place density is 500 kg/m³, and daily/intermediate cover soil occupies an additional 15% of the waste volume. The final average fill height is 20 m. Determine (a) the total mass landfilled over the design life, (b) the total airspace consumed, (c) the annual airspace consumption and (d) the required footprint area.",
    given: [
      { symbol: "P", value: "500000", unit: "—", meaning: "city population" },
      { symbol: "w", value: "0.5", unit: "kg/capita/day", meaning: "per-capita generation rate" },
      { symbol: "η_col", value: "0.80", unit: "—", meaning: "fraction collected and landfilled" },
      { symbol: "T", value: "20", unit: "yr", meaning: "design life" },
      { symbol: "ρ", value: "500", unit: "kg/m³", meaning: "compacted in-place density (design band 400–500)" },
      { symbol: "f", value: "0.15", unit: "—", meaning: "cover-soil fraction of waste volume" },
      { symbol: "H", value: "20", unit: "m", meaning: "final average fill height" }
    ],
    find: "M_total, V_airspace, annual airspace and footprint area A.",
    solution: [
      {
        title: "Concept — the landfill is fed by a mass stream",
        theory:
          "Landfill sizing runs mass → volume → area in one direction. The mass feed is the collected tonnage of the service city accumulated over the design life: population × rate × efficiency × days × years. Every later number inherits an error made here, so convert kg → tonnes exactly once.",
        formula: {
          name: "Landfilled mass over the design life",
          expr: "M = P × w × η_col × 365 × T",
          symbols: [
            { sym: "T", meaning: "design life, years" },
            { sym: "η_col", meaning: "fraction of generation reaching the landfill" },
            { sym: "M", meaning: "total mass landfilled, kg" }
          ],
          note: "÷ 1000 → tonnes"
        },
        calc: [
          "Daily feed: 500,000 × 0.5 = 250,000 kg/day = 250 t/day",
          "Collected to landfill: 0.80 × 250 = 200 t/day",
          "M = 200 × 365 × 20 = 1,460,000 t"
        ],
        result: "M = 1.46 million tonnes"
      },
      {
        title: "Concept — in-place volume at the compacted density",
        theory:
          "Compaction in the cell decides airspace economics: the same tonnage occupies two to three times more volume loose than at the 400–500 kg/m³ achieved by steel-wheel compactors working in lifts. The density trap lives exactly here — 'in-place' or 'compacted' in the statement means 400–500 kg/m³, never the 150–300 of loose storage.",
        formula: {
          name: "Waste in-place volume",
          expr: "V_waste = M / ρ",
          symbols: [
            { sym: "ρ", meaning: "compacted in-place density, 400–500 kg/m³" },
            { sym: "V_waste", meaning: "volume occupied by the waste mass alone" }
          ]
        },
        calc: [
          "V_waste = 1,460,000,000 kg ÷ 500 kg/m³",
          "V_waste = 2,920,000 m³"
        ],
        result: "V_waste = 2,920,000 m³"
      },
      {
        title: "Concept — cover soil eats airspace too",
        theory:
          "Each daily cell is sealed with about 15 cm of soil and completed lifts take roughly 30 cm of intermediate cover, so the landfill consumes the waste volume plus 15–20% more. The cover factor is the single most-forgotten step of this family — omitting it was exactly the designed trap of the CE-2016 PYQ (100,000 vs 115,000 m³).",
        formula: {
          name: "Airspace demand",
          expr: "V_airspace = V_waste × (1 + f_cover)",
          symbols: [
            { sym: "f_cover", meaning: "cover-soil fraction, 0.15–0.20 of waste volume" }
          ]
        },
        calc: [
          "V_airspace = 2,920,000 × 1.15 = 3,358,000 m³",
          "Annual airspace = 3,358,000 ÷ 20 = 167,900 m³/yr"
        ],
        result: "V_airspace = 3,358,000 m³ (≈ 168,000 m³/yr)"
      },
      {
        title: "Concept — footprint from the fill height",
        theory:
          "The site footprint follows by dividing airspace by the chosen average fill height — a design trade: tall mounds save land but need berms, gas management and settlement allowance. Twenty metres is moderate; the same airspace at 10 m would double the land take to about 33.6 ha.",
        formula: {
          name: "Footprint area",
          expr: "A = V_airspace / H",
          symbols: [
            { sym: "H", meaning: "final average fill height, m" }
          ]
        },
        calc: [
          "A = 3,358,000 ÷ 20 = 167,900 m²",
          "A ≈ 16.8 ha (1 ha = 10,000 m²)"
        ],
        result: "A ≈ 167,900 m² ≈ 16.8 ha"
      }
    ],
    finalAnswer:
      "M = 1,460,000 t · V_airspace = 3,358,000 m³ (≈ 167,900 m³/yr) · footprint ≈ 167,900 m² ≈ 16.8 ha.",
    pyqQIds: ["sw-landfill-q4"],
    variants: [
      {
        id: "SW-M02-v1",
        title: "The 2016 PYQ — annual airspace only",
        twist: "Stops one move short of area: waste volume + cover per year.",
        origin: "pyq-variant",
        pyqYear: "GATE-CE 2016",
        statement:
          "A landfill receives 50,000 tonnes of MSW per year. The compacted in-place density is 500 kg/m³, and daily/intermediate cover occupies an additional 15% of the waste volume. The annual landfill airspace consumed is ____ m³.",
        given: [
          { symbol: "M_yr", value: "50000", unit: "t/yr", meaning: "annual MSW receipt" },
          { symbol: "ρ", value: "500", unit: "kg/m³", meaning: "compacted in-place density" },
          { symbol: "f", value: "0.15", unit: "—", meaning: "cover fraction of waste volume" }
        ],
        solution: [
          "Waste volume: V = M/ρ = 50,000,000 kg ÷ 500 kg/m³ = 100,000 m³/yr.",
          "Airspace with cover: V_total = 100,000 × 1.15 = 115,000 m³/yr.",
          "Reporting 100,000 m³ (waste only) is the designed trap answer."
        ],
        answer: "115,000 m³/yr"
      },
      {
        id: "SW-M02-v2",
        title: "Design life from a fixed site",
        twist: "Runs the chain backwards: airspace + height → mass capacity → years.",
        origin: "new-variant",
        statement:
          "A 10 ha site (footprint 100,000 m²) with an allowable average fill height of 15 m must accept 100 t/day of MSW at an in-place density of 450 kg/m³; cover takes 20% extra volume. How many years does the site last?",
        given: [
          { symbol: "A", value: "100000", unit: "m²", meaning: "available footprint" },
          { symbol: "H", value: "15", unit: "m", meaning: "allowable fill height" },
          { symbol: "ρ", value: "450", unit: "kg/m³", meaning: "in-place density" },
          { symbol: "f", value: "0.20", unit: "—", meaning: "cover fraction" },
          { symbol: "M_day", value: "100", unit: "t/day", meaning: "daily MSW feed" }
        ],
        solution: [
          "Airspace capacity = A × H = 100,000 × 15 = 1,500,000 m³.",
          "Waste-volume capacity = 1,500,000 ÷ 1.20 = 1,250,000 m³ (cover takes its 20% first).",
          "Mass capacity = 1,250,000 m³ × 450 kg/m³ = 562,500,000 kg = 562,500 t.",
          "Annual feed = 100 × 365 = 36,500 t/yr → life = 562,500 ÷ 36,500 ≈ 15.4 years."
        ],
        answer: "≈ 15.4 years of design life"
      },
      {
        id: "SW-M02-v3",
        title: "Daily cell geometry",
        twist: "Airspace per day → how far the working face advances.",
        origin: "new-variant",
        statement:
          "The landfill of the master example (200 t/day at 500 kg/m³, 15% cover) is built as daily cells with a working face 20 m wide and a 3 m lift depth. How far does the working face advance each day?",
        given: [
          { symbol: "M_day", value: "200", unit: "t/day", meaning: "daily landfilled mass" },
          { symbol: "ρ", value: "500", unit: "kg/m³", meaning: "in-place density" },
          { symbol: "f", value: "0.15", unit: "—", meaning: "cover fraction" },
          { symbol: "B", value: "20", unit: "m", meaning: "working-face width" },
          { symbol: "d_lift", value: "3", unit: "m", meaning: "daily lift depth" }
        ],
        solution: [
          "Daily waste volume = 200,000 kg ÷ 500 kg/m³ = 400 m³.",
          "Daily airspace with cover = 400 × 1.15 = 460 m³.",
          "Advance = 460 ÷ (20 × 3) = 460/60 = 7.7 m per day.",
          "Cell volume = width × depth × length — the same V = M/ρ × (1 + f) in its smallest unit."
        ],
        answer: "≈ 7.7 m of advance per day"
      }
    ],
    visuals: [
      {
        kind: "landfill",
        caption:
          "Sanitary landfill cross-section: composite liner (60 cm compacted clay + 1.5 mm HDPE) with leachate drainage at ≥ 2% slope, waste placed in lifts with daily/intermediate cover, final cap with vegetative soil — airspace = waste volume + cover soil."
      }
    ],
    takeaways: [
      "Airspace = (M/ρ) × (1 + f_cover) — divide, inflate for cover, then divide by height for area.",
      "In-place density 400–500 kg/m³; loose 150–300 — landfill questions live on this ladder.",
      "Cover soil is 15–20% extra airspace; forgetting it was the exact trap of the CE-2016 PYQ (100,000 vs 115,000 m³).",
      "Design life runs the same chain backwards: A × H → airspace → mass capacity ÷ annual feed."
    ],
    traps: [
      {
        trap: "Using loose or in-truck density (150–300 / ~400 kg/m³) where the compacted in-place 400–500 kg/m³ belongs — volume off by 2–3×.",
        fix: "'Landfill' or 'in-place' in the statement → switch to 400–500 kg/m³ before dividing."
      },
      {
        trap: "Forgetting the 15–20% cover factor (2,920,000 instead of 3,358,000 m³ here; 100,000 instead of 115,000 in the PYQ).",
        fix: "Write V × (1 + f) as its own visible line — cover soil consumes airspace too."
      },
      {
        trap: "A kg/tonne slip: dividing 1,460,000 (tonnes) by 500 (kg/m³).",
        fix: "Convert to kg (× 10⁶) before dividing by a kg/m³ density; keep units beside every number."
      }
    ]
  },

  // ------------------------------------------------------------
  // SW-M03 — C/N BLENDING, ENERGY RECOVERY & LFG ARITHMETIC
  // ------------------------------------------------------------
  {
    id: "SW-M03",
    family: "C/N Blending & Energy Recovery",
    title: "Compost C/N blending, incinerator energy and landfill-gas methane",
    order: 63,
    clusterId: "pollution_swm",
    blockId: "s7-swm",
    topicId: "sw-process",
    subtopicId: "swproc-compost",
    origin: "pyq",
    difficulty: "medium",
    frequency: "high",
    marksBand: "2 marks",
    statement:
      "A windrow composting facility receives 500 kg of segregated food waste (carbon 30%, nitrogen 3.0% — C/N = 10, far too nitrogen-rich) and has dry fallen leaves (carbon 50%, nitrogen 1.25% — C/N = 40) available as a carbonaceous amendment. What mass of leaves must be blended with the food waste to bring the mixture to the optimum C/N ratio of 25? Verify the result with the mixture ΣC/ΣN.",
    given: [
      { symbol: "m_F", value: "500", unit: "kg", meaning: "mass of food waste (low C/N stream)" },
      { symbol: "C_F", value: "30", unit: "%", meaning: "carbon fraction of food waste" },
      { symbol: "N_F", value: "3.0", unit: "%", meaning: "nitrogen fraction of food waste" },
      { symbol: "C_L", value: "50", unit: "%", meaning: "carbon fraction of dry leaves (high C/N stream)" },
      { symbol: "N_L", value: "1.25", unit: "%", meaning: "nitrogen fraction of dry leaves" },
      { symbol: "T", value: "25", unit: "—", meaning: "target mixture C/N (optimum window 25–30)" }
    ],
    find: "Mass of leaves m_L to blend, with the ΣC/ΣN verification.",
    solution: [
      {
        title: "Concept — why the window is 25–30",
        theory:
          "Composting microbes use roughly 25–30 parts of carbon per part of nitrogen to build cells and energy. Below about 20 the surplus nitrogen vents as ammonia (odour and nitrogen loss); above about 40 the process is carbon-heavy and slow. Food waste alone (C/N = 10) and leaves alone (C/N = 40) both miss the window, so the two streams are blended — the standard GATE setup.",
        formula: {
          name: "Mixture C/N ratio",
          expr: "C/N_mix = (Σ m_i × C_i) / (Σ m_i × N_i)",
          symbols: [
            { sym: "C_i", meaning: "carbon mass fraction of stream i" },
            { sym: "N_i", meaning: "nitrogen mass fraction of stream i" },
            { sym: "m_i", meaning: "mass of stream i in the blend" }
          ],
          note: "sum the C masses and the N masses separately — ratios never average"
        }
      },
      {
        title: "Concept — the blending equation",
        theory:
          "Set the mixture ratio equal to the target T and solve for the mass ratio; with only two streams this is one linear equation. The rearranged form below is the one-line answer machine — substitute the C and N fractions of the high-C/N amendment (A) and the low-C/N feed (B) and divide once.",
        formula: {
          name: "Two-waste blending ratio",
          expr: "m_A / m_B = (T × N_B − C_B) / (C_A − T × N_A)",
          symbols: [
            { sym: "T", meaning: "target mixture C/N" },
            { sym: "A", meaning: "high-C/N amendment (leaves here)" },
            { sym: "B", meaning: "low-C/N feed (food waste here)" }
          ]
        },
        calc: [
          "m_A/m_B = (25 × 0.030 − 0.30) / (0.50 − 25 × 0.0125)",
          "= (0.75 − 0.30) / (0.50 − 0.3125) = 0.45 / 0.1875",
          "= 2.4 kg of leaves per kg of food waste"
        ],
        result: "Blend ratio = 2.4 : 1 (leaves : food waste)"
      },
      {
        title: "Leaves required",
        theory:
          "Apply the ratio to the actual feed mass on site. The amendment mass is the unknown; the feed mass is given, so one multiplication closes the design. Keep the masses separate from the ratio until this final step so the arithmetic stays auditable.",
        calc: [
          "m_L = 2.4 × 500 = 1200 kg",
          "Total mix mass = 1200 + 500 = 1700 kg"
        ],
        result: "m_L = 1200 kg of dry leaves"
      },
      {
        title: "Verify with ΣC/ΣN",
        theory:
          "The verification line is what GATE actually grades: compute the two sums and divide once at the end. Averaging the two raw ratios is the designed wrong route — here (40 + 10)/2 happens to land on 25 by coincidence, but the 2024 PYQ (equal masses with C/N 30 and 10) exposes it: the averaged answer 20 fails against the true 16.67. Only masses of carbon and nitrogen ever add.",
        calc: [
          "ΣC = 0.50 × 1200 + 0.30 × 500 = 600 + 150 = 750 kg",
          "ΣN = 0.0125 × 1200 + 0.030 × 500 = 15 + 15 = 30 kg",
          "C/N_mix = 750 ÷ 30 = 25 — on the optimum"
        ],
        result: "Mixture C/N = 25 (optimum window 25–30)"
      }
    ],
    finalAnswer:
      "Blend 1200 kg of dry leaves with the 500 kg of food waste (2.4 : 1); the 1700 kg mix carries 750 kg of carbon and 30 kg of nitrogen → C/N = 25, the optimum for windrow composting.",
    pyqQIds: ["sw-process-q1", "sw-landfill-q5"],
    variants: [
      {
        id: "SW-M03-v1",
        title: "The 2024 PYQ — equal masses",
        twist: "Equal masses make the averaging trap maximally tempting.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2024",
        statement:
          "Two organic waste streams are mixed for composting. Stream A: 100 kg with carbon 45% and nitrogen 1.5% (C/N = 30). Stream B: 100 kg with carbon 30% and nitrogen 3.0% (C/N = 10). The C/N ratio of the mixture is ____ (round off to 2 decimal places).",
        given: [
          { symbol: "m_A", value: "100", unit: "kg", meaning: "mass of stream A (C 45%, N 1.5%)" },
          { symbol: "m_B", value: "100", unit: "kg", meaning: "mass of stream B (C 30%, N 3.0%)" }
        ],
        solution: [
          "ΣC = 0.45 × 100 + 0.30 × 100 = 45 + 30 = 75 kg.",
          "ΣN = 0.015 × 100 + 0.030 × 100 = 1.5 + 3.0 = 4.5 kg.",
          "C/N_mix = 75 ÷ 4.5 = 16.67.",
          "Averaging the ratios gives (30 + 10)/2 = 20 — wrong; only masses add."
        ],
        answer: "C/N = 16.67"
      },
      {
        id: "SW-M03-v2",
        title: "The 2024 LFG PYQ — IPCC methane",
        twist: "Same tonnage mindset on the gas side: DOC × DOC_f × F × 16/12.",
        origin: "pyq-variant",
        pyqYear: "GATE-ES 2024",
        statement:
          "A landfill receives 100,000 tonnes of MSW with DOC = 0.15, DOC_f = 0.5 and F = 0.5. Using the IPCC estimation form, the total methane generated from this waste is ____ tonnes.",
        given: [
          { symbol: "M", value: "100000", unit: "t", meaning: "mass of MSW landfilled" },
          { symbol: "DOC", value: "0.15", unit: "—", meaning: "degradable organic carbon fraction" },
          { symbol: "DOC_f", value: "0.5", unit: "—", meaning: "fraction of DOC actually decomposed" },
          { symbol: "F", value: "0.5", unit: "—", meaning: "volume fraction of CH₄ in landfill gas" }
        ],
        solution: [
          "CH₄ = M × DOC × DOC_f × F × 16/12.",
          "Carbon converted: 100,000 × 0.15 × 0.5 × 0.5 = 3,750 t.",
          "Carbon → methane: 3,750 × 16/12 = 5,000 t CH₄.",
          "Dropping the 16/12 gives 3,750 t — the designed trap of this family."
        ],
        answer: "5,000 tonnes of CH₄"
      },
      {
        id: "SW-M03-v3",
        title: "Energy recovery from mass burn",
        twist: "E = m × CV, then kWh = MJ/3.6 with efficiency applied first.",
        origin: "new-variant",
        statement:
          "A waste-to-energy plant burns 1000 kg of MSW per hour with a net calorific value of 7 MJ/kg at an overall thermal-to-electric efficiency of 25%. The electrical energy generated per hour is ____ kWh (nearest integer).",
        given: [
          { symbol: "m", value: "1000", unit: "kg/h", meaning: "MSW burn rate" },
          { symbol: "CV", value: "7", unit: "MJ/kg", meaning: "net calorific value (Indian MSW 7–10)" },
          { symbol: "η", value: "0.25", unit: "—", meaning: "overall thermal-to-electric efficiency" }
        ],
        solution: [
          "Heat released: E = m × CV = 1000 × 7 = 7000 MJ/h.",
          "Electric-equivalent energy: 7000 × 0.25 = 1750 MJ/h.",
          "Convert: kWh = MJ ÷ 3.6 → 1750/3.6 = 486.1.",
          "Order-of-magnitude check: ≈ 500 kWh per tonne of ordinary MSW — the standard WtE figure."
        ],
        answer: "486 kWh per hour"
      }
    ],
    visuals: [
      {
        kind: "graph",
        caption:
          "The C/N ladder: food waste 10 → blend target 25 (optimum window 25–30) → dry leaves 40. Masses of C and N add along the ladder; the ratios themselves never average."
      },
      {
        kind: "treatment-train",
        caption:
          "One tonnage, three processing routes: wet stream → windrow compost (C/N 25–30); dry combustibles → RDF / mass burn (E = m × CV, kWh = MJ/3.6); residuals → landfill gas (CH₄ = M × DOC × DOC_f × F × 16/12)."
      }
    ],
    takeaways: [
      "C/N_mix = ΣC/ΣN — the near-annual NAT; optimum feed 25–30 (usable 20–35).",
      "Blend ratio m_high/m_low = (T·N_low − C_low)/(C_high − T·N_high) — one substitution, one division.",
      "LFG: CH₄ = M × DOC × DOC_f × F × 16/12 — the 16/12 carbon-to-methane step is the designed trap (3,750 vs 5,000 t).",
      "Energy: E = m × CV and kWh = MJ/3.6 — one tonne of 7 MJ/kg MSW at 25% efficiency yields ≈ 486 kWh; gas recovery then adds collection efficiency 50–75% on top."
    ],
    traps: [
      {
        trap: "Averaging the two C/N ratios — (30 + 10)/2 = 20 in the 2024 PYQ against the true 16.67 (and (40 + 10)/2 = 25 here only by coincidence).",
        fix: "Only the C and N masses add; compute ΣC and ΣN as separate lines and divide once at the end."
      },
      {
        trap: "Dropping the 16/12 in LFG estimation — answering 3,750 t instead of 5,000 t CH₄.",
        fix: "DOC is carbon mass; methane is heavier: CH₄ mass = carbon mass × 16/12 (multiply, never divide)."
      },
      {
        trap: "MJ → kWh slips: dividing by 36 or 3600, or converting units before applying η.",
        fix: "E_MJ × η first, then ÷ 3.6 (1 kWh = 3.6 MJ): 7000 × 0.25 = 1750 MJ → 486 kWh."
      }
    ]
  }
];
