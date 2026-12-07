"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { allTopics, getModule, subjects } from "@/lib/data";
import { getTopicAnalysis } from "@/lib/data/analysis";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CalendarDays,
  Target,
  Check,
  Circle,
  ChevronRight,
  Flame,
  TrendingUp,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { toast } from "sonner";

const GATE_EXAM_DATE = new Date("2027-02-06T09:00:00+05:30");
const DAY_MS = 86400000;

interface DayPlan {
  date: Date;
  dateStr: string;
  dayLabel: string;
  topicId: string | null;
  topicTitle: string;
  moduleTitle: string;
  isToday: boolean;
  isPast: boolean;
  isExamDay: boolean;
  priority: number;
}

export function StudyPlanner() {
  const subject = useNotesStore((s) => s.subject);
  const readTopics = useNotesStore((s) => s.readTopics);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);
  const [daysAhead, setDaysAhead] = React.useState(14);

  // Generate study plan
  const plan = React.useMemo<DayPlan[]>(() => {
    // Get ranked topics for this subject (unread first, by priority)
    const subjectTopics = allTopics.filter((t) => t.subjectId === subject);
    const ranked = subjectTopics
      .map((t) => {
        const analysis = getTopicAnalysis(t.id);
        const isRead = readTopics.includes(t.id);
        return {
          topic: t,
          priority: analysis ? analysis.priority : 0,
          isRead,
        };
      })
      .sort((a, b) => {
        // Unread first, then by priority
        if (a.isRead !== b.isRead) return a.isRead ? 1 : -1;
        return b.priority - a.priority;
      });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days: DayPlan[] = [];

    for (let i = 0; i < daysAhead; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const isExamDay = date.getTime() >= GATE_EXAM_DATE.getTime();
      const topic = isExamDay ? null : ranked[i % ranked.length];
      const mod = topic ? getModule(topic.topic.moduleId) : null;
      const dayLabel = date.toLocaleDateString("en-US", { weekday: "short" });
      const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

      days.push({
        date,
        dateStr,
        dayLabel,
        topicId: topic?.topic.id || null,
        topicTitle: topic?.topic.title || "Exam day!",
        moduleTitle: mod?.title || "",
        isToday: i === 0,
        isPast: i > 0 && date < today,
        isExamDay,
        priority: topic?.priority || 0,
      });
    }
    return days;
  }, [subject, readTopics, daysAhead]);

  const daysUntilExam = Math.max(
    0,
    Math.ceil((GATE_EXAM_DATE.getTime() - Date.now()) / DAY_MS)
  );

  return (
    <div className="rounded-xl border-2 border-teal-300/50 bg-gradient-to-br from-teal-50/50 to-cyan-50/30 p-4 dark:border-teal-800/40 dark:from-teal-950/20 dark:to-cyan-950/10">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm">
          <CalendarDays className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h2 className="text-base font-bold leading-tight">Study Planner</h2>
          <p className="text-[11px] text-muted-foreground">
            Auto-generated {daysAhead}-day schedule based on your priorities &amp; exam date
          </p>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-semibold uppercase text-rose-600 dark:text-rose-400">
            GATE ES 2027
          </span>
          <span className="text-sm font-extrabold tabular-nums text-rose-600 dark:text-rose-400">
            {daysUntilExam} days
          </span>
        </div>
      </div>

      {/* Duration selector */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
          Plan:
        </span>
        {[7, 14, 30, 60].map((n) => (
          <button
            key={n}
            onClick={() => setDaysAhead(n)}
            className={cn(
              "rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors",
              daysAhead === n
                ? "border-teal-500 bg-teal-100 text-teal-700 dark:border-teal-700 dark:bg-teal-950/40 dark:text-teal-300"
                : "border-border hover:border-teal-400/50 hover:bg-accent"
            )}
          >
            {n} days
          </button>
        ))}
      </div>

      {/* Plan timeline */}
      <div className="space-y-1.5 max-h-[500px] overflow-y-auto scroll-pretty pr-1">
        {plan.map((day, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.02 }}
          >
            <button
              onClick={() => {
                if (day.topicId) {
                  setActiveTopic(day.topicId, undefined);
                } else {
                  setView("dashboard");
                }
              }}
              disabled={day.isExamDay}
              className={cn(
                "group flex w-full items-center gap-3 rounded-lg border p-2.5 text-left transition-all",
                day.isExamDay
                  ? "border-rose-300/50 bg-rose-50/40 dark:border-rose-800/30 dark:bg-rose-950/10"
                  : day.isToday
                  ? "border-teal-400 bg-teal-50 dark:border-teal-700 dark:bg-teal-950/20"
                  : "border-border bg-card hover:border-teal-400/40 hover:bg-accent/40"
              )}
            >
              {/* Date */}
              <div
                className={cn(
                  "flex h-10 w-12 shrink-0 flex-col items-center justify-center rounded-md text-[10px] font-bold",
                  day.isExamDay
                    ? "bg-rose-500 text-white"
                    : day.isToday
                    ? "bg-teal-500 text-white"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <span className="leading-none">{day.dayLabel}</span>
                <span className="mt-0.5 text-[9px] leading-none">
                  {day.dateStr.split(" ")[1]}
                </span>
              </div>

              {/* Topic */}
              <div className="min-w-0 flex-1">
                {day.isExamDay ? (
                  <span className="flex items-center gap-1 text-[13px] font-bold text-rose-600 dark:text-rose-400">
                    <Flame className="h-3.5 w-3.5" /> GATE Exam Day! 🎯
                  </span>
                ) : (
                  <>
                    <div className="flex items-center gap-1.5">
                      {readTopics.includes(day.topicId || "") ? (
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle className="h-3 w-3 shrink-0 text-muted-foreground/40" />
                      )}
                      <span className="truncate text-[12.5px] font-semibold leading-tight">
                        {day.topicTitle}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-[10px] text-muted-foreground">
                      {day.moduleTitle}
                    </div>
                  </>
                )}
              </div>

              {/* Priority badge */}
              {!day.isExamDay && day.priority > 0 ? (
                <Badge
                  className={cn(
                    "h-5 shrink-0 text-[9px] font-bold",
                    day.priority >= 70
                      ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                      : day.priority >= 40
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                      : "bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300"
                  )}
                >
                  {day.priority >= 70 ? "🔥" : day.priority >= 40 ? "⚡" : "📘"}
                </Badge>
              ) : null}

              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-teal-500" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between border-t border-border pt-2 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <TrendingUp className="h-3 w-3" />
          {readTopics.length}/{allTopics.filter((t) => t.subjectId === subject).length} topics read
        </span>
        <button
          onClick={() => toast.success("Plan regenerated", { description: "Updated based on your latest progress" })}
          className="flex items-center gap-1 font-medium text-teal-600 hover:underline dark:text-teal-400"
        >
          <Clock className="h-3 w-3" /> Regenerate
        </button>
      </div>
    </div>
  );
}
