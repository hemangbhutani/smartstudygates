import type { Topic } from "@/lib/types";
import { mbM1 } from "./mb-m1";
import { mbM2 } from "./mb-m2";
import { mbM3 } from "./mb-m3";
import { mbM4 } from "./mb-m4";
import { mbM5 } from "./mb-m5";

/**
 * All Environmental Microbiology topics (GATE ES Section 3).
 * Module 1 — Prokaryotic & Eukaryotic Microorganisms (6 topics)
 * Module 2 — Cell Chemistry & Cell Biology (11 topics)
 * Module 3 — Microbial Metabolism (9 topics)
 * Module 4 — Growth & Control of Microorganisms (9 topics)
 * Module 5 — Microbiology & Health (4 topics)
 * Total: 39 topics across 5 modules.
 */
export const microbiologyTopics: Topic[] = [
  ...mbM1,
  ...mbM2,
  ...mbM3,
  ...mbM4,
  ...mbM5,
];

/** Total topic count for the Microbiology subject. */
export const microbiologyTopicCount = microbiologyTopics.length;

/**
 * Lookup a single microbiology topic by id (e.g. "mb-m4-t6").
 * Returns undefined if not found.
 */
export function getMicrobiologyTopic(id: string): Topic | undefined {
  return microbiologyTopics.find((t) => t.id === id);
}

/** All microbiology topics for a given module id (e.g. "mb-m4"). */
export function getMicrobiologyTopicsByModule(moduleId: string): Topic[] {
  return microbiologyTopics.filter((t) => t.moduleId === moduleId);
}

/** Total number of NoteBlocks across all microbiology topics (for stats). */
export const microbiologyTotalNoteBlocks: number = microbiologyTopics.reduce(
  (sum, t) => sum + t.content.length,
  0
);

/** Total number of formulas across all microbiology topics. */
export const microbiologyTotalFormulas: number = microbiologyTopics.reduce(
  (sum, t) => sum + (t.formulas?.length ?? 0),
  0
);
