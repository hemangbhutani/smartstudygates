"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  getJourneyFocus, getHorizons,
  type DecisionEntry, type DecisionType,
} from "@/lib/adaptive-engine";
import {
  learningBlocks, checkpointMocks, journeyStats, getBlock,
  type BlockTopic, type TopicRole,
} from "@/lib/data/learning-blocks";
import { getTopicMeta } from "@/lib/data";
import { topicImportanceMap } from "@/lib/data/topic-importance";
import { SyllabusJourney } from "@/components/views/syllabus-journey";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Compass, Zap, StickyNote, Trophy, RotateCcw, Star, Target, MinusCircle,
  CheckCircle2, TrendingUp, PauseCircle, Flag, ArrowRightCircle, Clock,
  ChevronDown, ChevronRight, Sparkles, Eye, BookOpen, ShieldCheck, GitBranch,
} from "lucide-react";

const roleConfig: Record<TopicRole, { label: string; cls: string; icon: typeof Star; hint: string }> = {
  core: { label: "CORE", cls: "bg-rose-500 text-white", icon: Star, hint: "Focused mastery — the block's checkpoint topic" },
  support: { label: "SUPPORT", cls: "bg-emerald-600 text-white", icon: Target, hint: "Lighter coverage — reinforces the core" },
  fasttrack: { label: "FAST-TRACK", cls: "bg-amber-500 text-white", icon: Zap, hint: "Easy-but-important — sealed quickly, time redirected" },
  minimal: { label: "MINIMAL", cls: "bg-muted text-muted-foreground", icon: MinusCircle, hint: "Low exam yield — background exposure only" },
};

const decisionConfig: Record<DecisionType, { icon: typeof Compass; cls: string; label: string }> = {
  start: { icon: Compass, cls: "text-sky-600", label: "Journey start" },
  boost: { icon: TrendingUp, cls: "text-rose-600", label: "Boosted" },
  fasttrack: { icon: Zap, cls: "text-amber-600", label: "Fast-tracked" },
  mastery: { icon: CheckCircle2, cls: "text-emerald-600", label: "Mastered" },
  park: { icon: PauseCircle, cls: "text-muted-foreground", label: "Parked" },
  "checkpoint-ready": { icon: Flag, cls: "text-violet-600", label: "Checkpoint" },
  advance: { icon: ArrowRightCircle, cls: "text-emerald-600", label: "Block sealed" },
  "mock-pass": { icon: Trophy, cls: "text-amber-600", label: "Mock passed" },
  "mock-retry": { icon: RotateCcw, cls: "text-rose-600", label: "Mock retry" },
  hold: { icon: Clock, cls: "text-amber-600", label: "Hold" },
};

function TopicStatusDots({ topicId }: { topicId: string }) {
  const rec = useNotesStore((s) => s.journey.topicRecords[topicId]);
  if (!rec || rec.attempts === 0) return <span className="text-[10px] text-muted-foreground">not started</span>;
  const acc = Math.round((rec.correct / rec.attempts) * 100);
  return (
    <span className="flex items-center gap-1.5 font-mono text-[10px]">
      <span className={cn("font-bold", rec.status === "mastered" ? "text-emerald-600" : rec.status === "parked" ? "text-muted-foreground" : acc >= 70 ? "text-emerald-600" : acc >= 50 ? "text-amber-600" : "text-rose-600")}>
        {rec.status === "mastered" ? "MASTERED" : rec.status === "parked" ? "PARKED" : `${acc}%`}
      </span>
      <span className="text-muted-foreground">· {rec.attempts}Q</span>
    </span>
  );
}

function FocusTopicCard({ topic, kind }: { topic: BlockTopic; kind: "primary" | "secondary" }) {
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);
  const meta = getTopicMeta(topic.topicId);
  const imp = topicImportanceMap[topic.topicId];
  const rc = roleConfig[topic.role];
  return (
    <div className={cn(
      "rounded-xl border p-3",
      kind === "primary" ? "border-rose-500/40 bg-gradient-to-br from-rose-500/5 to-transparent" : "border-border bg-card",
    )}>
      <div className="flex flex-wrap items-center gap-1.5">
        <span className={cn("flex h-4.5 w-4.5 items-center justify-center rounded px-1.5 py-0.5 text-[8px] font-extrabold", rc.cls)}>{rc.label}</span>
        {imp && imp.pyqCount > 0 ? <Badge variant="outline" className="h-4 px-1 text-[8px] font-bold text-rose-600">{imp.pyqCount} PYQ</Badge> : null}
        <span className="ml-auto"><TopicStatusDots topicId={topic.topicId} /></span>
      </div>
      <p className="mt-1.5 text-[13px] font-bold leading-snug">{meta?.title ?? topic.topicId}</p>
      <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">{topic.why}</p>
      <button
        onClick={() => { setActiveTopic(topic.topicId, meta?.moduleId); setView("notes"); }}
        className="mt-1.5 rounded-md border border-border px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        Open Notes →
      </button>
    </div>
  );
}

