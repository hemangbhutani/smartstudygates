"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { pyqBank } from "@/lib/data/pyq";
import { yearsCovered } from "@/lib/data/extras";
import { subjects, getModule, getTopic } from "@/lib/data";
import type { PYQ } from "@/lib/types";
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
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  Filter,
  RotateCcw,
  CheckCircle2,
  XCircle,
  FileQuestion,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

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

export function PYQView() {
  const subject = useNotesStore((s) => s.subject);
  const setSubject = useNotesStore((s) => s.setSubject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const quizTopicFilter = useNotesStore((s) => s.quizTopicFilter);
  const clearTopicQuizFilter = useNotesStore((s) => s.clearTopicQuizFilter);

  const [yearFilter, setYearFilter] = React.useState<string>("all");
  const [moduleFilter, setModuleFilter] = React.useState<string>("all");
  const [typeFilter, setTypeFilter] = React.useState<string>("all");
  const [marksFilter, setMarksFilter] = React.useState<string>("all");
  const [topicFilter, setTopicFilter] = React.useState<string>("all");
  const [revealAll, setRevealAll] = React.useState(false);

  // Deep-link from notes "Practice these N PYQs" — pre-filter to that topic
  React.useEffect(() => {
    if (!quizTopicFilter) return;
    const t = getTopic(quizTopicFilter);
    if (t) {
      setSubject(t.subjectId);
      setModuleFilter(t.moduleId || "all");
      setTopicFilter(t.id);
    }
  }, [quizTopicFilter, setSubject]);

  const subjectMods = subjects
    .find((s) => s.id === subject)!
    .moduleIds.map((mid) => getModule(mid)!)
    .filter(Boolean);

  const marksNum = marksFilter === "all" ? null : Number(marksFilter);
  const filtered = pyqBank.filter((p) => {
    if (p.subjectId !== subject) return false;
    if (yearFilter !== "all" && String(p.year) !== yearFilter) return false;
    if (moduleFilter !== "all" && p.moduleId !== moduleFilter) return false;
    if (typeFilter !== "all" && p.type !== typeFilter) return false;
    if (marksNum !== null && p.marks !== marksNum) return false;
    if (topicFilter !== "all" && p.topicId !== topicFilter) return false;
    return true;
  });

  const activeFilterTopic = topicFilter !== "all" ? getTopic(topicFilter) : null;

  const resetFilters = () => {
    setYearFilter("all");
    setModuleFilter("all");
    setTypeFilter("all");
    setMarksFilter("all");
    setTopicFilter("all");
    if (quizTopicFilter) clearTopicQuizFilter();
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <FileQuestion className="h-5 w-5 text-rose-500" />
          <h1 className="text-2xl font-extrabold tracking-tight">
            GATE Previous Year Questions
          </h1>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Practice real GATE ES questions (2021-2026) tagged to specific syllabus topics. Click a question to reveal the answer &amp; explanation.
        </p>
      </div>

      {/* Filters */}
      <div className="sticky top-14 z-10 -mx-2 mt-3 rounded-lg border border-border bg-background/85 px-3 py-2.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
            <Filter className="h-3.5 w-3.5" /> Filter:
          </span>
          <Select value={yearFilter} onValueChange={setYearFilter}>
            <SelectTrigger className="h-8 w-[110px] text-xs">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {yearsCovered.map((y) => (
                <SelectItem key={y} value={String(y)}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={moduleFilter} onValueChange={setModuleFilter}>
            <SelectTrigger className="h-8 w-[200px] text-xs">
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
          <Select value={typeFilter} onValueChange={setTypeFilter}>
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
          <Select value={marksFilter} onValueChange={setMarksFilter}>
            <SelectTrigger className="h-8 w-[100px] text-xs">
              <SelectValue placeholder="Marks" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Marks</SelectItem>
              <SelectItem value="1">1-mark</SelectItem>
              <SelectItem value="2">2-mark</SelectItem>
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
          {activeFilterTopic ? (
            <button
              onClick={resetFilters}
              className="flex h-8 items-center gap-1.5 rounded-md border border-violet-400/60 bg-violet-50 px-2.5 text-[11px] font-semibold text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-500/40 dark:bg-violet-950/30 dark:text-violet-300"
              title="Clear topic filter"
            >
              <FileQuestion className="h-3.5 w-3.5" />
              <span className="max-w-[160px] truncate">{activeFilterTopic.title}</span>
              <span className="text-violet-400">✕</span>
            </button>
          ) : null}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs tabular-nums text-muted-foreground">
              <strong className="text-foreground">{filtered.length}</strong> of{" "}
              {pyqBank.filter((p) => p.subjectId === subject).length}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setRevealAll((v) => !v);
                toast.success(
                  revealAll ? "Answers hidden" : "All answers revealed"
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

      {/* Questions */}
      <div className="mt-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
            No questions match your filters. Try resetting.
          </div>
        ) : (
          filtered.map((p) => (
            <PYQCard
              key={p.id}
              pyq={p}
              forceReveal={revealAll}
              onJumpTopic={() =>
                p.topicId && p.moduleId
                  ? setActiveTopic(p.topicId, p.moduleId)
                  : null
              }
            />
          ))
        )}
      </div>
    </div>
  );
}

function PYQCard({
  pyq,
  forceReveal,
  onJumpTopic,
}: {
  pyq: PYQ;
  forceReveal: boolean;
  onJumpTopic?: () => void;
}) {
  const [revealed, setRevealed] = React.useState(false);
  const show = forceReveal || revealed;
  const mod = pyq.moduleId ? getModule(pyq.moduleId) : null;

  // Sync with force reveal
  React.useEffect(() => {
    if (forceReveal) setRevealed(true);
    else setRevealed(false);
  }, [forceReveal]);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 px-3 py-2">
        <Badge className={cn("h-5 text-[10px] font-bold", typeColors[pyq.type])}>
          {typeLabels[pyq.type]}
        </Badge>
        <Badge variant="outline" className="h-5 text-[10px] font-bold">
          {pyq.year}
        </Badge>
        <Badge variant="outline" className="h-5 text-[10px]">
          {pyq.marks}-mark
        </Badge>
        <Badge variant="secondary" className="h-5 text-[10px]">
          {pyq.questionNumber}
        </Badge>
        {mod ? (
          <Badge variant="outline" className="h-5 max-w-[260px] truncate text-[10px] text-muted-foreground">
            {mod.title}
          </Badge>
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
      <div className="p-4">
        <p className="text-[14px] leading-relaxed text-foreground">
          {pyq.question}
        </p>
        {pyq.options ? (
          <ol className="mt-3 space-y-1.5" type="A">
            {pyq.options.map((opt, i) => {
              const letter = opt.trim().startsWith("(")
                ? opt.trim().slice(1, 2)
                : String.fromCharCode(65 + i);
              const isCorrect = show && pyq.correctAnswer.includes(`(${letter})`);
              return (
                <li
                  key={i}
                  className={cn(
                    "flex items-start gap-2 rounded-md px-2 py-1.5 text-[13px]",
                    isCorrect
                      ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100"
                      : "hover:bg-muted/40"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                      isCorrect
                        ? "bg-emerald-500 text-white"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      letter
                    )}
                  </span>
                  <span className="flex-1">{opt}</span>
                </li>
              );
            })}
          </ol>
        ) : null}

        <AnimatePresence>
          {show ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-50/50 p-3 dark:bg-emerald-950/20">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Answer:{" "}
                  <span className="font-mono text-[13px]">
                    {pyq.correctAnswer}
                  </span>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-foreground/85">
                  {pyq.explanation}
                </p>
                {onJumpTopic ? (
                  <Button
                    variant="link"
                    size="sm"
                    onClick={onJumpTopic}
                    className="mt-1 h-7 gap-1 p-0 text-xs text-primary"
                  >
                    Open topic notes →
                  </Button>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Card>
  );
}
