# SOUL — The Adaptive Score-Maximizer App

> **How to use this file:** Give it to any capable coding agent, together with (1) your goal, (2) your resources, (3) your constraints — see the Input Contract in §6. The agent then generates the thinking and the app. No subject knowledge is baked in below; it is the distilled methodology, portable to any exam, any subject, any target.

---

## 0. The Soul (one paragraph)

This is NOT a notes app. It is a **decision system** that converts an exam's history (past papers), its official documents (syllabus + learning objectives), and the learner's actual resources (playlists / books / courses) into one answer: **what is the minimum effective path to the target score?** Notes, flashcards, flowcharts, and sprints exist only to execute that path. Coverage is never the goal — **marks are**. The app must be able to justify every minute of study with evidence, must measure every question you answer, and must be honest when the target is mathematically unreachable.

---

## 1. Non-Negotiable Principles

1. **Target-driven, not coverage-driven.** The user states a score (e.g. "22+ of 25 in this section"). 100% syllabus is never assumed, never the goal.
2. **Evidence over opinion.** Every claim about a topic carries receipts: which years it was asked, how many marks, what format. No "this feels important."
3. **Practice-first.** ≥50% of all study minutes are practice (drills, solving, testing, revising combined) — ideally 60%+. Teaching minutes are a cost, practice minutes are the product.
4. **Never cut foundations.** A dependency graph protects anything that other topics (or other exam sections) need.
5. **Never cut rising topics.** Asked in the most recent 1–2 papers = protected, deepen instead.
6. **Honesty always.** No fake completion percentages, no hidden gaps. If the target is impossible in a bad year, the app says so and redirects.
7. **Every cut is reversible.** Each dropped topic documents its restore path (which resource, which lectures, how many minutes).
8. **Every minute accounted.** Plans are minute-perfect (e.g. exactly 120 min/day). Never "study hydraulics" — always "Lecture P1#17 @1.5× (37 min) + drill ×10 (35 min)…"
9. **Adaptive from real mistakes.** The engine consumes actual wrong answers and measured times, not self-reported confidence.
10. **Shared resources only.** The plan uses what the learner actually shared. Agent-discovered sources may be flagged as options, never silently inserted.
11. **Measure everything, decide from data.** Every question answered is instrumented (timestamp + duration + correctness). An unmeasured sprint never happened — and you cannot retro-measure a sprint you didn't record. Instrument from minute one.
12. **Every metric must trigger a decision.** No vanity dashboards: if a number cannot change what the learner does next, it doesn't ship.

---

## 2. The Thinking Pipeline (run in this exact order)

| Phase | Name | What happens | Output artifact |
|---|---|---|---|
| 1 | **GROUND** | Extract official syllabus, learning objectives, and every past paper (5–6 years ideally, with answer keys) | Raw extraction files |
| 2 | **CLASSIFY** | Every question tagged: year, topic family, marks, format (MCQ/MSQ/NAT…), numerical vs conceptual, difficulty | Classified question inventory |
| 3 | **WEIGH** | Per topic-family: marks per year, frequency, trend → **rising / stable / fading / never-asked** | Weightage + trends table |
| 4 | **MAP** | Dependency graph between topics: which topics are engines (others depend on them) vs leaves | Edges: foundation → dependents |
| 5 | **TRIAGE** | Apply the cut/keep/slim/deepen rules (§5) to the whole syllabus. Quantify freed minutes | Cut list + keep core + freed-minute ledger |
| 6 | **PROJECT** | Honest score math: accuracy ladder to target, lean-year check, scenario ladder from current state | Score projection data |
| 7 | **PLAN** | Minute-perfect linear plan (day × blocks), timed tests with pass lines, practice floor enforced | Day-by-day plan data |
| 8 | **ADAPT** | Runtime engine: measured answers + times → weak-concept tracking → sprint generation → analytics (§8) | Adaptive engine + measurement layer |

**Hard rule:** no phase may begin before the previous phase's artifact exists. Analysis first, plan second, app third. The loop closes: Phase 8's measured accuracy replaces Phase 6's assumed accuracy (§8.5).

---

## 3. The Honesty Contract

- **Coverage vs mastery stated separately.** "We covered 61% at full depth *by design* — the plan optimizes accuracy on kept families, not coverage."
- **Lean-year math.** Compute marks available per year from real papers (min/avg/max). If the target exceeds the best year's available marks, say it plainly and give the fallback target.
- **Gaps section is mandatory.** Every sourceless area, every partial objective, every skipped topic — listed in the UI, not buried.
- **Restore paths.** Every cut/skip shows how to bring it back (resource ref + minutes), because "cut" means "deprioritized," not "deleted."
- **Trend claims dated.** "Fading" means asked in X–Y, absent since Y+1. "Rising" means asked only in the last 1–2 papers.
- **Weakness defined by data, not feelings.** A topic is weak when measured accuracy on it is low AND it carries marks. Hard-but-never-asked is not weak — it's droppable.

