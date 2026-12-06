import type { Topic, SubjectId } from "@/lib/types";
import { chemistryTopics, getChemistryTopic } from "./chemistry";
import { microbiologyTopics, getMicrobiologyTopic } from "./microbiology";

// Unified topic accessors
export const allTopics: Topic[] = [...chemistryTopics, ...microbiologyTopics];

export function getTopic(id: string): Topic | undefined {
  return (
    getChemistryTopic(id) ||
    getMicrobiologyTopic(id) ||
    allTopics.find((t) => t.id === id)
  );
}

export function getTopicsBySubject(subjectId: SubjectId): Topic[] {
  return subjectId === "chemistry" ? chemistryTopics : microbiologyTopics;
}

export function getTopicsByModule(moduleId: string): Topic[] {
  return allTopics.filter((t) => t.moduleId === moduleId);
}

// Re-export subject/module index
export * from "./subjects";
export { chemistryTopics, microbiologyTopics };

// Aggregate stats
export const totalNoteBlocks = allTopics.reduce(
  (sum, t) => sum + t.content.length,
  0
);
export const totalFormulas = allTopics.reduce(
  (sum, t) => sum + (t.formulas?.length || 0),
  0
);
