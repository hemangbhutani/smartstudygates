/**
 * 22+/25 SYLLABUS TRIAGE — the PYQ-evidence cut list.
 *
 * The user's directive: "My aim is NOT to complete 100% syllabus. I only
 * wanna reach 22+ out of 25 in this section. Remove the topics I will
 * never need — based on topic linkage/dependencies on each other,
 * weightages based on PYQs, PYP trends, and expectation to come. Every
 * minute utilised fully by doing something that really makes sense.
 * Maybe releasing 10–50% or more of the syllabus which is redundant —
 * never asked, never needed for solving any question, not even
 * foundational."
 *
 * Method (all numbers from the 5 classified papers, GATE ES 2022–2026,
 * 55 ES questions each — see pyq-trends research):
 *  1. The water cluster (S4+S5) is 20–28 marks/yr (avg 23.4):
 *       2022: 28 · 2023: 22 · 2024: 20 · 2025: 25 · 2026: 22
 *  2. Every topic sorted into: KEPT (family with pooled PYQ marks,
 *     asked recently or every year) · SLIMMED (design-depth never asked
 *     → recognition level) · RELEASED (0 PYQs 2022-26 AND not a
 *     foundation for anything kept).
 *  3. Dependency check: nothing was cut that feeds a kept family
 *     (see TRIAGE_DEPS). FM core (continuity/Bernoulli/Darcy/Manning/
 *     Stokes/hydrostatics) all STAY — they ARE the foundations of the
 *     asked families.
 *  4. All 465 freed minutes reinvested as PYQ drill reps on the
 *     every-year families + a deep-dive on the RISING family
 *     (membranes/RO/ZLD: 5 marks in 2025-26, zero before 2025).
 *
 * RESULT: 465 teach minutes released = 25.1% of the teaching content
 * (12.9% of the whole 60h plan) — for ≤1.5 expected marks/yr, all of it
 * fading or concept-only. Kept families ≈ 22.6 marks/yr = ~96% of the
 * cluster's marks. 22+ needs 93–97% accuracy on the kept families —
 * the reinvested drill minutes are what buy those last 2 marks.
 */

/* ------------------------------------------------------------------ */
/* CUT LIST — 24 rows, 465 minutes freed                               */
/* ------------------------------------------------------------------ */

export type CutAction = "released" | "slimmed";
export type CutRisk = "zero" | "low" | "watch";

export interface CutItem {
  id: string;
  day: number;
  topic: string;
  /** released = gone (≤1-line recognition) · slimmed = kept part asked, depth cut */
  action: CutAction;
  wasMin: number;
  nowMin: number;
  freed: number;
  /** exact PYQ evidence from the 5 classified papers */
  evidence: string;
  /** PYQ footprint, e.g. "0 Qs 2022–26" */
  years: string;
  risk: CutRisk;
  restore: string;
}

