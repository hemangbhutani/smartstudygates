"use client";

// ============================================================
// QUIZ RUNNER — shared timed engine for practice sets and the
// GATE-format topic test. Question palette, per-question pace
// tracking, NAT tolerance marking, auto-submit on timeout.
// ============================================================

import * as React from "react";
import type { GQuestion } from "@/lib/data/gate-es/types";
import { FigureRenderer } from "@/components/study/figure-renderer";
import { GatePalette, MobilePaletteToggle, type PaletteStateFn } from "@/components/study/gate-palette";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Clock, Flag, CheckCircle2, XCircle, ChevronLeft, ChevronRight, Trash2, Save } from "lucide-react";

export interface QuizAttempt {
  questionId: string;
  chosen: number | null; // option index
  chosenText?: string; // NAT input
  correct: boolean;
  secTaken: number;
}

export interface QuizResult {
  correct: number;
  total: number;
  score: number;
  maxScore: number;
  timeSec: number;
  attempts: QuizAttempt[];
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function isCorrect(q: GQuestion, chosenIdx: number | null, natText: string | undefined): boolean {
  if (q.options.length === 0) {
    if (!natText || natText.trim() === "") return false;
    const target = parseFloat(String(q.answer));
    const got = parseFloat(natText.replace(/,/g, ""));
    if (Number.isNaN(got) || Number.isNaN(target)) return String(q.answer).trim() === natText.trim();
    const tol = Math.max(Math.abs(target) * 0.015, 0.02);
    return Math.abs(got - target) <= tol;
  }
  return chosenIdx !== null && chosenIdx === q.answer;
}

export function QuizRunner({
  mode,
  title,
  minutes,
  questions,
  onSubmit,
}: {
  mode: "practice" | "test";
  title: string;
  minutes: number;
  questions: GQuestion[];
  onSubmit: (r: QuizResult) => void;
}) {
  const totalSec = minutes * 60;
  const [timeLeft, setTimeLeft] = React.useState(totalSec);
  const [cur, setCur] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, { idx: number | null; nat?: string; marked?: boolean }>>({});
  const [visited, setVisited] = React.useState<Record<string, boolean>>({});
  const [qStart, setQStart] = React.useState<number>(() => Date.now());
  const [times, setTimes] = React.useState<Record<string, number>>({});
  const [revealed, setRevealed] = React.useState<Record<string, boolean>>({});
  const [confirming, setConfirming] = React.useState(false);
  const submittedRef = React.useRef(false);

  const q = questions[cur];

  // GATE behaviour: the moment a question is displayed it counts as VISITED
  React.useEffect(() => {
    if (!q) return;
    setVisited((v) => (v[q.id] ? v : { ...v, [q.id]: true }));
  }, [q]);

  const accumulateTime = React.useCallback(
    (qid: string) => {
      const spent = Math.round((Date.now() - qStart) / 1000);
      setTimes((t) => ({ ...t, [qid]: (t[qid] ?? 0) + spent }));
    },
    [qStart]
  );

  const goto = React.useCallback(
    (i: number) => {
      if (i < 0 || i >= questions.length) return;
      accumulateTime(questions[cur].id);
      setCur(i);
      setQStart(Date.now());
    },
    [accumulateTime, cur, questions]
  );

  const finish = React.useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    accumulateTime(questions[cur]?.id ?? "");
    // small delay so the last times state flush applies
    setTimeout(() => {
      const attempts: QuizAttempt[] = questions.map((qq) => {
        const a = answers[qq.id];
        const correct = isCorrect(qq, a?.idx ?? null, a?.nat);
        return {
          questionId: qq.id,
          chosen: a?.idx ?? null,
          chosenText: a?.nat,
          correct,
          secTaken: times[qq.id] ?? 0,
        };
      });
      const correct = attempts.filter((a) => a.correct).length;
      const score = questions.reduce((sum, qq, i) => (attempts[i].correct ? sum + qq.marks : sum), 0);
      const maxScore = questions.reduce((s, qq) => s + qq.marks, 0);
      onSubmit({
        correct,
        total: questions.length,
        score,
        maxScore,
        timeSec: totalSec - Math.max(0, timeLeft - Math.round((Date.now() - qStart) / 1000)),
        attempts,
      });
    }, 30);
  }, [accumulateTime, answers, onSubmit, qStart, questions, timeLeft, times, totalSec, cur]);

  // countdown
  React.useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft((v) => {
        if (v <= 1) {
          clearInterval(t);
          finish();
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [finish]);

  if (!q) return null;

  const ans = answers[q.id];
  const answeredCount = questions.filter((qq) => answers[qq.id] && (answers[qq.id].idx !== null || (answers[qq.id].nat ?? "").trim() !== "")).length;
  const reveal = revealed[q.id];
  const lastQ = cur === questions.length - 1;
  const low = timeLeft <= 60;

  // GATE palette state per question: visited / answered / marked
  const paletteState: PaletteStateFn = (i) => {
    const qq = questions[i];
    const a = answers[qq.id];
    return {
      visited: Boolean(visited[qq.id]),
      answered: Boolean(a && (a.idx !== null || (a.nat ?? "").trim() !== "")),
      marked: Boolean(a?.marked),
    };
  };

  // GATE actions
  const clearResponse = () =>
    setAnswers((a) => ({ ...a, [q.id]: { idx: null, nat: "", marked: a[q.id]?.marked } }));
  const markAndNext = () => {
    setAnswers((a) => ({ ...a, [q.id]: { idx: a[q.id]?.idx ?? null, nat: a[q.id]?.nat, marked: !a[q.id]?.marked } }));
    if (!lastQ) goto(cur + 1);
  };

  return (
    <div className="rounded-xl border border-border bg-card">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-bold">{title}</div>
          <div className="text-[11px] text-muted-foreground">
            {mode === "test" ? "GATE format" : "Practice"} · {questions.length}Q · {mode === "test" ? "negative marking only in real GATE — train clean here" : "instant reveal"}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="tabular-nums">
            {answeredCount}/{questions.length} answered
          </Badge>
          {/* timer badge — hidden on desktop where the right palette shows it
              (single-source clock: avoids two countdowns drifting apart) */}
          <Badge className={cn("tabular-nums font-mono lg:hidden", low ? "bg-rose-600 text-white" : "bg-foreground text-background")}>
            <Clock className="mr-1 h-3 w-3" /> {fmt(timeLeft)}
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-[1fr_minmax(230px,260px)]">
        {/* ---------- left column · question + GATE actions ---------- */}
        <div className="min-w-0">
        {/* question header — Q number, marks, speed target
            (timer lives in the right palette on desktop, in this header on mobile;
             the single GATE mark control lives in the bottom action bar) */}
        <div className="mb-3 flex items-center gap-2">
          <Badge variant="outline" className="shrink-0 border-primary/40 text-primary">
            Q{cur + 1} · {q.marks} mark{q.marks > 1 ? "s" : ""}
          </Badge>
          <span className="text-[11px] text-muted-foreground">target {q.targetSec}s</span>
          {ans?.marked ? (
            <Badge variant="outline" className="ml-auto gap-1 border-purple-500/60 text-[10px] font-bold text-purple-700 dark:text-purple-400">
              <Flag className="h-3 w-3" /> Marked for review
            </Badge>
          ) : null}
        </div>

        <p className="whitespace-pre-line text-[13.5px] leading-relaxed">{q.q}</p>
        {q.figure ? <FigureRenderer kind={q.figure.kind} caption={q.figure.caption} /> : null}

        {/* answer area */}
        {q.options.length > 0 ? (
          <div className="mt-3 space-y-2">
            {q.options.map((opt, i) => {
              const selected = ans?.idx === i;
              const showState = mode === "practice" && reveal;
              const isAns = i === q.answer;
              return (
                <button
                  key={i}
                  disabled={mode === "practice" && reveal}
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: { ...a[q.id], idx: i } }))}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-[13px] transition-colors",
                    selected && !showState && "border-primary bg-primary/10 font-medium",
                    showState && isAns && "border-emerald-600 bg-emerald-500/10",
                    showState && selected && !isAns && "border-rose-500 bg-rose-500/10",
                    !selected && !showState && "border-border hover:border-primary/40 hover:bg-accent/50",
                    showState && !selected && !isAns && "border-border opacity-60"
                  )}
                >
                  <span className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold",
                    selected && !showState ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground")}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="min-w-0 flex-1">{opt}</span>
                  {showState && isAns ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> : null}
                  {showState && selected && !isAns ? <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" /> : null}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-3">
            <div className="flex items-center gap-2">
              <input
                inputMode="decimal"
                value={ans?.nat ?? ""}
                disabled={mode === "practice" && reveal}
                onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: { ...a[q.id], nat: e.target.value } }))}
                placeholder="NAT — type your answer"
                className="h-10 w-44 rounded-lg border border-border bg-background px-3 font-mono text-sm focus:border-primary focus:outline-none sm:w-48"
              />
              {mode === "practice" && reveal ? (
                <Badge variant="outline" className="font-mono">answer: {String(q.answer)}</Badge>
              ) : null}
            </div>
          </div>
        )}

        {/* practice reveal */}
        {mode === "practice" ? (
          <div className="mt-3">
            {!reveal ? (
              <Button size="sm" variant="secondary" onClick={() => setRevealed((r) => ({ ...r, [q.id]: true }))}>
                Check answer
              </Button>
            ) : (
              <div className={cn("rounded-lg border p-3 text-[12.5px] leading-relaxed",
                isCorrect(q, ans?.idx ?? null, ans?.nat) ? "border-emerald-600/40 bg-emerald-500/5" : "border-rose-500/40 bg-rose-500/5")}>
                <div className="mb-1 font-bold">
                  {isCorrect(q, ans?.idx ?? null, ans?.nat) ? "Correct" : "Incorrect"}
                  {q.concept ? <span className="ml-2 font-mono text-[10px] font-medium text-muted-foreground">concept: {q.concept}</span> : null}
                </div>
                <ol className="ml-4 list-decimal space-y-0.5 text-muted-foreground">
                  {q.solution.map((s, i) => <li key={i}>{s}</li>)}
                </ol>
                {q.trap ? <div className="mt-2 rounded-md bg-amber-500/10 px-2 py-1 text-[11.5px] text-amber-800 dark:text-amber-300">Trap: {q.trap}</div> : null}
              </div>
            )}
          </div>
        ) : null}

        {/* GATE action bar */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
          <Button size="sm" variant="outline" onClick={() => goto(cur - 1)} disabled={cur === 0}>
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
          <Button size="sm" variant="ghost" onClick={clearResponse}>
            <Trash2 className="h-3.5 w-3.5" /> Clear Response
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={markAndNext}
            className={cn("gap-1 border-purple-500/60 text-purple-700 hover:bg-purple-500/10 dark:text-purple-400", ans?.marked && "bg-purple-500/15")}
          >
            <Flag className="h-3.5 w-3.5" /> {ans?.marked ? "Unmark" : "Mark"} for Review {lastQ ? "" : "& Next"}
          </Button>
          <div className="ml-auto flex items-center gap-2">
            {lastQ || mode === "practice" ? (
              <Button size="sm" variant={mode === "test" ? "destructive" : "default"} onClick={() => setConfirming(true)}>
                {mode === "test" ? "Submit test" : "Finish set"}
              </Button>
            ) : (
              <Button size="sm" onClick={() => goto(cur + 1)}>
                <Save className="h-3.5 w-3.5" /> Save & Next <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* mobile palette — collapsible GATE panel */}
        <MobilePaletteToggle>
          <GatePalette
            count={questions.length}
            current={cur}
            state={paletteState}
            onSelect={goto}
            timeLeft={timeLeft}
            timerCritical={low}
            submitSlot={
              mode === "test" ? (
                <Button size="sm" variant="destructive" className="w-full" onClick={() => setConfirming(true)}>
                  Submit test
                </Button>
              ) : undefined
            }
          />
        </MobilePaletteToggle>
        </div>{" "}
        {/* ---------- right column · GATE palette (desktop) ---------- */}
        <GatePalette
          className="hidden lg:flex"
          count={questions.length}
          current={cur}
          state={paletteState}
          onSelect={goto}
          timeLeft={timeLeft}
          timerCritical={low}
          submitSlot={
            mode === "test" ? (
              <Button size="sm" variant="destructive" className="w-full" onClick={() => setConfirming(true)}>
                Submit test
              </Button>
            ) : (
              <div className="text-center text-[10px] text-muted-foreground">practice · instant reveal</div>
            )
          }
        />
      </div>

      {/* submit confirm */}
      {confirming ? (
        <div className="border-t border-border bg-secondary/50 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[12px] text-muted-foreground">
              {answeredCount}/{questions.length} answered · {questions.length - answeredCount} will count as skipped. Submit?
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" onClick={() => setConfirming(false)}>Keep going</Button>
              <Button size="sm" onClick={finish}>Confirm submit</Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
