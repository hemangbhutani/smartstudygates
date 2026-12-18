"use client";

// ============================================================
// GATE ES 2027 · SMART STUDY · TARGETED CHAPTER DRILL (F-202)
// ------------------------------------------------------------
// The act-on-the-weakness runner: launched from the Deep
// Analytics weak-chapter list (or the "Drill the weak
// chapters" CTA), it pulls EVERY banked question for the
// target chapters (PYQ + NYQ) and runs a one-at-a-time
// GATE-graded round: instant verdict, the working reveal,
// negative MCQ marking, NAT tolerance — and the result is
// logged with the chapter ids so the Chapter-accuracy panel
// it launched from updates the moment the drill ends.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { SmartQuestionFigure } from "./smart-figures";
import { TrendingUp } from "lucide-react";
import {
  Crosshair,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Flag,
  RotateCw,
  Timer as TimerIcon,
  Trophy,
  AlertTriangle,
} from "lucide-react";
import { SMART_QUESTIONS, type SmartQ } from "@/lib/data/smart-questions";
import { useRatta } from "./ratta-store";

// ---------------- props ----------------

export interface DrillTarget {
  id: string;
  /** display code, e.g. "WQP" — falls back to the id */
  code?: string;
  title?: string;
  /** last-known accuracy percent (informational only) */
  pct?: number;
}

// ---------------- grading (mirrors the session runner · F-199/F-200 rules) ----------------

function natEq(q: SmartQ, ans: string): boolean {
  const a = parseFloat(q.answer);
  const b = parseFloat(ans);
  if (Number.isNaN(a) || Number.isNaN(b)) return ans.trim().toLowerCase() === q.answer.trim().toLowerCase();
  return Math.abs(a - b) <= Math.max(0.1, Math.abs(a) * 0.02);
}

function isCorrect(q: SmartQ, ans: string): boolean {
  if (!ans) return false;
  if (q.format === "mcq") return ans === q.answer;
  return natEq(q, ans);
}

function gateScoreOf(questions: SmartQ[], answers: Record<string, string>): number {
  let s = 0;
  for (const q of questions) {
    if (isCorrect(q, answers[q.id] ?? "")) s += q.marks;
    else if (q.format === "mcq") s -= q.marks / 3;
  }
  return Math.round(s * 100) / 100;
}

/** ALL banked questions for the target chapters, PYQ+NYQ interleaved (deterministic). */
export function drillPoolFor(targets: DrillTarget[]): SmartQ[] {
  const ids = targets.map((t) => t.id);
  const byCh = new Map<string, { pyqs: SmartQ[]; nyqs: SmartQ[] }>();
  for (const q of SMART_QUESTIONS) {
    if (!ids.includes(q.chapter)) continue;
    const cur = byCh.get(q.chapter) ?? { pyqs: [], nyqs: [] };
    if (q.kind === "pyq") cur.pyqs.push(q);
    else cur.nyqs.push(q);
    byCh.set(q.chapter, cur);
  }
  const out: SmartQ[] = [];
  for (const t of targets) {
    const g = byCh.get(t.id);
    if (!g) continue;
    // interleave pyq/nyq so the round alternates pattern and novelty
    const n = Math.max(g.pyqs.length, g.nyqs.length);
    for (let i = 0; i < n; i++) {
      if (g.pyqs[i]) out.push(g.pyqs[i]);
      if (g.nyqs[i]) out.push(g.nyqs[i]);
    }
  }
  return out;
}

// ---------------- component ----------------

