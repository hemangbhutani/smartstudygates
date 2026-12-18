// ============================================================
// GATE ES 2027 · SMART STUDY — THE ATOMIC SYLLABUS TREE
// ------------------------------------------------------------
// The day-wise calendar + atomic tracker data model:
//
//   TRACK  (T1 GA+Maths · T2 Primary Sprint · T3 Add-on)
//     → CLUSTER   (Foundation · Water & Hydraulics · …)
//       → BLOCK    (S2 Chemistry · S3 Micro · S4 FM · …)
//         → CHAPTER (the 26 smart chapters, day-mapped D1–D24)
//           → TOPIC  (the chapter's smart topics)
//             → SUBTOPIC (atomic memory items — checkable)
//
// Subtopic ids: "at:{chapterId}:{factIdx}" — persisted via the
// ratta store's generic done-map (toggleDone) so the atomic
// tracker is the tracker: every atom is done / pending / later.
// T1 atoms: "at:t1:…" · T3 bites: "at:bite:{biteId}".
//
// Trim accounting (bottom of file): the FULL official syllabus
// universe (SYLLABUS_BLOCKS — 35 blocks / 189 topics) vs what the
// smart plan keeps (90 topics / 120 atoms) with the trimmed tail
// named per section.
// ============================================================

import { SMART_CURRICULUM } from "./smart-study";
import { SMART_PLAN_DAYS, SMART_TEST_LADDER } from "./smart-study-plan";
import { ADDON_BITES } from "./super-tracks";
import { SYLLABUS_BLOCKS } from "./staged/syllabus-blocks";

// ---------------- types ----------------

export type TreeTrackId = "t1" | "t2" | "t3";

export interface TreeSubtopic {
  /** persistent atom id — "at:wqp:0" | "at:t1:ga-num-0" | "at:bite:eia-intro" */
  id: string;
  /** the atomic thing to memorize / be able to do */
  label: string;
}

export interface TreeTopic {
  id: string;
  label: string;
  subtopics: TreeSubtopic[];
}

export interface TreeChapter {
  id: string;
  code: string;
  title: string;
  section: string; // "Sec 2" …
  /** plan day the chapter is the T2 subject (0 = not day-mapped) */
  day: number;
  /** T3 widening chapters carry their boost day instead */
  dayNote?: string;
  marks: string;
  hours: string;
  topics: TreeTopic[];
}

export interface TreeBlock {
  id: string;
  label: string;
  section: string;
  chapters: TreeChapter[];
}

export interface TreeCluster {
  id: string;
  label: string;
  tagline: string;
  blocks: TreeBlock[];
}

export interface TreeTrack {
  id: TreeTrackId;
  label: string;
  short: string;
  tagline: string;
  /** how its % is computed (shown in the UI) */
  basis: string;
  clusters: TreeCluster[];
}

// ---------------- chapter → day map ----------------

const subjectDay: Record<string, number> = {};
for (const d of SMART_PLAN_DAYS) {
  for (const s of d.sessions) {
    if (s.track === "subject" && s.chapterIds?.[0]) {
      subjectDay[s.chapterIds[0]] = d.day;
    }
    if (s.track === "boost" && s.chapterIds?.[0]) {
      // T3 widening boosts: wqp-extra D3 · pop-forecast D10
      subjectDay[s.chapterIds[0]] ??= d.day;
    }
  }
}

// ---------------- T2: build from SMART_CURRICULUM ----------------

function chapterNode(id: string, dayNote?: string): TreeChapter {
  const c = SMART_CURRICULUM.find((x) => x.id === id);
  if (!c) throw new Error(`unknown chapter ${id}`);
  // topics: one per curriculum topic; subtopics = the chapter's
  // atomic facts distributed round-robin across its topics.
  const topics: TreeTopic[] = c.topics.map((t, ti) => ({
    id: `${id}-t${ti + 1}`,
    label: t,
    subtopics: [],
  }));
  c.facts.forEach((f, fi) => {
    const ti = fi % topics.length;
    topics[ti].subtopics.push({ id: `at:${id}:${fi}`, label: f.text });
  });
  const day = subjectDay[id] ?? 0;
  return {
    id: c.id,
    code: c.code,
    title: c.title,
    section: c.section,
    day,
    dayNote: dayNote ?? (day ? `D${day}` : undefined),
    marks: c.marks,
    hours: c.hours,
    topics,
  };
}