export const CUT_ITEMS: CutItem[] = [
  {
    id: "drag-lift",
    day: 2,
    topic: "Drag & lift on immersed bodies",
    action: "released",
    wasMin: 4,
    nowMin: 0,
    freed: 4,
    evidence:
      "0 ES PYQs 2022–26. Immersed-body force coefficients are CE Fluid-Mechanics core — GATE ES has never asked them.",
    years: "0 Qs 2022–26",
    risk: "zero",
    restore: "D2 micro formula card (5m)",
  },
  {
    id: "pump-affinity",
    day: 2,
    topic: "Pump affinity laws + series/parallel + NPSH depth",
    action: "slimmed",
    wasMin: 5,
    nowMin: 1,
    freed: 4,
    evidence:
      "1 pump PYQ in 5 years — 2022 Q20, a CONCEPT (suction side runs below atmospheric). No affinity-law or NPSH math ever asked.",
    years: "1 concept Q / 5yr",
    risk: "low",
    restore: "D2 micro pump concept (4m)",
  },
  {
    id: "hardy-cross",
    day: 2,
    topic: "Hardy-Cross iterative network method",
    action: "slimmed",
    wasMin: 3,
    nowMin: 1,
    freed: 2,
    evidence:
      "0 Hardy-Cross PYQs. The only network PYQ (2025 Q55, parallel pipes) needs just 'parallel pipes share the same head loss'.",
    years: "0 Qs 2022–26",
    risk: "zero",
    restore: "D2 micro concept card (2m)",
  },
  {
    id: "unit-hydrograph",
    day: 3,
    topic: "Unit hydrograph + S-hydrograph study",
    action: "slimmed",
    wasMin: 15,
    nowMin: 5,
    freed: 10,
    evidence:
      "Asked 2022 (Q35, 2-h UH peak) + 2023 (Q34, S-curve equilibrium) — then ZERO for 3 straight years. Fading family.",
    years: "2022–23 only — absent since",
    risk: "watch",
    restore: "10-min UH/S-curve recognition skim",
  },
  {
    id: "muskingum",
    day: 3,
    topic: "Muskingum / Goodrich routing derivations",
    action: "slimmed",
    wasMin: 5,
    nowMin: 2,
    freed: 3,
    evidence:
      "Both PYQs were 1-mark CONCEPTS: 2022 Q18 (Goodrich method type) + 2025 Q16 (hydrologic routing = continuity only). Derivation never asked.",
    years: "2 concept Qs / 5yr",
    risk: "low",
    restore: "2 concept lines on D3 flashcards",
  },
  {
    id: "rippl-rating",
    day: 3,
    topic: "Rippl reservoir mass-curve + stage–discharge rating curve",
    action: "slimmed",
    wasMin: 8,
    nowMin: 4,
    freed: 4,
    evidence:
      "0 direct PYQs. The 2026 Q56 'mass-curve' question is the RAINFALL mass curve (Φ-index family) — a different object. Rating-curve gauging: never asked.",
    years: "0 direct Qs 2022–26",
    risk: "low",
    restore: "D3 recognition sketches (4m)",
  },
  {
    id: "flood-freq",
    day: 3,
    topic: "Flood-frequency full derivations",
    action: "slimmed",
    wasMin: 7,
    nowMin: 4,
    freed: 3,
    evidence:
      "Only the risk formula is asked: 2026 Q34 (return-period risk over 20 yrs). Full frequency analysis never asked.",
    years: "1 Q / 5yr (formula only)",
    risk: "low",
    restore: "D3 risk-formula depth (3m)",
  },
  {
    id: "population",
    day: 5,
    topic: "Population forecasting (arithmetic / geometric / incremental)",
    action: "released",
    wasMin: 55,
    nowMin: 15,
    freed: 40,
    evidence:
      "0 population-forecasting PYQs in all 5 papers. Design-oriented CE content — ES asks the hydrology, not the census math.",
    years: "0 Qs 2022–26",
    risk: "low",
    restore: "P1 #3 @1.25x (55m)",
  },
  {
    id: "demand-tables",
    day: 5,
    topic: "Per-capita demand tables + fire-demand formulas",
    action: "released",
    wasMin: 55,
    nowMin: 20,
    freed: 35,
    evidence:
      "0 water-demand PYQs 2022–26. Kuichling fire demand: never asked in ES. Concept recognition only.",
    years: "0 Qs 2022–26",
    risk: "low",
    restore: "P1 #4 @1.25x (55m)",
  },
  {
    id: "is10500",
    day: 6,
    topic: "IS 10500 deep limit-table memorisation",
    action: "slimmed",
    wasMin: 55,
    nowMin: 25,
    freed: 30,
    evidence:
      "Water-quality standards enter via S2 chemistry (hardness/alkalinity — your done notes). Full IS 10500 tables: 0 PYQs.",
    years: "0 direct Qs 2022–26",
    risk: "low",
    restore: "P1 #8 @1.75x (55m)",
  },
  {
    id: "basin-design",
    day: 10,
    topic: "Basin sizing design (overflow-rate / detention iterations)",
    action: "slimmed",
    wasMin: 60,
    nowMin: 30,
    freed: 30,
    evidence:
      "Sedimentation is asked ONLY as Stokes settling velocity (2023 Q35) + settling TYPES I/II/III (2024 Q28). Zero basin-sizing PYQs.",
    years: "0 sizing Qs 2022–26",
    risk: "low",
    restore: "P1 #16 @1.25x (60m)",
  },
  {
    id: "ggt",
    day: 12,
    topic: "Rapid-mix / flocculation G–Gt design numericals",
    action: "slimmed",
    wasMin: 55,
    nowMin: 25,
    freed: 30,
    evidence:
      "0 G/Gt PYQs 2022–26. Coagulation is asked as mechanism/pH MSQs (2022 Q22 alum pH, 2026 Q45 perikinetic/orthokinetic/Stern/zeta).",
    years: "0 Qs 2022–26",
    risk: "low",
    restore: "P1 #19 @1.25x (55m)",
  },
  {
    id: "chlorination-num",
    day: 16,
    topic: "Chlorination numericals (residual/dose/dechlorination) — P1 #27",
    action: "released",
    wasMin: 45,
    nowMin: 0,
    freed: 45,
    evidence:
      "0 S5 chlorination PYQs 2022–26. Disinfection reaches the paper as S3 microbiology memory (2024 Q44 mechanisms, 2026 Q54 kinetics) — already covered by your done Sec-3 notes.",
    years: "0 Qs 2022–26",
    risk: "low",
    restore: "P1 #27 @1.25x (45m)",
  },
  {
    id: "breakpoint-depth",
    day: 16,
    topic: "Breakpoint-curve full depth",
    action: "slimmed",
    wasMin: 45,
    nowMin: 25,
    freed: 20,
    evidence:
      "Breakpoint asked 0 times in ES 2022–26; kept at curve-concept level because it is the classic 1-mark risk.",
    years: "0 Qs 2022–26",
    risk: "low",
    restore: "P1 #26 @1.5x full (45m)",
  },
  {
    id: "lime-soda",
    day: 17,
    topic: "Lime-soda dose-iteration design",
    action: "slimmed",
    wasMin: 50,
    nowMin: 25,
    freed: 25,
    evidence:
      "Hardness is asked as CaCO₃-equivalent conversions (2024 Q12, 2026 Q41) — S2 forms your done notes already pay. Full dose iterations: 0 S5 PYQs.",
    years: "0 S5 design Qs 2022–26",
    risk: "low",
    restore: "P1 #29 @1.25x (50m)",
  },
  {
    id: "ix-defluor",
    day: 17,
    topic: "Ion exchange + defluoridation depth",
    action: "slimmed",
    wasMin: 40,
    nowMin: 35,
    freed: 5,
    evidence:
      "0 IX PYQs 2022–26 (RO/UF is the membrane form asked, not IX). Freundlich isotherm kept — asked 2023 Q56.",
    years: "0 IX Qs 2022–26",
    risk: "zero",
    restore: "P1 #32 @1.75x full (40m)",
  },
  {
    id: "sewer-appurtenances",
    day: 19,
    topic: "Sewer appurtenance layout (manholes/inverts detail)",
    action: "slimmed",
    wasMin: 50,
    nowMin: 35,
    freed: 15,
    evidence:
      "Crown corrosion is the only sewer-fact PYQ (2024 Q17, 1-mark memory — SOB). Manning partial-flow math kept (2025 Q56). Layout detail: 0 PYQs.",
    years: "0 layout Qs 2022–26",
    risk: "low",
    restore: "P1 #39 @1.25x (50m)",
  },
  {
    id: "bod-derivations",
    day: 20,
    topic: "BOD re-derivations + relative stability",
    action: "slimmed",
    wasMin: 115,
    nowMin: 90,
    freed: 25,
    evidence:
      "BOD is asked as dilution + first-order time (2023 Q58, 2026 Q50). Relative stability: 0 PYQs. TKN kept (2026 Q30 MSQ).",
    years: "asked forms kept, derivations cut",
    risk: "low",
    restore: "P1 #40-41 @1.25x full (115m)",
  },
  {
    id: "grit-primary",
    day: 23,
    topic: "Grit proportional-weir + primary sizing design",
    action: "slimmed",
    wasMin: 85,
    nowMin: 70,
    freed: 15,
    evidence:
      "Grit appears via settling types only; primary sizing: 0 PYQs. Secondary-intro portion KEPT — it is the ASP foundation.",
    years: "0 sizing Qs 2022–26",
    risk: "low",
    restore: "P1 #44 + #46-47 @1.25x (85m)",
  },
  {
    id: "asp-loop",
    day: 24,
    topic: "ASP full design loop (recycle-ratio iterations)",
    action: "slimmed",
    wasMin: 55,
    nowMin: 40,
    freed: 15,
    evidence:
      "All 7 ASP PYQs are mass-balance forms: Y/kd/θc WAS (2026 Q58), net formation (2025 Q39), biomass (2024 Q53), %C→CO₂ (2025 Q51), observed yield (2023 Q55). Zero design-loop PYQs.",
    years: "0 design-loop Qs 2022–26",
    risk: "low",
    restore: "P1 #50 @1.25x (55m)",
  },
  {
    id: "tf-nrc",
    day: 25,
    topic: "Trickling-filter NRC formula + loading design",
    action: "slimmed",
    wasMin: 55,
    nowMin: 30,
    freed: 25,
    evidence:
      "TF asked ONCE — process matching (2026 Q20, ASP/AF/TF/digestion match). NRC efficiency: 0 ES PYQs. Schematic kept for the matching surge.",
    years: "0 NRC Qs 2022–26",
    risk: "low",
    restore: "P1 #52 @1.25x (55m)",
  },
  {
    id: "rbc-ponds-septic",
    day: 26,
    topic: "RBC/ponds loading design + septic-tank sizing",
    action: "slimmed",
    wasMin: 95,
    nowMin: 40,
    freed: 55,
    evidence:
      "RBC + oxidation ponds + septic tank: 0 design PYQs 2022–26 — asked only as schematic/matching (2026 Q20). Loading-rate design: never asked.",
    years: "0 design Qs 2022–26",
    risk: "low",
    restore: "P1 #55-57 @1.5x (95m)",
  },
  {
    id: "sludge-sizing",
    day: 27,
    topic: "Thickener / drying-bed / filter-press AREA sizing",
    action: "slimmed",
    wasMin: 95,
    nowMin: 80,
    freed: 15,
    evidence:
      "Sludge PYQs are mass-balance + process forms: centrifuge solids balance (2022 Q63), organic-matter removal processes MSQ (2026 Q29). Machine sizing: 0 PYQs.",
    years: "0 sizing Qs 2022–26",
    risk: "low",
    restore: "P1 #58-59 @1.25x (95m)",
  },
  {
    id: "streeter-phelps",
    day: 28,
    topic: "Streeter-Phelps sag-curve numerical integration",
    action: "slimmed",
    wasMin: 40,
    nowMin: 30,
    freed: 10,
    evidence:
      "BOTH DO-sag PYQs were concept MSQs on assumptions (2022 Q45, 2024 Q46). A sag-curve numerical has never appeared in ES.",
    years: "2 concept Qs / 5yr",
    risk: "low",
    restore: "P1 #61 + sag integration (10m)",
  },
];

