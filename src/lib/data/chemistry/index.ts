import type { Topic } from "@/lib/types";
import { chemM1 } from "./chem-m1";
import { chemM2 } from "./chem-m2";
import { chemM3 } from "./chem-m3";
import { chemM4 } from "./chem-m4";

/**
 * All Environmental Chemistry topics (GATE ES Section 2).
 * Module 1 — Fundamentals of Environmental Chemistry (7 topics)
 * Module 2 — Principles of Water Chemistry (8 topics)
 * Module 3 — Soil Chemistry (6 topics)
 * Module 4 — Atmospheric Chemistry (3 topics)
 * Total: 24 topics across 4 modules.
 */
export const chemistryTopics: Topic[] = [
  ...chemM1,
  ...chemM2,
  ...chemM3,
  ...chemM4,
];

/** Total topic count for the Chemistry subject. */
export const chemistryTopicCount = chemistryTopics.length;

/**
 * Lookup a single chemistry topic by id (e.g. "chem-m2-t4").
 * Returns undefined if not found.
 */
export function getChemistryTopic(id: string): Topic | undefined {
  return chemistryTopics.find((t) => t.id === id);
}

/** All chemistry topics for a given module id (e.g. "chem-m2"). */
export function getChemistryTopicsByModule(moduleId: string): Topic[] {
  return chemistryTopics.filter((t) => t.moduleId === moduleId);
}

/** Total number of NoteBlocks across all chemistry topics (for stats). */
export const chemistryTotalNoteBlocks: number = chemistryTopics.reduce(
  (sum, t) => sum + t.content.length,
  0
);

/** Total number of formulas across all chemistry topics. */
export const chemistryTotalFormulas: number = chemistryTopics.reduce(
  (sum, t) => sum + (t.formulas?.length ?? 0),
  0
);
