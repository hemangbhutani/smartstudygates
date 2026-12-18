"use client";

import * as React from "react";
import { useNotesStore, type SuperSessionRecord } from "@/store/notes-store";
import {
  SUPER_SUBJECTS,
  CLUSTERS,
  getCluster,
  currentSprintDayFromDone,
  daysRemainingFromDone,
  TOTAL_SPRINT_DAYS,
  WATER_BLOCKS,
} from "@/lib/data/super-tracks";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  History,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Brain,
  Droplets,
  Sigma,
  Wind,
  Gauge,
  Library,
  Activity,
  Calendar,
  Flame,
  Award,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Minus,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ViewId } from "@/lib/types";

const ICONS: Record<string, typeof Droplets> = {
  Sigma,
  Droplets,
  Brain,
  Wind,
  Gauge,
  Library,
};

type AspectId =
  | "time"
  | "accuracy"
  | "consistency"
  | "stage_quality"
  | "subject_balance"
  | "focus"
  | "repeat_burden";

interface Aspect {
  id: AspectId;
  label: string;
  short: string;
  icon: typeof Clock;
  tone: "emerald" | "amber" | "rose" | "teal" | "violet";
  compute: (records: SuperSessionRecord[], sprintDaysDone: number[], tracker?: Record<string, unknown>) => {
    score: number; // 0-100
    headline: string;
    detail: string;
    verdict: "strong" | "ok" | "weak";
  };
}

