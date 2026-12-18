"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  WATER_DAY_PLAN,
  WATER_BLOCKS,
  WATER_PYQ_TOTAL,
  currentSprintDayFromDone,
  daysRemainingFromDone,
  sprintDateFor,
  dayModeFor,
  type WaterDayEntry,
} from "@/lib/data/super-tracks";
import { TOTAL_SPRINT_DAYS } from "@/lib/data/super-pp";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Droplets,
  Flame,
  Timer,
  Trophy,
  Zap,
  CalendarCheck,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ViewId } from "@/lib/types";

/** Planned water minutes for a planner day (regular 90 / test 45+45 / finale 50+75). */
function waterMinutesForDay(entry: WaterDayEntry): number {
  if (entry.isFinale) return 125;
  if (entry.isTestDay) return 90;
  return 90;
}

const BLOCK_COLORS: Record<string, string> = {
  wqp: "#0ea5e9",
  fm: "#0d9488",
  hydrology: "#7c3aed",
  "water-supply": "#d97706",
  wastewater: "#be185d",
};

export function WaterPlannerView() {
  const setView = useNotesStore((s) => s.setView);
  const sprintDaysDone = useNotesStore((s) => s.sprintDaysDone);
  const superTopicTracker = useNotesStore((s) => s.superTopicTracker);

  const todayDay = currentSprintDayFromDone(sprintDaysDone);
  const remaining = daysRemainingFromDone(sprintDaysDone);
  const doneCount = Math.min(sprintDaysDone.length, TOTAL_SPRINT_DAYS);
  const progressPct = Math.round((doneCount / TOTAL_SPRINT_DAYS) * 100);

  // per-block progress: day range done ratio
  // (the D20 grand finale is cluster-wide — it is NOT counted in any
  //  single block's day tally; it belongs to all 5 blocks)
  const blockProgress = React.useMemo(() => {
    return WATER_BLOCKS.map((block) => {
      const days = WATER_DAY_PLAN.filter((d) => d.blockId === block.id && !d.isFinale).map((d) => d.day);
      const done = days.filter((d) => sprintDaysDone.includes(d)).length;
      const tracker = superTopicTracker[block.id];
      return {
        block,
        days,
        done,
        total: days.length,
        accuracy: tracker?.accuracy ?? 0,
        attempted: tracker?.attempted ?? 0,
        repeatFlag: tracker?.repeatFlag ?? false,
      };
    });
  }, [sprintDaysDone, superTopicTracker]);

  // total PYQs attempted across water blocks
  const pyqAttempted = blockProgress.reduce((s, b) => s + b.attempted, 0);

  return (
    <div className="space-y-6 pb-4">
      {/* ===== HERO ===== */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <Card className="overflow-hidden border-cyan-200/60 bg-gradient-to-br from-cyan-50 via-teal-50 to-sky-50 p-0 dark:border-cyan-900/40 dark:from-cyan-950/30 dark:via-teal-950/20 dark:to-sky-950/20">
          <div className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              {/* progress ring */}
              <div className="relative h-24 w-24 shrink-0">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3.4" className="text-muted/25" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.5"
                    fill="none"
                    stroke="url(#waterGrad)"
                    strokeWidth="3.4"
                    strokeDasharray={`${(progressPct / 100) * 97.4} 97.4`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0d9488" />
                      <stop offset="100%" stopColor="#0891b2" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-black tabular-nums text-teal-700 dark:text-teal-300">{doneCount}/{TOTAL_SPRINT_DAYS}</span>
                  <span className="text-[8px] font-bold uppercase tracking-wide text-muted-foreground">days done</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-teal-600 text-[10px] font-black tracking-wide text-white hover:bg-teal-600">
                    <Droplets className="mr-1 h-3 w-3" /> WATER ENGINEERING · 20-DAY BOARD
                  </Badge>
                  <Badge variant="outline" className="border-teal-300 text-[10px] font-semibold text-teal-700 dark:border-teal-700 dark:text-teal-300">
                    S4+S5 · ~23 marks/yr
                  </Badge>
                </div>
                <h1 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                  {remaining > 0 ? `${remaining} days to Water Engineering done` : "Water Engineering complete"}
                </h1>
                <p className="max-w-2xl text-sm text-muted-foreground">
                  Every day has its own sub-topic focus, its own PYQ pool, weekly tests on D7/D12/D19, and the grand
                  mixed gauntlet on D20. Today is <span className="font-bold text-teal-700 dark:text-teal-300">Day {todayDay} · {WATER_DAY_PLAN[todayDay - 1]?.focus}</span>.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px]">
                  <span className="flex items-center gap-1 font-semibold">
                    <Timer className="h-3 w-3 text-teal-600" /> {WATER_PYQ_TOTAL} PYQs in the pool
                  </span>
                  <span className="flex items-center gap-1 font-semibold">
                    <Target className="h-3 w-3 text-emerald-600" /> {pyqAttempted} attempted so far
                  </span>
                  <span className="flex items-center gap-1 font-semibold">
                    <Flame className="h-3 w-3 text-rose-600" /> 4 weekly tests + 1 grand finale
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 self-start lg:self-auto">
              <Button variant="outline" size="sm" onClick={() => setView("superdash" as ViewId)} className="h-9">
                <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Master dashboard
              </Button>
              <Button size="sm" onClick={() => setView("subject_track" as ViewId)} className="h-9 bg-teal-600 text-white hover:bg-teal-700">
                <Zap className="mr-1.5 h-3.5 w-3.5" /> Run today&apos;s session
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ===== BLOCK BANDS (how much done per block) ===== */}
      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Target className="h-5 w-5 text-teal-600" /> Block progress
            </h2>
            <p className="text-xs text-muted-foreground">Days completed per block · accuracy from your logged sessions</p>
          </div>
          <Badge variant="secondary" className="text-[10px]">{WATER_BLOCKS.length} blocks · {WATER_PYQ_TOTAL} PYQs</Badge>
        </div>
        <div className="space-y-3">
          {blockProgress.map(({ block, days, done, total, accuracy, attempted, repeatFlag }) => {
            const color = BLOCK_COLORS[block.id] ?? "#0d9488";
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            const isTodayBlock = todayDay >= Math.min(...days) && todayDay <= Math.max(...days);
            return (
              <div
                key={block.id}
                className={cn(
                  "rounded-xl border p-3 transition-colors",
                  repeatFlag
                    ? "border-rose-300 bg-rose-50/40 dark:border-rose-900/40 dark:bg-rose-950/15"
                    : done === total
                    ? "border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/10"
                    : isTodayBlock
                    ? "border-teal-300 bg-teal-50/40 dark:border-teal-900/40 dark:bg-teal-950/10"
                    : "border-border"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="h-8 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-bold">{block.label}</span>
                        {done === total ? (
                          <Badge className="h-4 bg-emerald-600 text-[9px] text-white hover:bg-emerald-600">
                            <CheckCircle2 className="mr-0.5 h-2.5 w-2.5" /> DONE
                          </Badge>
                        ) : isTodayBlock ? (
                          <Badge className="h-4 bg-teal-600 text-[9px] text-white hover:bg-teal-600">ACTIVE</Badge>
                        ) : null}
                        {repeatFlag ? (
                          <Badge className="h-4 bg-rose-600 text-[9px] text-white hover:bg-rose-600">REPEAT</Badge>
                        ) : null}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span className="tabular-nums">
                          D{Math.min(...days)}{days.length > 1 ? `–D${Math.max(...days)}` : ""}
                        </span>
                        <span>·</span>
                        <span className="tabular-nums">{block.pyqCount} PYQs</span>
                        {attempted > 0 ? (
                          <>
                            <span>·</span>
                            <span className="font-semibold tabular-nums">{accuracy}% acc</span>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-sm font-black tabular-nums" style={{ color }}>
                      {done}/{total}
                    </div>
                    <div className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">days</div>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* ===== DAY GRID D1-D20 ===== */}
      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <CalendarCheck className="h-5 w-5 text-violet-600" /> The 20-day board
            </h2>
            <p className="text-xs text-muted-foreground">
              Each day&apos;s water sub-topic focus · tests on D7/D12/D19 · grand finale on D20
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {WATER_DAY_PLAN.map((entry, idx) => {
            const color = entry.isFinale
              ? "#7c3aed" // grand finale = violet (cluster-wide)
              : BLOCK_COLORS[entry.blockId] ?? "#0d9488";
            const date = sprintDateFor(entry.day);
            const isDone = sprintDaysDone.includes(entry.day);
            const isToday = entry.day === todayDay && !isDone;
            const isLeft = !isDone && !isToday;
            const mode = dayModeFor(entry.day);
            const isLight = mode.mode !== "full";
            const block = WATER_BLOCKS.find((b) => b.id === entry.blockId);

            return (
              <motion.div
                key={entry.day}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(0.02 * idx, 0.3) }}
                className={cn(
                  "relative overflow-hidden rounded-xl border p-3",
                  isDone
                    ? "border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/10"
                    : isToday
                    ? "border-teal-400 bg-teal-50/50 shadow-sm ring-1 ring-teal-300 dark:border-teal-700 dark:bg-teal-950/20 dark:ring-teal-800"
                    : "border-border bg-card"
                )}
              >
                {/* block color strip */}
                <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: color }} />

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={cn("text-sm font-black tabular-nums", isToday && "text-teal-700 dark:text-teal-300")}>
                        D{entry.day}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
                      </span>
                      {isDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      ) : isToday ? (
                        <Badge className="h-4 bg-teal-600 text-[8px] font-black text-white hover:bg-teal-600">TODAY</Badge>
                      ) : (
                        <Circle className="h-3 w-3 text-muted-foreground/30" />
                      )}
                    </div>
                    <div className="mt-1 text-[11px] font-bold leading-snug">{entry.focus}</div>
                  </div>
                </div>

                {/* subtopics */}
                <ul className="mt-2 space-y-1">
                  {entry.subtopics.slice(0, 3).map((st, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[9.5px] leading-snug text-muted-foreground">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                      <span className={cn(isLeft && "opacity-70")}>{st}</span>
                    </li>
                  ))}
                </ul>

                {/* footer badges */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1">
                  {entry.isFinale ? (
                    <Badge className="h-4 bg-violet-600 text-[8px] font-black text-white hover:bg-violet-600">ALL 5 BLOCKS</Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="h-4 text-[8px] font-bold"
                      style={{ borderColor: `${color}66`, color }}
                    >
                      {block?.short ?? "W"}
                    </Badge>
                  )}
                  <Badge variant="outline" className="h-4 text-[8px] font-semibold tabular-nums">
                    <Timer className="mr-0.5 h-2.5 w-2.5" /> {waterMinutesForDay(entry)}m
                  </Badge>
                  <Badge variant="outline" className="h-4 text-[8px] font-semibold tabular-nums">
                    {entry.pyqPool} PYQs
                  </Badge>
                  {entry.isTestDay ? (
                    <Badge className="h-4 bg-amber-500 text-[8px] font-bold text-white hover:bg-amber-500">
                      <Timer className="mr-0.5 h-2.5 w-2.5" /> TEST
                    </Badge>
                  ) : null}
                  {entry.isFinale ? (
                    <Badge className="h-4 bg-violet-600 text-[8px] font-bold text-white hover:bg-violet-600">
                      <Trophy className="mr-0.5 h-2.5 w-2.5" /> FINALE
                    </Badge>
                  ) : null}
                  {isLight ? (
                    <Badge variant="outline" className="h-4 border-amber-300 text-[8px] font-bold text-amber-600 dark:border-amber-700 dark:text-amber-400">
                      <Clock className="mr-0.5 h-2.5 w-2.5" /> light
                    </Badge>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* legend */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-emerald-600" /> done</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-teal-600" /> today</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" /> weekly test</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-violet-600" /> grand finale</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full border border-amber-400" /> college-exam light day</span>
        </div>
      </Card>
    </div>
  );
}
