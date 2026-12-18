"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · TEST CENTER view
// Real test conditions for the rote deck: pick a test (P0
// sprint / category / full mock / custom), run it under a
// countdown with NO per-question reveal (unlike the Blanks
// Quiz), then get the full review + leakage log. Every answer
// grades the underlying card; every finished test logs to the
// store (same history the Progress view reads).
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  RATTA_CARDS,
  RATTA_CARD_TOTALS,
  RATTA_SYLLABUS,
  type RattaCard,
} from "@/lib/data/ratta-strategy";
import {
  FlaskConical,
  Play,
  Timer as TimerIcon,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCw,
  Zap,
  ListChecks,
  Gauge,
} from "lucide-react";
import { toast } from "sonner";
import { useRatta } from "./ratta-store";
import { isMastered, shuffle } from "./ratta-utils";

// ---------------- test configs ----------------

interface TestSpec {
  id: string;
  name: string;
  blurb: string;
  scope: "P0" | "all" | string; // category id or P0/all
  size: number;
  minutes: number;
  icon: typeof Zap;
  tone: "emerald" | "teal" | "rose" | "amber";
}

const TESTS: TestSpec[] = [
  {
    id: "p0-sprint",
    name: "P0 Sprint",
    blurb: "the goldmine pack — unmastered-first draw",
    scope: "P0",
    size: 15,
    minutes: 12,
    icon: Zap,
    tone: "emerald",
  },
  {
    id: "full-mock",
    name: "Full Smart Study Mock",
    blurb: "whole deck, exam pressure — the honest ceiling check",
    scope: "all",
    size: 30,
    minutes: 25,
    icon: FlaskConical,
    tone: "rose",
  },
  {
    id: "quick-fire",
    name: "Quick Fire",
    blurb: "10 mixed cards · 8 minutes — daily floor",
    scope: "all",
    size: 10,
    minutes: 8,
    icon: ListChecks,
    tone: "teal",
  },
];

interface QuizQuestion {
  card: RattaCard;
  options: string[];
}

function buildQuestions(pool: RattaCard[], size: number, cardStats: Record<string, { seen: number; correct: number; wrong: number }>): QuizQuestion[] {
  // unmastered first (leak-hunting), mastered fill the rest
  const unmastered = pool.filter((c) => !isMastered(cardStats[c.id]));
  const mastered = pool.filter((c) => isMastered(cardStats[c.id]));
  const picked = [...shuffle(unmastered), ...shuffle(mastered)].slice(0, Math.min(size, pool.length));
  return picked.map((card) => {
    const sameCat = RATTA_CARDS.filter((c) => c.cat === card.cat && c.id !== card.id);
    const global = RATTA_CARDS.filter((c) => c.id !== card.id);
    const distractorPool = shuffle(sameCat.length >= 3 ? sameCat : global).map((c) => c.back).filter((b) => b !== card.back);
    const unique: string[] = [];
    for (const b of distractorPool) {
      if (!unique.includes(b)) unique.push(b);
      if (unique.length >= 3) break;
    }
    return { card, options: shuffle([card.back, ...unique]) };
  });
}