const T2_CLUSTERS: TreeCluster[] = [
  {
    id: "foundation",
    label: "Foundation — Chemistry + Microbiology",
    tagline: "Sec 2 + 3 · D1–D5 · the pure-rote tables (IS 10500, conversions, disease bank)",
    blocks: [
      {
        id: "s2-chem",
        label: "S2 · Environmental Chemistry",
        section: "Sec 2",
        chapters: [chapterNode("wqp"), chapterNode("hard-alk"), chapterNode("pka"), chapterNode("wqp-extra", "D3 · T3 widening boost")],
      },
      {
        id: "s3-micro",
        label: "S3 · Environmental Microbiology",
        section: "Sec 3",
        chapters: [chapterNode("disease"), chapterNode("micro-matrix")],
      },
    ],
  },
  {
    id: "water-hyd",
    label: "Water & Hydraulics",
    tagline: "Sec 4 · D6–D9 + D10 widening · the numerical engine",
    blocks: [
      {
        id: "s4-hydrology",
        label: "S4 · Hydrology",
        section: "Sec 4",
        chapters: [chapterNode("hydro-plugs"), chapterNode("pop-forecast", "D10 · T3 widening boost")],
      },
      {
        id: "s4-fm",
        label: "S4 · Fluid Mechanics",
        section: "Sec 4",
        chapters: [chapterNode("darcy"), chapterNode("buoy-bern"), chapterNode("manning")],
      },
    ],
  },
  {
    id: "treatment",
    label: "Treatment Engine",
    tagline: "Sec 5 · D10–D14 · the marks engine (14–18/paper)",
    blocks: [
      {
        id: "s5-ww",
        label: "S5 · Wastewater & BOD family",
        section: "Sec 5",
        chapters: [chapterNode("bod"), chapterNode("cod"), chapterNode("asp")],
      },
      {
        id: "s5-wt",
        label: "S5 · Water Treatment",
        section: "Sec 5",
        chapters: [chapterNode("disinf"), chapterNode("sed-coag")],
      },
    ],
  },
  {
    id: "air-noise",
    label: "Air & Noise",
    tagline: "Sec 6 · D15–D18 · the table block (NAAQS, zones, plumes, devices)",
    blocks: [
      {
        id: "s6-air",
        label: "S6 · Air Quality & Devices",
        section: "Sec 6",
        chapters: [chapterNode("naaqs"), chapterNode("meteo"), chapterNode("devices")],
      },
      {
        id: "s6-noise",
        label: "S6 · Noise",
        section: "Sec 6",
        chapters: [chapterNode("noise")],
      },
    ],
  },
  {
    id: "solid-haz",
    label: "Solid & Hazardous Waste",
    tagline: "Sec 7 · D19–D20 · MSW Rules 2016, compost, LFG, DRE",
    blocks: [
      {
        id: "s7-solid",
        label: "S7 · Solid & Hazardous Waste",
        section: "Sec 7",
        chapters: [chapterNode("msw"), chapterNode("compost")],
      },
    ],
  },
  {
    id: "global-mgmt",
    label: "Global Environment + Management",
    tagline: "Sec 8 + 9 · D21–D24 · conventions, ecology, acts, EIA, ISO",
    blocks: [
      {
        id: "s8-global",
        label: "S8 · Global Environment",
        section: "Sec 8",
        chapters: [chapterNode("conventions"), chapterNode("eco-pack")],
      },
      {
        id: "s9-mgmt",
        label: "S9 · Environmental Management",
        section: "Sec 9",
        chapters: [chapterNode("acts"), chapterNode("eia")],
      },
    ],
  },
];

// ---------------- T1: GA + Maths (daily, D1–D40) ----------------

