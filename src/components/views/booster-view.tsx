"use client";

import * as React from "react";
import {
  BOOSTER_PACKS,
  boosterStats,
  BOOSTER_LADDER,
  type BoosterPack,
} from "@/lib/data/booster-numericals";
import type { NumericalQuestion } from "@/lib/data/ez-numerical";
import { useNotesStore } from "@/store/notes-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sigma,
  Eye,
  EyeOff,
  BookOpen,
  Calculator,
  Lightbulb,
  Tag,
  TrendingUp,
  Trophy,
  Target,
  Zap,
  CheckCircle2,
  RotateCcw,
  ChevronRight,
  Layers,
  FlaskConical as FlaskConicalIcon,
  Droplets as DropletsIcon,
  Waves as WavesIcon,
  Atom as AtomIcon,
  Volume2 as Volume2Icon,
  Factory as FactoryIcon,
  Recycle as RecycleIcon,
  GlassWater as GlassWaterIcon,
  Trash2 as Trash2Icon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

// ----------------------------------------------------------------
// mastered-progress (localStorage — self-contained)
// ----------------------------------------------------------------

const MAST_KEY = "gate-es-boosters-mastered-v1";

function useMastered() {
  const [mastered, setMastered] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(MAST_KEY);
      if (raw) setMastered(JSON.parse(raw));
    } catch {
      /* corrupted store — start fresh */
    }
  }, []);

  const toggle = (id: string) => {
    setMastered((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(MAST_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable — state only */
      }
      return next;
    });
  };

  const reset = () => {
    setMastered({});
    try {
      localStorage.removeItem(MAST_KEY);
    } catch {
      /* ignore */
    }
    toast("Booster progress reset", {
      description: "All mastered flags cleared — full ladder available again.",
    });
  };

  return { mastered, toggle, reset };
}

// ----------------------------------------------------------------
// icon registry for pack cards
// ----------------------------------------------------------------

const PACK_ICONS: Record<string, typeof Sigma> = {
  FlaskConical: FlaskConicalIcon,
  Droplets: DropletsIcon,
  Waves: WavesIcon,
  Atom: AtomIcon,
  Volume2: Volume2Icon,
  Factory: FactoryIcon,
  Recycle: RecycleIcon,
  GlassWater: GlassWaterIcon,
  Trash2: Trash2Icon,
};

const diffColors: Record<NumericalQuestion["difficulty"], string> = {
  easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  hard: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400",
};

// ----------------------------------------------------------------
// main view
// ----------------------------------------------------------------