export function SmartChapterDrill({
  targets,
  onExit,
}: {
  targets: DrillTarget[];
  onExit: () => void;
}) {
  const { logQuiz } = useRatta();
  const pool = React.useMemo(() => drillPoolFor(targets), [targets]);

  const [phase, setPhase] = React.useState<"intro" | "round" | "summary">("intro");
  const [idx, setIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [revealed, setRevealed] = React.useState<Set<string>>(new Set());
  const [qStart, setQStart] = React.useState<number>(Date.now());
  const [elapsed, setElapsed] = React.useState<Record<string, number>>({});

  const q = pool[idx];
  const total = pool.length;
  const answered = Object.keys(answers).length;
  const revealedCount = revealed.size;

  const correctCount = React.useMemo(
    () => pool.filter((x) => isCorrect(x, answers[x.id] ?? "")).length,
    [pool, answers]
  );

  const start = () => {
    if (total === 0) {
      toast.info("No questions banked for this chapter", {
        description: "The drill needs PYQ/NYQ items in the SMART bank for the target chapters.",
      });
      return;
    }
    setPhase("round");
    setIdx(0);
    setQStart(Date.now());
  };

  const submitCurrent = () => {
    if (!q || revealed.has(q.id)) return;
    setRevealed((s) => new Set(s).add(q.id));
    setElapsed((e) => ({ ...e, [q.id]: Math.max(1, Math.round((Date.now() - qStart) / 1000)) }));
  };

  const next = () => {
    if (idx + 1 >= total) {
      // finish — log with the drilled chapter ids so Chapter accuracy updates
      const c = pool.filter((x) => isCorrect(x, answers[x.id] ?? "")).length;
      logQuiz(c, total, targets.map((t) => t.id));
      setPhase("summary");
      return;
    }
    setIdx((i) => i + 1);
    setQStart(Date.now());
  };

  const prev = () => {
    if (idx === 0) return;
    setIdx((i) => i - 1);
  };

  const answerFor = (id: string) => answers[id] ?? "";
  const setAnswer = (id: string, v: string) => setAnswers((a) => ({ ...a, [id]: v }));

  const restart = () => {
    setAnswers({});
    setRevealed(new Set());
    setElapsed({});
    setIdx(0);
    setPhase("intro");
  };

  // ---------------- intro ----------------
  if (phase === "intro") {
    return (
      <Card className="border-rose-300/70 bg-gradient-to-br from-rose-50/60 to-transparent dark:border-rose-900/60 dark:from-rose-950/20">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-rose-600 text-white">
              <Crosshair className="h-3 w-3" /> TARGETED DRILL
            </Badge>
            {total > 0 ? (
              <Badge variant="outline" className="text-[10.5px]">{total} questions · {targets.length} chapter{targets.length === 1 ? "" : "s"}</Badge>
            ) : (
              <Badge variant="outline" className="text-[10.5px] text-amber-700 dark:text-amber-300">empty bank</Badge>
            )}
          </div>
          <CardTitle className="text-base sm:text-lg">Drill the leak where it leaks</CardTitle>
          <CardDescription className="text-[12.5px] leading-relaxed">
            Every PYQ + NYQ banked for the weak chapter{targets.length === 1 ? "" : "s"}, one at a time, GATE-graded:
            MCQ negative marking applies, NAT carries the exam tolerance — the round ends in the chapter-accuracy
            panel you launched from.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5">
            {targets.map((t) => (
              <div key={t.id} className="flex flex-wrap items-baseline gap-x-2 rounded-lg border border-border/70 bg-muted/30 px-3 py-2 text-[12px]">
                <Badge variant="outline" className="text-[9px] font-black">{t.code ?? t.id.toUpperCase()}</Badge>
                <span className="font-semibold">{t.title ?? t.id}</span>
                {typeof t.pct === "number" ? (
                  <Badge variant="outline" className="ml-auto border-rose-200 bg-rose-50 text-[9px] text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                    {t.pct}% current accuracy
                  </Badge>
                ) : null}
              </div>
            ))}
          </div>
          {total > 0 ? (
            <div className="rounded-lg border border-border bg-muted/40 p-2.5 text-[11px] leading-relaxed text-muted-foreground">
              Marks math: +{pool.reduce((a, x) => a + x.marks, 0)} on the table · wrong MCQ −1/3 of its marks ·
              wrong NAT 0 (no negative) · timing chip per question, working revealed after every answer.
            </div>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              className="gap-1.5 bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600"
              onClick={start}
              disabled={total === 0}
            >
              <Crosshair className="h-3.5 w-3.5" /> Start the drill
            </Button>
            <Button size="sm" variant="outline" className="gap-1.5" onClick={onExit}>
              <ArrowLeft className="h-3.5 w-3.5" /> Back to analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // ---------------- summary ----------------
  if (phase === "summary") {
    const pct = Math.round((correctCount / Math.max(1, total)) * 100);
    const gate = gateScoreOf(pool, answers);
    const byCh = new Map<string, { c: number; t: number }>();
    for (const x of pool) {
      const cur = byCh.get(x.chapter) ?? { c: 0, t: 0 };
      cur.t += 1;
      if (isCorrect(x, answers[x.id] ?? "")) cur.c += 1;
      byCh.set(x.chapter, cur);
    }
    const verdict =
      pct >= 75
        ? { label: "LOCKED", tone: "emerald", line: "the leak is patched — carry the chapter to the normal plan; re-check it in the next window." }
        : pct >= 50
          ? { label: "WARM", tone: "amber", line: "half the marks still leak — one notes pass tonight (the chapter's deep-note sections), then re-run this drill." }
          : { label: "COLD", tone: "rose", line: "the chapter is still leaking badly — re-read the notes stage before retrying; do not grind the quiz again tonight." };
    return (
      <Card className="border-emerald-300/70 dark:border-emerald-900/60">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-emerald-600 text-white">
              <Trophy className="h-3 w-3" /> DRILL COMPLETE
            </Badge>
            <Badge variant="outline" className="text-[10.5px]">logged to chapter accuracy</Badge>
          </div>
          <CardTitle className="text-base sm:text-lg">
            {correctCount}/{total} correct — {pct}% · GATE-equivalent {gate > 0 ? "+" : ""}{gate}
          </CardTitle>
          <CardDescription className="text-[12.5px] leading-relaxed">{verdict.line}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">per chapter</div>
              <div className="mt-1.5 space-y-1.5">
                {Array.from(byCh.entries()).map(([id, { c, t }]) => {
                  const p = Math.round((c / Math.max(1, t)) * 100);
                  const tgt = targets.find((x) => x.id === id);
                  return (
                    <div key={id} className="flex items-center gap-2">
                      <span className="w-16 shrink-0 truncate text-[10.5px] font-bold">{tgt?.code ?? id.toUpperCase()}</span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded bg-muted" aria-hidden="true">
                        <div className={cn("h-full rounded", p >= 75 ? "bg-emerald-500" : p >= 50 ? "bg-amber-500" : "bg-rose-500")} style={{ width: `${p}%` }} />
                      </div>
                      <span className="w-10 shrink-0 text-right font-mono text-[10.5px] font-bold tabular-nums">{p}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">missed topics</div>
              {pool.filter((x) => !isCorrect(x, answers[x.id] ?? "")).length === 0 ? (
                <p className="mt-1.5 text-[11.5px] text-emerald-700 dark:text-emerald-300">Clean sweep — nothing missed.</p>
              ) : (
                <div className="mt-1.5 flex max-h-24 flex-wrap gap-1 overflow-y-auto scroll-pretty">
                  {pool
                    .filter((x) => !isCorrect(x, answers[x.id] ?? ""))
                    .map((x) => (
                      <Badge key={x.id} variant="outline" className="border-rose-200 bg-rose-50 text-[9px] text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                        {x.topic}
                      </Badge>
                    ))}
                </div>
              )}
              <p className="mt-1.5 text-[10.5px] text-muted-foreground">
                avg {Math.round(Object.values(elapsed).reduce((a, b) => a + b, 0) / Math.max(1, Object.values(elapsed).length))}s per answered question
              </p>
            </div>
          </div>
          <div className={cn(
            "rounded-xl border p-3 text-[11.5px] font-bold",
            verdict.tone === "emerald"
              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
              : verdict.tone === "amber"
                ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
                : "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
          )}>
            <div className="flex items-center gap-1.5">
              {pct >= 75 ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
              {verdict.label} — {targets.map((t) => t.code ?? t.id.toUpperCase()).join(" + ")}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" className="gap-1.5" onClick={restart}>
              <RotateCw className="h-3.5 w-3.5" /> Run it again
            </Button>
            <Button size="sm" className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600" onClick={onExit}>
              <Flag className="h-3.5 w-3.5" /> Back to analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // ---------------- round ----------------
  if (!q) return null;
  const ans = answerFor(q.id);
  const done = revealed.has(q.id);
  const ok = isCorrect(q, ans);
  const secs = elapsed[q.id];

  return (
    <Card className="border-rose-300/70 dark:border-rose-900/60">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="gap-1 bg-rose-600 text-white">
            <Crosshair className="h-3 w-3" /> TARGETED DRILL
          </Badge>
          <Badge variant="outline" className="text-[10.5px]">
            {targets.map((t) => t.code ?? t.id.toUpperCase()).join(" + ")}
          </Badge>
          <Badge variant="outline" className="text-[10px] text-muted-foreground">
            {q.kind.toUpperCase()} · {q.format.toUpperCase()} · {q.marks}m
          </Badge>
          {secs != null ? (
            <Badge variant="outline" className="gap-1 text-[10px] text-muted-foreground">
              <TimerIcon className="h-3 w-3" /> {secs}s
            </Badge>
          ) : null}
        </div>
        <CardTitle className="text-base leading-snug">{q.question}</CardTitle>
        {q.figure ? <SmartQuestionFigure kind={q.figure.kind} caption={q.figure.caption} /> : null}
        <CardDescription className="text-[11.5px]">{q.topic}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2">
          <Progress value={((idx + (done ? 1 : 0)) / Math.max(1, total)) * 100} className="h-1.5" aria-label="Drill progress" />
          <span className="shrink-0 font-mono text-[10.5px] font-bold tabular-nums text-muted-foreground">
            Q{idx + 1}/{total}
          </span>
        </div>

        {q.format === "mcq" && q.options ? (
          <div className="grid gap-2">
            {q.options.map((opt) => {
              const picked = ans === opt;
              const isRight = done && opt === q.answer;
              const isWrongPick = done && picked && opt !== q.answer;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={done}
                  onClick={() => setAnswer(q.id, opt)}
                  className={cn(
                    "min-h-11 rounded-lg border px-3 py-2.5 text-left text-[12.5px] font-medium transition-colors",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500",
                    !done && picked && "border-rose-400 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/40",
                    !done && !picked && "border-border bg-card hover:border-rose-300 hover:bg-rose-50/60 dark:hover:border-rose-800 dark:hover:bg-rose-950/20",
                    done && isRight && "border-emerald-400 bg-emerald-50 font-bold dark:border-emerald-700 dark:bg-emerald-950/40",
                    done && isWrongPick && "border-rose-500 bg-rose-100 line-through dark:border-rose-600 dark:bg-rose-950/60",
                    done && !isRight && !isWrongPick && "border-border opacity-60",
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Input
              inputMode="decimal"
              value={ans}
              disabled={done}
              onChange={(e) => setAnswer(q.id, e.target.value)}
              placeholder="type the numeric answer"
              aria-label="Numeric answer"
              className="h-11 max-w-56 font-mono"
            />
            {done ? (
              <Badge variant="outline" className={cn("text-[10.5px]", ok ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300" : "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300")}>
                {ok ? "correct" : "missed"} · {q.answer}
              </Badge>
            ) : null}
          </div>
        )}

        {done ? (
          <div className={cn(
            "rounded-lg border p-3",
            ok
              ? "border-emerald-300 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40"
              : "border-rose-300 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40"
          )}>
            <div className="flex items-center gap-1.5 text-[12px] font-black">
              {ok ? <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> : <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />}
              {ok ? "Correct — the marks are yours" : "Missed — the negative marking bites"}
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed">{q.why}</p>
            {q.trendBasis ? (
              <div className="mt-1.5 flex items-start gap-1.5 rounded-md border border-amber-300/70 bg-amber-50/70 px-2 py-1.5 dark:border-amber-900/70 dark:bg-amber-950/30">
                <TrendingUp className="mt-0.5 h-3 w-3 shrink-0 text-amber-600 dark:text-amber-400" />
                <span className="text-[10.5px] leading-relaxed text-amber-800 dark:text-amber-300">
                  <span className="font-black">Trend basis 2022–2026:</span> {q.trendBasis}
                </span>
              </div>
            ) : null}
          </div>
        ) : (
          <p className="text-[10.5px] text-muted-foreground">
            GATE rules: wrong MCQ costs −{q.marks === 1 ? "1/3" : "2/3"} of its marks{q.format === "nat" ? " · NAT never negative" : ""} — the reveal sticks the fact either way.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button size="sm" variant="outline" className="gap-1.5" onClick={prev} disabled={idx === 0}>
            <ArrowLeft className="h-3.5 w-3.5" /> Prev
          </Button>
          {answered} answered · {revealedCount} revealed
          {done ? (
            <Button
              size="sm"
              className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              onClick={next}
            >
              {idx + 1 >= total ? "Finish & log" : "Next"} <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          ) : (
            <Button size="sm" className="gap-1.5" onClick={submitCurrent} disabled={!ans}>
              <CheckCircle2 className="h-3.5 w-3.5" /> Submit answer
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}