function DecisionLogPanel() {
  const log = useNotesStore((s) => s.journey.decisionLog);
  const [open, setOpen] = React.useState(true);
  const [expanded, setExpanded] = React.useState<Set<string>>(new Set());
  const latest = log.slice().reverse();
  const toggle = (id: string) => {
    const s = new Set(expanded);
    if (s.has(id)) s.delete(id); else s.add(id);
    setExpanded(s);
  };
  return (
    <Card className="overflow-hidden">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center gap-2 border-b border-border bg-muted/30 px-4 py-3 text-left hover:bg-muted/50">
        {open ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        <GitBranch className="h-4 w-4 text-violet-600" />
        <span className="text-sm font-bold">Decision Log</span>
        <span className="text-[11px] text-muted-foreground">— every adaptive call the engine makes for you, with evidence</span>
        <Badge variant="secondary" className="ml-auto text-[9px]">{log.length}</Badge>
      </button>
      {open ? (
        <div className="max-h-96 overflow-y-auto scroll-pretty p-3">
          {latest.length === 0 ? (
            <p className="p-4 text-center text-xs text-muted-foreground">No decisions yet — start your journey and every boost, fast-track, park and block-seal lands here.</p>
          ) : (
            <div className="space-y-1.5">
              {latest.map((d: DecisionEntry) => {
                const cfg = decisionConfig[d.type];
                const Icon = cfg.icon;
                const isOpen = expanded.has(d.id);
                return (
                  <div key={d.id} className="rounded-lg border border-border/60 bg-card">
                    <div role="button" tabIndex={0} onClick={() => toggle(d.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(d.id); } }} className="flex cursor-pointer select-none items-start gap-2.5 px-3 py-2.5 hover:bg-accent/30">
                      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", cfg.cls)} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-[12.5px] font-bold leading-snug">{d.title}</span>
                          <span className="font-mono text-[9.5px] text-muted-foreground">{new Date(d.ts).toLocaleDateString(undefined, { month: "short", day: "numeric" })} {new Date(d.ts).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}</span>
                        </div>
                        <p className={cn("mt-0.5 text-[11.5px] leading-relaxed text-foreground/80", !isOpen && "line-clamp-1")}>{d.reason}</p>
                        {isOpen ? (
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            <Badge variant="outline" className="h-4 px-1.5 text-[8.5px] font-mono">{cfg.label}</Badge>
                            <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[9.5px] text-muted-foreground">{d.evidence}</span>
                          </div>
                        ) : null}
                      </div>
                      <ChevronRight className={cn("mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-90")} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : null}
    </Card>
  );
}

export function JourneyView() {
  const journey = useNotesStore((s) => s.journey);
  const startJourney = useNotesStore((s) => s.startJourney);
  const resetJourney = useNotesStore((s) => s.resetJourney);
  const setView = useNotesStore((s) => s.setView);

  const masteredCount = Object.values(journey.topicRecords).filter((r) => r.status === "mastered").length;
  const readiness = Math.round((masteredCount / journeyStats.totalTopics) * 100);

  // ---------------- NOT STARTED ----------------
  if (!journey.started) {
    return (
      <div className="mx-auto w-full max-w-4xl">
        <div className="border-b border-border pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white"><Compass className="h-5 w-5" /></div>
            <div className="flex-1">
              <h1 className="text-2xl font-extrabold tracking-tight">Your Adaptive Journey</h1>
              <p className="text-[13px] text-muted-foreground">63 topics · 8 milestone blocks · 4 checkpoint mocks — sealed by performance, never by the calendar</p>
            </div>
          </div>
        </div>

        <SyllabusJourney />

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Milestone blocks, not timetables", body: "A block seals when YOU clear its checkpoint (≥70% on core topics) — fast or slow, the route adapts to measured results." },
            { icon: GitBranch, title: "Blended sprints", body: "Every sprint = one focus cluster + weighted review of previous material (your weak topics weigh more) + a taste of what's next." },
            { icon: Sparkles, title: "The engine decides", body: "Easy-but-important topics are fast-tracked, struggling high-yield topics get boosted with extra questions, low-yield strugglers are parked — and every call is logged." },
          ].map((c) => (
            <Card key={c.title} className="p-4">
              <c.icon className="h-5 w-5 text-violet-600" />
              <h3 className="mt-2 text-[13px] font-bold">{c.title}</h3>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">{c.body}</p>
            </Card>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 via-fuchsia-500/5 to-transparent p-5">
          <h3 className="text-sm font-bold">The route (soft — it shifts with your results)</h3>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {learningBlocks.map((b, i) => (
              <span key={b.id} className="flex items-center gap-1.5">
                <span className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold">{b.title}</span>
                {i < learningBlocks.length - 1 ? <ArrowRightCircle className="h-3 w-3 text-muted-foreground" /> : null}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] leading-relaxed text-muted-foreground">
            Both sections run together — water-quality gateways first (they unlock Water Engineering), standalone PYQ marks banked along the way, and the growth-design layer before the final GATE simulator.
          </p>
          <Button size="lg" className="mt-4 w-full gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 sm:w-auto" onClick={() => { startJourney(); toast.success("Journey started — Block 1: The Numerical Language. Let's go!"); }}>
            <Compass className="h-5 w-5" />Start My Journey
          </Button>
        </div>

        <div className="mt-4"><DecisionLogPanel /></div>
      </div>
    );
  }

  // ---------------- ACTIVE ----------------
  const focus = getJourneyFocus(journey);
  const horizons = getHorizons(journey);
  const block = focus.block;
  const mocksDone = Object.keys(journey.mocksDone).length;
  const gateMock = focus.checkpoint.mockId ? checkpointMocks.find((m) => m.id === focus.checkpoint.mockId) : null;

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white"><Compass className="h-5 w-5" /></div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight">Your Journey</h1>
            <p className="text-[13px] text-muted-foreground">Block {journey.currentBlockId.replace("b", "")} of {journeyStats.totalBlocks} · {journeyStats.totalTopics - masteredCount} topics to mastery</p>
          </div>
          <Button variant="ghost" size="sm" className="gap-1 text-[11px] text-muted-foreground" onClick={() => { if (confirm("Reset the entire journey? All progress and the decision log will be lost.")) { resetJourney(); toast.info("Journey reset"); } }}>
            <RotateCcw className="h-3.5 w-3.5" />Reset
          </Button>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          <div className="rounded-lg border bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 p-2.5 text-center"><div className="text-lg font-extrabold text-emerald-600">{journey.completedBlockIds.length}/{journeyStats.totalBlocks}</div><div className="text-[9px] uppercase text-muted-foreground">Blocks Sealed</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-violet-500/10 to-violet-500/5 p-2.5 text-center"><div className="text-lg font-extrabold text-violet-600">{journey.sprintsCompleted}/{journeyStats.targetSprints}</div><div className="text-[9px] uppercase text-muted-foreground">Sprints</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-amber-500/10 to-amber-500/5 p-2.5 text-center"><div className="text-lg font-extrabold text-amber-600">{mocksDone}/{journeyStats.totalMocks}</div><div className="text-[9px] uppercase text-muted-foreground">Mocks</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-sky-500/10 to-sky-500/5 p-2.5 text-center"><div className="text-lg font-extrabold text-sky-600">{masteredCount}/{journeyStats.totalTopics}</div><div className="text-[9px] uppercase text-muted-foreground">Mastered</div></div>
        </div>
      </div>

      <SyllabusJourney />

      {/* CURRENT FOCUS */}
      <Card className="mt-4 overflow-hidden">
        <div className="bg-gradient-to-br from-rose-500/10 via-transparent to-transparent p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-rose-500 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">Focus Now</span>
            <span className="text-[11px] text-muted-foreground">{block.title} — {block.theme}</span>
          </div>
          {focus.primary.length > 0 ? (
            <>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {focus.primary.map((t) => <FocusTopicCard key={t.topicId} topic={t} kind="primary" />)}
              </div>
              {focus.secondary.length > 0 ? (
                <div className="mt-2.5">
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">In this block's orbit</p>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {focus.secondary.map((t) => <FocusTopicCard key={t.topicId} topic={t} kind="secondary" />)}
                  </div>
                </div>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" className="gap-1.5" onClick={() => setView("sprint")}><Zap className="h-4 w-4" />Adaptive Sprint</Button>
                <Button size="sm" variant="outline" className="gap-1.5" onClick={() => setView("shortnotes")}><StickyNote className="h-4 w-4" />Focus Short Notes</Button>
                {gateMock && focus.checkpoint.mockUnlocked && !focus.checkpoint.mockPassed ? (
                  <Button size="sm" className="gap-1.5 bg-amber-600 hover:bg-amber-700" onClick={() => setView("mocktest")}><Trophy className="h-4 w-4" />Take {gateMock.title.split("—")[0].trim()} to seal</Button>
                ) : null}
              </div>
            </>
          ) : (
            <div className="mt-3">
              <p className="text-[13px] font-bold">{focus.checkpoint.blockComplete ? "Checkpoint reached — seal it" : "All focus topics handled"}</p>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                {focus.checkpoint.mockId && !focus.checkpoint.mockPassed
                  ? `Take the checkpoint mock to seal ${block.title}. Sprints keep your weak topics warm until then.`
                  : "The engine will advance you on the next sprint result."}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" className="gap-1.5" onClick={() => setView("sprint")}><Zap className="h-4 w-4" />Sprint</Button>
                {gateMock && focus.checkpoint.mockUnlocked ? (
                  <Button size="sm" className="gap-1.5 bg-amber-600 hover:bg-amber-700" onClick={() => setView("mocktest")}><Trophy className="h-4 w-4" />{focus.checkpoint.mockPassed ? "Retake" : "Take"} {gateMock.title.split("—")[0].trim()}</Button>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* CHECKPOINT + REVIEW TARGETS */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 text-violet-600" />
            <h3 className="text-sm font-bold">Checkpoint — {block.title}</h3>
            <span className="ml-auto font-mono text-xs font-bold">{focus.checkpoint.coreDone}/{focus.checkpoint.coreTotal}</span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">{block.checkpoint.label}</p>
          <div className="mt-2.5 space-y-1.5">
            {block.topics.filter((t) => t.role === "core").map((t) => {
              const rec = journey.topicRecords[t.topicId];
              const acc = rec && rec.attempts > 0 ? Math.round((rec.correct / rec.attempts) * 100) : 0;
              const done = rec?.status === "mastered" || (rec && rec.attempts >= block.checkpoint.minAttempts && acc >= block.checkpoint.passPct);
              return (
                <div key={t.topicId} className="flex items-center gap-2">
                  {done ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" /> : <Clock className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
                  <span className={cn("truncate text-[11.5px]", done ? "text-muted-foreground line-through" : "font-semibold")}>{getTopicMeta(t.topicId)?.title ?? t.topicId}</span>
                  <span className="ml-auto shrink-0 font-mono text-[10px] text-muted-foreground">{rec && rec.attempts > 0 ? `${acc}% · ${rec.attempts}Q` : "—"}</span>
                </div>
              );
            })}
          </div>
          <Progress value={(focus.checkpoint.coreDone / Math.max(1, focus.checkpoint.coreTotal)) * 100} className="mt-3 h-2" />
          <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-sky-300/50 bg-sky-50/60 p-2 dark:border-sky-800/40 dark:bg-sky-950/20">
            <Eye className="mt-0.5 h-3 w-3 shrink-0 text-sky-700 dark:text-sky-400" />
            <p className="text-[10.5px] leading-relaxed text-foreground/80"><strong>WE bridge:</strong> {block.weBridge[0]}</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-rose-600" />
            <h3 className="text-sm font-bold">Review Targets</h3>
            <span className="ml-auto text-[10px] uppercase text-muted-foreground">auto-weighted into sprints</span>
          </div>
          {focus.review.length === 0 ? (
            <p className="mt-3 rounded-lg border border-dashed border-border p-4 text-center text-[11.5px] text-muted-foreground">
              Nothing bleeding yet. As sprints accumulate, topics under 75% show up here with weight ∝ weakness × PYQ yield.
            </p>
          ) : (
            <div className="mt-2.5 space-y-1.5">
              {focus.review.map((r) => (
                <div key={r.topic.topicId} className="flex items-center gap-2 rounded-lg border border-border/60 px-2.5 py-1.5">
                  <span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[8px] font-extrabold text-white", r.accuracy < 0.5 ? "bg-rose-500" : "bg-amber-500")}>{Math.round((1 - r.accuracy) * 100)}</span>
                  <span className="min-w-0 flex-1 truncate text-[11.5px] font-semibold">{getTopicMeta(r.topic.topicId)?.title ?? r.topic.topicId}</span>
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{Math.round(r.accuracy * 100)}% · {r.attempts}Q</span>
                </div>
              ))}
            </div>
          )}
          {Object.keys(journey.boosted).length > 0 ? (
            <p className="mt-2 text-[10px] text-rose-600">
              Boosted (extra questions every sprint): {Object.entries(journey.boosted).map(([id, lvl]) => `${getTopicMeta(id)?.title ?? id} (+${lvl})`).join(", ")}
            </p>
          ) : null}
        </Card>
      </div>

      {/* NEXT UP + HORIZONS */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-emerald-600" />
            <h3 className="text-sm font-bold">Next Up</h3>
            <span className="ml-auto text-[10px] uppercase text-muted-foreground">the queue, not a timetable</span>
          </div>
          <div className="mt-2.5 space-y-1">
            {horizons.nextUp.map((n, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg bg-muted/30 px-2.5 py-1.5 text-[11.5px] font-medium">{n}</div>
            ))}
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-600" />
            <h3 className="text-sm font-bold">The Engine Keeps In Mind</h3>
          </div>
          <div className="mt-2.5 space-y-2">
            <div className="rounded-lg border border-border/60 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wide text-emerald-600">Today</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed">{horizons.today}</p>
            </div>
            <div className="rounded-lg border border-border/60 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wide text-amber-600">Next milestone</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed">{horizons.milestone}</p>
            </div>
            <div className="rounded-lg border border-border/60 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wide text-sky-600">10-day direction</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed">{horizons.tenDay}</p>
            </div>
            <div className="rounded-lg border border-border/60 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wide text-violet-600">20-day direction</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed">{horizons.twentyDay}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* BLOCK PATH */}
      <Card className="mt-4 overflow-hidden">
        <div className="border-b border-border bg-muted/30 px-4 py-2.5">
          <h3 className="text-sm font-bold">The Block Path</h3>
          <p className="text-[10.5px] text-muted-foreground">Sealed by checkpoints · both sections interleaved in every block</p>
        </div>
        <div className="p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {learningBlocks.map((b, i) => {
              const sealed = journey.completedBlockIds.includes(b.id) || (b.id !== journey.currentBlockId && learningBlocks.findIndex((x) => x.id === journey.currentBlockId) > i);
              const current = b.id === journey.currentBlockId;
              return (
                <span key={b.id} className="flex items-center gap-1.5">
                  <span className={cn(
                    "flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold",
                    current ? "border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/30" : sealed ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400" : "border-border bg-card text-muted-foreground",
                  )}>
                    {sealed ? <CheckCircle2 className="h-3 w-3" /> : current ? <Compass className="h-3 w-3 text-violet-600" /> : null}
                    {b.title}
                  </span>
                  {i < learningBlocks.length - 1 ? <ArrowRightCircle className="h-3 w-3 text-muted-foreground" /> : null}
                </span>
              );
            })}
          </div>
          {/* Current block topic table */}
          <div className="mt-3 space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{block.title} — topics</p>
            {block.topics.map((t) => {
              const rc = roleConfig[t.role];
              return (
                <div key={t.topicId} className="flex items-center gap-2 rounded-lg border border-border/60 px-2.5 py-1.5" title={rc.hint}>
                  <span className={cn("shrink-0 rounded px-1.5 py-0.5 text-[8px] font-extrabold", rc.cls)}>{rc.label}</span>
                  <span className="min-w-0 flex-1 truncate text-[11.5px] font-medium">{getTopicMeta(t.topicId)?.title ?? t.topicId}</span>
                  <span className="hidden shrink-0 font-mono text-[9.5px] text-muted-foreground sm:block">{topicImportanceMap[t.topicId]?.pyqCount ? `${topicImportanceMap[t.topicId].pyqCount} PYQ` : `T${topicImportanceMap[t.topicId]?.tier ?? 4}`}</span>
                  <span className="shrink-0"><TopicStatusDots topicId={t.topicId} /></span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* DECISION LOG */}
      <div className="mt-4"><DecisionLogPanel /></div>
    </div>
  );
}