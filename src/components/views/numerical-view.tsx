"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  numericalBank,
  totalNumericalProblems,
  totalPyqNumerical,
  totalExampleNumerical,
} from "@/lib/data/numerical-bank";
import { subjects, modules, getModule, getTopicMeta } from "@/lib/data";
import type { NumericalProblem } from "@/lib/data/numerical-types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calculator,
  Eye,
  EyeOff,
  ChevronRight,
  Filter,
  Lightbulb,
  AlertCircle,
  FileQuestion,
  BookOpen,
  Sigma,
  Ruler,
  LightbulbIcon,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export function NumericalView() {
  const subject = useNotesStore((s) => s.subject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const startTopicQuiz = useNotesStore((s) => s.startTopicQuiz);

  const [sectionFilter, setSectionFilter] = React.useState<string>("all");
  const [moduleFilter, setModuleFilter] = React.useState<string>("all");
  const [topicFilter, setTopicFilter] = React.useState<string>("all");
  const [sourceFilter, setSourceFilter] = React.useState<string>("all");
  const [selectedProblem, setSelectedProblem] = React.useState<NumericalProblem | null>(null);

  const availableModules = React.useMemo(() => {
    if (sectionFilter === "all") return modules;
    return modules.filter((m) => m.subjectId === sectionFilter);
  }, [sectionFilter]);

  const availableTopics = React.useMemo(() => {
    if (moduleFilter === "all") return [];
    return getModule(moduleFilter)?.topicIds.map((tid) => getTopicMeta(tid)).filter(Boolean) || [];
  }, [moduleFilter]);

  const filtered = React.useMemo(() => {
    return numericalBank.filter((p) => {
      if (sectionFilter !== "all" && p.subjectId !== sectionFilter) return false;
      if (moduleFilter !== "all" && p.moduleId !== moduleFilter) return false;
      if (topicFilter !== "all" && p.topicId !== topicFilter) return false;
      if (sourceFilter !== "all" && p.source !== sourceFilter) return false;
      return true;
    });
  }, [sectionFilter, moduleFilter, topicFilter, sourceFilter]);

  React.useEffect(() => { setModuleFilter("all"); setTopicFilter("all"); }, [sectionFilter]);
  React.useEffect(() => { setTopicFilter("all"); }, [moduleFilter]);
  React.useEffect(() => { if (filtered.length > 0 && !selectedProblem) setSelectedProblem(filtered[0]); }, [filtered, selectedProblem]);

  return (
    <div className="mx-auto w-full max-w-7xl">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
            <Calculator className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight">EzNumerical</h1>
            <p className="text-[13px] text-muted-foreground">
              Master GATE numericals — every PYQ + extra examples with formulas, symbols, units & step-by-step solutions
            </p>
          </div>
          <Badge variant="secondary" className="text-[10px]">{totalNumericalProblems} problems</Badge>
          <Badge variant="secondary" className="text-[10px]">{totalPyqNumerical} PYQs</Badge>
          <Badge variant="secondary" className="text-[10px]">{totalExampleNumerical} examples</Badge>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-14 z-10 -mx-2 mt-3 rounded-lg border border-border bg-background/90 px-3 py-2 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
            <Filter className="h-3.5 w-3.5" /> Filter:
          </span>
          <Select value={sectionFilter} onValueChange={setSectionFilter}>
            <SelectTrigger className="h-8 w-[130px] text-xs"><SelectValue placeholder="Section" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sections</SelectItem>
              <SelectItem value="chemistry">Section 2: Chemistry</SelectItem>
              <SelectItem value="microbiology">Section 3: Microbiology</SelectItem>
            </SelectContent>
          </Select>
          <Select value={moduleFilter} onValueChange={setModuleFilter}>
            <SelectTrigger className="h-8 w-[180px] text-xs"><SelectValue placeholder="Chapter" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Chapters</SelectItem>
              {availableModules.map((m) => <SelectItem key={m.id} value={m.id}>Ch {m.order}. {m.title}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={topicFilter} onValueChange={setTopicFilter} disabled={moduleFilter === "all"}>
            <SelectTrigger className="h-8 w-[200px] text-xs"><SelectValue placeholder="Topic" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Topics</SelectItem>
              {availableTopics.map((t) => <SelectItem key={t!.id} value={t!.id}>{t!.title}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={sourceFilter} onValueChange={setSourceFilter}>
            <SelectTrigger className="h-8 w-[120px] text-xs"><SelectValue placeholder="Source" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="pyq">PYQ only</SelectItem>
              <SelectItem value="example">Examples only</SelectItem>
            </SelectContent>
          </Select>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs tabular-nums text-muted-foreground"><strong className="text-foreground">{filtered.length}</strong> problems</span>
            <Button variant="ghost" size="sm" onClick={() => { setSectionFilter("all"); setModuleFilter("all"); setTopicFilter("all"); setSourceFilter("all"); }} className="h-8 gap-1 text-xs">
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        </div>
      </div>

      {/* Main layout: left = question list, right = problem detail */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* Left: Question list */}
        <div className="min-w-0">
          <div className="space-y-2">
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
                No numerical problems match your filters.
              </div>
            ) : (
              filtered.map((problem, i) => (
                <ProblemListItem
                  key={problem.id}
                  problem={problem}
                  index={i + 1}
                  isSelected={selectedProblem?.id === problem.id}
                  onSelect={() => setSelectedProblem(problem)}
                />
              ))
            )}
          </div>
        </div>

        {/* Right: Problem detail panel (sticky) */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 h-[calc(100vh-6rem)] overflow-y-auto scroll-pretty space-y-4 p-2">
            {selectedProblem ? (
              <ProblemDetail problem={selectedProblem} onOpenTopic={() => setActiveTopic(selectedProblem.topicId, selectedProblem.moduleId)} onPractice={() => startTopicQuiz(selectedProblem.topicId)} />
            ) : (
              <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
                Select a problem from the left to see formulas, symbols, units & solution
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function ProblemListItem({ problem, index, isSelected, onSelect }: { problem: NumericalProblem; index: number; isSelected: boolean; onSelect: () => void; }) {
  const mod = getModule(problem.moduleId);
  const topicMeta = getTopicMeta(problem.topicId);
  return (
    <button
      onClick={onSelect}
      className={cn(
        "group flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-all",
        isSelected ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border bg-card hover:border-primary/40"
      )}
    >
      <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[11px] font-bold", isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{index}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <Badge className={cn("h-5 text-[9px] font-bold", problem.source === "pyq" ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300")}>
            {problem.source === "pyq" ? `PYQ ${problem.year}` : "EXAMPLE"}
          </Badge>
          {problem.marks === 1 ? <Badge variant="outline" className="h-5 text-[9px]">1m</Badge> : <Badge variant="outline" className="h-5 text-[9px]">2m</Badge>}
          {problem.source === "example" && problem.inspiredByYear ? (
            <span className="text-[9px] text-muted-foreground">inspired by {problem.inspiredByYear} {problem.inspiredByQNum}</span>
          ) : null}
        </div>
        <div className="mt-1 truncate text-[13px] font-semibold leading-tight">{problem.title}</div>
        <div className="mt-0.5 truncate text-[10.5px] text-muted-foreground">
          {mod ? `Ch ${mod.order}. ` : ""}{topicMeta?.title || ""}
        </div>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
    </button>
  );
}

function ProblemDetail({ problem, onOpenTopic, onPractice }: { problem: NumericalProblem; onOpenTopic: () => void; onPractice: () => void; }) {
  const [showSolution, setShowSolution] = React.useState(false);
  const mod = getModule(problem.moduleId);
  const topicMeta = getTopicMeta(problem.topicId);

  return (
    <div className="space-y-3">
      {/* Problem header */}
      <div className="rounded-xl border border-border bg-card p-3">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <Badge className={cn("h-5 text-[9px] font-bold", problem.source === "pyq" ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300")}>
            {problem.source === "pyq" ? `GATE PYQ ${problem.year}` : "EXAMPLE"}
          </Badge>
          <Badge variant="outline" className="h-5 text-[9px]">{problem.questionNumber || "EX"}</Badge>
          <Badge variant="outline" className="h-5 text-[9px]">{problem.marks}-mark</Badge>
          {problem.source === "example" && problem.inspiredByYear ? (
            <span className="text-[10px] text-muted-foreground">→ Inspired by {problem.inspiredByYear} {problem.inspiredByQNum}</span>
          ) : null}
        </div>
        <h3 className="text-sm font-bold leading-tight">{problem.title}</h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-foreground">{problem.question}</p>
        {problem.source === "example" ? (
          <p className="mt-2 rounded-md bg-emerald-50/50 p-1.5 text-[10px] text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-300">
            ✏️ This is a practice example (NOT a GATE PYQ). Inspired by {problem.inspiredByYear} {problem.inspiredByQNum}. Similar questions may appear in future GATE.
          </p>
        ) : null}
      </div>

      {/* Symbols & Units */}
      <div className="rounded-xl border border-sky-300/40 bg-sky-50/30 p-3 dark:border-sky-800/30 dark:bg-sky-950/10">
        <div className="mb-2 flex items-center gap-1.5">
          <Sigma className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <h4 className="text-[11px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400">Symbols & Units</h4>
        </div>
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-border">
              <th className="py-1 text-left font-bold">Symbol</th>
              <th className="py-1 text-left font-bold">Meaning</th>
              <th className="py-1 text-left font-bold">Unit</th>
              <th className="py-1 text-left font-bold">Typical</th>
            </tr>
          </thead>
          <tbody>
            {problem.symbols.map((s, i) => (
              <tr key={i} className="border-b border-border/50">
                <td className="py-1 font-mono font-bold text-primary">{s.symbol}</td>
                <td className="py-1">{s.meaning}</td>
                <td className="py-1 font-mono text-muted-foreground">{s.unit}</td>
                <td className="py-1 text-muted-foreground">{s.typicalValue || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Formulas */}
      <div className="rounded-xl border border-amber-300/40 bg-amber-50/30 p-3 dark:border-amber-800/30 dark:bg-amber-950/10">
        <div className="mb-2 flex items-center gap-1.5">
          <Calculator className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <h4 className="text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">Formulas Needed</h4>
        </div>
        <div className="space-y-2">
          {problem.formulas.map((f, i) => (
            <div key={i} className="rounded-md border border-border bg-card p-2">
              <div className="text-[11px] font-semibold text-foreground">{f.name}</div>
              <div className="mt-0.5 font-mono text-[12px] text-primary">{f.expression}</div>
              {f.description ? <div className="mt-0.5 text-[10px] text-muted-foreground">{f.description}</div> : null}
            </div>
          ))}
        </div>
      </div>

      {/* Concept */}
      <div className="rounded-xl border border-violet-300/40 bg-violet-50/30 p-3 dark:border-violet-800/30 dark:bg-violet-950/10">
        <div className="mb-2 flex items-center gap-1.5">
          <Lightbulb className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <h4 className="text-[11px] font-bold uppercase tracking-wide text-violet-700 dark:text-violet-400">Concept</h4>
        </div>
        <p className="text-[12px] leading-relaxed text-foreground/85">{problem.concept}</p>
      </div>

      {/* Solution */}
      <div className="rounded-xl border border-emerald-300/40 bg-emerald-50/30 p-3 dark:border-emerald-800/30 dark:bg-emerald-950/10">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h4 className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">Step-by-Step Solution</h4>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setShowSolution(v => !v)} className="h-7 gap-1 text-[11px]">
            {showSolution ? <><EyeOff className="h-3.5 w-3.5" /> Hide</> : <><Eye className="h-3.5 w-3.5" /> Show</>}
          </Button>
        </div>
        <AnimatePresence>
          {showSolution ? (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <ol className="space-y-2">
                {problem.solution.map((step, i) => (
                  <li key={i} className="rounded-md border border-border bg-card p-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white">{i + 1}</span>
                      <span className="text-[11px] font-semibold text-foreground">{step.label}</span>
                    </div>
                    <p className="mt-1 pl-7 text-[11px] leading-relaxed text-foreground/85">{step.detail}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-2 rounded-md border border-emerald-300 bg-emerald-50 p-2 dark:border-emerald-800 dark:bg-emerald-950/30">
                <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">Answer: {problem.correctAnswer} {problem.unit}</div>
              </div>
            </motion.div>
          ) : (
            <p className="text-[11px] text-muted-foreground">💡 Try solving first, then click "Show" to see the full solution</p>
          )}
        </AnimatePresence>
      </div>

      {/* Common Mistake */}
      {problem.commonMistake ? (
        <div className="rounded-xl border border-rose-300/40 bg-rose-50/30 p-3 dark:border-rose-800/30 dark:bg-rose-950/10">
          <div className="mb-1.5 flex items-center gap-1.5">
            <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            <h4 className="text-[11px] font-bold uppercase tracking-wide text-rose-700 dark:text-rose-400">Common Mistake</h4>
          </div>
          <p className="text-[12px] leading-relaxed text-foreground/85">{problem.commonMistake}</p>
        </div>
      ) : null}

      {/* Actions */}
      <div className="flex gap-2">
        <Button size="sm" onClick={onOpenTopic} className="h-8 gap-1.5 text-xs">
          <BookOpen className="h-3.5 w-3.5" /> Read Topic Notes
        </Button>
        <Button size="sm" variant="outline" onClick={onPractice} className="h-8 gap-1.5 text-xs">
          <FileQuestion className="h-3.5 w-3.5" /> Practice PYQs
        </Button>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1">
        {problem.tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="text-[9px]">{tag}</Badge>
        ))}
      </div>
    </div>
  );
}