const T1_CLUSTERS: TreeCluster[] = [
  {
    id: "t1-ga",
    label: "General Aptitude (15 fixed marks)",
    tagline: "Daily rotation D1–D40 · numerical → logical → verbal wheel",
    blocks: [
      {
        id: "ga-num",
        label: "GA · Numerical Ability",
        section: "Common (15 marks)",
        chapters: [
          {
            id: "ga-num", code: "GA-N", title: "Numerical Ability", section: "Common", day: 0, dayNote: "daily drill · 2 h",
            marks: "5–6", hours: "56 h total",
            topics: [
              { id: "ga-num-1", label: "Ratio · percentage · ages", subtopics: [
                { id: "at:t1:ga-num-0", label: "x% of y = y% of x (the 2-second flip) · fraction↔% anchor table" },
                { id: "at:t1:ga-num-1", label: "Successive % change chains: ×(1±p/100) each step" },
              ]},
              { id: "ga-num-2", label: "Work · speed · trains", subtopics: [
                { id: "at:t1:ga-num-2", label: "Work: T = t₁t₂/(t₁+t₂) for together · LCM framing for 3+ workers" },
                { id: "at:t1:ga-num-3", label: "Equal distances → harmonic mean 2v₁v₂/(v₁+v₂); train crossing (L+P)/v" },
              ]},
              { id: "ga-num-3", label: "Mixtures · averages", subtopics: [
                { id: "at:t1:ga-num-4", label: "Alligation: cheap:dear = (dear−mean):(mean−cheap)" },
                { id: "at:t1:ga-num-5", label: "Replacement: milk left = V(1 − r/V)ⁿ" },
              ]},
            ],
          },
        ],
      },
      {
        id: "ga-log",
        label: "GA · Logical Reasoning",
        section: "Common (15 marks)",
        chapters: [
          {
            id: "ga-log", code: "GA-L", title: "Logical Reasoning", section: "Common", day: 0, dayNote: "daily drill · 2 h",
            marks: "4–6", hours: "—",
            topics: [
              { id: "ga-log-1", label: "Series & coding-decoding", subtopics: [
                { id: "at:t1:ga-log-0", label: "Number-series deltas (first / second difference) · letter position values" },
                { id: "at:t1:ga-log-1", label: "Coding: word↔number mapping speed" },
              ]},
              { id: "ga-log-2", label: "Puzzles · direction · clocks", subtopics: [
                { id: "at:t1:ga-log-2", label: "Direction nets (N/E fold) · clock angle 11°/min hands" },
                { id: "at:t1:ga-log-3", label: "Sitting-order: fix anchors, fill constraints, verify" },
              ]},
              { id: "ga-log-3", label: "Data interpretation mini-sets", subtopics: [
                { id: "at:t1:ga-log-4", label: "Read axes before numbers; ratio ≈ share comparisons" },
              ]},
            ],
          },
        ],
      },
      {
        id: "ga-ver",
        label: "GA · Verbal Ability",
        section: "Common (15 marks)",
        chapters: [
          {
            id: "ga-ver", code: "GA-V", title: "Verbal Ability", section: "Common", day: 0, dayNote: "daily drill · 2 h",
            marks: "5–6", hours: "—",
            topics: [
              { id: "ga-ver-1", label: "Grammar · fill-ins", subtopics: [
                { id: "at:t1:ga-ver-0", label: "Subject-verb agreement traps · preposition pairs" },
                { id: "at:t1:ga-ver-1", label: "Confusable word pairs (affect/effect · principal/principle…)" },
              ]},
              { id: "ga-ver-2", label: "Reading comprehension", subtopics: [
                { id: "at:t1:ga-ver-2", label: "Scan questions first → locate in passage · eliminate extreme options" },
              ]},
            ],
          },
        ],
      },
    ],
  },
  {
    id: "t1-maths",
    label: "Mathematics Foundation (Sec 1 · ~12 marks)",
    tagline: "5 lanes rotating daily · LA · DE · PS · NM · Calc",
    blocks: [
      {
        id: "m-la",
        label: "Sec 1 · Linear Algebra",
        section: "Sec 1",
        chapters: [
          {
            id: "m-la", code: "LA", title: "Linear Algebra", section: "Sec 1", day: 0, dayNote: "daily drill · 2 h",
            marks: "2–4", hours: "—",
            topics: [
              { id: "m-la-1", label: "Eigenvalues · rank", subtopics: [
                { id: "at:t1:m-la-0", label: "trace = Σλ · det = Πλ · rank-nullity n−r" },
                { id: "at:t1:m-la-1", label: "Rank by row-reduction; eigen 2×2 ([4 3;3 4] → 1,7 family)" },
              ]},
              { id: "m-la-2", label: "Matrices · systems", subtopics: [
                { id: "at:t1:m-la-2", label: "Cramer: Δ, Δx, Δy · consistency: unique/infinite/none" },
              ]},
            ],
          },
        ],
      },
      {
        id: "m-cal",
        label: "Sec 1 · Calculus",
        section: "Sec 1",
        chapters: [
          {
            id: "m-cal", code: "CAL", title: "Calculus", section: "Sec 1", day: 0, dayNote: "daily drill · 2 h",
            marks: "2–4", hours: "—",
            topics: [
              { id: "m-cal-1", label: "Limits · maxima-minima", subtopics: [
                { id: "at:t1:m-cal-0", label: "f′=0 → sign-flip confirms max/min · L′Hôpital forms" },
                { id: "at:t1:m-cal-1", label: "Standard limits: sinx/x → 1 · (1+x)^(1/x) → e" },
              ]},
              { id: "m-cal-2", label: "Integration", subtopics: [
                { id: "at:t1:m-cal-2", label: "Integration NAT shapes: areas, trapezoidal rule vs exact" },
                { id: "at:t1:m-cal-3", label: "Substitution + by-parts quick-list" },
              ]},
            ],
          },
        ],
      },
      {
        id: "m-de",
        label: "Sec 1 · Differential Equations",
        section: "Sec 1",
        chapters: [
          {
            id: "m-de", code: "DE", title: "Ordinary DEs", section: "Sec 1", day: 0, dayNote: "daily drill · 2 h",
            marks: "2–3", hours: "—",
            topics: [
              { id: "m-de-1", label: "Order/degree · separable · linear", subtopics: [
                { id: "at:t1:m-de-0", label: "Order = highest derivative; degree = ITS power only (d³y/dx³ … → order 3, degree 1)" },
                { id: "at:t1:m-de-1", label: "IF = e^∫P dx · first-order decay C(t) = C₀e^(−kt)" },
              ]},
              { id: "m-de-2", label: "Homogeneous & Bernoulli", subtopics: [
                { id: "at:t1:m-de-2", label: "y = vx substitution · Bernoulli v = y^(1−n)" },
              ]},
            ],
          },
        ],
      },
      {
        id: "m-ps",
        label: "Sec 1 · Probability & Statistics",
        section: "Sec 1",
        chapters: [
          {
            id: "m-ps", code: "PS", title: "Probability & Statistics", section: "Sec 1", day: 0, dayNote: "daily drill · 2 h",
            marks: "2–3", hours: "—",
            topics: [
              { id: "m-ps-1", label: "Complement · conditional", subtopics: [
                { id: "at:t1:m-ps-0", label: "P(at least one) = 1 − P(none) — the fast route" },
                { id: "at:t1:m-ps-1", label: "Bayes: P(A|B) = P(B|A)P(A)/P(B) · total-prob partitions" },
              ]},
              { id: "m-ps-2", label: "Distributions · moments", subtopics: [
                { id: "at:t1:m-ps-2", label: "Binomial mean np, var np(1−p) · Poisson λ · normal 68-95-99.7" },
                { id: "at:t1:m-ps-3", label: "Mean/median/mode relative positions · SD = √var" },
              ]},
            ],
          },
        ],
      },
      {
        id: "m-nm",
        label: "Sec 1 · Numerical Methods",
        section: "Sec 1",
        chapters: [
          {
            id: "m-nm", code: "NM", title: "Numerical Methods", section: "Sec 1", day: 0, dayNote: "daily drill · 2 h",
            marks: "2–3", hours: "—",
            topics: [
              { id: "m-nm-1", label: "Roots · integration rules", subtopics: [
                { id: "at:t1:m-nm-0", label: "Newton-Raphson: x₁ = x₀ − f/f′ · bisection sign-bracket" },
                { id: "at:t1:m-nm-1", label: "Trapezoidal (overestimates convex) · Simpson 1/3 (n even)" },
              ]},
              { id: "m-nm-2", label: "Errors · iteration", subtopics: [
                { id: "at:t1:m-nm-2", label: "Relative/absolute/truncation error triad · order of convergence" },
              ]},
            ],
          },
        ],
      },
    ],
  },
];

