// ============================================================
// DAY-SESSION HELPERS — sprint mix, budget, GATE scoring
// ============================================================

import type {
  DayExample,
  DayQuestion,
  DaySprintConfig,
  DayTheorySection,
  DayTrackSession,
} from "./types";

/**
 * Sprint mix — same composition as the staged engine: the first 2 PYQs,
 * the first 2 NYQs, and the hardest (last) PYQ as the closer.
 */
export function buildSprintMix(
  label: string,
  minutes: number,
  pyqs: DayQuestion[],
  nyqs: DayQuestion[],
  passPct: number,
  note: string
): DaySprintConfig {
  const questions: DayQuestion[] = [
    ...pyqs.slice(0, 2),
    ...nyqs.slice(0, 2),
    ...(pyqs.length > 2 ? [pyqs[pyqs.length - 1]] : []),
  ];
  return {
    label,
    minutes,
    questions,
    totalMarks: questions.reduce((s, q) => s + q.marks, 0),
    passPct,
    note,
  };
}

/** GATE-strict scoring of one answer. MCQ wrong = −⅓·marks; MSQ/NAT = 0. */
export function scoreSprintAnswer(
  q: DayQuestion,
  correct: boolean
): number {
  if (correct) return q.marks;
  if (q.format === "mcq") return -q.marks / 3;
  return 0;
}

/** Per-difficulty pacing (minutes) for one interactive question. */
export function questionMinutes(q: { difficulty: string }): number {
  if (q.difficulty === "easy") return 3;
  if (q.difficulty === "hard") return 7;
  return 5;
}

/** Example pacing: 3 min base + 1.5 min per solution step, rounded. */
export function exampleMinutes(e: DayExample): number {
  return Math.max(4, Math.round(3 + e.steps.length * 1.5));
}

/** Compute the honest self-paced budget from the content itself. */
export function computeTimeBudget(t: {
  theory: DayTheorySection[];
  theoryRecallMinutes: number;
  examples: DayExample[];
  pyqs: DayQuestion[];
  nyqs: DayQuestion[];
  sprintMinutes: number;
  analysisMinutes: number;
}): string {
  const theory =
    t.theory.reduce((s, x) => s + x.minutes, 0) + t.theoryRecallMinutes;
  const examples = t.examples.reduce((s, e) => s + exampleMinutes(e), 0);
  const pyqs =
    t.pyqs.reduce((s, q) => s + questionMinutes(q), 0) + 4; // setup + scoring
  const nyqs = t.nyqs.reduce((s, q) => s + questionMinutes(q), 0);
  const extras = 0; // extras are separate cards, not in the main budget
  const total =
    theory + examples + pyqs + nyqs + t.sprintMinutes + t.analysisMinutes + extras;
  if (total < 60) return `≈ ${total}m`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m === 0 ? `≈ ${h}h` : `≈ ${h}h ${m}m`;
}

/** Attach the computed budget to a track session (mutates in place). */
export function finalizeTrack(track: DayTrackSession): DayTrackSession {
  track.timeBudget = computeTimeBudget({
    theory: track.theory,
    theoryRecallMinutes: track.theoryRecall.minutes,
    examples: track.examples,
    pyqs: track.pyqs,
    nyqs: track.nyqs,
    sprintMinutes: track.sprint.minutes,
    analysisMinutes: track.analysis.length * 2,
  });
  return track;
}
