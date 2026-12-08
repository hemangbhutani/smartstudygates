"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  getRevisionQueue,
  reviewStatusConfig,
  type ReviewItem,
} from "@/lib/data/revision-queue";
import { getTopic, getTopicMeta, getModule, subjects } from "@/lib/data";
import { NotesContent } from "@/components/notes/notes-content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  SkipForward,
  Clock,
  CalendarClock,
  Sparkles,
  Trophy,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { getPYQsByTopic } from "@/lib/data/extras";

export function ReviewSessionView() {
  const subject = useNotesStore((s) => s.subject);
  const topicReadDates = useNotesStore((s) => s.topicReadDates);
  const recordTopicRead = useNotesStore((s) => s.recordTopicRead);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);

  const queue = React.useMemo(
    () => getRevisionQueue(subject, topicReadDates),
    [subject, topicReadDates]
  );

  const [idx, setIdx] = React.useState(0);
  const [reviewed, setReviewed] = React.useState<string[]>([]);
  const [skipped, setSkipped] = React.useState<string[]>([]);
  const [finished, setFinished] = React.useState(false);

  const current = queue[idx];
  const total = queue.length;

  const handleReviewed = () => {
    if (!current) return;
    recordTopicRead(current.topic.id);
    setReviewed((r) => [...r, current.topic.id]);
    goNext();
    toast.success("Marked as reviewed", {
      description: "Next review date updated.",
      duration: 1500,
    });
  };

  const handleSkip = () => {
    if (!current) return;
    setSkipped((s) => [...s, current.topic.id]);
    goNext();
  };

  const goNext = () => {
    if (idx >= total - 1) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
    }
  };

  const goPrev = () => {
    if (idx > 0) setIdx((i) => i - 1);
  };

  const restart = () => {
    setIdx(0);
    setReviewed([]);
    setSkipped([]);
    setFinished(false);
  };

  // ===== EMPTY STATE: no due items =====
  if (total === 0) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <div className="border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <RotateCw className="h-5 w-5 text-emerald-500" />
            <h1 className="text-2xl font-extrabold tracking-tight">
              Review Session
            </h1>
          </div>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Step through your due spaced-repetition reviews one topic at a time.
          </p>
        </div>
        <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-border bg-muted/30 p-10 text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/40">
            <CalendarClock className="h-7 w-7 text-emerald-500" />
          </div>
          <p className="text-sm font-semibold">All caught up! 🎉</p>
          <p className="mt-1 max-w-sm text-xs text-muted-foreground">
            No topics are due for review right now. Read new topics to populate
            your revision schedule — reviews appear here based on
            spaced-repetition intervals (4-21 days).
          </p>
          <Button
            onClick={() => setView("notes")}
            className="mt-3 h-9 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            Browse Notes <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  // ===== FINISHED STATE =====
  if (finished) {
    const pct = total ? Math.round((reviewed.length / total) * 100) : 0;
    return (
      <div className="mx-auto w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border-b border-border pb-4 text-center"
        >
          <div
            className={cn(
              "mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br",
              pct >= 80
                ? "from-emerald-400 to-teal-500"
                : pct >= 50
                ? "from-amber-400 to-orange-500"
                : "from-rose-400 to-rose-600"
            )}
          >
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold">Review Session Complete!</h1>
          <p className="mt-1 text-[13px] text-muted-foreground">
            You reviewed {reviewed.length} of {total} due topics
          </p>
        </motion.div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <SummaryStat label="Reviewed" value={reviewed.length} accent="emerald" />
          <SummaryStat label="Skipped" value={skipped.length} accent="amber" />
          <SummaryStat label="Total" value={total} accent="teal" />
        </div>

        <Card className="mt-4 p-3">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Completion rate
          </div>
          <div className="mt-1 flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-sm font-bold tabular-nums">{pct}%</span>
          </div>
        </Card>

        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            onClick={restart}
            className="h-10 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <RotateCw className="h-4 w-4" /> Review Again
          </Button>
          <Button
            variant="outline"
            onClick={() => setView("superdash")}
            className="h-10 gap-1.5"
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  // ===== ACTIVE REVIEW =====
  const topic = current.topic;
  const meta = getTopicMeta(topic.id);
  const mod = getModule(topic.moduleId);
  const subj = subjects.find((s) => s.id === subject)!;
  const cfg = reviewStatusConfig[current.status];
  const pyqs = getPYQsByTopic(topic.id);
  const progress = ((idx + 1) / total) * 100;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col">
      {/* Top bar: progress + counter */}
      <div className="sticky top-14 z-10 -mx-2 mb-3 rounded-lg border border-border bg-background/90 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tabular-nums">
            {idx + 1}/{total}
          </span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <Badge
            className={cn("h-5 gap-1 text-[10px] font-bold", cfg.bg, cfg.color)}
          >
            {cfg.icon} {cfg.label}
          </Badge>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={topic.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {/* Topic header */}
          <div className="border-b border-border pb-4">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="gap-1">
                <span className="font-semibold">{subj.gateSection}</span>
                <span className="text-muted-foreground">{subj.shortName}</span>
              </Badge>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              {mod ? (
                <Badge variant="secondary" className="max-w-[260px] truncate">
                  {mod.title}
                </Badge>
              ) : null}
              {meta ? (
                <Badge variant="outline" className="gap-1 font-normal">
                  <Clock className="h-3 w-3" /> {meta.readingTime} min
                </Badge>
              ) : null}
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {topic.title}
            </h1>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
              {topic.summary}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <CalendarClock className="h-3 w-3" /> Read {current.daysSinceRead}d
                ago · review every {current.interval}d
              </span>
              {pyqs.length > 0 ? (
                <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400">
                  <Sparkles className="h-3 w-3" /> {pyqs.length} PYQ
                  {pyqs.length !== 1 ? "s" : ""}
                </span>
              ) : null}
            </div>
          </div>

          {/* Notes content */}
          <article className="min-w-0 py-6">
            <NotesContent blocks={topic.content} />

            {/* Quick points + formulas inline for review context */}
            {topic.quickPoints && topic.quickPoints.length > 0 ? (
              <div className="mt-6 rounded-lg border border-amber-300/50 bg-amber-50/50 p-3.5 dark:border-amber-800/40 dark:bg-amber-950/20">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                  <Sparkles className="h-3.5 w-3.5" /> Quick Revision Points
                </div>
                <ul className="space-y-1.5 text-[12.5px] leading-relaxed text-foreground/85">
                  {topic.quickPoints.map((p, i) => (
                    <li key={i} className="flex gap-1.5">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        </motion.div>
      </AnimatePresence>

      {/* Action bar */}
      <div className="sticky bottom-0 z-10 mt-4 flex items-center gap-2 rounded-lg border border-border bg-background/95 px-3 py-2.5 backdrop-blur-md">
        <Button
          variant="outline"
          size="sm"
          onClick={goPrev}
          disabled={idx === 0}
          className="h-9 gap-1.5"
        >
          <ChevronLeft className="h-4 w-4" /> Prev
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setActiveTopic(topic.id, mod?.id)}
          className="h-9 gap-1.5"
        >
          Open full notes
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSkip}
            className="h-9 gap-1.5 text-amber-600 hover:text-amber-700"
          >
            <SkipForward className="h-4 w-4" /> Skip
          </Button>
          <Button
            size="sm"
            onClick={handleReviewed}
            className="h-9 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <Check className="h-4 w-4" /> Mark Reviewed
          </Button>
        </div>
      </div>

      {/* Mini palette */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {queue.map((q, i) => {
          const isReviewed = reviewed.includes(q.topic.id);
          const isSkipped = skipped.includes(q.topic.id);
          const isCurrent = i === idx;
          return (
            <button
              key={q.topic.id}
              onClick={() => setIdx(i)}
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-md border text-[10px] font-bold transition-colors",
                isCurrent
                  ? "border-primary bg-primary text-primary-foreground"
                  : isReviewed
                  ? "border-emerald-400 bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                  : isSkipped
                  ? "border-amber-400 bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                  : "border-border hover:bg-accent"
              )}
              title={`${i + 1}. ${q.topic.title}`}
            >
              {isReviewed ? <Check className="h-3 w-3" /> : i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-4", className)}>
      {children}
    </div>
  );
}

function SummaryStat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent: "emerald" | "amber" | "teal";
}) {
  const accentMap = {
    emerald: "from-emerald-500 to-emerald-600",
    amber: "from-amber-500 to-amber-600",
    teal: "from-teal-500 to-teal-600",
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-3 text-center">
      <div
        className={cn(
          "mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br text-white",
          accentMap[accent]
        )}
      >
        <span className="text-xs font-bold">{value}</span>
      </div>
      <div className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
