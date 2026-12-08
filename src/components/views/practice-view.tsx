"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { pyqBank } from "@/lib/data/pyq";
import { subjects, getModule, getTopic, getTopicMeta, modules } from "@/lib/data";
import type { PYQ, SubjectId } from "@/lib/types";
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
  Dumbbell,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Filter,
  Clock,
  Layers,
  Target,
  RotateCcw,
  FileQuestion,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

type FilterSection = "all" | SubjectId;
type FilterModule = string; // "all" or module id
type FilterTopic = string; // "all" or topic id
type FilterType = "all" | "mcq" | "msq" | "nat";
type FilterMarks = "all" | "1" | "2";

const typeLabels: Record<PYQ["type"], string> = {
  mcq: "MCQ",
  msq: "MSQ",
  nat: "NAT",
};

const typeColors: Record<PYQ["type"], string> = {
  mcq: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  msq: "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400",
  nat: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
};

interface PracticeCardProps {
  pyq: PYQ;
  index: number;
}

function PracticeCard({ pyq, index }: PracticeCardProps) {
  const [revealed, setRevealed] = React.useState(false);
  const [selectedOpt, setSelectedOpt] = React.useState<string | null>(null);
  const show = revealed;

  const topicMeta = pyq.topicId ? getTopicMeta(pyq.topicId) : null;
  const mod = pyq.moduleId ? getModule(pyq.moduleId) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.3) }}
      className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 px-4 py-2.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
          {index + 1}
        </span>
        <Badge className={cn("h-5 text-[10px] font-bold", typeColors[pyq.type])}>
          {typeLabels[pyq.type]}
        </Badge>
        <Badge variant="outline" className="h-5 text-[10px] font-bold">
          {pyq.year}
        </Badge>
        <Badge variant="outline" className="h-5 text-[10px]">
          {pyq.marks}-mark
        </Badge>
        {mod ? (
          <span className="truncate text-[10px] text-muted-foreground">
            M{mod.order}. {mod.title}
          </span>
        ) : null}
        {topicMeta ? (
          <span className="truncate text-[10px] text-muted-foreground">
            → {topicMeta.title}
          </span>
        ) : null}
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

      {/* Question */}
      <div className="p-4">
        <p className="text-[14px] leading-relaxed text-foreground">
          {pyq.question}
        </p>

        {/* Options */}
        {pyq.options ? (
          <div className="mt-3 space-y-2">
            {pyq.options.map((opt, i) => {
              const letter = opt.trim().startsWith("(")
                ? opt.trim().slice(1, 2)
                : String.fromCharCode(65 + i);
              const isSelected = selectedOpt === `(${letter})`;
              const isCorrect = show && pyq.correctAnswer.includes(`(${letter})`);
              return (
                <button
                  key={i}
                  onClick={() => !show && setSelectedOpt(`(${letter})`)}
                  disabled={show}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-lg border-2 p-2.5 text-left text-[13px] transition-all",
                    show && isCorrect
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                      : show && isSelected && !isCorrect
                      ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30"
                      : isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30",
                    show && "cursor-default"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                      show && isCorrect
                        ? "bg-emerald-500 text-white"
                        : show && isSelected && !isCorrect
                        ? "bg-rose-500 text-white"
                        : isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {show && isCorrect ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : show && isSelected && !isCorrect ? (
                      <XCircle className="h-3.5 w-3.5" />
                    ) : (
                      letter
                    )}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-3">
            <input
              type="text"
              value={selectedOpt || ""}
              onChange={(e) => !show && setSelectedOpt(e.target.value)}
              disabled={show}
              placeholder="Enter your numerical answer..."
              className="h-10 w-full rounded-lg border-2 border-border bg-background px-3 font-mono text-sm focus:border-primary focus:outline-none disabled:opacity-60"
            />
          </div>
        )}

        {/* Reveal answer + explanation */}
        <AnimatePresence>
          {show ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div
                className={cn(
                  "mt-3 rounded-lg border p-3",
                  pyq.correctAnswer.includes(selectedOpt || "")
                    ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-800/40 dark:bg-emerald-950/20"
                    : "border-rose-300 bg-rose-50/60 dark:border-rose-800/40 dark:bg-rose-950/20"
                )}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                  {pyq.correctAnswer.includes(selectedOpt || "") && selectedOpt ? (
                    <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Correct!
                    </span>
                  ) : selectedOpt ? (
                    <span className="flex items-center gap-1 text-rose-700 dark:text-rose-400">
                      <XCircle className="h-4 w-4" /> Incorrect
                    </span>
                  ) : (
                    <span className="text-muted-foreground">
                      <Eye className="mr-1 inline h-4 w-4" /> Answer
                    </span>
                  )}
                  <span className="ml-auto text-muted-foreground">
                    Correct:{" "}
                    <span className="font-mono font-bold text-foreground">
                      {pyq.correctAnswer}
                    </span>
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-foreground/85">
                  {pyq.explanation}
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {!show ? (
          <div className="mt-2 text-[11px] text-muted-foreground">
            💡 Try to answer first, then click &ldquo;Reveal&rdquo; to check
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

export function PracticeView() {
  const [sectionFilter, setSectionFilter] = React.useState<FilterSection>("all");
  const [moduleFilter, setModuleFilter] = React.useState<FilterModule>("all");
  const [topicFilter, setTopicFilter] = React.useState<FilterTopic>("all");
  const [typeFilter, setTypeFilter] = React.useState<FilterType>("all");
  const [marksFilter, setMarksFilter] = React.useState<FilterMarks>("all");
  const [revealAll, setRevealAll] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<"priority" | "year" | "marks">("priority");

  // Get available modules based on section filter
  const availableModules = React.useMemo(() => {
    if (sectionFilter === "all") return modules;
    return modules.filter((m) => m.subjectId === sectionFilter);
  }, [sectionFilter]);

  // Get available topics based on module filter
  const availableTopics = React.useMemo(() => {
    if (moduleFilter === "all") return [];
    return getModule(moduleFilter)?.topicIds.map((tid) => getTopicMeta(tid)).filter(Boolean) || [];
  }, [moduleFilter]);

  // Filter and sort PYQs
  const filteredPyqs = React.useMemo(() => {
    let result = pyqBank.filter((p) => {
      if (sectionFilter !== "all" && p.subjectId !== sectionFilter) return false;
      if (moduleFilter !== "all" && p.moduleId !== moduleFilter) return false;
      if (topicFilter !== "all" && p.topicId !== topicFilter) return false;
      if (typeFilter !== "all" && p.type !== typeFilter) return false;
      if (marksFilter !== "all" && p.marks !== Number(marksFilter)) return false;
      return true;
    });

    // Sort
    if (sortBy === "year") {
      result = result.sort((a, b) => b.year - a.year);
    } else if (sortBy === "marks") {
      result = result.sort((a, b) => b.marks - a.marks);
    } else {
      // Priority: by topic PYQ count (more PYQs = higher priority)
      const pyqCountByTopic: Record<string, number> = {};
      for (const p of pyqBank) {
        if (p.topicId) {
          pyqCountByTopic[p.topicId] = (pyqCountByTopic[p.topicId] || 0) + 1;
        }
      }
      result = result.sort((a, b) => {
        const aCount = (a.topicId && pyqCountByTopic[a.topicId]) || 0;
        const bCount = (b.topicId && pyqCountByTopic[b.topicId]) || 0;
        if (bCount !== aCount) return bCount - aCount;
        return b.year - a.year;
      });
    }

    return result;
  }, [sectionFilter, moduleFilter, topicFilter, typeFilter, marksFilter, sortBy]);

  // Reset downstream filters when upstream changes
  React.useEffect(() => {
    setModuleFilter("all");
    setTopicFilter("all");
  }, [sectionFilter]);

  React.useEffect(() => {
    setTopicFilter("all");
  }, [moduleFilter]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-600 text-white shadow-sm">
            <Dumbbell className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight">Practice Question Sets</h1>
            <p className="text-[13px] text-muted-foreground">
              All {pyqBank.length} GATE ES PYQs (2021-2026) — filter by section, chapter & topic
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={<FileQuestion className="h-4 w-4" />} label="Total Questions" value={pyqBank.length} accent="rose" />
        <StatCard icon={<Filter className="h-4 w-4" />} label="Showing" value={filteredPyqs.length} accent="amber" />
        <StatCard icon={<Layers className="h-4 w-4" />} label="MCQ" value={pyqBank.filter((p) => p.type === "mcq").length} accent="emerald" />
        <StatCard icon={<Target className="h-4 w-4" />} label="NAT" value={pyqBank.filter((p) => p.type === "nat").length} accent="teal" />
      </div>

      {/* Filters — arranged in order: Section → Chapter → Topic → Type → Marks → Sort */}
      <div className="sticky top-14 z-10 -mx-2 mt-4 rounded-lg border border-border bg-background/90 px-3 py-2.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
            <Filter className="h-3.5 w-3.5" /> Filter:
          </span>

          {/* Section (Subject) */}
          <Select value={sectionFilter} onValueChange={(v) => setSectionFilter(v as FilterSection)}>
            <SelectTrigger className="h-8 w-[130px] text-xs">
              <SelectValue placeholder="Section" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sections</SelectItem>
              <SelectItem value="chemistry">Section 2: Chemistry</SelectItem>
              <SelectItem value="microbiology">Section 3: Microbiology</SelectItem>
            </SelectContent>
          </Select>

          {/* Chapter (Module) */}
          <Select value={moduleFilter} onValueChange={setModuleFilter}>
            <SelectTrigger className="h-8 w-[180px] text-xs">
              <SelectValue placeholder="Chapter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Chapters</SelectItem>
              {availableModules.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  Ch {m.order}. {m.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Topic */}
          <Select value={topicFilter} onValueChange={setTopicFilter} disabled={moduleFilter === "all"}>
            <SelectTrigger className="h-8 w-[200px] text-xs">
              <SelectValue placeholder="Topic" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Topics</SelectItem>
              {availableTopics.map((t) => (
                <SelectItem key={t!.id} value={t!.id}>
                  {t!.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Type */}
          <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as FilterType)}>
            <SelectTrigger className="h-8 w-[100px] text-xs">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="mcq">MCQ</SelectItem>
              <SelectItem value="msq">MSQ</SelectItem>
              <SelectItem value="nat">NAT</SelectItem>
            </SelectContent>
          </Select>

          {/* Marks */}
          <Select value={marksFilter} onValueChange={(v) => setMarksFilter(v as FilterMarks)}>
            <SelectTrigger className="h-8 w-[90px] text-xs">
              <SelectValue placeholder="Marks" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Marks</SelectItem>
              <SelectItem value="1">1-mark</SelectItem>
              <SelectItem value="2">2-mark</SelectItem>
            </SelectContent>
          </Select>

          {/* Sort */}
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
            <SelectTrigger className="h-8 w-[120px] text-xs">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="priority">Sort: Priority</SelectItem>
              <SelectItem value="year">Sort: Year (new→old)</SelectItem>
              <SelectItem value="marks">Sort: Marks (2→1)</SelectItem>
            </SelectContent>
          </Select>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs tabular-nums text-muted-foreground">
              <strong className="text-foreground">{filteredPyqs.length}</strong> questions
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSectionFilter("all");
                setModuleFilter("all");
                setTopicFilter("all");
                setTypeFilter("all");
                setMarksFilter("all");
                toast.success("Filters reset");
              }}
              className="h-8 gap-1 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        </div>
      </div>

      {/* Question cards */}
      <div className="mt-4 space-y-3">
        {filteredPyqs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
            No questions match your filters. Try resetting.
          </div>
        ) : (
          filteredPyqs.map((pyq, i) => (
            <PracticeCard key={pyq.id} pyq={pyq} index={i} />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 rounded-xl border border-border bg-muted/30 p-3 text-[11px] text-muted-foreground">
        <p className="flex items-start gap-1.5">
          <Clock className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            Practice tip: GATE ES gives ~90 seconds per 1-mark and ~180 seconds per 2-mark question.
            Use the filters to create targeted practice sets — e.g. filter by Section 2 → Chapter 2 (Water Chemistry)
            to practice all water quality PYQs together. Sort by Priority to tackle the most-asked topics first.
          </span>
        </p>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  accent: "rose" | "amber" | "emerald" | "teal";
}) {
  const accentMap = {
    rose: "from-rose-500 to-rose-600",
    amber: "from-amber-500 to-amber-600",
    emerald: "from-emerald-500 to-teal-600",
    teal: "from-teal-500 to-cyan-600",
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div
        className={cn(
          "mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white",
          accentMap[accent]
        )}
      >
        {icon}
      </div>
      <div className="text-xl font-extrabold tabular-nums leading-none">{value}</div>
      <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
