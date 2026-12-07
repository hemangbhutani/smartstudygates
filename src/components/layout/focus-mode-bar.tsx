"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { LiveFocusTimer } from "@/components/views/study-timer";

/**
 * Minimal top bar shown in Focus Mode — only the essentials:
 * current view name, exit-focus button, and quick view switcher.
 */
export function FocusModeBar() {
  const view = useNotesStore((s) => s.view);
  const setView = useNotesStore((s) => s.setView);
  const setFocusMode = useNotesStore((s) => s.setFocusMode);
  const subject = useNotesStore((s) => s.subject);

  const viewLabels: Record<string, string> = {
    notes: "Reading Notes",
    review: "Review Session",
    quiz: "Quiz",
    flashcards: "Flashcards",
    formulas: "Formula Sheet",
    pyq: "PYQ Practice",
  };

  const quickViews = ["notes", "review", "quiz", "flashcards", "formulas"];

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="no-print sticky top-14 z-30 flex h-10 items-center gap-2 border-b border-emerald-500/30 bg-emerald-50/80 px-3 backdrop-blur-md dark:bg-emerald-950/30"
    >
      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
        <Eye className="h-3.5 w-3.5" /> Focus Mode
      </span>
      <LiveFocusTimer />
      <span className="hidden text-[11px] text-muted-foreground sm:inline">
        · {viewLabels[view] || view} · {subject === "chemistry" ? "Env Chemistry" : "Env Microbiology"}
      </span>

      {/* Quick view switcher */}
      <div className="ml-auto hidden items-center gap-0.5 md:flex">
        {quickViews.map((v) => {
          const active = view === v;
          return (
            <button
              key={v}
              onClick={() => setView(v as never)}
              className={cn(
                "rounded-md px-2 py-0.5 text-[11px] font-medium capitalize transition-colors",
                active
                  ? "bg-emerald-600 text-white"
                  : "text-muted-foreground hover:bg-emerald-100 hover:text-emerald-700 dark:hover:bg-emerald-950/40"
              )}
            >
              {v}
            </button>
          );
        })}
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          setFocusMode(false);
          toast.success("Focus mode off", {
            description: "Full interface restored.",
            duration: 1500,
          });
        }}
        className="ml-auto h-7 gap-1 px-2 text-[11px] text-emerald-700 hover:bg-emerald-100 dark:text-emerald-400 dark:hover:bg-emerald-950/40 md:ml-2"
      >
        <EyeOff className="h-3.5 w-3.5" /> Exit <ChevronRight className="h-3 w-3" />
      </Button>
    </motion.div>
  );
}
