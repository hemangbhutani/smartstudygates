"use client";

// ============================================================
// FLASHCARDS — whole-syllabus flip-card revision
// ------------------------------------------------------------
// Standalone study tool driven by the gate-es data layer.
// Cascading filters (cluster -> block -> topic, plus card kind)
// over ALL_FLASHCARDS, with known/unknown tracking, shuffle,
// keyboard control and a deck-complete accuracy summary.
// ============================================================

import * as React from "react";
import {
  ALL_FLASHCARDS,
  BLOCK_META,
  BLOCK_TOPICS,
  CLUSTERS,
  CLUSTER_BLOCKS,
  TOPIC_META,
  type GFlashcard,
} from "@/lib/data/gate-es";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Layers3,
  Lightbulb,
  RotateCcw,
  Shuffle,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// ---------- card kinds ----------

type Kind = GFlashcard["kind"];
type KindFilter = Kind | "all";

const KIND_ORDER: Kind[] = ["takeaway", "formula", "trap", "tip"];

/** takeaway = cyan-600 #0891b2 · formula = amber-600 #d97706
 *  trap = rose-600 #e11d48 · tip = emerald-600 #059669 */
const KIND_META: Record<
  Kind,
  { label: string; plural: string; badge: string; accent: string }
> = {
  takeaway: {
    label: "Takeaway",
    plural: "Takeaways",
    badge:
      "border-cyan-200 bg-cyan-50 text-cyan-600 dark:border-cyan-900 dark:bg-cyan-950/50 dark:text-cyan-400",
    accent: "border-cyan-300/70 dark:border-cyan-800/70",
  },
  formula: {
    label: "Formula",
    plural: "Formulas",
    badge:
      "border-amber-200 bg-amber-50 text-amber-600 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-400",
    accent: "border-amber-300/70 dark:border-amber-800/70",
  },
  trap: {
    label: "Trap",
    plural: "Traps",
    badge:
      "border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-400",
    accent: "border-rose-300/70 dark:border-rose-800/70",
  },
  tip: {
    label: "Tip",
    plural: "Tips",
    badge:
      "border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400",
    accent: "border-emerald-300/70 dark:border-emerald-800/70",
  },
};

/** all cards grouped by topic, once — deck assembly walks registry order */
const CARDS_BY_TOPIC: Map<string, GFlashcard[]> = (() => {
  const m = new Map<string, GFlashcard[]>();
  for (const f of ALL_FLASHCARDS) {
    const list = m.get(f.topicId);
    if (list) list.push(f);
    else m.set(f.topicId, [f]);
  }
  return m;
})();

// ---------- deterministic shuffle (stable per seed) ----------

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const rnd = mulberry32(seed);
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

