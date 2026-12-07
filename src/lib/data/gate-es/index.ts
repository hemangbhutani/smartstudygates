// ============================================================
// GATE ES 2027 · TOPIC CONTENT INDEX
// ------------------------------------------------------------
// Single lookup for deep topic bundles, block-level content
// stats (the "how much, not what" numbers the Block Dashboard
// shows), derived flashcards, and lecture deep-link wiring.
// ============================================================

import type { GTopic, GQuestion } from "./types";
import { BLOCKS, TOPICS, TOPIC_META } from "./registry";

import { FM_A } from "./content/fm-a";
import { FM_B } from "./content/fm-b";
import { FM_C } from "./content/fm-c";
import { MATHS_GA } from "./content/maths-ga";
import { GA_ONLY } from "./content/ga-content";
import { ADDON } from "./content/addon";
import { SURFACE } from "./content/surface";
import { GROUND_GLOBAL } from "./content/ground-global";
import { WQ } from "./content/wq";
import { WT } from "./content/wt";
import { WW } from "./content/ww";
import { KIN } from "./content/kinetics";
import { DE_NM } from "./content/maths-de-nm";
import { PS } from "./content/maths-ps";
import { AIR_A } from "./content/air-a";
import { AIR_B } from "./content/air-b";
import { SWM_HAZ } from "./content/swm-haz";
import { EMS_LAW } from "./content/ems-law";
import { ENERGY_SUS } from "./content/energy-sus";
import { GLOBAL_ISSUES } from "./content/global-issues";

// ---------- deep content registry ----------

export const ALL_TOPIC_CONTENT: GTopic[] = [
  ...FM_A,
  ...FM_B,
  ...FM_C,
  ...MATHS_GA,
  ...GA_ONLY,
  ...ADDON,
  ...SURFACE,
  ...GROUND_GLOBAL,
  ...WQ,
  ...WT,
  ...WW,
  ...KIN,
  ...DE_NM,
  ...PS,
  ...AIR_A,
  ...AIR_B,
  ...SWM_HAZ,
  ...EMS_LAW,
  ...ENERGY_SUS,
  ...GLOBAL_ISSUES,
];

const CONTENT_MAP = new Map(ALL_TOPIC_CONTENT.map((t) => [t.id, t]));

export function topicContent(topicId: string): GTopic | null {
  return CONTENT_MAP.get(topicId) ?? null;
}

export function topicQuestions(topicId: string): GQuestion[] {
  return CONTENT_MAP.get(topicId)?.questions ?? [];
}

/** all questions across all deep topics, tagged with block/topic */
export interface TaggedQuestion extends GQuestion {
  topicId: string;
  blockId: string;
}
export const ALL_QUESTIONS: TaggedQuestion[] = ALL_TOPIC_CONTENT.flatMap((t) =>
  t.questions.map((q) => ({ ...q, topicId: t.id, blockId: t.blockId }))
);

export const ALL_FORMULAS = ALL_TOPIC_CONTENT.flatMap((t) =>
  t.formulas.map((f) => ({ ...f, topicId: t.id, label: t.label }))
);

export const ALL_FLOWCHARTS = ALL_TOPIC_CONTENT.flatMap((t) =>
  t.flowcharts.map((f) => ({ ...f, topicId: t.id, label: t.label }))
);

// ---------- derived flashcards ----------

export interface GFlashcard {
  id: string;
  topicId: string;
  blockId: string;
  kind: "takeaway" | "formula" | "trap" | "tip";
  front: string;
  back: string;
}

export const ALL_FLASHCARDS: GFlashcard[] = ALL_TOPIC_CONTENT.flatMap((t) => [
  ...t.takeaways.map((s, i) => ({
    id: `${t.id}-tk-${i}`,
    topicId: t.id,
    blockId: t.blockId,
    kind: "takeaway" as const,
    front: `Key takeaway — ${t.label}`,
    back: s,
  })),
  ...t.formulas.map((f, i) => ({
    id: `${t.id}-fm-${i}`,
    topicId: t.id,
    blockId: t.blockId,
    kind: "formula" as const,
    front: f.name,
    back: `${f.expr}${f.note ? `\n${f.note}` : ""}`,
  })),
  ...t.traps.map((tr, i) => ({
    id: `${t.id}-tr-${i}`,
    topicId: t.id,
    blockId: t.blockId,
    kind: "trap" as const,
    front: `TRAP — ${tr.text.slice(0, 80)}`,
    back: tr.fix,
  })),
]);

// ---------- block content stats (Block Dashboard numbers) ----------

export interface BlockContentStats {
  topics: number;
  fullTopics: number;
  hours: number;
  notes: number;
  flowcharts: number;
  formulas: number;
  shortNoteBlocks: number;
  takeaways: number;
  traps: number;
  gateTips: number;
  subtopics: number;
  questions: { total: number; pyq: number; nyq: number; practice: number; theory: number; numerical: number };
  practiceSets: number;
  tests: number;
}