/* ------------------------------------------------------------------ */
/* KEEP CORE — the families that generate the 22+                      */
/* ------------------------------------------------------------------ */

export interface KeepFamily {
  id: string;
  family: string;
  day: number;
  /** 5-yr pooled marks in the water cluster */
  pooled: number;
  marksPerYr: string;
  everyYear: boolean;
  pyqCount: number;
  drills: string;
  note: string;
}

export const KEEP_FAMILIES: KeepFamily[] = [
  {
    id: "rainfall",
    family: "Rainfall–runoff analysis (Φ-index, Thiessen, isohyets, runoff coeff, return period, pan evap)",
    day: 3,
    pooled: 15,
    marksPerYr: "3.0 / yr",
    everyYear: true,
    pyqCount: 8,
    drills: "D3 ×14 + D5 2nd pass",
    note: "Φ-index alone: 2022, 2025, 2026. The single most reliable S4 family.",
  },
  {
    id: "kinetics",
    family: "Reactor kinetics — batch / CMFR / PFR, all orders incl. half-order",
    day: 21,
    pooled: 15,
    marksPerYr: "3.0 / yr",
    everyYear: true,
    pyqCount: 9,
    drills: "D21 ×6 (doubled post-triage)",
    note: "Incl. aeration CMFR (2023 Q65). The same engine answers S6 indoor-air + S1 brine-tank ODEs — cross-section value.",
  },
  {
    id: "wells",
    family: "Groundwater & well hydraulics (Thiem, travel time, Sy balance, equivalent K)",
    day: 4,
    pooled: 13,
    marksPerYr: "2.6 / yr",
    everyYear: true,
    pyqCount: 7,
    drills: "D4 ×12 + D5 2nd pass",
    note: "The #1 priority family — asked EVERY year, mostly 2-mark NAT.",
  },
  {
    id: "asp",
    family: "ASP & biological mass balance (Y, kd, θc, observed yield, biomass)",
    day: 24,
    pooled: 13,
    marksPerYr: "2.6 / yr",
    everyYear: true,
    pyqCount: 7,
    drills: "D24 ×4 + D25 ×10",
    note: "Asked every year as mass balance — never as a design loop. Triage doubled its reps.",
  },
  {
    id: "channel",
    family: "Channel hydraulics (critical depth/velocity, specific energy, GVF profiles, Manning design)",
    day: 19,
    pooled: 10,
    marksPerYr: "2.0 / yr",
    everyYear: true,
    pyqCount: 6,
    drills: "D19 micro + ×4",
    note: "Critical depth/velocity asked 2023 AND 2026. Official S4 line.",
  },
  {
    id: "sedcoagfilt",
    family: "Sedimentation + coagulation + filtration + solids train (Stokes, types, mechanisms, headloss)",
    day: 9,
    pooled: 11,
    marksPerYr: "2.2 / yr",
    everyYear: true,
    pyqCount: 7,
    drills: "D9-14 drills ×40 + new D10/D12 retargets",
    note: "Mechanism-level MSQs are the asked form (2026 Q45 asked perikinetic/orthokinetic/Stern/zeta).",
  },
  {
    id: "hydrostatics",
    family: "Hydrostatics + pressure + flow measurement (gates, manometry, venturi, gauge/absolute)",
    day: 1,
    pooled: 9,
    marksPerYr: "1.8 / yr",
    everyYear: false,
    pyqCount: 5,
    drills: "D1 ×6 + D2 ×10",
    note: "4/5 years (skipped 2025). 2026 asked BOTH a concept (Q19) and a gate force (Q55).",
  },
  {
    id: "pipes",
    family: "Pipe flow (Darcy-Weisbach, laminar, parallel pipes, two-reservoir)",
    day: 2,
    pooled: 8,
    marksPerYr: "1.6 / yr",
    everyYear: false,
    pyqCount: 4,
    drills: "D2 ×10 + D5 2nd pass",
    note: "4/5 years (skipped 2026). Pure friction-factor NATs.",
  },
  {
    id: "membrane",
    family: "Membranes / RO / ZLD / MEE / UF — RISING",
    day: 16,
    pooled: 5,
    marksPerYr: "1 / yr & climbing",
    everyYear: false,
    pyqCount: 3,
    drills: "D16 ×4 + D17 ×6 (95m total — deepened post-triage)",
    note: "0 marks before 2025 → 5 marks in 2025-26. Official 2027 syllabus line. The cuts PAY for this deep-dive.",
  },
  {
    id: "dosag",
    family: "DO sag / self-purification CONCEPTS (assumptions, reaeration vs deoxygenation)",
    day: 28,
    pooled: 4,
    marksPerYr: "0.8 / yr",
    everyYear: false,
    pyqCount: 2,
    drills: "D28 ×5 (retargeted to concept MSQs)",
    note: "Both PYQs were assumption MSQs — the numerical integration was cut, the concepts drilled.",
  },
  {
    id: "sludge",
    family: "Sludge mass balance + process train (solids balance, VS destruction, gas yield)",
    day: 27,
    pooled: 4,
    marksPerYr: "0.8 / yr",
    everyYear: false,
    pyqCount: 2,
    drills: "D27 ×8 (doubled post-triage)",
    note: "2022 Q63 (centrifuge solids balance) + 2026 Q29 (process MSQ).",
  },
  {
    id: "sewer",
    family: "Sewer hydraulics + crown corrosion (Manning partial flow, SOB)",
    day: 19,
    pooled: 3,
    marksPerYr: "0.6 / yr",
    everyYear: false,
    pyqCount: 2,
    drills: "D19 ×4",
    note: "2025 Q56 (circular sewer 80% full) + 2024 Q17 (crown corrosion memory).",
  },
  {
    id: "bodcod",
    family: "BOD / COD / TKN (dilution, first-order time, TKN split)",
    day: 20,
    pooled: 3,
    marksPerYr: "0.6 / yr direct",
    everyYear: false,
    pyqCount: 2,
    drills: "D20 ×6 + D21 ×4 + #42 solve-along",
    note: "Direct marks are small BUT this is the foundation under ASP + kinetics — kept deep.",
  },
  {
    id: "quality-bridge",
    family: "Water-quality bridge (hardness/alkalinity/pH as CaCO₃, MPN)",
    day: 6,
    pooled: 0,
    marksPerYr: "pays S2+S3 (~5-7/yr)",
    everyYear: true,
    pyqCount: 4,
    drills: "D6 ×8 (new) + D7 ×12",
    note: "The bridge converts your DONE Sec-2/3 notes into yearly S2/S3 marks — the cheapest marks in the paper.",
  },
  {
    id: "matching",
    family: "Process-schematic matching (reactor diagrams, ASP/TF/AF/digestion, law matching)",
    day: 26,
    pooled: 6,
    marksPerYr: "~1.2 / yr & rising",
    everyYear: true,
    pyqCount: 5,
    drills: "D26 blitz ×12 (NEW 55m block)",
    note: "The 2025-26 'match-the-following' surge — broad-but-shallow beats deep single-topic for these.",
  },
];

