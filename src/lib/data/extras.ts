import { pyqBank } from "./pyq";
import { flashcards } from "./flashcards";

// ============================================================
// Helper selectors for PYQs and Flashcards
// ============================================================

/** All PYQs mapped to a specific topic */
export function getPYQsByTopic(topicId: string) {
  return pyqBank.filter((p) => p.topicId === topicId);
}

/** All PYQs mapped to a specific module */
export function getPYQsByModule(moduleId: string) {
  return pyqBank.filter((p) => p.moduleId === moduleId);
}

/** All PYQs for a given subject (chemistry | microbiology) */
export function getPYQsBySubject(subjectId: "chemistry" | "microbiology" | string) {
  return pyqBank.filter((p) => p.subjectId === subjectId);
}

/** All PYQs from a given year (2021-2026) */
export function getPYQsByYear(year: number) {
  return pyqBank.filter((p) => p.year === year);
}

/** All PYQs of a specific type (mcq | msq | nat) */
export function getPYQsByType(type: "mcq" | "msq" | "nat") {
  return pyqBank.filter((p) => p.type === type);
}

/** All PYQs matching any of the given tags (case-insensitive substring) */
export function getPYQsByTag(tag: string) {
  const lower = tag.toLowerCase();
  return pyqBank.filter((p) => p.tags.some((t) => t.toLowerCase().includes(lower)));
}

/** All flashcards mapped to a specific topic */
export function getFlashcardsByTopic(topicId: string) {
  return flashcards.filter((f) => f.topicId === topicId);
}

/** All flashcards mapped to a specific module */
export function getFlashcardsByModule(moduleId: string) {
  return flashcards.filter((f) => f.moduleId === moduleId);
}

/** All flashcards for a given subject (chemistry | microbiology) */
export function getFlashcardsBySubject(subjectId: "chemistry" | "microbiology" | string) {
  return flashcards.filter((f) => f.subjectId === subjectId);
}

/** All flashcards filtered by difficulty */
export function getFlashcardsByDifficulty(difficulty: "easy" | "medium" | "hard") {
  return flashcards.filter((f) => f.difficulty === difficulty);
}

/** Years covered by the PYQ bank, sorted newest-first */
export const yearsCovered = [...new Set(pyqBank.map((p) => p.year))].sort((a, b) => b - a);

/** Quick stats for dashboard / about pages */
export const pyqStats = {
  total: pyqBank.length,
  bySubject: {
    chemistry: pyqBank.filter((p) => p.subjectId === "chemistry").length,
    microbiology: pyqBank.filter((p) => p.subjectId === "microbiology").length,
  },
  byType: {
    mcq: pyqBank.filter((p) => p.type === "mcq").length,
    msq: pyqBank.filter((p) => p.type === "msq").length,
    nat: pyqBank.filter((p) => p.type === "nat").length,
  },
  byYear: yearsCovered.reduce(
    (acc, y) => {
      acc[y] = pyqBank.filter((p) => p.year === y).length;
      return acc;
    },
    {} as Record<number, number>,
  ),
};

export const flashcardStats = {
  total: flashcards.length,
  bySubject: {
    chemistry: flashcards.filter((f) => f.subjectId === "chemistry").length,
    microbiology: flashcards.filter((f) => f.subjectId === "microbiology").length,
  },
  byDifficulty: {
    easy: flashcards.filter((f) => f.difficulty === "easy").length,
    medium: flashcards.filter((f) => f.difficulty === "medium").length,
    hard: flashcards.filter((f) => f.difficulty === "hard").length,
  },
};
