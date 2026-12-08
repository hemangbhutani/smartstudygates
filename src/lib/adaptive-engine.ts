// ============================================================
// GATE ES 2027 — Adaptive Journey Engine
// ============================================================
// The "subconscious mind" of the journey. All scheduling decisions
// are made HERE from measured performance — never from a calendar:
//   • what to focus on next (yield-ordered, dependency-aware)
//   • how each sprint blends focus + weighted review + preview
//   • when a checkpoint is met, when to advance or hold
//   • fast-track easy-but-important, boost struggling high-yield,
//     park struggling low-yield topics
// Every decision is returned with a human-readable reason + evidence
// so the store can append it to the Decision Log.
// ============================================================

import { unifiedQuestionBank, type UnifiedQuestion } from "@/lib/data/question-bank";
import { topicImportanceMap } from "@/lib/data/topic-importance";
import { getTopicMeta } from "@/lib/data";
import {
  learningBlocks, checkpointMocks, getBlock, getNextBlock,
  getTopicsUpToBlock, getTopicRole, type BlockTopic, type LearningBlock,
} from "@/lib/data/learning-blocks";

// ---------------- types (persisted in the store) ----------------

export type TopicJourneyStatus = "pending" | "learning" | "mastered" | "parked";

export interface TopicJourneyRecord {
  attempts: number;
  correct: number;
  status: TopicJourneyStatus;
}

export type DecisionType =
  | "start" | "boost" | "fasttrack" | "mastery" | "park"
  | "checkpoint-ready" | "advance" | "mock-pass" | "mock-retry" | "hold";

export interface DecisionEntry {
  id: string;
  ts: string;
  type: DecisionType;
  topicId?: string;
  blockId?: string;
  title: string;
  reason: string;
  evidence: string;
}

export interface JourneyState {
  started: boolean;
  startedAt: string | null;
  currentBlockId: string;
  completedBlockIds: string[];
  topicRecords: Record<string, TopicJourneyRecord>;
  /** topicId → boost level (extra review weight each sprint) */
  boosted: Record<string, number>;
  decisionLog: DecisionEntry[];
  sprintsCompleted: number;
  mocksDone: Record<string, { pct: number; date: string }>;
}

export function emptyJourney(): JourneyState {
  return {
    started: false,
    startedAt: null,
    currentBlockId: "b1",
    completedBlockIds: [],
    topicRecords: {},
    boosted: {},
    decisionLog: [],
    sprintsCompleted: 0,
    mocksDone: {},
  };
}

// ---------------- small helpers ----------------

const importanceWeight = (topicId: string): number => topicImportanceMap[topicId]?.weight ?? 15;
const tierOf = (topicId: string): number => topicImportanceMap[topicId]?.tier ?? 4;

function record(j: JourneyState, topicId: string): TopicJourneyRecord {
  return j.topicRecords[topicId] ?? { attempts: 0, correct: 0, status: "pending" };
}

function accuracy(r: TopicJourneyRecord): number {
  return r.attempts > 0 ? r.correct / r.attempts : 0;
}

function isDone(j: JourneyState, topicId: string, block: LearningBlock): boolean {
  const r = record(j, topicId);
  if (r.status === "mastered" || r.status === "parked") return true;
  const cp = block.checkpoint;
  return r.attempts >= cp.minAttempts && accuracy(r) >= cp.passPct / 100;
}

const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