// ---------------- T3: add-on bites + maintenance ----------------

const biteDay: Record<string, number> = {};
for (let d = 2; d <= 20; d++) {
  const b = ADDON_BITES[Math.min(Math.max(d - 2, 0), ADDON_BITES.length - 1)];
  biteDay[b.id] ??= d;
}

const T3_CLUSTERS: TreeCluster[] = [
  {
    id: "t3-bites",
    label: "Add-on Learning Bites (S6–S9 widening)",
    tagline: "D2–D20 rotation · 18 bites riding the T3 slot",
    blocks: [
      {
        id: "t3-bites-all",
        label: "18 bites · one per day-slot",
        section: "Sec 6–9",
        chapters: [
          {
            id: "t3-bites", code: "+18", title: "Add-on bites — the S6–S9 widening pack", section: "Sec 6–9",
            day: 0, dayNote: "D2–D20 rotation", marks: "4–6", hours: "≈ 1 h/day",
            topics: ADDON_BITES.map((b, bi) => ({
              id: `bite-${b.id}`,
              label: b.label,
              subtopics: [
                { id: `at:bite:${b.id}`, label: b.detail },
                ...((biteDay[b.id] ? [{ id: `at:bite:${b.id}-d`, label: `Scheduled D${biteDay[b.id]} — learn, then re-run its NYQs in the D${biteDay[b.id] + 1} warm-up` }] : []) as TreeSubtopic[]),
                ...(bi === 0 ? [] : [] as TreeSubtopic[]),
              ],
            })),
          },
        ],
      },
    ],
  },
  {
    id: "t3-maint",
    label: "Maintenance Rotation (S2/S3 + Water retention)",
    tagline: "D1–D40 daily · S2/S3 tables stay warm; D21–D40 water retention",
    blocks: [
      {
        id: "t3-maint-all",
        label: "Daily micro-rotation",
        section: "Sec 2–5",
        chapters: [
          {
            id: "t3-maint", code: "M", title: "Maintenance — S2/S3 micro-rotation + Water retention (D21–D40)", section: "Sec 2–5",
            day: 0, dayNote: "daily · 20–50 min", marks: "retention", hours: "≈ 30 min/day",
            topics: [
              { id: "t3-maint-1", label: "S2/S3 daily micro (one topic per day, wraps)", subtopics: [
                { id: "at:t1:t3-maint-0", label: "Chemistry/micro tables re-recited on rotation — tracked via the T3 session stages" },
              ]},
              { id: "t3-maint-2", label: "Water retention slots (D21–D40)", subtopics: [
                { id: "at:t1:t3-maint-1", label: "WQP/FM/Hydro/WS/WW move to the T3 retention slot after D20 — water never leaves the plan" },
              ]},
            ],
          },
        ],
      },
    ],
  },
];