---

## 4. Score Math (the projection model)

1. **Supply**: from classified papers — marks/yr this cluster offers (report min–avg–max).
2. **Accuracy ladder**: at N% accuracy on kept families → projected marks. Mark the rung where the target is hit.
3. **Scenario ladder**: current state → + each plan phase → final band. State the biggest leaks (highest-mark areas still uncovered).
4. **The reinvestment story**: freed triage minutes → drill repetitions on kept families → that is what buys the accuracy rung. Practice share % before → after.
5. **Self-correction**: once measured data exists (§8), replace assumed accuracy with measured accuracy per family and re-render the ladder every week. The projection becomes a live forecast, not a static promise.

---

## 5. The Triage Rules (cut / slim / deepen / keep)

**CUT (release) only if ALL four hold:**
1. Zero PYQs across the last 3+ papers,
2. Not needed to solve any asked question (check worked solutions, not just topic labels),
3. No dependents in the dependency graph (not foundational),
4. Not newly added to the current syllabus edition.

**SLIM to recognition-level** if fading (asked 2+ years ago, absent since): skim at 2× speed, keep 1 flashcard, zero drills.

**DEEPEN** if rising (asked in the latest 1–2 papers): new study block + dedicated drills.

**KEEP full depth** if asked every year OR foundational.

**Reinvest** all freed minutes into drills on kept families (accuracy is the only path to the target).

---

## 6. Input Contract (what the user supplies)

| Input | Example |
|---|---|
| **Goal** | exam + section + target score ("22+/25 in water cluster of GATE ES 2027") |
| **Papers** | 5–6 past papers + official answer keys |
| **Official docs** | current syllabus PDF, learning-objectives PDF |
| **Resources** | the learner's actual playlists / courses / books (links or pasted lists) |
| **Constraints** | hours/day, total days, exam date |

With papers + docs + resources, the agent needs nothing else. Missing pieces become flagged gaps, not blockers.

---

## 7. The App — Architecture + Atomic Feature Inventory

**Architecture:** single-route web app (Next.js + TypeScript + Tailwind + shadcn/ui), internal view-switching, Zustand with localStorage persistence (progress survives reloads, no login, all data local/private), dark mode, full mobile support, sticky footer, keyboard shortcuts, exports (PDF/Anki/CSV/Excalidraw), command palette.

**Data-driven core:** every view renders from typed data files. The analysis artifacts (§2) ARE the app's data — the thinking is inspectable, not hidden in prose.

**Atomic feature inventory (every view → its atomic features):**

| View | Atomic features |
|---|---|
| **Dashboard** | today's results (accuracy, attempts, goal progress) · tomorrow's sprint plan (tier priorities) · streak & daily-goal · quick actions · weak-topic focus strip · study minutes today vs plan |
| **Daily Sprint** | time-bounded countdown (fixed min) · adaptive question mix (weightage tiers × weak concepts × recent mistakes) · repeat-blocking (never re-serve a known answer) · per-question duration capture · instant right/wrong reveal + explanation · confidence flag per answer · streak + goal write-back · celebration on goal met |
| **Notes** | learning-objective banner per topic · embedded real PYQs · interactive examples + predicted NYQs (click options / type NAT answers / reveal solutions) · diagrams/SVG charts · importance badges · formulas sidebar · quick points · TOC navigation · personal notes · read/done tracking · PDF export |
| **Short Notes** | 7 cards/topic · one concept per card (30–60 words) · category chips (fact/formula/numerical/pitfall/comparison) · search · random-card revision mode |
| **Flowcharts** | per-module concept-connection diagrams · per-unit relationship maps |
| **Question Bank** | unified multi-source questions · filters (source/format/difficulty/skill/marks/topic) · custom quiz builder · shuffle · results breakdown |
| **PYQ Bank** | real papers · year/format/marks filters · topic mapping · answer-verified explanations |
| **Mock Tests** | timed · section-wise · pass lines (e.g. 80%) · mock unlock gating by journey progress |
| **Flashcards** | spaced-repetition queue · self-rating · review-session flow |
| **Formulas** | search · topic filter · constant tables |
| **Numerical Lab** | worked step-by-step solutions · difficulty ladder · PYQ-patterned practice |
| **Study Plan** | minute-perfect day blocks · per-block checkoffs · teach/practice split bars · timed test events · weekly totals |
| **Resource Compare** | every shared playlist with verdict (backbone / depth-addon / re-pass / skip) · hour budgets · episode lists |
| **Score Projection** | marks supply · accuracy ladder · scenario ladder · leak list |
| **Cut List (Triage)** | cuts with evidence + risk + restore · keep core with marks/yr · reallocation minute ledger · dependency map · triage rules |
| **Analytics** | §8 below — sprint report cards, pacing, time-vs-demand audit, weak-topic ranking, improvement strategy, trends |

