"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · SESSIONS view
// The daily ratta routine as a guided, timed session: four
// slots (30/20/30/10 min), each with start/pause/done, a live
// phase context, and completion that logs to the session
// history (persisted in the ratta store).
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RATTA_ROUTINE } from "@/lib/data/ratta-strategy";
import {
  CalendarClock,
  Play,
  Pause,
  CheckCircle2,
  Timer as TimerIcon,
  RotateCw,
  History,
  Flame,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { useRatta, computeStreak } from "./ratta-store";
import { phaseProgress, currentPhase } from "./ratta-utils";
import type { RattaView } from "./ratta-nav";
import {
  currentPlanDay,
  dayComplete,
  smartPlanDay,
  SMART_STAGE_FLOW,
} from "@/lib/data/smart-study-plan";
import { Route } from "lucide-react";

// slot target minutes, aligned to RATTA_ROUTINE slots
const SLOT_MINUTES = [30, 20, 30, 10];

function fmt(sec: number): string {
  const mm = String(Math.floor(Math.max(0, sec) / 60)).padStart(2, "0");
  const ss = String(Math.max(0, sec) % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export function RattaSessions({ onNavigate }: { onNavigate?: (v: RattaView) => void }) {
  const { done, sessions, logSession, activity, planStages } = useRatta();
  const stagedDay = React.useMemo(() => smartPlanDay(currentPlanDay(planStages)), [planStages]);

  // session runner state
  const [active, setActive] = React.useState(false);
  const [slotIdx, setSlotIdx] = React.useState(0);
  const [slotSec, setSlotSec] = React.useState(SLOT_MINUTES[0] * 60);
  const [slotsDone, setSlotsDone] = React.useState<number[]>([]);
  const [totalSec, setTotalSec] = React.useState(0);
  const loggedRef = React.useRef(false);

  const phases = React.useMemo(() => phaseProgress(done), [done]);
  const phase = currentPhase(phases);
  const streak = computeStreak(activity);

  // tick
  React.useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setSlotSec((s) => s - 1);
      setTotalSec((t) => t + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [active]);

  // slot finished → auto pause at 0
  React.useEffect(() => {
    if (active && slotSec <= 0) {
      setActive(false);
      toast.info("Slot time up", {
        description: `${RATTA_ROUTINE[slotIdx].name} — mark it done and move to the next.`,
        duration: 3000,
      });
    }
  }, [active, slotSec, slotIdx]);

  // all four done → log once
  React.useEffect(() => {
    if (slotsDone.length === RATTA_ROUTINE.length && !loggedRef.current) {
      loggedRef.current = true;
      setActive(false);
      logSession({
        minutes: Math.max(1, Math.round(totalSec / 60)),
        slotsDone: slotsDone.length,
        phaseId: phase.id,
      });
      toast.success("Smart Study session complete ✓", {
        description: `${Math.round(totalSec / 60)} min · all 4 slots — streak stays alive.`,
        duration: 4000,
      });
    }
  }, [slotsDone, totalSec, phase.id, logSession]);

  const startSlot = (i: number) => {
    setSlotIdx(i);
    setSlotSec(SLOT_MINUTES[i] * 60);
    setActive(true);
    toast.success(`${RATTA_ROUTINE[i].name} — running`, { description: RATTA_ROUTINE[i].slot, duration: 2000 });
  };

  const completeSlot = () => {
    const i = slotIdx;
    setActive(false);
    if (!slotsDone.includes(i)) {
      const next = [...slotsDone, i];
      setSlotsDone(next);
    }
    const nextIdx = i + 1;
    if (nextIdx < RATTA_ROUTINE.length) {
      setSlotIdx(nextIdx);
      setSlotSec(SLOT_MINUTES[nextIdx] * 60);
    }
  };

  const resetSession = () => {
    setActive(false);
    setSlotIdx(0);
    setSlotSec(SLOT_MINUTES[0] * 60);
    setSlotsDone([]);
    setTotalSec(0);
    loggedRef.current = false;
  };

  const slotProgress = (i: number) =>
    i === slotIdx && active ? Math.max(0, 1 - slotSec / (SLOT_MINUTES[i] * 60)) * 100 : slotsDone.includes(i) ? 100 : 0;

  const sessionsThisWeek = sessions.filter((s) => {
    const d = new Date(s.date);
    const now = new Date();
    const day = now.getDay();
    const offsetToMonday = day === 0 ? -6 : 1 - day;
    const monday = new Date(now);
    monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() + offsetToMonday);
    return d.getTime() >= monday.getTime();
  }).length;

  return (
    <section aria-label="Smart Study sessions" className="space-y-5">
      {/* staged daily plan bridge */}
      <Card className="border-emerald-300/70 bg-gradient-to-br from-emerald-50/70 to-transparent dark:border-emerald-800/60 dark:from-emerald-950/20">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-emerald-600 text-white">
            <span className="text-[8px] font-bold leading-none opacity-80">DAY</span>
            <span className="text-base font-black leading-none">{stagedDay.day}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge className="gap-1 bg-emerald-600 text-white">
                <Route className="h-3 w-3" /> STAGED PLAN
              </Badge>
              <span className="text-[13px] font-bold">{stagedDay.focus}</span>
              {dayComplete(stagedDay, planStages) ? (
                <Badge variant="outline" className="text-[9px] text-emerald-700 dark:text-emerald-300">complete ✓</Badge>
              ) : null}
            </div>
            <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-muted-foreground">{stagedDay.goal}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1">
              <span className="text-[9.5px] font-bold uppercase tracking-wide text-muted-foreground/70">{SMART_STAGE_FLOW.length}-stage flow</span>
              {SMART_STAGE_FLOW.map((s, i) => (
                <span key={s.id} title={s.desc} className="rounded-full border border-border bg-muted/50 px-1.5 py-0.5 text-[8.5px] font-bold text-muted-foreground">
                  {i + 1}·{s.short}
                </span>
              ))}
            </div>
          </div>
          {onNavigate ? (
            <Button
              size="sm"
              className="shrink-0 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              onClick={() => onNavigate("smartplan")}
            >
              <Route className="h-3.5 w-3.5" /> Open Staged Plan
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {/* hero */}
      <Card className="border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 to-transparent dark:border-emerald-900/60 dark:from-emerald-950/20">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-emerald-600 text-white">
              <CalendarClock className="h-3 w-3" /> STUDY SESSION
            </Badge>
            <Badge variant="outline" className="text-[11px]">
              phase {phase.id} · {phase.name}
            </Badge>
            {streak > 0 ? (
              <Badge variant="outline" className="border-rose-200 bg-rose-50 text-[11px] text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                <Flame className="h-3 w-3" /> {streak}-day streak
              </Badge>
            ) : null}
            <Badge variant="outline" className="text-[11px] text-muted-foreground">
              {sessionsThisWeek} session{sessionsThisWeek === 1 ? "" : "s"} this week
            </Badge>
          </div>
          <CardTitle className="text-lg sm:text-xl">
            The 1.5-hour smart-study day — four slots, guided and timed.
          </CardTitle>
          <CardDescription className="text-[12.5px] leading-relaxed">
            Same shape every day: load new facts, recall yesterday&apos;s, drill formulas, flash
            tonight&apos;s list. Finish all four slots to bank the session — it logs to your
            history and keeps the streak alive.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* live runner */}
      <Card className="border-emerald-200/70 dark:border-emerald-900/60">
        <CardContent className="space-y-3 p-4">
          {/* big timer */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl font-mono text-[13px] font-black tabular-nums",
                active
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-muted text-muted-foreground"
              )}
              aria-live="polite"
            >
              {fmt(slotSec)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-bold leading-tight">
                {active ? RATTA_ROUTINE[slotIdx].name : slotsDone.length === RATTA_ROUTINE.length ? "Session complete" : RATTA_ROUTINE[slotIdx].name}
              </div>
              <div className="text-[10.5px] text-muted-foreground">
                {active
                  ? `${RATTA_ROUTINE[slotIdx].slot} · target ${SLOT_MINUTES[slotIdx]} min`
                  : slotsDone.length === RATTA_ROUTINE.length
                    ? `${Math.round(totalSec / 60)} min logged`
                    : "paused — press play when ready"}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {active ? (
                <>
                  <Button size="sm" variant="outline" className="gap-1.5" onClick={() => setActive(false)}>
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </Button>
                  <Button size="sm" className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600" onClick={completeSlot}>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Slot done
                  </Button>
                </>
              ) : slotsDone.length === RATTA_ROUTINE.length ? (
                <Button size="sm" variant="outline" className="gap-1.5" onClick={resetSession}>
                  <RotateCw className="h-3.5 w-3.5" /> New session
                </Button>
              ) : (
                <Button size="sm" className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600" onClick={() => startSlot(slotIdx)}>
                  <Play className="h-3.5 w-3.5" /> {slotsDone.length > 0 ? "Resume" : "Start session"}
                </Button>
              )}
            </div>
          </div>

          <Progress
            value={slotsDone.length === RATTA_ROUTINE.length ? 100 : (slotsDone.length / RATTA_ROUTINE.length) * 100}
            className="h-1.5"
            aria-label="Session progress"
          />

          {/* the four slots */}
          <div className="grid gap-2 sm:grid-cols-2">
            {RATTA_ROUTINE.map((s, i) => {
              const isDone = slotsDone.includes(i);
              const isCurrent = i === slotIdx && active;
              return (
                <div
                  key={s.slot}
                  className={cn(
                    "flex items-start gap-2.5 rounded-lg border p-2.5 transition-colors",
                    isDone && "border-emerald-300/70 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/25",
                    isCurrent && "border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/30",
                    !isDone && !isCurrent && "border-border bg-muted/30"
                  )}
                >
                  <button
                    onClick={() => !isDone && startSlot(i)}
                    disabled={isDone}
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-black",
                      isDone
                        ? "bg-emerald-600 text-white"
                        : isCurrent
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-muted text-muted-foreground"
                    )}
                    aria-label={isDone ? "Slot done" : `Start slot ${i + 1}`}
                  >
                    {isDone ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-[12px] font-bold">{s.name}</span>
                      <span className="text-[9.5px] font-semibold text-muted-foreground">
                        {s.slot} · {SLOT_MINUTES[i]} min
                      </span>
                    </div>
                    <div className="text-[11px] leading-relaxed text-muted-foreground">{s.detail}</div>
                    <Progress value={slotProgress(i)} className="mt-1 h-1" aria-label={`${s.name} slot progress`} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <TimerIcon className="h-3.5 w-3.5" />
              {Math.floor(totalSec / 60)} min active this session
            </span>
            <button
              onClick={resetSession}
              className="flex items-center gap-1 font-semibold underline-offset-2 hover:text-foreground hover:underline"
            >
              <RotateCw className="h-3 w-3" /> reset
            </button>
          </div>
        </CardContent>
      </Card>

      {/* session history */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[15px]">
            <History className="h-4 w-4 text-muted-foreground" />
            Session history
          </CardTitle>
          <CardDescription>
            {sessions.length} logged · last 10 shown — completion feeds the streak
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-1.5">
          {sessions.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-muted/30 p-6 text-center text-[12px] text-muted-foreground">
              No sessions yet — finish all four slots above to bank your first one.
            </div>
          ) : (
            [...sessions]
              .reverse()
              .slice(0, 10)
              .map((s) => (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-border/70 px-3 py-2 text-[11.5px]"
                >
                  <span className="w-28 shrink-0 font-semibold text-muted-foreground">
                    {new Date(s.date).toLocaleDateString(undefined, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <Badge variant="outline" className="gap-1 text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Zap className="h-2.5 w-2.5" /> {s.minutes} min
                  </Badge>
                  <span className="text-muted-foreground">
                    {s.slotsDone}/4 slots · phase {s.phaseId ?? "—"}
                  </span>
                  <Progress
                    value={(s.slotsDone / 4) * 100}
                    className="ml-auto h-1 w-24"
                    aria-label="Slots completed"
                  />
                </div>
              ))
          )}
        </CardContent>
      </Card>
    </section>
  );
}