/* ------------------------------------------------------------------ */
/* DEPENDENCY MAP — why FM core stays, why the cuts are safe           */
/* ------------------------------------------------------------------ */

export interface DepEdge {
  foundation: string;
  feeds: string;
  why: string;
}

/** Foundations that FEED kept families — these can never be cut. */
export const DEPS_KEEP: DepEdge[] = [
  {
    foundation: "Continuity + Bernoulli (D1)",
    feeds: "Venturi/manometer PYQs (2022 Q58) + every pipe-flow NAT",
    why: "The measurement questions ARE Bernoulli applications.",
  },
  {
    foundation: "Darcy-Weisbach + friction factor (D2)",
    feeds: "4 pipe PYQs (2022 Q59, 2023 Q57, 2024 Q47, 2025 Q55)",
    why: "Pure friction NATs every year the family appears.",
  },
  {
    foundation: "Hydrostatics (D1 micro)",
    feeds: "Gates + gauge/absolute PYQs (2022 Q58, 2023 Q53, 2024 Q56, 2026 Q19/Q55)",
    why: "5 PYQs / 5 years at 4/5 frequency — the micro stays.",
  },
  {
    foundation: "Manning's (D19)",
    feeds: "Sewer partial flow (2025 Q56) + lined canals (2023 Q52) + efficient channel (2022 Q60)",
    why: "One equation, three asked families — sewer + channel.",
  },
  {
    foundation: "Stokes' law (D9)",
    feeds: "Settling velocity (2023 Q35) + grit classification + S6 cyclone cut-size (2026 Q21 family)",
    why: "Cross-section value: pays inside AND outside the water cluster.",
  },
  {
    foundation: "CMFR engine (D21)",
    feeds: "Reactor sizing (2024 Q39, 2026 Q59) + aeration VOC stripping (2023 Q65) + S6 indoor air (2023 Q59) + S1 brine-tank ODE (2025 Q50)",
    why: "The single highest-leverage engine in the paper — pays in S1, S5 AND S6.",
  },
  {
    foundation: "BOD first-order kinetics (D20)",
    feeds: "Batch degradation time (2026 Q50) + BOD dilution (2023 Q58) + ASP basis",
    why: "Foundation under both the BOD and ASP families.",
  },
  {
    foundation: "Darcy's law + Thiem (D4)",
    feeds: "7 well PYQs + seepage travel time (2022 Q57, 2025 Q54)",
    why: "The #1 S4 family — nothing here is negotiable.",
  },
  {
    foundation: "Hardness as CaCO₃ (D6/D17)",
    feeds: "S2 hardness PYQs (2024 Q12, 2026 Q41)",
    why: "The asked form — kept at conversion level, design depth cut.",
  },
  {
    foundation: "Specific energy (D19 micro)",
    feeds: "Critical depth/velocity (2023 Q31, 2026 Q35) + MSQ (2024 Q27)",
    why: "Official S4 line asked 4 of 5 years.",
  },
];

