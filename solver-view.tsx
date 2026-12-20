"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { pyqBank } from "@/lib/data/pyq";
import { getShortNotesByTopic } from "@/lib/data/shortnotes";
import { subjects, getModule, getTopic, getTopicsBySubject } from "@/lib/data";
import type { ErrorLockEntry, FilterTag, PYQ, TrapType } from "@/lib/types";
import {
  BRUSH_UP_TARGET_MS,
  FILTERS,
  FILTER_LIST,
  RESOLVE_WINDOW_HOURS,
  SHIFT_IDEAS,
  STRUGGLE_MIN_MS,
  TRAP_TYPES,
  computeSolverStats,
  fmtMs,
  fmtRelative,
  getDueState,
  getDueReSolves,
  getTrapMeta,
  pickSessionQuestions,
  suggestFilterTag,
} from "@/lib/data/pyq-solver";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Atom,
  Bomb,
  Shuffle,
  FlaskConical,
  Timer,
  Play,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Clock,
  BookLock,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Trash2,
  Sparkles,
  Lightbulb,
  AlertTriangle,
  Check,
  X,
  Target,
  Layers3,
  Zap,
  Brain,
  ListChecks,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

// ---------------------------------------------------------------------------
// Icon resolver (filter icons live in the data layer as strings)
// ---------------------------------------------------------------------------
function FilterIcon({ tag, className }: { tag: FilterTag; className?: string }) {
  const name = FILTERS[tag].icon;
  if (name === "Atom") return <Atom className={className} />;
  if (name === "Bomb") return <Bomb className={className} />;
  return <Shuffle className={className} />;
}

// ---------------------------------------------------------------------------
// Top-level view
// ---------------------------------------------------------------------------
type TabId = "solve" | "errorlock" | "framework";

export function SolverView() {
  const [tab, setTab] = React.useState<TabId>("solve");

  return (
    <div className="mx-auto w-full max-w-5xl">
      <SolverHero onJump={setTab} />
      <Tabs
        value={tab}
        onValueChange={(v) => setTab(v as TabId)}
        className="mt-5"
      >
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="solve" className="gap-1.5">
            <FlaskConical className="h-3.5 w-3.5" />
            <span>Solve</span>
          </TabsTrigger>
          <TabsTrigger value="errorlock" className="gap-1.5">
            <BookLock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Error Lock Book</span>
            <span className="sm:hidden">Errors</span>
          </TabsTrigger>
          <TabsTrigger value="framework" className="gap-1.5">
            <Layers3 className="h-3.5 w-3.5" />
            <span>Framework</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="solve" className="mt-4">
          <SolveTab />
        </TabsContent>
        <TabsContent value="errorlock" className="mt-4">
          <ErrorLockTab />
        </TabsContent>
        <TabsContent value="framework" className="mt-4">
          <FrameworkTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hero / stats banner
// ---------------------------------------------------------------------------
function SolverHero({ onJump }: { onJump: (t: TabId) => void }) {
  const errorLockBook = useNotesStore((s) => s.errorLockBook);
  const pyqFilterTags = useNotesStore((s) => s.pyqFilterTags);
  const pyqVariableShifts = useNotesStore((s) => s.pyqVariableShifts);
  const solverSessions = useNotesStore((s) => s.solverSessions);

  const stats = React.useMemo(
    () =>
      computeSolverStats(errorLockBook, pyqFilterTags, pyqVariableShifts),
    [errorLockBook, pyqFilterTags, pyqVariableShifts]
  );
  const due = getDueReSolves(errorLockBook).length;
  const lastSession = solverSessions[solverSessions.length - 1];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-gradient-to-br from-emerald-50/60 via-background to-amber-50/40 dark:from-emerald-950/20 dark:to-amber-950/10">
      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <FlaskConical className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                PYQ Solver Lab
              </h1>
            </div>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              The 3-filter framework — <strong>Core Concept</strong>,{" "}
              <strong>Examiner Trap</strong>, <strong>Variable Shift</strong>.
              15-min brush-up · 4-min struggle per question · 48-hour re-solve
              loop. Quality over quantity.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {due > 0 ? (
              <Button
                size="sm"
                onClick={() => onJump("errorlock")}
                className="gap-1.5 bg-rose-600 hover:bg-rose-700"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                {due} due to re-solve
              </Button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onJump("solve")}
                className="gap-1.5"
              >
                <Play className="h-3.5 w-3.5" />
                Start solving
              </Button>
            )}
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <StatCard
            icon={<BookLock className="h-4 w-4" />}
            label="Error Lock"
            value={String(stats.totalMistakes)}
            sub={`${stats.resolved} resolved`}
            tone="rose"
          />
          <StatCard
            icon={<Clock className="h-4 w-4" />}
            label="Due / Overdue"
            value={String(stats.due + stats.overdue)}
            sub={`48h re-solve rule`}
            tone={stats.overdue > 0 ? "amber" : "emerald"}
          />
          <StatCard
            icon={<Shuffle className="h-4 w-4" />}
            label="Variable Shifts"
            value={String(stats.variableShifts)}
            sub={`derived harder Qs`}
            tone="amber"
          />
          <StatCard
            icon={<Target className="h-4 w-4" />}
            label="Resolution rate"
            value={`${Math.round(stats.resolutionRate * 100)}%`}
            sub={`${stats.filterCounts.trap} trap-tagged`}
            tone="emerald"
          />
        </div>

        {lastSession ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Last session</span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              {lastSession.correctCount}/{lastSession.totalCount} correct
            </span>
            <span className="inline-flex items-center gap-1">
              <Timer className="h-3.5 w-3.5" />
              brush-up {fmtMs(lastSession.brushUpMs)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              {lastSession.mode} mode
            </span>
            <span>{fmtRelative(lastSession.startedAt)} ago</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  tone: "rose" | "amber" | "emerald";
}) {
  const toneClass = {
    rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  }[tone];
  return (
    <Card className="flex items-center gap-3 p-3">
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
          toneClass
        )}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </div>
        <div className="text-lg font-semibold leading-tight">{value}</div>
        <div className="truncate text-[11px] text-muted-foreground">{sub}</div>
      </div>
    </Card>
  );
}

// ===========================================================================
// SOLVE TAB — the active solving flow
// ===========================================================================
type Phase = "setup" | "brushup" | "solving" | "report";

interface SessionResponse {
  struggleMs: number;
  revealedAt: string;
  answeredAt: string;
  chosenAnswer: string;
  correct: boolean;
  filterTag: FilterTag | null;
  /** added when the session is persisted (report-phase stats) */
  variableShiftCount?: number;
}

