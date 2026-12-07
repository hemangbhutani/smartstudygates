"use client";

// ============================================================
// GATE PALETTE — the exam-style question navigator
// ------------------------------------------------------------
// Right-panel grid of question NUMBERS ONLY, GATE colour code:
//   GREY   — Not Visited (never opened)
//   RED    — Unattempted (visited but no answer)
//   BLUE   — Answered
//   PURPLE — Marked for Review
//   PURPLE + blue dot — Answered & Marked for Review
// Legend + live counts + (optional) timer + submit slot.
// Used by QuizRunner (topic tests, practice sets, Practice Lab)
// and the mock/custom quiz engines — every timed test.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Clock, ChevronDown, ListFilter } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface PaletteState {
  visited: boolean;
  answered: boolean;
  marked: boolean;
}

export type PaletteStateFn = (index: number) => PaletteState;

const LEGEND: { cls: string; label: string; dot?: string }[] = [
  { cls: "bg-gray-400", label: "Not Visited" },
  { cls: "bg-rose-600", label: "Unattempted" },
  { cls: "bg-blue-600", label: "Answered" },
  { cls: "bg-purple-600", label: "Marked for Review" },
  { cls: "bg-purple-600", label: "Answered & Marked", dot: "bg-blue-600" },
];

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function GatePalette({
  count,
  current,
  state,
  onSelect,
  timeLeft,
  timerCritical,
  submitSlot,
  className,
  compact,
}: {
  count: number;
  current: number;
  state: PaletteStateFn;
  onSelect: (index: number) => void;
  timeLeft?: number;
  timerCritical?: boolean;
  submitSlot?: React.ReactNode;
  className?: string;
  compact?: boolean;
}) {
  // live counts
  const counts = React.useMemo(() => {
    let notVisited = 0, unattempted = 0, answered = 0, marked = 0, ansMarked = 0;
    for (let i = 0; i < count; i++) {
      const s = state(i);
      if (s.marked && s.answered) ansMarked++;
      else if (s.marked) marked++;
      else if (s.answered) answered++;
      else if (s.visited) unattempted++;
      else notVisited++;
    }
    return { notVisited, unattempted, answered, marked, ansMarked };
  }, [count, state]);

  const chipClass = (i: number): { cls: string; isCurrent: boolean; dot?: string } => {
    const s = state(i);
    const isCurrent = i === current;
    let cls: string;
    let dot: string | undefined;
    if (s.marked && s.answered) { cls = "bg-purple-600 text-white border-purple-700"; dot = "bg-blue-400"; }
    else if (s.marked) cls = "bg-purple-600 text-white border-purple-700";
    else if (s.answered) cls = "bg-blue-600 text-white border-blue-700";
    else if (s.visited) cls = "bg-rose-600 text-white border-rose-700";
    else cls = "bg-gray-300 text-gray-800 border-gray-400 dark:bg-gray-600 dark:text-gray-100 dark:border-gray-500";
    return { cls, isCurrent, dot };
  };

  return (
    <aside
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-card",
        className
      )}
      aria-label="Question palette"
    >
      {/* timer */}
      {typeof timeLeft === "number" ? (
        <div className="border-b border-border px-3 py-2 text-center">
          <div className={cn(
            "font-mono text-lg font-black tabular-nums",
            timerCritical ? "text-rose-600" : "text-foreground"
          )}>
            <Clock className={cn("mr-1 inline h-4 w-4", timerCritical && "animate-pulse")} />
            {fmt(timeLeft)}
          </div>
          <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Time Left</div>
        </div>
      ) : null}

      {/* legend */}
      <div className="space-y-1 border-b border-border px-3 py-2">
        {(compact ? LEGEND.filter((l) => !l.dot) : LEGEND).map((l) => (
          <div key={l.label} className="flex items-center gap-2 text-[10px]">
            <span className={cn("h-3.5 w-3.5 shrink-0 rounded-[4px] border border-black/10", l.cls)} />
            <span className="font-semibold text-muted-foreground">{l.label}</span>
            <span className="ml-auto font-mono font-bold tabular-nums">
              {l.label === "Not Visited" ? counts.notVisited
                : l.label === "Unattempted" ? counts.unattempted
                : l.label === "Answered" ? counts.answered
                : l.label === "Marked for Review" ? counts.marked
                : counts.ansMarked}
            </span>
          </div>
        ))}
      </div>

      {/* number grid — NUMBERS ONLY */}
      <div className="p-3">
        <div className="mb-2 flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-muted-foreground">
          <ListFilter className="h-3 w-3" /> Question Palette
        </div>
        <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-6 lg:grid-cols-5 xl:grid-cols-5">
          {Array.from({ length: count }, (_, i) => {
            const { cls, isCurrent, dot } = chipClass(i);
            return (
              <button
                key={i}
                onClick={() => onSelect(i)}
                aria-label={`Go to question ${i + 1}`}
                className={cn(
                  "relative flex h-9 w-9 items-center justify-center rounded-md border text-[12px] font-black tabular-nums transition-all",
                  cls,
                  isCurrent && "ring-2 ring-foreground ring-offset-2 ring-offset-card scale-105 z-10"
                )}
              >
                {i + 1}
                {dot ? (
                  <span className={cn("absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-white", dot)} aria-hidden />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* submit area */}
      {submitSlot ? <div className="border-t border-border p-3">{submitSlot}</div> : null}
    </aside>
  );
}

/** Mobile palette — collapsible inline (GATE-style, for <lg screens) */
export function MobilePaletteToggle({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="lg:hidden">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen((o) => !o)}
        className="w-full gap-1 text-[11px] font-bold"
        aria-expanded={open}
      >
        Question palette <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </Button>
      {open ? <div className="mt-2">{children}</div> : null}
    </div>
  );
}