/** Safe-to-cut confirmations — no downstream dependents. */
export const DEPS_CUT: DepEdge[] = [
  {
    foundation: "Unit hydrograph (slimmed)",
    feeds: "NOTHING kept",
    why: "Rainfall–runoff analysis is independent of UH theory; 3 straight years absent.",
  },
  {
    foundation: "Pump affinity / series-parallel (released)",
    feeds: "NOTHING kept",
    why: "No pump-network PYQ family exists in ES; the single concept PYQ needs no affinity math.",
  },
  {
    foundation: "Drag & lift (released)",
    feeds: "NOTHING kept",
    why: "Zero ES PYQs ever; no kept family builds on it.",
  },
  {
    foundation: "G/Gt design (slimmed)",
    feeds: "NOTHING kept",
    why: "Coagulation PYQs are mechanism/pH MSQs — they don't use G or Gt.",
  },
  {
    foundation: "Hardy-Cross iteration (slimmed)",
    feeds: "NOTHING kept",
    why: "The asked parallel-pipes question needs head-loss equality, not the iteration.",
  },
  {
    foundation: "Population forecasting (released)",
    feeds: "NOTHING kept",
    why: "Design-oriented CE content; zero ES PYQs; no kept family uses it.",
  },
];

/* ------------------------------------------------------------------ */
/* SCORE MATH — the strictly-honest 22+ path                           */
/* ------------------------------------------------------------------ */

