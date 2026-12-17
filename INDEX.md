# INDEX — Upload Files & Workspace Map

**Purpose:** One reference file naming EVERY upload the user shared and what it is for, plus a map of the workspace the app is built from. Read this before touching content — provenance matters (GATE ES 2027 project).

**Hierarchy used throughout the app:** CLUSTER >> BLOCK >> TOPIC >> SUBTOPIC
- e.g. GA + Maths cluster >> GA / Linear Algebra / Calculus / ODE / Probability / Numerical Methods blocks >> System of Linear Equations, Matrices & Determinants, Eigenvalues & Eigenvectors, Puzzles… topics >> subtopics.

---

## PART 1 — UPLOAD FILES (`/home/z/my-project/upload/`)

### A. Official syllabus + GATE ES papers (PYQ sources)

| File | Role |
|---|---|
| `ES_GATE2027_Syllabus.pdf` | Official GATE 2027 ES syllabus (IIT Madras), Sections 1-9. Fully extracted into `src/lib/data/staged/syllabus.ts` (the syllabus gate every stage item passes). |
| `folder/49fb13b4/ES_GATE2027_Syllabus2.pdf` | Duplicate of the ES syllabus. |
| `folder/8f327dd4/GA_GATE2027_Syllabus.pdf` | Official GA syllabus (verbal/numerical aptitude) — basis of the GA track. |
| `folder/373acc71/CE_GATE2027_Syllabus.pdf` | CE syllabus (reference for the env-engg overlap; ES borrows CE's FM/hydro/water-treatment topics). |
| `GATE Environmental Science and Engineering 2021.pdf` (also `2022.pdf`, `2023.pdf`, `2024 Shift 1.pdf`, `2025 Shift 1.pdf`, `2026 Shift 1.pdf`) | The 6 official ES papers (2021 image-based, needed OCR). → 70 PYQs extracted into `src/lib/data/pyq.ts`; trend tagging into `pyq-library.ts`. Duplicated in `folder/2bb59abb/` (2026) and `folder/9a42204f/` (2025). |

### B. The 3 Examon exam-notes PDFs ("the exam notes shared in 3 separate files")

| File | Role |
|---|---|
| `ilovepdf_merged (1)_compressed.pdf` (~44 MB) | **ExamonEducation · by NinjaSir · Environmental Engineering class slides** — water supply sources & conveyances (infiltration galleries, springs, open wells, tube wells), minor treatment methods, distribution. |
| `ilovepdf_merged (2).pdf` (551 pp, 52 MB) | **Eraxion/Examon Tutorial slides** — Environmental Engineering / water supply & treatment series (treatment units, activated carbon, etc.). |
| `ilovepdf_merged (3).pdf` (347 pp, 34 MB) | **Examon Education · NinjaSir** — Raw water quality parameters (physical/chemical/biological), water quality estimation. |

These three are the merged "Examon notes" referenced by the lecture-source chat: they already cover Section 2 (quality) + the front half of Section 5 (coag-floc → disinfection) — which is why NPTEL L2-15 are triaged skip/on-demand. Cited in-app as the violet `src: merged notes · pp. X-Y` badges via `staged/syllabus.ts → sourcesForTopic()`.

### C. Learning objectives + course guides

| File | Role |
|---|---|
| `EMBLO.pdf` (6.9 MB) | **GATE ES learning objectives — Environmental Microbiology (Section 3)**: 5 modules × 6 LOs. Fully extracted into `src/lib/data/learning-objectives.ts` (30 LOs with topicIds, PYQ patterns, formulas); coverage tracker in `lo-coverage.ts`; banner in `components/notes/learning-objectives-banner.tsx`. |
| `DOC-20261018-WA0000.pdf` (34 pp, 50 MB) | **"GATE ES: The Definitive Guide"** — per-chapter learning-objective pages for MULTIPLE chapters (Unit 1 Environmental Chemistry, Microbiology chapters, Environmental Management…). This is the "learning objectives for ALL chapters" PDF. Rendered pages cached in `pdf-samples/doc-*.png` (34 pages) — the all-chapter LO source of record. |
| `105107173.pdf` (2 pp) | NPTEL course prospectus — **"Applied Environmental Microbiology", Prof. Gargi Singh, IIT Roorkee** (the S3 microbiology NPTEL track outline). |

### D. Lecture-source chat exports (Water Engineering cluster)

| File | Role |
|---|---|
| `CHAT.PDF` (11 pp, A3, image-only) | **The Water Engineering cluster lecture source** (Claude chat export, Nov 2026). Contains: (1) NPTEL "Water & Wastewater Engineering" 40-lecture playlist with per-lecture triage — 16 NOTES lectures (L17, L20-24, L26-31, L34, L37-39), 7 watch-only (L16, L25, L32-33, L35-36, L40), 17 skip (L1-15 minus on-demand, L18-19 = S3 track); (2) FM Maha-Revision one-shot (~11 h) that REPLACES the GATE Wallah FM playlist; (3) 2 Open Channel Flow videos (GATE 2027) closing the channel-hydraulics gap (surge/celerity segment out of syllabus); (4) coverage verdicts — hydrology D8-D12 untouched by playlists (app notes = source), Section-5 gap topics (oxygen sag, eutrophication, CETP, ZLD, desalination, tertiary treatment), PYQ-attempt estimates (playlists ~55-60% → +Examon ~75-85% → +supplementary notes 90%+). **Fully integrated into `src/lib/data/staged/lecture-source.ts`** and rendered as the "Lecture source" panel on every Theory + Examples stage. |
| `Cloud _ Z.ai - Advanced AI Chatbot & Agent powered by GLM-5.3-Flash.html` | Saved Z.ai chat page (a GLM chat export — historical context only, not integrated). |

### E. Pasted-content transcripts (`Pasted Content_*.txt`)

Hindi/English YouTube lecture transcripts pasted in previous sessions (two faculty):

| File (timestamp) | Role |
|---|---|
| `_1792046057192.txt` (2611 ln) | **Amit (UGC NET Environmental Sciences, "UGC NET AR 247" channel)** — full lecture transcript. |
| `_1792048786884 / _1792048836498 / _1792048946018 / _1792048988908.txt` | More Amit / UGC-NET-ES lecture transcripts (same series). |
| `_1792047427156.txt` | **Jyoti Bala (Unacademy, Paper 2 EVS)** — Unit 2 Environmental Chemistry numericals. |
| `_1792047476336.txt` | Jyoti Bala — Lecture 11, Unit 3 revision. |
| `_1792047549925.txt` | Jyoti Bala — Top 50 MCQs Air Pollution. |
| `_1792047607565.txt` + `_1792047611313.txt` | Duplicates — Jyoti Bala Paper-2 EVS session. |
| `_1792048139471.txt` | Jyoti Bala — Unit 2 Env Chemistry PYQs 2020-2026 solved. |
| `_1792048236387.txt` | Jyoti Bala — Unacademy Paper-2 EVS one-shot series. |
| `_1792048291699.txt` | Jyoti Bala — Paper-2 EVS session. |
| `_1792048351040.txt` (3127 ln) | Jyoti Bala — **One-shot revision, Units 1-10** (the widest sweep). |
| `_1792048418766.txt` | Jyoti Bala — Paper-2 EVS second series start. |
| `_1792048639506.txt` | Jyoti Bala — live-session transcript. |
| `_1794213901758.txt` = `_1794220653205.txt` (identical, 2140 ln) | **English pedagogical framework: "Advanced Aquatic Chemistry & Water Quality Engineering — Stoichiometric & Kinetic Analysis"** — the authored deep-content brief behind the WQP Day-1 masterclass notes. |
| `_1794289404686.txt` (3163 ln) | Timestamped Hindi classroom lecture transcript (water quality series). |
| `_1794289408156.txt` (938 ln) | Timestamped Hindi lecture transcript (same series). |
| `YT TRANSCRIPTS.txt` (1.75 MB) | Batched YouTube transcripts (multi-video dump; source pool for `src/lib/data/transcripts/` — 120+ per-video transcript files keyed by YouTube ID, e.g. `m27ouF6xfZg.txt`). |

### F. `folder/<uuid>/` — topic-wise PYQ banks (with answer keys)

CE env-engg banks (the Water-cluster PYQ drill library — most mapped into `src/lib/data/pyq-library.ts`):
Properties of Fluids · Fluid Statics · Fluid Pressure & Measurement · Hydrostatic Forces · Fluid Dynamics · Laminar Flow · Flow Through Pipes · Open Channel Flow · Boundary Layer Theory · Drag & Lift · Dimensional Analysis · Hydraulic Machines · Precipitation & Frequency of Rainfall Data · Evaporation & Transpiration · Infiltration · Hydrograph · Flood Estimation & Flood Routing · Well Hydraulics & River Gauging · Water Demand · Sources & Conveyances of Water · Quality Control of Water · Treatment of Water · Waste Water Characteristics · Sewage System & Sewer Appurtenances · Treatment of Sewage · Disposal of Sewage Effluent · Air Pollution · Noise Pollution · Solid Waste Management.

Maths banks (CE/EE/ME/ECE/CSE, +392 Qs → the "emath" drill cluster in `pyq-library.ts`): Linear Algebra ×5 · Calculus ×5 · Differential Equations ×5 · Probability & Statistics ×6 · Numerical Methods ×5 · Numerical Ability · Verbal Ability · Logical Reasoning.

GA full CE papers (Set-1/Set-2 pairs, some UUID-named):
`CE1.pdf` + `CE_1.pdf` (Set 1, 36-43 pp) · `CE2.pdf` + `CE_2.pdf` (Set 2, 37-42 pp) · `20c5137d-…pdf` (2022 CE Set-2) · `4dbc1fbe-…pdf` (2022 CE Set-1) · `7695d4fb-…pdf` (CE Set 2) · `cbec1e6b-…pdf` (CE Set 1).

---

## PART 2 — WORKSPACE MAP (`/home/z/my-project/src/`, what "I" built)

### Routing & shell
- `src/app/page.tsx` — **the single `/` route**; all views are internal-state switches (`view` ids in `src/lib/types.ts`).
- `src/components/layout/header.tsx`, `sidebar.tsx` — sticky shell, nav, command palette (`components/command-palette.tsx`), keyboard shortcuts (`hooks/use-keyboard-shortcuts.ts`).

### Core views (major files)
| View | File | Role |
|---|---|---|
| Master/Subject dashboard | `views/super-dashboard-view.tsx`, `views/subject-track-view.tsx` | Today's 3-track board; "Open detailed session" → session_detail. |
| **Staged session detail** | `views/session-detail-view.tsx` | THE merged 5-stage engine UI: Theory+Examples (topic-wise WQP cards + hierarchy strip + lecture-source panel) → PYQ → NYQ → Sprint (timed, auto-scored) → Analysis. |
| Day session (WQP pattern) | `views/day-session-view.tsx` | Day-2-style interactive board, 3-reveal example cards, fires the durable `/api/events` analytics contract. |
| Water 20-day planner | `views/water-planner-view.tsx` | D1-D20 board across the 5 blocks. |
| PYQ library / bank / solver | `views/pyq-library-view.tsx`, `views/pyq-bank-view.tsx` etc. | 39 banks, 702+ Qs incl. the emath cluster. |
| Notes / LO banner | `views/notes-view.tsx`, `components/notes/*` | Section 2+3 module notes (NoteBlock renderer `notes-content.tsx`). |
| Others | dashboard, calendar, journey, foundation-plan, performance-history, review-session, study-planner, quiz/mock/custom-quiz, analysis, score-projection… | Supporting surfaces. |

### Data layer (the heart)
| File(s) | Role |
|---|---|
| `lib/data/super-tracks.ts` | 3-track plan, 20-day water map (blockId/focus/subtopics), GA+Maths lanes, add-on bites, `buildTodayPlan(day, doneDays)`. |
| `lib/data/staged/engine.ts` | **buildStagedSession** — the universal 5-stage builder (merged Theory+Examples w/ topic-wise alignment, hierarchy, lectures; PYQ; NYQ; Sprint; Analysis). `defaultTimeBox()` pace model. |
| `lib/data/staged/types.ts` | StagedNoteSection (topic + NoteBlock deep dive) / StagedExample (sectionId-linked, WQP 3-reveal) / StagedQuestion contracts. |
| `lib/data/staged/lecture-source.ts` | **The CHAT.PDF lecture map**: NPTEL 40L triage, FM one-shot, OCF pair, app-notes refs; `lectureRefsForDay()`, `waterBlockLabel()`, WATER_CLUSTER blocks. |
| `lib/data/staged/water-days-*.ts` | **All 20 days deep** (5 blocks × per-day files, ~600-1400 lines each): fm (D2 base + d3-d7), hydro (d8/d9/d10/d11/d12), ws (d13-d16), ww (d17-d20). D7 §8 = Open Channel Flow + jump section. |
| `lib/data/staged/maths-lanes.ts`, `ga-kinds.ts` | GA+Maths lanes (LA/DE/PS/NM/CAL) + GA kinds (numerical/logical/verbal) with speedTag/timeBoxSec. |
| `lib/data/staged/addon-bites-a/b.ts`, `maint-notes.ts` | S8/S9 foundation bites + S2/S3 hold notes (env-alignment tags). |
| `lib/data/staged/syllabus.ts` | Official syllabus checker (`checkSyllabus`) + Examon page-range source citations (`sourcesForTopic`). |
| `lib/data/staged/ga-artifacts.ts` | Formula/trap sheets (math, env), GA artifacts. |
| `lib/data/detailed-session.ts` | DetailedSession/Stage/Item + StageHierarchy/StageLectureRef types. |
| `lib/data/learning-objectives.ts`, `lo-coverage.ts` | EMBLO's 30 microbiology LOs + coverage. |
| `lib/data/gate-es/topic-lo-meta.ts` | Rich GATE-metadata LOs (type/pyqPattern/formulas/pyqYears) for **35 topics / 187 LOs** — full FM block (10) + full water cluster (25: Hydrology/Groundwater/Global water/WQ/WT/WW/Kinetics); renders on Topic Dashboard Briefing via `hasRichLOs()`. |
| `lib/data/pyq-library.ts`, `pyq.ts`, `examples-nyq.ts` | Bank arrangement, 70 ES PYQs, examples/NYQ pools. |
| `lib/data/chemistry/`, `microbiology/` | Section 2 (24 topics, 695 blocks) + Section 3 (39 topics, 1065 blocks) full notes. |
| `lib/data/transcripts/` | 120+ YouTube transcripts keyed by video id. |

### State, DB, API, docs
- `src/store/notes-store.ts` — Zustand (persist **v4**): navigation, progress, `superSessionAnswers` (StagedSprintAnswer), pyq-bank status.
- `prisma/` + `src/lib/db.ts` — SQLite; `QuestionEvent` durable analytics. `POST /api/events` (route in `src/app/api/`).
- `agent-ctx/` — design docs: `4-wqp-day-session.md` (gold standard), `6-super-pp-master-outline.md`, `7-day-session-ritual.md`.
- `worklog.md` — session-by-session work history (source for MEMORY.md).
- `scripts/verify-days.ts`, `scripts/verify-stage.ts` — content-pipeline sanity checks (all 20 days + built stages).

### The Smart Study standalone app (`/?app=ratta` — the min-topic strategy shell)
A full second application inside the same `/` route, self-contained (own header/sidebar/footer shell, own localStorage store `ratta-app-progress-v1`, zero main-app store imports; UI brand "SMART STUDY"):

| Piece | File(s) | Role |
|---|---|---|
| Shell + router | `components/views/ratta/ratta-shell.tsx`, `ratta-nav.ts` | Own view system (31 views: core strategy views + 16 mirrors of main-app features). Entered via the main dashboard's SMART STUDY button or `?app=ratta`. |
| Curriculum | `lib/data/smart-study.ts` | The 26-chapter selected-topic curriculum (Sec 2–9), 6-paper marks table (2021–2026), topic hit-list, 61–66 target math + 3-level scenario ladder (lean/smart/widened). |
| Deep notes | `lib/data/smart-deep-notes.ts` | Topic-wise deep sections (§1–§4 per chapter) behind every chapter — the detailed-notes layer. |
| Questions | `lib/data/smart-questions.ts` | PYQ-pattern + NYQ + sprint pools per chapter/track. |
| Staged plan | `lib/data/smart-study-plan.ts` + `views/ratta/smart-plan.tsx` | The 28-day board: W1–W4 weekly goals, daily goal for every day, T1-drill/T2-subject/T3-boost sessions, all running the **16-stage flow** (briefing → prime → warm-up → notes → theory → examples → visual → mnemonic → revision → practice → test → analysis → gap-fix → interleave → teach-back → debrief). College-eve/college-day day types; **test ladder = 11 graded checkpoints before the D28 grand mock** (flash micros D2/D9/D13/D19 + micros D4/D11/D17 + week-exits D7/D14/D21 + mixed D24). planStages keys migrate on load (`LEGACY_STAGE_MAP` + `migrateTo16Stages`). |
| Session runner | `views/ratta/smart-session-runner.tsx` | The **16-stage flow**: 1 Briefing (mission + enforced test time) → 2 **Prime** (cold pre-test, “wrong answers are the point”) → 3 Warm-up → 4 Notes (read-paced badge) → 5 Theory (formula kit or rote fact kit) → 6 Examples (bootcamp) → 7 **Visual** (structure map from deep-note skeleton + mnemonic map key, traced from memory) → 8 **Mnemonic** (anchors + trap sheet, recited cold) → 9 Revision (cover→recall→reveal) → 10 Practice (PYQ+NYQ mixed, reveal working) → 11 Test (timed, auto-scored, **GATE-equivalent marks with −1/3 MCQ negative marking**) → 12 Analysis (LOCKED/WARM/COLD verdicts) → 13 Gap-fix (fix loop) → 14 **Interleave** (older chapters only, 3/6/9 back) → 15 **Teach-back** (Feynman close, confident/shaky self-grade) → 16 Debrief. NAT tolerance max(0.1, 2%). Progress persisted to planStages; quizLog entries carry `chapters` for analytics. |
| Smart Notes view | `views/ratta/smart-notes.tsx` | Chapter list w/ core facts + deep-dive §sections, section/type filters. |
| Analytics Hub | `views/ratta/smart-analytics.tsx` (+ `smart-deep-analytics.tsx`, `smart-optimizer-view.tsx`, `lib/data/smart-optimizer.ts`) | 3 tabs: **Papers** (60+ math + section-marks heat table), **Progress** (deep analytics from planStages+quizLog: plan ladder, 16-stage funnel, accuracy trend, 7/14/30-day windows, chapter accuracy, marks projection vs 61–66, **targeted chapter drill** — crosshair per chapter row + "Drill the weak chapters" CTA), **Optimizer** (least-effort max-marks combination: core-rote 14 ch covered FULLY + plug-bank 9 ch 1–2-formula + stretch 1; marks-per-hour ranking of all 26 chapters; efficiency frontier; section coverage; refusal list; hours reconciliation vs the staged board). |
| Targeted chapter drill | `views/ratta/smart-chapter-drill.tsx` | **The F-202 closure**: drills the exact weak chapters in place from the Deep Analytics view — every banked PYQ+NYQ for the target chapters, one at a time with instant verdict + working reveal, GATE grading (−marks/3 wrong MCQ, NAT tolerance max(0.1, 2%)), per-question timing, per-chapter + missed-topics summary with LOCKED/WARM/COLD verdicts; logs via `logQuiz(c, t, chapterIds)` so the chapter-accuracy panel updates the moment the drill ends. |
| PYP Analytics Lab | `views/ratta/smart-pyp-lab.tsx` + `lib/data/smart-pyp-analytics.ts` | **256 computed series** on the 6 shared papers: 9 sections × 12 cuts + 17 cross-paper + 13 format + 9 topic-hit + 5 psych/risk + **26 chapters × 4 chapter-grain series (pay-rate · m/study-hour · memory-load/decay · asking pattern)** — 8 personas × 9 angles, persona×angle filters, pure-CSS mini bar charts. |
| Audit system | `audit/vlm-audit.ts`, `audit/consolidate.ts`, `audit/findings.ts`, `audit/shots/` + `audit/shots-smart/`, `views/persona-lab-view.tsx`, `lib/data/audit/persona-matrix.ts` | Multi-entity multi-persona QA: S1–S10 covered the main app; S11 the Smart Study app; **S12 (Dec 2) ran the never-used entities — 2 Instructor + 3 new Teacher personas × 6 screens → 15 findings (14 fixed, 1 wontfix)**. Teacher entity + 3 personas added to the matrix. 208 findings total in the Persona Lab ledger. S13 (Dec 3, the 16-stage upgrade) self-verified in-browser (`audit/shots-smart/s13-*.png`). **S14 (Dec 3) closed the last three open findings — F-192/F-193/F-202** (`audit/shots-smart/s14-*.png`). |

**See `MEMORY.md` for current working state, constraints and next steps.**