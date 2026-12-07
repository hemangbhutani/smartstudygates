"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · MIRROR BRIDGE
// ------------------------------------------------------------
// Surfaces the main app's feature views (Notes, Formulas,
// Flowcharts, PYQ Library, Boosters, Model Notebook, …) inside
// the ratta shell — same features, same navigation, rote-skin.
//
// Each mirror is wrapped in a slim "shared feature" banner so
// the ratta identity stays clear. The main-app components are
// rendered AS-IS (not modified) — this file is the only touch
// point. No original app file is edited.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, ExternalLink } from "lucide-react";
import type { RattaView } from "./ratta-nav";
import { RATTA_NAV_FLAT } from "./ratta-nav";

// ---- main-app view imports (rendered unmodified) ----
import { NotesView } from "@/components/notes/notes-view";
import { ShortNotesView } from "@/components/views/shortnotes-view";
import { FlowchartsView } from "@/components/views/flowcharts-view";
import { FormulasView } from "@/components/views/formulas-view";
import { LecturesView } from "@/components/views/lectures-view";
import { NumericalView } from "@/components/views/numerical-view";
import { BoosterView } from "@/components/views/booster-view";
import { ModelNotebookView } from "@/components/views/model-notebook-view";
import { PyqLibraryView } from "@/components/views/pyq-library-view";
import { BookmarksView } from "@/components/views/bookmarks-view";
import { CalendarView } from "@/components/views/calendar-view";
import { QuestionBankView } from "@/components/views/question-bank-view";
import { MockTestView } from "@/components/views/mock-test-view";
import { SolverView } from "@/components/views/solver-view";
import { DeepAnalyticsView } from "@/components/views/deep-analytics-view";
import { ScoreCoverageView } from "@/components/views/score-coverage-view";

// ---- view id → main-app component map ----
const MIRROR_COMPONENT: Partial<Record<RattaView, React.ComponentType>> = {
  chapters: NotesView,
  shortnotes: ShortNotesView,
  flowcharts: FlowchartsView,
  formulas: FormulasView,
  lectures: LecturesView,
  numerical: NumericalView,
  booster: BoosterView,
  modelbook: ModelNotebookView,
  pyqlib: PyqLibraryView,
  bookmarks: BookmarksView,
  calendar: CalendarView,
  qbank: QuestionBankView,
  mocktest: MockTestView,
  solver: SolverView,
  deepanalytics: DeepAnalyticsView,
  scorecov: ScoreCoverageView,
};

// ---- one-line descriptions per mirror (rote-strategy framing) ----
const MIRROR_BLURB: Record<RattaView, string> = {
  chapters: "Full chapter notes (chem + micro) — read once, then drill the quick-points & formulas rail.",
  shortnotes: "One-page condensed sheets. Print, stick, memorize.",
  flowcharts: "Visual memory maps — the rote learner's best friend.",
  formulas: "The +8–10 fix bank. Plug-and-chug formulas that lift you past the cutoff.",
  lectures: "YouTube + NPTEL playlist. Watch at 1.5×, take smart notes.",
  numerical: "Worked examples + predicted NYQs. Drill the plug-and-chug motion.",
  booster: "High-weightage standalone numerical packs (BOD/COD/Monod/noise).",
  modelbook: "PYQ-anchored model entries — every numerical model type, solved.",
  pyqlib: "Full 2021–2026 PYQ paper bank with answer keys.",
  bookmarks: "Saved topics & items from across the app.",
  calendar: "Study-streak heatmap — keep the chain alive.",
  qbank: "Every practice item, filterable by block/topic/type.",
  mocktest: "Full-length GATE simulator — test the rote under pressure.",
  solver: "3-filter PYQ solver: Core Concept · Examiner Trap · Variable Shift.",
  deepanalytics: "6-level exam radar (L0–L5) — where the marks actually come from.",
  scorecov: "Marks-vs-syllabus coverage. Find the gaps the smart set missed.",
  // core ratta views (not mirrors, but TS exhaustiveness)
  dashboard: "",
  reality: "",
  plan: "",
  smartplan: "",
  syllabus: "",
  notes: "",
  tests: "",
  sessions: "",
  matrix: "",
  blockmatrix: "",
  smartnotes: "",
  analytics: "",
  pyplab: "",
  flashcards: "",
  quiz: "",
  progress: "",
  settings: "",
};

export function RattaMirror({
  view,
  onBack,
}: {
  view: RattaView;
  onBack: () => void;
}) {
  const Comp = MIRROR_COMPONENT[view];
  const meta = RATTA_NAV_FLAT[view];
  const blurb = MIRROR_BLURB[view];
  const Icon = meta?.icon;

  if (!Comp) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm font-semibold">Mirror not available</p>
        <p className="mt-1 text-xs text-muted-foreground">
          The “{meta?.label ?? view}” mirror isn&apos;t wired yet.
        </p>
        <Button variant="outline" size="sm" className="mt-3 gap-1.5" onClick={onBack}>
          <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
        </Button>
      </div>
    );
  }

  return (
    <section aria-label={`Smart Study mirror: ${meta.label}`} className="space-y-3">
      {/* shared-feature banner */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50/60 p-2.5 dark:border-emerald-900/60 dark:bg-emerald-950/20">
        <Badge
          variant="outline"
          className="gap-1 border-emerald-300 bg-emerald-100/80 text-[10px] font-bold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
        >
          <Share2 className="h-3 w-3" /> shared feature
        </Badge>
        {Icon ? (
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Icon className="h-3.5 w-3.5" />
          </span>
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="truncate text-[12.5px] font-bold leading-tight">{meta.label}</div>
          <div className="truncate text-[10.5px] leading-tight text-muted-foreground">{blurb}</div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 shrink-0 gap-1 text-[10.5px] font-semibold text-muted-foreground"
          onClick={onBack}
        >
          <ArrowLeft className="h-3 w-3" /> Smart Study home
        </Button>
      </div>

      {/* the actual main-app feature, rendered unmodified */}
      <div className="ratta-mirror-surface">
        <Comp />
      </div>

      {/* mirror footer note */}
      <p className="flex items-center gap-1.5 px-1 text-[10px] text-muted-foreground">
        <ExternalLink className="h-3 w-3" />
        This feature is shared with the main GATE ES app — same content, same data, same
        bookmarks. Your progress here shows up there too.
      </p>
    </section>
  );
}

/** Convenience: is the given view a mirror view? */
export function isMirror(view: RattaView): boolean {
  return view in MIRROR_COMPONENT;
}