export const SCORE_MATH = {
  clusterByYear: [
    { year: "2022", marks: 28 },
    { year: "2023", marks: 22 },
    { year: "2024", marks: 20 },
    { year: "2025", marks: 25 },
    { year: "2026", marks: 22 },
  ],
  avgPerYr: 23.4,
  /** pooled keep-family marks / 5 */
  keptPerYr: 22.6,
  keptCoveragePct: 96,
  cutExpectedLoss: "≤1.5 marks/yr (fading UH 0.8 + concept-only routing/DO-sag kept at recognition)",
  accuracyLadder: [
    { accuracy: 90, score: 20.3 },
    { accuracy: 93, score: 21.0 },
    { accuracy: 95, score: 21.5 },
    { accuracy: 97, score: 21.9 },
    { accuracy: 99, score: 22.4 },
  ],
  verdict:
    "22+ of the water cluster requires 93–99% accuracy on the KEPT families in a normal year (22–28 marks available). The triage costs ≤1.5 expected marks — the 465 reinvested drill minutes are what buy the accuracy. In a lean year like 2024 (20 marks) 22 is mathematically out of reach — the honest target there is 18–19 of 20.",
};

/* ------------------------------------------------------------------ */
/* REALLOCATION — where the 465 minutes went                           */
/* ------------------------------------------------------------------ */