function SolveTab() {
  const subject = useNotesStore((s) => s.subject);
  const setSubject = useNotesStore((s) => s.setSubject);
  const addErrorLockEntry = useNotesStore((s) => s.addErrorLockEntry);
  const tagPyqFilter = useNotesStore((s) => s.tagPyqFilter);
  const addVariableShift = useNotesStore((s) => s.addVariableShift);
  const addSolverSession = useNotesStore((s) => s.addSolverSession);
  const pyqVariableShifts = useNotesStore((s) => s.pyqVariableShifts);
  const recordQuestionEvent = useNotesStore((s) => s.recordQuestionEvent);

  const [phase, setPhase] = React.useState<Phase>("setup");
  const [mode, setMode] = React.useState<"quality" | "quantity">("quality");
  const [topicId, setTopicId] = React.useState<string>("all");
  const [moduleId, setModuleId] = React.useState<string>("all");
  const [questions, setQuestions] = React.useState<PYQ[]>([]);
  const [qIdx, setQIdx] = React.useState(0);
  const [brushUpMs, setBrushUpMs] = React.useState(0);
  const [responses, setResponses] = React.useState<Record<string, SessionResponse>>({});
  const [sessionId] = React.useState(() => `sv-${Date.now()}`);

  // Phase 1 — brush-up timer (counts UP from 0 toward the 15-min target)
  React.useEffect(() => {
    if (phase !== "brushup") return;
    setBrushUpMs(0);
    const start = Date.now();
    const id = setInterval(() => {
      setBrushUpMs(Date.now() - start);
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  const startSession = () => {
    const picked = pickSessionQuestions(subject, {
      topicId: topicId !== "all" ? topicId : undefined,
      moduleId: moduleId !== "all" ? moduleId : undefined,
      mode,
    });
    if (picked.length === 0) {
      toast.error("No PYQs match this filter", {
        description: "Try widening the topic / module scope.",
      });
      return;
    }
    setQuestions(picked);
    setQIdx(0);
    setResponses({});
    setPhase("brushup");
  };

  const finishSession = () => {
    const correctCount = Object.values(responses).filter((r) => r.correct).length;
    addSolverSession({
      id: sessionId,
      startedAt: new Date(Date.now() - brushUpMs - sumStruggle(responses)).toISOString(),
      finishedAt: new Date().toISOString(),
      subjectId: subject,
      topicId: topicId !== "all" ? topicId : undefined,
      mode,
      brushUpMs,
      questionIds: questions.map((q) => q.id),
      responses: Object.fromEntries(
        Object.entries(responses).map(([qid, r]) => [
          qid,
          {
            ...r,
            variableShiftCount: pyqVariableShifts[qid]?.length ?? 0,
          },
        ])
      ),
      correctCount,
      totalCount: questions.length,
    });
    setPhase("report");
    toast.success("Session complete", {
      description: `${correctCount}/${questions.length} correct · brush-up ${fmtMs(brushUpMs)}`,
    });
  };

  if (phase === "setup")
    return (
      <SetupPhase
        subject={subject}
        setSubject={setSubject}
        moduleId={moduleId}
        setModuleId={setModuleId}
        topicId={topicId}
        setTopicId={setTopicId}
        mode={mode}
        setMode={setMode}
        onStart={startSession}
      />
    );

  if (phase === "brushup")
    return (
      <BrushUpPhase
        topicId={topicId}
        moduleId={moduleId}
        subject={subject}
        brushUpMs={brushUpMs}
        onSkip={() => setPhase("solving")}
        onContinue={() => setPhase("solving")}
      />
    );

  if (phase === "report")
    return (
      <ReportPhase
        questions={questions}
        responses={responses}
        brushUpMs={brushUpMs}
        mode={mode}
        onRestart={() => setPhase("setup")}
      />
    );

  // solving
  const current = questions[qIdx];
  if (!current)
    return (
      <Card className="p-8 text-center text-muted-foreground">
        No question.{" "}
        <Button size="sm" onClick={() => setPhase("setup")}>
          Back to setup
        </Button>
      </Card>
    );

  return (
    <SolvingPhase
      key={current.id}
      q={current}
      idx={qIdx}
      total={questions.length}
      mode={mode}
      onResponse={(r) => {
        const next = { ...responses, [current.id]: r };
        setResponses(next);
        // Persist into the global answer history (feeds weak-concept tracking)
        recordQuestionEvent({
          questionId: current.id,
          topicId: current.topicId ?? "",
          correct: r.correct,
          answeredAt: r.answeredAt,
          subjectId: current.subjectId,
          moduleId: current.moduleId,
          source: "pyq",
          chosenAnswer: r.chosenAnswer,
          shownAt: r.revealedAt,
          durationMs: r.struggleMs,
          marks: current.marks,
          sprintId: sessionId,
        });
        // Auto-create an Error Lock entry on a wrong answer
        if (!r.correct) {
          addErrorLockEntry({
            questionId: current.id,
            subjectId: current.subjectId,
            moduleId: current.moduleId,
            topicId: current.topicId,
            year: current.year,
            marks: current.marks,
            wrongAt: r.answeredAt,
            shownAt: r.revealedAt,
            struggleMs: r.struggleMs,
            chosenAnswer: r.chosenAnswer,
            correctAnswer: current.correctAnswer,
            trapType: "none",
            mode,
          });
          toast.error("Logged to Error Lock Book", {
            description: `Re-solve scheduled in ${RESOLVE_WINDOW_HOURS}h. Tag the trap type next.`,
            duration: 3500,
          });
        }
        // Pre-tag the question's filter classification with the heuristic
        tagPyqFilter(current.id, r.filterTag ?? suggestFilterTag(current));
      }}
      onNext={() => {
        if (qIdx + 1 >= questions.length) {
          finishSession();
        } else {
          setQIdx(qIdx + 1);
        }
      }}
      onPrev={() => qIdx > 0 && setQIdx(qIdx - 1)}
      onAddVariableShift={(shift, derived) =>
        addVariableShift(current.id, shift, derived)
      }
    />
  );
}

function sumStruggle(r: Record<string, SessionResponse>): number {
  return Object.values(r).reduce((s, x) => s + x.struggleMs, 0);
}

// ---------------------------------------------------------------------------
// Phase 0 — Setup
// ---------------------------------------------------------------------------
function SetupPhase({
  subject,
  setSubject,
  moduleId,
  setModuleId,
  topicId,
  setTopicId,
  mode,
  setMode,
  onStart,
}: {
  subject: string;
  setSubject: (s: "chemistry" | "microbiology") => void;
  moduleId: string;
  setModuleId: (s: string) => void;
  topicId: string;
  setTopicId: (s: string) => void;
  mode: "quality" | "quantity";
  setMode: (m: "quality" | "quantity") => void;
  onStart: () => void;
}) {
  const subj = subjects.find((s) => s.id === subject)!;
  const mods = subj.moduleIds.map((mid) => getModule(mid)!).filter(Boolean);
  const topics =
    moduleId !== "all"
      ? getTopicsBySubject(subject as "chemistry" | "microbiology").filter(
          (t) => t.moduleId === moduleId
        )
      : getTopicsBySubject(subject as "chemistry" | "microbiology");

  const pyqCount = pyqBank.filter((p) => {
    if (p.subjectId !== subject) return false;
    if (moduleId !== "all" && p.moduleId !== moduleId) return false;
    if (topicId !== "all" && p.topicId !== topicId) return false;
    return true;
  }).length;

  const target = mode === "quality" ? 6 : 14;

  return (
    <div className="space-y-5">
      <Card className="p-5">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-emerald-500" />
          <h2 className="text-base font-semibold">Configure solving session</h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick a scope, then a mode. The 3-filter framework is the same either
          way — mode only changes how many questions you face.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* Subject */}
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Subject
            </label>
            <Select
              value={subject}
              onValueChange={(v) => {
                setSubject(v as "chemistry" | "microbiology");
                setModuleId("all");
                setTopicId("all");
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {/* Module */}
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Module
            </label>
            <Select
              value={moduleId}
              onValueChange={(v) => {
                setModuleId(v);
                setTopicId("all");
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All modules</SelectItem>
                {mods.map((m) => (
                  <SelectItem key={m.id} value={m.id}>
                    {m.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Topic */}
        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Topic (optional — narrows the scope)
          </label>
          <Select value={topicId} onValueChange={setTopicId}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All topics in scope</SelectItem>
              {topics.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Mode toggle */}
        <div className="mt-5">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Mode
          </label>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <ModeCard
              active={mode === "quality"}
              onClick={() => setMode("quality")}
              icon={<Brain className="h-4 w-4" />}
              label="Quality"
              target="6 questions"
              desc="Fewer Qs, deeper struggle. 4-min minimum enforced. Derive 5 shifts per Q. Default for new topics."
              tone="emerald"
            />
            <ModeCard
              active={mode === "quantity"}
              onClick={() => setMode("quantity")}
              icon={<Zap className="h-4 w-4" />}
              label="Quantity"
              target="14 questions"
              desc="More Qs, lighter struggle. Use only after a topic is mastered — for speed & pattern-recognition reps."
              tone="amber"
            />
          </div>
        </div>

        {/* Summary + start */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3">
          <div className="text-sm">
            <span className="font-medium">{pyqCount}</span> PYQs in scope ·{" "}
            <span className="font-medium">{target}</span> will be picked ·{" "}
            <span className="text-muted-foreground">
              ~{fmtMs(target * (mode === "quality" ? 5 * 60000 : 2.5 * 60000))}{" "}
              estimated
            </span>
          </div>
          <Button onClick={onStart} className="gap-1.5">
            <Play className="h-4 w-4" />
            Begin brush-up
          </Button>
        </div>
      </Card>

      {/* 3-filter quick reference */}
      <Card className="p-5">
        <div className="mb-3 flex items-center gap-2">
          <Layers3 className="h-4 w-4 text-emerald-500" />
          <h3 className="text-sm font-semibold">The 3 filters you'll apply</h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {FILTER_LIST.map((f) => (
            <div
              key={f.id}
              className={cn(
                "rounded-lg border p-3",
                f.color
              )}
            >
              <div className="flex items-center gap-1.5">
                <FilterIcon tag={f.id} className="h-4 w-4" />
                <span className="text-sm font-semibold">{f.label}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed opacity-90">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ModeCard({
  active,
  onClick,
  icon,
  label,
  target,
  desc,
  tone,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  target: string;
  desc: string;
  tone: "emerald" | "amber";
}) {
  const toneClass = {
    emerald: active
      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
      : "border-border hover:border-emerald-400",
    amber: active
      ? "border-amber-500 bg-amber-50 dark:bg-amber-950/30"
      : "border-border hover:border-amber-400",
  }[tone];
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-lg border-2 p-3 text-left transition-all",
        toneClass
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {icon}
          <span className="text-sm font-semibold">{label}</span>
        </div>
        {active ? (
          <Check className="h-4 w-4 text-emerald-500" />
        ) : null}
      </div>
      <div className="mt-0.5 text-xs font-medium text-muted-foreground">
        {target}
      </div>
      <p className="mt-1.5 text-xs text-muted-foreground">{desc}</p>
    </button>
  );
}

// ---------------------------------------------------------------------------
// Phase 1 — Brush-up timer (15 min target, shows topic short notes)
// ---------------------------------------------------------------------------
function BrushUpPhase({
  topicId,
  moduleId,
  subject,
  brushUpMs,
  onSkip,
  onContinue,
}: {
  topicId: string;
  moduleId: string;
  subject: string;
  brushUpMs: number;
  onSkip: () => void;
  onContinue: () => void;
}) {
  const pct = Math.min(100, (brushUpMs / BRUSH_UP_TARGET_MS) * 100);
  const targetMet = brushUpMs >= BRUSH_UP_TARGET_MS;

  // Pull short notes for the chosen scope
  const cards = React.useMemo(() => {
    if (topicId !== "all") return getShortNotesByTopic(topicId);
    if (moduleId !== "all") {
      // gather across module's topics
      const mod = getModule(moduleId);
      if (!mod) return [];
      return mod.topicIds.flatMap((tid) => getShortNotesByTopic(tid));
    }
    // all topics of subject
    return getTopicsBySubject(subject as "chemistry" | "microbiology").flatMap(
      (t) => getShortNotesByTopic(t.id)
    );
  }, [topicId, moduleId, subject]);

  const topicMeta = topicId !== "all" ? getTopic(topicId) : null;

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 p-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Timer className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Topic brush-up</h2>
              <p className="text-xs text-muted-foreground">
                {topicMeta ? topicMeta.title : "Whole scope"} · target 15 min
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "font-mono text-2xl font-bold tabular-nums",
                targetMet ? "text-emerald-500" : "text-foreground"
              )}
            >
              {fmtMs(brushUpMs)}
            </div>
            <span className="text-xs text-muted-foreground">
              / {fmtMs(BRUSH_UP_TARGET_MS)}
            </span>
          </div>
        </div>
        <div className="px-4 pb-3 pt-2">
          <Progress value={pct} className="h-2" />
          <p className="mt-1.5 text-xs text-muted-foreground">
            {targetMet
              ? "Target met — revise any remaining weak cards, then continue."
              : "Re-read these short notes before solving. No questions shown yet."}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border bg-muted/20 px-4 py-2.5">
          <Button variant="ghost" size="sm" onClick={onSkip} className="gap-1.5">
            Skip <ArrowRight className="h-3.5 w-3.5" />
          </Button>
          <Button
            size="sm"
            onClick={onContinue}
            className="gap-1.5"
            variant={targetMet ? "default" : "outline"}
          >
            Start solving <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </Card>

      {cards.length > 0 ? (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {cards.slice(0, 16).map((c) => (
            <Card key={c.id} className="p-3">
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant="outline"
                  className="bg-emerald-500/10 text-[10px] uppercase tracking-wide text-emerald-700 dark:text-emerald-400"
                >
                  {c.category}
                </Badge>
                {c.pyqYears && c.pyqYears.length > 0 ? (
                  <span className="text-[10px] text-muted-foreground">
                    PYQ {c.pyqYears.join(", ")}
                  </span>
                ) : null}
              </div>
              <div className="mt-1.5 text-sm font-semibold">{c.title}</div>
              <p className="mt-0.5 text-xs text-muted-foreground">{c.content}</p>
              {c.formula ? (
                <code className="mt-1.5 block rounded bg-muted/60 px-2 py-1 font-mono text-xs">
                  {c.formula}
                </code>
              ) : null}
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-5 text-center text-sm text-muted-foreground">
          No short notes for this scope. Use your own notes / textbook for the
          15-min brush-up, then continue.
        </Card>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Phase 2 — Solving (per-question card with struggle timer + 3-filter tagging)
// ---------------------------------------------------------------------------
function SolvingPhase({
  q,
  idx,
  total,
  mode,
  onResponse,
  onNext,
  onPrev,
  onAddVariableShift,
}: {
  q: PYQ;
  idx: number;
  total: number;
  mode: "quality" | "quantity";
  onResponse: (r: SessionResponse) => void;
  onNext: () => void;
  onPrev: () => void;
  onAddVariableShift: (shift: string, derived?: string) => void;
}) {
  const pyqVariableShifts = useNotesStore((s) => s.pyqVariableShifts);
  const pyqFilterTags = useNotesStore((s) => s.pyqFilterTags);
  const tagPyqFilter = useNotesStore((s) => s.tagPyqFilter);
  const removeVariableShift = useNotesStore(
    (s) => s.removeVariableShift
  );

  // Struggle timer — counts UP from when the question is shown
  const [shownAt] = React.useState(() => new Date().toISOString());
  const [struggleMs, setStruggleMs] = React.useState(0);
  const [revealed, setRevealed] = React.useState(false);
  const [revealedAt, setRevealedAt] = React.useState<string | null>(null);
  const [chosenAnswer, setChosenAnswer] = React.useState<string>("");
  const [answered, setAnswered] = React.useState(false);
  const [filterTag, setFilterTag] = React.useState<FilterTag | null>(null);
  const [shiftDraft, setShiftDraft] = React.useState("");
  const [trapType, setTrapType] = React.useState<TrapType>("none");
  const [missedConcept, setMissedConcept] = React.useState("");

  // Initialize filter tag from existing tag or heuristic
  React.useEffect(() => {
    const existing = pyqFilterTags[q.id];
    setFilterTag(existing ?? suggestFilterTag(q));
  }, [q.id, pyqFilterTags]);

  // Struggle timer interval
  React.useEffect(() => {
    if (revealed) return;
    const start = Date.now();
    setStruggleMs(0);
    const id = setInterval(() => {
      setStruggleMs(Date.now() - start);
    }, 200);
    return () => clearInterval(id);
  }, [revealed, q.id]);

  const struggleMet = struggleMs >= STRUGGLE_MIN_MS;
  const isCorrect = chosenAnswer.trim() === q.correctAnswer.trim();

  const handleReveal = () => {
    if (!struggleMet && !revealed) {
      toast.warning("Struggle time not met", {
        description: `Spend at least ${fmtMs(STRUGGLE_MIN_MS)} before revealing. You're at ${fmtMs(struggleMs)}.`,
        duration: 3000,
      });
    }
    setRevealed(true);
    setRevealedAt(new Date().toISOString());
  };

  const handleSubmit = () => {
    if (!chosenAnswer.trim()) {
      toast.error("Pick or type an answer first");
      return;
    }
    if (!revealed) {
      // auto-reveal on submit
      setRevealed(true);
      setRevealedAt(new Date().toISOString());
    }
    setAnswered(true);
    onResponse({
      struggleMs,
      revealedAt: revealedAt ?? new Date().toISOString(),
      answeredAt: new Date().toISOString(),
      chosenAnswer,
      correct: isCorrect,
      filterTag,
    });
  };

  const handleAddShift = () => {
    if (!shiftDraft.trim()) return;
    onAddVariableShift(shiftDraft.trim());
    setShiftDraft("");
    toast.success("Variable shift logged", {
      description: "Derived a harder variant from this PYQ.",
      duration: 1800,
    });
  };

  const shiftsForQ = pyqVariableShifts[q.id] ?? [];

  const typeLabel = q.type === "nat" ? "NAT" : q.type.toUpperCase();
  const typeColor =
    q.type === "nat"
      ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400"
      : q.type === "msq"
      ? "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400"
      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400";

  return (
    <div className="space-y-4">
      {/* Progress + question meta */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className={cn("font-semibold", typeColor)}
          >
            {typeLabel}
          </Badge>
          <Badge variant="outline" className="font-mono">
            {q.year} · {q.questionNumber}
          </Badge>
          <Badge variant="outline">{q.marks} mark{q.marks > 1 ? "s" : ""}</Badge>
          {mode === "quality" ? (
            <Badge
              variant="outline"
              className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
            >
              Quality mode
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="bg-amber-500/10 text-amber-700 dark:text-amber-400"
            >
              Quantity mode
            </Badge>
          )}
        </div>
        <div className="text-xs text-muted-foreground">
          Question <span className="font-semibold text-foreground">{idx + 1}</span> of {total}
        </div>
      </div>

      <Progress value={((idx + 1) / total) * 100} className="h-1.5" />

      {/* The question card */}
      <Card className="p-5">
        <p className="text-[15px] leading-relaxed">{q.question}</p>

        {/* Options / NAT input */}
        {!answered ? (
          <div className="mt-4 space-y-2">
            {q.options && q.options.length > 0 ? (
              <div className="grid gap-2">
                {q.options.map((opt) => {
                  const letter = opt.match(/^\(?([A-D])\)?/)?.[1] ?? "";
                  const selected = chosenAnswer === `(${letter})`;
                  return (
                    <button
                      key={opt}
                      onClick={() => setChosenAnswer(`(${letter})`)}
                      className={cn(
                        "flex items-start gap-2.5 rounded-lg border-2 px-3 py-2 text-left text-sm transition-all",
                        selected
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                          : "border-border hover:border-emerald-400 hover:bg-muted/40"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                          selected
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "border-muted-foreground/40"
                        )}
                      >
                        {selected ? <Check className="h-3 w-3" /> : letter}
                      </span>
                      <span>{opt.replace(/^\(?[A-D]\)?\.?\s*/, "")}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Enter your answer (NAT — type the exact value/units)
                </label>
                <Input
                  value={chosenAnswer}
                  onChange={(e) => setChosenAnswer(e.target.value)}
                  placeholder="e.g. 0.25 or 3.5 × 10⁻³"
                  className="font-mono"
                />
              </div>
            )}
          </div>
        ) : (
          <AnsweredResult q={q} chosen={chosenAnswer} correct={isCorrect} />
        )}
      </Card>

      {/* Struggle timer + reveal */}
      {!answered ? (
        <Card className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full border-2",
                  struggleMet
                    ? "border-emerald-500 bg-emerald-500/10"
                    : "border-amber-500 bg-amber-500/10"
                )}
              >
                <Clock
                  className={cn(
                    "h-5 w-5",
                    struggleMet ? "text-emerald-500" : "text-amber-500"
                  )}
                />
              </div>
              <div>
                <div className="font-mono text-xl font-bold tabular-nums">
                  {fmtMs(struggleMs)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {struggleMet
                    ? "Struggle minimum met — reveal when ready"
                    : `Min ${fmtMs(STRUGGLE_MIN_MS)} struggle · ${fmtMs(
                        STRUGGLE_MIN_MS - struggleMs
                      )} to go`}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={revealed ? "secondary" : "outline"}
                onClick={handleReveal}
                className="gap-1.5"
              >
                {revealed ? (
                  <>
                    <EyeOff className="h-4 w-4" /> Solution shown
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" /> Reveal solution
                  </>
                )}
              </Button>
              <Button onClick={handleSubmit} className="gap-1.5">
                Submit <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <AnimatePresence>
            {revealed ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 overflow-hidden rounded-lg border border-border bg-muted/30 p-3"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  Official solution
                </div>
                <div className="mt-1.5 text-sm">
                  <span className="font-semibold">Correct answer:</span>{" "}
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">
                    {q.correctAnswer}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {q.explanation}
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </Card>
      ) : null}

      {/* After answering: 3-filter tagging + variable shift */}
      {answered ? (
        <div className="space-y-4">
          {/* 3-filter tagging */}
          <Card className="p-4">
            <div className="mb-2 flex items-center gap-2">
              <Layers3 className="h-4 w-4 text-emerald-500" />
              <h3 className="text-sm font-semibold">
                Filter 1+2 · classify this question
              </h3>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">
              Was this a bare-minimum <strong>Core</strong> recall, or did the
              examiner plant a <strong>Trap</strong>? Your tag feeds the
              framework.
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {FILTER_LIST.map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    setFilterTag(f.id);
                    tagPyqFilter(q.id, f.id);
                  }}
                  className={cn(
                    "rounded-lg border-2 p-2.5 text-left transition-all",
                    filterTag === f.id
                      ? cn(f.color, "ring-2 ring-offset-1 ring-offset-background")
                      : "border-border hover:border-emerald-400"
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <FilterIcon tag={f.id} className="h-3.5 w-3.5" />
                    <span className="text-sm font-semibold">{f.label}</span>
                    {filterTag === f.id ? (
                      <Check className="ml-auto h-3.5 w-3.5" />
                    ) : null}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug opacity-80">
                    {f.description.split(".")[0]}.
                  </p>
                </button>
              ))}
            </div>

            {/* Trap-type selector (only if trap-tagged or wrong) */}
            {(filterTag === "trap" || !isCorrect) ? (
              <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50/50 p-3 dark:border-rose-900 dark:bg-rose-950/20">
                <div className="mb-2 flex items-center gap-1.5">
                  <Bomb className="h-3.5 w-3.5 text-rose-500" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-400">
                    What kind of trap?
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TRAP_TYPES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTrapType(t.id)}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-xs transition-all",
                        trapType === t.id
                          ? "border-rose-500 bg-rose-500 text-white"
                          : "border-border hover:border-rose-400"
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                {trapType !== "none" ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {getTrapMeta(trapType).hint}
                  </p>
                ) : null}
                {!isCorrect ? (
                  <div className="mt-3">
                    <label className="mb-1 block text-xs font-medium text-muted-foreground">
                      Which core concept did you miss? (one line — this goes
                      into your Error Lock Book)
                    </label>
                    <Input
                      value={missedConcept}
                      onChange={(e) => setMissedConcept(e.target.value)}
                      placeholder="e.g. forgot the terminal electron acceptor is O2, not NADH"
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
          </Card>

          {/* Filter 3 — Variable shift */}
          <Card className="p-4">
            <div className="mb-2 flex items-center gap-2">
              <Shuffle className="h-4 w-4 text-amber-500" />
              <h3 className="text-sm font-semibold">
                Filter 3 · derive a harder variant
              </h3>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">
              Ask: "what would I change so this becomes tougher next year?"
              Derive ≥1 shift per question.
            </p>

            {/* Existing shifts */}
            {shiftsForQ.length > 0 ? (
              <ul className="mb-3 space-y-1.5">
                {shiftsForQ.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/40 px-3 py-2 text-sm dark:border-amber-900 dark:bg-amber-950/20"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span className="flex-1">{s.shift}</span>
                    <button
                      onClick={() => removeVariableShift(q.id, s.id)}
                      className="text-muted-foreground hover:text-rose-500"
                      aria-label="Remove shift"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            {/* Shift idea chips */}
            <div className="mb-2 flex flex-wrap gap-1.5">
              {SHIFT_IDEAS.map((idea) => (
                <button
                  key={idea.label}
                  onClick={() => setShiftDraft(idea.prompt)}
                  className="rounded-full border border-dashed border-amber-400/60 px-2.5 py-1 text-[11px] text-amber-700 transition-all hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950/30"
                >
                  {idea.label}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <Textarea
                value={shiftDraft}
                onChange={(e) => setShiftDraft(e.target.value)}
                placeholder="Describe the change that would make this question harder…"
                className="min-h-[60px] text-sm"
              />
              <Button
                onClick={handleAddShift}
                size="sm"
                className="shrink-0 gap-1.5"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </Button>
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={onPrev}
              disabled={idx === 0}
              className="gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Prev
            </Button>
            <Button onClick={onNext} className="gap-1.5">
              {idx + 1 >= total ? "Finish session" : "Next question"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function AnsweredResult({
  q,
  chosen,
  correct,
}: {
  q: PYQ;
  chosen: string;
  correct: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "mt-4 rounded-lg border-2 p-3",
        correct
          ? "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30"
          : "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/30"
      )}
    >
      <div className="flex items-center gap-2">
        {correct ? (
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
        ) : (
          <XCircle className="h-5 w-5 text-rose-500" />
        )}
        <span
          className={cn(
            "font-semibold",
            correct ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400"
          )}
        >
          {correct ? "Correct!" : "Not quite — logged to Error Lock Book"}
        </span>
      </div>
      <div className="mt-2 text-sm">
        <span className="text-muted-foreground">Your answer:</span>{" "}
        <span className="font-mono">{chosen || "—"}</span>
        <span className="mx-2 text-muted-foreground">·</span>
        <span className="text-muted-foreground">Correct:</span>{" "}
        <span className="font-mono text-emerald-600 dark:text-emerald-400">
          {q.correctAnswer}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{q.explanation}</p>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Phase 3 — Report
// ---------------------------------------------------------------------------
function ReportPhase({
  questions,
  responses,
  brushUpMs,
  mode,
  onRestart,
}: {
  questions: PYQ[];
  responses: Record<string, SessionResponse>;
  brushUpMs: number;
  mode: "quality" | "quantity";
  onRestart: () => void;
}) {
  const correct = questions.filter((q) => responses[q.id]?.correct).length;
  const total = questions.length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const avgStruggle =
    total > 0
      ? Math.round(
          questions.reduce(
            (s, q) => s + (responses[q.id]?.struggleMs ?? 0),
            0
          ) / total
        )
      : 0;
  const trapTagged = questions.filter(
    (q) => responses[q.id]?.filterTag === "trap"
  ).length;
  const shiftsDerived = questions.reduce(
    (s, q) => s + (responses[q.id]?.variableShiftCount ?? 0),
    0
  );

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden">
        <div
          className={cn(
            "flex items-center gap-3 p-5",
            pct >= 80
              ? "bg-emerald-50 dark:bg-emerald-950/30"
              : pct >= 50
              ? "bg-amber-50 dark:bg-amber-950/30"
              : "bg-rose-50 dark:bg-rose-950/30"
          )}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background shadow-sm">
            <span
              className={cn(
                "text-xl font-bold",
                pct >= 80
                  ? "text-emerald-600 dark:text-emerald-400"
                  : pct >= 50
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-rose-600 dark:text-rose-400"
              )}
            >
              {pct}%
            </span>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Session complete</h2>
            <p className="text-sm text-muted-foreground">
              {correct}/{total} correct · {mode} mode · brush-up {fmtMs(brushUpMs)}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 p-4 sm:grid-cols-4">
          <MiniStat label="Correct" value={`${correct}/${total}`} icon={<CheckCircle2 className="h-4 w-4 text-emerald-500" />} />
          <MiniStat label="Avg struggle" value={fmtMs(avgStruggle)} icon={<Clock className="h-4 w-4 text-amber-500" />} />
          <MiniStat label="Trap-tagged" value={String(trapTagged)} icon={<Bomb className="h-4 w-4 text-rose-500" />} />
          <MiniStat label="Shifts derived" value={String(shiftsDerived)} icon={<Shuffle className="h-4 w-4 text-amber-500" />} />
        </div>
      </Card>

      {/* Per-question recap */}
      <Card className="p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <ListChecks className="h-4 w-4 text-emerald-500" />
          Per-question recap
        </h3>
        <ul className="max-h-96 space-y-1.5 overflow-y-auto pr-1 scroll-pretty">
          {questions.map((q, i) => {
            const r = responses[q.id];
            if (!r) return null;
            return (
              <li
                key={q.id}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"
              >
                {r.correct ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                )}
                <span className="font-mono text-xs text-muted-foreground">
                  Q{i + 1} · {q.year}
                </span>
                <span className="flex-1 truncate">{q.question}</span>
                {r.filterTag ? (
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0 text-[10px]",
                      FILTERS[r.filterTag].badge
                    )}
                  >
                    {FILTERS[r.filterTag].shortLabel}
                  </Badge>
                ) : null}
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {fmtMs(r.struggleMs)}
                </span>
              </li>
            );
          })}
        </ul>
      </Card>

      <div className="flex justify-center">
        <Button onClick={onRestart} className="gap-1.5">
          <RotateCcw className="h-4 w-4" /> Start another session
        </Button>
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 px-3 py-2">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="mt-0.5 text-lg font-semibold">{value}</div>
    </div>
  );
}

// ===========================================================================
// ERROR LOCK BOOK TAB
// ===========================================================================
function ErrorLockTab() {
  const errorLockBook = useNotesStore((s) => s.errorLockBook);
  const updateErrorLockEntry = useNotesStore((s) => s.updateErrorLockEntry);
  const resolveErrorLockEntry = useNotesStore((s) => s.resolveErrorLockEntry);
  const removeErrorLockEntry = useNotesStore((s) => s.removeErrorLockEntry);
  const clearErrorLockBook = useNotesStore((s) => s.clearErrorLockBook);
  const pyqFilterTags = useNotesStore((s) => s.pyqFilterTags);
  const pyqVariableShifts = useNotesStore((s) => s.pyqVariableShifts);

  const [filter, setFilter] = React.useState<
    "all" | "due" | "overdue" | "resolved" | "pending"
  >("all");
  const [expanded, setExpanded] = React.useState<string | null>(null);

  const due = getDueReSolves(errorLockBook);
  const stats = computeSolverStats(
    errorLockBook,
    pyqFilterTags,
    pyqVariableShifts
  );

  const filtered = React.useMemo(() => {
    const now = Date.now();
    return errorLockBook.filter((e) => {
      if (filter === "all") return true;
      if (filter === "resolved") return e.status === "done_correct";
      if (filter === "pending") return getDueState(e, now) === "pending";
      if (filter === "due") return getDueState(e, now) === "due";
      if (filter === "overdue") return getDueState(e, now) === "overdue";
      return true;
    });
  }, [errorLockBook, filter]);

  const filters: { id: typeof filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: errorLockBook.length },
    { id: "overdue", label: "Overdue", count: stats.overdue },
    { id: "due", label: "Due", count: stats.due },
    { id: "pending", label: "Pending", count: stats.pending },
    { id: "resolved", label: "Resolved", count: stats.resolved },
  ];

  return (
    <div className="space-y-4">
      {/* Top callout */}
      <Card
        className={cn(
          "border-l-4 p-4",
          due.length > 0
            ? "border-l-rose-500 bg-rose-50/40 dark:bg-rose-950/15"
            : "border-l-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/15"
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookLock
              className={cn(
                "h-5 w-5",
                due.length > 0 ? "text-rose-500" : "text-emerald-500"
              )}
            />
            <div>
              <h2 className="text-sm font-semibold">Error Lock Book</h2>
              <p className="text-xs text-muted-foreground">
                {due.length > 0
                  ? `${due.length} mistake${due.length > 1 ? "s" : ""} due for the 48-hour re-solve now.`
                  : "Nothing due right now — keep solving and mistakes will land here."}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="gap-1">
              <Clock className="h-3 w-3" /> 48h rule
            </Badge>
            {errorLockBook.length > 0 ? (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  if (
                    confirm(
                      "Clear the entire Error Lock Book? This cannot be undone."
                    )
                  ) {
                    clearErrorLockBook();
                    toast.success("Error Lock Book cleared");
                  }
                }}
                className="gap-1 text-muted-foreground hover:text-rose-500"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear
              </Button>
            ) : null}
          </div>
        </div>
      </Card>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-1.5">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-all",
              filter === f.id
                ? "border-emerald-500 bg-emerald-500 text-white"
                : "border-border hover:border-emerald-400"
            )}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <Card className="p-10 text-center">
          <BookLock className="mx-auto h-10 w-10 text-muted-foreground/40" />
          <p className="mt-3 text-sm font-medium">
            {errorLockBook.length === 0
              ? "No mistakes logged yet"
              : "No entries match this filter"}
          </p>
          <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
            {errorLockBook.length === 0
              ? "Wrong PYQs you submit in the Solve tab land here automatically, with a 48-hour re-solve timer."
              : "Try a different filter above."}
          </p>
        </Card>
      ) : (
        <ul className="space-y-2.5">
          {filtered.map((e) => {
            const pyq = pyqBank.find((p) => p.id === e.questionId);
            const state = getDueState(e);
            const isOpen = expanded === e.id;
            return (
              <ErrorLockCard
                key={e.id}
                entry={e}
                pyq={pyq}
                state={state}
                isOpen={isOpen}
                onToggle={() => setExpanded(isOpen ? null : e.id)}
                onUpdate={(patch) => updateErrorLockEntry(e.id, patch)}
                onResolve={(correct) => {
                  resolveErrorLockEntry(e.id, correct);
                  toast[correct ? "success" : "warning"](
                    correct
                      ? "Marked resolved"
                      : "Still wrong — re-scheduled +48h",
                    {
                      description: correct
                        ? "Mistake cleared from the queue."
                        : "The 48h loop repeats until you nail it.",
                      duration: 3000,
                    }
                  );
                }}
                onRemove={() => {
                  removeErrorLockEntry(e.id);
                  toast.success("Entry removed");
                }}
              />
            );
          })}
        </ul>
      )}
    </div>
  );
}

function ErrorLockCard({
  entry,
  pyq,
  state,
  isOpen,
  onToggle,
  onUpdate,
  onResolve,
  onRemove,
}: {
  entry: ErrorLockEntry;
  pyq?: PYQ;
  state: ReturnType<typeof getDueState>;
  isOpen: boolean;
  onToggle: () => void;
  onUpdate: (patch: {
    missedConcept?: string;
    trapType?: TrapType;
    examinerTrapNote?: string;
  }) => void;
  onResolve: (correct: boolean) => void;
  onRemove: () => void;
}) {
  const [missedDraft, setMissedDraft] = React.useState(
    entry.missedConcept ?? ""
  );
  const [trapDraft, setTrapDraft] = React.useState<TrapType>(entry.trapType);
  const [noteDraft, setNoteDraft] = React.useState(
    entry.examinerTrapNote ?? ""
  );

  React.useEffect(() => {
    setMissedDraft(entry.missedConcept ?? "");
    setTrapDraft(entry.trapType);
    setNoteDraft(entry.examinerTrapNote ?? "");
  }, [entry.id, entry.missedConcept, entry.trapType, entry.examinerTrapNote]);

  const stateMeta: Record<
    ReturnType<typeof getDueState>,
    { label: string; cls: string }
  > = {
    pending: {
      label: `Re-solve ${fmtRelative(entry.rescheduledAt)}`,
      cls: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    },
    due: {
      label: "Due now",
      cls: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
    },
    overdue: {
      label: "Overdue",
      cls: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
    },
    resolved: {
      label: "Resolved",
      cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
    },
  };
  const sm = stateMeta[state];

  return (
    <Card className="overflow-hidden">
      <button
        onClick={onToggle}
        className="flex w-full items-start gap-3 p-3.5 text-left transition-colors hover:bg-muted/30"
      >
        <div
          className={cn(
            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
            entry.status === "done_correct"
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
          )}
        >
          {entry.status === "done_correct" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <XCircle className="h-4 w-4" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {pyq ? (
              <>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {pyq.year} · {pyq.questionNumber}
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {pyq.type.toUpperCase()}
                </Badge>
              </>
            ) : null}
            <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", sm.cls)}>
              {sm.label}
            </span>
          </div>
          <p className="mt-1 line-clamp-2 text-sm">
            {pyq?.question ?? entry.questionId}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
            <span>
              Your answer:{" "}
              <span className="font-mono text-rose-600 dark:text-rose-400">
                {entry.chosenAnswer}
              </span>
            </span>
            <span>
              Correct:{" "}
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {entry.correctAnswer}
              </span>
            </span>
            <span>struggled {fmtMs(entry.struggleMs)}</span>
          </div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border bg-muted/20"
          >
            <div className="space-y-3 p-3.5">
              {/* Trap type */}
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Trap type
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TRAP_TYPES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTrapDraft(t.id);
                        onUpdate({ trapType: t.id });
                      }}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-xs transition-all",
                        trapDraft === t.id
                          ? "border-rose-500 bg-rose-500 text-white"
                          : "border-border hover:border-rose-400"
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Missed concept */}
              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Which core concept did you miss?
                </label>
                <Input
                  value={missedDraft}
                  onChange={(e) => setMissedDraft(e.target.value)}
                  onBlur={() => onUpdate({ missedConcept: missedDraft })}
                  placeholder="One line — the specific concept, not the whole chapter"
                />
              </div>

              {/* Examiner trap note */}
              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Examiner trap note (optional)
                </label>
                <Textarea
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  onBlur={() => onUpdate({ examinerTrapNote: noteDraft })}
                  placeholder="What exactly tripped you? The unit flip, the boundary, the 'NOT'…"
                  className="min-h-[50px] text-sm"
                />
              </div>

              {/* Re-solve actions */}
              {entry.status !== "done_correct" ? (
                <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-background p-2.5">
                  <span className="text-xs text-muted-foreground">
                    48h re-solve:
                  </span>
                  <Button
                    size="sm"
                    onClick={() => onResolve(true)}
                    className="gap-1 bg-emerald-600 hover:bg-emerald-700"
                  >
                    <Check className="h-3.5 w-3.5" /> Re-solved correctly
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onResolve(false)}
                    className="gap-1 border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400"
                  >
                    <X className="h-3.5 w-3.5" /> Still wrong
                  </Button>
                  <span className="ml-auto text-[11px] text-muted-foreground">
                    attempt #{entry.reSolveAttempts + 1}
                  </span>
                </div>
              ) : (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 px-3 py-2 text-xs text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-400">
                  Resolved on{" "}
                  {entry.resolvedAt
                    ? new Date(entry.resolvedAt).toLocaleString()
                    : "—"}{" "}
                  · {entry.reSolveAttempts} re-solve attempt
                  {entry.reSolveAttempts !== 1 ? "s" : ""}
                </div>
              )}

              <div className="flex justify-end">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={onRemove}
                  className="gap-1 text-muted-foreground hover:text-rose-500"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove entry
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Card>
  );
}

// ===========================================================================
// FRAMEWORK GUIDE TAB — the explainer from the video
// ===========================================================================
function FrameworkTab() {
  return (
    <div className="space-y-4">
      {/* The illusion callout */}
      <Card className="border-l-4 border-l-amber-500 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold">
              The illusion you're trapped in
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              You read a chapter, the fundamentals feel clear, you solve the
              first 5–10 PYQs easily — so you assume the topic is done. Then in
              the full-syllabus mock, the <em>same</em> topic, the{" "}
              <em>same</em> question type comes back and you're blank. You
              can't even recall the formula you "knew".
            </p>
            <p className="mt-2 text-sm font-medium">
              Why: you weren't solving — you were{" "}
              <span className="text-amber-600 dark:text-amber-400">
                pattern-recognising
              </span>
              . Your brain mapped what you'd just read onto the question. You
              never actually thought for yourself.
            </p>
          </div>
        </div>
      </Card>

      {/* The 3 filters */}
      <Card className="p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Layers3 className="h-4 w-4 text-emerald-500" />
          The 3 filters — every PYQ passes through these
        </h3>
        <div className="mt-3 space-y-3">
          {FILTER_LIST.map((f, i) => (
            <div
              key={f.id}
              className={cn(
                "rounded-lg border p-3.5",
                f.color
              )}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-background/70 text-xs font-bold">
                  {i + 1}
                </span>
                <FilterIcon tag={f.id} className="h-4 w-4" />
                <span className="text-sm font-semibold">{f.label}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed opacity-90">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Execution protocol */}
      <Card className="p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Timer className="h-4 w-4 text-emerald-500" />
          The execution protocol — before every session
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <ProtocolItem
            icon={<BookOpenMini />}
            title="15-min topic brush-up"
            body="Before any solving session, re-read the topic's short notes for 15 minutes. A road-map style revision — not re-learning. This loads the fundamentals into working memory so you can actually think, not pattern-match."
            tone="emerald"
          />
          <ProtocolItem
            icon={<Clock />}
            title="4-min struggle minimum"
            body="Every question gets at least 4 minutes of struggle before you see the solution. No skipping. The struggle is where the learning happens — without it, you're back to pattern recognition."
            tone="amber"
          />
          <ProtocolItem
            icon={<BookLock />}
            title="Error Lock Book"
            body="Every wrong PYQ becomes an entry: what you chose, what was right, which concept you missed, which trap caught you. This isn't a mistake log — it's your personalised examiner-pattern map."
            tone="rose"
          />
          <ProtocolItem
            icon={<RotateCcw />}
            title={`48-hour re-solve rule`}
            body={`After a mistake, the same question is re-scheduled for 48 hours later. If you re-solve it correctly → cleared. If still wrong → the 48h loop repeats until you actually nail it. This moves the concept into long-term memory.`}
            tone="violet"
          />
        </div>
      </Card>

      {/* Quality over quantity + 80/20 */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-emerald-500" />
            <h3 className="text-sm font-semibold">Quality over quantity</h3>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Always. Whether the chapter feels easy, moderate, or brutal —
            initially you spend more time per question, not more questions per
            hour. Drill deep on a few; only switch to quantity mode once a
            topic is mastered.
          </p>
          <div className="mt-3 rounded-lg bg-emerald-50/50 px-3 py-2 text-xs text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400">
            Quality mode: 6 Qs, 4-min struggle enforced, derive ≥1 shift each.
            <br />
            Quantity mode: 14 Qs, lighter struggle — only post-mastery.
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-semibold">The 80/20 of PYQs</h3>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            ~80% of marks come from ~20% of topics. Clear the high-yield 20%
            first with 80% of your effort. Only then chase the rest. If you
            pour time into the long tail before the core, even the cutoff gets
            hard.
          </p>
          <div className="mt-3 rounded-lg bg-amber-50/50 px-3 py-2 text-xs text-amber-700 dark:bg-amber-950/20 dark:text-amber-400">
            See the <strong>22+/25 Cut List</strong> (key{" "}
            <kbd className="rounded bg-background px-1 font-mono">x</kbd>) for
            the kept-vs-cut topic split.
          </div>
        </Card>
      </div>

      {/* Closing callout */}
      <Card className="border-l-4 border-l-emerald-500 p-5">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
          <div>
            <h3 className="text-sm font-semibold">Go and execute the plan</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Watching this framework won't move your score. Pick up paper, pen,
              and start solving — the brush-up timer is right here in the Solve
              tab. With 6 months to GATE 2027, this is what turns "I knew this"
              into "I nailed this".
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ProtocolItem({
  icon,
  title,
  body,
  tone,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  tone: "emerald" | "amber" | "rose" | "violet";
}) {
  const toneClass = {
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    violet: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  }[tone];
  return (
    <div className="rounded-lg border border-border p-3.5">
      <div className="flex items-center gap-2">
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            toneClass
          )}
        >
          {icon}
        </div>
        <h4 className="text-sm font-semibold">{title}</h4>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}

// Small inline icon used only in the framework tab
function BookOpenMini() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </svg>
  );
}
