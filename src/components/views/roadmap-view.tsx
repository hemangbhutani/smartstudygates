"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  roadmap15Days,
  roadmapFocusColors,
  roadmapFocusLabels,
  taskIcons,
  type RoadmapDay,
} from "@/lib/data/roadmap";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CalendarCheck,
  CheckCircle2,
  Circle,
  ChevronRight,
  Target,
  Clock,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { toast } from "sonner";

export function RoadmapView() {
  const setView = useNotesStore((s) => s.setView);
  const [completedDays, setCompletedDays] = React.useState<number[]>([]);

  // Load from localStorage
  React.useEffect(() => {
    const saved = localStorage.getItem("roadmap-completed-days");
    if (saved) {
      try {
        setCompletedDays(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  const toggleDay = (day: number) => {
    setCompletedDays((prev) => {
      const next = prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day];
      localStorage.setItem("roadmap-completed-days", JSON.stringify(next));
      return next;
    });
  };

  const progress = Math.round((completedDays.length / 15) * 100);

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
            <CalendarCheck className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight">
              15-Day Study Roadmap
            </h1>
            <p className="text-[13px] text-muted-foreground">
              Day 1: LA+NM Mock · Day 2-13: Env Chem → Bio + Eng Math · Day
              14-15: Revision + Full Mock
            </p>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-muted-foreground">
            Roadmap Progress
          </span>
          <span className="tabular-nums font-bold text-foreground">
            {completedDays.length}/15 days ({progress}%)
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
          />
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap gap-2">
        {Object.entries(roadmapFocusLabels).map(([key, label]) => (
          <span
            key={key}
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
              roadmapFocusColors[key as RoadmapDay["focus"]]
            )}
          >
            {label}
          </span>
        ))}
      </div>

      {/* Day cards */}
      <div className="mt-5 space-y-3">
        {roadmap15Days.map((day, i) => {
          const isComplete = completedDays.includes(day.day);
          return (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <div
                className={cn(
                  "rounded-xl border-2 p-4 transition-all",
                  isComplete
                    ? "border-emerald-400 bg-emerald-50/30 dark:border-emerald-800 dark:bg-emerald-950/10"
                    : "border-border bg-card"
                )}
              >
                {/* Day header */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleDay(day.day)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors"
                    style={{
                      background: isComplete
                        ? "var(--color-emerald-500)"
                        : "var(--color-muted)",
                      color: isComplete ? "white" : "var(--color-muted-foreground)",
                    }}
                    title={isComplete ? "Mark as incomplete" : "Mark as complete"}
                  >
                    {isComplete ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      day.day
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold leading-tight">
                      Day {day.day}: {day.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                      {day.goal}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold",
                      roadmapFocusColors[day.focus]
                    )}
                  >
                    {roadmapFocusLabels[day.focus]}
                  </span>
                </div>

                {/* Tasks */}
                <div className="mt-3 space-y-1.5">
                  {day.tasks.map((task, ti) => (
                    <div
                      key={ti}
                      className="flex items-start gap-2 rounded-lg border border-border bg-muted/20 p-2"
                    >
                      <span className="shrink-0 text-base">
                        {taskIcons[task.type]}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[12px] font-semibold leading-tight">
                            {task.label}
                          </span>
                          <span className="flex shrink-0 items-center gap-0.5 text-[9px] text-muted-foreground">
                            <Clock className="h-2.5 w-2.5" />
                            {task.duration}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">
                          {task.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action button */}
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (day.focus === "env-chem" || day.focus === "env-bio") {
                        setView("lectures");
                      } else if (day.focus === "eng-math") {
                        setView("notes");
                      } else if (day.focus === "mock" || day.focus === "full-mock") {
                        setView("quiz");
                      } else {
                        setView("notes");
                      }
                    }}
                    className="h-7 gap-1 text-[11px]"
                  >
                    {day.focus === "mock" || day.focus === "full-mock" ? (
                      <>
                        <Target className="h-3 w-3" /> Start Mock
                      </>
                    ) : day.focus === "practice" ? (
                      <>
                        <Flame className="h-3 w-3" /> Start Practice
                      </>
                    ) : (
                      <>
                        📺 Start Watching
                      </>
                    )}
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                  {!isComplete ? (
                    <Button
                      size="sm"
                      onClick={() => {
                        toggleDay(day.day);
                        toast.success(`Day ${day.day} completed! 🎉`, {
                          description: `${15 - completedDays.length - 1} days remaining`,
                        });
                      }}
                      className="h-7 gap-1 text-[11px] bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-3 w-3" /> Mark Complete
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleDay(day.day)}
                      className="h-7 gap-1 text-[11px] text-muted-foreground"
                    >
                      Undo
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-6 rounded-xl border-2 border-violet-300/50 bg-violet-50/50 p-4 dark:border-violet-800/40 dark:bg-violet-950/10">
        <div className="flex items-start gap-2">
          <Flame className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" />
          <div>
            <h3 className="text-sm font-bold">Key Reminders</h3>
            <ul className="mt-1.5 space-y-1 text-[11px] text-muted-foreground">
              <li>• <strong>SKIP</strong> Eng Math Lectures 23-27 (Vector + Complex Calculus) — NOT in GATE ES syllabus</li>
              <li>• <strong>WATCH</strong> only first-order ODE (Lec 28-30) — higher-order ODE is NOT in ES syllabus</li>
              <li>• <strong>Env Chem</strong> = 31 lectures (Lec 0-30) · <strong>Env Bio</strong> = 33 lectures (Lec 31-63)</li>
              <li>• <strong>Eng Math in syllabus</strong> = 20 lectures (LA + Calculus Lec 14-22 + ODE Lec 28-30 + Probability Lec 31-37)</li>
              <li>• Each day includes practice PYQs — don't skip! Practice is where marks come from.</li>
              <li>• Use the <strong>Quiz</strong> view for mock tests, <strong>Lectures</strong> view for video links + transcripts</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