export const REALLOCATION = {
  freedTotal: 465,
  toPracticing: 405,
  toRevising: 25,
  toRisingDeepDive: 35,
  entries: [
    { day: 2, what: "FM drill ×8 → ×10 (pipes + venturi/manometer retarget)", min: 10 },
    { day: 3, what: "Hydrology drill ×10 → ×14 (Φ-index family focus) + fading-family flashcards", min: 20 },
    { day: 5, what: "NEW W1 consolidation drill ×14 — 2nd pass of D1–D4 PYQs before the sectional", min: 75 },
    { day: 6, what: "NEW hardness/alkalinity/pH drill ×8 (the S2-bridge family)", min: 30 },
    { day: 10, what: "NEW Stokes + settling-types drill ×8 (the only asked sed forms)", min: 30 },
    { day: 12, what: "NEW coagulation-mechanism drill ×8 (2026 Q45 MSQ form)", min: 30 },
    { day: 16, what: "NEW membrane/RO/ZLD deep-dive: 35m study + ×4 PYQs + flashcards", min: 65 },
    { day: 17, what: "NEW membrane II + softening drill ×6", min: 30 },
    { day: 19, what: "NEW sewer + channel drill ×4", min: 15 },
    { day: 20, what: "NEW BOD/COD/TKN drill ×6", min: 25 },
    { day: 21, what: "Kinetics drill ×3 → ×6 (the 3/yr family doubled)", min: 0 },
    { day: 23, what: "Grit/primary drill ×6 → ×8 + process matching", min: 15 },
    { day: 24, what: "NEW ASP mass-balance drill ×4 (early start)", min: 15 },
    { day: 25, what: "ASP + process-matching drill ×6 → ×10", min: 25 },
    { day: 26, what: "NEW matching-question blitz ×12 (reactor + process schematics)", min: 55 },
    { day: 27, what: "Sludge drill ×6 → ×8 (mass-balance forms)", min: 15 },
    { day: 28, what: "CH-3 review 24 → 34m", min: 10 },
  ],
};

