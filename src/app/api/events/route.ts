// ============================================================
// §8 MEASUREMENT LAYER — durable raw event log API
// ============================================================
// POST /api/events
//   { type: "answer", event: AnswerEventPayload }
//   { type: "sprint", sprint: SprintEventPayload }
// GET /api/events — health/counts
//
// Fire-and-forget from the client; failures are swallowed
// (200 with ok:false) so the study flow is never blocked.
// localStorage remains the primary read path.

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

function toIsoDate(v: unknown): Date | undefined {
  if (typeof v !== "string" || !v) return undefined;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  try {
    if (body?.type === "answer" && body.event?.questionId) {
      const e = body.event;
      await db.questionEvent.create({
        data: {
          questionId: String(e.questionId),
          topicId: String(e.topicId ?? ""),
          moduleId: e.moduleId ? String(e.moduleId) : null,
          subjectId: e.subjectId ? String(e.subjectId) : null,
          sprintId: e.sprintId ? String(e.sprintId) : null,
          source: e.source ? String(e.source) : null,
          difficulty: e.difficulty ? String(e.difficulty) : null,
          correct: Boolean(e.correct),
          chosenAnswer: e.chosenAnswer != null ? String(e.chosenAnswer).slice(0, 500) : null,
          shownAt: toIsoDate(e.shownAt),
          answeredAt: toIsoDate(e.answeredAt) ?? new Date(),
          durationMs: typeof e.durationMs === "number" ? Math.round(e.durationMs) : null,
          timeBoxSec: typeof e.timeBoxSec === "number" ? Math.round(e.timeBoxSec) : null,
          marks: typeof e.marks === "number" ? Math.round(e.marks) : null,
        },
      });
      return NextResponse.json({ ok: true });
    }

    if (body?.type === "sprint" && body.sprint?.sprintId) {
      const s = body.sprint;
      const data = {
        sprintId: String(s.sprintId),
        label: s.label ? String(s.label).slice(0, 300) : null,
        mode: s.mode === "focus" ? "focus" : "daily",
        startedAt: toIsoDate(s.startedAt) ?? new Date(),
        finishedAt: toIsoDate(s.finishedAt) ?? new Date(),
        questionCount: Number(s.questionCount ?? 0) | 0,
        attempted: Number(s.attempted ?? 0) | 0,
        correct: Number(s.correct ?? 0) | 0,
        score: Number(s.score ?? 0),
        totalMarks: Number(s.totalMarks ?? 0),
        accuracy: Number(s.accuracy ?? 0) | 0,
        timeTakenSec: Number(s.timeTakenSec ?? 0) | 0,
        avgDurationMs: typeof s.avgDurationMs === "number" ? Math.round(s.avgDurationMs) : null,
      };
      await db.sprintSession.upsert({
        where: { sprintId: data.sprintId },
        update: data,
        create: data,
      });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: "bad payload" }, { status: 400 });
  } catch (err) {
    // Swallow — never break the study flow. Client localStorage holds everything.
    console.error("[/api/events] write failed:", err);
    return NextResponse.json({ ok: false, error: "write failed" }, { status: 200 });
  }
}

export async function GET() {
  try {
    const [answers, sprints] = await Promise.all([
      db.questionEvent.count(),
      db.sprintSession.count(),
    ]);
    return NextResponse.json({ ok: true, answers, sprints });
  } catch (err) {
    console.error("[/api/events] read failed:", err);
    return NextResponse.json({ ok: false, answers: 0, sprints: 0 }, { status: 200 });
  }
}
