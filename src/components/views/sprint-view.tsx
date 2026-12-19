"use client";

import * as React from "react";
import { useNotesStore, type SprintRecord } from "@/store/notes-store";
import {
  unifiedQuestionBank,
  isAnswerCorrect,
  calcTotalMarks,
  questionBankStats,
  type UnifiedQuestion,
} from "@/lib/data/question-bank";
import { getTopic } from "@/lib/data";
import { logAnswerEvent, logSprintEvent } from "@/lib/event-log";
import type { SubjectId } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Zap, Clock, Target, TrendingUp, AlertCircle, Play,
  ArrowLeft, ArrowRight, CheckCircle2, XCircle, Lightbulb,
  Trophy, RotateCcw, Timer, Gauge, ListChecks, CalendarCheck, BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type SprintState = "idle" | "active" | "result";
const SPRINT_DURATION = 60 * 60;
const TARGET_QUESTIONS = 40;

/** §8 pacing benchmark — target seconds per question by difficulty */
const BENCHMARK_SEC: Record<string, number> = {
  easy: 45,
  medium: 60,
  hard: 90,
  very_hard: 120,
};

/** Source priority for focus (block) sprints — PYQs first, exam realism */
const SOURCE_PRIORITY: Record<string, number> = {
  pyq: 0,
  example: 1,
  nyq: 2,
  ez_numerical: 3,
  topic_quiz: 4,
  enormous_quiz: 5,
};

