"use client";

import * as React from "react";
import { getLOsByTopic, type LearningObjective } from "@/lib/data/learning-objectives";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  TrendingUp,
  Calculator,
  Lightbulb,
  Hash,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * LearningObjectivesBanner — renders at the top of each microbiology topic's notes
 * showing the Learning Objectives fulfilled + PYQ patterns to expect.
 * Source: Official GATE ES Learning Objectives PDF (EMBLO.pdf).
 */
export function LearningObjectivesBanner({ topicId }: { topicId: string }) {
  const los = React.useMemo(() => getLOsByTopic(topicId), [topicId]);

  if (los.length === 0) return null;

  return (
    <div className="mb-4 space-y-2">
      {los.map((lo, i) => (
        <LOBadge key={lo.id} lo={lo} index={i + 1} />
      ))}
    </div>
  );
}

function LOBadge({ lo, index }: { lo: LearningObjective; index: number }) {
  const isNumerical = lo.type === "numerical" || lo.type === "both";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-gradient-to-br shadow-sm",
        isNumerical
          ? "border-amber-300/60 from-amber-50 to-orange-50 dark:border-amber-800/40 dark:from-amber-950/20 dark:to-orange-950/20"
          : "border-emerald-300/60 from-emerald-50 to-teal-50 dark:border-emerald-800/40 dark:from-emerald-950/20 dark:to-teal-950/20"
      )}
    >
      {/* Header strip */}
      <div className="flex items-center gap-2 border-b border-border/50 bg-background/40 px-3 py-1.5">
        <span
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white",
            isNumerical ? "bg-amber-500" : "bg-emerald-500"
          )}
        >
          {index}
        </span>
        <Target className={cn("h-3.5 w-3.5", isNumerical ? "text-amber-600" : "text-emerald-600")} />
        <span className="text-[12px] font-bold tracking-tight">{lo.title}</span>
        <Badge
          variant="outline"
          className={cn(
            "ml-auto h-4 px-1.5 text-[9px] font-bold",
            isNumerical
              ? "border-amber-400 text-amber-700 dark:text-amber-300"
              : "border-emerald-400 text-emerald-700 dark:text-emerald-300"
          )}
        >
          {lo.type === "numerical" ? (
            <>
              <Calculator className="mr-0.5 h-2.5 w-2.5" /> NAT
            </>
          ) : lo.type === "both" ? (
            <>
              <Hash className="mr-0.5 h-2.5 w-2.5" /> MCQ+NAT
            </>
          ) : (
            <>
              <Sparkles className="mr-0.5 h-2.5 w-2.5" /> MCQ
            </>
          )}
        </Badge>
      </div>

      {/* Body */}
      <div className="space-y-1.5 px-3 py-2">
        {/* LO description */}
        <p className="text-[11.5px] leading-relaxed text-foreground/80">
          <span className="font-semibold">Learning Objective:</span> {lo.description}
        </p>

        {/* PYQ pattern */}
        <div className="flex items-start gap-1.5 rounded-md bg-background/60 px-2 py-1">
          <TrendingUp className="mt-0.5 h-3 w-3 shrink-0 text-rose-500" />
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wide text-rose-600 dark:text-rose-400">
              PYQ Pattern:
            </span>
            <span className="ml-1 text-[11px] text-foreground/85">{lo.pyqPattern}</span>
          </div>
        </div>

        {/* Formulas (if numerical) */}
        {lo.formulas && lo.formulas.length > 0 ? (
          <div className="flex flex-wrap items-start gap-1.5 rounded-md bg-violet-50/60 px-2 py-1 dark:bg-violet-950/20">
            <Lightbulb className="mt-0.5 h-3 w-3 shrink-0 text-violet-500" />
            <div className="min-w-0 flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                Key Formulas:
              </span>
              <div className="mt-0.5 flex flex-wrap gap-1">
                {lo.formulas.map((f, i) => (
                  <code
                    key={i}
                    className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[10px] text-foreground"
                  >
                    {f}
                  </code>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* PYQ years */}
        {lo.pyqYears && lo.pyqYears.length > 0 ? (
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <span className="font-semibold">Asked in:</span>
            {lo.pyqYears.map((y) => (
              <Badge key={y} variant="secondary" className="h-4 px-1 text-[9px] font-bold">
                {y}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
