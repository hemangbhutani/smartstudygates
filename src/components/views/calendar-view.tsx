"use client";

import * as React from "react";
import { useNotesStore, computeStreak } from "@/store/notes-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CalendarDays,
  Flame,
  Trophy,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
const DAY_LABELS = ["Mon", "Wed", "Fri"];

interface DayCell {
  date: string;
  studied: boolean;
  inCurrentMonth: boolean;
  isToday: boolean;
  isFuture: boolean;
}

export function CalendarView() {
  const studyDays = useNotesStore((s) => s.studyDays);
  const readTopics = useNotesStore((s) => s.readTopics);
  const weeklyGoal = useNotesStore((s) => s.weeklyGoal);
  const studySessions = useNotesStore((s) => s.studySessions);
  const setView = useNotesStore((s) => s.setView);

  const studySet = React.useMemo(() => new Set(studyDays), [studyDays]);
  const streak = React.useMemo(() => computeStreak(studyDays), [studyDays]);

  // Study-time stats: today / this week / last 30 days / all time + per-subject
  const studyTime = React.useMemo(() => {
    const now = new Date();
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const day = todayStart.getDay();
    const offsetToMonday = day === 0 ? -6 : 1 - day;
    const weekStart = new Date(todayStart);
    weekStart.setDate(weekStart.getDate() + offsetToMonday);
    const thirtyDaysAgo = new Date(todayStart);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    let todaySec = 0, weekSec = 0, monthSec = 0, totalSec = 0;
    let chemSec = 0, microSec = 0;
    for (const s of studySessions) {
      totalSec += s.durationSec;
      const ms = new Date(s.startedAt).getTime();
      if (ms >= todayStart.getTime()) todaySec += s.durationSec;
      if (ms >= weekStart.getTime()) weekSec += s.durationSec;
      if (ms >= thirtyDaysAgo.getTime()) monthSec += s.durationSec;
      if (s.subjectId === "chemistry") chemSec += s.durationSec;
      else if (s.subjectId === "microbiology") microSec += s.durationSec;
    }
    return { todaySec, weekSec, monthSec, totalSec, chemSec, microSec };
  }, [studySessions]);

  function formatHr(sec: number) {
    const h = sec / 3600;
    if (h < 0.1) return `${Math.round(sec / 60)}m`;
    return `${h.toFixed(1)}h`;
  }

  // Calendar navigation: show last 12 months ending at "viewMonth"
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [viewEnd, setViewEnd] = React.useState<Date>(today);

  // Generate ~12 months of weeks (GitHub-style: rows=weeks, cols=days)
  const weeks = React.useMemo(() => {
    // Start: 53 weeks ago from viewEnd, aligned to Monday
    const end = new Date(viewEnd);
    end.setHours(0, 0, 0, 0);
    const dayOfWeek = end.getDay();
    const offsetToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const lastMonday = new Date(end);
    lastMonday.setDate(lastMonday.getDate() + offsetToMonday);
    // 53 weeks back
    const startMonday = new Date(lastMonday);
    startMonday.setDate(startMonday.getDate() - 7 * 52);

    const allWeeks: DayCell[][] = [];
    const cursor = new Date(startMonday);
    for (let w = 0; w <= 52; w++) {
      const week: DayCell[] = [];
      for (let d = 0; d < 7; d++) {
        const d2 = new Date(cursor);
        const y = d2.getFullYear();
        const m = String(d2.getMonth() + 1).padStart(2, "0");
        const dd = String(d2.getDate()).padStart(2, "0");
        const ds = `${y}-${m}-${dd}`;
        week.push({
          date: ds,
          studied: studySet.has(ds),
          inCurrentMonth: true, // unused; kept for type compat
          isToday: ds === todayStr(end),
          isFuture: d2.getTime() > end.getTime(),
        });
        cursor.setDate(cursor.getDate() + 1);
      }
      allWeeks.push(week);
    }
    return allWeeks;
  }, [viewEnd, studySet]);

  // Month labels positioned above the grid
  const monthLabels = React.useMemo(() => {
    const labels: { weekIndex: number; label: string }[] = [];
    let lastMonth = -1;
    weeks.forEach((week, wi) => {
      const firstDay = week[0];
      const month = Number(firstDay.date.slice(5, 7)) - 1;
      if (month !== lastMonth && !firstDay.isFuture) {
        labels.push({ weekIndex: wi, label: MONTHS[month] });
        lastMonth = month;
      }
    });
    return labels;
  }, [weeks]);

  // Stats
  const totalStudyDays = studyDays.length;
  const last30Days = weeks
    .flat()
    .filter((d) => {
      const diff = Math.round(
        (today.getTime() - new Date(d.date + "T00:00:00").getTime()) / 86400000
      );
      return diff >= 0 && diff < 30;
    });
  const last30Studied = last30Days.filter((d) => d.studied).length;

  const goBack = () => {
    const d = new Date(viewEnd);
    d.setMonth(d.getMonth() - 3);
    setViewEnd(d);
  };
  const goForward = () => {
    const d = new Date(viewEnd);
    d.setMonth(d.getMonth() + 3);
    if (d > today) setViewEnd(today);
    else setViewEnd(d);
  };
  const goToday = () => setViewEnd(today);

  // Activity level for color intensity
  const level = (studied: boolean) =>
    studied ? "bg-emerald-500" : "bg-muted-foreground/10";

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-extrabold tracking-tight">
            Study Calendar
          </h1>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Your study activity over time — each green square is a day you read at
          least one topic. Build consistency for GATE 2027!
        </p>
      </div>

      {/* Top stats */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBox
          icon={<Flame className="h-4 w-4" />}
          label="Current streak"
          value={`${streak.current}`}
          unit={streak.current === 1 ? "day" : "days"}
          accent="orange"
        />
        <StatBox
          icon={<Trophy className="h-4 w-4" />}
          label="Longest streak"
          value={`${streak.longest}`}
          unit={streak.longest === 1 ? "day" : "days"}
          accent="amber"
        />
        <StatBox
          icon={<TrendingUp className="h-4 w-4" />}
          label="Last 30 days"
          value={`${last30Studied}`}
          unit="/ 30"
          accent="emerald"
        />
        <StatBox
          icon={<Target className="h-4 w-4" />}
          label="Total study days"
          value={`${totalStudyDays}`}
          unit={totalStudyDays === 1 ? "day" : "days"}
          accent="teal"
        />
      </div>

      {/* Heatmap card */}
      <div className="mt-5 rounded-xl border border-border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold">Activity heatmap (last 52 weeks)</h2>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={goBack}
              className="h-7 w-7 p-0"
              aria-label="3 months back"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={goToday}
              className="h-7 px-2 text-[11px]"
            >
              Today
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={goForward}
              className="h-7 w-7 p-0"
              aria-label="3 months forward"
              disabled={viewEnd >= today}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Heatmap grid: horizontal scroll on small screens */}
        <div className="overflow-x-auto scroll-pretty pb-2">
          <div className="inline-flex flex-col gap-1">
            {/* Month labels row */}
            <div className="relative flex h-4 pl-8">
              {monthLabels.map((m) => (
                <span
                  key={`${m.weekIndex}-${m.label}`}
                  className="absolute text-[9px] font-semibold text-muted-foreground"
                  style={{ left: `${8 + m.weekIndex * 14}px` }}
                >
                  {m.label}
                </span>
              ))}
            </div>
            {/* Weeks + day labels */}
            <div className="flex gap-1">
              {/* Day labels column */}
              <div className="flex w-7 flex-col gap-1 pt-0.5">
                {Array.from({ length: 7 }, (_, i) => (
                  <div
                    key={i}
                    className="flex h-3 items-center justify-end pr-1 text-[8px] text-muted-foreground"
                  >
                    {i % 2 === 1 && i < 7 ? DAY_LABELS[Math.floor(i / 2)] || "" : ""}
                  </div>
                ))}
              </div>
              {/* Weeks */}
              <div className="flex gap-1">
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-1">
                    {week.map((d) => (
                      <div
                        key={d.date}
                        title={`${d.date}${d.studied ? " — studied" : ""}`}
                        className={cn(
                          "h-3 w-3 rounded-sm transition-all hover:ring-1 hover:ring-primary",
                          level(d.studied),
                          d.isToday && "ring-1 ring-primary",
                          d.isFuture && "opacity-30"
                        )}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            {/* Legend */}
            <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground">
              <span>Less</span>
              <div className="h-3 w-3 rounded-sm bg-muted-foreground/10" />
              <div className="h-3 w-3 rounded-sm bg-emerald-500/40" />
              <div className="h-3 w-3 rounded-sm bg-emerald-500/70" />
              <div className="h-3 w-3 rounded-sm bg-emerald-500" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {/* Study Time breakdown */}
      <div className="mt-4 rounded-xl border border-border bg-card p-4">
        <h3 className="mb-3 text-sm font-bold">Study Time Breakdown</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-muted/30 p-2.5 text-center">
            <div className="text-lg font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
              {formatHr(studyTime.todaySec)}
            </div>
            <div className="mt-0.5 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
              Today
            </div>
          </div>
          <div className="rounded-lg bg-muted/30 p-2.5 text-center">
            <div className="text-lg font-extrabold tabular-nums text-teal-600 dark:text-teal-400">
              {formatHr(studyTime.weekSec)}
            </div>
            <div className="mt-0.5 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
              This week
            </div>
          </div>
          <div className="rounded-lg bg-muted/30 p-2.5 text-center">
            <div className="text-lg font-extrabold tabular-nums text-cyan-600 dark:text-cyan-400">
              {formatHr(studyTime.monthSec)}
            </div>
            <div className="mt-0.5 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
              Last 30 days
            </div>
          </div>
          <div className="rounded-lg bg-muted/30 p-2.5 text-center">
            <div className="text-lg font-extrabold tabular-nums text-foreground">
              {formatHr(studyTime.totalSec)}
            </div>
            <div className="mt-0.5 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
              All time
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>
            {studySessions.length} focus session
            {studySessions.length !== 1 ? "s" : ""} recorded
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setView("superdash")}
            className="h-7 gap-1 text-[11px] text-primary"
          >
            View on dashboard <ChevronRight className="h-3 w-3" />
          </Button>
        </div>

        {/* Per-subject breakdown */}
        {studyTime.totalSec > 0 ? (
          <div className="mt-3 border-t border-border pt-3">
            <div className="mb-1.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
              By Subject
            </div>
            <div className="space-y-1.5">
              <SubjectBar
                label="Env Chemistry"
                value={studyTime.chemSec}
                total={studyTime.totalSec}
                color="bg-emerald-500"
              />
              <SubjectBar
                label="Env Microbiology"
                value={studyTime.microSec}
                total={studyTime.totalSec}
                color="bg-teal-500"
              />
            </div>
          </div>
        ) : null}
      </div>

      {/* Insights */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-4">
          <h3 className="mb-2 text-sm font-bold">Insights</h3>
          <ul className="space-y-1.5 text-[12px] text-foreground/85">
            <li className="flex items-start gap-1.5">
              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
              <span>
                You&apos;ve studied on{" "}
                <strong className="text-foreground">{totalStudyDays}</strong>{" "}
                day{totalStudyDays !== 1 ? "s" : ""} total.
              </span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
              <span>
                Current streak:{" "}
                <strong className="text-foreground">
                  {streak.current} day{streak.current !== 1 ? "s" : ""}
                </strong>
                . Longest:{" "}
                <strong className="text-foreground">{streak.longest}</strong>.
              </span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-teal-500" />
              <span>
                In the last 30 days you studied{" "}
                <strong className="text-foreground">{last30Studied}</strong>{" "}
                time{last30Studied !== 1 ? "s" : ""} (
                {Math.round((last30Studied / 30) * 100)}% consistency).
              </span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-rose-500" />
              <span>
                Topics read:{" "}
                <strong className="text-foreground">{readTopics.length}</strong>{" "}
                of 63 ({Math.round((readTopics.length / 63) * 100)}% of
                syllabus).
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <h3 className="mb-2 text-sm font-bold">Tips</h3>
          <ul className="space-y-1.5 text-[12px] text-foreground/85">
            <li className="flex items-start gap-1.5">
              <Flame className="mt-0.5 h-3 w-3 shrink-0 text-orange-500" />
              <span>
                Aim to study at least one topic daily — even 15 minutes keeps
                your streak alive.
              </span>
            </li>
            <li className="flex items-start gap-1.5">
              <Target className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              <span>
                Your weekly goal is{" "}
                <strong className="text-foreground">{weeklyGoal} days</strong>.
                Adjust it in Settings if needed.
              </span>
            </li>
            <li className="flex items-start gap-1.5">
              <TrendingUp className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" />
              <span>
                Use spaced repetition: revisit topics every 3-5 days to boost
                retention.
              </span>
            </li>
          </ul>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setView("settings")}
            className="mt-3 h-8 gap-1.5 text-xs"
          >
            <Target className="h-3.5 w-3.5" /> Adjust weekly goal
          </Button>
        </div>
      </div>
    </div>
  );
}

function StatBox({
  icon,
  label,
  value,
  unit,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  accent: "orange" | "amber" | "emerald" | "teal";
}) {
  const accentMap = {
    orange: "from-orange-400 to-rose-500",
    amber: "from-amber-400 to-orange-500",
    emerald: "from-emerald-400 to-teal-500",
    teal: "from-teal-400 to-cyan-500",
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div
        className={cn(
          "mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white",
          accentMap[accent]
        )}
      >
        {icon}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-extrabold tabular-nums leading-none">
          {value}
        </span>
        <span className="text-[10px] text-muted-foreground">{unit}</span>
      </div>
      <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function todayStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function SubjectBar({
  label,
  value,
  total,
  color,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
}) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  const h = value / 3600;
  const formatted = h < 0.1 ? `${Math.round(value / 60)}m` : `${h.toFixed(1)}h`;
  return (
    <div className="flex items-center gap-2">
      <span className="w-32 shrink-0 text-[11px] font-medium text-foreground/85">
        {label}
      </span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-16 shrink-0 text-right text-[10px] font-semibold tabular-nums text-muted-foreground">
        {formatted} ({pct}%)
      </span>
    </div>
  );
}
