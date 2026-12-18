// ============================================================
// STAGED SESSION DATA — GATE General Aptitude (all papers)
// ------------------------------------------------------------
// The 3 GA kinds drilled in this plan: numerical, logical,
// verbal. GA is common to every GATE paper (15 marks, never
// skipped — even on college-exam days, per the plan note).
//
// House rules honoured:
//   · real GATE GA style — 2-3 sentence word problems, data
//     tables, word-pairs, sentence completion
//   · every example fully worked with verified arithmetic
//   · PYQ badges are honest — "GATE-pattern · Xm" unless the
//     item is a verified previous-year question
// ============================================================

import type { GaKindContent } from "./types";

export const GA_GATE_SECTION = "General Aptitude · common to all GATE papers";

export const GA_KIND_CONTENT: GaKindContent[] = [
  // ──────────────────────── Numerical Aptitude ───────────────────────────
  {
    kind: "numerical",
    examples: [
      {
        id: "ga-num-ex1", topicLabel: "Successive percentage change", difficulty: "easy", marks: 1,
        question:
          "A water utility raises its annual tariff by 20% in 2025 and then reduces the new tariff by 20% in 2026. What is the net change relative to the 2024 tariff?",
        formulas: [
          { name: "Successive change factors", expression: "Final = Initial × (1 + r₁) × (1 + r₂)", note: "multiply factors; equal up-down gives (1 − r²)" },
        ],
        symbols: [
          { symbol: "r₁", name: "First change (increase +)", unit: "fraction", value: "+0.20" },
          { symbol: "r₂", name: "Second change (decrease −)", unit: "fraction", value: "−0.20" },
          { symbol: "Net", name: "Product of factors", unit: "—", value: "1.20 × 0.80 = 0.96" },
        ],
        steps: [
          "Multiply the factors, never add percentages: 1.20 × 0.80 = 0.96.",
          "Final tariff = 96% of the original → net decrease of 4%.",
          "On a ₹1,000 tariff: 1,000 → 1,200 → 960, i.e. −₹40 = −4% ✓.",
        ],
        answer: "4% decrease",
        tip: "Equal % up and down NEVER cancel — (1 + r)(1 − r) = 1 − r² always loses r² (here 0.04).",
        speedTag: "Equal up-down never cancels — net = −r² = −4%; multiply the factors (1+r)(1−r), never add the percentages.",
        timeBoxSec: 45,
      },
      {
        id: "ga-num-ex2", topicLabel: "Two pumps filling a sump", difficulty: "easy", marks: 2,
        question: "Pump A alone fills a sump in 6 hours and pump B alone in 4 hours. Working together, how long do they take?",
        formulas: [
          { name: "Work-rate addition", expression: "1/T = 1/tA + 1/tB → T = (tA·tB)/(tA + tB)", note: "add RATES, then invert — never average the times" },
        ],
        symbols: [
          { symbol: "tA", name: "Pump A alone time", unit: "h", value: "6" },
          { symbol: "tB", name: "Pump B alone time", unit: "h", value: "4" },
          { symbol: "T", name: "Together time", unit: "h" },
        ],
        steps: [
          "Rates add: 1/6 + 1/4 = 2/12 + 3/12 = 5/12 of the sump per hour.",
          "Time = reciprocal of the combined rate = 12/5 = 2.4 hours.",
          "0.4 h = 24 min → 2 h 24 min.",
        ],
        answer: "2.4 hours (2 h 24 min)",
        tip: "Never average the times (5 h is the planted trap) — add RATES, then invert.",
        speedTag: "Add RATES (1/tA + 1/tB), invert for time — T = (tA·tB)/(tA+tB), the product-over-sum formula; never average the times.",
        timeBoxSec: 45,
      },
      {
        id: "ga-num-ex3", topicLabel: "New reading from a shifted average", difficulty: "easy", marks: 2,
        question:
          "The average BOD of 5 river samples is 40 mg/L. A 6th sample raises the average to 45 mg/L. What is the BOD of the 6th sample?",
        formulas: [
          { name: "Average ⇒ total bookkeeping", expression: "Σnew = n·avg_new − (n−1)·avg_old", note: "compare total-after vs total-before" },
        ],
        symbols: [
          { symbol: "n", name: "New sample count", unit: "—", value: "6" },
          { symbol: "avg_old", name: "Old average BOD", unit: "mg/L", value: "40" },
          { symbol: "avg_new", name: "New average BOD", unit: "mg/L", value: "45" },
        ],
        steps: [
          "Old total = 5 × 40 = 200 mg/L.",
          "New total = 6 × 45 = 270 mg/L.",
          "6th reading = 270 − 200 = 70 mg/L.",
        ],
        answer: "70 mg/L",
        tip: "Compare total-before vs total-after; the same move solves 'one value removed' questions instantly.",
        speedTag: "New value = n·new_avg − (n−1)·old_avg — total-after minus total-before; one mental subtraction, no algebra.",
        timeBoxSec: 45,
      },
    ],
    pyqs: [
      {
        id: "ga-num-pyq1",
        topicLabel: "Ratio split",
        format: "mcq",
        difficulty: "easy",
        marks: 1,
        badge: "GATE-pattern · 1m",
        question:
          "Two pollutants in an air sample are present in the ratio 3 : 5 and their combined concentration is 96 µg/m³. The concentration of the larger component is:",
        options: ["(A) 36 µg/m³", "(B) 48 µg/m³", "(C) 60 µg/m³", "(D) 64 µg/m³"],
        correctAnswer: "(C)",
        explanation:
          "Total parts = 3 + 5 = 8 → larger component = (5/8) × 96 = 60 µg/m³ (smaller = 36; check 36 + 60 = 96 ✓).",
        topicId: "ratio-mixing",
        timeBoxSec: 40,
      },
      {
        id: "ga-num-pyq2",
        topicLabel: "Two workers on one job",
        format: "nat",
        difficulty: "medium",
        marks: 2,
        badge: "GATE-pattern · 2m",
        question:
          "Worker P alone completes an excavation job in 12 days and worker Q alone in 18 days. Working together, the job takes ____ days (1 decimal).",
        correctAnswer: "7.2",
        explanation:
          "1/12 + 1/18 = 3/36 + 2/36 = 5/36 of the job per day → time = 36/5 = 7.2 days.",
        topicId: "work-rate-workers",
        timeBoxSec: 110,
      },
      {
        id: "ga-num-pyq3",
        topicLabel: "Mark-up then discount",
        format: "mcq",
        difficulty: "medium",
        marks: 2,
        badge: "GATE-pattern · 2m",
        question:
          "A pump costs ₹800. It is marked 40% above cost and then sold at a 15% discount on the marked price. The profit percentage is:",
        options: ["(A) 15%", "(B) 19%", "(C) 25%", "(D) 40%"],
        correctAnswer: "(B)",
        explanation:
          "Marked price = 800 × 1.40 = ₹1,120; SP = 1,120 × 0.85 = ₹952; profit = 152/800 = 19%. Mark-up and discount act on DIFFERENT bases — multiply the factors.",
        topicId: "profit-discount",
        timeBoxSec: 110,
      },
      {
        id: "ga-num-pyq4",
        topicLabel: "Average speed over two legs",
        format: "nat",
        difficulty: "medium",
        marks: 2,
        badge: "GATE-pattern · 2m",
        question:
          "A monitoring van covers 60 km at 30 km/h and the next 60 km at 60 km/h. Its average speed for the whole trip is ____ km/h.",
        correctAnswer: "40",
        explanation:
          "Times: 60/30 = 2 h and 60/60 = 1 h → total 3 h for 120 km → average speed = 120/3 = 40 km/h. The arithmetic mean 45 km/h ignores time weights — equal-distance speeds average harmonically.",
        topicId: "average-speed-harmonic",
        timeBoxSec: 110,
      },
    ],
    nyqs: [
      {
        id: "ga-num-nyq1",
        topicLabel: "Compounded population growth",
        format: "nat",
        difficulty: "easy",
        marks: 2,
        badge: "Predicted 2027",
        trendBasis: "Percentage chain — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; successive-percentage numeracy is a fixed GA shape",
        question: "A town of 2,00,000 people grows 5% in 2025 and a further 8% in 2026. Its population at the end of 2026 is ____.",
        correctAnswer: "226800",
        explanation:
          "2,00,000 × 1.05 = 2,10,000; then 2,10,000 × 1.08 = 2,26,800. Successive growth multiplies the factors — (1.05)(1.08) = 1.134, i.e. 13.4% total, not 13%.",
        topicId: "compound-growth",
        timeBoxSec: 75,
      },
      {
        id: "ga-num-nyq2",
        topicLabel: "Weighted average of two groups",
        format: "mcq",
        difficulty: "easy",
        marks: 2,
        badge: "Predicted 2027",
        trendBasis: "Averages — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; group-weighted averages are a fixed numeracy shape",
        question:
          "Zone A of a city has 8 air-quality monitoring stations with an average PM2.5 of 55 µg/m³; zone B has 12 stations with an average of 65 µg/m³. The average PM2.5 across all 20 stations is:",
        options: ["(A) 60 µg/m³", "(B) 61 µg/m³", "(C) 62 µg/m³", "(D) 63 µg/m³"],
        correctAnswer: "(B)",
        explanation:
          "Weighted average = (8 × 55 + 12 × 65)/20 = (440 + 780)/20 = 1220/20 = 61 µg/m³. The unweighted midpoint (55 + 65)/2 = 60 is the trap — equal averages do not mean equal group sizes.",
        topicId: "weighted-average",
        timeBoxSec: 75,
      },
      {
        id: "ga-num-nyq3",
        topicLabel: "CI minus SI in two years",
        format: "nat",
        difficulty: "easy",
        marks: 2,
        badge: "Predicted 2027",
        trendBasis: "Percentage compounding — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; CI vs SI is the interest-on-interest chain",
        question:
          "The difference between compound and simple interest on ₹10,000 for 2 years at 10% p.a. (annual compounding) is ₹____.",
        correctAnswer: "100",
        explanation:
          "CI = 10,000 × [(1.1)² − 1] = ₹2,100; SI = 10,000 × 0.10 × 2 = ₹2,000 → difference = ₹100. Shortcut: difference = P·r² = 10,000 × 0.01 = 100 — the 'interest on interest'.",
        topicId: "interest-difference",
        timeBoxSec: 75,
      },
    ],
  },

  // ───────────────────────── Logical & Data Aptitude ─────────────────────
  {
    kind: "logical",
    examples: [
      {
        id: "ga-log-ex1", topicLabel: "Doubling-plus-one sequence", difficulty: "easy", marks: 1,
        question: "Find the next term of the sequence 3, 7, 15, 31, ____.",
        steps: [
          "Differences: 4, 8, 16 — doubling each time.",
          "Rule check: each term = 2 × previous + 1 (3×2+1 = 7; 7×2+1 = 15; 15×2+1 = 31 ✓).",
          "Next term = 2 × 31 + 1 = 63.",
        ],
        answer: "63",
        tip: "Also spot the 2ⁿ − 1 pattern (2²−1 = 3, 2³−1 = 7, …) — two readings of the same rule is a free verification.",
        speedTag: "Differences double each step — next term = 2·last + 1; or read 2ⁿ − 1 directly off the index.",
        timeBoxSec: 50,
      },
      {
        id: "ga-log-ex2", topicLabel: "Data table — averages & % change", difficulty: "medium", marks: 2,
        question:
          "PM2.5 annual averages (µg/m³), 2024 → 2025: City A 120 → 96, City B 90 → 108, City C 150 → 150, City D 60 → 72. Find the four-city average for 2025, and the city with the largest improvement (% decrease).",
        steps: [
          "2025 sum = 96 + 108 + 150 + 72 = 426 → average = 426/4 = 106.5 µg/m³.",
          "% changes on 2024 bases: A: (96 − 120)/120 = −20%; B: +20%; C: 0%; D: +20%.",
          "Only City A decreased — an improvement of 20% (24 µg/m³); B rose 20%, so it is not an improvement.",
        ],
        answer: "2025 average = 106.5 µg/m³; City A improved most (−20%)",
        tip: "% change = change ÷ ORIGINAL × 100 — always divide by the old value, and read 'improved' in the direction the question wants.",
        speedTag: "Compute each % change on its OWN base (change ÷ original) — the sign tells you direction; 'improvement' = decrease here.",
        timeBoxSec: 140,
      },
      {
        id: "ga-log-ex3", topicLabel: "Direction sense — displacement", difficulty: "easy", marks: 1,
        question:
          "A surveyor walks 3 km north from a pumping station, then 4 km east. How far is she from the station in a straight line?",
        steps: [
          "North and east legs are perpendicular → right triangle with legs 3 and 4.",
          "Displacement = √(3² + 4²) = √(9 + 16) = √25 = 5 km.",
          "Direction check: she lies in the north-east quadrant of the station ✓.",
        ],
        answer: "5 km",
        tip: "3-4-5 (and 5-12-13, 8-15-17) triples recur in GATE spatial items — spot the triple before computing.",
        speedTag: "Memorize the Pythagorean triples (3-4-5, 5-12-13, 8-15-17) — displacement = √(legs²) is read off the triple, not computed.",
        timeBoxSec: 50,
      },
    ],
    pyqs: [
      {
        id: "ga-log-pyq1",
        topicLabel: "Letter-shift coding",
        format: "mcq",
        difficulty: "easy",
        marks: 1,
        badge: "GATE-pattern · 1m",
        question: "In a certain code, WATER is written as YCVGT. Following the same rule, AIR is written as:",
        options: ["(A) CKT", "(B) BKS", "(C) CKS", "(D) DJT"],
        correctAnswer: "(A)",
        explanation:
          "Each letter shifts +2: W→Y, A→C, T→V, E→G. Applying the same shift to AIR: A→C, I→K, R→T → CKT.",
        topicId: "letter-coding",
        timeBoxSec: 50,
      },
      {
        id: "ga-log-pyq2",
        topicLabel: "Clock hands angle",
        format: "nat",
        difficulty: "medium",
        marks: 2,
        badge: "GATE-pattern · 2m",
        question: "The angle between the hour hand and the minute hand of a clock at 3:30 is ____ degrees.",
        correctAnswer: "75",
        explanation:
          "Hour hand: 3 × 30 + 30 × 0.5 = 105° from 12; minute hand: 30 × 6 = 180°. Angle = |180 − 105| = 75°.",
        topicId: "clocks-angle",
        timeBoxSec: 140,
      },
      {
        id: "ga-log-pyq3",
        topicLabel: "Data table — percentage growth",
        format: "mcq",
        difficulty: "medium",
        marks: 2,
        badge: "GATE-pattern · 2m",
        question:
          "A city's solid waste generation was 400 t in 2021, 440 t in 2022 and 484 t in 2023. The percentage increase from 2021 to 2023 is:",
        options: ["(A) 20%", "(B) 21%", "(C) 22%", "(D) 25%"],
        correctAnswer: "(B)",
        explanation:
          "Increase = 484 − 400 = 84 t on base 400 → 84/400 = 21%. (10% + 10% successive growth compounds to 21%, not 20% — the base shifts each year.)",
        topicId: "data-interpretation",
        timeBoxSec: 140,
      },
      {
        id: "ga-log-pyq4",
        topicLabel: "Row positions",
        format: "nat",
        difficulty: "medium",
        marks: 2,
        badge: "GATE-pattern · 2m",
        question:
          "In a row of 40 students, A is 12th from the left end and B is 15th from the right end. The number of students sitting strictly between A and B is ____.",
        correctAnswer: "13",
        explanation:
          "B's rank from the left = 40 − 15 + 1 = 26. Students strictly between ranks 12 and 26 = 26 − 12 − 1 = 13.",
        topicId: "ranking-positions",
        timeBoxSec: 140,
      },
    ],
    nyqs: [
      {
        id: "ga-log-nyq1",
        topicLabel: "Clock hands coinciding",
        format: "mcq",
        difficulty: "medium",
        marks: 2,
        badge: "Predicted 2027",
        trendBasis: "Clocks puzzle — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; clock puzzles are a fixed logical shape",
        question:
          "Between 4 and 5 o'clock, the hour and minute hands of a clock coincide. The time of coincidence, in minutes past 4, is closest to:",
        options: ["(A) 21.8", "(B) 20.0", "(C) 22.5", "(D) 24.0"],
        correctAnswer: "(A)",
        explanation:
          "At 4:00 the hands are 4 × 30° = 120° apart; the minute hand closes the gap at 6 − 0.5 = 5.5°/min → t = 120/5.5 = 21.82 min. Shortcut: coincidence occurs at H × (60/11) minutes past H → 4 × 60/11 ≈ 21.8.",
        topicId: "clocks-coincidence",
        timeBoxSec: 140,
      },
      {
        id: "ga-log-nyq2",
        topicLabel: "Second-difference series",
        format: "nat",
        difficulty: "easy",
        marks: 2,
        badge: "Predicted 2027",
        trendBasis: "Series — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; number-series completion is a fixed GA shape",
        question: "Find the next term: 2, 6, 12, 20, 30, ____.",
        correctAnswer: "42",
        explanation:
          "Differences are 4, 6, 8, 10 (consecutive evens); the next difference is 12 → 30 + 12 = 42. Cross-check: terms are n(n+1) → 6×7 = 42 ✓.",
        topicId: "number-series",
        timeBoxSec: 90,
      },
      {
        id: "ga-log-nyq3",
        topicLabel: "Painted-cube counting",
        format: "mcq",
        difficulty: "hard",
        marks: 2,
        badge: "Predicted 2027",
        trendBasis: "Cube-painting puzzle — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; cube/dice puzzles are the fixed spatial shape",
        question:
          "A wooden cube with all six faces painted is cut into 64 identical smaller cubes. How many small cubes have EXACTLY two painted faces?",
        options: ["(A) 8", "(B) 24", "(C) 32", "(D) 56"],
        correctAnswer: "(B)",
        explanation:
          "A 4×4×4 cut: two-face cubes sit on edges excluding corners → 12 edges × (4 − 2) = 24. Full audit: 8 corners (3 faces), 24 edge (2), 6×4 = 24 face (1), 2³ = 8 interior (0) → 64 ✓.",
        topicId: "spatial-counting",
        timeBoxSec: 190,
      },
    ],
  },

  // ─────────────────────────── Verbal Aptitude ───────────────────────────
  {
    kind: "verbal",
    examples: [
      {
        id: "ga-ver-ex1", topicLabel: "Instrument–measure analogy", difficulty: "easy", marks: 1,
        question: "SEISMOGRAPH : EARTHQUAKE :: ANEMOMETER : ?",
        steps: [
          "Name the relation first: a seismograph is the instrument that RECORDS/MEASURES earthquakes.",
          "An anemometer measures wind speed → the matching pair is wind.",
          "Reject 'rain' (rain gauge) and 'humidity' (hygrometer) — near-miss distractors swap instruments.",
        ],
        answer: "Wind (speed)",
        tip: "State the relationship in one phrase (measures / removes / prevents) BEFORE scanning options — analogies are won at that step.",
        speedTag: "State the relation in ONE phrase (instrument that measures X) before scanning options — analogies are won at that step.",
        timeBoxSec: 40,
      },
      {
        id: "ga-ver-ex2", topicLabel: "Sentence completion — clarity cue", difficulty: "easy", marks: 1,
        question:
          "Complete the sentence: 'The committee's recommendations were ____, leaving no scope for misinterpretation.'",
        steps: [
          "The clause 'leaving no scope for misinterpretation' demands a positive clarity word.",
          "Eliminate 'ambiguous' (the opposite), 'verbose' (length ≠ clarity) and 'trivial' (importance mismatch).",
          "'Unequivocal' = leaving no doubt — fits exactly.",
        ],
        answer: "unequivocal",
        tip: "Complete the SECOND half of the sentence first — the words after the blank carry the cue.",
        speedTag: "Read PAST the blank first — the words after the blank carry the cue, then scan for the matching tone word.",
        timeBoxSec: 40,
      },
      {
        id: "ga-ver-ex3", topicLabel: "Grammar — error spotting", difficulty: "easy", marks: 2,
        question:
          "Identify the part containing the error: 'One of my friend (i) / has been working (ii) / at the treatment plant (iii) / since 2019. (iv)'",
        steps: [
          "'One of' must be followed by a PLURAL noun: 'one of my friends'.",
          "Parts (ii)–(iv) are correct: present-perfect 'has been working' pairs correctly with 'since 2019'.",
          "The error is in part (i).",
        ],
        answer: "Part (i) — should read 'One of my friends'",
        tip: "'One of + plural noun + singular verb' — both halves of that rule are tested in GATE GA.",
        speedTag: "'One of + plural noun + singular verb' — both halves tested; spot the plural-noun slip instantly.",
        timeBoxSec: 70,
      },
    ],
    pyqs: [
      {
        id: "ga-ver-pyq1",
        topicLabel: "Antonym",
        format: "mcq",
        difficulty: "easy",
        marks: 1,
        badge: "GATE-pattern · 1m",
        question: "Choose the word most nearly OPPOSITE in meaning to 'scarce':",
        options: ["(A) rare", "(B) abundant", "(C) expensive", "(D) limited"],
        correctAnswer: "(B)",
        explanation:
          "Scarce = in short supply → the antonym is abundant (plentiful). 'Rare' is a synonym; 'expensive' is about price, not availability; 'limited' is a synonym.",
        topicId: "antonym",
        timeBoxSec: 40,
      },
      {
        id: "ga-ver-pyq2",
        topicLabel: "Connector choice",
        format: "mcq",
        difficulty: "easy",
        marks: 2,
        badge: "GATE-pattern · 2m",
        question:
          "The treatment plant ran at full capacity all week; ____, the effluent still failed to meet the discharge standard. The correct connector is:",
        options: ["(A) therefore", "(B) nevertheless", "(C) hence", "(D) consequently"],
        correctAnswer: "(B)",
        explanation:
          "The second clause CONTRADICTS the expectation set up by the first — a contrast connector ('nevertheless') is required; therefore/hence/consequently all signal cause–effect.",
        topicId: "connector-choice",
        timeBoxSec: 70,
      },
      {
        id: "ga-ver-pyq3",
        topicLabel: "Idiom meaning",
        format: "mcq",
        difficulty: "easy",
        marks: 1,
        badge: "GATE-pattern · 1m",
        question: "In official contexts, the idiom 'to pass the buck' means:",
        options: [
          "(A) to spend money quickly",
          "(B) to shift responsibility to someone else",
          "(C) to accept blame willingly",
          "(D) to finish a task ahead of schedule",
        ],
        correctAnswer: "(B)",
        explanation:
          "'Pass the buck' = transfer responsibility (or blame) to another person — commonly used about accountability gaps in compliance reporting.",
        topicId: "idiom-meaning",
        timeBoxSec: 40,
      },
      {
        id: "ga-ver-pyq4",
        topicLabel: "Subject–verb agreement",
        format: "mcq",
        difficulty: "medium",
        marks: 2,
        badge: "GATE-pattern · 2m",
        question: "Fill in the blank: 'Neither of the two pumps ____ functioning during the power cut.'",
        options: ["(A) were", "(B) was", "(C) have been", "(D) are"],
        correctAnswer: "(B)",
        explanation:
          "'Neither of + plural noun' takes a SINGULAR verb (neither = not either one): 'was functioning'. Options (A)/(C)/(D) are plural agreements — the classic trap.",
        topicId: "grammar-agreement",
        timeBoxSec: 105,
      },
    ],
    nyqs: [
      {
        id: "ga-ver-nyq1",
        topicLabel: "Analogy — instruments",
        format: "mcq",
        difficulty: "easy",
        marks: 1,
        badge: "Predicted 2027",
        trendBasis: "Word analogy — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; instrument-pair analogies are a fixed verbal shape",
        question: "THERMOMETER : TEMPERATURE :: HYGROMETER : ?",
        options: ["(A) pressure", "(B) humidity", "(C) wind speed", "(D) rainfall"],
        correctAnswer: "(B)",
        explanation:
          "A thermometer measures temperature; a hygrometer measures humidity. (Barometer: pressure; anemometer: wind speed; rain gauge: rainfall — know the instrument set.)",
        topicId: "word-analogy",
        timeBoxSec: 40,
      },
      {
        id: "ga-ver-nyq2",
        topicLabel: "Reading comprehension — direct detail",
        format: "mcq",
        difficulty: "medium",
        marks: 2,
        badge: "Predicted 2027",
        trendBasis: "Reading comprehension — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; the short-RC slot is fixed in every paper",
        question:
          "Read the passage: 'A city's air-quality network was built on the assumption that pollutant concentrations vary smoothly across urban space, so widely spaced stations would suffice. Data from dense low-cost sensors now show sharp block-level differences driven by local traffic and construction — concentrations can differ by a factor of two between stations only a few hundred metres apart.' According to the passage, the fixed-station network was originally justified by the assumption that:",
        options: [
          "(A) pollutant concentrations vary smoothly across urban space",
          "(B) local traffic raises concentrations uniformly across the city",
          "(C) low-cost sensors are more accurate than fixed stations",
          "(D) construction activity has negligible effect on air quality",
        ],
        correctAnswer: "(A)",
        explanation:
          "The opening clause states the justification directly — smooth spatial variation, hence widely spaced stations suffice. (B) and (D) distort the causal detail (traffic and construction create the LOCAL differences); (C) is not claimed — the sensors revealed variation, they were not ranked for accuracy.",
        topicId: "reading-comprehension",
        timeBoxSec: 150,
      },
      {
        id: "ga-ver-nyq3",
        topicLabel: "Tone word in context",
        format: "mcq",
        difficulty: "medium",
        marks: 2,
        badge: "Predicted 2027",
        trendBasis: "Sentence completion — GATE GA block · all papers 2021-2026 · Q1-Q10 pattern; blank-with-cue completion is a fixed verbal shape",
        question:
          "The engineer's report was so ____ that even non-specialists could follow the argument. The word that best fits the blank is:",
        options: ["(A) esoteric", "(B) convoluted", "(C) lucid", "(D) terse"],
        correctAnswer: "(C)",
        explanation:
          "'Even non-specialists could follow' requires a clarity word: lucid (= clear). 'Esoteric'/'convoluted' contradict the clause; 'terse' means brief, not clear.",
        topicId: "word-in-context",
        timeBoxSec: 105,
      },
    ],
  },
];