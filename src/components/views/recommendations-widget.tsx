"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { getRecommendations, getReasonConfig } from "@/lib/data/recommendations";
import { subjects, getModule } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  ChevronRight,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

/** Smart recommendations widget — suggests next topics to study. */
export function RecommendationsWidget() {
  const subject = useNotesStore((s) => s.subject);
  const readTopics = useNotesStore((s) => s.readTopics);
  const quizHistory = useNotesStore((s) => s.quizHistory);
  const bookmarks = useNotesStore((s) => s.bookmarks);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);

  const recs = React.useMemo(
    () =>
      getRecommendations(
        subject,
        readTopics,
        quizHistory,
        bookmarks,
        5
      ),
    [subject, readTopics, quizHistory, bookmarks]
  );

  const subj = subjects.find((s) => s.id === subject)!;
  const totalTopics = subj.moduleIds.reduce((sum, mid) => {
    const m = getModule(mid);
    return sum + (m?.topicIds.length || 0);
  }, 0);
  const readCount = readTopics.filter((id) => {
    const t = subj.moduleIds
      .map((mid) => getModule(mid))
      .flatMap((m) => m?.topicIds || []);
    return t.includes(id);
  }).length;

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold leading-none">
              Recommended Next
            </div>
            <div className="text-[10px] text-muted-foreground">
              {readCount}/{totalTopics} of {subj.shortName} read
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setView("notes")}
          className="h-7 gap-1 text-[11px] text-primary"
        >
          All <ChevronRight className="h-3 w-3" />
        </Button>
      </div>

      <ul className="space-y-1.5">
        {recs.map((rec, i) => {
          const cfg = getReasonConfig(rec.reasonType);
          return (
            <motion.li
              key={rec.topic.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
            >
              <button
                onClick={() => setActiveTopic(rec.topic.id, rec.moduleId)}
                className="group flex w-full items-center gap-2.5 rounded-lg border border-border bg-card p-2 text-left transition-all hover:border-primary/40 hover:bg-accent/40"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted text-[11px] font-bold tabular-nums text-muted-foreground">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-semibold leading-tight">
                    {rec.topic.title}
                  </span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-1">
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 rounded px-1 py-0.5 text-[9px] font-semibold leading-none",
                        cfg.bg,
                        cfg.color
                      )}
                    >
                      {cfg.icon} {cfg.label}
                    </span>
                    <span className="truncate text-[9.5px] text-muted-foreground">
                      {rec.reason}
                    </span>
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </button>
            </motion.li>
          );
        })}
      </ul>

      {readCount === 0 ? (
        <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-muted/40 p-2 text-[10.5px] text-muted-foreground">
          <Lightbulb className="mt-0.5 h-3 w-3 shrink-0 text-amber-500" />
          <span>
            Tip: Start with high-weightage topics (🔥) — they appear most
            frequently in GATE PYQs.
          </span>
        </div>
      ) : readCount >= totalTopics * 0.8 ? (
        <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-emerald-50 p-2 text-[10.5px] text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">
          <TrendingUp className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            Great progress! Focus on weak areas and spaced-repetition review.
          </span>
        </div>
      ) : null}
    </div>
  );
}