const ASPECTS: Aspect[] = [
  {
    id: "time",
    label: "Time invested",
    short: "Time",
    icon: Clock,
    tone: "teal",
    compute: (records) => {
      const total = records.reduce((s, r) => s + r.actualMinutes, 0);
      const sessions = records.length;
      const avgPerSession = sessions > 0 ? Math.round(total / sessions) : 0;
      // target: 5+ hrs/sprint so far is strong (300m), 150-300 ok, <150 weak
      const score = Math.min(100, Math.round((total / 600) * 100));
      return {
        score,
        headline: `${total}m total · ${sessions} sessions`,
        detail: `Average ${avgPerSession}m per session. ${total >= 600 ? "On track for the 20-day sprint pace." : total >= 300 ? "Building momentum — push to 10h logged." : "Need more time on the clock — pace is low."}`,
        verdict: total >= 600 ? "strong" : total >= 300 ? "ok" : "weak",
      };
    },
  },
  {
    id: "accuracy",
    label: "Accuracy",
    short: "Acc",
    icon: Target,
    tone: "emerald",
    compute: (records) => {
      const att = records.reduce((s, r) => s + r.stages.reduce((a, st) => a + st.attempted, 0), 0);
      const cor = records.reduce((s, r) => s + r.stages.reduce((a, st) => a + st.correct, 0), 0);
      const acc = att > 0 ? Math.round((cor / att) * 100) : 0;
      return {
        score: acc,
        headline: att > 0 ? `${acc}% · ${cor}/${att} correct` : "No attempts yet",
        detail:
          att === 0
            ? "Log sessions with attempts/correct counts to see accuracy."
            : acc >= 75
            ? "Above the 75% pass-line for ES PYQs. Hold the pace."
            : acc >= 60
            ? "Borderline — drill weak templates and re-solve Error-Lock entries."
            : "Below 60% — switch to revision-first for flagged blocks.",
        verdict: acc >= 75 ? "strong" : acc >= 60 ? "ok" : "weak",
      };
    },
  },
  {
    id: "consistency",
    label: "Daily consistency",
    short: "Streak",
    icon: Flame,
    tone: "rose",
    compute: (records, doneDays) => {
      // streak = consecutive days (from today backwards) that have a record OR are marked done
      const today = currentSprintDayFromDone(doneDays);
      let streak = 0;
      for (let d = today; d >= 1; d--) {
        const hasRec = records.some((r) => r.sprintDay === d);
        const isDone = doneDays.includes(d);
        if (hasRec || isDone) streak++;
        else if (d < today) break; // allow today not yet done
        else break;
      }
      const score = Math.min(100, streak * 12);
      return {
        score,
        headline: `${streak} day streak`,
        detail:
          streak >= 7
            ? "Locked in — momentum is compounding."
            : streak >= 3
            ? "Building the chain — keep going."
            : "Early days — protect the streak tomorrow.",
        verdict: streak >= 7 ? "strong" : streak >= 3 ? "ok" : "weak",
      };
    },
  },
  {
    id: "stage_quality",
    label: "Stage completion",
    short: "Stages",
    icon: Activity,
    tone: "violet",
    compute: (records) => {
      const total = records.reduce((s, r) => s + r.stages.length, 0);
      const done = records.reduce((s, r) => s + r.stages.filter((st) => st.completed).length, 0);
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return {
        score: pct,
        headline: `${done}/${total} stages completed`,
        detail:
          total === 0
            ? "No stages logged yet."
            : pct >= 90
            ? "Disciplined — every stage is being finished."
            : pct >= 70
            ? "Good — a few skipped stages, mostly intentional."
            : "Skipping too many stages — revision is the first to leak.",
        verdict: pct >= 90 ? "strong" : pct >= 70 ? "ok" : "weak",
      };
    },
  },
  {
    id: "subject_balance",
    label: "Subject balance",
    short: "Balance",
    icon: Sigma,
    tone: "teal",
    compute: (records) => {
      const bySubject: Record<string, number> = {};
      for (const r of records) {
        bySubject[r.subjectId] = (bySubject[r.subjectId] ?? 0) + r.actualMinutes;
      }
      const total = Object.values(bySubject).reduce((s, n) => s + n, 0);
      const env = bySubject["environment"] ?? 0;
      const ga = bySubject["ga_maths"] ?? 0;
      if (total === 0) {
        return {
          score: 0,
          headline: "No data yet",
          detail: "Log sessions across GA+Maths and Environment to see balance.",
          verdict: "weak",
        };
      }
      const envPct = Math.round((env / total) * 100);
      const gaPct = Math.round((ga / total) * 100);
      // ideal: env 65-75%, ga 25-35%
      const idealEnv = envPct >= 55 && envPct <= 80;
      const score = idealEnv ? 100 : Math.max(0, 100 - Math.abs(envPct - 68) * 2);
      return {
        score,
        headline: `Env ${envPct}% · GA+Maths ${gaPct}%`,
        detail: idealEnv
          ? "Healthy split — Environment gets the lion's share, GA+Maths holds its drill lane."
          : envPct > 80
          ? "Over-indexed on Environment — GA+Maths drill is leaking."
          : "Over-indexed on GA+Maths — Environment sprint is starved.",
        verdict: idealEnv ? "strong" : "ok",
      };
    },
  },
  {
    id: "focus",
    label: "Focus quality",
    short: "Focus",
    icon: Brain,
    tone: "violet",
    compute: (records) => {
      const rated = records.filter((r) => r.focusRating > 0);
      if (rated.length === 0) {
        return {
          score: 0,
          headline: "No focus ratings yet",
          detail: "Rate each session 1-5 to see your focus trend.",
          verdict: "weak",
        };
      }
      const avg = rated.reduce((s, r) => s + r.focusRating, 0) / rated.length;
      const score = Math.round((avg / 5) * 100);
      return {
        score,
        headline: `${avg.toFixed(1)}/5 average`,
        detail:
          avg >= 4
            ? "Locked-in sessions — environment is supporting deep work."
            : avg >= 3
            ? "Decent — trim distractions during PYQ gauntlets."
            : "Fragmented — protect the first 90 min of each session.",
        verdict: avg >= 4 ? "strong" : avg >= 3 ? "ok" : "weak",
      };
    },
  },
  {
    id: "repeat_burden",
    label: "Repeat-flag burden",
    short: "Repeat",
    icon: AlertTriangle,
    tone: "amber",
    compute: (_records, _done, tracker) => {
      const entries = Object.values(tracker ?? {});
      const flagged = entries.filter((e: any) => e?.repeatFlag).length;
      const score = entries.length === 0 ? 0 : Math.max(0, 100 - flagged * 20);
      return {
        score,
        headline: entries.length === 0 ? "No tracker data" : `${flagged} block${flagged !== 1 ? "s" : ""} flagged for repeat`,
        detail:
          entries.length === 0
            ? "Log sessions with attempts to populate the tracker."
            : flagged === 0
            ? "Clean — no blocks need re-solving."
            : flagged <= 2
            ? "Manageable — schedule one re-solve micro-session tomorrow."
            : "Heavy — block a full repeat cycle before moving forward.",
        verdict: flagged === 0 ? "strong" : flagged <= 2 ? "ok" : "weak",
      };
    },
  } as Aspect,
];

