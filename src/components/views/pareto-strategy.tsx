"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { analyzeSubject, getTopicAnalysis, weightageConfig } from "@/lib/data/analysis";
import { subjects, getModule, allTopics, getTopicMeta } from "@/lib/data";
import { pyqBank } from "@/lib/data/pyq";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingDown,
  Target,
  Flame,
  ArrowRight,
  Zap,
  Trophy,
  Layers,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface Ratio {
  id: string;
  label: string;
  vitalPct: number;
  trivialPct: number;
  desc: string;
}

const RATIOS: Ratio[] = [
  {
    id: "90:10",
    label: "90:10",
    vitalPct: 10,
    trivialPct: 90,
    desc: "Laser focus — master the absolute essentials",
  },
  {
    id: "80:20",
    label: "80:20",
    vitalPct: 20,
    trivialPct: 80,
    desc: "Classic Pareto — biggest bang for your buck",
  },
  {
    id: "75:25",
    label: "75:25",
    vitalPct: 25,
    trivialPct: 75,
    desc: "Balanced — core + some breadth",
  },
  {
    id: "70:30",
    label: "70:30",
    vitalPct: 30,
    trivialPct: 70,
    desc: "Broad coverage — safer bet for GATE",
  },
];

interface ParetoTopic {
  topicId: string;
  title: string;
  moduleId: string;
  moduleTitle: string;
  moduleOrder: number;
  pyqCount: number;
  directCount: number;
  indirectCount: number;
  isFundamental: boolean;
  weightage: string;
  priority: number;
}