export function BoosterView() {
  const setView = useNotesStore((s) => s.setView);
  const { mastered, toggle, reset } = useMastered();

  const [selectedPack, setSelectedPack] = React.useState<string>(
    BOOSTER_PACKS[0].id
  );
  const [diffFilter, setDiffFilter] = React.useState("all");
  const [hideMastered, setHideMastered] = React.useState(false);
  const [revealAll, setRevealAll] = React.useState(false);

  const pack: BoosterPack =
    BOOSTER_PACKS.find((p) => p.id === selectedPack) ?? BOOSTER_PACKS[0];

  const visibleQuestions = pack.questions.filter((q) => {
    if (diffFilter !== "all" && q.difficulty !== diffFilter) return false;
    if (hideMastered && mastered[q.id]) return false;
    return true;
  });

  const masteredTotal = React.useMemo(
    () => allQ().filter((q) => mastered[q.id]).length,
    [mastered]
  );

  function allQ(): NumericalQuestion[] {
    return BOOSTER_PACKS.flatMap((p) => p.questions);
  }

  const globalPct = Math.round((masteredTotal / boosterStats.questions) * 100);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 px-1 pb-8">
      {/* ================= HERO — the score ladder ================= */}
      <Card className="overflow-hidden border-emerald-200/60 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-amber-500/10 p-5 dark:border-emerald-900/40">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
            <Trophy className="h-3 w-3" /> IISc Score Boosters
          </span>
          <Badge variant="outline" className="text-[10px] font-bold">
            standalone · strategy page
          </Badge>
          <Badge variant="outline" className="text-[10px] font-bold">
            {boosterStats.packs} packs · {boosterStats.questions} worked numericals
          </Badge>
        </div>
        <h1 className="mt-3 text-xl font-extrabold leading-tight text-foreground sm:text-2xl">
          The +8-10 marks ladder: memorisation ceiling → formula packs → IISc territory
        </h1>
        <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
          {BOOSTER_LADDER.note} Every question is a BOD/COD-style formula-substitution
          drill — high-weightage, analytical, and solvable in under a minute once the
          pattern is trained. This is the cheapest score on the entire paper.
        </p>

        {/* ladder strip */}
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <LadderStep
            label="Memory-only ceiling"
            value={BOOSTER_LADDER.memoryCeiling}
            sub="recalled facts & standards — MSQ chains still bite"
            tone="rose"
          />
          <LadderStep
            label="Formula packs unlock"
            value={BOOSTER_LADDER.formulaBonus}
            sub="BOD · COD · Streeter-Phelps · reactors · noise dB · WWTP · conversions"
            tone="amber"
          />
          <LadderStep
            label="Target band"
            value={BOOSTER_LADDER.passingBand}
            sub="≈ 97-98+ percentile zone (recent ES curves) — IISc shortlist territory"
            tone="emerald"
          />
        </div>

        {/* progress strip */}
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-border/60 bg-background/70 p-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <TrendingUp className="h-4 w-4 shrink-0 text-emerald-600" />
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                <span className="text-muted-foreground">
                  Booster ladder progress
                </span>
                <span className="tabular-nums text-foreground">
                  {masteredTotal}/{boosterStats.questions} mastered ({globalPct}%)
                </span>
              </div>
              <Progress value={globalPct} className="h-2" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className="h-8 gap-1 text-[11px]"
              onClick={() => setView("modelbook")}
            >
              <BookOpen className="h-3.5 w-3.5" /> MODEL Notebook
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 gap-1 text-[11px]"
              onClick={() => setView("formulas")}
            >
              <Sigma className="h-3.5 w-3.5" /> Formula sheet
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 gap-1 text-[11px] text-muted-foreground"
              onClick={reset}
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        </div>
      </Card>

      {/* ================= PACK GRID ================= */}
      <div>
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-muted-foreground">
          <Layers className="h-3.5 w-3.5" /> The 9 packs — pick a rung
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {BOOSTER_PACKS.map((p) => {
            const done = p.questions.filter((q) => mastered[q.id]).length;
            const Icon = PACK_ICONS[p.icon] ?? Sigma;
            const active = p.id === selectedPack;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPack(p.id)}
                className={cn(
                  "group relative overflow-hidden rounded-xl border p-3 text-left transition-all",
                  active
                    ? "border-emerald-500 bg-emerald-50/50 shadow-md dark:border-emerald-700 dark:bg-emerald-950/30"
                    : "border-border bg-background hover:border-emerald-300/60 hover:shadow-sm dark:hover:border-emerald-800"
                )}
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                      active
                        ? "bg-emerald-600 text-white"
                        : "bg-muted text-muted-foreground group-hover:bg-emerald-100 group-hover:text-emerald-700 dark:group-hover:bg-emerald-950/40"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 text-[9px] font-black",
                          active
                            ? "bg-emerald-600 text-white"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {p.code}
                      </span>
                      <span className="truncate text-[13px] font-bold text-foreground">
                        {p.title}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[10.5px] font-medium text-muted-foreground">
                      {p.blockLabel} · {p.weightage}
                    </div>
                    <div className="mt-1.5">
                      <div className="mb-0.5 flex items-center justify-between text-[9.5px] font-bold text-muted-foreground">
                        <span>{done}/{p.questions.length} mastered</span>
                        <span className="text-emerald-700 dark:text-emerald-400">
                          drill →
                        </span>
                      </div>
                      <Progress
                        value={(done / p.questions.length) * 100}
                        className="h-1.5"
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= SELECTED PACK DRILL ================= */}
      <Card className="overflow-hidden">
        {/* pack header */}
        <div className="border-b border-border bg-gradient-to-r from-emerald-500/10 to-transparent p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-black text-white">
              {pack.code}
            </span>
            <h2 className="text-lg font-extrabold text-foreground">{pack.title}</h2>
            <Badge variant="outline" className="text-[10px] font-bold">
              {pack.blockLabel}
            </Badge>
            <Badge
              className="bg-amber-100 text-[10px] font-bold text-amber-800 dark:bg-amber-950/40 dark:text-amber-400"
            >
              {pack.weightage} at stake
            </Badge>
          </div>
          <p className="mt-1 text-[12.5px] text-muted-foreground">
            {pack.tagline}
          </p>
          <div className="mt-2 flex gap-1.5 text-[11.5px] leading-relaxed text-foreground/80">
            <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span>
              <strong className="font-semibold">Why it pays:</strong>{" "}
              {pack.whyItPays}
            </span>
          </div>
        </div>

        {/* filter bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 px-4 py-2.5">
          <Select
            value={selectedPack}
            onValueChange={(v) => setSelectedPack(v)}
          >
            <SelectTrigger className="h-8 w-[210px] text-[12px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {BOOSTER_PACKS.map((p) => (
                <SelectItem key={p.id} value={p.id} className="text-[12px]">
                  {p.code} · {p.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={diffFilter}
            onValueChange={(v) => setDiffFilter(v)}
          >
            <SelectTrigger className="h-8 w-[130px] text-[12px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-[12px]">
                All levels
              </SelectItem>
              <SelectItem value="easy" className="text-[12px]">
                Easy
              </SelectItem>
              <SelectItem value="medium" className="text-[12px]">
                Medium
              </SelectItem>
              <SelectItem value="hard" className="text-[12px]">
                Hard
              </SelectItem>
            </SelectContent>
          </Select>
          <label className="flex cursor-pointer items-center gap-1.5 text-[11.5px] font-semibold text-muted-foreground">
            <Switch checked={hideMastered} onCheckedChange={setHideMastered} />
            Hide mastered
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 text-[11.5px] font-semibold text-muted-foreground">
            <Switch checked={revealAll} onCheckedChange={setRevealAll} />
            Reveal all solutions
          </label>
          <span className="ml-auto text-[11px] font-bold text-muted-foreground">
            {visibleQuestions.length} question
            {visibleQuestions.length === 1 ? "" : "s"} shown
          </span>
        </div>

        {/* question list */}
        <div className="space-y-3 p-4">
          {visibleQuestions.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border p-8 text-center">
              <Zap className="h-6 w-6 text-emerald-600" />
              <div className="text-[13px] font-bold text-foreground">
                {pack.title} — fully mastered
              </div>
              <div className="text-[12px] text-muted-foreground">
                Every question in this pack is flagged mastered under the current
                filter. Toggle off "Hide mastered" to revisit, or move to the next
                rung of the ladder.
              </div>
            </div>
          ) : (
            visibleQuestions.map((q) => (
              <BoosterQuestionCard
                key={q.id}
                q={q}
                forceReveal={revealAll}
                mastered={!!mastered[q.id]}
                onToggleMastered={() => {
                  toggle(q.id);
                  if (!mastered[q.id]) {
                    toast.success("Mastered", {
                      description: `${q.subtopic} — one more mark locked in.`,
                    });
                  }
                }}
              />
            ))
          )}
        </div>
      </Card>

      {/* how to use */}
      <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4 text-[12.5px] text-muted-foreground">
        <div className="mb-1.5 flex items-center gap-1.5 font-bold text-foreground">
          <Lightbulb className="h-4 w-4 text-amber-500" /> How to run the ladder
        </div>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Attempt each question <strong>before</strong> revealing — the ladder only
            pays when you take the 40-second hit yourself.
          </li>
          <li>
            Read the <strong>formula box first</strong> (right column), then the
            concept, then the steps — that ordering is how the pattern gets stored.
          </li>
          <li>
            Flag <strong>Mastered</strong> only when you can redo it cold tomorrow —
            progress persists in this browser.
          </li>
          <li>
            Each pack ends with its <strong>tip anchors</strong> (ln2, ln3, 10^1.5,
            2.78, +3 dB, 64/32…) — these mini-facts are half the marks on their own.
          </li>
          <li>
            When a pack is done, jump to the{" "}
            <button
              className="font-bold text-primary underline underline-offset-2"
              onClick={() => setView("modelbook")}
            >
              MODEL Notebook
            </button>{" "}
            for the PYQ-anchored version of the same clusters.
          </li>
        </ul>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------
// ladder step chip
// ----------------------------------------------------------------

function LadderStep({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "rose" | "amber" | "emerald";
}) {
  const tones = {
    rose: "border-rose-200 bg-rose-50/60 dark:border-rose-900/40 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300",
    amber:
      "border-amber-200 bg-amber-50/60 dark:border-amber-900/40 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300",
    emerald:
      "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/40 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300",
  };
  return (
    <div className={cn("rounded-xl border p-3", tones[tone])}>
      <div className="text-[9.5px] font-black uppercase tracking-wide opacity-80">
        {label}
      </div>
      <div className="mt-0.5 text-xl font-black tabular-nums leading-none">
        {value}
      </div>
      <div className="mt-1 text-[10.5px] font-medium leading-snug text-foreground/70">
        {sub}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------
// question card
// ----------------------------------------------------------------

function BoosterQuestionCard({
  q,
  forceReveal,
  mastered,
  onToggleMastered,
}: {
  q: NumericalQuestion;
  forceReveal: boolean;
  mastered: boolean;
  onToggleMastered: () => void;
}) {
  const [revealed, setRevealed] = React.useState(false);
  const show = forceReveal || revealed;

  React.useEffect(() => {
    setRevealed(forceReveal);
  }, [forceReveal]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background shadow-sm transition-shadow hover:shadow-md">
      {/* header strip */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
        <Badge
          className={cn("h-5 text-[10px] font-bold capitalize", diffColors[q.difficulty])}
        >
          {q.difficulty}
        </Badge>
        {q.marks ? (
          <Badge variant="outline" className="h-5 text-[10px]">
            {q.marks}-mark
          </Badge>
        ) : null}
        <Badge variant="outline" className="h-5 max-w-[300px] truncate text-[10px] text-muted-foreground">
          {q.subtopic}
        </Badge>
        <div className="ml-auto flex items-center gap-1.5">
          <label className="flex cursor-pointer select-none items-center gap-1.5 rounded-md px-1.5 py-1 text-[11px] font-bold">
            <button
              type="button"
              role="checkbox"
              aria-checked={mastered}
              onClick={onToggleMastered}
              className={cn(
                "flex shrink-0 items-center justify-center rounded border transition-colors",
                mastered
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-border bg-background hover:border-emerald-500"
              )}
              style={{ height: 18, width: 18 }}
            >
              {mastered ? <CheckCircle2 className="h-3 w-3" /> : null}
            </button>
            <span
              className={cn(
                mastered ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"
              )}
            >
              {mastered ? "Mastered" : "Mark mastered"}
            </span>
          </label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setRevealed((v) => !v)}
            className="h-7 gap-1 text-xs"
          >
            {show ? (
              <>
                <EyeOff className="h-3.5 w-3.5" /> Hide
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" /> Reveal
              </>
            )}
          </Button>
        </div>
      </div>

      {/* body */}
      <div className="grid gap-3 p-4 lg:grid-cols-[1fr_300px]">
        {/* LEFT: question → concept → symbols → solution */}
        <div className="min-w-0 space-y-3">
          {q.inspiredBy ? (
            <div className="rounded-md border border-violet-200 bg-violet-50/60 px-2.5 py-1.5 text-[11px] text-violet-700 dark:border-violet-900/50 dark:bg-violet-950/20 dark:text-violet-300">
              <span className="font-semibold">PYQ lineage:</span> {q.inspiredBy}
            </div>
          ) : null}

          {/* question text */}
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              <BookOpen className="h-3.5 w-3.5" /> Question
            </div>
            <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-foreground">
              {q.question}
            </p>
          </div>

          {/* concept */}
          <div className="rounded-md border border-sky-200 bg-sky-50/60 p-2.5 dark:border-sky-900/40 dark:bg-sky-950/20">
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400">
              <Lightbulb className="h-3.5 w-3.5" /> Concept
            </div>
            <p className="text-[12.5px] leading-relaxed text-foreground/85">
              {q.concept}
            </p>
          </div>

          {/* symbols */}
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              <Tag className="h-3.5 w-3.5" /> Symbols &amp; Units
            </div>
            <div className="overflow-hidden rounded-md border border-border">
              <table className="w-full text-[12px]">
                <thead className="bg-muted/40 text-[10px] uppercase text-muted-foreground">
                  <tr>
                    <th className="px-2 py-1 text-left font-semibold">Symbol</th>
                    <th className="px-2 py-1 text-left font-semibold">Meaning</th>
                    <th className="px-2 py-1 text-left font-semibold">Unit</th>
                    <th className="px-2 py-1 text-left font-semibold">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {q.symbols.map((s, i) => (
                    <tr key={i} className="bg-background/60">
                      <td className="px-2 py-1 font-mono font-bold text-violet-700 dark:text-violet-400">
                        {s.symbol}
                      </td>
                      <td className="px-2 py-1 text-foreground/85">{s.name}</td>
                      <td className="px-2 py-1 font-mono text-[11px] text-muted-foreground">
                        {s.unit}
                      </td>
                      <td className="px-2 py-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                        {s.value ?? "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* solution */}
          <AnimatePresence>
            {show ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="rounded-md border border-emerald-500/40 bg-emerald-50/70 p-3 dark:bg-emerald-950/20">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                    <Calculator className="h-3.5 w-3.5" /> Step-by-step Solution
                  </div>
                  <ol className="space-y-1 text-[12.5px] leading-relaxed text-foreground/90">
                    {q.steps.map((s, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre-wrap">{s}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-2 flex items-center gap-1.5 rounded-md border border-emerald-500/50 bg-emerald-100/70 px-2.5 py-1.5 dark:bg-emerald-900/30">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                      Answer:
                    </span>
                    <span className="font-mono text-[12.5px] font-bold text-foreground">
                      {q.answer}
                    </span>
                  </div>
                  {q.tip ? (
                    <div className="mt-2 flex gap-1.5 text-[11.5px] text-foreground/80">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <span>
                        <strong className="font-semibold">Trap / Tip:</strong>{" "}
                        {q.tip}
                      </span>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* RIGHT: formulas */}
        <aside className="space-y-2 lg:border-l lg:border-border lg:pl-3">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-fuchsia-700 dark:text-fuchsia-400">
            <Sigma className="h-3.5 w-3.5" /> Formula{q.formulas.length > 1 ? "s" : ""} used
          </div>
          {q.formulas.map((f, i) => (
            <div
              key={i}
              className="rounded-md border border-fuchsia-200 bg-fuchsia-50/60 p-2.5 dark:border-fuchsia-900/40 dark:bg-fuchsia-950/20"
            >
              <div className="text-[11px] font-bold text-fuchsia-800 dark:text-fuchsia-300">
                {f.name}
              </div>
              <div className="mt-1 break-words rounded bg-background/80 px-2 py-1.5 font-mono text-[12.5px] leading-relaxed text-foreground">
                {f.expression}
              </div>
              {f.note ? (
                <div className="mt-1 text-[11px] text-muted-foreground">{f.note}</div>
              ) : null}
            </div>
          ))}
          <div className="flex items-center gap-1.5 rounded-md border border-dashed border-border px-2 py-1.5 text-[10.5px] text-muted-foreground">
            <ChevronRight className="h-3 w-3" />
            drill target: under 60 s cold
          </div>
        </aside>
      </div>
    </div>
  );
}