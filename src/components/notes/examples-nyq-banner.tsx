"use client";

import * as React from "react";
import { getExamplesByTopic, type WorkedExample } from "@/lib/data/examples-nyq";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  TrendingUp,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Calculator,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

/**
 * ExamplesNYQBanner — renders Worked Examples + Predicted NYQs
 * for a microbiology topic. Placed after the LO banner, before NotesContent.
 *
 * Each card shows:
 *   - Question (MCQ/MSQ/NAT)
 *   - PYQ inspiration + LO tested
 *   - Reveal button → correct answer + explanation + formula
 *   - Rationale (why GATE might ask this)
 */
export function ExamplesNYQBanner({ topicId }: { topicId: string }) {
  const examples = React.useMemo(() => getExamplesByTopic(topicId), [topicId]);

  if (examples.length === 0) return null;

  return (
    <div className="mb-4 space-y-2">
      <div className="flex items-center gap-1.5 border-b border-violet-300/40 pb-1">
        <Sparkles className="h-4 w-4 text-violet-600" />
        <h3 className="text-[13px] font-bold uppercase tracking-wide text-violet-700 dark:text-violet-400">
          Worked Examples + Predicted NYQs
        </h3>
        <Badge variant="outline" className="ml-auto h-4 px-1.5 text-[9px] font-bold">
          {examples.length} questions
        </Badge>
      </div>
      {examples.map((ex, i) => (
        <ExampleCard key={ex.id} ex={ex} index={i + 1} />
      ))}
    </div>
  );
}

function ExampleCard({ ex, index }: { ex: WorkedExample; index: number }) {
  const [revealed, setRevealed] = React.useState(false);
  const [selectedOpt, setSelectedOpt] = React.useState<string | null>(null);
  const isNYQ = ex.type === "nyq";
  const isNumerical = ex.questionType === "NAT";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border shadow-sm",
        isNYQ
          ? "border-rose-300/60 bg-gradient-to-br from-rose-50 to-pink-50 dark:border-rose-800/40 dark:from-rose-950/20 dark:to-pink-950/20"
          : "border-sky-300/60 bg-gradient-to-br from-sky-50 to-cyan-50 dark:border-sky-800/40 dark:from-sky-950/20 dark:to-cyan-950/20"
      )}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-border/40 bg-background/40 px-3 py-1.5">
        <span
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white",
            isNYQ ? "bg-rose-500" : "bg-sky-500"
          )}
        >
          {index}
        </span>
        {isNYQ ? (
          <TrendingUp className="h-3.5 w-3.5 text-rose-600" />
        ) : (
          <Sparkles className="h-3.5 w-3.5 text-sky-600" />
        )}
        <span className="text-[11px] font-bold tracking-tight">
          {ex.label}
        </span>
        <Badge
          variant="outline"
          className={cn(
            "h-4 px-1.5 text-[9px] font-bold",
            ex.questionType === "NAT"
              ? "border-amber-400 text-amber-700 dark:text-amber-300"
              : ex.questionType === "MSQ"
              ? "border-violet-400 text-violet-700 dark:text-violet-300"
              : "border-emerald-400 text-emerald-700 dark:text-emerald-300"
          )}
        >
          {ex.questionType}
        </Badge>
        <Badge variant="outline" className="h-4 px-1.5 text-[9px] font-medium">
          {ex.difficulty}
        </Badge>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setRevealed((v) => !v)}
          className="ml-auto h-6 gap-1 px-2 text-[10px]"
        >
          {revealed ? (
            <>
              <EyeOff className="h-3 w-3" /> Hide
            </>
          ) : (
            <>
              <Eye className="h-3 w-3" /> Reveal
            </>
          )}
        </Button>
      </div>

      {/* Body */}
      <div className="space-y-1.5 px-3 py-2">
        {/* Question */}
        <p className="text-[12px] leading-relaxed text-foreground">
          {ex.question}
        </p>

        {/* Options (for MCQ/MSQ) */}
        {ex.options ? (
          <div className="space-y-1">
            {ex.options.map((opt, i) => {
              const letter = opt.trim().startsWith("(")
                ? opt.trim().slice(1, 2)
                : String.fromCharCode(65 + i);
              const isCorrect = revealed && ex.correctAnswer.includes(`(${letter})`);
              const isSelected = selectedOpt === `(${letter})`;
              return (
                <button
                  key={i}
                  onClick={() => !revealed && setSelectedOpt(`(${letter})`)}
                  disabled={revealed}
                  className={cn(
                    "flex w-full items-start gap-1.5 rounded-md border px-2 py-1 text-left text-[11px] transition-all",
                    isCorrect
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                      : revealed && isSelected && !isCorrect
                      ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30"
                      : isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold",
                      isCorrect
                        ? "bg-emerald-500 text-white"
                        : revealed && isSelected && !isCorrect
                        ? "bg-rose-500 text-white"
                        : isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="h-2.5 w-2.5" />
                    ) : revealed && isSelected && !isCorrect ? (
                      <XCircle className="h-2.5 w-2.5" />
                    ) : (
                      letter
                    )}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>
        ) : null}

        {/* NAT input */}
        {isNumerical && !revealed ? (
          <input
            type="text"
            value={selectedOpt || ""}
            onChange={(e) => setSelectedOpt(e.target.value)}
            placeholder="Enter numerical answer..."
            className="h-8 w-full rounded-md border-2 border-border bg-background px-2 font-mono text-[11px] focus:border-primary focus:outline-none"
          />
        ) : null}

        {/* Reveal section */}
        <AnimatePresence>
          {revealed ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-1.5 rounded-md border border-emerald-300/60 bg-emerald-50/60 p-2 dark:bg-emerald-950/20">
                {/* Answer */}
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                    Answer:
                  </span>
                  <code className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[11px] font-bold text-foreground">
                    {ex.correctAnswer}
                  </code>
                </div>

                {/* Explanation */}
                <p className="text-[11px] leading-relaxed text-foreground/85">
                  <span className="font-semibold">Explanation:</span> {ex.explanation}
                </p>

                {/* Formula */}
                {ex.formula ? (
                  <div className="flex items-start gap-1 rounded-md bg-violet-50/60 px-2 py-1 dark:bg-violet-950/20">
                    <Calculator className="mt-0.5 h-2.5 w-2.5 shrink-0 text-violet-500" />
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                        Formula:
                      </span>
                      <code className="ml-1 font-mono text-[10px] text-foreground">
                        {ex.formula}
                      </code>
                    </div>
                  </div>
                ) : null}

                {/* Rationale */}
                <div className="flex items-start gap-1 rounded-md bg-rose-50/60 px-2 py-1 dark:bg-rose-950/20">
                  <Lightbulb className="mt-0.5 h-2.5 w-2.5 shrink-0 text-amber-500" />
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wide text-rose-600 dark:text-rose-400">
                      Why asked:
                    </span>
                    <span className="ml-1 text-[10px] text-foreground/85">
                      {ex.rationale}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Footer metadata */}
        <div className="flex flex-wrap items-center gap-1 border-t border-border/30 pt-1 text-[9px] text-muted-foreground">
          <span className="flex items-center gap-0.5">
            <Target className="h-2.5 w-2.5" /> {ex.loId.toUpperCase()}
          </span>
          <span className="text-border">·</span>
          <span className="italic">Inspired by: {ex.inspiredBy}</span>
        </div>
      </div>
    </div>
  );
}