// ---------------- the exported tree ----------------

/** independent of the tree below (avoids any init-order coupling) */
const T2_ATOM_COUNT = SMART_CURRICULUM.reduce((a, c) => a + c.facts.length, 0);

export const SMART_SYLLABUS_TREE: TreeTrack[] = [
  {
    id: "t1",
    label: "Track 1 · GA + Maths",
    short: "T1",
    tagline: "The never-skipped daily parallel drill — 2 h/day, D1–D40",
    basis: "% = (drill days completed × 16 stages + atoms checked) / total — progress-based",
    clusters: T1_CLUSTERS,
  },
  {
    id: "t2",
    label: "Track 2 · Primary Sprint (the 26 chapters)",
    short: "T2",
    tagline: "D1–D24 one chapter/day, D25–D40 the test phase — the syllabus ends with tests",
    basis: `% = atomic subtopics checked done / ${T2_ATOM_COUNT} atoms — coverage of the smart syllabus`,
    clusters: T2_CLUSTERS,
  },
  {
    id: "t3",
    label: "Track 3 · Add-on + Maintenance",
    short: "T3",
    tagline: "18 learning bites + S2/S3 maintenance + D21+ water retention",
    basis: "% = (T3 session stages done + bites checked) / total — widening + retention",
    clusters: T3_CLUSTERS,
  },
];

// ---------------- lookup helpers ----------------

export function chapterNodeOf(id: string): TreeChapter | null {
  for (const t of SMART_SYLLABUS_TREE) {
    for (const c of t.clusters) {
      for (const b of c.blocks) {
        const hit = b.chapters.find((ch) => ch.id === id);
        if (hit) return hit;
      }
    }
  }
  return null;
}

/** chapters active on a given plan day: subject + T3 widening boosts. */
export function chaptersForDay(dayN: number): { subject: TreeChapter | null; widening: TreeChapter[]; tested: TreeChapter[] } {
  const d = SMART_PLAN_DAYS.find((x) => x.day === dayN);
  if (!d) return { subject: null, widening: [], tested: [] };
  const subjId = d.sessions.find((s) => s.track === "subject")?.chapterIds?.[0];
  const boostIds = (d.sessions.find((s) => s.track === "boost")?.chapterIds ?? []);
  const testIds = (d.sessions.find((s) => s.track === "test")?.chapterIds ?? []);
  return {
    subject: subjId ? chapterNodeOf(subjId) : null,
    widening: boostIds.map((b) => chapterNodeOf(b)).filter((x): x is TreeChapter => !!x),
    tested: testIds.map((t) => chapterNodeOf(t)).filter((x): x is TreeChapter => !!x),
  };
}

