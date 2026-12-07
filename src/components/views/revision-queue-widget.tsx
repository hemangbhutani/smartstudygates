"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  getRevisionQueue,
  reviewStatusConfig,
} from "@/lib/data/revision-queue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  RotateCw,
  ChevronRight,
  Clock,
  CalendarClock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

/** Revision queue widget — spaced-repetition review scheduling. */
export function RevisionQueueWidget() {
  const subject = useNotesStore((s) => s.subject);
  const topicReadDates = useNotesStore((s) => s.topicReadDates);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);

  const queue = React.useMemo(
    () => getRevisionQueue(subject, topicReadDates),
    [subject, topicReadDates]
  );

  const overdueCount = queue.filter((q) => q.status === "overdue").length;
  const dueTodayCount = queue.filter((q) => q.status === "due-today").length;

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg text-white",
              overdueCount > 0
                ? "bg-gradient-to-br from-rose-500 to-rose-700"
                : dueTodayCount > 0
                ? "bg-gradient-to-br from-amber-500 to-orange-600"
                : "bg-gradient-to-br from-emerald-500 to-teal-600"
            )}
          >
            <RotateCw className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold leading-none">Revision Queue</div>
            <div className="text-[10px] text-muted-foreground">
              Spaced-repetition review
            </div>
          </div>
        </div>
        {queue.length > 0 ? (
          <Badge
            variant="secondary"
            className={cn(
              "h-6 gap-1 text-[10px] font-bold",
              overdueCount > 0
                ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                : "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
            )}
          >
            {overdueCount + dueTodayCount} due
          </Badge>
        ) : null}
      </div>

      {queue.length === 0 ? (
        <div className="flex flex-col items-center rounded-lg border border-dashed border-border bg-muted/30 p-6 text-center">
          <CalendarClock className="mb-2 h-7 w-7 text-emerald-500" />
          <p className="text-xs font-semibold">All caught up! 🎉</p>
          <p className="mt-0.5 text-[10.5px] text-muted-foreground">
            Read topics to populate your revision schedule. Reviews appear here
            based on spaced-repetition intervals.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setView("notes")}
            className="mt-2.5 h-7 gap-1 text-[11px]"
          >
            Browse notes <ChevronRight className="h-3 w-3" />
          </Button>
        </div>
      ) : (
        <ul className="space-y-1.5">
          {queue.slice(0, 5).map((item, i) => {
            const cfg = reviewStatusConfig[item.status];
            return (
              <motion.li
                key={item.topic.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.25 }}
              >
                <button
                  onClick={() => setActiveTopic(item.topic.id, item.moduleId)}
                  className="group flex w-full items-center gap-2.5 rounded-lg border border-border bg-card p-2 text-left transition-all hover:border-primary/40 hover:bg-accent/40"
                >
                  <span
                    className={cn(
                      "flex h-6 min-w-[44px] shrink-0 items-center justify-center gap-0.5 rounded px-1 text-[9px] font-bold leading-none",
                      cfg.bg,
                      cfg.color
                    )}
                  >
                    {item.status === "overdue"
                      ? `${Math.abs(item.dueIn)}d ago`
                      : item.status === "due-today"
                      ? "Today"
                      : `in ${item.dueIn}d`}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-semibold leading-tight">
                      {item.topic.title}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 text-[9.5px] text-muted-foreground">
                      <Clock className="h-2.5 w-2.5" />
                      read {item.daysSinceRead}d ago · every {item.interval}d
                      {item.pyqCount > 0 ? ` · ${item.pyqCount} PYQ` : ""}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </button>
              </motion.li>
            );
          })}
          {queue.length > 5 ? (
            <li className="pt-1 text-center text-[10px] text-muted-foreground">
              +{queue.length - 5} more due soon
            </li>
          ) : null}
        </ul>
      )}
    </div>
  );
}
