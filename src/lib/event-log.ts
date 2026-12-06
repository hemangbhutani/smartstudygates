// ============================================================
// §8 MEASUREMENT LAYER — client-side event logger
// ============================================================
export interface AnswerEventPayload {
  questionId: string;
  topicId: string;
  moduleId?: string;
  subjectId?: string;
  sprintId?: string;
  source?: string;
  difficulty?: string;
  correct: boolean;
  chosenAnswer?: string;
  shownAt?: string;
  answeredAt: string;
  durationMs?: number;
  timeBoxSec?: number;
  marks?: number;
}

export interface SprintEventPayload {
  sprintId: string;
  label?: string;
  mode: "daily" | "focus";
  startedAt: string;
  finishedAt: string;
  questionCount: number;
  attempted: number;
  correct: number;
  score: number;
  totalMarks: number;
  accuracy: number;
  timeTakenSec: number;
  avgDurationMs?: number;
}

function post(body: string) {
  try {
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

export function logAnswerEvent(event: AnswerEventPayload) {
  post(JSON.stringify({ type: "answer", event }));
}

export function logSprintEvent(sprint: SprintEventPayload) {
  post(JSON.stringify({ type: "sprint", sprint }));
}