---

## 8. The Measurement & Analytics Layer

> This is the layer that makes the app *adaptive* rather than merely *organised*. Everything below is derived from two sources: (a) the static analysis (§2–§5) and (b) the measured event stream (§8.1). Nothing below requires self-reporting.

### 8.1 Instrumentation — the atomic event contract

Persist every event locally (no server, no login). Minimal schema:

```
questionAnswered {
  questionId, sprintId, topicId, familyId,
  format, difficulty, marks, source,
  shownAt (ms), answeredAt (ms), durationMs,   // the timestamp of EVERY question
  correct (bool), chosenAnswer, confidence? (low/mid/high)
}
sprintSession { sprintId, startedAt, endedAt, plannedSec, actualSec,
                goalMet (bool), questionIds[], tierMix }
studySession { topicId, mode (notes/shortnotes/flashcards/formulas), startedAt, endedAt }
mockResult { mockId, startedAt, endedAt, perQuestion[], score, passLine }
```

**Rules:** every question carries its own timestamp + duration; sessions are never aggregated before storage (raw events first, rollups computed in views); nothing is derivable later is discarded; retro-fitting instrumentation is impossible, so it ships in the first build.

### 8.2 The analytics catalog (each product = a panel/view)

**1. Sprint Report Card** — shown the moment a sprint ends:
- Accuracy vs goal · time budget used vs planned · questions attempted/skipped
- Per-question timeline: when each Q was answered, how long each took (bar strip)
- The slowest 3 questions (time sinks) · fastest-wrong (rushed) · fastest-right (mastered-speed)
- Every wrong tagged with a reason: concept gap / calculation slip / misread / time pressure / guess
- Delta vs previous sprints: accuracy trend, speed trend

**2. Pacing Analysis — where I give more time and less time:**
- Avg seconds/question vs the real exam benchmark (e.g. ~1.5 min per 1-mark, ~2.7 min per 2-mark)
- Time split by format (NAT vs MCQ vs MSQ), by difficulty, by topic family, by marks
- **Time sinks:** questions over 1.5× benchmark (where minutes bleed)
- **Rushed wrongs:** under 0.5× benchmark AND wrong (careless/speed issues)
- Within-sprint time curve: did you slow down mid-session (fatigue) or speed up late (panic)?

**3. Time-vs-Demand Audit — is my time justified?** (per topic family)
- `demandScore` = avg marks/yr × recency weight (from Phase 3)
- `investedMinutes` = study + practice minutes (from event stream)
- `measured accuracy` + `speed vs benchmark`
- Verdict quadrants:
  | | Low accuracy | High accuracy |
  |---|---|---|
  | **High demand, low time** | 🔴 **UNDERINVESTED** — invest now, highest ROI | 🟡 emerging — add drills to lock in |
  | **High demand, high time** | 🟠 **LEARNING GAP** — more hours won't fix; change method (worked examples → re-derive → drill) | 🟢 **MAINTAINED** — move to spaced review only |
  | **Low demand, low time** | ⚪ rightly ignored | ⚪ rightly ignored |
  | **Low demand, high time** | 🔵 **OVERINVESTED** — time NOT justified; cut/redirect minutes to 🔴 | 🔵 over-maintained — reduce |
- Per-family verdict sentence: "Wells: demand 3.2 marks/yr, invested 210 min, accuracy 58% → UNDERINVESTED — next 3 sprints weight +2."

**4. Weak-Topic Composite Ranking** — weak = f(low accuracy × high demand × recency × repeat-wrongs), never feelings:
- Attack list: weak AND expensive (high demand) → drill prescriptions
- Cheap-weak (low demand): recognition-level or cut — not worth hours
- Strong-but-slow: speed drills
- Strong-and-fast: mastered → spaced review schedule
- Repeat-offenders: same concept wrong across multiple sprints → mandatory re-teach block

