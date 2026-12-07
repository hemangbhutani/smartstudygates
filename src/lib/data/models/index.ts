// ============================================================
// GATE ES 2027 · MODEL NOTEBOOK — library index
// ------------------------------------------------------------
// Aggregates every ModelRecord, resolves each model's pyqQIds
// against the LIVE question bank (real PYQ + official answer),
// and derives the 5-level filter option lists.
// ============================================================

import { FM_MODELS_A } from "./fm-models-a";
import { FM_MODELS_B } from "./fm-models-b";
import { FM_MODELS_C } from "./fm-models-c";
import { FM_MODELS_D } from "./fm-models-d";
// ---- whole-syllabus batches (S1/S4/S5/S6/S7 + Maths·GA) ----
import { HYD_MODELS } from "./hyd-models";
import { GW_MODELS } from "./gw-models";
import { WQ_MODELS } from "./wq-models";
import { WT_MODELS } from "./wt-models";
import { WW_MODELS } from "./ww-models";
import { SWM_MODELS } from "./swm-models";
import { AIR_NOISE_MODELS } from "./air-noise-models";
import { MSGA_MODELS } from "./msga-models";
import type { ModelRecord, ModelPyqEntry } from "./types";

import { ALL_QUESTIONS, topicContent } from "../gate-es";
import { BLOCK_META, CLUSTERS, TOPIC_META } from "../gate-es/registry";
import type { GQuestion } from "../gate-es/types";

export * from "./types";

// ---------- the full notebook ----------

export const ALL_MODELS: ModelRecord[] = [
  ...FM_MODELS_A,
  ...FM_MODELS_B,
  ...FM_MODELS_C,
  ...FM_MODELS_D,
  // whole-syllabus expansion — one family of files per cluster/section
  ...HYD_MODELS,      // S4 surface water & hydrology
  ...GW_MODELS,       // S4 groundwater
  ...WQ_MODELS,       // S5 water quality parameters
  ...WT_MODELS,       // S5 water treatment
  ...WW_MODELS,       // S5 wastewater collection & treatment
  ...SWM_MODELS,      // S7 solid waste
  ...AIR_NOISE_MODELS, // S6 air + noise
  ...MSGA_MODELS,     // S1 mathematics + GA
].sort((a, b) => a.order - b.order);

/** live bank lookup: question id → bank GQuestion */
const Q_MAP = new Map<string, GQuestion & { topicId: string; blockId: string }>(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

/** resolve one model's PYQ ids into display entries (year + official answer) */
export function modelPyqs(model: ModelRecord): ModelPyqEntry[] {
  const out: ModelPyqEntry[] = [];
  for (const qId of model.pyqQIds) {
    const q = Q_MAP.get(qId);
    if (!q) continue;
    out.push({
      qId: q.id,
      year: q.pyqYear ?? "GATE",
      marks: q.marks,
      q: q.q,
      answer: typeof q.answer === "number" ? q.options[q.answer] ?? String(q.answer) : String(q.answer),
      options: q.options,
    });
  }
  return out;
}

/** every model → which actual PYQs it answers, precomputed */
export const MODEL_PYQ_MAP = new Map<string, ModelPyqEntry[]>(
  ALL_MODELS.map((m) => [m.id, modelPyqs(m)])
);

// ---------- hierarchy labels (for cards + filters) ----------

export interface ModelHierarchy {
  cluster: string;
  clusterId: string;
  section: number;
  sectionLabel: string;
  block: string;
  blockId: string;
  topic: string;
  topicId: string;
  subtopic: string;
  subtopicId: string;
}

export function modelHierarchy(m: ModelRecord): ModelHierarchy {
  const block = BLOCK_META(m.blockId);
  const topicMeta = TOPIC_META(m.topicId);
  const sub = topicContent(m.topicId)?.subtopics.find((s) => s.id === m.subtopicId);
  const cluster = CLUSTERS.find((c) => c.id === m.clusterId);
  return {
    cluster: cluster?.short ?? m.clusterId,
    clusterId: m.clusterId,
    section: block?.section ?? 0,
    sectionLabel: block?.sectionLabel ?? `S${block?.section ?? "?"}`,
    block: block?.label ?? m.blockId,
    blockId: m.blockId,
    topic: topicMeta?.label ?? m.topicId,
    topicId: m.topicId,
    subtopic: sub?.label ?? m.subtopicId,
    subtopicId: m.subtopicId,
  };
}

// ---------- filter option lists ----------

export interface FilterOption {
  id: string;
  label: string;
  count: number;
}

function distinct(fn: (m: ModelRecord, h: ModelHierarchy) => { id: string; label: string }[]): FilterOption[] {
  const map = new Map<string, FilterOption>();
  for (const m of ALL_MODELS) {
    const h = modelHierarchy(m);
    for (const { id, label } of fn(m, h)) {
      const ex = map.get(id);
      if (ex) ex.count += 1;
      else map.set(id, { id, label, count: 1 });
    }
  }
  return [...map.values()];
}

export const MODEL_CLUSTERS = distinct((_m, h) => [{ id: h.clusterId, label: h.cluster }]);
export const MODEL_SECTIONS = distinct((_m, h) => [{ id: String(h.section), label: `Section ${h.section} · ${h.sectionLabel}` }]);
export const MODEL_BLOCKS = distinct((_m, h) => [{ id: h.blockId, label: h.block }]);
export const MODEL_TOPICS = distinct((_m, h) => [{ id: h.topicId, label: h.topic }]);
export const MODEL_SUBTOPICS = distinct((_m, h) => [{ id: h.subtopicId, label: h.subtopic }]);

/** families (multi-select second axis) */
export const MODEL_FAMILIES = distinct((_m) => [{ id: _m.family, label: _m.family }]);

// ---------- filtering engine ----------

export interface ModelFilters {
  clusterId?: string;
  section?: string; // numeric string
  blockId?: string;
  topicId?: string;
  subtopicId?: string;
  origin?: "pyq" | "new";
  difficulty?: "easy" | "medium" | "hard";
  search?: string;
}

export function filterModels(f: ModelFilters): ModelRecord[] {
  const q = (f.search ?? "").trim().toLowerCase();
  return ALL_MODELS.filter((m) => {
    const h = modelHierarchy(m);
    if (f.clusterId && h.clusterId !== f.clusterId) return false;
    if (f.section && String(h.section) !== f.section) return false;
    if (f.blockId && h.blockId !== f.blockId) return false;
    if (f.topicId && h.topicId !== f.topicId) return false;
    if (f.subtopicId && h.subtopicId !== f.subtopicId) return false;
    if (f.origin && m.origin !== f.origin) return false;
    if (f.difficulty && m.difficulty !== f.difficulty) return false;
    if (q) {
      const hay = [
        m.id, m.family, m.title, m.statement, h.cluster, h.block, h.topic, h.subtopic,
        ...m.pyqQIds, ...m.variants.map((v) => v.title),
      ].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

// ---------- notebook stats ----------

export const MODEL_STATS = {
  total: ALL_MODELS.length,
  fromPyq: ALL_MODELS.filter((m) => m.origin === "pyq").length,
  newModels: ALL_MODELS.filter((m) => m.origin === "new").length,
  variants: ALL_MODELS.reduce((a, m) => a + m.variants.length, 0),
  pyqsAnswered: new Set(ALL_MODELS.flatMap((m) => m.pyqQIds)).size,
  visuals: ALL_MODELS.reduce((a, m) => a + m.visuals.length, 0),
  traps: ALL_MODELS.reduce((a, m) => a + m.traps.length, 0),
};
