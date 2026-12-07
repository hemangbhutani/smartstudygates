"use client";

import * as React from "react";
import { useNotesStore, type StudySession } from "@/store/notes-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Timer,
  Play,
  Square,
  TrendingUp,
  Clock,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const DAY_MS = 86400000;

/** Format seconds as Hh Mm or Mm Ss. */
function formatDuration(sec: number): string {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (m < 60) return `${m}m ${s.toString().padStart(2, "0")}s`;
  const h = Math.floor(m / 60);
  const remM = m % 60;
  return `${h}h ${remM}m`;
}

/** Compact format for stat boxes (no seconds). */
function formatCompact(sec: number): string {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  const remM = m % 60;
  return remM > 0 ? `${h}h ${remM}m` : `${h}h`;
}

/** Compute study-time stats from sessions. */
function computeStudyStats(sessions: StudySession[]) {
  const now = Date.now();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayMs = todayStart.getTime();

  // Week start (Monday)
  const day = todayStart.getDay();
  const offsetToMonday = day === 0 ? -6 : 1 - day;
  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() + offsetToMonday);
  const weekMs = weekStart.getTime();

  let todaySec = 0;
  let weekSec = 0;
  let totalSec = 0;
  for (const s of sessions) {
    totalSec += s.durationSec;
    const startMs = new Date(s.startedAt).getTime();
    if (startMs >= todayMs) todaySec += s.durationSec;
    if (startMs >= weekMs) weekSec += s.durationSec;
  }
  // Last 7 days breakdown for sparkline
  const last7: { label: string; sec: number }[] = [];
  const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + (6 - i)); // align to last 7 days ending today
    const dStart = new Date(d);
    dStart.setHours(0, 0, 0, 0);
    const dEnd = new Date(dStart);
    dEnd.setDate(dEnd.getDate() + 1);
    const sec = sessions
      .filter((s) => {
        const ms = new Date(s.startedAt).getTime();
        return ms >= dStart.getTime() && ms < dEnd.getTime();
      })
      .reduce((sum, s) => sum + s.durationSec, 0);
    last7.push({ label: dayLabels[dStart.getDay() === 0 ? 6 : dStart.getDay() - 1], sec });
  }
  // today's day-of-week index (0=Mon)
  const todayDow = (new Date().getDay() + 6) % 7;
  return { todaySec, weekSec, totalSec, last7, todayDow };
}