export function RattaTests() {
  const { cardStats, quizLog, logQuiz, gradeCard } = useRatta();
  const [phase, setPhase] = React.useState<"setup" | "run" | "result">("setup");
  const [spec, setSpec] = React.useState<TestSpec | null>(null);
  const [questions, setQuestions] = React.useState<QuizQuestion[]>([]);
  const [idx, setIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<(string | null)[]>([]);
  const [secondsLeft, setSecondsLeft] = React.useState(0);
  const [startedAt, setStartedAt] = React.useState<number | null>(null);
  const [finishedReason, setFinishedReason] = React.useState<"time" | "manual" | null>(null);

  const poolFor = (scope: string): RattaCard[] =>
    scope === "P0" ? RATTA_CARDS.filter((c) => c.priority === "P0")
    : scope === "all" ? [...RATTA_CARDS]
    : RATTA_CARDS.filter((c) => c.cat === scope);

  // category specs appended to TESTS
  const catSpecs: TestSpec[] = React.useMemo(() => {
    const ids = [...new Set(RATTA_CARDS.map((c) => c.cat))];
    return RATTA_SYLLABUS.filter((c) => ids.includes(c.id)).map((c) => ({
      id: `cat-${c.id}`,
      name: `${c.code} · ${c.name.split("—")[0].trim()}`,
      blurb: "category drill — one category under the clock",
      scope: c.id,
      size: 10,
      minutes: 8,
      icon: Gauge,
      tone: "amber" as const,
    }));
  }, []);

  const allSpecs = React.useMemo(() => [...TESTS, ...catSpecs], [catSpecs]);

  const startTest = (s: TestSpec) => {
    const pool = poolFor(s.scope);
    const qs = buildQuestions(pool, s.size, cardStats);
    if (qs.length === 0) {
      toast.info("Empty pool", { description: "No cards for this selection." });
      return;
    }
    setSpec(s);
    setQuestions(qs);
    setAnswers(new Array(qs.length).fill(null));
    setIdx(0);
    setSecondsLeft(s.minutes * 60);
    setStartedAt(Date.now());
    setFinishedReason(null);
    setPhase("run");
  };

  const finishTest = React.useCallback(
    (reason: "time" | "manual") => {
      // grade everything once
      setFinishedReason(reason);
      setPhase("result");
    },
    []
  );

  // countdown effect
  React.useEffect(() => {
    if (phase !== "run") return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  React.useEffect(() => {
    if (phase === "run" && secondsLeft === 0 && startedAt !== null) {
      finishTest("time");
    }
  }, [phase, secondsLeft, startedAt, finishTest]);

  // grade + log exactly once, when the result phase mounts
  const loggedRef = React.useRef(false);
  React.useEffect(() => {
    if (phase === "result" && !loggedRef.current && questions.length) {
      loggedRef.current = true;
      let correct = 0;
      questions.forEach((qq, i) => {
        const isCorrect = answers[i] === qq.card.back;
        if (isCorrect) correct++;
        gradeCard(qq.card.id, isCorrect);
      });
      logQuiz(correct, questions.length);
      const pct = Math.round((correct / questions.length) * 100);
      if (pct === 100) toast.success("Flawless test!", { description: `${correct}/${questions.length} under the clock — rote capture at 100%.` });
      else if (pct >= 70) toast.success("Test complete", { description: `${correct}/${questions.length} (${pct}%) — above the capture line.` });
      else toast.warning("Leaky test", { description: `${correct}/${questions.length} (${pct}%) — re-drill every miss today.` });
    }
    if (phase !== "result") loggedRef.current = false;
  }, [phase, questions, answers, gradeCard, logQuiz]);

  const q = questions[idx];
  const answeredCount = answers.filter((a) => a !== null).length;

  const choose = (option: string) => {
    if (phase !== "run" || !q) return;
    setAnswers((prev) => {
      if (prev[idx] !== null) return prev;
      const next = [...prev];
      next[idx] = option;
      return next;
    });
  };

  // ---------------- setup ----------------
  if (phase === "setup") {
    const best = quizLog.length
      ? Math.max(...quizLog.map((r) => Math.round((r.correct / Math.max(1, r.total)) * 100)))
      : null;
    return (
      <section aria-label="Test center" className="space-y-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <FlaskConical className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Test center — rote under exam conditions
            </CardTitle>
            <CardDescription>
              Unlike the Blanks Quiz (instant reveal per question), tests run under a countdown
              with zero feedback until you submit. Every answer still grades the card — the
              leakage log fills either way.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <SetupStat label="Tests logged" value={`${quizLog.length}`} />
              <SetupStat
                label="Avg accuracy"
                value={
                  quizLog.length
                    ? `${Math.round((quizLog.reduce((a, r) => a + r.correct / Math.max(1, r.total), 0) / quizLog.length) * 100)}%`
                    : "—"
                }
              />
              <SetupStat label="Best" value={best !== null ? `${best}%` : "—"} />
            </div>
          </CardContent>
        </Card>

        <div>
          <div className="mb-1.5 px-0.5 text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">
            Standard tests
          </div>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {TESTS.map((t) => {
              const Icon = t.icon;
              const pool = poolFor(t.scope).length;
              return (
                <button
                  key={t.id}
                  onClick={() => startTest(t)}
                  className="group flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-3.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:hover:border-emerald-900"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-950/60 dark:text-emerald-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <Badge variant="outline" className="text-[9px] tabular-nums text-muted-foreground">
                      {Math.min(t.size, pool)}Q · {t.minutes}min
                    </Badge>
                  </div>
                  <div className="text-[13px] font-bold leading-tight">{t.name}</div>
                  <div className="text-[10.5px] leading-snug text-muted-foreground">{t.blurb}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-1.5 px-0.5 text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">
            Category drills
          </div>
          <div className="flex flex-wrap gap-1.5">
            {catSpecs.map((t) => {
              const count = poolFor(t.scope).length;
              return (
                <button
                  key={t.id}
                  onClick={() => startTest(t)}
                  title={t.name}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors",
                    "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  {t.name.split("·")[0].trim()}
                  <span className="text-[9px] font-black opacity-60">{Math.min(t.size, count)}Q</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // ---------------- run ----------------
  if (phase === "run" && q) {
    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const ss = String(secondsLeft % 60).padStart(2, "0");
    const timeLow = secondsLeft <= 60;
    return (
      <section aria-label="Test in progress" className="space-y-4">
        {/* test bar */}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1 text-[10.5px] font-bold">
            <TimerIcon className="h-3 w-3" /> {mm}:{ss}
          </Badge>
          {timeLow ? (
            <Badge variant="destructive" className="text-[10px] font-bold">final minute</Badge>
          ) : null}
          <Badge variant="outline" className="text-[10.5px] font-bold">{spec?.name}</Badge>
          <Progress
            value={((idx + 1) / questions.length) * 100}
            className="h-1.5 flex-1"
            aria-label="Question progress"
          />
          <span className="shrink-0 text-[10.5px] font-semibold text-muted-foreground">
            Q{idx + 1}/{questions.length} · {answeredCount} answered
          </span>
        </div>

        {/* question */}
        <Card className="border-emerald-200/60 dark:border-emerald-900/50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[9.5px] text-muted-foreground">
                {RATTA_SYLLABUS.find((c) => c.id === q.card.cat)?.code ?? "?"} · {q.card.priority}
              </Badge>
              <span className="text-[10px] font-semibold text-muted-foreground">no reveal until submit</span>
            </div>
            <CardTitle className="text-lg leading-snug sm:text-xl">{q.card.front}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {q.options.map((opt, i) => {
              const isSelected = answers[idx] === opt;
              return (
                <button
                  key={opt + i}
                  onClick={() => choose(opt)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors",
                    isSelected
                      ? "border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : "border-border bg-card hover:border-emerald-300 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[10.5px] font-black",
                      isSelected
                        ? "border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300"
                        : "border-border text-muted-foreground"
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">{opt}</span>
                </button>
              );
            })}

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5"
                disabled={idx === 0}
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
              >
                Prev
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5"
                disabled={idx >= questions.length - 1}
                onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}
              >
                Next <ArrowRight className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="sm"
                className="ml-auto gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
                onClick={() => finishTest("manual")}
              >
                Submit test
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* palette */}
        <Card>
          <CardContent className="p-3">
            <div className="mb-1.5 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Question palette
            </div>
            <div className="flex flex-wrap gap-1.5">
              {questions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Go to question ${i + 1}`}
                  className={cn(
                    "h-7 w-7 rounded-md border text-[11px] font-black transition-colors",
                    i === idx && "ring-2 ring-emerald-400/70",
                    answers[i] !== null
                      ? "border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "border-border bg-muted/40 text-muted-foreground"
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  // ---------------- result ----------------
  const correct = questions.reduce((a, qq, i) => a + (answers[i] === qq.card.back ? 1 : 0), 0);
  const pct = questions.length ? Math.round((correct / questions.length) * 100) : 0;
  const unanswered = answers.filter((a) => a === null).length;

  // per-category accuracy
  const byCat = new Map<string, { correct: number; total: number }>();
  questions.forEach((qq, i) => {
    const e = byCat.get(qq.card.cat) ?? { correct: 0, total: 0 };
    e.total++;
    if (answers[i] === qq.card.back) e.correct++;
    byCat.set(qq.card.cat, e);
  });

  return (
    <section aria-label="Test result" className="space-y-4">
      <Card className={cn(pct >= 70 ? "border-emerald-200/70 dark:border-emerald-900/60" : "border-rose-200/70 dark:border-rose-900/60")}>
        <CardContent className="p-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Trophy className="h-6 w-6" />
          </span>
          <div className="mt-3 text-2xl font-black">
            {correct}/{questions.length} · {pct}%
          </div>
          <p className="mt-1 text-[12.5px] text-muted-foreground">
            {spec?.name}
            {finishedReason === "time" ? " · time expired" : " · submitted"}
            {unanswered > 0 ? ` · ${unanswered} left blank (counted wrong)` : ""}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button
              onClick={() => startTest(spec!)}
              className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
            >
              <RotateCw className="h-3.5 w-3.5" />
              Retake
            </Button>
            <Button variant="outline" className="gap-1.5" onClick={() => setPhase("setup")}>
              Test center
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* per-category accuracy */}
      {byCat.size > 1 ? (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[14px]">Category accuracy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[...byCat.entries()]
              .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)
              .map(([catId, e]) => {
                const cat = RATTA_SYLLABUS.find((c) => c.id === catId);
                const cp = Math.round((e.correct / Math.max(1, e.total)) * 100);
                return (
                  <div key={catId}>
                    <div className="mb-0.5 flex items-baseline justify-between gap-2 text-[11.5px]">
                      <span className="font-mono font-black text-emerald-600 dark:text-emerald-400">{cat?.code ?? "?"}</span>
                      <span className="truncate font-semibold">{cat?.name.split("—")[0]}</span>
                      <span className="shrink-0 text-muted-foreground">
                        {e.correct}/{e.total} · {cp}%
                      </span>
                    </div>
                    <Progress value={cp} className="h-1.5" aria-label={`${cat?.code} accuracy`} />
                  </div>
                );
              })}
          </CardContent>
        </Card>
      ) : null}

      {/* full review */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[14px]">
            <ListChecks className="h-4 w-4 text-muted-foreground" />
            Full review
          </CardTitle>
          <CardDescription>every question, your pick vs the fact</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1.5">
          {questions.map((qq, i) => {
            const isCorrect = answers[i] === qq.card.back;
            return (
              <div
                key={qq.card.id + i}
                className={cn(
                  "rounded-lg border px-3 py-2 text-[12px]",
                  isCorrect
                    ? "border-emerald-200/70 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                    : "border-rose-200/70 bg-rose-50/40 dark:border-rose-900/50 dark:bg-rose-950/20"
                )}
              >
                <div className="flex items-start gap-2">
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="font-semibold leading-snug">
                      {i + 1}. {qq.card.front}
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-2 text-[11px]">
                      {answers[i] !== null ? (
                        <span className={cn("font-semibold", isCorrect ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300")}>
                          you: {answers[i]}
                        </span>
                      ) : (
                        <span className="font-semibold text-rose-700 dark:text-rose-300">you: blank</span>
                      )}
                      <Separator className="h-3 w-px" />
                      <span className="font-black text-emerald-800 dark:text-emerald-200">fact: {qq.card.back}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </section>
  );
}

function SetupStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3 text-center">
      <div className="text-[9.5px] font-black uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-lg font-black leading-tight">{value}</div>
    </div>
  );
}