const formatLabels: Record<string, string> = { mcq: "MCQ", msq: "MSQ", nat: "NAT", fill_blank: "Fill Blank", true_false: "True/False" };
const formatColors: Record<string, string> = { mcq: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400", msq: "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400", nat: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400", fill_blank: "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400", true_false: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400" };
const sourceConfig: Record<string, { label: string; color: string }> = { pyq: { label: "PYQ", color: "bg-emerald-500 text-white" }, example: { label: "Example", color: "bg-rose-500 text-white" }, nyq: { label: "NYQ", color: "bg-sky-500 text-white" }, enormous_quiz: { label: "Enormous", color: "bg-amber-500 text-white" }, topic_quiz: { label: "Topic", color: "bg-violet-500 text-white" }, ez_numerical: { label: "EZNumerical", color: "bg-violet-500 text-white" } };

function fmtDuration(ms?: number): string {
  if (typeof ms !== "number" || ms < 0) return "—";
  const s = ms / 1000;
  if (s < 60) return `${s.toFixed(s < 10 ? 1 : 0)}s`;
  return `${Math.floor(s / 60)}m ${Math.round(s % 60)}s`;
}

function paceVerdict(avgMs?: number, benchMs?: number): { label: string; tone: string } {
  if (!avgMs || !benchMs) return { label: "Not enough timed answers", tone: "muted" };
  const ratio = avgMs / benchMs;
  if (ratio < 0.6) return { label: "Rushing — you're answering fast; verify you aren't skipping careful reading", tone: "amber" };
  if (ratio <= 1.25) return { label: "On pace — exam speed", tone: "emerald" };
  if (ratio <= 1.6) return { label: "Slightly slow — targeted revision will speed you up", tone: "amber" };
  return { label: "Over time — these topics need timed drills", tone: "rose" };
}

export function SprintView() {
  const recordQuestionEvent = useNotesStore((s) => s.recordQuestionEvent);
  const getBlockedQuestionIds = useNotesStore((s) => s.getBlockedQuestionIds);
  const getWeakConcepts = useNotesStore((s) => s.getWeakConcepts);
  const answerHistory = useNotesStore((s) => s.answerHistory);
  const weakConcepts = useNotesStore((s) => s.weakConcepts);
  const addQuizResult = useNotesStore((s) => s.addQuizResult);
  const addSprintResult = useNotesStore((s) => s.addSprintResult);
  const sprintHistory = useNotesStore((s) => s.sprintHistory);
  const difficultyLevel = useNotesStore((s) => s.difficultyLevel);
  const updateDifficultyLevel = useNotesStore((s) => s.updateDifficultyLevel);
  const dailyGoalQuestions = useNotesStore((s) => s.dailyGoalQuestions);
  const weeklyGoalSprints = useNotesStore((s) => s.weeklyGoalSprints);
  const monthlyGoalMocks = useNotesStore((s) => s.monthlyGoalMocks);
  const activeSprintFocus = useNotesStore((s) => s.activeSprintFocus);
  const clearSprintFocus = useNotesStore((s) => s.clearSprintFocus);
  const recordStudyDay = useNotesStore((s) => s.recordStudyDay);
  const setView = useNotesStore((s) => s.setView);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);

  const [state, setState] = React.useState<SprintState>("idle");
  const [questions, setQuestions] = React.useState<UnifiedQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = React.useState(SPRINT_DURATION);
  const [sprintDuration, setSprintDuration] = React.useState(SPRINT_DURATION);
  const [sprintId, setSprintId] = React.useState("");
  const [sprintLabel, setSprintLabel] = React.useState("Daily Sprint");
  const [sprintMode, setSprintMode] = React.useState<"daily" | "focus">("daily");
  const [startedAt, setStartedAt] = React.useState("");
  const [durations, setDurations] = React.useState<Record<string, number>>({});
  const [lastRecord, setLastRecord] = React.useState<SprintRecord | null>(null);
  const [timedOut, setTimedOut] = React.useState(false);
  const [nowMs, setNowMs] = React.useState(Date.now());

  // §8 timing: when each question was shown (epoch ms) — per-question stopwatch source
  const shownAtRef = React.useRef<Record<string, number>>({});
  const finishedRef = React.useRef(false);

  const answeredCount = Object.keys(answerHistory || {}).length;
  const correctCount = Object.values(answerHistory || {}).filter((a) => a?.correct).length;
  const blockedCount = getBlockedQuestionIds().length;
  const weakCount = Object.values(weakConcepts || {}).filter((w) => w?.wrongCount > 0).length;
  const availableCount = questionBankStats.total - blockedCount;
  const lastSprint = sprintHistory.length > 0 ? sprintHistory[sprintHistory.length - 1] : null;

  // ---- countdown (single interval while active) ----
  React.useEffect(() => {
    if (state !== "active") return;
    const id = setInterval(() => {
      setNowMs(Date.now());
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [state]);

  // ---- auto-finish at 00:00 ----
  const finishRef = React.useRef<(wasTimedOut?: boolean) => void>(() => {});
  React.useEffect(() => {
    if (state === "active" && timeLeft <= 0) finishRef.current(true);
  }, [state, timeLeft]);

  // ---- stamp shownAt whenever a new question is displayed ----
  React.useEffect(() => {
    if (state === "active" && questions[currentIdx]) {
      const qid = questions[currentIdx].id;
      if (!shownAtRef.current[qid]) shownAtRef.current[qid] = Date.now();
    }
  }, [state, currentIdx, questions]);

  const startSprint = () => {
    const focus = activeSprintFocus;
    const target = focus?.questionCount ?? TARGET_QUESTIONS;
    const duration = focus?.durationSec ?? SPRINT_DURATION;

    const blockedIds = new Set(getBlockedQuestionIds());
    const weakTopicIds = getWeakConcepts();

    let selected: UnifiedQuestion[] = [];

    if (focus) {
      // Focus (block) sprint — only these topics, PYQ-first
      let pool = unifiedQuestionBank.filter(
        (q) => focus.topicIds.includes(q.topicId) && !blockedIds.has(q.id)
      );
      if (pool.length < target) {
        // include already-corrected questions if the fresh pool is too small
        pool = unifiedQuestionBank.filter((q) => focus.topicIds.includes(q.topicId));
      }
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      selected = shuffled
        .sort((a, b) => (SOURCE_PRIORITY[a.source] ?? 9) - (SOURCE_PRIORITY[b.source] ?? 9))
        .slice(0, Math.min(target, pool.length));
    } else {
      // Daily adaptive sprint — 50% weak-topic mix, repeat-blocking
      let pool = unifiedQuestionBank.filter((q) => !blockedIds.has(q.id));
      if (pool.length < TARGET_QUESTIONS) pool = unifiedQuestionBank;
      if (weakTopicIds.length > 0) {
        const weakPool = pool.filter((q) => weakTopicIds.includes(q.topicId));
        const otherPool = pool.filter((q) => !weakTopicIds.includes(q.topicId));
        const weakN = Math.min(Math.ceil(TARGET_QUESTIONS * 0.5), weakPool.length);
        selected = [
          ...weakPool.sort(() => Math.random() - 0.5).slice(0, weakN),
          ...otherPool.sort(() => Math.random() - 0.5).slice(0, TARGET_QUESTIONS - weakN),
        ];
      } else {
        selected = [...pool].sort(() => Math.random() - 0.5).slice(0, TARGET_QUESTIONS);
      }
      selected = selected.sort(() => Math.random() - 0.5).slice(0, TARGET_QUESTIONS);
    }

    if (!selected.length) {
      toast.error("No questions available for this focus");
      return;
    }

    setQuestions(selected);
    setCurrentIdx(0);
    setAnswers({});
    setDurations({});
    setSprintDuration(duration);
    setTimeLeft(duration);
    setSprintId(`sprint-${Date.now()}`);
    setSprintLabel(focus ? focus.label : "Daily Sprint");
    setSprintMode(focus ? "focus" : "daily");
    setStartedAt(new Date().toISOString());
    setLastRecord(null);
    setTimedOut(false);
    shownAtRef.current = {};
    finishedRef.current = false;
    setNowMs(Date.now());
    setState("active");
    recordStudyDay();
    if (focus) clearSprintFocus();
    toast.success(
      focus
        ? `${focus.label} — ${selected.length} Q · ${Math.round(duration / 60)} min`
        : `Sprint: ${selected.length} Q · Level ${difficultyLevel}`
    );
  };

  const nextQuestion = () => {
    const q = questions[currentIdx];
    if (!q) return;
    const ans = answers[q.id] || "";
    if (ans) {
      // §8 questionAnswered event — full contract
      const shownAt = shownAtRef.current[q.id] ?? Date.now();
      const durationMs = Math.max(0, Date.now() - shownAt);
      const correct = isAnswerCorrect(q, ans);
      setDurations((d) => ({ ...d, [q.id]: durationMs }));
      const event = {
        questionId: q.id,
        topicId: q.topicId,
        subjectId: q.subjectId as SubjectId | undefined,
        moduleId: q.moduleId,
        source: q.source,
        difficulty: q.difficulty,
        correct,
        chosenAnswer: ans,
        shownAt: new Date(shownAt).toISOString(),
        answeredAt: new Date().toISOString(),
        durationMs,
        timeBoxSec: BENCHMARK_SEC[q.difficulty] ?? 60,
        sprintId,
        marks: q.marks,
      };
      recordQuestionEvent(event);
      logAnswerEvent(event); // durable raw log (fire-and-forget)
    }
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      finishSprint(false);
    }
  };

  const finishSprint = (wasTimedOut = false) => {
    if (state !== "active" || finishedRef.current) return;
    finishedRef.current = true;

    const attemptedQs = questions.filter((q) => answers[q.id]);
    const correctQs = attemptedQs.filter((q) => isAnswerCorrect(q, answers[q.id]));
    const totalMarks = calcTotalMarks(questions);
    const score = correctQs.reduce((s, q) => s + q.marks, 0);
    const pct = totalMarks ? Math.round((score / totalMarks) * 100) : 0;
    const accuracy = attemptedQs.length > 0 ? Math.round((correctQs.length / attemptedQs.length) * 100) : 0;

    // Real per-topic results
    const topicResults: Record<string, { correct: number; total: number }> = {};
    for (const q of attemptedQs) {
      const t = topicResults[q.topicId] ?? { correct: 0, total: 0 };
      t.total += 1;
      if (isAnswerCorrect(q, answers[q.id])) t.correct += 1;
      topicResults[q.topicId] = t;
    }

    // Timing stats (answered questions only)
    const durList = attemptedQs
      .map((q) => durations[q.id])
      .filter((x): x is number => typeof x === "number");
    const avgDurationMs = durList.length
      ? Math.round(durList.reduce((a, b) => a + b, 0) / durList.length)
      : undefined;

    // Dominant subject (sprints interleave chem + micro)
    const chemN = attemptedQs.filter((q) => q.subjectId === "chemistry").length;
    const microN = attemptedQs.filter((q) => q.subjectId === "microbiology").length;
    const dominant: SubjectId = chemN >= microN ? "chemistry" : "microbiology";

    const timeTakenSec = Math.max(0, sprintDuration - timeLeft);
    const finishedAt = new Date().toISOString();

    updateDifficultyLevel(accuracy);
    addQuizResult({
      id: sprintId || `sprint-${Date.now()}`,
      date: finishedAt,
      subjectId: dominant,
      score,
      total: totalMarks,
      pct,
      correct: correctQs.length,
      attempted: attemptedQs.length,
      totalQuestions: questions.length,
      timeTakenSec,
      topicResults,
    });

    const record: SprintRecord = {
      id: sprintId || `sprint-${Date.now()}`,
      label: sprintLabel,
      mode: sprintMode,
      startedAt: startedAt || finishedAt,
      finishedAt,
      questionCount: questions.length,
      attempted: attemptedQs.length,
      correct: correctQs.length,
      score,
      totalMarks,
      pct,
      accuracy,
      timeTakenSec,
      avgDurationMs,
      topicResults,
      durations: { ...durations },
    };
    addSprintResult(record);
    logSprintEvent({
      sprintId: record.id,
      label: record.label,
      mode: record.mode,
      startedAt: record.startedAt,
      finishedAt: record.finishedAt,
      questionCount: record.questionCount,
      attempted: record.attempted,
      correct: record.correct,
      score: record.score,
      totalMarks: record.totalMarks,
      accuracy: record.accuracy,
      timeTakenSec: record.timeTakenSec,
      avgDurationMs: record.avgDurationMs,
    });

    setLastRecord(record);
    setTimedOut(wasTimedOut);
    setState("result");
    if (wasTimedOut) toast.info("Time's up — sprint auto-submitted");
    else toast.success("Sprint complete — report card ready");
  };
  finishRef.current = finishSprint;

  // ================= IDLE =================
  if (state === "idle") {
    const focus = activeSprintFocus;
    const targetN = focus?.questionCount ?? TARGET_QUESTIONS;
    const mins = Math.round((focus?.durationSec ?? SPRINT_DURATION) / 60);
    return (
      <div className="mx-auto w-full max-w-4xl">
        <div className="border-b border-border pb-4 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white"><Zap className="h-5 w-5" /></div>
          <div className="flex-1"><h1 className="text-2xl font-extrabold tracking-tight">Daily Sprint</h1><p className="text-[13px] text-muted-foreground">{focus ? `Focus sprint queued · ${targetN} Q · ${mins} min` : `${TARGET_QUESTIONS} questions · 60 min · Level ${difficultyLevel}/5`}</p></div>
        </div>

        {focus ? (
          <div className="mt-4 rounded-xl border-2 border-dashed border-violet-400/60 bg-violet-50/60 p-4 dark:border-violet-500/40 dark:bg-violet-950/20">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <span className="text-sm font-bold">Focus Sprint — {focus.label}</span>
            </div>
            <p className="mt-1 text-[12px] text-muted-foreground">
              {targetN} questions from {focus.topicIds.length} topics · {mins} minutes · PYQs prioritised. Every question is timed.
            </p>
          </div>
        ) : null}

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-lg border bg-gradient-to-br from-violet-500/10 to-violet-500/5 p-2.5"><Target className="h-4 w-4 text-violet-600" /><div className="text-sm font-extrabold">{dailyGoalQuestions} Q</div><div className="text-[10px] uppercase opacity-70">Daily Goal</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 p-2.5"><Zap className="h-4 w-4 text-emerald-600" /><div className="text-sm font-extrabold">{weeklyGoalSprints} sprints</div><div className="text-[10px] uppercase opacity-70">Weekly Goal</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-amber-500/10 to-amber-500/5 p-2.5"><Trophy className="h-4 w-4 text-amber-600" /><div className="text-sm font-extrabold">{monthlyGoalMocks} mocks</div><div className="text-[10px] uppercase opacity-70">Monthly Goal</div></div>
          <div className="rounded-lg border bg-gradient-to-br from-rose-500/10 to-rose-500/5 p-2.5"><TrendingUp className="h-4 w-4 text-rose-600" /><div className="text-sm font-extrabold">Level {difficultyLevel}/5</div><div className="text-[10px] uppercase opacity-70">Difficulty</div></div>
        </div>
        <Card className="mt-4 overflow-hidden">
          <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 p-6 text-center text-white"><Clock className="mx-auto h-10 w-10" /><h2 className="mt-2 text-xl font-extrabold">{focus ? focus.label : "Today's Sprint"}</h2><p className="text-sm opacity-90">{targetN} questions · {mins} minutes · every question timed</p></div>
          <div className="grid grid-cols-4 gap-3 p-4">
            <div className="text-center"><Target className="mx-auto h-4 w-4 text-emerald-600" /><div className="text-2xl font-extrabold text-emerald-600">{availableCount}</div><div className="text-[10px] uppercase text-muted-foreground">Available</div></div>
            <div className="text-center"><TrendingUp className="mx-auto h-4 w-4 text-sky-600" /><div className="text-2xl font-extrabold text-sky-600">{answeredCount}</div><div className="text-[10px] uppercase text-muted-foreground">Answered</div></div>
            <div className="text-center"><CheckCircle2 className="mx-auto h-4 w-4 text-emerald-600" /><div className="text-2xl font-extrabold text-emerald-600">{correctCount}</div><div className="text-[10px] uppercase text-muted-foreground">Correct</div></div>
            <div className="text-center"><AlertCircle className="mx-auto h-4 w-4 text-rose-600" /><div className="text-2xl font-extrabold text-rose-600">{weakCount}</div><div className="text-[10px] uppercase text-muted-foreground">Weak</div></div>
          </div>
          {lastSprint ? (
            <div className="flex items-center gap-2 border-t border-border bg-muted/20 px-4 py-2.5 text-[11px] text-muted-foreground">
              <CalendarCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span className="font-semibold text-foreground">Last sprint:</span>
              <span>{lastSprint.label} · {lastSprint.correct}/{lastSprint.attempted} correct ({lastSprint.accuracy}%)</span>
              {lastSprint.avgDurationMs ? <span className="ml-auto">avg {fmtDuration(lastSprint.avgDurationMs)}/Q</span> : null}
            </div>
          ) : null}
        </Card>
        <div className="mt-4 flex gap-2">
          <Button onClick={startSprint} size="lg" className="flex-1 gap-2"><Play className="h-5 w-5" />{focus ? `Start Focus Sprint — ${targetN} Q · ${mins} min` : `Start Sprint — ${TARGET_QUESTIONS} Q · 60 min`}</Button>
          {focus ? (
            <Button variant="outline" size="lg" onClick={() => clearSprintFocus()}>Regular sprint instead</Button>
          ) : null}
        </div>
      </div>
    );
  }

  // ================= ACTIVE =================
  if (state === "active" && questions[currentIdx]) {
    const q = questions[currentIdx];
    const mins = Math.floor(timeLeft / 60); const secs = timeLeft % 60;
    const bench = (BENCHMARK_SEC[q.difficulty] ?? 60) * 1000;
    const qElapsed = nowMs - (shownAtRef.current[q.id] ?? nowMs);
    const overPace = qElapsed > bench;
    return (
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <Button variant="ghost" size="sm" onClick={() => setState("idle")}><ArrowLeft className="h-4 w-4" />Exit</Button>
          <div className="flex-1"><div className="text-[12px] font-bold">Q{currentIdx + 1} of {questions.length}{sprintMode === "focus" ? <span className="ml-1.5 text-violet-600 dark:text-violet-400">· {sprintLabel}</span> : null}</div></div>
          <Badge variant="outline" className={cn("gap-1 text-[11px] tabular-nums", overPace && "border-amber-500/60 text-amber-600 dark:text-amber-400")}>
            <Gauge className="h-3 w-3" />{Math.floor(qElapsed / 1000)}s{overPace ? " · over pace" : ""}
          </Badge>
          <Badge className={cn("gap-1 text-sm", timeLeft < 300 ? "bg-rose-500 animate-pulse" : "bg-violet-500")}><Timer className="h-3.5 w-3.5" />{mins}:{String(secs).padStart(2, "0")}</Badge>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }} /></div>
        <Card className="mt-4 overflow-hidden">
          <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 px-4 py-2.5">
            <span className={cn("rounded-md px-2 py-0.5 text-[10px] font-bold", sourceConfig[q.source]?.color || "bg-muted")}>{sourceConfig[q.source]?.label || q.source}</span>
            <Badge className={cn("h-5 text-[10px] font-bold", formatColors[q.format])}>{formatLabels[q.format]}</Badge>
            <Badge variant="outline" className="h-5 text-[10px]">{q.marks}m</Badge>
            {q.difficulty ? <Badge variant="outline" className="h-5 text-[10px] capitalize">{q.difficulty.replace("_", " ")}</Badge> : null}
            <span className="ml-auto text-[10px] text-muted-foreground">target ≤ {BENCHMARK_SEC[q.difficulty] ?? 60}s</span>
          </div>
          <div className="p-4">
            <p className="text-[14px] leading-relaxed">{q.question}</p>
            {q.format === "nat" ? (
              <input type="text" value={answers[q.id] || ""} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter") nextQuestion(); }} placeholder="Enter answer (Enter for next)..." className="mt-3 h-10 w-full rounded-lg border-2 border-border bg-background px-3 font-mono text-sm focus:border-violet-500 focus:outline-none" />
            ) : q.options ? (
              <div className="mt-3 space-y-2">{q.options.map((opt, i) => {
                const letter = opt.trim().startsWith("(") ? opt.trim().slice(1, 2) : String.fromCharCode(65 + i);
                const isSelected = (answers[q.id] || "").includes(`(${letter})`);
                return <button key={i} onClick={() => { setAnswers({ ...answers, [q.id]: q.format === "msq" || q.format === "true_false" ? (isSelected ? (answers[q.id] || "").replace(`(${letter})`, "").trim() : (answers[q.id] ? answers[q.id] + ", " : "") + `(${letter})`) : `(${letter})` }); }} className={cn("flex w-full items-start gap-2.5 rounded-lg border-2 p-2.5 text-left text-[13px] transition-all", isSelected ? "border-violet-500 bg-violet-50 dark:bg-violet-950/20" : "border-border hover:border-violet-300")}><span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold", isSelected ? "bg-violet-500 text-white" : "bg-muted")}>{letter}</span><span className="flex-1">{opt}</span></button>;
              })}</div>
            ) : null}
          </div>
          <div className="flex items-center gap-2 border-t border-border bg-muted/20 px-4 py-2.5">
            <Button variant="ghost" size="sm" onClick={nextQuestion} className="text-xs">Skip</Button>
            <Button variant="default" size="sm" onClick={nextQuestion} className="ml-auto gap-1 text-xs">{currentIdx === questions.length - 1 ? "Submit & Finish" : "Next →"}{currentIdx !== questions.length - 1 ? <ArrowRight className="h-3.5 w-3.5" /> : null}</Button>
          </div>
        </Card>
      </div>
    );
  }

  // ================= RESULT — REPORT CARD =================
  if (state === "result" && lastRecord) {
    const rec = lastRecord;
    const attemptedQs = questions.filter((q) => answers[q.id]);
    // Benchmark pace over attempted questions
    const benchAvgMs = attemptedQs.length
      ? (attemptedQs.reduce((s, q) => s + (BENCHMARK_SEC[q.difficulty] ?? 60), 0) / attemptedQs.length) * 1000
      : 0;
    const pace = paceVerdict(rec.avgDurationMs, benchAvgMs || undefined);
    const paceTone: Record<string, string> = {
      emerald: "border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400",
      amber: "border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400",
      rose: "border-rose-500/40 bg-rose-50/70 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400",
      muted: "border-border bg-muted/40 text-muted-foreground",
    };
    // Per-topic rows
    const topicRows = Object.entries(rec.topicResults).map(([tid, t]) => {
      const topic = getTopic(tid);
      const tDurs = attemptedQs.filter((q) => q.topicId === tid).map((q) => durations[q.id]).filter((x): x is number => typeof x === "number");
      const tAvg = tDurs.length ? tDurs.reduce((a, b) => a + b, 0) / tDurs.length : undefined;
      const acc = t.total ? Math.round((t.correct / t.total) * 100) : 0;
      return { tid, title: topic?.title ?? tid, n: t.total, correct: t.correct, acc, avg: tAvg };
    }).sort((a, b) => a.acc - b.acc);
    // Slowest answered questions
    const slowest = attemptedQs
      .map((q) => ({ q, ms: durations[q.id] ?? 0, correct: isAnswerCorrect(q, answers[q.id]) }))
      .sort((a, b) => b.ms - a.ms)
      .slice(0, 3);
    const weakest = topicRows.length > 1 ? topicRows[0] : null;

    return (
      <div className="mx-auto w-full max-w-3xl">
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 p-6 text-center text-white">
            <Trophy className="mx-auto h-12 w-12" />
            <h2 className="mt-2 text-2xl font-extrabold">{timedOut ? "Time's Up — Sprint Submitted" : "Sprint Complete!"}</h2>
            <p className="text-sm opacity-90">{rec.label} · {rec.score}/{rec.totalMarks} marks ({rec.pct}%) · {rec.correct}/{rec.attempted} correct</p>
          </div>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
            <div className="rounded-lg border bg-muted/30 p-2.5 text-center">
              <div className={cn("text-xl font-extrabold", rec.accuracy >= 70 ? "text-emerald-600" : rec.accuracy >= 50 ? "text-amber-600" : "text-rose-600")}>{rec.accuracy}%</div>
              <div className="text-[9px] uppercase text-muted-foreground">Accuracy</div>
            </div>
            <div className="rounded-lg border bg-muted/30 p-2.5 text-center">
              <div className="text-xl font-extrabold">{rec.attempted}/{rec.questionCount}</div>
              <div className="text-[9px] uppercase text-muted-foreground">Attempted</div>
            </div>
            <div className="rounded-lg border bg-muted/30 p-2.5 text-center">
              <div className="text-xl font-extrabold">{fmtDuration(rec.avgDurationMs)}</div>
              <div className="text-[9px] uppercase text-muted-foreground">Avg time / Q</div>
            </div>
            <div className="rounded-lg border bg-muted/30 p-2.5 text-center">
              <div className="text-xl font-extrabold">{Math.floor(rec.timeTakenSec / 60)}m {rec.timeTakenSec % 60}s</div>
              <div className="text-[9px] uppercase text-muted-foreground">Time taken</div>
            </div>
          </div>

          {/* Pace verdict */}
          <div className={cn("mx-4 mb-4 flex items-center gap-2 rounded-lg border p-2.5 text-[12px] font-semibold", paceTone[pace.tone])}>
            <Gauge className="h-4 w-4 shrink-0" />
            <span>Pace: {pace.label}{rec.avgDurationMs && benchAvgMs ? <span className="font-normal opacity-80"> — you: {fmtDuration(rec.avgDurationMs)}/Q vs target {fmtDuration(benchAvgMs)}/Q</span> : null}</span>
          </div>

          {/* Per-topic breakdown */}
          {topicRows.length > 0 ? (
            <div className="border-t border-border p-4">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                <ListChecks className="h-3.5 w-3.5" /> Topic breakdown
              </div>
              <div className="space-y-1.5">
                {topicRows.map((t) => (
                  <button key={t.tid} onClick={() => setActiveTopic(t.tid)} className="flex w-full items-center gap-2 rounded-lg border border-border px-2.5 py-1.5 text-left text-[12px] transition-colors hover:border-violet-400/60 hover:bg-violet-50/40 dark:hover:bg-violet-950/10">
                    <span className={cn("h-2 w-2 shrink-0 rounded-full", t.acc >= 70 ? "bg-emerald-500" : t.acc >= 40 ? "bg-amber-500" : "bg-rose-500")} />
                    <span className="min-w-0 flex-1 truncate font-semibold">{t.title}</span>
                    <span className="tabular-nums text-muted-foreground">{t.correct}/{t.n}</span>
                    <span className={cn("w-9 text-right font-bold tabular-nums", t.acc >= 70 ? "text-emerald-600" : t.acc >= 40 ? "text-amber-600" : "text-rose-600")}>{t.acc}%</span>
                    <span className="w-14 text-right tabular-nums text-muted-foreground">{t.avg ? fmtDuration(t.avg) : "—"}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Slowest questions */}
          {slowest.length > 0 ? (
            <div className="border-t border-border p-4">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> Where your time went
              </div>
              <div className="space-y-1.5">
                {slowest.map(({ q, ms, correct }) => (
                  <div key={q.id} className="flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5 text-[12px]">
                    <span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white", correct ? "bg-emerald-500" : "bg-rose-500")}>{correct ? "✓" : "✗"}</span>
                    <span className="min-w-0 flex-1 truncate">{q.question}</span>
                    <span className="shrink-0 font-bold tabular-nums text-amber-600">{fmtDuration(ms)}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Tonight's action */}
          {weakest && weakest.acc < 70 ? (
            <div className="mx-4 mb-4 rounded-lg border border-rose-400/40 bg-rose-50/70 p-3 dark:bg-rose-950/20">
              <div className="text-[11px] font-bold uppercase tracking-wide text-rose-700 dark:text-rose-400">Tonight&apos;s fix</div>
              <p className="mt-0.5 text-[12.5px] text-foreground/85">
                Weakest: <strong>{weakest.title}</strong> ({weakest.acc}%). Read the short notes + formulas, then re-attempt wrong questions tomorrow.
              </p>
              <Button size="sm" variant="outline" className="mt-2 h-7 gap-1 text-[11px]" onClick={() => setActiveTopic(weakest.tid)}>
                <BookOpen className="h-3 w-3" /> Open {weakest.title}
              </Button>
            </div>
          ) : null}

          <div className="flex gap-2 border-t border-border p-4">
            <Button variant="outline" size="sm" onClick={() => setState("idle")} className="gap-1"><RotateCcw className="h-3.5 w-3.5" />New Sprint</Button>
            <Button size="sm" onClick={() => setView("dashboard")} className="gap-1"><ArrowRight className="h-3.5 w-3.5" />Dashboard</Button>
          </div>
        </Card>
        <div className="mt-4 space-y-3">
          <h3 className="text-sm font-bold text-muted-foreground">Review — All Questions with Explanations</h3>
          {questions.map((q, i) => {
            const userAns = answers[q.id] || "(skipped)"; const correctQ = isAnswerCorrect(q, userAns);
            const dur = durations[q.id];
            return <Card key={q.id} className={cn("overflow-hidden", correctQ ? "border-emerald-500/40" : "border-rose-500/40")}>
              <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-3 py-2">
                <span className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white", correctQ ? "bg-emerald-500" : "bg-rose-500")}>{correctQ ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}</span>
                <span className="text-[10px] font-bold">Q{i + 1}</span>
                <span className={cn("rounded px-1.5 py-0.5 text-[8px] font-bold", sourceConfig[q.source]?.color || "bg-muted")}>{sourceConfig[q.source]?.label || q.source}</span>
                {typeof dur === "number" ? <Badge variant="outline" className="h-4 px-1 text-[8px] tabular-nums">{fmtDuration(dur)}</Badge> : null}
                <span className={cn("ml-auto rounded px-1.5 py-0.5 text-[8px] font-bold", correctQ ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700")}>{correctQ ? "CORRECT" : "WRONG"}</span>
              </div>
              <div className="p-3">
                <p className="text-[13px] leading-relaxed">{q.question}</p>
                {q.options ? <div className="mt-2 space-y-1">{q.options.map((opt, oi) => {
                  const letter = opt.trim().startsWith("(") ? opt.trim().slice(1, 2) : String.fromCharCode(65 + oi);
                  const isCorrect = q.correctAnswer.includes(`(${letter})`); const isUser = userAns.includes(`(${letter})`);
                  return <div key={oi} className={cn("flex items-center gap-2 rounded-md border px-2 py-1 text-[12px]", isCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20" : isUser && !isCorrect ? "border-rose-500 bg-rose-50 dark:bg-rose-950/20" : "border-border")}><span className={cn("flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold", isCorrect ? "bg-emerald-500 text-white" : isUser ? "bg-rose-500 text-white" : "bg-muted")}>{isCorrect ? "✓" : isUser ? "✗" : letter}</span><span className="flex-1">{opt}</span></div>;
                })}</div> : null}
                <div className="mt-2 flex flex-wrap gap-2 text-[11px]"><span className="rounded bg-rose-50 px-2 py-0.5 font-mono text-rose-700 dark:bg-rose-950/30 dark:text-rose-400">Your: {userAns}</span><span className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">Correct: {q.correctAnswer}</span></div>
                <div className="mt-2 rounded-lg border border-sky-300/50 bg-sky-50/60 p-2.5 dark:border-sky-800/40 dark:bg-sky-950/20"><div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400"><Lightbulb className="h-3 w-3" />Explanation</div><p className="mt-1 text-[11.5px] leading-relaxed text-foreground/85">{q.explanation}</p>{q.formula ? <div className="mt-1 rounded bg-violet-50/60 px-2 py-0.5 dark:bg-violet-950/20"><code className="font-mono text-[10px]">{q.formula}</code></div> : null}</div>
              </div>
            </Card>;
          })}
        </div>
      </div>
    );
  }
  return null;
}