**5. Improvement Strategy Generator** — the comprehensive strategy, ROI-ranked (every prescription carries projected mark impact + time cost):
- *Accuracy:* drill reps on weak-expensive families; method change for learning-gap families
- *Pacing:* target seconds/question per family; speed drills for strong-slow; anti-rush discipline for fast-wrong
- *Reallocation:* move N min/day from overinvested → underinvested (ties back to §5 triage — measured data now drives it)
- *Review scheduling:* forgetting-curve re-queue (right-long-ago → wrong-now = decay detected)
- *Format tactics:* NAT slow → numerical drills; MSQ weak → option-elimination practice
- Output order: sort prescriptions by (projected marks ÷ minutes) — the learner always sees the single highest-ROI action next

**6. Efficiency & ROI:**
- Marks-per-hour per family = (accuracy × demand) ÷ invested time — the honest ROI ranking
- Practice yield: drill minutes → accuracy delta per family (what practice actually worked?)
- Consistency: minutes/day vs plan, streak integrity, accuracy-by-hour (best study time)

**7. Speed–Accuracy Curve** — per family, scatter each question (duration vs correct):
- fast+right = mastery band · slow+right = fragile mastery · fast+wrong = carelessness · slow+wrong = concept gap. The band you sit in tells you which drill to do — speed drills vs re-teach vs discipline.

**8. Projection Self-Correction (§8.5 → §4.5):**
- Measured accuracy per kept family replaces assumed accuracy in the score ladder
- Confidence grows with answered-question volume (a family measured on 30 questions ≠ 3)
- Weekly re-render: the projection becomes a live forecast converging on truth

**9. Readiness %** — the honest replacement for "syllabus % complete":
- `readiness = Σ (kept-family demand × measured accuracy)` vs target — e.g. "18.7 of ~23.4 marks/yr commanded, 22 needs 94% on remaining weak families"

**10. Trends & Progress:**
- Rolling 7-day accuracy · per-family accuracy trend lines · mock progression toward pass lines · time-per-question trend (getting faster?) · daily goal completion calendar

### 8.3 The closed loop

```
measured events → analytics (8.2) → prescriptions (8.2.5) → next sprint's mix (ADAPT)
                          ↘ measured accuracy → score projection (4.5) → plan re-balance
                                      ↘ time-vs-demand verdicts → triage updates (5)
```

The app is never static: every sprint changes tomorrow's sprint, every week re-renders the projection, and overinvested families get trimmed by data instead of guilt.

---

## 9. Build Order (for the agent)

1. **Worklog** — start a `worklog.md`; append task ID, work log, stage summary after every unit of work. Never skip.
2. **Ground phase** — extract everything from user inputs into raw files.
3. **Analysis phases 2–6** — produce the classified inventory, trends, dependency graph, triage, projection as typed data files first.
4. **Content** — notes, short notes, flashcards, flowcharts, question banks (delegate parallel content-writing to subagents when possible; verify counts + types after each).
5. **Instrumentation** — ship the event contract (§8.1) with the first playable view. Never ship a question-answerable view that doesn't record `durationMs`.
6. **Views** — build each view against the data files; wire navigation + shortcuts.
7. **Analytics** — after ~1 week of measured events, ship §8.2 panels in priority order: Sprint Report Card → Pacing → Time-vs-Demand → Weak ranking → Strategy → Trends.
8. **Verify in a real browser** — every view renders, every interaction works, console clean, mobile width clean. Fix and re-verify. "It compiles" is never done.
9. **Recurring QA job** — schedule a 15-min agent review loop that tests via browser, fixes bugs, and proposes next features.

---

## 10. What "Done" Means

- Every minute in the plan maps to a kept-family mark.
- Every cut shows evidence + restore path; every keep shows marks/yr.
- The projection states the honest accuracy needed and the honest lean-year fallback — updated by *measured* accuracy as data accrues.
- Every question answered carries a timestamp + duration; every sprint ends with a report card.
- Every topic's time investment carries a justified/not-justified verdict backed by demand data.
- All gaps are visible in the UI.
- The app adapts: doing a sprint changes tomorrow's sprint, and the strategy list always names the single highest-ROI next action.

---

## 11. Reference Instantiation

For a filled example (GATE ES 2027, water cluster, 22+/25 target), see `PROJECT-SUMMARY.md` in the same repo — it shows this soul executed end-to-end: 275 questions classified, 24 topics cut (465 min freed), practice share pushed to 60.6%, 30-day minute-perfect plan, honest 93–99% accuracy ladder, lean-year fallback of 18–19/20. Measurement status there is stated honestly: per-answer correctness + timestamps are persisted, per-question durations are captured in-sprint; the full §8 analytics layer is specified and is the active build.