export function ParetoStrategy() {
  const subject = useNotesStore((s) => s.subject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);
  const [selectedRatio, setSelectedRatio] = React.useState<Ratio>(RATIOS[1]); // default 80:20

  // Build ranked topic list for this subject (all topics, not just those with PYQs)
  const rankedTopics = React.useMemo<ParetoTopic[]>(() => {
    const subj = subjects.find((s) => s.id === subject)!;
    const subjectTopics = allTopics.filter((t) => t.subjectId === subject);
    return subjectTopics
      .map((t) => {
        const analysis = getTopicAnalysis(t.id);
        if (!analysis) return null;
        const mod = getModule(t.moduleId);
        return {
          topicId: t.id,
          title: t.title,
          moduleId: t.moduleId,
          moduleTitle: mod?.title || "",
          moduleOrder: mod?.order || 0,
          pyqCount: analysis.pyqCount,
          directCount: analysis.directPyqCount,
          indirectCount: analysis.indirectPyqCount,
          isFundamental: analysis.isFundamental,
          weightage: analysis.weightage,
          priority: analysis.priority,
        } as ParetoTopic;
      })
      .filter(Boolean) as ParetoTopic[];
  }, [subject]);

  // Sort by priority (PYQ count + fundamental + trend)
  const sorted = React.useMemo(
    () =>
      [...rankedTopics].sort((a, b) => {
        // Primary: PYQ count (direct counts double)
        const aScore = a.directCount * 2 + a.indirectCount + (a.isFundamental ? 3 : 0);
        const bScore = b.directCount * 2 + b.indirectCount + (b.isFundamental ? 3 : 0);
        if (bScore !== aScore) return bScore - aScore;
        return b.priority - a.priority;
      }),
    [rankedTopics]
  );

  const totalTopics = sorted.length;
  const totalPyqs = sorted.reduce((s, t) => s + t.pyqCount, 0);

  // Vital few = top X% of topics
  const vitalCount = Math.max(1, Math.ceil((totalTopics * selectedRatio.vitalPct) / 100));
  const vitalTopics = sorted.slice(0, vitalCount);
  const trivialTopics = sorted.slice(vitalCount);

  const vitalPyqs = vitalTopics.reduce((s, t) => s + t.pyqCount, 0);
  const vitalPct = totalPyqs > 0 ? Math.round((vitalPyqs / totalPyqs) * 100) : 0;
  const trivialPct = 100 - vitalPct;

  // For the selected ratio, compute what coverage you'd get
  const actualRatio = `${vitalPct}:${100 - vitalPct}`;

  return (
    <div className="rounded-xl border-2 border-violet-300/50 bg-gradient-to-br from-violet-50/50 to-fuchsia-50/30 p-4 dark:border-violet-800/40 dark:from-violet-950/20 dark:to-fuchsia-950/10">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-sm">
          <TrendingDown className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h2 className="text-base font-bold leading-tight">
            Pareto Study Strategy
          </h2>
          <p className="text-[11px] text-muted-foreground">
            Identify the &ldquo;vital few&rdquo; topics that yield the most
            GATE marks
          </p>
        </div>
        <Badge className="bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
          {subject === "chemistry" ? "Env Chemistry" : "Env Microbiology"}
        </Badge>
      </div>

      {/* Ratio selector */}
      <div className="mb-4">
        <div className="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
          Choose your strategy ratio
        </div>
        <div className="flex flex-wrap gap-1.5">
          {RATIOS.map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedRatio(r)}
              className={cn(
                "group flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-all",
                selectedRatio.id === r.id
                  ? "border-violet-500 bg-violet-100 dark:border-violet-700 dark:bg-violet-950/40"
                  : "border-border bg-card hover:border-violet-400/50 hover:bg-accent/40"
              )}
            >
              <span
                className={cn(
                  "text-sm font-extrabold tabular-nums",
                  selectedRatio.id === r.id
                    ? "text-violet-700 dark:text-violet-300"
                    : "text-foreground"
                )}
              >
                {r.label}
              </span>
              <span className="text-[9px] text-muted-foreground">{r.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Pareto chart visualization */}
      <div className="mb-4 rounded-lg border border-border bg-background p-3">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="font-semibold">
            {vitalCount} topics ({selectedRatio.vitalPct}% of syllabus)
          </span>
          <span className="text-muted-foreground">
            cover{" "}
            <strong className={vitalPct >= 60 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}>
              {vitalPct}%
            </strong>{" "}
            of PYQs
          </span>
        </div>
        {/* Stacked bar */}
        <div className="flex h-8 overflow-hidden rounded-lg">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${vitalPct}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center justify-center bg-gradient-to-r from-violet-500 to-fuchsia-500 text-[10px] font-bold text-white"
            title={`Vital few: ${vitalPyqs} PYQs`}
          >
            {vitalPct >= 15 ? `${vitalPct}%` : ""}
          </motion.div>
          <motion.div
            initial={{ width: "100%" }}
            animate={{ width: `${trivialPct}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center justify-center bg-muted text-[10px] font-bold text-muted-foreground"
            title={`Trivial many: ${totalPyqs - vitalPyqs} PYQs`}
          >
            {trivialPct >= 15 ? `${trivialPct}%` : ""}
          </motion.div>
        </div>
        <div className="mt-1.5 flex items-center gap-3 text-[9px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded bg-violet-500" /> Vital few ({vitalPyqs} PYQs)
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded bg-muted-foreground/40" /> Trivial many ({totalPyqs - vitalPyqs} PYQs)
          </span>
          <span className="ml-auto">
            Actual ratio:{" "}
            <strong className="text-foreground">{actualRatio}</strong>
          </span>
        </div>
      </div>

      {/* Insight banner */}
      <div
        className={cn(
          "mb-4 flex items-start gap-2 rounded-lg p-2.5 text-[12px]",
          vitalPct >= 60
            ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200"
            : vitalPct >= 40
            ? "bg-amber-50 text-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
            : "bg-rose-50 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200"
        )}
      >
        <Zap className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          {vitalPct >= 60 ? (
            <>
              <strong>Excellent leverage!</strong> Mastering just{" "}
              <strong>{vitalCount} topics</strong> ({selectedRatio.vitalPct}% of
              syllabus) covers <strong>{vitalPct}%</strong> of all GATE PYQs in{" "}
              {subject === "chemistry" ? "Environmental Chemistry" : "Environmental Microbiology"}. This is your{" "}
              <strong>high-ROI study zone</strong>.
            </>
          ) : vitalPct >= 40 ? (
            <>
              <strong>Good leverage.</strong> Studying{" "}
              <strong>{vitalCount} topics</strong> covers{" "}
              <strong>{vitalPct}%</strong> of PYQs. Consider expanding to{" "}
              <strong>70:30</strong> for broader coverage.
            </>
          ) : (
            <>
              <strong>Lower concentration than expected.</strong> PYQs are
              spread across many topics. Try{" "}
              <strong>70:30</strong> or{" "}
              <strong>75:25</strong> for better risk coverage.
            </>
          )}
        </span>
      </div>

      {/* Vital few topics list */}
      <div className="mb-3">
        <div className="mb-2 flex items-center gap-1.5">
          <Trophy className="h-4 w-4 text-amber-500" />
          <h3 className="text-sm font-bold">
            The Vital Few — Study These First
          </h3>
          <Badge variant="secondary" className="text-[9px]">
            {vitalCount} topics
          </Badge>
        </div>
        <div className="space-y-1.5">
          {vitalTopics.map((t, i) => {
            const wc = weightageConfig[t.weightage as keyof typeof weightageConfig];
            return (
              <motion.div
                key={t.topicId}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <button
                  onClick={() => setActiveTopic(t.topicId, t.moduleId)}
                  className="group flex w-full items-center gap-2 rounded-lg border border-violet-300/40 bg-card p-2 text-left transition-all hover:border-violet-400 hover:bg-violet-50/40 dark:border-violet-800/30 dark:hover:bg-violet-950/20"
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[11px] font-bold",
                      i < 3
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                        : "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300"
                    )}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-[12.5px] font-semibold leading-tight">
                        {t.title}
                      </span>
                      {t.isFundamental ? (
                        <span className="shrink-0 rounded bg-emerald-100 px-1 py-0.5 text-[7px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                          FUND
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-0.5 truncate text-[10px] text-muted-foreground">
                      M{t.moduleOrder}. {t.moduleTitle}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {/* PYQ count badge */}
                    <span
                      className={cn(
                        "flex h-6 min-w-[28px] items-center justify-center gap-0.5 rounded text-[10px] font-bold",
                        wc.bg,
                        wc.color
                      )}
                    >
                      {wc.icon} {t.pyqCount > 0 ? t.pyqCount : "—"}
                    </span>
                    {t.directCount > 0 ? (
                      <span className="text-[8px] font-bold text-rose-600 dark:text-rose-400">
                        {t.directCount}D
                      </span>
                    ) : null}
                    {t.indirectCount > 0 ? (
                      <span className="text-[8px] font-bold text-amber-600 dark:text-amber-400">
                        {t.indirectCount}I
                      </span>
                    ) : null}
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-violet-500" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Trivial many summary */}
      {trivialTopics.length > 0 ? (
        <div className="rounded-lg border border-border bg-muted/30 p-2.5">
          <div className="mb-1.5 flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-[11px] font-semibold text-muted-foreground">
              The Trivial Many — Lower Priority
            </span>
            <Badge variant="outline" className="text-[9px]">
              {trivialTopics.length} topics · {totalPyqs - vitalPyqs} PYQs
            </Badge>
          </div>
          <p className="text-[10.5px] leading-relaxed text-muted-foreground">
            These {trivialTopics.length} topics together account for only{" "}
            <strong>{trivialPct}%</strong> of PYQs. Study them after mastering
            the vital few — or skim for conceptual understanding only.
          </p>
          <button
            onClick={() => setView("notes")}
            className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-violet-600 hover:underline dark:text-violet-400"
          >
            Browse all {totalTopics} topics <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      ) : null}

      {/* Strategy actions */}
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() => {
            // Navigate to the first vital topic
            if (vitalTopics[0]) {
              setActiveTopic(vitalTopics[0].topicId, vitalTopics[0].moduleId);
            }
          }}
          className="h-8 gap-1.5 bg-violet-600 text-white hover:bg-violet-700"
        >
          <Flame className="h-3.5 w-3.5" /> Start with #1:{" "}
          {vitalTopics[0]?.title.slice(0, 30)}
          {vitalTopics[0] && vitalTopics[0].title.length > 30 ? "…" : ""}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            toast.success("Strategy saved to notes", {
              description: `${selectedRatio.label} strategy: ${vitalCount} vital topics cover ${vitalPct}% of PYQs`,
            });
          }}
          className="h-8 gap-1.5 text-xs"
        >
          <Target className="h-3.5 w-3.5" /> Save strategy
        </Button>
      </div>
    </div>
  );
}
