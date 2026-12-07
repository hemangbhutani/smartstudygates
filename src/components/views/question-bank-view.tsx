"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { unifiedQuestionBank, isAnswerCorrect, questionBankStats, type UnifiedQuestion } from "@/lib/data/question-bank";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, Search, Eye, CheckCircle2, XCircle, Lightbulb, ChevronDown, ChevronRight, Sparkles, Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const sourceConfig: Record<string, { label: string; color: string; border: string }> = {
  pyq: { label: "GATE PYQ", color: "bg-emerald-500 text-white", border: "border-l-emerald-500" },
  nyq: { label: "Predicted NYQ", color: "bg-sky-500 text-white", border: "border-l-sky-500" },
  example: { label: "Example", color: "bg-rose-500 text-white", border: "border-l-rose-500" },
};

const formatLabels: Record<string, string> = { mcq: "MCQ", msq: "MSQ", nat: "NAT", fill_blank: "Fill Blank", true_false: "True/False" };
const formatColors: Record<string, string> = { mcq: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400", msq: "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400", nat: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400", fill_blank: "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400", true_false: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400" };

export function QuestionBankView() {
  const subject = useNotesStore((s) => s.subject);
  const setSubject = useNotesStore((s) => s.setSubject);
  const recordAnswer = useNotesStore((s) => s.recordAnswer);
  const [search, setSearch] = React.useState("");
  const [sourceFilter, setSourceFilter] = React.useState("all");
  const [formatFilter, setFormatFilter] = React.useState("all");
  const [expandedQs, setExpandedQs] = React.useState<Set<string>>(new Set());
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [revealed, setRevealed] = React.useState<Set<string>>(new Set());

  const filtered = React.useMemo(() => {
    return unifiedQuestionBank.filter((q) => {
      if (q.source !== "nyq" && q.source !== "example") return false;
      if (q.subjectId !== subject) return false;
      if (sourceFilter !== "all" && q.source !== sourceFilter) return false;
      if (formatFilter !== "all" && q.format !== formatFilter) return false;
      if (search) { const ql = q.question.toLowerCase(); const el = q.explanation.toLowerCase(); if (!ql.includes(search.toLowerCase()) && !el.includes(search.toLowerCase())) return false; }
      return true;
    });
  }, [subject, sourceFilter, formatFilter, search]);

  const toggleExpand = (id: string) => { const s = new Set(expandedQs); if (s.has(id)) s.delete(id); else s.add(id); setExpandedQs(s); };
  const toggleReveal = (q: UnifiedQuestion, userAns: string) => { setAnswers({ ...answers, [q.id]: userAns }); const s = new Set(revealed); s.add(q.id); setRevealed(s); const correct = isAnswerCorrect(q, userAns); recordAnswer(q.id, q.topicId, correct, q.difficulty); };

  const nyqCount = unifiedQuestionBank.filter((q) => q.source === "nyq").length;
  const exampleCount = unifiedQuestionBank.filter((q) => q.source === "example").length;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="border-b border-border pb-4">
        <div className="flex items-center gap-2"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 text-white"><GraduationCap className="h-5 w-5" /></div><div className="flex-1"><h1 className="text-2xl font-extrabold tracking-tight">Question Bank</h1><p className="text-[13px] text-muted-foreground">{nyqCount} NYQs + {exampleCount} Examples</p></div></div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px]">
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-sky-500" /><span className="font-medium">NYQ</span><span className="text-muted-foreground">(GATE standard)</span></span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-rose-500" /><span className="font-medium">Example</span><span className="text-muted-foreground">(below GATE, level 0-3)</span></span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={() => setSubject("chemistry")} className={cn("rounded-lg border px-3 py-1.5 text-xs font-bold", subject === "chemistry" ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border hover:bg-accent")}>Env Chemistry</button>
        <button onClick={() => setSubject("microbiology")} className={cn("rounded-lg border px-3 py-1.5 text-xs font-bold", subject === "microbiology" ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border hover:bg-accent")}>Env Microbiology</button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]"><Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input type="text" placeholder="Search questions..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-8 pl-8 text-xs" /></div>
        <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} className="h-8 rounded-md border border-border bg-background px-2 text-xs"><option value="all">All Sources</option><option value="nyq">NYQs only</option><option value="example">Examples only</option></select>
        <select value={formatFilter} onChange={(e) => setFormatFilter(e.target.value)} className="h-8 rounded-md border border-border bg-background px-2 text-xs"><option value="all">All Formats</option><option value="mcq">MCQ</option><option value="nat">NAT</option><option value="msq">MSQ</option></select>
        <span className="text-[11px] tabular-nums text-muted-foreground"><strong className="text-foreground">{filtered.length}</strong> questions</span>
      </div>
      <div className="mt-4 space-y-2">
        {filtered.length === 0 ? <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">No questions match your filters.</div> : filtered.map((q) => {
          const isExpanded = expandedQs.has(q.id); const isRevealed = revealed.has(q.id); const userAns = answers[q.id] || ""; const isCorrect = isRevealed && isAnswerCorrect(q, userAns); const src = sourceConfig[q.source] || sourceConfig.example;
          return <Card key={q.id} className={cn("overflow-hidden border-l-4", src.border)}>
            <button onClick={() => toggleExpand(q.id)} className="flex w-full items-center gap-2 px-3 py-2 text-left">{isExpanded ? <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" /> : <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}<span className={cn("rounded px-1.5 py-0.5 text-[9px] font-bold", src.color)}>{src.label}</span><Badge className={cn("h-4 px-1 text-[9px]", formatColors[q.format])}>{formatLabels[q.format]}</Badge><span className="flex-1 truncate text-[11px] text-muted-foreground">{q.question.slice(0, 80)}...</span></button>
            <AnimatePresence>{isExpanded ? <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="border-t border-border p-3"><p className="text-[13px] leading-relaxed">{q.question}</p>{q.options ? <div className="mt-2 space-y-1">{q.options.map((opt, i) => { const letter = opt.trim().startsWith("(") ? opt.trim().slice(1, 2) : String.fromCharCode(65 + i); const isSelected = userAns.includes(`(${letter})`); const isThisCorrect = isRevealed && q.correctAnswer.includes(`(${letter})`); const isWrong = isRevealed && isSelected && !isThisCorrect; return <button key={i} onClick={() => { if (isRevealed) return; setAnswers({ ...answers, [q.id]: q.format === "msq" || q.format === "true_false" ? (isSelected ? userAns.replace(`(${letter})`, "").trim() : (userAns ? userAns + ", " : "") + `(${letter})`) : `(${letter})` }); }} disabled={isRevealed} className={cn("flex w-full items-start gap-2 rounded-md border-2 px-2 py-1.5 text-left text-[12px] transition-all", isThisCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20" : isWrong ? "border-rose-500 bg-rose-50 dark:bg-rose-950/20" : isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/30")}><span className={cn("flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold", isThisCorrect ? "bg-emerald-500 text-white" : isWrong ? "bg-rose-500 text-white" : isSelected ? "bg-primary text-primary-foreground" : "bg-muted")}>{isThisCorrect ? "✓" : isWrong ? "✗" : letter}</span><span className="flex-1">{opt}</span></button>; })}</div> : <input type="text" value={userAns} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} disabled={isRevealed} placeholder="Enter answer..." className="mt-2 h-8 w-full rounded-md border-2 border-border bg-background px-2 font-mono text-xs focus:border-primary focus:outline-none" />}
              {!isRevealed ? <Button variant="outline" size="sm" onClick={() => toggleReveal(q, userAns)} disabled={!userAns} className="mt-2 gap-1 text-[11px]"><Eye className="h-3 w-3" />Reveal Answer</Button> : <div className={cn("mt-2 rounded-lg border p-2.5", isCorrect ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-800/40 dark:bg-emerald-950/20" : "border-rose-300 bg-rose-50/60 dark:border-rose-800/40 dark:bg-rose-950/20")}><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide">{isCorrect ? <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400"><CheckCircle2 className="h-3.5 w-3.5" />Correct</span> : <span className="flex items-center gap-1 text-rose-700 dark:text-rose-400"><XCircle className="h-3.5 w-3.5" />Incorrect</span>}<span className="ml-auto text-muted-foreground">Answer: <span className="font-mono font-bold text-foreground">{q.correctAnswer}</span></span></div><p className="mt-1 text-[11px] leading-relaxed text-foreground/85">{q.explanation}</p>{q.formula ? <div className="mt-1 rounded bg-violet-50/60 px-2 py-0.5 dark:bg-violet-950/20"><code className="font-mono text-[10px]">{q.formula}</code></div> : null}</div>}
            </div></motion.div> : null}</AnimatePresence>
          </Card>;
        })}
      </div>
    </div>
  );
}