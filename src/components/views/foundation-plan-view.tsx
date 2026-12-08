"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  fullPlan, mocks, getDay, getPriorityConfig,
  foundationPlanStats, getDayShortNoteTopicIds, type DayTopic,
} from "@/lib/data/foundation-plan";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  CalendarDays, Rocket, Zap, Trophy, CheckCircle2, Circle,
  ChevronDown, ChevronUp, Layers, BookOpen, StickyNote,
  Target, ArrowRight, RotateCcw, Flag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

function DayTopicRow({ t, studied }: { t: DayTopic; studied: boolean }) {
  const setView = useNotesStore((s) => s.setView);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const [open, setOpen] = React.useState(false);
  const pc = getPriorityConfig(t.priority);
  return (
    <div className={cn("rounded-lg border transition-colors", studied ? "border-emerald-300/60 bg-emerald-50/40 dark:border-emerald-800/40 dark:bg-emerald-950/10" : "border-border")}>
      <button className="flex w-full items-start gap-2 p-2.5 text-left" onClick={() => setOpen(!open)}>
        {studied ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[12.5px] font-semibold">{t.focus}</span>
          <span className="mt-1 block font-mono text-[10px] text-muted-foreground">{t.topicId}</span>
        </span>
        <span className={cn("shrink-0 rounded px-1.5 py-0.5 text-[8.5px] font-bold", pc.color)}>{pc.label.split("·")[0].trim()}</span>
        {open ? <ChevronUp className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" /> : <ChevronDown className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
      </button>
      {open && (
        <div className="border-t border-border/60 px-2.5 py-2">
          <p className="text-[11.5px] leading-relaxed text-foreground/85">{t.focus}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className={cn("rounded px-1.5 py-0.5 text-[9px] font-bold", pc.color)}>{pc.label}</span>
            <Button variant="ghost" size="sm" className="h-6 gap-1 px-2 text-[10px]" onClick={() => setActiveTopic(t.topicId)}>
              <BookOpen className="h-3 w-3" />Open Notes
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export function FoundationPlanView() {
  const foundationPlan = useNotesStore((s) => s.foundationPlan);
  const studiedTopics = useNotesStore((s) => s.studiedTopics);
  const startFoundationPlan = useNotesStore((s) => s.startFoundationPlan);
  const completeFoundationDay = useNotesStore((s) => s.completeFoundationDay);
  const setFoundationDay = useNotesStore((s) => s.setFoundationDay);
  const resetFoundationPlan = useNotesStore((s) => s.resetFoundationPlan);
  const setView = useNotesStore((s) => s.setView);

  const planActive = !!foundationPlan.startDate;
  const currentDay = foundationPlan.currentDay;
  const [expandedDay, setExpandedDay] = React.useState<number | null>(planActive ? currentDay : 1);

  React.useEffect(() => {
    if (planActive) setExpandedDay(currentDay);
  }, [currentDay, planActive]);

  // Overall stats
  const daysCompleted = Object.entries(foundationPlan.dayCompletions || {}).filter(([_, d]) => (d as any)?.topicsStudied?.length >= 0 && (d as any).topicsStudied !== undefined).length;
  const sprintsDone = foundationPlan.sprintCount || 0;
  const mocksDone = Object.keys(foundationPlan.mockResults || {}).length;
  const phase1DaysDone = Object.keys(foundationPlan.dayCompletions || {}).filter((d) => Number(d) <= 10).length;
  const overallPct = Math.round(((phase1DaysDone / 10) * 0.5 + (sprintsDone / 20) * 0.3 + (mocksDone / 4) * 0.2) * 100);
  const studiedSet = new Set(studiedTopics);
  const phase1AllTopics = foundationPlanStats.totalTopics;
  const phase1Studied = fullPlan.slice(0, 10).flatMap((d) => d.topics.map((t) => t.topicId)).filter((id) => studiedSet.has(id)).length;
  const topicCoveragePct = Math.round((phase1Studied / phase1AllTopics) * 100);

  // ---------- NOT STARTED: LANDING ----------
  if (!planActive) {
    return (
      <div className="mx-auto w-full max-w-4xl">
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-600 p-6 text-white">
            <Flag className="h-10 w-10" />
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight">10-Day Foundation Master Plan</h1>
            <p className="mt-1 max-w-lg text-[13.5px] leading-relaxed opacity-95">
              Sections 2+3 from ~10% understanding → tip-of-tongue mastery. Foundations first, then every
              water-quality topic Water Engineering assumes, then the standalone PYQ marks. Day 11 you start Sections 4,5 with full confidence.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
            <div className="text-center"><CalendarDays className="mx-auto h-4 w-4 text-violet-600" /><div className="text-xl font-extrabold">{foundationPlanStats.totalDays}</div><div className="text-[10px] uppercase text-muted-foreground">Days (2 phases)</div></div>
            <div className="text-center"><Target className="mx-auto h-4 w-4 text-emerald-600" /><div className="text-xl font-extrabold">{phase1AllTopics}</div><div className="text-[10px] uppercase text-muted-foreground">Topics Sequenced</div></div>
            <div className="text-center"><Zap className="mx-auto h-4 w-4 text-sky-600" /><div className="text-xl font-extrabold">{foundationPlanStats.targetSprints}</div><div className="text-[10px] uppercase text-muted-foreground">Target Sprints</div></div>
            <div className="text-center"><Trophy className="mx-auto h-4 w-4 text-amber-600" /><div className="text-xl font-extrabold">{foundationPlanStats.totalMocks}</div><div className="text-[10px] uppercase text-muted-foreground">GATE-Style Mocks</div></div>
          </div>
          <div className="border-t border-border p-4">
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-lg border border-sky-300/50 bg-sky-50/60 p-2.5 dark:border-sky-800/40 dark:bg-sky-950/20"><div className="text-[10px] font-bold uppercase text-sky-700 dark:text-sky-400">{foundationPlanStats.criticalWeTopics} topics</div><div className="text-[12px] font-semibold">Water-Engineering gateway</div></div>
              <div className="rounded-lg border border-rose-300/50 bg-rose-50/60 p-2.5 dark:border-rose-800/40 dark:bg-rose-950/20"><div className="text-[10px] font-bold uppercase text-rose-700 dark:text-rose-400">{foundationPlanStats.criticalPyqTopics} topics</div><div className="text-[12px] font-semibold">Standalone PYQ marks</div></div>
              <div className="rounded-lg border border-emerald-300/50 bg-emerald-50/60 p-2.5 dark:border-emerald-800/40 dark:bg-emerald-950/20"><div className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">Day 11</div><div className="text-[12px] font-semibold">Water Engineering begins</div></div>
            </div>
            <Button size="lg" className="mt-4 w-full gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700" onClick={() => { startFoundationPlan(); toast.success("Plan started! Day 1 — The Chemical Language. Let's go!"); }}>
              <Rocket className="h-5 w-5" />Start Day 1 Now
            </Button>
          </div>
        </Card>

        {/* Preview of all days (collapsed) */}
        <div className="mt-4 space-y-2">
          <h3 className="text-sm font-bold text-muted-foreground">The 20-Day Journey</h3>
          {fullPlan.map((d) => {
            const mock = d.mockId ? mocks.find((m) => m.id === d.mockId) : null;
            return (
              <button key={d.day} className="flex w-full items-center gap-3 rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-emerald-400/60" onClick={() => setExpandedDay(expandedDay === d.day ? null : d.day)}>
                <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[13px] font-extrabold text-white", d.phase === 1 ? (mock ? "bg-amber-500" : "bg-emerald-600") : "bg-violet-600")}>{d.day}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-bold">{d.title}</span>
                  <span className="block truncate text-[11.5px] text-muted-foreground">{d.theme}</span>
                </span>
                <span className="shrink-0 text-[10px] font-bold text-muted-foreground">{d.topics.length > 0 ? `${d.topics.length} topics` : d.sprint ? `${d.sprint.questionCount} Q` : ""}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ---------- ACTIVE PLAN ----------
  const currentPlanDay = getDay(currentDay);
  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Header + progress */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white"><CalendarDays className="h-5 w-5" /></div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight">Foundation Master Plan</h1>
            <p className="text-[13px] text-muted-foreground">
              Day {currentDay}/20 · Phase {currentDay <= 10 ? 1 : 2} · started {foundationPlan.startDate}
            </p>
          </div>
          <Button variant="ghost" size="sm" className="gap-1 text-[11px] text-muted-foreground" onClick={() => { if (confirm("Reset the entire plan? All plan progress will be lost.")) { resetFoundationPlan(); toast.info("Plan reset"); } }}>
            <RotateCcw className="h-3.5 w-3.5" />Reset
          </Button>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          <div className="rounded-lg border bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 p-2.5 text-center"><div className="text-lg font-extrabold text-emerald-600">{phase1DaysDone}/10</div><div className="text-[9px] uppercase text-muted-foreground">Phase 1 Days</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-violet-500/10 to-violet-500/5 p-2.5 text-center"><div className="text-lg font-extrabold text-violet-600">{sprintsDone}/20</div><div className="text-[9px] uppercase text-muted-foreground">Sprints</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-amber-500/10 to-amber-500/5 p-2.5 text-center"><div className="text-lg font-extrabold text-amber-600">{mocksDone}/4</div><div className="text-[9px] uppercase text-muted-foreground">Mocks</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-sky-500/10 to-sky-500/5 p-2.5 text-center"><div className="text-lg font-extrabold text-sky-600">{topicCoveragePct}%</div><div className="text-[9px] uppercase text-muted-foreground">Topics Done</div></div>
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between text-[11px]"><span className="font-semibold">Overall readiness</span><span className="font-bold">{overallPct}%</span></div>
          <Progress value={overallPct} className="mt-1 h-2" />
        </div>
      </div>

      {/* Current day hero */}
      {currentPlanDay && (
        <Card className="mt-4 overflow-hidden border-emerald-300/60 dark:border-emerald-800/40">
          <div className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent p-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="gap-1 bg-emerald-600 text-white"><Rocket className="h-3 w-3" />TODAY · Day {currentDay} · Phase {currentPlanDay.phase}</Badge>
              {currentPlanDay.mockId && <Badge className="gap-1 bg-amber-500 text-white"><Trophy className="h-3 w-3" />MOCK DAY</Badge>}
            </div>
            <h2 className="mt-2 text-lg font-extrabold">{currentPlanDay.title}</h2>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">{currentPlanDay.theme}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {currentPlanDay.sprint && (
                <Button size="sm" className="gap-1" onClick={() => setView("sprint")}><Zap className="h-3.5 w-3.5" />{currentPlanDay.sprint.label}</Button>
              )}
              {currentPlanDay.mockId && (
                <Button size="sm" className="gap-1 bg-amber-600 hover:bg-amber-700" onClick={() => setView("mocktest")}><Trophy className="h-3.5 w-3.5" />Take {mocks.find((m) => m.id === currentPlanDay.mockId)?.title}</Button>
              )}
              <Button variant="outline" size="sm" className="gap-1" onClick={() => setView("shortnotes")}><StickyNote className="h-3.5 w-3.5" />Today&apos;s Short Notes</Button>
              <Button variant="outline" size="sm" className="gap-1" onClick={() => { completeFoundationDay(currentDay); toast.success(`Day ${currentDay} complete → Day ${Math.min(20, currentDay + 1)} unlocked`); }}><CheckCircle2 className="h-3.5 w-3.5" />Mark Day Complete →</Button>
            </div>
            <div className="mt-3 rounded-lg border border-sky-300/50 bg-sky-50/60 p-2.5 dark:border-sky-800/40 dark:bg-sky-950/20">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400"><Layers className="h-3 w-3" />Water Engineering bridge</div>
              <ul className="mt-1 space-y-1">
                {currentPlanDay.weBridge.map((b, i) => <li key={i} className="text-[11.5px] leading-snug text-foreground/85">• {b}</li>)}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Day-by-day list */}
      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-muted-foreground">All 20 Days</h3>
          <div className="flex gap-1.5">
            <Badge variant="outline" className="text-[9px]">Phase 1: Foundations → WE</Badge>
            <Badge variant="outline" className="text-[9px]">Phase 2: Consolidation</Badge>
          </div>
        </div>
        {fullPlan.map((d) => {
          const isExpanded = expandedDay === d.day;
          const completion = foundationPlan.dayCompletions?.[d.day];
          const dayDone = !!completion;
          const mock = d.mockId ? mocks.find((m) => m.id === d.mockId) : null;
          const mockResult = d.mockId ? foundationPlan.mockResults?.[d.mockId] : null;
          const isCurrent = d.day === currentDay;
          const dayShortNotes = getDayShortNoteTopicIds(d.day);
          return (
            <Card key={d.day} className={cn("overflow-hidden transition-colors", isCurrent ? "border-emerald-500/60 ring-1 ring-emerald-500/30" : dayDone ? "border-emerald-300/40" : "border-border")}>
              <button className="flex w-full items-center gap-3 p-3 text-left" onClick={() => setExpandedDay(isExpanded ? null : d.day)}>
                <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[13px] font-extrabold text-white", dayDone ? "bg-emerald-600" : d.phase === 1 ? (mock ? "bg-amber-500" : "bg-sky-600") : "bg-violet-600")}>
                  {dayDone ? <CheckCircle2 className="h-4 w-4" /> : d.day}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate text-[13.5px] font-bold">{d.title}</span>
                    {isCurrent && <Badge className="h-4 bg-emerald-600 px-1.5 text-[8px] text-white">TODAY</Badge>}
                    {mock && <Badge variant="outline" className="h-4 px-1.5 text-[8px] font-bold text-amber-600">MOCK</Badge>}
                  </span>
                  <span className="block truncate text-[11.5px] text-muted-foreground">{d.theme}</span>
                </span>
                {mockResult && <span className={cn("shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold", mockResult.pct >= (mock?.passPct ?? 60) ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700")}>{mockResult.pct}%</span>}
                {isExpanded ? <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />}
              </button>

              {isExpanded && (
                <div className="border-t border-border bg-muted/20 p-3">
                  <p className="text-[12px] leading-relaxed text-foreground/85"><span className="font-bold">Why this day matters: </span>{d.whyItMatters}</p>

                  {d.topics.length > 0 && (
                    <div className="mt-3">
                      <h4 className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Topics ({d.topics.length})</h4>
                      <div className="space-y-1.5">
                        {d.topics.map((t) => <DayTopicRow key={t.topicId} t={t} studied={studiedSet.has(t.topicId)} />)}
                      </div>
                    </div>
                  )}

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-lg border border-border bg-card p-2.5">
                      <h4 className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Objectives</h4>
                      <ul className="mt-1 space-y-1">
                        {d.objectives.map((o, i) => <li key={i} className="text-[11.5px] leading-snug text-foreground/85">• {o}</li>)}
                      </ul>
                    </div>
                    <div className="rounded-lg border border-sky-300/50 bg-sky-50/60 p-2.5 dark:border-sky-800/40 dark:bg-sky-950/20">
                      <h4 className="text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400">Water Engineering bridge</h4>
                      <ul className="mt-1 space-y-1">
                        {d.weBridge.map((b, i) => <li key={i} className="text-[11.5px] leading-snug text-foreground/85">• {b}</li>)}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {d.sprint && (
                      <Button size="sm" variant={isCurrent ? "default" : "outline"} className="h-7 gap-1 text-[11px]" onClick={() => { setFoundationDay(d.day); setView("sprint"); }}>
                        <Zap className="h-3 w-3" />{d.sprint.questionCount}-Question Sprint
                      </Button>
                    )}
                    {mock && (
                      <Button size="sm" variant="outline" className="h-7 gap-1 bg-amber-50 text-[11px] hover:bg-amber-100 dark:bg-amber-950/20" onClick={() => { setFoundationDay(d.day); setView("mocktest"); }}>
                        <Trophy className="h-3 w-3" />{mock.title}
                      </Button>
                    )}
                    <Button size="sm" variant="ghost" className="h-7 gap-1 text-[11px]" onClick={() => setView("shortnotes")}>
                      <StickyNote className="h-3 w-3" />Short Notes ({dayShortNotes.length} topics)
                    </Button>
                    {!dayDone && (
                      <Button size="sm" variant="ghost" className="ml-auto h-7 gap-1 text-[11px] text-emerald-600" onClick={() => { completeFoundationDay(d.day); toast.success(`Day ${d.day} marked complete`); }}>
                        <CheckCircle2 className="h-3 w-3" />Mark Complete
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Phase 2 explainer */}
      <Card className="mt-4 border-violet-300/50 bg-violet-50/40 p-4 dark:border-violet-800/40 dark:bg-violet-950/10">
        <h3 className="text-sm font-bold">Phase 2 (Days 11-20) — while you study Fluid Mechanics</h3>
        <p className="mt-1 text-[12.5px] leading-relaxed text-foreground/85">
          Water Engineering starts Day 11. These short spaced-repetition sprints (30-40 Q, ~30-40 min) keep Sections 2,3
          at tip-of-tongue while your main study energy goes to Sections 4,5. Complete all 20 sprints + 4 mocks →
          Sections 2,3 are permanently sealed at 12+/15 pace. <ArrowRight className="inline h-3 w-3" />
        </p>
      </Card>
    </div>
  );
}