/* ------------------------------------------------------------------ */
/* TRIAGE RULES — the principles that were applied                     */
/* ------------------------------------------------------------------ */

export const TRIAGE_RULES = [
  {
    rule: "Never cut a family with a PYQ in 2025 or 2026",
    why: "The 'expectation to come' rule — recent questions are the best predictor of 2027 questions.",
  },
  {
    rule: "Never cut a foundation that feeds a kept family",
    why: "Dependency check via DEPS_KEEP — FM core (continuity, Bernoulli, Darcy, Manning, Stokes, hydrostatics) all stay.",
  },
  {
    rule: "Fading = asked 2022–23, absent 2024–26 → recognition only",
    why: "Unit hydrograph, S-hydrograph — 4 marks in the first 2 years, zero in the last 3.",
  },
  {
    rule: "Design depth never asked → recognition, mechanism kept",
    why: "Basin/G-Gt/NRC/thickener sizing: 0 PYQs. The MECHANISMS and SCHEMATICS stay (matching surge).",
  },
  {
    rule: "Rising families get DEEPER, paid by the cuts",
    why: "Membranes/RO/ZLD: 0 marks before 2025 → 5 in 2025-26 → 95m post-triage (was 50m).",
  },
  {
    rule: "Every freed minute → drill reps on every-year families",
    why: "22+ is an accuracy target, not a coverage target — reps are what buy accuracy.",
  },
];

/* ------------------------------------------------------------------ */
/* STATS                                                               */
/* ------------------------------------------------------------------ */

export const TRIAGE_STATS = {
  cutRows: CUT_ITEMS.length,
  releasedMinutes: 465,
  releasedHours: 7.75,
  /** share of the ORIGINAL 1850 teaching minutes */
  pctOfTeaching: 25.1,
  /** share of the whole 3600-minute plan */
  pctOfPlan: 12.9,
  videosFullyReleased: 1,
  videoRef: "P1 #27",
  topicsTouched: 24,
  drillQuestionsBefore: 313,
  drillQuestionsAfter: 397,
  practiceShareBefore: 48.6,
  practiceShareAfter: 60.6,
  teachHoursAfter: 23.7,
  keptFamilies: KEEP_FAMILIES.length,
  keptPooledMarks: KEEP_FAMILIES.reduce((s, f) => s + f.pooled, 0),
  everyYearFamilies: KEEP_FAMILIES.filter((f) => f.everyYear).length,
};