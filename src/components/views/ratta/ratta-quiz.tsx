"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · BLANKS QUIZ view
// Auto-generated MCQ rounds from the recall deck: a card's
// front becomes the question; its back + same-category
// distractors become the options. Unmastered cards are drawn
// first. Every answer grades the card (feeding the leakage log
// and mastery) and every finished round is logged to the store.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  RATTA_CARDS,
  RATTA_CARD_TOTALS,
  RATTA_SYLLABUS,
  type RattaCard,
} from "@/lib/data/ratta-strategy";
import {
  ClipboardCheck,
  Play,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCw,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import { useRatta } from "./ratta-store";
import { isMastered, shuffle } from "./ratta-utils";

type DeckId = "P0" | "all" | string;
const ROUND_SIZE = 10;

interface QuizQuestion {
  card: RattaCard;
  options: string[]; // includes the correct back
}

export function RattaQuiz() {
  const { cardStats, quizLog, logQuiz, gradeCard } = useRatta();
  const [phase, setPhase] = React.useState<"setup" | "round" | "summary">("setup");
  const [deck, setDeck] = React.useState<DeckId>("P0");
  const [questions, setQuestions] = React.useState<QuizQuestion[]>([]);
  const [idx, setIdx] = React.useState(0);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [correctCount, setCorrectCount] = React.useState(0);
  const [missed, setMissed] = React.useState<RattaCard[]>([]);

  const bestScore = quizLog.length
    ? Math.max(...quizLog.map((r) => Math.round((r.correct / Math.max(1, r.total)) * 100)))
    : null;

  const catDecks = React.useMemo(() => {
    const ids = [...new Set(RATTA_CARDS.map((c) => c.cat))];
    return RATTA_SYLLABUS.filter((c) => ids.includes(c.id)).map((c) => ({ id: c.id, code: c.code, name: c.name }));
  }, []);

  const deckPool = React.useCallback((d: DeckId) => {
    if (d === "P0") return RATTA_CARDS.filter((c) => c.priority === "P0");
    if (d === "all") return [...RATTA_CARDS];
    return RATTA_CARDS.filter((c) => c.cat === d);
  }, []);

  const buildRound = React.useCallback((d: DeckId): QuizQuestion[] => {
    const pool = deckPool(d);
    // draw unmastered first — the round attacks your leaks
    const unmastered = pool.filter((c) => !isMastered(cardStats[c.id]));
    const mastered = pool.filter((c) => isMastered(cardStats[c.id]));
    const picked = [...shuffle(unmastered), ...shuffle(mastered)].slice(0, Math.min(ROUND_SIZE, pool.length));
    return picked.map((card) => {
      const sameCat = RATTA_CARDS.filter((c) => c.cat === card.cat && c.id !== card.id);
      const global = RATTA_CARDS.filter((c) => c.id !== card.id);
      let distractors = shuffle(sameCat.length >= 3 ? sameCat : global)
        .map((c) => c.back)
        .filter((b) => b !== card.back);
      const unique: string[] = [];
      for (const b of distractors) {
        if (!unique.includes(b)) unique.push(b);
        if (unique.length >= 3) break;
      }
      const options = shuffle([card.back, ...unique]);
      return { card, options };
    });
  }, [cardStats, deckPool]);

  const startRound = React.useCallback(
    (d: DeckId) => {
      const qs = buildRound(d);
      if (qs.length === 0) {
        toast.info("Empty deck", { description: "No cards match this selection." });
        return;
      }
      setDeck(d);
      setQuestions(qs);
      setIdx(0);
      setSelected(null);
      setCorrectCount(0);
      setMissed([]);
      setPhase("round");
    },
    [buildRound]
  );

  const q = questions[idx];

  const choose = (option: string) => {
    if (selected !== null || !q) return;
    setSelected(option);
    const isCorrect = option === q.card.back;
    if (isCorrect) setCorrectCount((c) => c + 1);
    else setMissed((m) => [...m, q.card]);
    // quiz answers feed the same card stats as flashcards: wrong picks
    // land in the Progress leakage log, correct picks count toward mastery
    gradeCard(q.card.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      // finish: log once, then show summary
      const finalCorrect = correctCount;
      logQuiz(finalCorrect, questions.length);
      setPhase("summary");
      const pct = Math.round((finalCorrect / Math.max(1, questions.length)) * 100);
      if (pct === 100) toast.success("Flawless round!", { description: `${finalCorrect}/${questions.length} — rote capture at 100% today.` });
      else if (pct >= 70) toast.success("Round complete", { description: `${finalCorrect}/${questions.length} (${pct}%) — solid capture.` });
      else toast.warning("Leaky round", { description: `${finalCorrect}/${questions.length} (${pct}%) — re-drill the misses today.` });
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  // keyboard: 1..4 select, Enter/→ next
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase !== "round" || !q) return;
      if (["1", "2", "3", "4"].includes(e.key)) {
        const i = Number(e.key) - 1;
        if (q.options[i]) choose(q.options[i]);
      } else if ((e.key === "Enter" || e.key === "ArrowRight") && selected !== null) {
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, q, selected]);

  // ---------------- setup ----------------
  if (phase === "setup") {
    return (
      <section aria-label="Blanks quiz setup" className="space-y-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <ClipboardCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Blanks quiz — the honest self-test
            </CardTitle>
            <CardDescription>
              {ROUND_SIZE} MCQs per round, auto-built from the {RATTA_CARD_TOTALS.cards}-card recall
              deck. The round hunts your leaks first (unmastered cards are drawn before mastered ones).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <SetupStat label="Rounds logged" value={`${quizLog.length}`} />
              <SetupStat
                label="Avg accuracy"
                value={
                  quizLog.length
                    ? `${Math.round((quizLog.reduce((a, r) => a + r.correct / Math.max(1, r.total), 0) / quizLog.length) * 100)}%`
                    : "—"
                }
              />
              <SetupStat label="Best round" value={bestScore !== null ? `${bestScore}%` : "—"} />
            </div>

            <div>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Choose a deck
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <DeckButton id="P0" label="P0 pack" count={deckPool("P0").length} active={deck === "P0"} onPick={setDeck} />
                <DeckButton id="all" label="All cards" count={RATTA_CARD_TOTALS.cards} active={deck === "all"} onPick={setDeck} />
                {catDecks.map((c) => (
                  <DeckButton key={c.id} id={c.id} label={c.code} count={deckPool(c.id).length} active={deck === c.id} onPick={setDeck} title={c.name} />
                ))}
              </div>
            </div>

            <Button
              size="lg"
              className="w-full gap-2 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              onClick={() => startRound(deck)}
            >
              <Play className="h-4 w-4" />
              Start {Math.min(ROUND_SIZE, deckPool(deck).length)}-question round
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  // ---------------- round ----------------
  if (phase === "round" && q) {
    const revealed = selected !== null;
    const cat = RATTA_SYLLABUS.find((c) => c.id === q.card.cat);
    return (
      <section aria-label="Blanks quiz round" className="space-y-4">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="shrink-0 text-[10.5px] font-bold">
            Q{idx + 1}/{questions.length}
          </Badge>
          <Progress value={((idx + (revealed ? 1 : 0)) / questions.length) * 100} className="h-1.5" aria-label="Round progress" />
          <span className="shrink-0 text-[10.5px] text-muted-foreground">
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{correctCount}</span> correct
          </span>
        </div>

        <Card className="border-emerald-200/60 dark:border-emerald-900/50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[9.5px] text-muted-foreground">
                {cat?.code ?? "?"} · {q.card.priority}
              </Badge>
              <span className="text-[10px] font-semibold text-muted-foreground">fill the blank — pick the fact</span>
            </div>
            <CardTitle className="text-lg leading-snug sm:text-xl">{q.card.front}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {q.options.map((opt, i) => {
              const isCorrect = opt === q.card.back;
              const isSelected = selected === opt;
              return (
                <button
                  key={opt + i}
                  onClick={() => choose(opt)}
                  disabled={revealed}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors",
                    !revealed && "hover:border-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30",
                    !revealed && !isSelected && "border-border bg-card",
                    revealed && isCorrect &&
                      "border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200",
                    revealed && !isCorrect && isSelected &&
                      "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200",
                    revealed && !isCorrect && !isSelected && "border-border bg-muted/40 opacity-50"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[10.5px] font-black",
                      revealed && isCorrect
                        ? "border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300"
                        : revealed && isSelected && !isCorrect
                          ? "border-rose-300 bg-rose-100 text-rose-700 dark:border-rose-800 dark:bg-rose-900/60 dark:text-rose-300"
                          : "border-border text-muted-foreground"
                    )}
                  >
                    {revealed && isCorrect ? <CheckCircle2 className="h-4 w-4" /> : revealed && isSelected ? <XCircle className="h-4 w-4" /> : i + 1}
                  </span>
                  <span className="min-w-0">{opt}</span>
                </button>
              );
            })}

            {revealed ? (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge
                  className={cn(
                    "gap-1",
                    selected === q.card.back
                      ? "border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "border-rose-200 bg-rose-100 text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300"
                  )}
                >
                  {selected === q.card.back ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                  {selected === q.card.back ? "correct — bank it" : "miss — leakage log entry"}
                </Badge>
                <Button size="sm" className="ml-auto gap-1.5" onClick={next}>
                  {idx + 1 >= questions.length ? "Finish round" : "Next question"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            ) : (
              <p className="pt-1 text-[10px] text-muted-foreground">
                pick with the mouse or keys 1–{q.options.length} · Enter advances after answering
              </p>
            )}
          </CardContent>
        </Card>
      </section>
    );
  }

  // ---------------- summary ----------------
  const pct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
  return (
    <section aria-label="Blanks quiz summary" className="space-y-4">
      <Card className={cn(pct >= 70 ? "border-emerald-200/70 dark:border-emerald-900/60" : "border-rose-200/70 dark:border-rose-900/60")}>
        <CardContent className="p-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Trophy className="h-6 w-6" />
          </span>
          <div className="mt-3 text-2xl font-black">
            {correctCount}/{questions.length} · {pct}%
          </div>
          <p className="mt-1 text-[12.5px] text-muted-foreground">
            {pct === 100
              ? "Perfect round — this deck is banked cold."
              : pct >= 70
                ? "Above the 60% rote capture line — keep pressure on the misses."
                : "Below the 60% capture line — these facts go back to D0 of the spaced cycle."}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button onClick={() => startRound(deck)} className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600">
              <RotateCw className="h-3.5 w-3.5" />
              Another round
            </Button>
            <Button variant="outline" className="gap-1.5" onClick={() => setPhase("setup")}>
              Change deck
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* missed cards → the leakage log */}
      {missed.length > 0 ? (
        <Card className="border-rose-200/70 dark:border-rose-900/60">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-[14px]">
              <XCircle className="h-4 w-4 text-rose-500" />
              Leakage log · {missed.length} miss{missed.length === 1 ? "" : "es"}
            </CardTitle>
            <CardDescription>
              every miss re-enters the spaced cycle — run the flashcards deck today
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-1.5">
            {missed.map((c) => (
              <div key={c.id} className="flex flex-wrap items-baseline gap-x-2 rounded-lg border border-border/70 px-3 py-2 text-[12px]">
                <span className="font-semibold">{c.front}</span>
                <span className="text-muted-foreground">→</span>
                <span className="font-black text-emerald-700 dark:text-emerald-300">{c.back}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}

      {/* recent rounds */}
      {quizLog.length > 1 ? (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-[14px]">
              <Target className="h-4 w-4 text-muted-foreground" />
              Recent rounds
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {quizLog.slice(-6).reverse().map((r, i) => {
              const rp = Math.round((r.correct / Math.max(1, r.total)) * 100);
              return (
                <div key={r.date + i} className="flex items-center gap-3 text-[11.5px]">
                  <span className="w-24 shrink-0 text-muted-foreground">
                    {new Date(r.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                  </span>
                  <Progress value={rp} className="h-1.5" aria-label={`Round ${i + 1} score`} />
                  <span className="shrink-0 font-bold">
                    {r.correct}/{r.total} · {rp}%
                  </span>
                </div>
              );
            })}
          </CardContent>
        </Card>
      ) : null}
    </section>
  );
}

// ---------------- pieces ----------------

function SetupStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3 text-center">
      <div className="text-[9.5px] font-black uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-lg font-black leading-tight">{value}</div>
    </div>
  );
}

function DeckButton({
  id,
  label,
  count,
  active,
  onPick,
  title,
}: {
  id: DeckId;
  label: string;
  count: number;
  active: boolean;
  onPick: (id: DeckId) => void;
  title?: string;
}) {
  return (
    <button
      onClick={() => onPick(id)}
      title={title}
      disabled={count === 0}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        active
          ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
          : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
      )}
    >
      {label}
      <span className="text-[9px] font-black opacity-60">{count}</span>
    </button>
  );
}
