"use client";

import * as React from "react";
import { getTopicImportance, importanceConfig } from "@/lib/data/importance";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ImportanceBadgeProps {
  topicId: string;
  variant?: "badge" | "dot";
  className?: string;
}

/** Shows a topic's GATE PYQ weightage as a small badge or colored dot. */
export function ImportanceBadge({
  topicId,
  variant = "badge",
  className,
}: ImportanceBadgeProps) {
  const imp = getTopicImportance(topicId);
  if (imp.level === "none") return null;
  const cfg = importanceConfig[imp.level];

  if (variant === "dot") {
    return (
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className={cn("inline-flex h-1.5 w-1.5 shrink-0 rounded-full", cfg.dotClass)} />
          </TooltipTrigger>
          <TooltipContent side="right">
            <span className="text-[11px] font-semibold">
              {cfg.label}
            </span>
            <span className="ml-1 text-[10px] text-muted-foreground">
              ({imp.pyqCount} PYQ{imp.pyqCount !== 1 ? "s" : ""})
            </span>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded px-1 py-0.5 text-[9px] font-bold leading-none",
              cfg.badgeClass,
              className
            )}
          >
            {imp.level === "high" ? (
              <Flame className="h-2.5 w-2.5" />
            ) : (
              <span className={cn("h-1 w-1 rounded-full", cfg.dotClass)} />
            )}
            {imp.pyqCount}
          </span>
        </TooltipTrigger>
        <TooltipContent side="top">
          <span className="text-[11px] font-semibold">{cfg.label}</span>
          <span className="ml-1 text-[10px] text-muted-foreground">
            ({imp.pyqCount} PYQ{imp.pyqCount !== 1 ? "s" : ""} from 2021-2026)
          </span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
