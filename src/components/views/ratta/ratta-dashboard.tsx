"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · DASHBOARD (landing view)
// Stats · current phase · quick actions · today's routine ·
// category coverage · reality strip. All numbers live from the
// shared ratta store (localStorage-persisted).
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  RATTA_REALITY,
  RATTA_ROUTINE,
  RATTA_SYLLABUS,
  RATTA_TOTALS,
  RATTA_CARD_TOTALS,
} from "@/lib/data/ratta-strategy";
import { daysToExam } from "@/lib/analytics/exam-deep-analytics";
import {
  Flame,
  Zap,
  Layers,
  ClipboardCheck,
  ScrollText,
  CheckCircle2,
  ArrowRight,
  Route,
  Play,
  Target,
  TriangleAlert,
  Timer,
  Trophy,
  StickyNote,
  NotebookText,
  ChartColumn,
  FlaskConical,
  CalendarClock,
} from "lucide-react";
import { RATTA_NOTES } from "@/lib/data/ratta-notes";
import { currentPlanDay, smartPlanDay } from "@/lib/data/smart-study-plan";
import { useRatta, computeStreak } from "./ratta-store";
import { masteryStats, phaseProgress, currentPhase } from "./ratta-utils";
import { RATTA_NAV, type RattaView, type RattaNavGroup } from "./ratta-nav";

