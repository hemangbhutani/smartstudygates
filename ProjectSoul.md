# ProjectSoul — General Template: Adaptive Score-Maximizer Study App

A reusable template for building apps of this kind: evidence-driven, adaptive, target-score study systems. Subject-agnostic — every concrete detail below is an **example from the reference build (see worklog.md)**; replace with your exam's equivalents.

**Share as a pair:** this file (the method) + `worklog.md` (the reference build's full audit trail — every decision, every correction, every verification). The agent needs both plus §13's inputs.

---

## 1. Philosophy

- This is NOT a notes app — it is a **decision system**. Question it always answers: *what is the minimum effective path to the target score?*
- Coverage is never the goal — **marks are**. (Example: user stated "22+ of 25 in this section", not "finish the syllabus" — that goal drove everything, including dropping 25% of teaching.)
- Every study minute must be justifiable with evidence from past papers.
- The app must be honest when the target is mathematically unreachable — and redirect instead of pretending.
- Notes, flashcards, flowcards, sprints are execution tools — not the product. The product is score improvement.

## 2. Personal (the learner's constitution)

Encode the user's stated personal rules as first-class principles — these override generic best practice:

| Rule (example from reference build) | How it shaped the app |
|---|---|
| "My aim is not 100% syllabus — I only want 22+/25 in this section" | Triage view: 24 topics cut, 465 min freed — coverage sacrificed for accuracy |
| "Every minute utilised fully, doing something really making sense" | Minute-perfect plan; every block tied to a kept-family mark |
| "Removing topics I will never need — never asked, never needed for solving any question, not even foundational" | The 4-condition cut test (§5) |
| "Notes = learning objectives + PYQ patterns, nothing more" | No encyclopedic padding; LO banner tops every topic |
| "Practice must be ≥50% but teaching not too high" | 60.6% practice / 39.4% teach split, enforced by script |
| Declared weaknesses (e.g. "SI units, formulas, numericals") | Sprint engine weights them into every session |

**Rule: ask the user for their personal rules at kickoff; write them into the app as data, not prose. When the user restates a principle mid-build, re-audit the whole plan against it.**

## 3. How to Think (the pipeline — strict order, no phase before its artifact)

1. **GROUND** — extract syllabus, learning objectives, every past paper + answer keys
2. **CLASSIFY** — tag every question: year, topic family, marks, format (MCQ/MSQ/NAT), numerical/conceptual, difficulty. *Example: 275 questions across 5 papers, pooled into 13 topic families*
3. **WEIGH** — marks/yr per family → rising / stable / fading / never-asked. *Example: membranes = 0 marks until 2025, then 5 in two years → RISING → gets the plan's deepest new block*
4. **MAP** — dependency graph: foundational engines vs leaves. *Example: Stokes law → settling tank + cyclone; the reactor engine pays in 3 sections — never cut*
5. **TRIAGE** — §5 rules; quantify freed minutes and reinvestment
6. **PROJECT** — accuracy ladder to target; lean-year check. *Example: cluster offers 20–28 marks/yr; 22+ needs 93–99% accuracy; in a 20-mark year 22 is impossible → fallback target stated*
7. **PLAN** — §6 rules; minute-perfect, script-verified
8. **ADAPT** — runtime: measured events → analytics → next sprint (§7–8)

**Thinking patterns to apply throughout:**
- **Pooled evidence beats year-by-year** — a family's 5-year pooled marks tell the truth; single years lie
- **Check worked solutions, not topic labels** — a topic "needed to solve" a question may not appear in the question's label
- **Trends are format-shaped too** — not just which topics rise, but which question types (e.g. match-the-following surge)
- **Reverse every claim once** — "this family earns 1–2 marks/yr" was once wrong by 100% (actual: zero); re-derive from raw papers before locking
- **Quantify what 1% buys** — e.g. each 1% accuracy ≈ +0.23 marks: turns carelessness into a countable price

## 4. Mastery Zones

| Zone | Standard | Who |
|---|---|---|
| Recognize | "Seen it, can eliminate one option" | Cut + slimmed families |
| Solve | Produce the answer, any speed | Kept families |
| Speed | Produce inside exam benchmark | Top-demand families |

## 5. Triage

**CUT only if ALL four:** zero PYQs in 3+ recent papers · not needed to solve any asked question · no dependents · not new in syllabus.
**SLIM** to recognition if fading (skim @2×, 1 flashcard, 0 drills). **DEEPEN** if rising (new block + dedicated drills). **KEEP** if every-year or foundational. **Reinvest** all freed minutes into drills on kept families.
Every triage row carries 5 fields: years evidence · risk rating · restore path · minutes freed · family demand.
*Example row: "Unit hydrograph — asked 2022–23, absent since → SLIM to recognition; freed 20 min → +4 drill reps on wells."*

## 6. Planning

- Fixed daily grid; blocks typed (lecture / drill / solve-along / test / review / skim) each with resource ref + watch-rate + minutes. *Example: 30 days × exactly 120 min, script-verified*
- Watch-rate by video type: numericals slower, descriptive faster, recognition @2×, tests @1.0×
- Practice buckets = practicing + testing + revising; only lectures count as teaching
- Linear order, prerequisites first (e.g. fluid mechanics → hydrology → treatment chain)
- Test ladder with pass lines: chapter → sectional → final mock (fail = remediation, not forward)
- Consolidation drill pass before each sectional; format surges get blitz blocks
- The app always names the single next action — the learner executes, never re-decides

## 7. Measurement

Instrument every answerable view from day one — retro-measurement is impossible:
```
questionAnswered { questionId, topicId, familyId, format, difficulty, marks,
                   shownAt, answeredAt, durationMs, correct }
sprintSession { sprintId, startedAt, endedAt, plannedSec, actualSec, goalMet, tierMix }
studySession  { topicId, mode, startedAt, endedAt }
mockResult    { mockId, perQuestion[], score, passLine }
```
Raw events stored locally, never pre-aggregated. Analytics (build order):
1. **Sprint report card** — accuracy vs goal, per-question timeline, slowest-3 / rushed-wrong / mastered-fast, wrong-reason tags (concept gap / slip / misread / time / guess)
2. **Pacing** — sec/question vs exam benchmark; time sinks (>1.5×), rushed wrongs (<0.5× + wrong)
3. **Time-vs-demand audit** — the killer panel: demand × invested minutes × accuracy → **underinvested** (invest now) / **learning gap** (change method, not hours) / **overinvested** (time not justified — redirect) / maintained (spaced review)
4. **Weak ranking** — (1−accuracy) × demand × recency × repeat-wrongs; weak-and-cheap → recognition or cut
5. **Strategy generator** — ROI-ranked prescriptions (projected marks ÷ minutes); top action always named
6. **Self-correcting projection** — measured accuracy replaces assumed, weekly; Readiness % = Σ(demand × measured accuracy) replaces "syllabus %"

## 8. Sprint Engine

Fixed time-box. Mix = weightage tiers × weak concepts × recent mistakes × personal weaknesses. Repeat-blocking (never re-serve a solved question). Adaptive difficulty. Goal ladder: daily goal → weekly mock → sectional → final, pass-line gated. Every sprint ends with the report card (§7.1).

## 9. App Kit

Single route, view-switching; local persistence, no login; dark mode; mobile; shortcuts; exports (PDF/Anki/CSV).
Views: Dashboard (today + tomorrow) · Sprint · Notes (LO banner + embedded PYQs + diagrams + examples) · Short Notes (7 cards/topic, 30–60 words, one concept) · Flowcharts · Question Bank (unified sources, filterable) · PYQ Bank (answer-verified) · Mocks · Flashcards (spaced repetition) · Formulas · Numerical lab · Plan (minute blocks + checkoffs) · Resource compare (verdict per resource: backbone / depth-addon / re-pass / skip) · Score projection · Cut list · Analytics.

## 10. Build Order

1. Worklog — task ID, work log, stage summary per unit of work (§11)
2. Analysis as typed data files before any UI
3. Content via parallel subagents; verify counts + types after each batch
4. Instrumentation ships with the first playable view
5. Browser verification after every view — renders, interactions, console, mobile; "it compiles" is never done
6. Recurring autonomous QA loop (agent browser-tests, fixes, extends every 15 min)

## 11. Using worklog.md (companion file)

The worklog is the reference build's full audit trail. Mine it for:
- **Decision precedents** — how each principle in this file was applied and with what numbers
- **Correction patterns** — what the build got wrong first and how it was caught (e.g. first syllabus audit missed 26 topics; a "1–2 marks/yr" family was actually zero; a "stable" family was rising)
- **Verification discipline** — scripted counts, answer-key cross-checks, browser QA results
- **Feature evolution** — what was built in what order and why

When building: maintain your own worklog in the same format. When stuck on a judgment call: search the worklog for the analogous decision first.

## 12. Honesty Contract

- Coverage ≠ mastery — state both, separately
- Lean-year fallback pre-computed and visible
- Gaps (sourceless topics, partial objectives) visible in the UI, never buried
- Weakness = measured low accuracy × high demand — never feelings
- Audit the audit — re-verify completeness claims against raw sources
- Cross-check every answer against official keys; log corrections loudly

## 13. Input Contract

| Input | Example |
|---|---|
| Goal | exam + section + target score |
| Papers | 4–6 past years + answer keys |
| Docs | syllabus + learning objectives |
| Resources | the learner's actual playlists / books / courses |
| Constraints | hours/day, days available, exam date |
| Personal rules | §2 — ask explicitly at kickoff |

Missing pieces become flagged gaps, never blockers.
