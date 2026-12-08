"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · FLASHCARDS view
// Rapid-recall deck: pick a deck (P0 pack / all / weak spots /
// by category), flip the card, self-grade "Got it / Forgot" —
// every grade is persisted and feeds the Progress analytics.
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
  Layers,
  RotateCw,
  Check,
  X,
  Sparkles,
  Brain,
  Eye,
} from "lucide-react";
import { useRatta } from "./ratta-store";
import { masteryStats, isMastered, shuffle } from "./ratta-utils";
import { toast } from "sonner";

type DeckId = "P0" | "all" | "weak" | string; // string → category id

export function RattaFlashcards() {
  const { cardStats, gradeCard } = useRatta();
  const [deck, setDeck] = React.useState<DeckId>("P0");
  const [queue, setQueue] = React.useState<RattaCard[]>([]);
  const [idx, setIdx] = React.useState(0);
  const [phase, setPhase] = React.useState<"front" | "back" | "done">("front");
  const [got, setGot] = React.useState(0);
  const [forgot, setForgot] = React.useState(0);

  const mastery = masteryStats(cardStats);

  // deck options: core picks + every category (A–G) that has cards
  const catDecks = React.useMemo(() => {
    const ids = [...new Set(RATTA_CARDS.map((c) => c.cat))];
    return RATTA_SYLLABUS.filter((c) => ids.includes(c.id)).map((c) => ({ id: c.id, code: c.code, name: c.name }));
  }, []);

  const buildQueue = React.useCallback(
    (d: DeckId) => {
      let cards: RattaCard[] = [];
      if (d === "P0") cards = RATTA_CARDS.filter((c) => c.priority === "P0");
      else if (d === "all") cards = [...RATTA_CARDS];
      else if (d === "weak") cards = masteryStats(cardStats).weakList;
      else cards = RATTA_CARDS.filter((c) => c.cat === d);
      return shuffle(cards);
    },
    [cardStats]
  );

  const startDeck = React.useCallback(
    (d: DeckId) => {
      const q = buildQueue(d);
      if (q.length === 0) {
        toast.info("Empty deck", { description: "No cards match this selection — try another deck." });
        return;
      }
      setDeck(d);
      setQueue(q);
      setIdx(0);
      setPhase("front");
      setGot(0);
      setForgot(0);
    },
    [buildQueue]
  );

  // auto-start the default deck on mount / when stats change enough to matter
  React.useEffect(() => {
    setQueue((prev) => (prev.length ? prev : buildQueue("P0")));
  }, []);

  const card = queue[idx];

  const reveal = () => setPhase("back");

  const grade = (remembered: boolean) => {
    if (!card) return;
    gradeCard(card.id, remembered);
    if (remembered) setGot((g) => g + 1);
    else setForgot((f) => f + 1);
    if (idx + 1 >= queue.length) setPhase("done");
    else {
      setIdx((i) => i + 1);
      setPhase("front");
    }
  };

  // keyboard: space = reveal, 1 = forgot, 2 = got
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === "front" && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        reveal();
      } else if (phase === "back" && e.key === "1") grade(false);
      else if (phase === "back" && e.key === "2") grade(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, card]);

  const deckLabel =
    deck === "P0" ? "P0 pack" : deck === "all" ? "All cards" : deck === "weak" ? "Weak spots" : (catDecks.find((c) => c.id === deck)?.code ?? "");

  return (
    <section aria-label="Smart Study flashcards" className="space-y-4">
      {/* header */}
      <Card>
        <CardContent className="space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 text-[13px] font-bold">
              <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Rapid-recall deck
            </span>
            <Badge variant="outline" className="text-[10px]">
              {RATTA_CARD_TOTALS.cards} cards · {RATTA_CARD_TOTALS.p0} P0
            </Badge>
            <Badge variant="outline" className="border-teal-200 bg-teal-50 text-[10px] text-teal-700 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-300">
              mastered {mastery.masteredCount}/{RATTA_CARD_TOTALS.cards}
            </Badge>
            {mastery.weakList.length > 0 ? (
              <Badge variant="outline" className="border-rose-200 bg-rose-50 text-[10px] text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                weak {mastery.weakList.length}
              </Badge>
            ) : null}
            <span className="ml-auto hidden text-[10.5px] text-muted-foreground sm:block">
              space = reveal · 1 = forgot · 2 = got it
            </span>
          </div>
          {/* deck chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <DeckChip id="P0" label="P0 pack" active={deck === "P0" && phase !== "done"} count={RATTA_CARD_TOTALS.p0} onPick={startDeck} />
            <DeckChip id="all" label="All cards" active={deck === "all"} count={RATTA_CARD_TOTALS.cards} onPick={startDeck} />
            <DeckChip id="weak" label="Weak spots" active={deck === "weak"} count={mastery.weakList.length} onPick={startDeck} tone="rose" />
            <span className="mx-1 hidden h-4 w-px bg-border sm:block" />
            {catDecks.map((c) => (
              <DeckChip key={c.id} id={c.id} label={c.code} active={deck === c.id} count={RATTA_CARDS.filter((x) => x.cat === c.id).length} onPick={startDeck} title={c.name} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* the card / summary */}
      {phase === "done" || !card ? (
        <SessionSummary
          got={got}
          forgot={forgot}
          total={queue.length}
          deckLabel={deckLabel}
          onRestart={() => startDeck(deck)}
        />
      ) : (
        <div className="space-y-3">
          {/* progress row */}
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="shrink-0 text-[10.5px] font-bold">
              {idx + 1}/{queue.length}
            </Badge>
            <Progress value={((idx + (phase === "back" ? 0.5 : 0)) / queue.length) * 100} className="h-1.5" aria-label="Deck progress" />
            <span className="shrink-0 text-[10.5px] text-muted-foreground">
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{got}</span> got ·{" "}
              <span className="font-bold text-rose-600 dark:text-rose-400">{forgot}</span> forgot
            </span>
          </div>

          {/* flip card */}
          <div
            className="mx-auto w-full max-w-2xl cursor-pointer select-none"
            style={{ perspective: "1200px" }}
            onClick={() => phase === "front" && reveal()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                reveal();
              }
            }}
            aria-label="Flashcard — click or press space to reveal the answer"
          >
            <div
              className="relative min-h-[240px] transition-transform duration-500"
              style={{
                transformStyle: "preserve-3d",
                transform: phase === "back" ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* FRONT */}
              <div
                className="absolute inset-0 flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[9.5px] text-muted-foreground">
                    {RATTA_SYLLABUS.find((c) => c.id === card.cat)?.code ?? "?"} · {card.priority}
                  </Badge>
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                    <Eye className="h-3 w-3" /> tap to reveal
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-center">
                  <p className="text-center text-lg font-bold leading-snug sm:text-xl">{card.front}</p>
                </div>
                <div className="text-center text-[10px] text-muted-foreground">
                  recall it aloud, then reveal
                </div>
              </div>
              {/* BACK */}
              <div
                className="absolute inset-0 flex flex-col rounded-2xl border border-emerald-300/70 bg-emerald-50/60 p-6 shadow-sm dark:border-emerald-900/60 dark:bg-emerald-950/30"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="flex items-center justify-between">
                  <Badge
                    className="border-emerald-200 bg-emerald-100 text-[9.5px] text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                  >
                    answer
                  </Badge>
                  <span className="text-[10px] font-semibold text-muted-foreground">
                    {isMastered(cardStats[card.id]) ? "mastered ✓" : `recall ${cardStats[card.id]?.correct ?? 0}×`}
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-center">
                  <p className="text-center text-lg font-black leading-snug text-emerald-900 dark:text-emerald-200 sm:text-xl">
                    {card.back}
                  </p>
                </div>
                <div className="text-center text-[10px] text-muted-foreground">
                  grade honestly — the quiz will find the lies
                </div>
              </div>
            </div>
          </div>

          {/* grade buttons */}
          {phase === "front" ? (
            <div className="flex justify-center">
              <Button size="lg" className="gap-2" onClick={reveal}>
                <RotateCw className="h-4 w-4" />
                Reveal answer
              </Button>
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-2xl gap-3">
              <Button
                size="lg"
                variant="outline"
                className="flex-1 gap-2 border-rose-300 text-rose-700 hover:bg-rose-50 hover:text-rose-800 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950/40"
                onClick={() => grade(false)}
              >
                <X className="h-4 w-4" />
                Forgot it
                <kbd className="ml-1 rounded bg-muted px-1 text-[9px]">1</kbd>
              </Button>
              <Button
                size="lg"
                className="flex-1 gap-2 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
                onClick={() => grade(true)}
              >
                <Check className="h-4 w-4" />
                Got it
                <kbd className="ml-1 rounded bg-white/20 px-1 text-[9px]">2</kbd>
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

// ---------------- pieces ----------------

function DeckChip({
  id,
  label,
  count,
  active,
  onPick,
  tone,
  title,
}: {
  id: DeckId;
  label: string;
  count: number;
  active: boolean;
  onPick: (id: DeckId) => void;
  tone?: "rose";
  title?: string;
}) {
  return (
    <button
      onClick={() => onPick(id)}
      title={title}
      disabled={count === 0}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        active
          ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
          : tone === "rose"
            ? "border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950/40"
            : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
      )}
    >
      {label}
      <span className="text-[9px] font-black opacity-60">{count}</span>
    </button>
  );
}

function SessionSummary({
  got,
  forgot,
  total,
  deckLabel,
  onRestart,
}: {
  got: number;
  forgot: number;
  total: number;
  deckLabel: string;
  onRestart: () => void;
}) {
  const pct = total > 0 ? Math.round((got / total) * 100) : 0;
  const headline =
    pct === 100 ? "Flawless deck — every fact recalled." : pct >= 70 ? "Solid pass — patch the leaks." : "Leaky deck — this needs another pass today.";
  return (
    <Card className="border-emerald-200/70 dark:border-emerald-900/60">
      <CardContent className="p-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
          <Brain className="h-6 w-6" />
        </span>
        <div className="mt-3 text-xl font-black">
          {got}/{total} recalled · {pct}%
        </div>
        <p className="mt-1 text-[12.5px] text-muted-foreground">
          {headline} {deckLabel ? `(${deckLabel} deck)` : null}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Button onClick={onRestart} className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600">
            <RotateCw className="h-3.5 w-3.5" />
            Run the deck again
          </Button>
        </div>
        {forgot > 0 ? (
          <p className="mt-3 flex items-center justify-center gap-1 text-[11px] text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            {forgot} forgotten today → the 3-pass rule re-queues them at D0 → D3 → D14.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
