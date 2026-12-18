// ============================================================
// STAGED SESSION ENGINE — the universal 6-stage builder
// ------------------------------------------------------------
// Takes ANY PlannedSession (any track, any sprint day) and builds
// a DetailedSession with the fixed 6-stage flow:
//
//   Stage 1 — Notes      (checkpoint note sections)
//   Stage 2 — Examples   (worked examples)
//   Stage 3 — PYQs       (GATE-pattern questions)
//   Stage 4 — NYQs       (Predicted-2027 questions)
//   Stage 5 — Sprint Test (timed mix · auto-scored)
//   Stage 6 — Analysis   (accuracy, weak-spot tags, verdict)
//
// SKIP RULES (per user directive):
//   • Maths sessions → Stage 1 (Notes) is SKIPPABLE (drill-only).
//     The checkbox-style drill is preserved; maths students can
//     skip the notes re-read and still complete Examples → PYQs
//     → NYQs → Sprint → Analysis.
//   • Environment sessions D2–D9 → MUST include Notes (full flow).
//     In fact EVERY environment session runs the full 6 stages,
//     including Notes — no skip.
//   • GA sessions → full 6 stages (Notes = GA revision notes).
//   • Foundation (add-on) sessions → full 6 stages.
//
// The "Sprint Test" stage is ALWAYS at the end (stage 5),
// immediately before Analysis (stage 6) — matches the user's
// "added NOTES then EXAMPLES, PYQs, NYQs, then a SPRINT TEST at
// the end and ANALYSIS" directive verbatim.
// ============================================================

import type {
  PlannedSession,
  TodayPlan,
  StageId,
  SuperSubjectId,
} from "../super-tracks";
import { mathsLaneForDay } from "../super-pp";
import {
  waterContentForDay,
  waterGateSectionForBlock,
  waterDayFor,
  laneContentForDay,
  gaKindContentForDay,
  biteContentForDay,
  maintContentForDay,
  addonBiteFor,
  type StagedNoteSection,
  type StagedExample,
  type StagedQuestion,
} from "./content-index";
import type {
  DetailedStage,
  DetailedSession,
  StageItem,
  StageItemKind,
  StageHierarchy,
  StageLectureRef,
} from "../detailed-session";
import { lectureRefsForDay, waterBlockLabel } from "./lecture-source";
import type { NoteBlock } from "@/lib/types";
import { checkSyllabus, sourcesForTopic, type SourceRange } from "./syllabus";

// ---------- helpers (mirror detailed-session.ts) ----------

export function sessionOrderFromId(id: string): number {
  const m = id.match(/-s(\d+)$/);
  return m ? parseInt(m[1], 10) : 1;
}

