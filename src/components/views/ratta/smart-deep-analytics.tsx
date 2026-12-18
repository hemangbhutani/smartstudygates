"use client";

// ============================================================
// GATE ES 2027 · SMART STUDY · DEEP ANALYTICS view
// ------------------------------------------------------------
// The analytics ladder the plan always needed — reads what the
// staged sessions actually wrote (planStages + quizLog +
// activity in the ratta store) and answers:
//   · plan ladder — days/weeks banked, current position
//   · stage funnel — where sessions drop off (8 stages)
//   · accuracy trend + the 7/14/30-day ladder
//   · per-chapter accuracy — weak chapters first
//   · marks projection — the live 60+ math
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Activity,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Crosshair,
  Filter,
  Flame,
  Gauge,
  Route,
  TrendingUp,
} from "lucide-react";
import {
  SMART_PLAN_DAYS,
  SMART_PLAN_WEEKS,
  SMART_STAGE_FLOW,
  currentPlanDay,
  dayComplete,
  weekProgress,
} from "@/lib/data/smart-study-plan";
import { SMART_CURRICULUM, SMART_TARGET } from "@/lib/data/smart-study";
import { OPTIMIZER_CHAPTERS } from "@/lib/data/smart-optimizer";
import { SmartChapterDrill, type DrillTarget } from "./smart-chapter-drill";
import { useRatta, computeStreak } from "./ratta-store";
import type { RattaView } from "./ratta-nav";

const CH_MAP = new Map(SMART_CURRICULUM.map((c) => [c.id, c]));
const OPT_MAP = new Map(OPTIMIZER_CHAPTERS.map((c) => [c.id, c]));

const DAYS_DONE_TARGET = SMART_PLAN_DAYS.length;
const SESSION_COUNT = SMART_PLAN_DAYS.reduce((a, d) => a + d.sessions.length, 0);

function accCls(pct: number): string {
  if (pct >= 75) return "bg-emerald-500";
  if (pct >= 50) return "bg-amber-500";
  return "bg-rose-500";
}