/** all subtopic atoms under a track (T2: the 117; T1: authored; T3: bites). */
export function atomsOfTrack(trackId: TreeTrackId): TreeSubtopic[] {
  const t = SMART_SYLLABUS_TREE.find((x) => x.id === trackId)!;
  const out: TreeSubtopic[] = [];
  for (const c of t.clusters) for (const b of c.blocks) for (const ch of b.chapters) for (const tp of ch.topics) out.push(...tp.subtopics);
  return out;
}

export const ATOM_TOTALS: Record<TreeTrackId, number> = {
  t1: atomsOfTrack("t1").length,
  t2: atomsOfTrack("t2").length,
  t3: atomsOfTrack("t3").filter((a) => a.id.startsWith("at:bite:") && !a.id.endsWith("-d")).length,
};

// ---------------- TRIM ACCOUNTING ----------------

const fullTopicsPerSection: Record<number, number> = {};
for (const b of SYLLABUS_BLOCKS) {
  fullTopicsPerSection[b.section] = (fullTopicsPerSection[b.section] ?? 0) + b.topics.length;
}

const keptTopicsPerSection: Record<number, number> = {};
for (const c of SMART_CURRICULUM) {
  const sec = parseInt(c.section.replace("Sec ", ""), 10);
  keptTopicsPerSection[sec] = (keptTopicsPerSection[sec] ?? 0) + c.topics.length;
}
// Sec 1 kept = the T1 maths-lane topics authored in this tree; GA is
// the common 15-mark section (kept = the 3 GA kinds' topics, tracked separately).
let keptS1 = 0;
let keptGA = 0;
for (const cl of T1_CLUSTERS) {
  for (const b of cl.blocks) for (const ch of b.chapters) {
    if (cl.id === "t1-maths") keptS1 += ch.topics.length;
    else keptGA += ch.topics.length;
  }
}
keptTopicsPerSection[1] = keptS1;

export const TRIM_ACCOUNTING = {
  /** the full official universe (excludes GA common section) */
  fullBlocks: SYLLABUS_BLOCKS.length,
  fullTopics: Object.values(fullTopicsPerSection).reduce((a, b) => a + b, 0),
  /** the smart plan keeps */
  keptChapters: SMART_CURRICULUM.length,
  keptTopics: Object.values(keptTopicsPerSection).reduce((a, b) => a + b, 0),
  keptAtoms: ATOM_TOTALS.t2,
  /** GA common section: fully kept (15 fixed marks — practice, not trimming) */
  gaKept: keptGA,
  /** ladder test count across the plan */
  ladderTests: SMART_TEST_LADDER.length,
  perSection: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((s) => {
    const full = fullTopicsPerSection[s] ?? 0;
    const kept = keptTopicsPerSection[s] ?? 0;
    return {
      section: s,
      full,
      kept,
      trimmed: full - kept,
      keepPct: full > 0 ? Math.round((kept / full) * 100) : 0,
    };
  }),
};

// ---------------- mastery level banding ----------------

export type AtomLevel = "new" | "learning" | "proficient" | "mastered";

export function levelOf(coverage: number, accuracy: number | null): AtomLevel {
  if (coverage <= 0) return "new";
  if (coverage >= 0.8 && (accuracy === null || accuracy >= 0.8)) return "mastered";
  if (coverage >= 0.5 && (accuracy === null || accuracy >= 0.6)) return "proficient";
  return "learning";
}

export const LEVEL_META: Record<AtomLevel, { label: string; cls: string; dot: string }> = {
  new: { label: "New", cls: "text-muted-foreground", dot: "bg-slate-400" },
  learning: { label: "Learning", cls: "text-amber-700 dark:text-amber-300", dot: "bg-amber-500" },
  proficient: { label: "Proficient", cls: "text-teal-700 dark:text-teal-300", dot: "bg-teal-500" },
  mastered: { label: "Mastered", cls: "text-emerald-700 dark:text-emerald-300", dot: "bg-emerald-500" },
};