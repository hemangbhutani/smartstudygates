"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  ezNumericals,
  numericalStats,
  getNumericalsBySubject,
  type NumericalQuestion,
} from "@/lib/data/ez-numerical";
import { subjects, getModule, getTopicMeta } from "@/lib/data";
import type { QKind } from "@/lib/data/ez-numerical";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
  ChevronDown,
  ChevronUp,
  Filter,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  FlaskConical,
  Microscope,
  BookOpen,
  Calculator,
  Lightbulb,
  Tag,
  Hash,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const diffColors: Record<
  NumericalQuestion["difficulty"],
  string
> = {
  easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  hard: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400",
};

const kindMeta: Record<
  QKind,
  { label: string; icon: typeof Tag; color: string }
> = {
  pyq: {
    label: "GATE PYQ",
    icon: Hash,
    color: "bg-rose-500 text-white",
  },
  example: {
    label: "Example",
    icon: Sparkles,
    color: "bg-violet-500 text-white",
  },
};

export function EZNumericalView() {
  const subject = useNotesStore((s) => s.subject);
  const setView = useNotesStore((s) => s.setView);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);

  const [moduleFilter, setModuleFilter] = React.useState("all");
  const [topicFilter, setTopicFilter] = React.useState("all");
  const [diffFilter, setDiffFilter] = React.useState("all");
  const [kindFilter, setKindFilter] = React.useState("all");
  const [revealAll, setRevealAll] = React.useState(false);
  const [openTopic, setOpenTopic] = React.useState<string | null>(null);

  const subjectData = subjects.find((s) => s.id === subject)!;
  const subjectMods = subjectData.moduleIds
    .map((mid) => getModule(mid)!)
    .filter(Boolean);
  const subjectTopics = getTopicMeta
    ? subjectMods.flatMap((m) =>
        m.topicIds.map((tid) => ({ tid, moduleId: m.id, title: getTopicMeta(tid)?.title ?? tid }))
      )
    : [];

  const subjectNumericals = getNumericalsBySubject(subject);

  // Apply module/topic/diff/kind filters at the question level
  const filteredTopics = subjectNumericals
    .map((tn) => ({
      ...tn,
      questions: tn.questions.filter((q) => {
        const topic = getTopicMeta(tn.topicId);
        if (!topic) return false;
        if (moduleFilter !== "all" && topic.moduleId !== moduleFilter) return false;
        if (topicFilter !== "all" && tn.topicId !== topicFilter) return false;
        if (diffFilter !== "all" && q.difficulty !== diffFilter) return false;
        if (kindFilter !== "all" && q.kind !== kindFilter) return false;
        return true;
      }),
    }))
    .filter((tn) => tn.questions.length > 0);

  const totalFilteredQ = filteredTopics.reduce((n, t) => n + t.questions.length, 0);

  const resetFilters = () => {
    setModuleFilter("all");
    setTopicFilter("all");
    setDiffFilter("all");
    setKindFilter("all");
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-sm">
            <Sigma className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            EZNumerical — Practice Lab
          </h1>
          <Badge variant="outline" className="h-5 text-[10px] font-bold">
            {numericalStats.totalQuestions} questions
          </Badge>
        </div>
        <p className="mt-1.5 max-w-3xl text-[13px] text-muted-foreground">
          Every numerical is laid out <strong>Section → Module → Topic → Subtopic</strong>.
          For each question: <strong>formula on the right</strong>, concept explained in
          plain English, <strong>symbol & unit legend</strong> below the question, and a
          step-by-step solution. Real <strong>GATE PYQs</strong> are tagged; extra{" "}
          <strong>Examples</strong> are labelled with the PYQ they were inspired by.
        </p>
      </div>

      {/* Stats strip */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCard
          icon={Hash}
          label="PYQs"
          value={numericalStats.pyqCount}
          tone="rose"
        />
        <StatCard
          icon={Sparkles}
          label="Examples"
          value={numericalStats.exampleCount}
          tone="violet"
        />
        <StatCard
          icon={BookOpen}
          label="Topics covered"
          value={numericalStats.totalTopics}
          tone="emerald"
        />
        <StatCard
          icon={TrendingUp}
          label="Showing now"
          value={totalFilteredQ}
          tone="amber"
        />
      </div>

      {/* Filters */}
      <div className="sticky top-14 z-10 -mx-2 mt-3 rounded-lg border border-border bg-background/85 px-3 py-2.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
            <Filter className="h-3.5 w-3.5" /> Filter:
          </span>
          <Select value={moduleFilter} onValueChange={setModuleFilter}>
            <SelectTrigger className="h-8 w-[210px] text-xs">
              <SelectValue placeholder="Module" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Modules</SelectItem>
              {subjectMods.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  M{m.order}. {m.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={topicFilter} onValueChange={setTopicFilter}>
            <SelectTrigger className="h-8 w-[240px] text-xs">
              <SelectValue placeholder="Topic" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Topics</SelectItem>
              {subjectTopics.map((t) => (
                <SelectItem key={t.tid} value={t.tid}>
                  {t.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={diffFilter} onValueChange={setDiffFilter}>
            <SelectTrigger className="h-8 w-[120px] text-xs">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Diff.</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
          <Select value={kindFilter} onValueChange={setKindFilter}>
            <SelectTrigger className="h-8 w-[120px] text-xs">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">PYQ + Example</SelectItem>
              <SelectItem value="pyq">PYQ only</SelectItem>
              <SelectItem value="example">Examples only</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="h-8 gap-1 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setRevealAll((v) => !v);
                toast.success(
                  revealAll ? "Solutions hidden" : "All solutions revealed"
                );
              }}
              className="h-8 gap-1.5 text-xs"
            >
              {revealAll ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> Hide all
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" /> Reveal all
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Topic sections */}
      <div className="mt-4 space-y-4">
        {filteredTopics.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
            No numericals match your filters. Try resetting.
          </div>
        ) : (
          filteredTopics.map((tn) => {
            const topicMeta = getTopicMeta(tn.topicId);
            const mod = topicMeta ? getModule(topicMeta.moduleId) : null;
            const isOpen = openTopic === tn.topicId || filteredTopics.length === 1;
            return (
              <Card key={tn.topicId} className="overflow-hidden">
                {/* Topic header — collapsible */}
                <button
                  onClick={() => setOpenTopic(isOpen ? null : tn.topicId)}
                  className="flex w-full items-center gap-3 border-b border-border bg-gradient-to-r from-violet-50 to-fuchsia-50 px-4 py-3 text-left transition-colors hover:from-violet-100 hover:to-fuchsia-100 dark:from-violet-950/20 dark:to-fuchsia-950/20 dark:hover:from-violet-950/40 dark:hover:to-fuchsia-950/40"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-violet-500 text-white shadow-sm">
                    {subject === "chemistry" ? (
                      <FlaskConical className="h-4 w-4" />
                    ) : (
                      <Microscope className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate text-[15px] font-bold tracking-tight">
                        {tn.heading}
                      </h2>
                      <Badge
                        variant="outline"
                        className="h-5 shrink-0 text-[10px] font-semibold"
                      >
                        {tn.questions.length} Q
                      </Badge>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                      {mod ? `M${mod.order}. ${mod.title} · ` : ""}
                      {tn.conceptArea}
                    </p>
                  </div>
                  <span className="text-muted-foreground">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 p-3 sm:p-4">
                        {tn.questions.map((q) => (
                          <NumericalCard
                            key={q.id}
                            q={q}
                            forceReveal={revealAll}
                            onOpenTopic={() => {
                              setActiveTopic(tn.topicId, mod?.id);
                              setView("notes");
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </Card>
            );
          })
        )}
      </div>

      {/* Legend / how to use */}
      <div className="mt-6 rounded-xl border border-dashed border-border bg-muted/30 p-4 text-[12.5px] text-muted-foreground">
        <div className="mb-1.5 flex items-center gap-1.5 font-bold text-foreground">
          <Lightbulb className="h-4 w-4 text-amber-500" /> How to use EZNumerical
        </div>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Each question card has the <strong>formula box on the right</strong> (desktop)
            or below (mobile) — read the formula first, then attempt the question.
          </li>
          <li>
            <strong>Concept</strong> paragraph explains <em>why</em> the formula applies;
            <strong> Symbol &amp; Unit legend</strong> tells you what every letter means.
          </li>
          <li>
            PYQs are tagged <Badge className="ml-1 h-4 bg-rose-500 px-1.5 text-[9px] text-white">PYQ</Badge> with year &amp; Q.no.
            Examples are tagged <Badge className="ml-1 h-4 bg-violet-500 px-1.5 text-[9px] text-white">EXAMPLE</Badge> with the PYQ they were inspired by.
          </li>
          <li>
            Click <em>Reveal</em> to see the full step-by-step solution. Try the question
            yourself first!
          </li>
          <li>
            Use the <em>Open topic notes</em> link to jump to the full notes for that topic.
          </li>
        </ul>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof Sigma;
  label: string;
  value: number;
  tone: "rose" | "violet" | "emerald" | "amber";
}) {
  const tones: Record<string, string> = {
    rose: "from-rose-500/10 to-rose-500/5 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900/50",
    violet:
      "from-violet-500/10 to-violet-500/5 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-900/50",
    emerald:
      "from-emerald-500/10 to-emerald-500/5 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900/50",
    amber:
      "from-amber-500/10 to-amber-500/5 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900/50",
  };
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-lg border bg-gradient-to-br p-2.5",
        tones[tone]
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <div className="min-w-0">
        <div className="text-[10px] font-semibold uppercase tracking-wide opacity-70">
          {label}
        </div>
        <div className="text-base font-extrabold tabular-nums leading-tight">
          {value}
        </div>
      </div>
    </div>
  );
}

function NumericalCard({
  q,
  forceReveal,
  onOpenTopic,
}: {
  q: NumericalQuestion;
  forceReveal: boolean;
  onOpenTopic: () => void;
}) {
  const [revealed, setRevealed] = React.useState(false);
  const show = forceReveal || revealed;
  const kind = kindMeta[q.kind];
  const KindIcon = kind.icon;

  React.useEffect(() => {
    if (forceReveal) setRevealed(true);
    else setRevealed(false);
  }, [forceReveal]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background shadow-sm transition-shadow hover:shadow-md">
      {/* Header strip */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold",
            kind.color
          )}
        >
          <KindIcon className="h-3 w-3" /> {kind.label}
        </span>
        {q.kind === "pyq" && q.year ? (
          <Badge variant="outline" className="h-5 text-[10px] font-bold">
            {q.year}
          </Badge>
        ) : null}
        {q.qNumber ? (
          <Badge variant="secondary" className="h-5 text-[10px]">
            {q.qNumber}
          </Badge>
        ) : null}
        {q.marks ? (
          <Badge variant="outline" className="h-5 text-[10px]">
            {q.marks}-mark
          </Badge>
        ) : null}
        <Badge className={cn("h-5 text-[10px] font-bold capitalize", diffColors[q.difficulty])}>
          {q.difficulty}
        </Badge>
        <Badge variant="outline" className="h-5 max-w-[280px] truncate text-[10px] text-muted-foreground">
          {q.subtopic}
        </Badge>
        <div className="ml-auto">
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

      {/* Body — two-column: question (left) + formulas (right) */}
      <div className="grid gap-3 p-4 lg:grid-cols-[1fr_320px]">
        {/* LEFT: question, concept, symbols, solution */}
        <div className="min-w-0 space-y-3">
          {/* Inspiration note for examples */}
          {q.kind === "example" && q.inspiredBy ? (
            <div className="rounded-md border border-violet-200 bg-violet-50/60 px-2.5 py-1.5 text-[11px] text-violet-700 dark:border-violet-900/50 dark:bg-violet-950/20 dark:text-violet-300">
              <span className="font-semibold">Inspired by:</span> {q.inspiredBy}
            </div>
          ) : null}

          {/* Question text */}
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              <BookOpen className="h-3.5 w-3.5" /> Question
            </div>
            <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-foreground">
              {q.question}
            </p>
          </div>

          {/* Concept explanation */}
          <div className="rounded-md border border-sky-200 bg-sky-50/60 p-2.5 dark:border-sky-900/40 dark:bg-sky-950/20">
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400">
              <Lightbulb className="h-3.5 w-3.5" /> Concept
            </div>
            <p className="text-[12.5px] leading-relaxed text-foreground/85">
              {q.concept}
            </p>
          </div>

          {/* Symbol & unit legend */}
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

          {/* Solution (reveal) */}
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
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                      Answer:
                    </span>
                    <span className="font-mono text-[13px] font-bold text-foreground">
                      {q.answer}
                    </span>
                  </div>
                  {q.tip ? (
                    <div className="mt-2 flex gap-1.5 text-[11.5px] text-foreground/80">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <span>
                        <strong className="font-semibold">Tip:</strong> {q.tip}
                      </span>
                    </div>
                  ) : null}
                  <Button
                    variant="link"
                    size="sm"
                    onClick={onOpenTopic}
                    className="mt-1 h-7 gap-1 p-0 text-xs text-primary"
                  >
                    Open topic notes →
                  </Button>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* RIGHT: formula(s) */}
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
        </aside>
      </div>
    </div>
  );
}