export function SmartDeepAnalytics({ onNavigate }: { onNavigate?: (v: RattaView) => void }) {
  const { loaded, planStages, quizLog, activity } = useRatta();
  // F-202 — the targeted drill: launched per-chapter (row button) or on the
  // weakest-3 set (the CTA). None of it is a navigation away — the drill
  // renders in place, logs with the chapter ids, and the panel it
  // launched from updates the moment the drill ends.
  const [drillTargets, setDrillTargets] = React.useState<DrillTarget[] | null>(null);

  // ---- plan ladder ----
  const daysDone = React.useMemo(
    () => SMART_PLAN_DAYS.filter((d) => dayComplete(d, planStages)).length,
    [planStages]
  );
  const today = React.useMemo(() => currentPlanDay(planStages), [planStages]);

  // ---- stage funnel (completed stage keys across all sessions) ----
  const funnel = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const [k, v] of Object.entries(planStages)) {
      if (!v) continue;
      const seg = k.split(":");
      if (seg.length === 3) counts[seg[2]] = (counts[seg[2]] ?? 0) + 1;
    }
    return counts;
  }, [planStages]);

  // ---- quiz aggregates ----
  const quiz = React.useMemo(() => {
    const totalQ = quizLog.reduce((a, e) => a + e.total, 0);
    const totalC = quizLog.reduce((a, e) => a + e.correct, 0);
    const overall = totalQ > 0 ? Math.round((totalC / totalQ) * 100) : null;
    const last20 = quizLog.slice(-20);
    // per-chapter
    const byCh = new Map<string, { c: number; t: number }>();
    for (const e of quizLog) {
      if (!e.chapters) continue;
      for (const ch of e.chapters) {
        const cur = byCh.get(ch) ?? { c: 0, t: 0 };
        byCh.set(ch, { c: cur.c + e.correct, t: cur.t + e.total });
      }
    }
    const chapterAcc = Array.from(byCh.entries())
      .map(([id, { c, t }]) => ({ id, pct: Math.round((c / Math.max(1, t)) * 100), c, t }))
      .sort((a, b) => a.pct - b.pct);
    // windows
    const now = Date.now();
    const win = (days: number) => {
      const inWin = quizLog.filter((e) => now - new Date(e.date).getTime() <= days * 86_400_000);
      const t = inWin.reduce((a, e) => a + e.total, 0);
      const c = inWin.reduce((a, e) => a + e.correct, 0);
      return { count: inWin.length, t, c, pct: t > 0 ? Math.round((c / t) * 100) : null };
    };
    return { totalQ, totalC, overall, last20, chapterAcc, w7: win(7), w14: win(14), w30: win(30) };
  }, [quizLog]);

  // ---- marks projection ----
  const projection = React.useMemo(() => {
    const gaMathsAgg = quiz.chapterAcc.find((x) => x.id === "ga") ?? null;
    const mathsAgg = quiz.chapterAcc.find((x) => x.id === "maths") ?? null;
    const gmT = (gaMathsAgg?.t ?? 0) + (mathsAgg?.t ?? 0);
    const gmC = (gaMathsAgg?.c ?? 0) + (mathsAgg?.c ?? 0);
    const gmAcc = gmT >= 4 ? gmC / gmT : null;
    const gmProjected = gmAcc == null ? null : Math.min(26, Math.round(gmAcc * 28));

    // env chapters: projected = marksMid × accuracy for chapters with signal
    let envProjected = 0;
    const tested: { id: string; pct: number; marks: number; projected: number }[] = [];
    for (const { id, pct } of quiz.chapterAcc) {
      const opt = OPT_MAP.get(id);
      if (!opt || id === "ga" || id === "maths") continue;
      const marksMid = (opt.marksLow + opt.marksHigh) / 2;
      const proj = marksMid * (pct / 100);
      envProjected += proj;
      tested.push({ id, pct, marks: marksMid, projected: Math.round(proj * 10) / 10 });
    }
    envProjected = Math.round(envProjected * 10) / 10;

    // unlocked-but-untested potential
    const testedIds = new Set(quiz.chapterAcc.map((x) => x.id));
    const untestedPotential = OPTIMIZER_CHAPTERS
      .filter((c) => c.tier !== "stretch" && !testedIds.has(c.id))
      .reduce((a, c) => a + (c.marksLow + c.marksHigh) / 2, 0);

    const total = gmProjected == null ? envProjected : Math.round((gmProjected + envProjected) * 10) / 10;
    return { gmAcc, gmProjected, envProjected, tested, untestedPotential: Math.round(untestedPotential * 10) / 10, total };
  }, [quiz.chapterAcc]);

  const streak = React.useMemo(() => computeStreak(activity), [activity]);
  const activeDays = React.useMemo(() => Object.values(activity).filter((n) => n > 0).length, [activity]);

  // ---- F-202 · the weakest-3 set (≥2 questions answered, below LOCKED) ----
  const weakest = React.useMemo(
    () => quiz.chapterAcc.filter((x) => x.t >= 2 && x.pct < 75).slice(0, 3),
    [quiz.chapterAcc]
  );

  const maxFunnel = Math.max(1, ...SMART_STAGE_FLOW.map((s) => funnel[s.id] ?? 0));

  // ---- the targeted drill takes over the analytics while active ----
  if (drillTargets) {
    return (
      <section aria-label="Targeted chapter drill" className="space-y-5">
        <SmartChapterDrill targets={drillTargets} onExit={() => setDrillTargets(null)} />
      </section>
    );
  }

  return (
    <section aria-label="Smart Study deep analytics — the progress ladder" className="space-y-5">
      {/* ---- plan ladder hero ---- */}
      <Card className="border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 to-transparent dark:border-emerald-900/60 dark:from-emerald-950/20">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-emerald-600 text-white">
              <BarChart3 className="h-3 w-3" /> DEEP ANALYTICS
            </Badge>
            <Badge variant="outline" className="text-[10.5px]">
              reads planStages + quizLog + activity — live from your sessions
            </Badge>
            {!loaded ? <Badge variant="outline" className="text-[10px] text-muted-foreground">loading store…</Badge> : null}
          </div>
          <CardTitle className="text-base sm:text-lg">The progress ladder — D{today} of {DAYS_DONE_TARGET}, {daysDone} banked</CardTitle>
          <CardDescription className="text-[12.5px] leading-relaxed">
            Every staged session writes here: which stages completed, which tests scored what, which chapters leak
            marks — and the live projection toward {SMART_TARGET.total}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">plan banked</div>
              <div className="mt-1 text-xl font-black">{daysDone}/{DAYS_DONE_TARGET} days</div>
              <Progress value={(daysDone / DAYS_DONE_TARGET) * 100} className="mt-1.5 h-2" aria-label="Plan days progress" />
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">stages completed</div>
              <div className="mt-1 text-xl font-black">
                {Object.values(funnel).reduce((a, n) => a + n, 0)}
                <span className="text-sm font-normal text-muted-foreground"> / {SESSION_COUNT * 16}</span>
              </div>
              <p className="mt-0.5 text-[10.5px] text-muted-foreground">16 stages × {SESSION_COUNT} sessions in the plan</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">test accuracy</div>
              <div className="mt-1 text-xl font-black">
                {quiz.overall == null ? "—" : `${quiz.overall}%`}
                <span className="text-sm font-normal text-muted-foreground"> over {quiz.totalQ} Qs</span>
              </div>
              <p className="mt-0.5 text-[10.5px] text-muted-foreground">{quiz.totalC} correct · {quizLog.length} test{quizLog.length === 1 ? "" : "s"} logged</p>
            </div>
            <div className="rounded-lg border border-amber-200/70 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/25">
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-300">streak</div>
              <div className="mt-1 flex items-center gap-1.5 text-xl font-black">
                <Flame className="h-4 w-4 text-amber-500" /> {streak} day{streak === 1 ? "" : "s"}
              </div>
              <p className="mt-0.5 text-[10.5px] text-muted-foreground">{activeDays} active days total</p>
            </div>
          </div>

          {/* weekly ladder */}
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {SMART_PLAN_WEEKS.map((w) => {
              const p = weekProgress(w, planStages);
              return (
                <div key={w.id} className="rounded-lg border border-border bg-muted/30 p-2.5">
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="font-black">{w.id} · D{w.days[0]}–{w.days[1]}</span>
                    <span className="font-mono text-muted-foreground">{p.done}/{p.total} days</span>
                  </div>
                  <Progress value={(p.done / p.total) * 100} className="mt-1.5 h-1.5" aria-label={`${w.id} progress`} />
                  <p className="mt-1 line-clamp-1 text-[10px] text-muted-foreground" title={w.theme}>{w.theme}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ---- stage funnel ---- */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-1.5"><Filter className="h-4 w-4 text-teal-600" /> The 16-stage funnel — where sessions stop</CardTitle>
          <CardDescription>
            completed stage counts across every planned session — the drop-offs are the honest story of the plan
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {SMART_STAGE_FLOW.map((s) => {
            const n = funnel[s.id] ?? 0;
            return (
              <div key={s.id} className="flex items-center gap-2.5">
                <span className="w-20 shrink-0 text-[10.5px] font-bold">{s.n}. {s.label}</span>
                <div className="h-4 flex-1 overflow-hidden rounded bg-muted" aria-hidden="true">
                  <div className={cn("h-full rounded", accCls(n / maxFunnel >= 0.75 ? 100 : n / maxFunnel >= 0.5 ? 60 : 30))} style={{ width: `${(n / maxFunnel) * 100}%` }} />
                </div>
                <span className="w-16 shrink-0 text-right font-mono text-[11px] font-bold tabular-nums">{n}×</span>
              </div>
            );
          })}
          <p className="pt-1 text-[10.5px] leading-relaxed text-muted-foreground">
            Read it like a retention chart: everyone who banks stage 4 (revision) should reach stage 8 (debrief) —
            a cliff between two stages is the exact point to fix, not push harder.
          </p>
        </CardContent>
      </Card>

      {/* ---- accuracy trend + windows ladder ---- */}
      <div className="grid gap-3 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-1.5"><Activity className="h-4 w-4 text-emerald-600" /> Accuracy trend — last {quiz.last20.length} tests</CardTitle>
            <CardDescription>each bar is one logged test (stage 11) — green ≥75% · amber ≥50% · rose &lt;50%</CardDescription>
          </CardHeader>
          <CardContent>
            {quiz.last20.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border p-6 text-center text-[11.5px] text-muted-foreground">
                No tests logged yet — run any staged session to start this chart.
              </div>
            ) : (
              <div className="flex h-28 items-end gap-1.5" aria-hidden="true">
                {quiz.last20.map((e, i) => {
                  const pct = Math.round((e.correct / Math.max(1, e.total)) * 100);
                  return (
                    <div
                      key={i}
                      title={`${new Date(e.date).toLocaleDateString()} · ${e.correct}/${e.total} (${pct}%)${e.chapters?.length ? ` · ${e.chapters.join(", ")}` : ""}`}
                      className={cn("flex-1 rounded-t", accCls(pct))}
                      style={{ height: `${Math.max(6, pct)}%` }}
                    />
                  );
                })}
              </div>
            )}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted-foreground">
              <span>oldest → newest</span>
              <span className="font-mono">
                overall {quiz.overall == null ? "—" : `${quiz.overall}%`} · {quiz.totalQ} questions answered
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-amber-600" /> The window ladder</CardTitle>
            <CardDescription>7 / 14 / 30-day rolling accuracy — the consistency check</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {([["7-day", quiz.w7], ["14-day", quiz.w14], ["30-day", quiz.w30]] as const).map(([label, w]) => (
              <div key={label} className="rounded-lg border border-border bg-muted/30 p-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold">{label}</span>
                  <span className="font-mono text-muted-foreground">{w.count} tests · {w.t} Qs</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <Progress value={w.pct ?? 0} className="h-2 flex-1" aria-label={`${label} accuracy`} />
                  <span className="w-10 text-right font-mono text-[11px] font-black">{w.pct == null ? "—" : `${w.pct}%`}</span>
                </div>
              </div>
            ))}
            <p className="text-[10.5px] leading-relaxed text-muted-foreground">
              The 7-day window &lt; 70% for two straight weeks = the plan needs a revision day, not more grinding.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ---- chapter accuracy + projection ---- */}
      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-1.5"><Gauge className="h-4 w-4 text-rose-600" /> Chapter accuracy — weakest first</CardTitle>
            <CardDescription>
              per-chapter test aggregate (entries carry chapters since the 16-stage upgrade){quiz.chapterAcc.length === 0 ? " — run a subject session to populate" : ""} — the crosshair drills the leak in place
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-72 space-y-1.5 overflow-y-auto scroll-pretty pr-1">
              {quiz.chapterAcc.map((x) => {
                const ch = CH_MAP.get(x.id);
                return (
                  <div key={x.id} className="flex items-center gap-2">
                    <span className="w-24 shrink-0 truncate text-[10.5px] font-bold" title={ch?.title ?? x.id}>
                      {ch ? ch.code : x.id}
                    </span>
                    <div className="h-3.5 flex-1 overflow-hidden rounded bg-muted" aria-hidden="true">
                      <div className={cn("h-full rounded", accCls(x.pct))} style={{ width: `${x.pct}%` }} />
                    </div>
                    <span className="w-12 shrink-0 text-right font-mono text-[10.5px] font-bold tabular-nums">{x.pct}%</span>
                    <span className="w-10 shrink-0 text-right font-mono text-[9.5px] text-muted-foreground">{x.c}/{x.t}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setDrillTargets([
                          { id: x.id, code: ch?.code, title: ch?.title, pct: x.pct },
                        ])
                      }
                      title={`Drill ${ch?.title ?? x.id} — every banked PYQ + NYQ for this chapter`}
                      aria-label={`Drill chapter ${ch?.title ?? x.id}`}
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors",
                        "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70"
                      )}
                    >
                      <Crosshair className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
              {quiz.chapterAcc.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border p-5 text-center text-[11.5px] text-muted-foreground">
                  Weakest-first appears here as soon as tests log chapters (stage 11 of any subject session).
                </div>
              ) : null}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-1.5"><TrendingUp className="h-4 w-4 text-emerald-600" /> Marks projection — the live 60+ math</CardTitle>
            <CardDescription>
              tested chapters project at their accuracy × marks; untested = unlocked potential
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                <div className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground">GA + Maths</div>
                <div className="mt-0.5 text-lg font-black">
                  {projection.gmProjected == null ? "—" : projection.gmProjected}
                  <span className="text-[10px] font-normal text-muted-foreground"> / 28</span>
                </div>
                <p className="text-[9.5px] text-muted-foreground">
                  {projection.gmAcc == null ? "no drill signal yet" : `${Math.round(projection.gmAcc * 100)}% drill accuracy`}
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/60 p-2.5 dark:border-emerald-900/50 dark:bg-emerald-950/25">
                <div className="text-[9.5px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-300">Sec 2–9 tested</div>
                <div className="mt-0.5 text-lg font-black">{projection.envProjected}</div>
                <p className="text-[9.5px] text-muted-foreground">
                  {projection.tested.length === 1 ? "1 chapter" : `${projection.tested.length} chapters`} with signal
                </p>
              </div>
              <div className="rounded-lg border border-amber-200/70 bg-amber-50/60 p-2.5 dark:border-amber-900/50 dark:bg-amber-950/25">
                <div className="text-[9.5px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-300">unlocked potential</div>
                <div className="mt-0.5 text-lg font-black">+{projection.untestedPotential}</div>
                <p className="text-[9.5px] text-muted-foreground">marks still in untested chapters</p>
              </div>
            </div>

            <div className={cn(
              "rounded-xl border p-3",
              projection.total >= 60
                ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                : "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
            )}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[9.5px] font-black uppercase tracking-widest opacity-70">projected total</div>
                  <div className="text-2xl font-black leading-tight">
                    {projection.total > 0 ? projection.total : "—"}
                    <span className="text-sm font-normal opacity-70"> / target {SMART_TARGET.total}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  {projection.total >= 60 ? "on the 60+ trajectory" : "keep banking chapters — the target math holds"}
                </div>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed opacity-90">
                {projection.total >= 60
                  ? "Projection at current accuracy clears the cutoff band with margin — hold the daily drill, no hero topics."
                  : `The remaining ${projection.untestedPotential} marks of untested chapters carry the projection to the target — every session banked moves this number.`}
              </p>
            </div>

            {onNavigate ? (
              <div className="flex flex-wrap gap-2">
                <Button size="sm" className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600" onClick={() => onNavigate("smartplan")}>
                  <Route className="h-3.5 w-3.5" /> Open today&apos;s staged plan
                </Button>
                <Button
                  size="sm"
                  className={cn(
                    "gap-1.5",
                    weakest.length === 0
                      ? ""
                      : "bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600"
                  )}
                  onClick={() => {
                    if (weakest.length === 0) {
                      toast.info("No chapter signal yet", {
                        description: "Run a subject session test first — the weakest-3 set builds from logged chapter accuracy.",
                      });
                      return;
                    }
                    setDrillTargets(weakest.map((x) => ({ id: x.id, code: CH_MAP.get(x.id)?.code, title: CH_MAP.get(x.id)?.title, pct: x.pct })));
                  }}
                >
                  <Crosshair className="h-3.5 w-3.5" /> Drill the weak chapters{weakest.length ? ` (${weakest.length})` : ""}
                </Button>
                <Button size="sm" variant="outline" className="gap-1.5" onClick={() => onNavigate("flashcards")}>
                  Flashcards — the recall drill
                </Button>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}