"use client";

import * as React from "react";
import {
  useNotesStore,
  computeStreak,
  computeWeeklyStudyDays,
  type QuizResult,
} from "@/store/notes-store";
import { getTopic, getTopicMeta, getModule, subjects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Flame,
  TrendingUp,
  Calendar,
  Trophy,
  Target,
  AlertTriangle,
  ChevronRight,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

/** Study streak widget — current streak, longest, this-week calendar. */
export function StudyStreakWidget() {
  const studyDays = useNotesStore((s) => s.studyDays);
  const readTopics = useNotesStore((s) => s.readTopics);
  const streak = React.useMemo(() => computeStreak(studyDays), [studyDays]);

  // Last 14 days mini-calendar
  const days = React.useMemo(() => {
    const out: { date: string; studied: boolean; isToday: boolean }[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const ds = `${y}-${m}-${day}`;
      out.push({
        date: ds,
        studied: studyDays.includes(ds),
        isToday: i === 0,
      });
    }
    return out;
  }, [studyDays]);

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg",
              streak.current > 0
                ? "bg-gradient-to-br from-orange-400 to-rose-500 text-white"
                : "bg-muted text-muted-foreground"
            )}
          >
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-bold leading-none">
              {streak.current} day{streak.current !== 1 ? "s" : ""}
            </div>
            <div className="text-[10px] text-muted-foreground">Current streak</div>
          </div>
        </div>
        <div className="flex gap-3 text-right">
          <div>
            <div className="flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Trophy className="h-3 w-3" />
              {streak.longest}
            </div>
            <div className="text-[9px] text-muted-foreground">Longest</div>
          </div>
          <div>
            <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Calendar className="h-3 w-3" />
              {streak.thisWeek}/7
            </div>
            <div className="text-[9px] text-muted-foreground">This week</div>
          </div>
        </div>
      </div>

      {/* 14-day mini calendar */}
      <div className="mb-1 flex justify-between gap-0.5">
        {days.map((d) => (
          <div
            key={d.date}
            title={d.date}
            className={cn(
              "h-5 flex-1 rounded-sm transition-colors",
              d.studied
                ? "bg-gradient-to-b from-emerald-400 to-emerald-500"
                : "bg-muted",
              d.isToday && "ring-2 ring-primary ring-offset-1 ring-offset-background"
            )}
          />
        ))}
      </div>
      <div className="flex justify-between text-[8px] text-muted-foreground">
        <span>14d ago</span>
        <span>Today</span>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-2 text-[11px]">
        <span className="text-muted-foreground">
          Total study days: {" "}
          <strong className="text-foreground">{studyDays.length}</strong>
        </span>
        <span className="text-muted-foreground">
          Topics read: {" "}
          <strong className="text-foreground">{readTopics.length}</strong>
        </span>
      </div>
    </div>
  );
}

