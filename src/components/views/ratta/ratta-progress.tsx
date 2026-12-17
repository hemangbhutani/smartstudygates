"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · PROGRESS view
// Coverage by category & priority · flashcard mastery · quiz
// accuracy history · 28-day activity grid + streak · weak-card
// leak list. Everything derived live from the shared store.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  RATTA_CARDS,
  RATTA_SYLLABUS,
  RATTA_TOTALS,
  RATTA_CARD_TOTALS,
} from "@/lib/data/ratta-strategy";
import {
  TrendingUp,
  Flame,
  Layers,
  ClipboardCheck,
  Trophy,
  Settings,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";
import { useRatta, computeStreak, type RattaCardStat } from "./ratta-store";
import { isMastered, masteryStats, phaseProgress, currentPhase } from "./ratta-utils";
import type { RattaView } from "./ratta-nav";

export function RattaProgress({ onNavigate }: { onNavigate: (v: RattaView) => void }) {
  const { done, cardStats, quizLog, activity } = useRatta();

  const allItems = React.useMemo(
    () => RATTA_SYLLABUS.flatMap((c) => c.items.map((i) => ({ ...i, catId: c.id, code: c.code }))),
    []
  );
  const doneCount = allItems.filter((i) => done[i.id]).length;
  const byPriority = React.useMemo(() => {
    const p = (id: string) => allItems.filter((i) => i.priority === id);
    return (["P0", "P1", "P2"] as const).map((id) => {
      const list = p(id);
      return { id, done: list.filter((i) => done[i.id]).length, total: list.length };
    });
  }, [allItems, done]);

  const mastery = masteryStats(cardStats);
  const streak = computeStreak(activity);
  const rounds = quizLog.length;
  const avgAcc = rounds ? Math.round((quizLog.reduce((a, r) => a + r.correct / Math.max(1, r.total), 0) / rounds) * 100) : 0;
  const bestAcc = rounds ? Math.max(...quizLog.map((r) => Math.round((r.correct / Math.max(1, r.total)) * 100))) : 0;

  const phases = phaseProgress(done);
  const current = currentPhase(phases);

  // weak cards: seen but wrong-heavy — the live leakage list
  const weak = React.useMemo(
    () =>
      RATTA_CARDS.filter((c) => (cardStats[c.id]?.wrong ?? 0) > 0)
        .sort((a, b) => (cardStats[b.id]?.wrong ?? 0) - (cardStats[a.id]?.wrong ?? 0))
        .slice(0, 8),
    [cardStats]
  );

  // last 28 days activity
  const activityGrid = React.useMemo(() => {
    const days: { key: string; count: number; label: string }[] = [];
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    for (let i = 27; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86_400_000);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      days.push({ key, count: activity[key] ?? 0, label: d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) });
    }
    return days;
  }, [activity]);

  return (
    <section aria-label="Smart Study progress analytics" className="space-y-4">
      {/* header stats */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <BigStat
          icon={TrendingUp}
          label="Memorization"
          value={`${Math.round((doneCount / Math.max(1, RATTA_TOTALS.syllabusItems)) * 100)}%`}
          sub={`${doneCount}/${RATTA_TOTALS.syllabusItems} items · phase ${current.id}`}
          tone="emerald"
        />
        <BigStat
          icon={Layers}
          label="Card mastery"
          value={`${Math.round((mastery.masteredCount / Math.max(1, RATTA_CARD_TOTALS.cards)) * 100)}%`}
          sub={`${mastery.masteredCount}/${RATTA_CARD_TOTALS.cards} recalled ≥ 2×`}
          tone="teal"
        />
        <BigStat
          icon={ClipboardCheck}
          label="Quiz accuracy"
          value={rounds ? `${avgAcc}%` : "—"}
          sub={rounds ? `${rounds} rounds · best ${bestAcc}%` : "no rounds yet"}
          tone={rounds && avgAcc >= 70 ? "emerald" : "amber"}
        />
        <BigStat
          icon={Flame}
          label="Streak"
          value={`${streak}d`}
          sub={streak > 1 ? "consecutive active days" : streak === 1 ? "active today" : "no activity yet"}
          tone="rose"
        />
      </div>

      {/* priority split + phase bars */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[14px]">Priority split</CardTitle>
            <CardDescription>P0 goldmines first — they pay every single year</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {byPriority.map((p) => (
              <div key={p.id}>
                <div className="mb-0.5 flex items-baseline justify-between text-[11px]">
                  <span className="font-bold">{p.id}</span>
                  <span className="text-muted-foreground">
                    {p.done}/{p.total}
                  </span>
                </div>
                <Progress value={(p.done / Math.max(1, p.total)) * 100} className="h-2" aria-label={`${p.id} progress`} />
              </div>
            ))}
            <p className="text-[10.5px] text-muted-foreground">
              Memorization capture target: 60% → 85% through the leakage log (3-pass spaced rule).
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[14px]">Phase ladder</CardTitle>
            <CardDescription>tracked live against the 5-phase plan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {phases.map((p) => {
              const pct = p.total ? (p.done / p.total) * 100 : 0;
              const isCurrent = p.id === current.id;
              return (
                <div key={p.id} className="flex items-center gap-2">
                  <Badge
                    className={cn(
                      "w-8 justify-center font-mono text-[9.5px]",
                      isCurrent
                        ? "border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "border-border bg-muted text-muted-foreground"
                    )}
                  >
                    {p.id}
                  </Badge>
                  <span className="w-28 shrink-0 truncate text-[11.5px] font-semibold">{p.name}</span>
                  <Progress value={pct} className="h-2 flex-1" aria-label={`${p.name} progress`} />
                  <span className="w-12 shrink-0 text-right text-[10.5px] text-muted-foreground">
                    {p.done}/{p.total}
                  </span>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* category coverage table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-[14px]">Category coverage</CardTitle>
          <CardDescription>the full A–I memorize list, live from the tracker</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-96 overflow-y-auto scroll-pretty">
            <table className="w-full text-[12px]">
              <thead className="sticky top-0 bg-background">
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 pr-2 font-semibold">Cat</th>
                  <th className="py-2 pr-2 font-semibold">Name</th>
                  <th className="py-2 pr-2 font-semibold">Coverage</th>
                  <th className="py-2 font-semibold w-16">State</th>
                </tr>
              </thead>
              <tbody>
                {RATTA_SYLLABUS.map((cat) => {
                  const catDone = cat.items.filter((i) => done[i.id]).length;
                  const pct = (catDone / cat.items.length) * 100;
                  const state = pct === 100 ? "banked" : pct > 0 ? "in progress" : "untouched";
                  return (
                    <tr key={cat.id} className="border-b border-border/50 last:border-0">
                      <td className="py-2 pr-2 font-mono font-black text-emerald-600 dark:text-emerald-400">
                        {cat.code}
                      </td>
                      <td className="max-w-[220px] truncate py-2 pr-2 font-medium" title={cat.name}>
                        {cat.name}
                      </td>
                      <td className="py-2 pr-2">
                        <div className="flex items-center gap-2">
                          <Progress value={pct} className="h-1.5" aria-label={`${cat.name} coverage`} />
                          <span className="w-10 shrink-0 text-[10.5px] text-muted-foreground">
                            {catDone}/{cat.items.length}
                          </span>
                        </div>
                      </td>
                      <td className="py-2">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[9px]",
                            state === "banked"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                              : state === "in progress"
                                ? "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
                                : "text-muted-foreground"
                          )}
                        >
                          {state}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* quiz history + activity grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-[14px]">
              <Trophy className="h-4 w-4 text-muted-foreground" />
              Quiz history
            </CardTitle>
            <CardDescription>last 12 rounds — the capture-rate curve</CardDescription>
          </CardHeader>
          <CardContent>
            {quizLog.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-6 text-center">
                <ClipboardCheck className="h-6 w-6 text-muted-foreground/50" />
                <p className="text-[12px] text-muted-foreground">No rounds logged yet.</p>
                <Button size="sm" variant="outline" className="gap-1.5" onClick={() => onNavigate("quiz")}>
                  Run the first round <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            ) : (
              <div className="flex h-32 items-end gap-1.5">
                {quizLog.slice(-12).map((r, i) => {
                  const pct = Math.round((r.correct / Math.max(1, r.total)) * 100);
                  return (
                    <div
                      key={r.date + i}
                      className="group relative flex h-full flex-1 flex-col justify-end"
                      title={`${r.correct}/${r.total} · ${pct}% · ${new Date(r.date).toLocaleString()}`}
                    >
                      <span className="mb-0.5 text-center text-[9px] font-bold text-muted-foreground opacity-0 group-hover:opacity-100">
                        {pct}%
                      </span>
                      <div
                        className={cn(
                          "rounded-t-sm",
                          pct >= 80 ? "bg-emerald-500/80" : pct >= 50 ? "bg-amber-500/80" : "bg-rose-500/80"
                        )}
                        style={{ height: `${Math.max(4, pct)}%` }}
                        role="img"
                        aria-label={`Round ${i + 1}: ${r.correct} of ${r.total}, ${pct}%`}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-[14px]">
              <Flame className="h-4 w-4 text-rose-500" />
              Activity · last 28 days
            </CardTitle>
            <CardDescription>
              any tracker tick, card grade or quiz round counts — keep the chain alive
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-14 gap-1">
              {activityGrid.map((d) => (
                <div
                  key={d.key}
                  title={`${d.label}: ${d.count} interaction${d.count === 1 ? "" : "s"}`}
                  className={cn(
                    "h-5 rounded-[4px] border",
                    d.count === 0
                      ? "border-border bg-muted/40"
                      : d.count <= 4
                        ? "border-emerald-300/70 bg-emerald-200 dark:border-emerald-900 dark:bg-emerald-900"
                        : d.count <= 12
                          ? "border-emerald-400/70 bg-emerald-400 dark:border-emerald-700 dark:bg-emerald-700"
                          : "border-emerald-600 bg-emerald-600 dark:border-emerald-500 dark:bg-emerald-500"
                  )}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
              <span>4 weeks back</span>
              <span className="flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400">
                <Flame className="h-3 w-3" /> {streak}-day streak
              </span>
              <span>today</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* leakage list */}
      <Card className={weak.length ? "border-rose-200/70 dark:border-rose-900/60" : undefined}>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[14px]">
            <AlertTriangle className="h-4 w-4 text-rose-500" />
            Leakage log · most-forgotten cards
          </CardTitle>
          <CardDescription>
            live from drills — every wrong answer lands here until it is mastered
          </CardDescription>
        </CardHeader>
        <CardContent>
          {weak.length === 0 ? (
            <p className="py-4 text-center text-[12px] text-muted-foreground">
              No wrong grades yet — run a flashcards deck or a quiz round to find the leaks.
            </p>
          ) : (
            <div className="max-h-72 space-y-1.5 overflow-y-auto scroll-pretty pr-1">
              {weak.map((c) => {
                const s: RattaCardStat | undefined = cardStats[c.id];
                return (
                  <div key={c.id} className="flex flex-wrap items-baseline gap-x-2 rounded-lg border border-border/70 px-3 py-2 text-[12px]">
                    <Badge variant="outline" className="text-[9px] text-muted-foreground">
                      {RATTA_SYLLABUS.find((x) => x.id === c.cat)?.code}
                    </Badge>
                    <span className="font-semibold">{c.front}</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="font-black text-emerald-700 dark:text-emerald-300">{c.back}</span>
                    <Badge variant="outline" className="ml-auto border-rose-200 bg-rose-50 text-[9px] text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                      {s?.wrong ?? 0} miss{((s?.wrong ?? 0) === 1 ? "" : "es")} · {s?.correct ?? 0} got
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => onNavigate("settings")}>
          <Settings className="h-3.5 w-3.5" />
          Data & resets live in Settings
        </Button>
      </div>
    </section>
  );
}

function BigStat({
  icon: Icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: typeof TrendingUp;
  label: string;
  value: string;
  sub: string;
  tone: "emerald" | "teal" | "amber" | "rose";
}) {
  const cls = {
    emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    teal: "bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    rose: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
  }[tone];
  return (
    <div className="rounded-xl border border-border bg-card p-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg", cls)}>
          <Icon className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0">
          <div className="text-[9.5px] font-black uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="text-lg font-black leading-tight">{value}</div>
        </div>
      </div>
      <div className="mt-1.5 truncate text-[10px] text-muted-foreground" title={sub}>{sub}</div>
    </div>
  );
}