function makeDecision(type: DecisionType, title: string, reason: string, evidence: string, extra?: { topicId?: string; blockId?: string }): DecisionEntry {
  return {
    id: `dec-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ts: new Date().toISOString(),
    type, title, reason, evidence, ...extra,
  };
}

// ============================================================
// FOCUS — what to study right now
// ============================================================

export interface JourneyFocus {
  block: LearningBlock;
  primary: BlockTopic[];
  secondary: BlockTopic[];
  /** weak topics from earlier material, weighted for review */
  review: { topic: BlockTopic; accuracy: number; attempts: number; weight: number }[];
  /** next topics in the queue (priming) */
  preview: { topic: BlockTopic; blockId: string }[];
  checkpoint: {
    coreDone: number;
    coreTotal: number;
    remaining: BlockTopic[];
    mockId?: string;
    mockUnlocked: boolean;
    mockPassed: boolean;
    blockComplete: boolean;
  };
  blockSealed: boolean;
}

/** Ordered queue of upcoming topics: current block remainder, then next block */
function queueAfter(j: JourneyState, block: LearningBlock): { topic: BlockTopic; blockId: string }[] {
  const q: { topic: BlockTopic; blockId: string }[] = [];
  for (const t of block.topics) {
    if (t.role !== "minimal" && !isDone(j, t.topicId, block)) q.push({ topic: t, blockId: block.id });
  }
  const nb = getNextBlock(block.id);
  if (nb) for (const t of nb.topics) {
    if (t.role === "core" || t.role === "fasttrack") q.push({ topic: t, blockId: nb.id });
  }
  return q;
}

export function getJourneyFocus(j: JourneyState): JourneyFocus {
  const block = getBlock(j.currentBlockId) ?? learningBlocks[0];
  const core = block.topics.filter((t) => t.role === "core");
  const remaining = core.filter((t) => !isDone(j, t.topicId, block));

  // Primary: first unmastered core topics (1-2)
  const primary = remaining.slice(0, 2);
  // Secondary: support/fasttrack not yet done
  const secondary = block.topics
    .filter((t) => (t.role === "support" || t.role === "fasttrack") && !isDone(j, t.topicId, block))
    .slice(0, 3);

  // Review: weakest covered topics so far (not parked, not current focus)
  const coveredTopics = getTopicsUpToBlock(block.id)
    .flatMap((id) => {
      for (const b of learningBlocks) {
        const bt = b.topics.find((x) => x.topicId === id);
        if (bt) return [{ bt, blockId: b.id }];
      }
      return [];
    });
  const focusIds = new Set([...primary, ...secondary].map((t) => t.topicId));
  const review = coveredTopics
    .filter(({ bt }) => !focusIds.has(bt.topicId))
    .map(({ bt }) => {
      const r = record(j, bt.topicId);
      const err = r.attempts > 0 ? 1 - accuracy(r) : 0;
      const boost = j.boosted[bt.topicId] ?? 0;
      const weight = importanceWeight(bt.topicId) * (0.3 + err) * (1 + 0.5 * boost);
      return { topic: bt, status: r.status, accuracy: accuracy(r), attempts: r.attempts, weight };
    })
    .filter((x) => x.attempts >= 3 && x.accuracy < 0.75 && x.status !== "parked" && x.topic.role !== "minimal")
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3);

  // Preview: next 2 in queue after focus
  const preview = queueAfter(j, block)
    .filter((q) => !focusIds.has(q.topic.topicId))
    .slice(0, 2);

  const mockId = block.checkpoint.mockId;
  const mockUnlocked = mockId ? isMockUnlocked(j, mockId) : false;
  const mockPassed = mockId ? (j.mocksDone[mockId]?.pct ?? 0) >= (checkpointMocks.find((m) => m.id === mockId)?.passPct ?? 100) : false;
  const blockComplete = remaining.length === 0 && secondary.length === 0;

  return {
    block, primary, secondary, review, preview,
    checkpoint: {
      coreDone: core.length - remaining.length,
      coreTotal: core.length,
      remaining,
      mockId, mockUnlocked, mockPassed,
      blockComplete: blockComplete || (remaining.length === 0 && (mockUnlocked || !mockId)),
    },
    blockSealed: remaining.length === 0,
  };
}

/** Topic ids for today's short notes (focus + review) */
export function getJourneyFocusTopicIds(j: JourneyState): string[] {
  const f = getJourneyFocus(j);
  return [...f.primary, ...f.secondary].map((t) => t.topicId);
}

// ============================================================
// SPRINT BLEND — one focus cluster + weighted review + preview
// ============================================================

export interface SprintBlend {
  questions: UnifiedQuestion[];
  composition: { focus: number; review: number; preview: number };
  focusTopicIds: string[];
  reviewTopicIds: string[];
  previewTopicIds: string[];
}

export function buildAdaptiveSprint(
  j: JourneyState,
  count: number,
  blockedIds: Set<string>,
): SprintBlend {
  const focus = getJourneyFocus(j);
  const block = focus.block;
  const focusTopicIds = [...focus.primary, ...focus.secondary].map((t) => t.topicId);
  const previewTopicIds = focus.preview.map((p) => p.topic.topicId);

  const available = (topicIds: string[]) =>
    unifiedQuestionBank.filter((q) => topicIds.includes(q.topicId) && !blockedIds.has(q.id));

  // target blend 50/30/20 — degrades gracefully when pools are thin
  const wantPreview = Math.min(Math.max(2, Math.round(count * 0.2)), available(previewTopicIds).length);
  const wantFocus = Math.min(Math.round(count * 0.5), available(focusTopicIds).length);
  const wantReview = count - wantPreview - wantFocus;

  const focusQs = shuffle(available(focusTopicIds)).slice(0, wantFocus);
  const previewQs = shuffle(available(previewTopicIds)).slice(0, wantPreview);

  // review: weighted sampling across covered topics
  const usedIds = new Set([...focusQs, ...previewQs].map((q) => q.id));
  const reviewCandidates = getTopicsUpToBlock(block.id)
    .filter((id) => !focusTopicIds.includes(id) && !previewTopicIds.includes(id));
  const reviewQs: UnifiedQuestion[] = [];
  if (wantReview > 0) {
    const pools = new Map<string, UnifiedQuestion[]>();
    for (const id of reviewCandidates) {
      const pool = unifiedQuestionBank.filter((q) => q.topicId === id && !blockedIds.has(q.id) && !usedIds.has(q.id));
      if (pool.length > 0) pools.set(id, shuffle(pool));
    }
    const weightOf = (id: string) => {
      const r = record(j, id);
      const err = r.attempts > 0 ? 1 - accuracy(r) : 0.15;
      const done = r.status === "mastered" ? 0.25 : 1;
      const boost = 1 + 0.5 * (j.boosted[id] ?? 0);
      return Math.max(0.05, importanceWeight(id) * (0.15 + err) * done * boost);
    };
    while (reviewQs.length < wantReview && pools.size > 0) {
      const entries = [...pools.entries()];
      const total = entries.reduce((s, [id]) => s + weightOf(id), 0);
      let pick = Math.random() * total;
      let chosen = entries[entries.length - 1][0];
      for (const [id] of entries) {
        pick -= weightOf(id);
        if (pick <= 0) { chosen = id; break; }
      }
      const pool = pools.get(chosen)!;
      reviewQs.push(pool.shift()!);
      if (pool.length === 0) pools.delete(chosen);
    }
    // shortfall spills to any covered topic (mastered included)
    if (reviewQs.length < wantReview) {
      const picked = new Set(reviewQs.map((q) => q.id));
      const extra = shuffle(unifiedQuestionBank.filter(
        (q) => reviewCandidates.includes(q.topicId) && !blockedIds.has(q.id) && !usedIds.has(q.id) && !picked.has(q.id),
      )).slice(0, wantReview - reviewQs.length);
      reviewQs.push(...extra);
    }
  }

  const questions = shuffle([...focusQs, ...reviewQs, ...previewQs]);
  return {
    questions,
    composition: { focus: focusQs.length, review: reviewQs.length, preview: previewQs.length },
    focusTopicIds,
    reviewTopicIds: [...new Set(reviewQs.map((q) => q.topicId))],
    previewTopicIds,
  };
}

// ============================================================
// MOCK UNLOCK — checkpoint-driven, never date-driven
// ============================================================

export function isMockUnlocked(j: JourneyState, mockId: string): boolean {
  const mock = checkpointMocks.find((m) => m.id === mockId);
  if (!mock) return false;
  const anchor = getBlock(mock.anchorBlockId);
  if (!anchor) return false;
  // every anchor core topic must be attempted (≥3) or mastered
  return anchor.topics
    .filter((t) => t.role === "core")
    .every((t) => {
      const r = record(j, t.topicId);
      return r.status === "mastered" || r.attempts >= 3;
    });
}

// ============================================================
// DECISION ENGINE — the autonomous coach
// ============================================================

function evaluateBlockCheckpoint(j: JourneyState): { decisions: DecisionEntry[]; advance: boolean } {
  const block = getBlock(j.currentBlockId) ?? learningBlocks[0];
  const core = block.topics.filter((t) => t.role === "core");
  const remaining = core.filter((t) => !isDone(j, t.topicId, block));
  const decisions: DecisionEntry[] = [];

  if (remaining.length > 0) return { decisions, advance: false };

  const mockId = block.checkpoint.mockId;
  if (mockId) {
    const mock = checkpointMocks.find((m) => m.id === mockId)!;
    const done = j.mocksDone[mockId];
    if (done && done.pct >= mock.passPct) {
      const nb = getNextBlock(block.id);
      decisions.push(makeDecision(
        "advance", `Block sealed: ${block.title} → ${nb ? nb.title : "GRADUATION"}`,
        `All core topics ≥ ${block.checkpoint.passPct}% and ${mock.title} passed (${done.pct}%). ${nb ? `Advancing to ${nb.title}.` : "Sections 2,3 are SEALED — Water Engineering starts now."}`,
        `core ${core.length}/${core.length} done · mock ${done.pct}% ≥ ${mock.passPct}%`,
        { blockId: block.id },
      ));
      return { decisions, advance: true };
    }
    if (!done) {
      decisions.push(makeDecision(
        "checkpoint-ready", `Checkpoint reached: ${mock.title}`,
        `Every core topic of ${block.title} is at ≥ ${block.checkpoint.passPct}%. Take ${mock.title} to seal this block — it is now unlocked.`,
        `core ${core.length}/${core.length} done · attempts ≥ ${block.checkpoint.minAttempts} each`,
        { blockId: block.id },
      ));
    } else {
      decisions.push(makeDecision(
        "hold", `Hold on ${block.title} — retry ${mock.title}`,
        `Core topics are done but ${mock.title} was ${done.pct}% (need ${mock.passPct}%). Sprints will target your weakest topics from this block first.`,
        `mock ${done.pct}% < ${mock.passPct}%`,
        { blockId: block.id },
      ));
    }
    return { decisions, advance: false };
  }

  const nb = getNextBlock(block.id);
  decisions.push(makeDecision(
    "advance", `Block sealed: ${block.title} → ${nb ? nb.title : "Next"}`,
    `All core topics ≥ ${block.checkpoint.passPct}%. ${nb ? `Advancing to ${nb.title}.` : ""}`,
    `core ${core.length}/${core.length} done`,
    { blockId: block.id },
  ));
  return { decisions, advance: true };
}

function advanceBlock(j: JourneyState): void {
  const nb = getNextBlock(j.currentBlockId);
  if (nb) {
    if (!j.completedBlockIds.includes(j.currentBlockId)) j.completedBlockIds.push(j.currentBlockId);
    j.currentBlockId = nb.id;
  }
}

/** Apply a sprint's topic results — returns the NEXT journey state + decisions to log */
export function applySprintOutcome(
  j: JourneyState,
  sprintTopicResults: Record<string, { correct: number; total: number }>,
): { next: JourneyState; decisions: DecisionEntry[] } {
  const next: JourneyState = {
    ...j,
    topicRecords: { ...j.topicRecords },
    boosted: { ...j.boosted },
    decisionLog: [...j.decisionLog],
    completedBlockIds: [...j.completedBlockIds],
    mocksDone: { ...j.mocksDone },
  };
  const decisions: DecisionEntry[] = [];
  const block = getBlock(next.currentBlockId) ?? learningBlocks[0];

  for (const [topicId, r] of Object.entries(sprintTopicResults)) {
    if (r.total <= 0) continue;
    const prev = record(next, topicId);
    const rec: TopicJourneyRecord = {
      attempts: prev.attempts + r.total,
      correct: prev.correct + r.correct,
      status: prev.status === "parked" ? "parked" : prev.status === "mastered" ? "mastered" : "learning",
    };
    next.topicRecords[topicId] = rec;
    const acc = accuracy(rec);
    const role = getTopicRole(topicId) ?? "minimal";
    const tier = tierOf(topicId);
    const title = getTopicMeta(topicId)?.title || topicId;

    // FAST-TRACK: easy + important → seal it, redirect the time
    if (rec.status !== "mastered" && role !== "minimal" && tier <= 3 && rec.attempts >= 4 && acc >= 0.85) {
      rec.status = "mastered";
      decisions.push(makeDecision(
        "fasttrack", `Fast-tracked: ${title}`,
        `You are clearly on top of this (${Math.round(acc * 100)}% accuracy). Sealing it now — the saved time goes to your high-yield topics.`,
        `${rec.correct}/${rec.attempts} correct · tier ${tier}`,
        { topicId },
      ));
      continue;
    }

    // BOOST: struggling + high-yield → extra questions every sprint
    if (tier <= 2 && acc < 0.5 && rec.attempts >= 6) {
      const level = (next.boosted[topicId] ?? 0) + 1;
      next.boosted[topicId] = level;
      decisions.push(makeDecision(
        "boost", `Boosted: ${title} (+${level})`,
        `High-yield topic at ${Math.round(acc * 100)}% — raising its question share in every sprint until you cross 70%. This topic feeds later sections, so it cannot be skipped.`,
        `${rec.correct}/${rec.attempts} correct · tier ${tier} (high yield)`,
        { topicId },
      ));
    }

    // PARK: struggling + low-yield → minimum exposure, time redirected
    if (tier === 4 && role === "minimal" && acc < 0.4 && rec.attempts >= 8 && rec.status !== "parked") {
      rec.status = "parked";
      decisions.push(makeDecision(
        "park", `Parked to background: ${title}`,
        `Low exam yield (tier 4) and still ${Math.round(acc * 100)}% after ${rec.attempts} questions. Parking it to occasional single-question exposure — your effort is better spent on PYQ-dense topics.`,
        `${rec.correct}/${rec.attempts} correct · tier 4 (low yield)`,
        { topicId },
      ));
    }

    // MASTERY: checkpoint rule
    if (rec.status !== "mastered" && role !== "minimal" && rec.attempts >= block.checkpoint.minAttempts && acc >= block.checkpoint.passPct / 100) {
      rec.status = "mastered";
      decisions.push(makeDecision(
        "mastery", `Mastered: ${title}`,
        `${Math.round(acc * 100)}% over ${rec.attempts} questions — above the ${block.checkpoint.passPct}% checkpoint bar. Counted as done.`,
        `${rec.correct}/${rec.attempts} correct`,
        { topicId },
      ));
    }
  }

  next.sprintsCompleted = j.sprintsCompleted + 1;

  const { decisions: cpDecisions, advance } = evaluateBlockCheckpoint(next);
  decisions.push(...cpDecisions);
  if (advance) advanceBlock(next);

  next.decisionLog = [...next.decisionLog, ...decisions].slice(-100);
  return { next, decisions };
}

/** Apply a mock result — may seal the block (advance) or hold with targeted repair */
export function applyMockOutcome(
  j: JourneyState,
  mockId: string,
  pct: number,
): { next: JourneyState; decisions: DecisionEntry[] } {
  const next: JourneyState = {
    ...j,
    topicRecords: { ...j.topicRecords },
    boosted: { ...j.boosted },
    decisionLog: [...j.decisionLog],
    completedBlockIds: [...j.completedBlockIds],
    mocksDone: { ...j.mocksDone },
  };
  const decisions: DecisionEntry[] = [];
  const mock = checkpointMocks.find((m) => m.id === mockId);
  next.mocksDone[mockId] = { pct, date: new Date().toISOString() };

  if (mock && pct >= mock.passPct) {
    decisions.push(makeDecision(
      "mock-pass", `${mock.title} — PASSED (${pct}%)`,
      `Cleared the ${mock.passPct}% bar. This block's concepts are sealed.`,
      `${pct}% ≥ ${mock.passPct}%`,
      { blockId: mock.anchorBlockId },
    ));
    const block = getBlock(next.currentBlockId);
    if (block && block.checkpoint.mockId === mockId) {
      const { decisions: cpDecisions, advance } = evaluateBlockCheckpoint(next);
      decisions.push(...cpDecisions);
      if (advance) advanceBlock(next);
    }
  } else if (mock) {
    decisions.push(makeDecision(
      "mock-retry", `${mock.title} — below bar (${pct}% < ${mock.passPct}%)`,
      `Not sealing the block yet. Your next sprints auto-target the weakest topics in this mock's scope; retake when sprints feel comfortable.`,
      `${pct}% < ${mock.passPct}%`,
      { blockId: mock.anchorBlockId },
    ));
  }

  next.decisionLog = [...next.decisionLog, ...decisions].slice(-100);
  return { next, decisions };
}