/** Live focus session timer — shown in the FocusModeBar. */
export function LiveFocusTimer() {
  const focusSessionStart = useNotesStore((s) => s.focusSessionStart);
  const [elapsed, setElapsed] = React.useState(0);

  React.useEffect(() => {
    if (!focusSessionStart) {
      setElapsed(0);
      return;
    }
    const startMs = new Date(focusSessionStart).getTime();
    const update = () =>
      setElapsed(Math.floor((Date.now() - startMs) / 1000));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [focusSessionStart]);

  if (!focusSessionStart) return null;
  return (
    <span className="flex items-center gap-1 font-mono text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      {formatDuration(elapsed)}
    </span>
  );
}

/** Study Time widget for the dashboard — shows today/week/total + 7-day sparkline + weekly hours goal. */
export function StudyTimeWidget() {
  const studySessions = useNotesStore((s) => s.studySessions);
  const focusSessionStart = useNotesStore((s) => s.focusSessionStart);
  const setFocusMode = useNotesStore((s) => s.setFocusMode);
  const setView = useNotesStore((s) => s.setView);
  const weeklyHoursGoal = useNotesStore((s) => s.weeklyHoursGoal);
  const [liveSec, setLiveSec] = React.useState(0);

  React.useEffect(() => {
    if (!focusSessionStart) {
      setLiveSec(0);
      return;
    }
    const startMs = new Date(focusSessionStart).getTime();
    const update = () => setLiveSec(Math.floor((Date.now() - startMs) / 1000));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [focusSessionStart]);

  const stats = React.useMemo(
    () => computeStudyStats(studySessions),
    [studySessions]
  );
  const maxDay = Math.max(60, ...stats.last7.map((d) => d.sec));

  const totalToday = stats.todaySec + liveSec;

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg text-white",
              focusSessionStart
                ? "bg-gradient-to-br from-emerald-500 to-teal-600"
                : "bg-gradient-to-br from-cyan-500 to-teal-600"
            )}
          >
            <Timer className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold leading-none">Study Time</div>
            <div className="text-[10px] text-muted-foreground">
              Focus session tracking
            </div>
          </div>
        </div>
        {focusSessionStart ? (
          <Badge className="gap-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Live
          </Badge>
        ) : null}
      </div>

      {/* Live timer (if active) */}
      {focusSessionStart ? (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-3 rounded-lg border border-emerald-300/50 bg-emerald-50/60 p-2.5 text-center dark:border-emerald-800/40 dark:bg-emerald-950/20"
        >
          <div className="text-[9px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            Current session
          </div>
          <div className="font-mono text-xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
            {formatDuration(liveSec)}
          </div>
        </motion.div>
      ) : null}

      {/* Stats grid */}
      <div className="mb-3 grid grid-cols-3 gap-2">
        <TimeStat
          icon={<Clock className="h-3 w-3" />}
          label="Today"
          value={formatCompact(totalToday)}
          accent="emerald"
        />
        <TimeStat
          icon={<Calendar className="h-3 w-3" />}
          label="This week"
          value={formatCompact(stats.weekSec + liveSec)}
          accent="teal"
        />
        <TimeStat
          icon={<TrendingUp className="h-3 w-3" />}
          label="All time"
          value={formatCompact(stats.totalSec + liveSec)}
          accent="cyan"
        />
      </div>

      {/* Weekly hours goal progress */}
      {weeklyHoursGoal > 0 ? (
        <div className="mb-3">
          <div className="mb-1 flex items-center justify-between text-[9px] uppercase tracking-wide text-muted-foreground">
            <span>Weekly goal</span>
            <span className="tabular-nums">
              {formatCompact(stats.weekSec + liveSec)} / {weeklyHoursGoal}h
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                stats.weekSec + liveSec >= weeklyHoursGoal * 3600
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                  : stats.weekSec + liveSec >= (weeklyHoursGoal * 3600) / 2
                  ? "bg-gradient-to-r from-amber-400 to-emerald-500"
                  : "bg-gradient-to-r from-rose-400 to-amber-400"
              )}
              style={{
                width: `${Math.min(
                  100,
                  ((stats.weekSec + liveSec) / (weeklyHoursGoal * 3600)) * 100
                )}%`,
              }}
            />
          </div>
          <div className="mt-1 text-[9px] text-muted-foreground">
            {stats.weekSec + liveSec >= weeklyHoursGoal * 3600
              ? "🎉 Weekly goal achieved!"
              : `${Math.max(
                  0,
                  weeklyHoursGoal - (stats.weekSec + liveSec) / 3600
                ).toFixed(1)}h to go`}
          </div>
        </div>
      ) : null}

      {/* 7-day sparkline */}
      <div className="mb-3">
        <div className="mb-1 flex items-center justify-between text-[9px] uppercase tracking-wide text-muted-foreground">
          <span>Last 7 days</span>
          <span className="tabular-nums">
            {formatCompact(stats.weekSec)} total
          </span>
        </div>
        <div className="flex h-12 items-end gap-1">
          {stats.last7.map((d, i) => {
            const h = Math.max(2, Math.round((d.sec / maxDay) * 100));
            const isToday = i === 6;
            return (
              <div
                key={i}
                className="group relative flex flex-1 flex-col items-center"
                title={`${d.label}: ${formatCompact(d.sec)}`}
              >
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  className={cn(
                    "w-full rounded-t-sm",
                    isToday
                      ? "bg-gradient-to-t from-emerald-500 to-teal-400"
                      : d.sec > 0
                      ? "bg-emerald-300 dark:bg-emerald-700"
                      : "bg-muted"
                  )}
                  style={{ minHeight: 2 }}
                />
                <span className="mt-0.5 text-[7px] font-medium text-muted-foreground">
                  {d.label.charAt(0)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action button */}
      <Button
        size="sm"
        onClick={() => {
          setFocusMode(!focusSessionStart ? true : false);
          setView("notes");
        }}
        className={cn(
          "h-8 w-full gap-1.5 text-xs",
          focusSessionStart
            ? "bg-rose-600 text-white hover:bg-rose-700"
            : "bg-emerald-600 text-white hover:bg-emerald-700"
        )}
      >
        {focusSessionStart ? (
          <>
            <Square className="h-3.5 w-3.5" /> Stop & Save Session
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5" /> Start Focus Session
          </>
        )}
      </Button>
    </div>
  );
}

function TimeStat({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: "emerald" | "teal" | "cyan";
}) {
  const accentMap = {
    emerald: "text-emerald-600 dark:text-emerald-400",
    teal: "text-teal-600 dark:text-teal-400",
    cyan: "text-cyan-600 dark:text-cyan-400",
  } as const;
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-2 text-center">
      <div className="mb-0.5 flex items-center justify-center gap-0.5 text-[8px] uppercase tracking-wide text-muted-foreground">
        {icon}
      </div>
      <div className={cn("text-sm font-extrabold tabular-nums leading-none", accentMap[accent])}>
        {value}
      </div>
      <div className="mt-0.5 text-[8px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
    </div>
  );
}