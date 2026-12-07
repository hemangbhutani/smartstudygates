"use client";

import * as React from "react";
import type { PYQ } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileQuestion,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Lightbulb,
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

/**
 * Embedded PYQs — shows ALL PYQs for a topic as full interactive question cards
 * inline within the notes content (not just a sidebar accordion).
 */
export function EmbeddedPYQs({ pyqs }: { pyqs: PYQ[] }) {
  if (pyqs.length === 0) return null;

  return (
    <section className="mt-8 border-t-2 border-rose-300/40 pt-6">
      {/* Section header */}
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-sm">
          <FileQuestion className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold tracking-tight">
            GATE Previous Year Questions
          </h2>
          <p className="text-[12px] text-muted-foreground">
            {pyqs.length} real GATE ES question{pyqs.length !== 1 ? "s" : ""}{" "}
            from {Math.min(...pyqs.map((p) => p.year))}–
            {Math.max(...pyqs.map((p) => p.year))} — test yourself, then reveal
            the answer
          </p>
        </div>
      </div>

      {/* PYQ cards */}
      <div className="space-y-3">
        {pyqs.map((pyq, i) => (
          <EmbeddedPYQCard key={pyq.id} pyq={pyq} index={i + 1} />
        ))}
      </div>
    </section>
  );
}

function EmbeddedPYQCard({ pyq, index }: { pyq: PYQ; index: number }) {
  const [revealed, setRevealed] = React.useState(false);
  const [selectedOpt, setSelectedOpt] = React.useState<string | null>(null);

  const show = revealed;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
    >
      {/* Question header */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 px-4 py-2.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-100 text-[11px] font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
          {index}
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
        <span className="text-[11px] text-muted-foreground">
          {pyq.questionNumber}
        </span>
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
                <Eye className="h-3.5 w-3.5" /> Reveal Answer
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Question body */}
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
          // NAT input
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
                  {pyq.correctAnswer.includes(selectedOpt || "") &&
                  selectedOpt ? (
                    <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Correct!
                    </span>
                  ) : selectedOpt ? (
                    <span className="flex items-center gap-1 text-rose-700 dark:text-rose-400">
                      <XCircle className="h-4 w-4" /> Incorrect
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Lightbulb className="h-4 w-4" /> Answer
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

        {/* Hint when not revealed */}
        {!show ? (
          <div className="mt-2 text-[11px] text-muted-foreground">
            💡 Try to answer first, then click &ldquo;Reveal Answer&rdquo; to
            check + see the explanation
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