// ============================================================
// HORIZONS — soft goals the engine keeps "in mind" (not a timetable)
// ============================================================

export interface Horizons {
  today: string;
  nextUp: string[];
  milestone: string;
  tenDay: string;
  twentyDay: string;
}

export function getHorizons(j: JourneyState): Horizons {
  const focus = getJourneyFocus(j);
  const block = focus.block;
  const nextMock = checkpointMocks.find(
    (m) => !(j.mocksDone[m.id]?.pct >= m.passPct),
  );

  const queue = queueAfter(j, block).slice(0, 4);
  const nextUp = queue.map((q) => {
    const nb = getBlock(q.blockId);
    return `${q.topic.role === "core" ? "★" : q.topic.role === "fasttrack" ? "⚡" : "•"} ${q.topic.why.split("—")[0].trim()}${nb && nb.id !== block.id ? ` (next block: ${nb.title})` : ""}`;
  });

  const milestone = nextMock
    ? `${nextMock.title} — unlocks when "${getBlock(nextMock.anchorBlockId)?.title}" core topics are mastered${nextMock.id === "mock-1" ? " (you are " + blocksAway(j, nextMock.anchorBlockId) + ")" : ""}`
    : "All 4 mocks passed — Sections 2,3 sealed. Water Engineering awaits.";

  return {
    today: focus.primary.length > 0
      ? `Master: ${focus.primary.map((t) => t.why.split("—")[0].trim()).join(" + ")}${focus.review.length > 0 ? ` · keep ${focus.review[0].topic.why.split("—")[0].trim()} warm` : ""}`
      : `Checkpoint work: ${block.checkpoint.label}`,
    nextUp,
    milestone,
    tenDay: `Water-Engineering ready — every gateway block (water quality, treatment chemistry, growth design) sealed at ≥70%`,
    twentyDay: `Sections 2,3 sealed at 12+/15 pace — 20 sprints + 4 mocks done, fluid mechanics and treatment design start with full command`,
  };
}

function blocksAway(j: JourneyState, blockId: string): string {
  const idx = learningBlocks.findIndex((b) => b.id === blockId);
  const cur = learningBlocks.findIndex((b) => b.id === j.currentBlockId);
  const d = idx - cur;
  return d <= 0 ? "the current checkpoint" : `${d} block${d > 1 ? "s" : ""} away`;
}