function fmtBudget(min: number): string {
  if (min < 60) return `≈ ${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `≈ ${h}h` : `≈ ${h}h ${m}m`;
}

function item(
  stageKey: string,
  idx: number,
  label: string,
  minutes: number,
  kind: StageItemKind,
  desc?: string,
  qCount?: number,
  answer?: string,
  explanation?: string,
  meta?: {
    questionId?: string;
    topicId?: string;
    timeBoxSec?: number;
    marks?: number;
    format?: "mcq" | "msq" | "nat";
    blocks?: NoteBlock[];
    spine?: string[];
    example?: import("./types").StagedExample;
    syllabusTag?: string;
    sourceTag?: string;
  }
): StageItem {
  return {
    id: `${stageKey}-i${idx + 1}`,
    label,
    minutes,
    kind,
    desc,
    qCount,
    answer,
    explanation,
    ...meta,
  };
}

// ---------- speed+accuracy helpers ----------

/** Slug a topic label into a stable analytics key, e.g. "Centre of pressure" → "centre-of-pressure". */
function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Default per-question speed budget (sec) for the sprint stage.
 * Calibrated to GATE ES pace: ~1.25 min/mark easy, ~1.7 med, ~2.2 hard.
 * Overridden by `StagedQuestion.timeBoxSec` when the content author sets a tighter target.
 */
function defaultTimeBox(q: StagedQuestion): number {
  if (q.timeBoxSec && q.timeBoxSec > 0) return q.timeBoxSec;
  const base = q.marks === 1 ? 75 : 140;
  const adj = q.difficulty === "easy" ? -15 : q.difficulty === "hard" ? 35 : 0;
  return Math.max(45, base + adj);
}

// ---------- stage builders ----------

/** Stages 1+2 MERGED — Theory + Examples, arranged topic-wise/subtopic-wise.
 *  For each note section (topic): the theory item, then the worked examples
 *  aligned to THAT section right beneath it. Alignment: explicit
 *  `example.sectionId === section.id` first, then a keyword fallback
 *  (topicLabel ↔ section label), unmatched examples trail under an
 *  "Integrated practice" group. When skipNotes (maths directive) the theory
 *  items drop out and only the drills remain. */
function buildTheoryExamplesStage(
  stageKey: string,
  sections: StagedNoteSection[],
  examples: StagedExample[],
  minutes: number,
  focus: string,
  gateTag: string,
  skipNotes: boolean,
  hierarchyBase?: { cluster: string; block: string; gateSection: string },
  lectures: StageLectureRef[] = []
): DetailedStage {
  // ---- align each example to a note section (topic) ----
  const words = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length > 3)
    );
  const matched = new Set<string>();
  const exFor = (sec: StagedNoteSection): StagedExample[] => {
    const linked = examples.filter((e) => e.sectionId === sec.id);
    if (linked.length > 0) {
      linked.forEach((e) => matched.add(e.id));
      return linked;
    }
    const secWords = words(sec.label + " " + sec.desc);
    const kw = examples.filter(
      (e) =>
        !e.sectionId &&
        !matched.has(e.id) &&
        [...words(e.topicLabel)].some((w) => secWords.has(w))
    );
    kw.forEach((e) => matched.add(e.id));
    return kw;
  };
  const grouped = sections.map((sec) => ({ sec, exs: exFor(sec) }));
  const leftovers = examples.filter((e) => !matched.has(e.id));

  // ---- example time boxes (distributed from the stage budget) ----
  const totalSteps = examples.reduce((s, e) => s + e.steps.length, 0);
  const perStep = Math.max(2, Math.floor(minutes / Math.max(totalSteps, 1)));

  const items: StageItem[] = [];
  const pushExample = (ex: StagedExample, exNo: number) => {
    // ---- the syllabus gate: every example must map to the official
    // GATE ES 2027 syllabus before it enters the session ----
    const gate = checkSyllabus(`${ex.topicLabel} ${ex.question.slice(0, 120)}`);
    const srcHit: SourceRange | undefined = sourcesForTopic(ex.topicLabel)[0];
    items.push(
      item(
        stageKey,
        items.length,
        `Example ${exNo} — ${ex.topicLabel} (${ex.difficulty}, ${ex.marks}m)`,
        Math.max(3, ex.steps.length * perStep),
        "drill",
        `${ex.question} · Steps: ${ex.steps.length}.` +
          (ex.speedTag ? ` Speed path: ${ex.speedTag}` : "") +
          (ex.tip ? ` Trap: ${ex.tip}` : " Verify the units before substituting."),
        ex.steps.length,
        undefined,
        undefined,
        {
          example: ex,
          syllabusTag: gate.inSyllabus ? gate.verdict : undefined,
          sourceTag: srcHit ? `src: merged notes · pp. ${srcHit.from}-${srcHit.to}` : undefined,
        }
      )
    );
  };

  let exNo = 0;
  grouped.forEach(({ sec, exs }) => {
    if (!skipNotes) {
      // ---- syllabus gate on every theory section ----
      const gate = checkSyllabus(`${sec.label} ${sec.desc} ${sec.points.slice(0, 2).join(" ")}`);
      const srcHit: SourceRange | undefined = sourcesForTopic(sec.label)[0];
      items.push(
        item(
          stageKey,
          items.length,
          sec.label,
          sec.minutes,
          "read",
          sec.blocks && sec.blocks.length > 0
            ? sec.desc
            : sec.points.map((p) => `• ${p}`).join("\n"),
          undefined,
          undefined,
          undefined,
          {
            ...(sec.blocks && sec.blocks.length > 0
              ? { blocks: sec.blocks, spine: sec.points }
              : {}),
            syllabusTag: gate.inSyllabus ? gate.verdict : "NOT IN GATE ES 2027 SYLLABUS — remove",
            ...(srcHit ? { sourceTag: `src: merged notes · pp. ${srcHit.from}-${srcHit.to}` } : {}),
          }
        )
      );
    }
    exs.forEach((ex) => {
      exNo += 1;
      pushExample(ex, exNo);
    });
  });

  // cross-topic examples that matched no section
  if (leftovers.length > 0) {
    if (!skipNotes) {
      items.push(
        item(
          stageKey,
          items.length,
          "Integrated practice — cross-topic examples",
          2,
          "read",
          "These examples cut across today's topics — solve them after the topic-wise pass to test integration."
        )
      );
    }
    leftovers.forEach((ex) => {
      exNo += 1;
      pushExample(ex, exNo);
    });
  }

  // active-recall checkpoint (theory only)
  if (!skipNotes && sections.length > 0) {
    items.push(
      item(
        stageKey,
        items.length,
        `Active recall — write the ${sections.length} topic spines from memory`,
        Math.max(2, minutes - sections.reduce((s, x) => s + x.minutes, 0) - totalSteps * perStep),
        "recall",
        "Memory-first: cover the notes, write each topic's formula spine + key traps from memory, then check. Star anything blank."
      )
    );
  }

  const topicCount = skipNotes ? examples.length : sections.length;

  // ---- CLUSTER >> BLOCK >> TOPIC >> SUBTOPIC strip ----
  let hierarchy: StageHierarchy | undefined;
  if (hierarchyBase) {
    const subtopics = sections.reduce(
      (s, sec) => s + (sec.blocks?.filter((b) => b.type === "h3").length ?? 0),
      0
    );
    hierarchy = { ...hierarchyBase, topics: sections.length, subtopics };
  }

  return {
    id: stageKey,
    stageId: "theory_examples",
    num: "1",
    title: `Theory + Examples — ${focus}`,
    subtitle: skipNotes
      ? `${examples.length} drills · drill-only mode · ${gateTag}`
      : `${sections.length} topics · theory + worked examples, topic-wise · ${gateTag}`,
    icon: "BookOpen",
    minutes,
    items,
    ...(hierarchy ? { hierarchy } : {}),
    ...(lectures.length > 0 ? { lectures } : {}),
  };
}

/** Stage 3 — PYQs. Per-question items; official answer + explanation
 *  reveal when the item is checked (self-marked, GATE-strict). */
function buildPyqsStage(
  stageKey: string,
  pyqs: StagedQuestion[],
  minutes: number,
  focus: string
): DetailedStage {
  const items: StageItem[] = [];
  items.push(
    item(
      stageKey,
      0,
      `Set the timer — ${minutes}m, exam condition`,
      2,
      "pyq",
      "Phone away, formula sheet closed. Solve on paper, then check each question to reveal the official answer + explanation."
    )
  );
  pyqs.forEach((q, i) => {
    const perQ = Math.max(3, Math.floor((minutes - 4) / pyqs.length));
    items.push(
      item(
        stageKey,
        i + 1,
        `${q.badge} · ${q.topicLabel} (${q.format.toUpperCase()}, ${q.marks}m)`,
        perQ,
        "pyq",
        `${q.question}${q.options ? "\n" + q.options.join("\n") : ""}\n→ Your answer: ______ (check to reveal)`,
        1,
        q.correctAnswer,
        q.explanation
      )
    );
  });
  items.push(
    item(
      stageKey,
      pyqs.length + 1,
      "Score + tag misses (concept / trap / silly)",
      2,
      "resweep",
      "Mark scheme strict — GATE has no half-marks. Star every miss for the Analysis stage."
    )
  );
  return {
    id: stageKey,
    stageId: "pyq_mixed",
    num: "3",
    title: `PYQs — ${focus}`,
    subtitle: `${pyqs.length} GATE-pattern questions · ${minutes}m timed`,
    icon: "Timer",
    minutes,
    items,
  };
}

/** Stage 4 — NYQs (Predicted 2027). Same check-to-reveal protocol. */
function buildNyqsStage(
  stageKey: string,
  nyqs: StagedQuestion[],
  minutes: number,
  focus: string
): DetailedStage {
  const items: StageItem[] = nyqs.map((q, i) => {
    const perQ = Math.max(3, Math.floor(minutes / nyqs.length));
    return item(
      stageKey,
      i,
      `${q.badge} · ${q.topicLabel} (${q.format.toUpperCase()}, ${q.marks}m)`,
      perQ,
      "pyq",
      `${q.trendBasis ? `⚡ Trend basis: ${q.trendBasis}\n` : ""}${q.question}${q.options ? "\n" + q.options.join("\n") : ""}\n→ Your answer: ______ (check to reveal)`,
      1,
      q.correctAnswer,
      q.explanation
    );
  });
  return {
    id: stageKey,
    stageId: "pyq_mixed",
    num: "4",
    title: `NYQs — ${focus}`,
    subtitle: `${nyqs.length} Predicted-2027 questions · trend-derived from the 2022-2026 papers`,
    icon: "Timer",
    minutes,
    items,
  };
}

/** Total marks of a question pool (for the sprint scoring line). */
function q_marksTotal(pool: StagedQuestion[]): number {
  return pool.reduce((s, q) => s + q.marks, 0);
}

/** Stage 5 — Sprint Test (timed mix · self-scored). Each pool question
 *  is its own timed item; checking it reveals the official answer so the
 *  run ends with a strict self-marked score. */
function buildSprintStage(
  stageKey: string,
  pyqs: StagedQuestion[],
  nyqs: StagedQuestion[],
  minutes: number,
  focus: string
): DetailedStage {
  // Sprint pool = mix of PYQs + NYQs (first 2 PYQ + first 2 NYQ + 1 hardest PYQ)
  const pool: StagedQuestion[] = [
    ...pyqs.slice(0, 2),
    ...nyqs.slice(0, 2),
    ...(pyqs.length > 2 ? [pyqs[pyqs.length - 1]] : []),
  ];
  const perQ = Math.max(2, Math.floor((minutes - 5) / Math.max(pool.length, 1)));
  const items: StageItem[] = [
    item(
      stageKey,
      0,
      `Setup — ${minutes}m sprint, ${pool.length} mixed Qs, full exam condition`,
      2,
      "test",
      "No notes, no formula sheet, no pauses. Tap START on each question to arm the per-question timer, answer on paper, then submit to lock your time + correctness. The sprint ends with a full speed+accuracy breakdown."
    ),
    ...pool.map((q, i) =>
      item(
        stageKey,
        i + 1,
        `Sprint Q${i + 1}/${pool.length} — ${q.topicLabel} (${q.format.toUpperCase()}, ${q.marks}m)`,
        perQ,
        "test",
        `${q.question}${q.options ? "\n" + q.options.join("\n") : ""}`,
        1,
        q.correctAnswer,
        q.explanation,
        {
          questionId: q.id,
          topicId: q.topicId ?? slug(q.topicLabel),
          timeBoxSec: defaultTimeBox(q),
          marks: q.marks,
          format: q.format,
        }
      )
    ),
    item(
      stageKey,
      pool.length + 1,
      `Score it — target ≥ 70% · ${pool.length} Qs, ${q_marksTotal(pool)} marks`,
      3,
      "report",
      "Auto-scored from your submitted answers. Below 70% → the weak topics flow into tomorrow's leak-points (surfaced in Analysis below + on the dashboard). Speed verdict: avg time/Q vs the GATE pace is shown in the sprint breakdown."
    ),
  ];
  return {
    id: stageKey,
    stageId: "pyq_mixed",
    num: "5",
    title: `Sprint Test — ${focus}`,
    subtitle: `${pool.length}-Q timed mix · the closing exam`,
    icon: "Trophy",
    minutes,
    items,
  };
}

/** Stage 6 — Analysis. */
function buildAnalysisStage(
  stageKey: string,
  minutes: number,
  focus: string
): DetailedStage {
  return {
    id: stageKey,
    stageId: "error_lock_resweep",
    num: "6",
    title: `Analysis — ${focus}`,
    subtitle: "Per-stage accuracy, weak-spot tags, next-day verdict",
    icon: "FileBarChart",
    minutes,
    items: [
      item(
        stageKey,
        0,
        "Per-stage accuracy + sprint speed (auto-computed above)",
        Math.max(2, Math.floor(minutes / 3)),
        "report",
        "The Sprint breakdown panel above already tallies per-Q correctness, avg time/Q vs the GATE pace, and the slowest question. Target ≥ 80% per stage; below 60% on any stage → that stage feeds tomorrow's revision."
      ),
      item(
        stageKey,
        1,
        "Tag weak spots — concept / trap / silly / speed",
        Math.max(2, Math.floor(minutes / 3)),
        "resweep",
        "Three piles from the sprint misses. Concept misses → today's notes. Traps → Error-Lock book. Silly/speed → discipline note for tomorrow. Weak topics auto-flag for tomorrow's leak-points."
      ),
      item(
        stageKey,
        2,
        "Verdict — tomorrow's leak-points (auto-surfaced)",
        Math.max(2, minutes - 2 * Math.floor(minutes / 3)),
        "report",
        "The panel above lists tomorrow's first questions — the topics where you lost marks or bled time today. Write ONE line on what leaked, then close the session."
      ),
    ],
  };
}

// ============================================================
// THE MASTER BUILDER — replaces the old buildDetailedSession
// ============================================================

/** Whether the Notes stage can be skipped for this session. */
export function notesSkippableFor(session: PlannedSession): boolean {
  // Maths sessions: Notes skippable (user directive).
  if (session.subjectId === "ga_maths") {
    // GA micro (light-day or evening bonus) is single-stage — no Notes anyway.
    // Standard full maths session: Notes skippable.
    return session.kind === "full" && session.clusterId === "maths";
  }
  // All other tracks: Notes NEVER skippable (environment incl. D2–D9,
  // GA revision sessions, foundation add-on).
  return false;
}

export function buildStagedSession(
  session: PlannedSession,
  plan: TodayPlan,
  options?: { skipNotes?: boolean }
): DetailedSession {
  const order = sessionOrderFromId(session.id);
  const sprintDay = plan.sprintDay;
  const skipNotes = options?.skipNotes ?? false;
  const stages: DetailedStage[] = [];

  // default stage minutes budget (out of session.totalMinutes)
  // Theory+Examples 45% (was Notes 25% + Examples 20%, now MERGED topic-wise)
  // · PYQs 20% · NYQs 15% · Sprint 15% · Analysis 5%
  // When Notes skipped (maths): merged stage = drills only at 30%, and the
  // freed 15% goes to PYQ (+5) and Sprint (+5) with Examples' bump baked in.
  const total = session.totalMinutes;
  const notesMin = Math.round(total * 0.25);
  const examplesMin = Math.round(total * (skipNotes ? 0.30 : 0.20));
  const pyqsMin = Math.round(total * (skipNotes ? 0.25 : 0.20));
  const nyqsMin = Math.round(total * 0.15);
  const sprintMin = Math.round(total * (skipNotes ? 0.20 : 0.15));
  const analysisMin = Math.max(3, total - notesMin - examplesMin - pyqsMin - nyqsMin - sprintMin);

  // ---------- GA + MATHS ----------
  if (session.subjectId === "ga_maths") {
    const lane = mathsLaneForDay(sprintDay);
    const isGaMicroOnly = session.stages.length === 1 && session.stages[0]?.id === "ga_micro";
    const isEveningMicro = order === 2 && session.kind === "micro";

    if (isGaMicroOnly) {
      // GA micro single-stage — keep the old drill-only structure (no 6-stage
      // flow for a 15-min bonus session; the user wants the full flow on the
      // MAIN GA+Maths session, not the evening bonus micro).
      const gaContent = gaKindContentForDay(sprintDay);
      const gaSets = gaContent?.examples ?? [];
      const minsPer = Math.max(3, Math.floor(total / Math.max(gaSets.length, 1)));
      stages.push({
        id: "s1",
        stageId: "ga_micro",
        num: "1",
        title: isEveningMicro
          ? "Evening speed burst"
          : `GA micro — ${plan.gaDose?.kind ?? "Numerical"}`,
        subtitle: isEveningMicro
          ? "Bonus round — one clean pass"
          : plan.dayMode.mode !== "full"
            ? `${plan.dayMode.reason} — the GA dose never skips`
            : plan.gaDose?.quota ?? "Daily dose",
        icon: "Brain",
        minutes: total,
        items: gaSets.map((s, i) =>
          item("s1", i, s.topicLabel, minsPer, "drill", s.question, 1)
        ),
      });
    } else if (lane) {
      // ---- MAIN GA+Maths session — full staged flow ----
      const laneData = laneContentForDay(sprintDay);
      const notes = laneData?.notes ?? [];
      const examples = laneData?.content.examples ?? [];
      const pyqs = laneData?.content.pyqs ?? [];
      const nyqs = laneData?.content.nyqs ?? [];
      const focus = lane.label;
      const gateTag = "GATE ES · Section 1 · Mathematics Foundations";

      const theoryMin = skipNotes ? examplesMin : notesMin + examplesMin;
      stages.push(
        buildTheoryExamplesStage("s1", notes, examples, theoryMin, focus, gateTag, skipNotes, {
          cluster: "GA + Maths",
          block: lane.label,
          gateSection: gateTag,
        })
      );
      stages.push(buildPyqsStage("s2", pyqs, pyqsMin, focus));
      stages.push(buildNyqsStage("s3", nyqs, nyqsMin, focus));
      stages.push(buildSprintStage("s4", pyqs, nyqs, sprintMin, focus));
      stages.push(buildAnalysisStage("s5", analysisMin, focus));
    }
  }

  // ---------- ENVIRONMENT (Water Engineering) ----------
  else if (session.subjectId === "environment") {
    const entry = waterContentForDay(sprintDay);
    // The focus + blockId come from the WaterDayEntry (super-tracks),
    // NOT from the WaterDayContent (staged/types) which only has
    // notes/examples/pyqs/nyqs.
    const waterDayEntry = waterDayFor(sprintDay);
    if (entry) {
      const focus = waterDayEntry?.focus ?? session.label;
      const blockId = waterDayEntry?.blockId ?? "wqp";
      const gateTag = waterGateSectionForBlock(blockId);

      // D20 finale session 1 (revision sweep) — keep the existing
      // multi-block formula-sweep shape (special case, not 6-stage).
      const isFinaleSweep =
        sprintDay === 20 && order === 1;
      const isFinaleGauntlet =
        sprintDay === 20 && order === 2;
      const isTestDaySubOrTest =
        entry.day === 7 || entry.day === 12 || entry.day === 16 || entry.day === 19;

      if (isFinaleSweep || isFinaleGauntlet) {
        // finale: keep the existing detailed-session.ts finale shape by
        // building a condensed 2-stage (sweep + gauntlet + analysis)
        if (isFinaleSweep) {
          stages.push({
            id: "s1",
            stageId: "revision",
            num: "1",
            title: "Formula sweep — all 5 blocks",
            subtitle: "Memory-first pass of the whole Water cluster",
            icon: "BookOpen",
            minutes: notesMin + examplesMin,
            items: entry.notes.map((n, i) =>
              item("s1", i, n.label, Math.max(3, Math.floor((notesMin + examplesMin) / entry.notes.length)), "read", n.points.map((p) => `• ${p}`).join("\n"))
            ),
          });
          stages.push(buildSprintStage("s2", entry.pyqs, entry.nyqs, sprintMin + pyqsMin + nyqsMin, focus));
          stages.push(buildAnalysisStage("s3", analysisMin, focus));
        } else {
          // gauntlet + analysis
          stages.push(buildPyqsStage("s1", entry.pyqs, pyqsMin + nyqsMin, focus));
          stages.push(buildSprintStage("s2", entry.pyqs, entry.nyqs, sprintMin, focus));
          stages.push(buildAnalysisStage("s3", analysisMin, focus));
        }
      } else if (isTestDaySubOrTest && order === 2) {
        // weekly test session — Sprint + Analysis only (the "sub-topic
        // session" of test-day already carries Notes→Examples→PYQ in order 1).
        stages.push(buildSprintStage("s1", entry.pyqs, entry.nyqs, sprintMin + pyqsMin, focus));
        stages.push(buildAnalysisStage("s2", analysisMin, focus));
      } else {
        // ---- REGULAR water session — full staged flow (Notes NEVER skipped) ----
        stages.push(
          buildTheoryExamplesStage(
            "s1",
            entry.notes,
            entry.examples,
            notesMin + examplesMin,
            focus,
            gateTag,
            false,
            {
              cluster: "Water Engineering",
              block: waterBlockLabel(blockId),
              gateSection: gateTag,
            },
            lectureRefsForDay(sprintDay) as StageLectureRef[]
          )
        );
        stages.push(buildPyqsStage("s2", entry.pyqs, pyqsMin, focus));
        stages.push(buildNyqsStage("s3", entry.nyqs, nyqsMin, focus));
        stages.push(buildSprintStage("s4", entry.pyqs, entry.nyqs, sprintMin, focus));
        stages.push(buildAnalysisStage("s5", analysisMin, focus));
      }
    }
  }

  // ---------- FOUNDATION (Add-on: S8/S9 learn + S2/S3 hold) ----------
  else if (session.subjectId === "foundation") {
    const light = plan.dayMode.mode !== "full";
    if (light) {
      // light-day add-on micro — single active-recall stage (no 6-stage)
      const maint = maintContentForDay(sprintDay);
      stages.push({
        id: "s1",
        stageId: "exercises",
        num: "1",
        title: `Hold — ${maint.id === "s2" ? "Environmental Chemistry" : "Environmental Microbiology"}`,
        subtitle: "Light-day hold · one active-recall burst keeps the base warm",
        icon: "Brain",
        minutes: total,
        items: maint.sections.map((s, i) =>
          item("s1", i, s.label, Math.max(2, Math.floor(total / maint.sections.length)), "recall", s.points.map((p) => `• ${p}`).join("\n"))
        ),
      });
    } else {
      // ---- full-day add-on — staged flow on the S8/S9 bite ----
      const bite = biteContentForDay(sprintDay);
      if (bite) {
        const focus = bite.biteId;
        const gateTag = "GATE ES · Sections 6/7/8/9";
        const biteLabel = addonBiteFor(sprintDay).label;
        stages.push(
          buildTheoryExamplesStage("s1", bite.sections, bite.examples, notesMin + examplesMin, focus, gateTag, false, {
            cluster: "Foundation Add-on",
            block: biteLabel,
            gateSection: gateTag,
          })
        );
        stages.push(buildPyqsStage("s2", bite.pyqs, pyqsMin, focus));
        stages.push(buildNyqsStage("s3", bite.nyqs, nyqsMin, focus));
        stages.push(buildSprintStage("s4", bite.pyqs, bite.nyqs, sprintMin, focus));
        stages.push(buildAnalysisStage("s5", analysisMin, focus));
      }
    }
  }

  // ---------- fallback (shouldn't hit, but never crash) ----------
  if (stages.length === 0) {
    let t = 0;
    for (const stage of session.stages) {
      t += 1;
      stages.push({
        id: `s${t}`,
        stageId: stage.id,
        num: String(t),
        title: stage.label,
        subtitle: stage.short,
        icon: stage.icon,
        minutes: stage.minutes,
        items: [
          item(`s${t}`, 0, stage.label, stage.minutes, stage.id === "pyq_mixed" ? "pyq" : stage.id === "revision" ? "read" : "drill"),
        ],
      });
    }
  }

  // renumber stage nums sequentially (1, 2, …) so skipping Notes
  // doesn't leave a "Stage 1" gap.
  stages.forEach((s, i) => {
    s.num = String(i + 1);
  });

  const totalItems = stages.reduce((s, st) => s + st.items.length, 0);
  const totalMinutes = stages.reduce((s, st) => s + st.minutes, 0);

  return {
    sessionId: session.id,
    subjectId: session.subjectId,
    title: session.label,
    subtitle: session.startTimeHint,
    timeBudget: fmtBudget(session.totalMinutes),
    stages,
    totalItems,
    totalMinutes,
  };
}

/** Build detailed sessions for every planned session of a day. */
export function buildStagedDay(plan: TodayPlan): DetailedSession[] {
  return plan.sessions.map((s) => buildStagedSession(s, plan));
}

// ---------- progress (re-exported from detailed-session for parity) ----------

export { computeSessionProgress } from "../detailed-session";
export type { DetailedSession, DetailedStage, StageItem, StageItemKind } from "../detailed-session";