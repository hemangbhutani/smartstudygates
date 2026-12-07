"use client";

// ============================================================
// ARCHIVE VIEW — the older pages live here, out of the main nav
// ------------------------------------------------------------
// The app's latest architecture is the 3-track 40-day plan with
// the full syllabus journey. The older views (roadmap, foundation,
// playlists, month1, scorecov, triage, eznumerical, numerical)
// are still functional but no longer in the primary nav — they
// live here for reference and one-off use.
// ============================================================

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Archive,
  Map,
  Eye,
  Youtube,
  Droplets,
  Target,
  Scissors,
  Sigma,
  PencilRuler,
  ArrowRight,
} from "lucide-react";
import type { ViewId } from "@/lib/types";

interface ArchiveEntry {
  view: ViewId;
  title: string;
  description: string;
  icon: typeof Archive;
  color: string;
  /** why it was archived (transparency) */
  reason: string;
}

const ARCHIVED: ArchiveEntry[] = [
  {
    view: "roadmap",
    title: "15-Day Roadmap",
    description: "The original 15-day sprint layout. Superseded by the 40-day board.",
    icon: Map,
    color: "#0ea5e9",
    reason: "Superseded by the 40-day 3-track plan.",
  },
  {
    view: "foundation",
    title: "Foundation Plan",
    description: "Sec-2/3 foundation plan view. Now lives in Track 3 as maintenance rotation.",
    icon: Eye,
    color: "#16a34a",
    reason: "Folded into Track 3 maintenance rotation.",
  },
  {
    view: "playlists",
    title: "Playlist Compare",
    description: "The 6-playlist comparative research (P1-P6). Reference only.",
    icon: Youtube,
    color: "#dc2626",
    reason: "Research artifact — source decisions now live in the syllabus journey.",
  },
  {
    view: "month1",
    title: "Month 1 Water Plan",
    description: "The original month-1 water-only plan. Superseded by the unified 40-day board.",
    icon: Droplets,
    color: "#0d9488",
    reason: "Superseded by the 40-day Phase 1 water arc.",
  },
  {
    view: "scorecov",
    title: "Score Projection",
    description: "Score projection modelling. Still useful for one-off projection runs.",
    icon: Target,
    color: "#d97706",
    reason: "Reference tool — not part of the daily flow.",
  },
  {
    view: "triage",
    title: "22+/25 Cut List",
    description: "The triage / cut-list strategy for hitting 22+ of 25.",
    icon: Scissors,
    color: "#be185d",
    reason: "Reference — strategy is now baked into the journey.",
  },
  {
    view: "eznumerical",
    title: "EZNumerical",
    description: "The EZ-numerical drill view.",
    icon: Sigma,
    color: "#7c3aed",
    reason: "Drill tool — moved to archive; use the daily sprint instead.",
  },
  {
    view: "numerical",
    title: "Numericals · Examples + NYQs",
    description: "The numericals + examples + NYQ view.",
    icon: PencilRuler,
    color: "#0891b2",
    reason: "Drill tool — moved to archive; use the daily sprint instead.",
  },
];

export function ArchiveView() {
  const setView = useNotesStore((s) => s.setView);

  return (
    <div className="space-y-5 pb-4">
      {/* header */}
      <Card className="overflow-hidden border-zinc-300/60 bg-gradient-to-br from-zinc-50 to-zinc-100 p-0 dark:border-zinc-800/60 dark:from-zinc-900/40 dark:to-zinc-950/20">
        <div className="flex items-center gap-3 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-500 to-zinc-700 text-white">
            <Archive className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">Archive</h1>
            <p className="text-[12px] leading-snug text-muted-foreground">
              Older views, kept here for reference. The active app is the 3-track 40-day plan + full syllabus journey.
            </p>
          </div>
          <Badge variant="outline" className="shrink-0 text-[10px] font-bold">
            {ARCHIVED.length} archived
          </Badge>
        </div>
      </Card>

      {/* archived grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ARCHIVED.map((entry) => {
          const Icon = entry.icon;
          return (
            <Card
              key={entry.view}
              className="group cursor-pointer overflow-hidden border-border/70 transition-all hover:border-foreground/20 hover:shadow-sm"
            >
              <button
                onClick={() => setView(entry.view)}
                className="flex w-full flex-col gap-2 p-4 text-left"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: entry.color }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[13px] font-extrabold leading-tight text-foreground">
                      {entry.title}
                    </h3>
                    <p className="truncate text-[10px] text-muted-foreground">archived view</p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <p className="text-[11px] leading-snug text-foreground/80">{entry.description}</p>
                <p className="rounded-md bg-muted/60 px-2 py-1 text-[9.5px] leading-snug text-muted-foreground">
                  <span className="font-bold">Why archived:</span> {entry.reason}
                </p>
              </button>
            </Card>
          );
        })}
      </div>

      {/* back to latest */}
      <Card className="border-teal-300/50 bg-teal-50/30 p-4 dark:border-teal-800/40 dark:bg-teal-950/20">
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-[12.5px] font-extrabold text-foreground">The latest app</h3>
            <p className="text-[11px] leading-snug text-muted-foreground">
              The 3-track 40-day plan + full 9-section syllabus journey is the active architecture.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setView("journey")}
              className="rounded-lg border border-teal-300 bg-background px-2.5 py-1.5 text-[10.5px] font-black uppercase tracking-wide text-teal-700 transition-colors hover:bg-teal-50 dark:border-teal-800/60 dark:text-teal-300 dark:hover:bg-teal-950/40"
            >
              Syllabus Journey
            </button>
            <button
              onClick={() => setView("superdash")}
              className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-[10.5px] font-black uppercase tracking-wide text-foreground transition-colors hover:bg-accent"
            >
              Master Dashboard
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
