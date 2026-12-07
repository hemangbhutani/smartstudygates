# What I Built — GATE 2027 ES Adaptive Study App

A single-page web app that converts the official GATE ES 2027 syllabus, 6 years of PYQs (2021–2026), and my shared YouTube playlists into one score-maximizing study system. Everything runs locally, tracks my progress, and tells me exactly what to study next and what to skip.

**The goal: 22+ out of ~25 marks/yr in the water cluster (Sections 4+5) — not 100% syllabus coverage.**

---

## 1. The App (16 views, one route)

| View | What it does |
|---|---|
| **Dashboard** | Today's results (accuracy, daily goal), tomorrow's sprint plan, weak-topic focus |
| **Daily Sprint** | Adaptive 25-min session built from PYQ weightage tiers + my mistakes + weak concepts — with countdown timer and per-question time capture |
| **Notes** | 63 topics, 1,819 note blocks, 372 formulas, 504 quick points — with per-topic learning-objective banners, embedded PYQs, diagrams |
| **Short Notes** | 431 revision cards (7 per topic), one concept per card, 30–60 words |
| **Flowcharts** | Concept-connection diagrams per module + 11 interactive SVG diagrams |
| **Question Bank / Custom Quiz** | 532 questions unified from 7 sources (PYQ, examples, predicted NYQs, numericals, topic quizzes) — filterable by format/difficulty/skill/marks |
| **PYQ Bank / Mock Tests** | 71 real PYQs verified against official answer keys + mock test flow |
| **Flashcards / Formulas / EZNumerical** | Spaced-repetition revision queue, formula reference, numerical practice lab |
| **Month 1 Water Plan** | The 30-day plan (below), day-by-day with checkoffs |
| **Playlist Compare** | All 9 of my shared playlists compared with verdicts |
| **Score Projection** | Where I stand and where each month takes me (below) |
| **22+/25 Cut List** | The triage — what I dropped and why (below) |

Plus: study calendar, timer, streaks, bookmarks, personal notes, exports (PDF, Anki, CSV, Excalidraw), command palette, keyboard shortcuts, dark mode, full mobile support.

---

## 2. The Content

- **Subjects built in full**: Environmental Chemistry (Sec 2) + Environmental Microbiology (Sec 3) — 63 topics mapped to the official syllabus, structured around the official learning objectives and how GATE actually tests them.
- **Sources used**: official GATE ES 2027 syllabus PDF, official learning-objectives PDF, GATE ES papers 2021–2026, two full NPTEL courses (124 lectures mapped topic-wise), and 9 YouTube playlists I shared.
- **Lecture coverage**: 21 of 39 microbiology topics have direct NPTEL lecture mappings; every lecture has a watch-link and transcript slot in-app.

---

## 3. The Analysis (the decisions that matter)

### PYQ trend analysis — all 275 questions of 2022–2026 classified
- Sections 4–7 = **41–48 marks every year (~52% of the paper)** — the rank-deciding zone.
- **~60% of S4–S7 marks are numerical**; NAT ≈ 47% of questions.
- Most-repeated topics: waste rules (9×), groundwater/wells (8×), rainfall analysis (7×), reactor kinetics (7×), ASP (7×), particulate control (7×), channel hydraulics (6×).
- **Rising**: membranes/RO/ZLD (0 before 2025 → 5 marks in 2025–26), matching-question format surge.
- **Fading**: unit hydrograph (absent since 2023), flood routing, leachate, DO-sag design numericals.

### Playlist verdicts (from only MY shared playlists)
- **P1 (Mrigank 2022 full course) = backbone** — cherry-picked 50 of 78 videos for Month 1; only source with per-unit depth + chapter tests.
- **P4 = Month-2 rapid re-pass. P2 = optional depth add-on. Skip P3, P5, P6.**
- Total locked: ~57h content / ~82h practice across 2 months.

### Month 1 — 30 days × 2h = 60h water-engineering plan
- Linear order, no jumps: FM → hydrology → demand/quality → **Sec-4 test** → treatment chain → **Sec-5 test** → final mock (35Q/75min).
- **23.7h teaching / 36.3h practice (60.6%)** — practice-first by design, 8 timed events with 80% pass lines, 397 questions total.
- Every day exactly 120 min, every lecture mapped with a watch-rate (1.25×–2×).

### The 22+/25 Cut List (syllabus triage)
- **24 topic areas released or slimmed — 465 teaching minutes freed (25.1% of teaching, 12.9% of the plan).**
- Cut only what is: never asked 2022–26 + not needed to solve any question + not foundational. Verified edge-by-edge in a dependency map (continuity/Bernoulli → venturi; Manning → sewers+channels; Stokes → settling; CMFR → S1+S5+S6).
- **Zero marks sacrificed**: kept families still cover ≈ 22.6 of the cluster's ~23.4 marks/yr.
- The 465 freed minutes reinvested: +84 drill repetitions, practice share 48.6% → 60.6%, new deep-dives on the RISING membrane/ZLD topics.

### Score projection (honest)
| Milestone | Projected ES score |
|---|---|
| Month-1 water plan alone | 35–42 / 100 |
| + done Sec 2/3 (current base) | 48–55 |
| + Month-2 (Math + Air/Solid/Mgmt) | 78–85 |
| + Month-3 revision | 88–95 (topper band) |

- Biggest leak: Sec 1 Math (~12 marks, currently zero coverage) — that's Month-2.
- **The honest math**: the water cluster offers 20–28 marks/yr (avg 23.4). 22+ needs 93–99% accuracy on the kept families in a normal year. In a lean year (2024: 20 marks), 22 is impossible — target 18–19 and win the paper elsewhere.

---

## 4. Honest Gaps (not hidden)

- **Hydrology is the only sourceless area** — no shared playlist covers it; the plan uses 2 external study blocks + PYQ marathons. (Share a hydrology playlist → it flips to covered.)
- Sec 8/9, Sec 1 Math, air/solid/management = deliberately Month-2, not in-app yet.
- 3 of 55 learning objectives only partial (Hardy-Cross iterations, distribution layouts, UASB) — each with a documented 1-click restore path.
- **Measurement layer is partial (by honest audit):** every answer already persists (correct/wrong + timestamp + weak-concept tracking) and sprints capture per-question durations in-session — but full analytics (sprint report cards, pacing vs exam benchmark, time-vs-demand "is my time justified?" audit, weak-topic ranking, auto-generated improvement strategy) is fully specified in `SOUL.md` §8 and is the active next build.

---

## 5. Bottom Line

The app isn't a notes app — it's a **decision system**: every topic carries its PYQ evidence, every cut carries its risk rating, every day carries its exact minutes, and every view answers one question — *does this get me to 22+/25?*