/** Performance widget — quiz history stats + weak areas. */
export function PerformanceWidget() {
  const quizHistory = useNotesStore((s) => s.quizHistory);
  const subject = useNotesStore((s) => s.subject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);

  const subjectQuizzes = quizHistory.filter((q) => q.subjectId === subject);
  const avgPct =
    subjectQuizzes.length > 0
      ? Math.round(
          subjectQuizzes.reduce((s, q) => s + q.pct, 0) / subjectQuizzes.length
        )
      : 0;
  const lastQuiz = subjectQuizzes[subjectQuizzes.length - 1] || null;

  // Weak areas: topics with accuracy < 50% across all quizzes (min 1 attempt)
  const weakAreas = React.useMemo(() => {
    const topicStats: Record<
      string,
      { correct: number; total: number; subjectId: string }
    > = {};
    for (const q of subjectQuizzes) {
      for (const [tid, tr] of Object.entries(q.topicResults)) {
        const s = topicStats[tid] || { correct: 0, total: 0, subjectId: q.subjectId };
        s.correct += tr.correct;
        s.total += tr.total;
        topicStats[tid] = s;
      }
    }
    return Object.entries(topicStats)
      .map(([tid, s]) => ({
        topicId: tid,
        correct: s.correct,
        total: s.total,
        pct: s.total ? Math.round((s.correct / s.total) * 100) : 0,
      }))
      .filter((t) => t.pct < 60)
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 4);
  }, [subjectQuizzes]);

  if (quizHistory.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold leading-none">Performance</div>
            <div className="text-[10px] text-muted-foreground">Quiz analytics</div>
          </div>
        </div>
        <div className="rounded-lg border border-dashed border-border bg-muted/30 p-4 text-center">
          <Target className="mx-auto mb-1.5 h-6 w-6 text-muted-foreground/60" />
          <p className="text-xs font-semibold">No quizzes yet</p>
          <p className="text-[10px] text-muted-foreground">
            Take your first quiz to track performance & weak areas
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setView("sprint")}
            className="mt-2 h-7 gap-1 text-[11px]"
          >
            Start a sprint <ChevronRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold leading-none">Performance</div>
            <div className="text-[10px] text-muted-foreground">
              {subjectQuizzes.length} quiz{subjectQuizzes.length !== 1 ? "zes" : ""}{" "}
              taken
            </div>
          </div>
        </div>
      </div>

      {/* Score summary */}
      <div className="mb-3 grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-muted/40 p-2 text-center">
          <div className="text-lg font-extrabold tabular-nums text-foreground">
            {avgPct}%
          </div>
          <div className="text-[9px] uppercase tracking-wide text-muted-foreground">
            Avg score
          </div>
        </div>
        <div className="rounded-lg bg-muted/40 p-2 text-center">
          <div className="text-lg font-extrabold tabular-nums text-foreground">
            {lastQuiz ? lastQuiz.pct : 0}%
          </div>
          <div className="text-[9px] uppercase tracking-wide text-muted-foreground">
            Last quiz
          </div>
        </div>
        <div className="rounded-lg bg-muted/40 p-2 text-center">
          <div
            className={cn(
              "text-lg font-extrabold tabular-nums",
              avgPct >= 70
                ? "text-emerald-600 dark:text-emerald-400"
                : avgPct >= 50
                ? "text-amber-600 dark:text-amber-400"
                : "text-rose-600 dark:text-rose-400"
            )}
          >
            {avgPct >= 70 ? "A" : avgPct >= 60 ? "B" : avgPct >= 50 ? "C" : "D"}
          </div>
          <div className="text-[9px] uppercase tracking-wide text-muted-foreground">
            Grade
          </div>
        </div>
      </div>

      {/* Trend sparkline */}
      {subjectQuizzes.length >= 2 ? (
        <div className="mb-3">
          <div className="mb-1 text-[9px] uppercase tracking-wide text-muted-foreground">
            Score trend
          </div>
          <div className="flex h-10 items-end gap-0.5">
            {subjectQuizzes.slice(-12).map((q, i) => (
              <motion.div
                key={q.id}
                initial={{ height: 0 }}
                animate={{ height: `${Math.max(4, q.pct)}%` }}
                transition={{ delay: i * 0.03, duration: 0.3 }}
                className={cn(
                  "flex-1 rounded-sm",
                  q.pct >= 70
                    ? "bg-emerald-500"
                    : q.pct >= 50
                    ? "bg-amber-500"
                    : "bg-rose-500"
                )}
                title={`${q.pct}%`}
              />
            ))}
          </div>
        </div>
      ) : null}

      {/* Weak areas */}
      {weakAreas.length > 0 ? (
        <div className="border-t border-border pt-2.5">
          <div className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-400">
            <AlertTriangle className="h-3 w-3" /> Focus areas
          </div>
          <ul className="space-y-1">
            {weakAreas.map((w) => {
              const topic = getTopic(w.topicId);
              const meta = getTopicMeta(w.topicId);
              const mod = topic ? getModule(topic.moduleId) : null;
              if (!topic || !mod) return null;
              return (
                <li key={w.topicId}>
                  <button
                    onClick={() => setActiveTopic(topic.id, mod.id)}
                    className="group flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left transition-colors hover:bg-accent/50"
                  >
                    <span
                      className={cn(
                        "flex h-5 min-w-[28px] items-center justify-center rounded text-[9px] font-bold tabular-nums",
                        w.pct < 40
                          ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                      )}
                    >
                      {w.pct}%
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[11px] font-medium">
                      {topic.title}
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground group-hover:text-primary" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="border-t border-border pt-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            <Award className="h-3 w-3" /> No weak areas — keep it up!
          </div>
        </div>
      )}
    </div>
  );
}

/** Weekly goal widget — shows progress toward a configurable weekly target. */
export function WeeklyGoalWidget() {
  const studyDays = useNotesStore((s) => s.studyDays);
  const weeklyGoal = useNotesStore((s) => s.weeklyGoal);
  const setView = useNotesStore((s) => s.setView);
  const weekly = React.useMemo(
    () => computeWeeklyStudyDays(studyDays),
    [studyDays]
  );
  const pct = weeklyGoal ? Math.min(100, Math.round((weekly.count / weeklyGoal) * 100)) : 0;
  const remaining = Math.max(0, weeklyGoal - weekly.count);
  const met = weekly.count >= weeklyGoal;

  // Day-of-week labels (Mon-Sun)
  const now = new Date();
  const dayOfWeek = now.getDay();
  const offsetToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() + offsetToMonday);
  const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const fmt = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    return { label: dayLabels[i], date: fmt(d), studied: studyDays.includes(fmt(d)), isToday: fmt(d) === fmt(now) };
  });

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg",
              met
                ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white"
                : "bg-muted text-muted-foreground"
            )}
          >
            <Target className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-bold leading-none">
              {weekly.count}/{weeklyGoal}
            </div>
            <div className="text-[10px] text-muted-foreground">
              Weekly goal
            </div>
          </div>
        </div>
        <button
          onClick={() => setView("settings")}
          className="rounded-md border border-border px-2 py-1 text-[10px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          Adjust
        </button>
      </div>

      {/* Progress ring / bar */}
      <div className="mb-3 flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              strokeWidth="3.5"
              className="stroke-muted"
            />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={`${(pct / 100) * 97.4} 97.4`}
              className={cn(
                "transition-all duration-500",
                met
                  ? "stroke-emerald-500"
                  : pct >= 50
                  ? "stroke-amber-500"
                  : "stroke-rose-500"
              )}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-xs font-extrabold tabular-nums">
            {pct}%
          </div>
        </div>
        <div className="min-w-0 flex-1">
          {met ? (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Award className="h-4 w-4" /> Goal achieved!
            </div>
          ) : (
            <div className="text-xs text-muted-foreground">
              <strong className="text-foreground">{remaining}</strong> more day
              {remaining !== 1 ? "s" : ""} to hit your goal
            </div>
          )}
          <div className="mt-0.5 text-[10px] text-muted-foreground">
            Week: {weekly.weekStart} → {weekly.weekEnd}
          </div>
        </div>
      </div>

      {/* 7-day weekday grid */}
      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((d) => (
          <div
            key={d.date}
            title={d.date}
            className={cn(
              "flex flex-col items-center gap-0.5 rounded-md py-1",
              d.studied
                ? "bg-emerald-100 dark:bg-emerald-950/40"
                : "bg-muted/50",
              d.isToday && "ring-2 ring-primary"
            )}
          >
            <span className="text-[8px] font-semibold uppercase text-muted-foreground">
              {d.label.charAt(0)}
            </span>
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                d.studied ? "bg-emerald-500" : "bg-muted-foreground/30"
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