export function FlashcardsView() {
  // ----- cascading filters -----
  const [clusterFilter, setClusterFilter] = React.useState<string>("water");
  const [blockFilter, setBlockFilter] = React.useState<string>("all");
  const [topicFilter, setTopicFilter] = React.useState<string>("all");
  const [kindFilter, setKindFilter] = React.useState<string>("all");

  // ----- deck state -----
  const [index, setIndex] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [shuffled, setShuffled] = React.useState(false);
  const [seed, setSeed] = React.useState(1);
  const [known, setKnown] = React.useState<ReadonlySet<string>>(new Set());
  const [unknown, setUnknown] = React.useState<ReadonlySet<string>>(new Set());

  // ----- option lists (cluster -> block -> topic cascade) -----
  const blockOptions = React.useMemo(
    () =>
      clusterFilter === "all"
        ? CLUSTERS.flatMap((c) => CLUSTER_BLOCKS(c.id))
        : CLUSTER_BLOCKS(clusterFilter),
    [clusterFilter]
  );

  const blockSel =
    blockFilter !== "all" && !blockOptions.some((b) => b.id === blockFilter)
      ? "all"
      : blockFilter;

  const topicGroups = React.useMemo(
    () =>
      blockOptions
        .filter((b) => blockSel === "all" || b.id === blockSel)
        .map((b) => ({ block: b, topics: BLOCK_TOPICS(b.id) })),
    [blockOptions, blockSel]
  );

  const topicOptions = React.useMemo(
    () => topicGroups.flatMap((g) => g.topics),
    [topicGroups]
  );

  const topicSel =
    topicFilter !== "all" && !topicOptions.some((t) => t.id === topicFilter)
      ? "all"
      : topicFilter;

  // ----- deck (syllabus order, or seeded shuffle) -----
  const locationCards = React.useMemo(() => {
    const out: GFlashcard[] = [];
    for (const { topics } of topicGroups) {
      for (const t of topics) {
        if (topicSel !== "all" && t.id !== topicSel) continue;
        const list = CARDS_BY_TOPIC.get(t.id);
        if (list) out.push(...list);
      }
    }
    return out;
  }, [topicGroups, topicSel]);

  const kindCounts = React.useMemo(() => {
    const m = new Map<Kind, number>();
    for (const c of locationCards) m.set(c.kind, (m.get(c.kind) ?? 0) + 1);
    return m;
  }, [locationCards]);

  const availableKinds = React.useMemo(
    () => KIND_ORDER.filter((k) => (kindCounts.get(k) ?? 0) > 0),
    [kindCounts]
  );

  // if the chosen kind is not present in the current location set, fall back to "all"
  const kindSel: KindFilter =
    kindFilter !== "all" && availableKinds.includes(kindFilter as Kind)
      ? (kindFilter as Kind)
      : "all";

  const deck = React.useMemo(() => {
    const base =
      kindSel === "all"
        ? locationCards
        : locationCards.filter((c) => c.kind === kindSel);
    return shuffled ? seededShuffle(base, seed) : base;
  }, [locationCards, kindSel, shuffled, seed]);

  const deckTopicCount = React.useMemo(
    () => new Set(deck.map((c) => c.topicId)).size,
    [deck]
  );
  const knownCount = React.useMemo(
    () => deck.reduce((n, c) => (known.has(c.id) ? n + 1 : n), 0),
    [deck, known]
  );
  const unknownCount = React.useMemo(
    () => deck.reduce((n, c) => (unknown.has(c.id) ? n + 1 : n), 0),
    [deck, unknown]
  );
  const leftCount = Math.max(0, deck.length - knownCount - unknownCount);

  const atEnd = deck.length > 0 && index >= deck.length;
  const current =
    deck.length === 0 || atEnd ? null : deck[Math.min(index, deck.length - 1)];
  const marked = knownCount + unknownCount;
  const accuracyPct = marked > 0 ? Math.round((knownCount / marked) * 100) : null;

  // ----- handlers -----

  const resetPosition = () => {
    setIndex(0);
    setFlipped(false);
  };

  const onClusterChange = (v: string) => {
    setClusterFilter(v);
    setBlockFilter("all");
    setTopicFilter("all");
    resetPosition();
  };
  const onBlockChange = (v: string) => {
    setBlockFilter(v);
    setTopicFilter("all");
    resetPosition();
  };
  const onTopicChange = (v: string) => {
    setTopicFilter(v);
    resetPosition();
  };
  const onKindChange = (v: string) => {
    setKindFilter(v);
    resetPosition();
  };
  const resetAllFilters = () => {
    setClusterFilter("all");
    setBlockFilter("all");
    setTopicFilter("all");
    setKindFilter("all");
    resetPosition();
  };

  const goNext = React.useCallback(() => {
    setFlipped(false);
    setIndex((i) => Math.min(i + 1, deck.length));
  }, [deck.length]);

  const goPrev = React.useCallback(() => {
    setFlipped(false);
    setIndex((i) => Math.max(0, Math.min(i, deck.length) - 1));
  }, [deck.length]);

  const shuffleDeck = () => {
    setShuffled(true);
    setSeed((s) => s + 1);
    resetPosition();
    toast.success("Deck shuffled — random order");
  };

  const restartDeck = () => {
    setShuffled(false);
    setIndex(0);
    setFlipped(false);
    setKnown(new Set());
    setUnknown(new Set());
  };

  const markKnown = () => {
    if (!current) return;
    const id = current.id;
    setKnown((s) => new Set(s).add(id));
    setUnknown((s) => {
      const n = new Set(s);
      n.delete(id);
      return n;
    });
    goNext();
  };

  const markUnknown = () => {
    if (!current) return;
    const id = current.id;
    setUnknown((s) => new Set(s).add(id));
    setKnown((s) => {
      const n = new Set(s);
      n.delete(id);
      return n;
    });
    goNext();
  };

  const onCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      setFlipped((v) => !v);
    }
  };

  // arrow-key navigation, except while form controls / menus are in use
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (!el) return;
      const tag = el.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        el.isContentEditable
      )
        return;
      const role = el.getAttribute("role");
      if (
        role === "combobox" ||
        role === "listbox" ||
        role === "option" ||
        role === "menu" ||
        role === "menuitem" ||
        role === "dialog"
      )
        return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const clusterLabel =
    clusterFilter === "all"
      ? "All clusters"
      : (CLUSTERS.find((c) => c.id === clusterFilter)?.short ?? "Cluster");

  // ----- render -----

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* header */}
      <div className="border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <Layers3 className="h-5 w-5 text-amber-500" aria-hidden="true" />
          <h1 className="text-2xl font-extrabold tracking-tight">Flashcards</h1>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Rapid-fire revision across the whole GATE ES syllabus — takeaways,
          formulas, traps and tips from every deep topic, cluster by cluster.
        </p>
        <p className="mt-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {plural(deck.length, "card")} match your filters · deck built from {" "}
          {plural(deckTopicCount, "topic")}
        </p>
      </div>

      {/* cascading filters */}
      <div className="sticky top-14 z-10 -mx-2 mt-3 rounded-lg border border-border bg-background/90 px-3 py-2.5 shadow-sm backdrop-blur-md">
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <Select
            value={clusterFilter}
            onValueChange={onClusterChange}
          >
            <SelectTrigger
              aria-label="Filter flashcards by cluster"
              className="col-span-2 h-10 w-full min-w-0 text-xs sm:w-[220px]"
            >
              <SelectValue placeholder="Cluster" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All clusters</SelectItem>
              {CLUSTERS.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={blockSel} onValueChange={onBlockChange}>
            <SelectTrigger
              aria-label="Filter flashcards by block"
              className="h-10 w-full min-w-0 text-xs sm:w-[210px]"
            >
              <SelectValue placeholder="Block" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                All blocks ({blockOptions.length})
              </SelectItem>
              {clusterFilter === "all"
                ? CLUSTERS.map((c) => (
                    <SelectGroup key={c.id}>
                      <SelectLabel className="text-[10px] font-bold uppercase tracking-wider">
                        {c.short}
                      </SelectLabel>
                      {CLUSTER_BLOCKS(c.id).map((b) => (
                        <SelectItem key={b.id} value={b.id}>
                          {b.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))
                : blockOptions.map((b) => (
                    <SelectItem key={b.id} value={b.id}>
                      {b.label}
                    </SelectItem>
                  ))}
            </SelectContent>
          </Select>

          <Select value={topicSel} onValueChange={onTopicChange}>
            <SelectTrigger
              aria-label="Filter flashcards by topic"
              className="h-10 w-full min-w-0 text-xs sm:w-[210px]"
            >
              <SelectValue placeholder="Topic" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                All topics ({topicOptions.length})
              </SelectItem>
              {topicGroups.map(({ block, topics }) =>
                topics.length === 0 ? null : (
                  <SelectGroup key={block.id}>
                    {topicGroups.length > 1 ? (
                      <SelectLabel className="text-[10px] font-bold uppercase tracking-wider">
                        {block.label}
                      </SelectLabel>
                    ) : null}
                    {topics.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                )
              )}
            </SelectContent>
          </Select>

          <Select
            value={kindSel}
            onValueChange={onKindChange}
            disabled={availableKinds.length === 0}
          >
            <SelectTrigger
              aria-label="Filter flashcards by card kind"
              className="col-span-2 h-10 w-full min-w-0 text-xs sm:w-[170px]"
            >
              <SelectValue placeholder="Kind" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                All kinds ({locationCards.length})
              </SelectItem>
              {availableKinds.map((k) => (
                <SelectItem key={k} value={k}>
                  {KIND_META[k].plural} ({kindCounts.get(k) ?? 0})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {deck.length === 0 ? (
        /* ----- empty state ----- */
        <div className="mt-6 rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center">
          <p className="text-sm font-bold text-foreground">
            No flashcards match these filters
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-muted-foreground">
            Deep flashcard content has not reached this slice of the syllabus
            yet — the notes-only clusters have no cards for now. Try widening
            the filters: pick All clusters, another block, or set kind back to
            All kinds.
          </p>
          <Button
            variant="outline"
            className="mt-4 h-11 gap-1.5"
            onClick={resetAllFilters}
            aria-label="Reset all filters to show every flashcard"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset filters
          </Button>
        </div>
      ) : atEnd ? (
        /* ----- deck complete summary ----- */
        <Card className="mt-6">
          <CardContent className="flex flex-col items-center gap-5 p-6 text-center">
            <div className="flex items-center gap-2">
              <CheckCircle2
                className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <h2 className="text-lg font-extrabold tracking-tight">
                Deck complete
              </h2>
            </div>
            <div>
              <div className="text-5xl font-black tabular-nums tracking-tight text-emerald-600 dark:text-emerald-400">
                {accuracyPct === null ? "—" : `${accuracyPct}%`}
              </div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                accuracy · known / (known + unknown)
              </div>
            </div>
            <div className="grid w-full grid-cols-3 gap-2">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-lg font-black tabular-nums text-emerald-600 dark:text-emerald-400">
                  {knownCount}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Known
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-lg font-black tabular-nums text-rose-600 dark:text-rose-400">
                  {unknownCount}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Unknown
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-lg font-black tabular-nums text-muted-foreground">
                  {leftCount}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Unmarked
                </div>
              </div>
            </div>
            <p className="text-[12px] text-muted-foreground">
              {clusterLabel} · {plural(deck.length, "card")} from {" "}
              {plural(deckTopicCount, "topic")}.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button
                className="h-11 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
                onClick={restartDeck}
                aria-label="Restart this deck from the first card and clear marks"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Restart
                deck
              </Button>
              <Button
                variant="outline"
                className="h-11 gap-1.5"
                onClick={goPrev}
                aria-label="Go back to the last card"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Back to
                last card
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : current ? (
        /* ----- active card ----- */
        <div className="mt-5">
          {/* meta row */}
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <Badge
              className={cn(
                "h-5 border px-2 text-[10px] font-bold uppercase tracking-wider",
                KIND_META[current.kind].badge
              )}
            >
              {KIND_META[current.kind].label}
            </Badge>
            <span className="min-w-0 truncate text-[11px] font-medium text-muted-foreground">
              {TOPIC_META(current.topicId)?.label ?? current.topicId} · {" "}
              {BLOCK_META(current.blockId)?.label ?? current.blockId}
            </span>
            <span
              className="ml-auto shrink-0 text-[11px] font-bold tabular-nums text-muted-foreground"
              aria-live="polite"
            >
              {index + 1} / {deck.length}
            </span>
          </div>

          {/* progress line */}
          <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              {knownCount} known
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="font-semibold text-rose-600 dark:text-rose-400">
              {unknownCount} unknown
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="font-semibold text-muted-foreground">
              {leftCount} left
            </span>
          </div>

          {/* flip card */}
          <div
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={`Flashcard ${index + 1} of ${deck.length} — ${
              flipped ? "answer shown, activate to hide" : "activate to reveal the answer"
            }`}
            onClick={() => setFlipped((v) => !v)}
            onKeyDown={onCardKeyDown}
            className="relative h-72 w-full cursor-pointer select-none rounded-2xl outline-none [perspective:1400px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-80"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <motion.div
                  className="absolute inset-0 [transform-style:preserve-3d]"
                  initial={false}
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                >
                  {/* front */}
                  <div
                    className={cn(
                      "absolute inset-0 rounded-2xl border-2 bg-gradient-to-br from-card to-muted/40 text-card-foreground shadow-lg [backface-visibility:hidden]",
                      KIND_META[current.kind].accent
                    )}
                  >
                    <div className="absolute left-3.5 top-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <CircleHelp className="h-3.5 w-3.5" aria-hidden="true" />
                      Question
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden p-6 pb-9 pt-10">
                      <div className="max-h-full w-full overflow-y-auto scroll-pretty px-2 text-center text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                        {current.front}
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3.5 text-[10px] text-muted-foreground">
                      Click or press Space to flip
                    </div>
                  </div>
                  {/* back */}
                  <div
                    className={cn(
                      "absolute inset-0 rounded-2xl border-2 bg-gradient-to-br from-muted/50 to-card text-card-foreground shadow-lg [backface-visibility:hidden] [transform:rotateY(180deg)]",
                      KIND_META[current.kind].accent
                    )}
                  >
                    <div className="absolute left-3.5 top-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                      Answer
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden p-6 pb-9 pt-10">
                      <div className="max-h-full w-full overflow-y-auto scroll-pretty whitespace-pre-line px-2 text-center text-[15px] font-medium leading-relaxed">
                        {current.back}
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3.5 text-[10px] text-muted-foreground">
                      Click or press Space to flip back
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* navigation + deck controls */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Button
              variant="outline"
              className="h-11 gap-1.5"
              onClick={goPrev}
              disabled={index === 0}
              aria-label="Previous card"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Prev
            </Button>
            <Button
              variant="outline"
              className="h-11 gap-1.5"
              onClick={goNext}
              disabled={atEnd}
              aria-label="Next card"
            >
              Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant={shuffled ? "default" : "outline"}
              className="h-11 gap-1.5"
              onClick={shuffleDeck}
              aria-label="Shuffle the deck into a random order"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" /> Shuffle
            </Button>
            <Button
              variant="ghost"
              className="h-11 gap-1.5"
              onClick={restartDeck}
              aria-label="Restart the deck and clear known and unknown marks"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Restart
            </Button>
          </div>

          {/* grading */}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="h-11 gap-1.5 border-rose-300 text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-800 dark:hover:bg-rose-950/40"
              onClick={markUnknown}
              aria-label="Mark the current card as unknown"
            >
              <X className="h-4 w-4" aria-hidden="true" /> Mark unknown
            </Button>
            <Button
              className="h-11 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
              onClick={markKnown}
              aria-label="Mark the current card as known"
            >
              <Check className="h-4 w-4" aria-hidden="true" /> Mark known
            </Button>
          </div>

          {/* progress bar */}
          <div
            className="mt-4 h-1 w-full overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={deck.length}
            aria-valuenow={index + 1}
            aria-label="Deck progress"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
              style={{ width: `${((index + 1) / deck.length) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            Space flips the card · arrow keys navigate
          </p>
        </div>
      ) : null}
    </div>
  );
}