export function blockStats(blockId: string): BlockContentStats {
  const metas = TOPICS.filter((t) => t.blockId === blockId);
  const deep = metas
    .map((m) => CONTENT_MAP.get(m.id))
    .filter((t): t is GTopic => Boolean(t));
  const qs = deep.flatMap((t) => t.questions);
  return {
    topics: metas.length,
    fullTopics: deep.length,
    hours: metas.reduce((a, m) => a + m.hours, 0),
    notes: deep.reduce((a, t) => a + t.notes.length, 0),
    flowcharts: deep.reduce((a, t) => a + t.flowcharts.length, 0),
    formulas: deep.reduce((a, t) => a + t.formulas.length, 0),
    shortNoteBlocks: deep.reduce((a, t) => a + t.shortNotes.length, 0),
    takeaways: deep.reduce((a, t) => a + t.takeaways.length, 0),
    traps: deep.reduce((a, t) => a + t.traps.length, 0),
    gateTips: deep.reduce((a, t) => a + t.gateTips.length, 0),
    subtopics: deep.reduce((a, t) => a + t.subtopics.length, 0),
    questions: {
      total: qs.length,
      pyq: qs.filter((q) => q.kind === "pyq").length,
      nyq: qs.filter((q) => q.kind === "nyq").length,
      practice: qs.filter((q) => q.kind === "practice").length,
      theory: qs.filter((q) => q.kind === "theory").length,
      numerical: qs.filter((q) => q.kind === "numerical").length,
    },
    practiceSets: deep.reduce((a, t) => a + t.practiceSets.length, 0),
    tests: deep.length,
  };
}

// ---------- lecture deep-links (FM one-shot + OCF real stamps) ----------

import { FM_OS_STAMPS, OCF_1_STAMPS, OCF_2_STAMPS, ytAt } from "../staged/fm-block-timestamps";
import { FM_ONESHOT_URL, OCF_1_URL, OCF_2_URL } from "../staged/lecture-source";

export interface TopicLectureLink {
  label: string;
  stamp: string;
  minutes: number;
  plan: string;
  url: string;
  why: string;
}

/** topicId → one-shot chapter ids (FM_OS_STAMPS ids) */
const FM_TOPIC_STAMPS: Record<string, string[]> = {
  "fm-props": ["os-props", "os-newton", "os-nonnewt"],
  "fm-manometry": ["os-pressure", "os-hydrolaw", "os-manometer"],
  "fm-hydrostatic": ["os-hydroforces", "os-curved", "os-buoyancy"],
  "fm-kinematics": ["os-kinhead", "os-matderiv", "os-flowtypes", "os-diffhead", "os-continuity", "os-velpot"],
  "fm-bernoulli": ["os-cvmom", "os-inviscid", "os-bernoulli"],
  "fm-pipes": ["os-pipeshead", "os-darcy", "os-minor"],
  "fm-laminar": ["os-laminar", "os-turbulent", "os-bl", "os-dim"],
};

// seconds → "H:MM:SS" display stamp
const secToStamp = (sec: number): string => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
};

const ocfStamps = (stampList: typeof OCF_1_STAMPS) =>
  stampList.map((s) => ({ label: s.label, startSec: s.sec, stamp: secToStamp(s.sec) }));

const OCF_TOPIC_STAMPS: Record<string, { url: string; stamps: { label: string; startSec: number; stamp: string }[] }> = {
  "ocf-uniform": { url: OCF_1_URL, stamps: ocfStamps(OCF_1_STAMPS) },
  "ocf-energy": { url: OCF_1_URL, stamps: ocfStamps(OCF_1_STAMPS) },
  "ocf-jump": { url: OCF_2_URL, stamps: ocfStamps(OCF_2_STAMPS) },
};

export function topicLectureLinks(topicId: string): TopicLectureLink[] {
  const fmIds = FM_TOPIC_STAMPS[topicId];
  if (fmIds) {
    return FM_OS_STAMPS
      .filter((s) => fmIds.includes(s.id))
      .map((s) => ({
        label: s.label,
        stamp: s.stamp,
        minutes: s.engagedMin || s.durMin,
        plan: s.plan,
        url: ytAt(FM_ONESHOT_URL, s.startSec),
        why: s.why,
      }));
  }
  const ocf = OCF_TOPIC_STAMPS[topicId];
  if (ocf) {
    return ocf.stamps.map((s) => ({
      label: s.label,
      stamp: s.stamp,
      minutes: 0,
      plan: "watch",
      url: ytAt(ocf.url, s.startSec),
      why: "OCF lecture chapter — open channel flow.",
    }));
  }
  return [];
}

// ---------- re-exports ----------

export { CLUSTERS, BLOCKS, TOPICS, TOPIC_META, BLOCK_META, CLUSTER_BLOCKS, BLOCK_TOPICS, blockOfTopic, nextTopicOf, prevTopicOf } from "./registry";
export type { GTopic, GQuestion, GCluster, GClusterId, GBlockMeta, GTopicMeta } from "./types";
