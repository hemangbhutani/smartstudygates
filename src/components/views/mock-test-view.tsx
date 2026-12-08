"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { unifiedQuestionBank, isAnswerCorrect, type UnifiedQuestion } from "@/lib/data/question-bank";
import { checkpointMocks, getMock, getBlock } from "@/lib/data/learning-blocks";
import { isMockUnlocked } from "@/lib/adaptive-engine";
import { getTopicMeta } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { GatePalette, MobilePaletteToggle, type PaletteStateFn } from "@/components/study/gate-palette";
import {
  Trophy, Timer, ArrowLeft, ArrowRight, CheckCircle2, XCircle,
  RotateCcw, FileText, MinusCircle, Target, TrendingUp, AlertTriangle, Flag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type MockState = "select" | "active" | "result";

const formatLabels: Record<string, string> = { mcq: "MCQ", msq: "MSQ", nat: "NAT", fill_blank: "Fill Blank", true_false: "True/False" };

/** Build a mock paper: scope-filtered, PYQ-prioritized, marks-distributed */
function buildMockPaper(mock: { scopeTopicIds: string[]; questionCount: number }): UnifiedQuestion[] {
  const inScope = mock.scopeTopicIds.length > 0
    ? unifiedQuestionBank.filter((q) => mock.scopeTopicIds.includes(q.topicId))
    : [...unifiedQuestionBank];
  // Prioritize PYQs, then examples, then the rest
  const byPriority = (q: UnifiedQuestion) => (q.source === "pyq" ? 0 : q.source === "example" || q.source === "nyq" ? 1 : 2);
  const sorted = [...inScope].sort((a, b) => byPriority(a) - byPriority(b));
  const shuffled = sorted.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, mock.questionCount);
}

/** GATE scoring: +1/-1/3 for 1-mark, +2/-2/3 for 2-mark; MSQ no partial; NAT no negative */
function scoreMock(questions: UnifiedQuestion[], answers: Record<string, string>) {
  let score = 0;
  let total = 0;
  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  const topicResults: Record<string, { correct: number; total: number }> = {};
  for (const q of questions) {
    total += q.marks;
    const ans = answers[q.id];
    const tr = topicResults[q.topicId] || { correct: 0, total: 0 };
    if (!ans) {
      skipped += 1;
      tr.total += 1;
      topicResults[q.topicId] = tr;
      continue;
    }
    if (isAnswerCorrect(q, ans)) {
      score += q.marks;
      correct += 1;
      tr.correct += 1;
    } else {
      // Negative marking only for MCQ (GATE rule); MSQ/NAT no negative
      if (q.format === "mcq") score -= q.marks / 3;
      wrong += 1;
    }
    tr.total += 1;
    topicResults[q.topicId] = tr;
  }
  const pct = total > 0 ? Math.round((Math.max(0, score) / total) * 100) : 0;
  return { score: Math.round(score * 100) / 100, total, pct, correct, wrong, skipped, topicResults };
}

