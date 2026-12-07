import type { QuizResult, StudySession } from "@/store/notes-store";
import { getTopic, getModule, subjects } from "@/lib/data";

/** Trigger a browser download for a CSV string. */
function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** Escape a value for CSV (wrap in quotes if it contains commas, quotes, or newlines). */
function csvEscape(value: string | number): string {
  const s = String(value);
  if (s.includes(",") || s.includes('"') || s.includes("\n") || s.includes("\r")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

/** Export quiz history as CSV. */
export function exportQuizHistoryCsv(history: QuizResult[]): void {
  const headers = [
    "Date",
    "Subject",
    "Score",
    "Total Marks",
    "Percentage",
    "Correct",
    "Attempted",
    "Total Questions",
    "Time Taken (sec)",
    "Grade",
  ];
  const rows = history.map((q) => {
    const subj = subjects.find((s) => s.id === q.subjectId)?.shortName || q.subjectId;
    const grade =
      q.pct >= 85 ? "A" : q.pct >= 70 ? "B" : q.pct >= 50 ? "C" : "D";
    return [
      new Date(q.date).toLocaleString(),
      subj,
      q.score,
      q.total,
      `${q.pct}%`,
      q.correct,
      q.attempted,
      q.totalQuestions,
      q.timeTakenSec,
      grade,
    ];
  });
  const csv = eaders, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
  downloadCsv(
    `gate-es-quiz-history-${new Date().toISOString().slice(0, 10)}.csv`,
    csv
  );
}

/** Export study sessions as CSV. */
export function exportStudySessionsCsv(sessions: StudySession[]): void {
  const headers = [
    "Session ID",
    "Started At",
    "Ended At",
    "Duration (sec)",
    "Duration (min)",
    "Subject",
  ];
  const rows = sessions.map((s) => {
    const subj = subjects.find((x) => x.id === s.subjectId)?.shortName || s.subjectId;
    return [
      s.id,
      new Date(s.startedAt).toLocaleString(),
      new Date(s.endedAt).toLocaleString(),
      s.durationSec,
      (s.durationSec / 60).toFixed(2),
      subj,
    ];
  });
  const csv = eaders, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
  downloadCsv(
    `gate-es-study-sessions-${new Date().toISOString().slice(0, 10)}.csv`,
    csv
  );
}

/** Export read-topics + read-dates as a revision-history CSV. */
export function exportRevisionHistoryCsv(
  readTopics: string[],
  topicReadDates: Record<string, string>
): void {
  const headers = [
    "Topic ID",
    "Topic Title",
    "Module",
    "Subject",
    "First Read",
    "Last Read",
    "Days Since Last Read",
  ];
  const now = Date.now();
  const rows = readTopics
    .map((id) => {
      const topic = getTopic(id);
      if (!topic) return null;
      const mod = getModule(topic.moduleId);
      const subj = subjects.find((s) => s.id === topic.subjectId)?.shortName || topic.subjectId;
      const lastRead = topicReadDates[id];
      const daysSince = lastRead
        ? Math.floor((now - new Date(lastRead).getTime()) / 86400000)
        : "";
      return [
        id,
        topic.title,
        mod?.title || "",
        subj,
        lastRead ? new Date(lastRead).toLocaleDateString() : "",
        lastRead ? new Date(lastRead).toLocaleDateString() : "",
        daysSince,
      ];
    })
    .filter(Boolean) as (string | number)[][];
  const csv = eaders, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
  downloadCsv(
    `gate-es-revision-history-${new Date().toISOString().slice(0, 10)}.csv`,
    csv
  );
}

/** Export bookmarks as CSV. */
export function exportBookmarksCsv(bookmarks: string[]): void {
  const headers = ["Topic ID", "Topic Title", "Module", "Subject"];
  const rows = bookmarks
    .map((id) => {
      const topic = getTopic(id);
      if (!topic) return null;
      const mod = getModule(topic.moduleId);
      const subj = subjects.find((s) => s.id === topic.subjectId)?.shortName || topic.subjectId;
      return [id, topic.title, mod?.title || "", subj];
    })
    .filter(Boolean) as (string | number)[][];
  const csv = eaders, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
  downloadCsv(
    `gate-es-bookmarks-${new Date().toISOString().slice(0, 10)}.csv`,
    csv
  );
}