export function RattaDashboard({ onNavigate }: { onNavigate: (v: RattaView) => void }) {
  const { done, cardStats, quizLog, activity, sessions, planStages } = useRatta();

  const allItems = React.useMemo(
    () => RATTA_SYLLABUS.flatMap((c) => c.items.map((i) => ({ ...i, catId: c.id, code: c.code }))),
    []
  );
  const doneCount = allItems.filter((i) => done[i.id]).length;
  const p0List = allItems.filter((i) => i.priority === "P0");
  const p0Done = p0List.filter((i) => done[i.id]).length;

  const mastery = masteryStats(cardStats);
  const rounds = quizLog.length;
  const avgAcc =
    rounds > 0
      ? Math.round((quizLog.reduce((a, r) => a + r.correct / Math.max(1, r.total), 0) / rounds) * 100)
      : 0;
  const streak = computeStreak(activity);
  const sessionCount = sessions.length;

  // today's staged-plan day (D1–D40) — the "what do I do right now" resume pointer
  const planDay = React.useMemo(() => currentPlanDay(planStages), [planStages]);
  const planToday = React.useMemo(() => smartPlanDay(planDay), [planDay]);

  const phases = React.useMemo(() => phaseProgress(done), [done]);
  const current = currentPhase(phases);

  const days = React.useMemo(() => Math.max(0, daysToExam()), []);

  return (
    <section aria-label="Smart Study dashboard" className="space-y-5">
      {/* ============ hero ============ */}
      <Card className="overflow-hidden border-emerald-200/70 bg-gradient-to-br from-emerald-50/80 via-transparent to-teal-50/50 dark:border-emerald-900/60 dark:from-emerald-950/30 dark:to-teal-950/20">
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Zap className="h-3 w-3" /> SMART STUDY · active
            </Badge>
            <Badge variant="outline" className="text-[11px]">
              phase {current.id} · {current.name}
            </Badge>
            <Badge variant="outline" className="border-amber-200 bg-amber-50 text-[11px] text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
              <Timer className="h-3 w-3" /> {days}d to GATE ES 2027
            </Badge>
            {streak > 0 ? (
              <Badge variant="outline" className="border-rose-200 bg-rose-50 text-[11px] text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                <Flame className="h-3 w-3" /> {streak}-day streak
              </Badge>
            ) : null}
          </div>

          <h1 className="mt-3 text-xl font-black leading-tight tracking-tight sm:text-2xl">
            Smart Study HQ — minimum topics, maximum output.
          </h1>
          <p className="mt-1 max-w-3xl text-[12.5px] leading-relaxed text-muted-foreground">
            Target: <b className="text-emerald-700 dark:text-emerald-400">60+</b> — GA + Maths at full practice
            (22/28) and the selected Sec 2–9 chapters carry the rest (38–42). Open Smart Notes, check the
            6-paper analytics, then drill — every result is saved locally.
          </p>

          {/* phase progress strip */}
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((p) => {
              const pct = p.total > 0 ? (p.done / p.total) * 100 : 0;
              const isCurrent = p.id === current.id;
              return (
                <div
                  key={p.id}
                  className={cn(
                    "rounded-lg border p-2.5",
                    isCurrent
                      ? "border-emerald-300/80 bg-background shadow-sm dark:border-emerald-900/60"
                      : "border-border bg-background/60"
                  )}
                >
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="text-[10.5px] font-black tracking-wide text-muted-foreground">
                      {p.id}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {p.done}/{p.total}
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] font-bold leading-tight">{p.name}</div>
                  <div className="mt-0.5 text-[9.5px] text-muted-foreground">{p.days}</div>
                  <Progress value={pct} className="mt-1.5 h-1.5" aria-label={`${p.name} progress`} />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ============ today's plan — the resume pointer ============ */}
      <Card className="border-emerald-300/80 bg-gradient-to-r from-emerald-50/70 to-transparent dark:border-emerald-800/70 dark:from-emerald-950/25">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-emerald-600 text-white">
            <span className="text-[9px] font-bold leading-none opacity-80">DAY</span>
            <span className="text-lg font-black leading-none">{planDay}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="gap-1 border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Route className="h-3 w-3" /> continue today's plan
              </Badge>
              <span className="text-[13px] font-bold">{planToday.focus}</span>
            </div>
            <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">{planToday.goal}</p>
          </div>
          <Button
            size="sm"
            className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
            onClick={() => onNavigate("smartplan")}
          >
            <Play className="h-3.5 w-3.5" /> Open D{planDay}
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </CardContent>
      </Card>

      {/* ============ stat tiles ============ */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-5">
        <StatTile
          icon={ScrollText}
          label="Memorized"
          value={`${doneCount}/${RATTA_TOTALS.syllabusItems}`}
          sub={`${Math.round((doneCount / Math.max(1, RATTA_TOTALS.syllabusItems)) * 100)}% of the smart-study syllabus`}
          pct={(doneCount / Math.max(1, RATTA_TOTALS.syllabusItems)) * 100}
          tone="emerald"
        />
        <StatTile
          icon={Target}
          label="P0 goldmines"
          value={`${p0Done}/${p0List.length}`}
          sub="highest-yield tables, pay every year"
          pct={(p0Done / Math.max(1, p0List.length)) * 100}
          tone="emerald"
        />
        <StatTile
          icon={Layers}
          label="Cards mastered"
          value={`${mastery.masteredCount}/${RATTA_CARD_TOTALS.cards}`}
          sub="recalled ≥ 2× each"
          pct={(mastery.masteredCount / Math.max(1, RATTA_CARD_TOTALS.cards)) * 100}
          tone="teal"
        />
        <StatTile
          icon={ClipboardCheck}
          label="Quiz accuracy"
          value={rounds > 0 ? `${avgAcc}%` : "—"}
          sub={rounds > 0 ? `over ${rounds} round${rounds === 1 ? "" : "s"}` : "no rounds yet"}
          pct={rounds > 0 ? avgAcc : 0}
          tone={rounds > 0 && avgAcc >= 70 ? "emerald" : rounds > 0 ? "amber" : "neutral"}
        />
        <StatTile
          icon={Flame}
          label="Streak"
          value={`${streak}d`}
          sub={streak > 0 ? "keep the chain alive" : "act today to start one"}
          pct={Math.min(100, streak * 10)}
          tone="rose"
          className="col-span-2 md:col-span-1"
        />
      </div>

      {/* ============ quick actions ============ */}
      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-[14px] font-bold">Quick actions</h2>
          <span className="text-[10.5px] text-muted-foreground">jump straight into the drill loop</span>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-8">
          <QuickAction
            icon={NotebookText}
            title="Smart Notes"
            sub="selected topics · Sec 2–9"
            onClick={() => onNavigate("smartnotes")}
            badge="25 chapters"
          />
          <QuickAction
            icon={ChartColumn}
            title="Analytics Hub"
            sub="papers · progress · optimizer"
            onClick={() => onNavigate("analytics")}
            badge="3 tabs"
          />
          <QuickAction
            icon={StickyNote}
            title="Notes"
            sub="memory notes · full payload"
            onClick={() => onNavigate("notes")}
            badge={`${Object.keys(RATTA_NOTES).length} items`}
          />
          <QuickAction
            icon={FlaskConical}
            title="Tests"
            sub="timed rote tests + review"
            onClick={() => onNavigate("tests")}
            badge={rounds > 0 ? `${avgAcc}%` : "new"}
          />
          <QuickAction
            icon={CalendarClock}
            title="Sessions"
            sub="guided 4-slot study day"
            onClick={() => onNavigate("sessions")}
            badge={sessionCount > 0 ? `${sessionCount}` : "new"}
          />
          <QuickAction
            icon={Layers}
            title="Flashcards"
            sub="flip & self-grade the recall deck"
            onClick={() => onNavigate("flashcards")}
            badge={`${mastery.masteredCount}/${RATTA_CARD_TOTALS.cards}`}
          />
          <QuickAction
            icon={ClipboardCheck}
            title="Blanks Quiz"
            sub="10-question MCQ round"
            onClick={() => onNavigate("quiz")}
            badge={rounds > 0 ? `${rounds} done` : "new"}
          />
          <QuickAction
            icon={Trophy}
            title="Reality"
            sub="ceiling vs cutoff, the +8–10 fix"
            onClick={() => onNavigate("reality")}
            badge={RATTA_REALITY.ceiling}
          />
        </div>
      </div>

      {/* ============ all features (mirror grid) ============ */}
      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-[14px] font-bold">All features — full app, smart-study-skinned</h2>
          <span className="text-[10.5px] text-muted-foreground">
            every main-app tool, surfaced inside Smart Study
          </span>
        </div>
        <MirrorGrid onNavigate={onNavigate} />
      </div>

      {/* ============ routine + coverage ============ */}
      <div className="grid gap-4 lg:grid-cols-5">
        {/* today's routine */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-[15px]">
              <Timer className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Today's smart-study day · 1.5 h
            </CardTitle>
            <CardDescription>four fixed slots — same shape every day</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {RATTA_ROUTINE.map((s, i) => (
              <div
                key={s.slot}
                className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/40 p-2.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-100 text-[10px] font-black text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[12px] font-bold">{s.name}</span>
                    <span className="text-[9.5px] font-semibold text-muted-foreground">{s.slot}</span>
                  </div>
                  <div className="text-[11px] leading-relaxed text-muted-foreground">{s.detail}</div>
                </div>
              </div>
            ))}
            <Button
              size="sm"
              className="mt-1 w-full gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              onClick={() => onNavigate("flashcards")}
            >
              Start the recall drill
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>

        {/* category coverage */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-[15px]">Coverage by strategy category</CardTitle>
            <CardDescription>
              the {RATTA_TOTALS.syllabusItems}-item memorize list, grouped A–I
            </CardDescription>
          </CardHeader>
          <CardContent className="max-h-[430px] space-y-2.5 overflow-y-auto scroll-pretty pr-1">
            {RATTA_SYLLABUS.map((cat) => {
              const catDone = cat.items.filter((i) => done[i.id]).length;
              const isSkip = cat.id === "cat-skip";
              return (
                <div key={cat.id}>
                  <div className="mb-0.5 flex items-baseline justify-between gap-2">
                    <span className="flex min-w-0 items-baseline gap-1.5">
                      <span
                        className={cn(
                          "font-mono text-[10px] font-black",
                          isSkip ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"
                        )}
                      >
                        {cat.code}
                      </span>
                      <span className="truncate text-[12px] font-semibold">{cat.name}</span>
                    </span>
                    <span className="shrink-0 text-[10.5px] font-semibold text-muted-foreground">
                      {catDone}/{cat.items.length}
                    </span>
                  </div>
                  <Progress
                    value={(catDone / cat.items.length) * 100}
                    className={cn("h-1.5", isSkip && "opacity-60")}
                    aria-label={`${cat.name} coverage`}
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* ============ reality strip ============ */}
      <Card className="border-rose-200/70 dark:border-rose-900/60">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5 sm:w-64 sm:shrink-0">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
            <div>
              <div className="text-[13px] font-bold">Reality check</div>
              <div className="text-[11px] leading-relaxed text-muted-foreground">
                rote-only ceiling {RATTA_REALITY.ceiling} vs cutoff {RATTA_REALITY.cutoffBand} —
                the gap closes only with the formula-plug fix.
              </div>
            </div>
          </div>
          <Separator className="hidden sm:block sm:h-10 sm:w-px" />
          <div className="flex flex-1 flex-wrap items-center gap-1.5">
            {RATTA_REALITY.fix.pack.map((p) => (
              <Badge
                key={p}
                variant="outline"
                className="gap-1 border-emerald-200 bg-emerald-50 text-[10px] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-3 w-3" />
                {p}
              </Badge>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="shrink-0 gap-1.5 text-[11px]"
            onClick={() => onNavigate("reality")}
          >
            See the math
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}

// ---------------- small pieces ----------------

function StatTile({
  icon: Icon,
  label,
  value,
  sub,
  pct,
  tone,
  className,
}: {
  icon: typeof Flame;
  label: string;
  value: string;
  sub: string;
  pct: number;
  tone: "emerald" | "teal" | "amber" | "rose" | "neutral";
  className?: string;
}) {
  const bar =
    tone === "emerald"
      ? "bg-emerald-500"
      : tone === "teal"
        ? "bg-teal-500"
        : tone === "amber"
          ? "bg-amber-500"
          : tone === "rose"
            ? "bg-rose-500"
            : "bg-zinc-400";
  const iconCls =
    tone === "emerald"
      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
      : tone === "teal"
        ? "bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"
        : tone === "amber"
          ? "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
          : tone === "rose"
            ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
            : "bg-muted text-muted-foreground";
  return (
    <div className={cn("rounded-xl border border-border bg-card p-3 shadow-sm", className)}>
      <div className="flex items-center gap-2">
        <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg", iconCls)}>
          <Icon className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0">
          <div className="text-[9.5px] font-black uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="text-lg font-black leading-tight">{value}</div>
        </div>
      </div>
      <Progress value={pct} className="mt-2 h-1" aria-label={`${label} progress`} />
      <div className="mt-1 truncate text-[10px] text-muted-foreground" title={sub}>{sub}</div>
    </div>
  );
}

function QuickAction({
  icon: Icon,
  title,
  sub,
  onClick,
  badge,
}: {
  icon: typeof Layers;
  title: string;
  sub: string;
  onClick: () => void;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:hover:border-emerald-900"
    >
      <div className="flex w-full items-center justify-between">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-950/60 dark:text-emerald-300 dark:group-hover:bg-emerald-500 dark:group-hover:text-white">
          <Icon className="h-4 w-4" />
        </span>
        {badge ? (
          <Badge variant="outline" className="text-[9px] text-muted-foreground">
            {badge}
          </Badge>
        ) : null}
      </div>
      <div className="text-[12.5px] font-bold leading-tight">{title}</div>
      <div className="text-[10.5px] leading-snug text-muted-foreground">{sub}</div>
      <span className="mt-auto flex items-center gap-1 text-[10px] font-semibold text-emerald-600 opacity-0 transition-opacity group-hover:opacity-100 dark:text-emerald-400">
        open <ArrowRight className="h-3 w-3" />
      </span>
    </button>
  );
}

// ---------------- mirror grid (all features) ----------------

const MIRROR_GROUPS: { label: string; groups: string[] }[] = [
  { label: "Core", groups: ["Core"] },
  { label: "Study", groups: ["Study"] },
  { label: "Practice", groups: ["Practice"] },
  { label: "Insights", groups: ["Insights"] },
];

function MirrorGrid({ onNavigate }: { onNavigate: (v: RattaView) => void }) {
  return (
    <div className="space-y-3">
      {MIRROR_GROUPS.map((mg) => {
        const items = RATTA_NAV.filter((g) => mg.groups.includes(g.label)).flatMap(
          (g: RattaNavGroup) => g.items
        );
        if (items.length === 0) return null;
        return (
          <div key={mg.label}>
            <div className="mb-1.5 flex items-baseline gap-2 px-0.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">
                {mg.label}
              </span>
              <span className="text-[9.5px] text-muted-foreground">
                · {items.length} tools
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {items.map((it) => {
                const Icon = it.icon;
                return (
                  <button
                    key={it.id}
                    onClick={() => onNavigate(it.id)}
                    className="group flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:hover:border-emerald-900"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-950/60 dark:text-emerald-300 dark:group-hover:bg-emerald-500 dark:group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-bold leading-tight">
                        {it.label}
                      </span>
                      <span className="block truncate text-[9.5px] leading-tight text-muted-foreground">
                        {it.sub}
                      </span>
                    </span>
                    {it.mirror ? (
                      <Badge
                        variant="outline"
                        className="shrink-0 border-emerald-200 bg-emerald-50 text-[8px] font-bold text-emerald-600 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-400"
                      >
                        shared
                      </Badge>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}