export function MockTestView() {
  const journey = useNotesStore((s) => s.journey);
  const applyJourneyMockResult = useNotesStore((s) => s.applyJourneyMockResult);
  const setView = useNotesStore((s) => s.setView);

  const [state, setState] = React.useState<MockState>("select");
  const [activeMockId, setActiveMockId] = React.useState<string | null>(null);
  const [questions, setQuestions] = React.useState<UnifiedQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [visited, setVisited] = React.useState<Record<string, boolean>>({});
  const [marked, setMarked] = React.useState<Record<string, boolean>>({});
  const [timeLeft, setTimeLeft] = React.useState(0);
  const [result, setResult] = React.useState<(ReturnType<typeof scoreMock> & { mockId: string }) | null>(null);

  const activeMock = activeMockId ? getMock(activeMockId) : null;
  const mocksDone = Object.keys(journey.mocksDone || {}).length;

  // GATE behaviour: displayed question = VISITED
  const curQ = questions[currentIdx];
  React.useEffect(() => {
    if (state !== "active" || !curQ) return;
    setVisited((v) => (v[curQ.id] ? v : { ...v, [curQ.id]: true }));
  }, [curQ, state]);

  React.useEffect(() => {
    if (state !== "active" || timeLeft <= 0) return;
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [state, timeLeft]);

  const startMock = (mockId: string) => {
    const mock = getMock(mockId);
    if (!mock) return;
    const paper = buildMockPaper(mock);
    if (!paper.length) { toast.error("No questions available for this mock"); return; }
    setQuestions(paper); setCurrentIdx(0); setAnswers({}); setVisited({}); setMarked({});
    setTimeLeft(mock.durationSec); setActiveMockId(mockId); setResult(null); setState("active");
    toast.success(`${mock.title} — ${mock.questionCount} Q · ${Math.round(mock.durationSec / 60)} min. GATE rules: MCQ wrong = −1/3 (1-mark) / −2/3 (2-mark).`);
  };

  const submitMock = () => {
    if (!activeMock) return;
    const r = scoreMock(questions, answers);
    setResult({ ...r, mockId: activeMock.id });
    if (journey.started) {
      applyJourneyMockResult(activeMock.id, r.pct);
      // surface the engine's decision (advance / retry)
      const fresh = useNotesStore.getState().journey.decisionLog.slice(-2);
      for (const d of fresh) {
        toast.info(d.title, { description: d.reason.slice(0, 140), duration: 6000 });
      }
    }
    setState("result");
    if (r.pct >= activeMock.passPct) toast.success(`PASSED ${activeMock.title} — ${r.pct}% (≥ ${activeMock.passPct}%)`);
    else toast.error(`${r.pct}% — below pass mark ${activeMock.passPct}%. Repair weak topics, then retake.`);
  };

  React.useEffect(() => {
    if (state === "active" && timeLeft <= 0) {
      toast.error("Time up! Auto-submitting…");
      submitMock();
    }
  }, [timeLeft, state]);

  // ---------- SELECT ----------
  if (state === "select") {
    return (
      <div className="mx-auto w-full max-w-4xl">
        <div className="border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white"><Trophy className="h-5 w-5" /></div>
            <div className="flex-1">
              <h1 className="text-2xl font-extrabold tracking-tight">Mock Tests</h1>
              <p className="text-[13px] text-muted-foreground">4 GATE-style timed mocks · negative marking · {mocksDone}/4 completed</p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {checkpointMocks.map((m) => {
            const done = journey.mocksDone?.[m.id];
            const passed = done && done.pct >= m.passPct;
            const unlocked = journey.started && isMockUnlocked(journey, m.id);
            const anchor = getBlock(m.anchorBlockId);
            return (
              <Card key={m.id} className={cn("overflow-hidden", passed ? "border-emerald-500/50" : done ? "border-amber-500/50" : "border-border")}>
                <div className={cn("p-4", passed ? "bg-gradient-to-br from-emerald-500/10 to-transparent" : done ? "bg-gradient-to-br from-amber-500/10 to-transparent" : "bg-gradient-to-br from-violet-500/10 to-transparent")}>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] font-bold">Checkpoint · {anchor?.title}</Badge>
                    {passed ? (
                      <Badge className="gap-1 bg-emerald-500 text-[10px] text-white"><CheckCircle2 className="h-3 w-3" />PASSED {done.pct}%</Badge>
                    ) : done ? (
                      <Badge className="gap-1 bg-amber-500 text-[10px] text-white"><AlertTriangle className="h-3 w-3" />{done.pct}% · retake</Badge>
                    ) : null}
                  </div>
                  <h3 className="mt-2 text-[15px] font-extrabold">{m.title}</h3>
                  <p className="mt-0.5 text-[11.5px] text-muted-foreground">{m.scopeLabel}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-foreground/75">{m.description}</p>
                  <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                    <div><FileText className="mx-auto h-3.5 w-3.5 text-violet-600" /><div className="text-sm font-extrabold">{m.questionCount}</div><div className="text-[9px] uppercase text-muted-foreground">Qs</div></div>
                    <div><Timer className="mx-auto h-3.5 w-3.5 text-sky-600" /><div className="text-sm font-extrabold">{Math.round(m.durationSec / 60)}m</div><div className="text-[9px] uppercase text-muted-foreground">Time</div></div>
                    <div><Target className="mx-auto h-3.5 w-3.5 text-emerald-600" /><div className="text-sm font-extrabold">{m.passPct}%</div><div className="text-[9px] uppercase text-muted-foreground">Pass</div></div>
                    <div><MinusCircle className="mx-auto h-3.5 w-3.5 text-rose-600" /><div className="text-sm font-extrabold">−1/3</div><div className="text-[9px] uppercase text-muted-foreground">MCQ</div></div>
                  </div>
                  <Button size="sm" className="mt-3 w-full gap-1" variant={done ? "outline" : "default"} disabled={!unlocked} onClick={() => startMock(m.id)}>
                    <RotateCcw className="h-3.5 w-3.5" />{done ? "Retake Mock" : "Start Mock"}
                  </Button>
                  {!unlocked && !done && <p className="mt-1.5 text-center text-[10px] text-muted-foreground">Unlocks when every core topic of “{anchor?.title}” is attempted (≥3 Q each) — performance-gated, not date-gated</p>}
                </div>
              </Card>
            );
          })}
        </div>

        {!journey.started && (
          <Card className="mt-4 border-amber-300/60 bg-amber-50/50 p-4 dark:border-amber-800/40 dark:bg-amber-950/20">
            <p className="text-[13px]">Mocks are checkpoints of the adaptive journey — start the journey to unlock them in sequence.</p>
            <Button size="sm" className="mt-2" onClick={() => setView("journey")}>Open My Journey</Button>
          </Card>
        )}
      </div>
    );
  }

  // ---------- ACTIVE ----------
  if (state === "active" && activeMock && questions[currentIdx]) {
    const q = questions[currentIdx];
    const mins = Math.floor(timeLeft / 60); const secs = timeLeft % 60;
    const answeredCount = questions.filter((qq) => answers[qq.id]).length;
    const paletteState: PaletteStateFn = (i) => {
      const qq = questions[i];
      return {
        visited: Boolean(visited[qq.id]),
        answered: Boolean(answers[qq.id]),
        marked: Boolean(marked[qq.id]),
      };
    };
    return (
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <Button variant="ghost" size="sm" onClick={() => { setState("select"); toast.info("Mock exited — attempt not recorded"); }}><ArrowLeft className="h-4 w-4" />Exit</Button>
          <div className="flex-1 text-center">
            <div className="text-[12px] font-bold">{activeMock.title}</div>
            <div className="text-[10px] text-muted-foreground">Q{currentIdx + 1}/{questions.length} · {answeredCount} answered · {questions.length - answeredCount} left</div>
          </div>
          <Badge className={cn("gap-1 text-sm", timeLeft < 300 ? "bg-rose-500 animate-pulse" : "bg-amber-500")}><Timer className="h-3.5 w-3.5" />{mins}:{String(secs).padStart(2, "0")}</Badge>
        </div>
        <Progress value={((currentIdx + 1) / questions.length) * 100} className="mt-2 h-1.5" />
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_minmax(230px,260px)]">
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 px-4 py-2.5">
            <Badge variant="outline" className="h-5 text-[10px] font-bold">{formatLabels[q.format] || q.format}</Badge>
            <Badge variant="outline" className="h-5 text-[10px] font-bold">{q.marks} mark{q.marks > 1 ? "s" : ""}</Badge>
            {q.format === "mcq" && <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[9px] font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-400">wrong = −{q.marks}/3</span>}
            {q.source === "pyq" && <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[9px] font-bold text-white">PYQ{q.year ? ` ${q.year}` : ""}</span>}
          </div>
          <div className="p-4">
            <p className="text-[14px] leading-relaxed">{q.question}</p>
            {q.format === "nat" ? (
              <input type="text" value={answers[q.id] || ""} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter") { if (currentIdx < questions.length - 1) { setCurrentIdx(currentIdx + 1); } else submitMock(); } }} placeholder="Numerical answer…" className="mt-3 h-10 w-full rounded-lg border-2 border-border bg-background px-3 font-mono text-sm focus:border-amber-500 focus:outline-none" />
            ) : q.options ? (
              <div className="mt-3 space-y-2">{q.options.map((opt, i) => {
                const letter = opt.trim().startsWith("(") ? opt.trim().slice(1, 2) : String.fromCharCode(65 + i);
                const isSelected = (answers[q.id] || "").includes(`(${letter})`);
                return <button key={i} onClick={() => { setAnswers({ ...answers, [q.id]: q.format === "msq" ? (isSelected ? (answers[q.id] || "").replace(`(${letter})`, "").trim() : (answers[q.id] ? answers[q.id] + ", " : "") + `(${letter})`) : `(${letter})` }); }} className={cn("flex w-full items-start gap-2.5 rounded-lg border-2 p-2.5 text-left text-[13px] transition-all", isSelected ? "border-amber-500 bg-amber-50 dark:bg-amber-950/20" : "border-border hover:border-amber-300")}><span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold", isSelected ? "bg-amber-500 text-white" : "bg-muted")}>{letter}</span><span className="flex-1">{opt}</span></button>;
              })}</div>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-border bg-muted/20 px-4 py-2.5">
            <Button variant="ghost" size="sm" onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))} disabled={currentIdx === 0}>← Prev</Button>
            <Button variant="ghost" size="sm" onClick={() => { if (currentIdx < questions.length - 1) setCurrentIdx(currentIdx + 1); }}>Skip</Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMarked((m) => ({ ...m, [q.id]: !m[q.id] }))}
              className={cn("gap-1 border-purple-500/60 text-purple-700 hover:bg-purple-500/10 dark:text-purple-400", marked[q.id] && "bg-purple-500/15")}
              aria-pressed={Boolean(marked[q.id])}
            >
              <Flag className="h-3.5 w-3.5" /> {marked[q.id] ? "Unmark" : "Mark for Review"}
            </Button>
            {currentIdx === questions.length - 1 ? (
              <Button size="sm" className="ml-auto gap-1 bg-amber-600 hover:bg-amber-700" onClick={submitMock}><CheckCircle2 className="h-3.5 w-3.5" />Submit Mock</Button>
            ) : (
              <Button size="sm" className="ml-auto gap-1" onClick={() => setCurrentIdx(currentIdx + 1)}>Next <ArrowRight className="h-3.5 w-3.5" /></Button>
            )}
          </div>
        </Card>
        {/* mobile palette — collapsible GATE panel */}
        <MobilePaletteToggle>
          <GatePalette
            count={questions.length}
            current={currentIdx}
            state={paletteState}
            onSelect={setCurrentIdx}
            timeLeft={timeLeft}
            timerCritical={timeLeft < 300}
            submitSlot={
              <Button size="sm" className="w-full gap-1 bg-amber-600 hover:bg-amber-700" onClick={submitMock}>
                <CheckCircle2 className="h-3.5 w-3.5" /> Submit Mock
              </Button>
            }
          />
        </MobilePaletteToggle>
        {/* ---------- right column · GATE palette (desktop) ---------- */}
        <GatePalette
          className="hidden lg:flex"
          count={questions.length}
          current={currentIdx}
          state={paletteState}
          onSelect={setCurrentIdx}
          timeLeft={timeLeft}
          timerCritical={timeLeft < 300}
          submitSlot={
            <Button size="sm" className="w-full gap-1 bg-amber-600 hover:bg-amber-700" onClick={submitMock}>
              <CheckCircle2 className="h-3.5 w-3.5" /> Submit Mock
            </Button>
          }
        />
        </div>
      </div>
    );
  }

  // ---------- RESULT ----------
  if (state === "result" && result && activeMock) {
    const passed = result.pct >= activeMock.passPct;
    const weakTopics = Object.entries(result.topicResults)
      .filter(([_, tr]) => tr.correct < tr.total)
      .sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total))
      .slice(0, 6);
    return (
      <div className="mx-auto w-full max-w-3xl">
        <Card className="overflow-hidden">
          <div className={cn("p-6 text-center text-white", passed ? "bg-gradient-to-br from-emerald-500 to-teal-600" : "bg-gradient-to-br from-rose-500 to-red-600")}>
            <Trophy className="mx-auto h-12 w-12" />
            <h2 className="mt-2 text-2xl font-extrabold">{passed ? "PASSED!" : "Below Pass Mark"}</h2>
            <p className="mt-1 text-sm opacity-90">{activeMock.title}</p>
            <p className="mt-3 text-3xl font-extrabold">{result.score}/{result.total} ({result.pct}%)</p>
            <p className="mt-1 text-xs opacity-90">Pass mark: {activeMock.passPct}% · Negative marking applied</p>
          </div>
          <div className="grid grid-cols-4 gap-3 border-t border-border p-4 text-center">
            <div><CheckCircle2 className="mx-auto h-4 w-4 text-emerald-600" /><div className="text-xl font-extrabold text-emerald-600">{result.correct}</div><div className="text-[10px] uppercase text-muted-foreground">Correct</div></div>
            <div><XCircle className="mx-auto h-4 w-4 text-rose-600" /><div className="text-xl font-extrabold text-rose-600">{result.wrong}</div><div className="text-[10px] uppercase text-muted-foreground">Wrong</div></div>
            <div><MinusCircle className="mx-auto h-4 w-4 text-slate-500" /><div className="text-xl font-extrabold text-slate-500">{result.skipped}</div><div className="text-[10px] uppercase text-muted-foreground">Skipped</div></div>
            <div><TrendingUp className="mx-auto h-4 w-4 text-violet-600" /><div className="text-xl font-extrabold text-violet-600">{result.correct + result.wrong > 0 ? Math.round((result.correct / (result.correct + result.wrong)) * 100) : 0}%</div><div className="text-[10px] uppercase text-muted-foreground">Accuracy</div></div>
          </div>
        </Card>

        {weakTopics.length > 0 && (
          <Card className="mt-4 p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-bold"><AlertTriangle className="h-4 w-4 text-amber-500" />Repair these topics before the next mock</h3>
            <div className="mt-2 space-y-1.5">
              {weakTopics.map(([topicId, tr]) => (
                <div key={topicId} className="flex items-center justify-between rounded-lg border border-border px-2.5 py-1.5">
                  <span className="text-[11px] font-semibold">{getTopicMeta(topicId)?.title ?? topicId}</span>
                  <span className="text-[11px] font-bold text-rose-600">{tr.correct}/{tr.total} correct</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">Your next sprints auto-target these weak topics — the journey engine raises their question share until they recover.</p>
          </Card>
        )}

        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setState("select")} className="gap-1"><RotateCcw className="h-3.5 w-3.5" />All Mocks</Button>
          <Button size="sm" className="ml-auto gap-1" onClick={() => setView("journey")}>Back to Journey →</Button>
        </div>
      </div>
    );
  }
  return null;
}