export function PerformanceHistoryView() {
  const setView = useNotesStore((s) => s.setView);
  const superSessionRecords = useNotesStore((s) => s.superSessionRecords);
  const sprintDaysDone = useNotesStore((s) => s.sprintDaysDone);
  const superTopicTracker = useNotesStore((s) => s.superTopicTracker);
  const clearTopicRepeat = useNotesStore((s) => s.clearTopicRepeat);

  const records = superSessionRecords;
  const todayDay = currentSprintDayFromDone(sprintDaysDone);
  const remaining = daysRemainingFromDone(sprintDaysDone);

  // compute all aspects
  const aspectResults = ASPECTS.map((a) => ({
    aspect: a,
    result: a.compute(records, sprintDaysDone, superTopicTracker as any),
  }));

  // per-day breakdown
  const dayBreakdown = React.useMemo(() => {
    const map: Record<number, { minutes: number; attempted: number; correct: number; sessions: number; focus: number[] }> = {};
    for (const r of records) {
      if (!map[r.sprintDay]) map[r.sprintDay] = { minutes: 0, attempted: 0, correct: 0, sessions: 0, focus: [] };
      map[r.sprintDay].minutes += r.actualMinutes;
      map[r.sprintDay].sessions += 1;
      map[r.sprintDay].focus.push(r.focusRating);
      for (const st of r.stages) {
        map[r.sprintDay].attempted += st.attempted;
        map[r.sprintDay].correct += st.correct;
      }
    }
    return Object.entries(map)
      .map(([day, d]) => ({
        day: parseInt(day),
        ...d,
        accuracy: d.attempted > 0 ? Math.round((d.correct / d.attempted) * 100) : 0,
        focusAvg: d.focus.length > 0 ? d.focus.reduce((a, b) => a + b, 0) / d.focus.length : 0,
      }))
      .sort((a, b) => a.day - b.day);
  }, [records]);

  // per-subject breakdown
  const subjectBreakdown = React.useMemo(() => {
    return SUPER_SUBJECTS.map((subject) => {
      const recs = records.filter((r) => r.subjectId === subject.id);
      const mins = recs.reduce((s, r) => s + r.actualMinutes, 0);
      const att = recs.reduce((s, r) => s + r.stages.reduce((a, st) => a + st.attempted, 0), 0);
      const cor = recs.reduce((s, r) => s + r.stages.reduce((a, st) => a + st.correct, 0), 0);
      const focus = recs.length > 0 ? recs.reduce((s, r) => s + r.focusRating, 0) / recs.length : 0;
      return {
        subject,
        sessions: recs.length,
        minutes: mins,
        attempted: att,
        correct: cor,
        accuracy: att > 0 ? Math.round((cor / att) * 100) : 0,
        focusAvg: focus,
      };
    });
  }, [records]);

  // per-stage breakdown
  const stageBreakdown = React.useMemo(() => {
    const map: Record<string, { attempted: number; correct: number; completed: number; total: number }> = {};
    for (const r of records) {
      for (const st of r.stages) {
        if (!map[st.stageId]) map[st.stageId] = { attempted: 0, correct: 0, completed: 0, total: 0 };
        map[st.stageId].attempted += st.attempted;
        map[st.stageId].correct += st.correct;
        map[st.stageId].total += 1;
        if (st.completed) map[st.stageId].completed += 1;
      }
    }
    return Object.entries(map).map(([stageId, d]) => ({
      stageId,
      ...d,
      accuracy: d.attempted > 0 ? Math.round((d.correct / d.attempted) * 100) : 0,
      completion: d.total > 0 ? Math.round((d.completed / d.total) * 100) : 0,
    }));
  }, [records]);

  const overallScore = Math.round(
    aspectResults.reduce((s, r) => s + r.result.score, 0) / aspectResults.length
  );

  return (
    <div className="space-y-5 pb-4">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={() => setView("superdash" as ViewId)} className="h-8">
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Master dashboard
        </Button>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-[10px]">
            <History className="mr-1 h-3 w-3" /> {records.length} sessions logged
          </Badge>
          <Badge variant="outline" className="text-[10px]">
            Day {todayDay} · {remaining} left
          </Badge>
        </div>
      </div>

      {/* overall score */}
      <Card className="overflow-hidden p-0">
        <div className="flex flex-col gap-3 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-pink-50 p-5 dark:from-violet-950/20 dark:via-fuchsia-950/15 dark:to-pink-950/10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-xl font-black tracking-tight">
              <Award className="h-6 w-6 text-violet-600" />
              Performance analysis
            </h1>
            <p className="mt-1 text-[12px] text-muted-foreground">
              Multi-aspect daily breakdown of your journey · {ASPECTS.length} aspects tracked
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative h-20 w-20">
              <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted/20" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="url(#scoreGrad)"
                  strokeWidth="6"
                  strokeDasharray={`${(overallScore / 100) * 213.6} 213.6`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-xl font-black tabular-nums">{overallScore}</div>
                <div className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">overall</div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* aspect cards grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {aspectResults.map(({ aspect, result }) => (
          <AspectCard key={aspect.id} aspect={aspect} result={result} />
        ))}
      </div>

      {/* per-day breakdown */}
      <Card className="p-5">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
          <Calendar className="h-5 w-5 text-teal-600" />
          Per-day breakdown
        </h2>
        {dayBreakdown.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No sessions logged yet. Start a session from the master dashboard.
          </div>
        ) : (
          <div className="space-y-1.5">
            {dayBreakdown.map((d) => (
              <div key={d.day} className="flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2 text-[12px]">
                <Badge
                  variant={sprintDaysDone.includes(d.day) ? "default" : "secondary"}
                  className="h-5 w-9 justify-center text-[10px] font-bold"
                >
                  D{d.day}
                </Badge>
                <div className="flex flex-1 items-center gap-3">
                  <span className="flex items-center gap-1 tabular-nums">
                    <Clock className="h-3 w-3 text-muted-foreground" /> {d.minutes}m
                  </span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Activity className="h-3 w-3 text-muted-foreground" /> {d.sessions} sess
                  </span>
                  {d.attempted > 0 ? (
                    <span className={cn("flex items-center gap-1 font-semibold tabular-nums", d.accuracy >= 70 ? "text-emerald-600" : d.accuracy >= 50 ? "text-amber-600" : "text-rose-600")}>
                      <Target className="h-3 w-3" /> {d.accuracy}%
                    </span>
                  ) : null}
                  {d.focusAvg > 0 ? (
                    <span className="flex items-center gap-1 tabular-nums text-muted-foreground">
                      <Brain className="h-3 w-3" /> {d.focusAvg.toFixed(1)}/5
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* per-subject + per-stage */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
            <Sigma className="h-5 w-5 text-violet-600" />
            Per-subject breakdown
          </h2>
          <div className="space-y-2">
            {subjectBreakdown.map(({ subject, sessions, minutes, accuracy, focusAvg, attempted, correct }) => {
              const Icon = ICONS[subject.icon] ?? Sigma;
              return (
                <div key={subject.id} className="rounded-lg border border-border bg-card p-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `${subject.color}1a`, color: subject.color }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="truncate text-[13px] font-bold">{subject.label}</span>
                        <Badge variant="outline" className="text-[9px]">{sessions} sess · {minutes}m</Badge>
                      </div>
                      {attempted > 0 ? (
                        <div className="mt-1 flex items-center gap-2">
                          <Progress value={accuracy} className="h-1.5 flex-1" />
                          <span className={cn("text-[10px] font-bold tabular-nums", accuracy >= 70 ? "text-emerald-600" : accuracy >= 50 ? "text-amber-600" : "text-rose-600")}>
                            {accuracy}%
                          </span>
                        </div>
                      ) : (
                        <div className="mt-1 text-[10px] text-muted-foreground">No attempts logged</div>
                      )}
                      {focusAvg > 0 ? (
                        <div className="mt-0.5 text-[10px] text-muted-foreground">focus {focusAvg.toFixed(1)}/5 · {correct}/{attempted} correct</div>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
            <Activity className="h-5 w-5 text-emerald-600" />
            Per-stage breakdown
          </h2>
          {stageBreakdown.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
              No stages logged yet.
            </div>
          ) : (
            <div className="space-y-2">
              {stageBreakdown.map((s) => (
                <div key={s.stageId} className="rounded-lg border border-border bg-card p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold capitalize">{s.stageId.replace(/_/g, " ")}</span>
                    <Badge variant="outline" className="text-[9px]">{s.completed}/{s.total} done</Badge>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground">completion</span>
                    <Progress value={s.completion} className="h-1.5 flex-1" />
                    <span className="text-[10px] font-bold tabular-nums">{s.completion}%</span>
                  </div>
                  {s.attempted > 0 ? (
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-[10px] text-muted-foreground">accuracy</span>
                      <Progress value={s.accuracy} className="h-1.5 flex-1" />
                      <span className={cn("text-[10px] font-bold tabular-nums", s.accuracy >= 70 ? "text-emerald-600" : s.accuracy >= 50 ? "text-amber-600" : "text-rose-600")}>
                        {s.accuracy}%
                      </span>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* repeat-flag queue */}
      <Card className="p-5">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
          <AlertTriangle className="h-5 w-5 text-amber-600" />
          Repeat-flag queue
        </h2>
        {Object.keys(superTopicTracker).length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
            No tracker data yet. Log sessions with attempts/correct to populate.
          </div>
        ) : (
          <div className="space-y-1.5">
            {Object.entries(superTopicTracker).map(([blockId, state]: [string, any]) => {
              const block = WATER_BLOCKS.find((b) => b.id === blockId);
              return (
                <div
                  key={blockId}
                  className={cn(
                    "flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-[11px]",
                    state?.repeatFlag
                      ? "border-rose-300 bg-rose-50 dark:border-rose-900/40 dark:bg-rose-950/15"
                      : "border-border"
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">{block?.label ?? blockId}</div>
                    <div className="text-[10px] text-muted-foreground">
                      {state.attempted > 0 ? `${state.correct}/${state.attempted} · ${state.accuracy}%` : "no attempts"}
                      {state.repeatFlag && state.repeatReason ? ` · ${state.repeatReason}` : ""}
                    </div>
                  </div>
                  {state?.repeatFlag ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => clearTopicRepeat(blockId)}
                      className="h-7 text-[10px]"
                    >
                      Clear flag
                    </Button>
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

function AspectCard({
  aspect,
  result,
}: {
  aspect: Aspect;
  result: { score: number; headline: string; detail: string; verdict: "strong" | "ok" | "weak" };
}) {
  const Icon = aspect.icon;
  const toneMap: Record<string, { ring: string; text: string; bar: string }> = {
    emerald: { ring: "border-emerald-200 dark:border-emerald-900/40", text: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500" },
    amber: { ring: "border-amber-200 dark:border-amber-900/40", text: "text-amber-600 dark:text-amber-400", bar: "bg-amber-500" },
    rose: { ring: "border-rose-200 dark:border-rose-900/40", text: "text-rose-600 dark:text-rose-400", bar: "bg-rose-500" },
    teal: { ring: "border-teal-200 dark:border-teal-900/40", text: "text-teal-600 dark:text-teal-400", bar: "bg-teal-500" },
    violet: { ring: "border-violet-200 dark:border-violet-900/40", text: "text-violet-600 dark:text-violet-400", bar: "bg-violet-500" },
  };
  const tone = toneMap[aspect.tone];
  const verdictIcon =
    result.verdict === "strong" ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> :
    result.verdict === "ok" ? <Minus className="h-3.5 w-3.5 text-amber-500" /> :
    <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <Card className={cn("p-4", tone.ring)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Icon className={cn("h-4 w-4", tone.text)} />
            <span className="text-[12px] font-bold">{aspect.label}</span>
          </div>
          {verdictIcon}
        </div>
        <div className={cn("mt-2 text-lg font-black tabular-nums", tone.text)}>
          {result.headline}
        </div>
        <div className="mt-1.5">
          <Progress value={result.score} className="h-1.5" />
        </div>
        <p className="mt-2 text-[10px] leading-snug text-muted-foreground">{result.detail}</p>
      </Card>
    </motion.div>
  );
}