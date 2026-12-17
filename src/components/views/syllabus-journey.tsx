"use client";

// ============================================================
// SYLLABUS JOURNEY — the full GATE ES 2027 syllabus as blocks
// ------------------------------------------------------------
// Replaces the water-only journey. Renders ALL 9 sections broken
// into ~28 blocks, grouped by the 4 clusters, ranked by PYQ
// priority, with the difficulty × frequency matrix baked in.
// Every block shows: topics, PYQ count, day-range, source strategy
// (video / notes-only / mix + the WHY), and status.
// ============================================================

import * as React from "react";
import {
  CLUSTERS_FULL,
  SYLLABUS_BLOCKS,
  DIFFICULTY_FREQ_MATRIX,
  SYLLABUS_STATS,
  blocksRankedByPyq,
  type SyllabusBlock,
  type ClusterTag,
  type Difficulty,
  type Frequency,
} from "@/lib/data/staged/syllabus-blocks";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Layers3,
  Sigma,
  FlaskConical,
  Droplets,
  Wind,
  CheckCircle2,
  CircleDashed,
  Target,
  TrendingUp,
  Gauge,
  BookOpen,
  MonitorPlay,
  NotebookPen,
  FileText,
  ChevronDown,
  Trophy,
  Zap,
  ShieldCheck,
} from "lucide-react";

const FREQ_TONES: Record<Frequency, { label: string; chip: string }> = {
  high: { label: "HIGH FREQ", chip: "border-rose-300 bg-rose-50/70 text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-300" },
  mid: { label: "MID FREQ", chip: "border-amber-300 bg-amber-50/70 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-300" },
  low: { label: "LOW FREQ", chip: "border-zinc-300 bg-zinc-50/70 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-400" },
};

const DIFF_TONES: Record<Difficulty, { label: string; chip: string }> = {
  easy: { label: "EASY", chip: "border-emerald-300 bg-emerald-50/70 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-300" },
  moderate: { label: "MODERATE", chip: "border-sky-300 bg-sky-50/70 text-sky-700 dark:border-sky-800/60 dark:bg-sky-950/30 dark:text-sky-300" },
  hard: { label: "HARD", chip: "border-violet-300 bg-violet-50/70 text-violet-700 dark:border-violet-800/60 dark:bg-violet-950/30 dark:text-violet-300" },
};

const STATUS_TONES: Record<SyllabusBlock["status"], { label: string; chip: string }> = {
  done: { label: "SEALED", chip: "border-emerald-300 bg-emerald-100/80 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300" },
  active: { label: "IN PROGRESS", chip: "border-teal-300 bg-teal-100/80 text-teal-700 dark:border-teal-800/60 dark:bg-teal-950/40 dark:text-teal-300" },
  upcoming: { label: "UPCOMING", chip: "border-border bg-muted text-muted-foreground" },
  maintenance: { label: "MAINTENANCE", chip: "border-amber-300 bg-amber-100/80 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300" },
};

const SOURCE_META: Record<SyllabusBlock["source"], { icon: typeof MonitorPlay; label: string; tone: string }> = {
  video: { icon: MonitorPlay, label: "VIDEO-LED", tone: "text-violet-600 dark:text-violet-400" },
  "notes-only": { icon: NotebookPen, label: "NOTES-ONLY", tone: "text-teal-600 dark:text-teal-400" },
  mix: { icon: FileText, label: "VIDEO + NOTES", tone: "text-amber-600 dark:text-amber-400" },
  "app-notes": { icon: BookOpen, label: "APP-NOTES = SOURCE", tone: "text-emerald-600 dark:text-emerald-400" },
};

const CLUSTER_ICON: Record<ClusterTag, typeof Sigma> = {
  maths: Sigma,
  foundation: FlaskConical,
  water: Droplets,
  pollution_swm: Wind,
};

function BlockCard({ block, index }: { block: SyllabusBlock; index: number }) {
  const [open, setOpen] = React.useState(false);
  const freq = FREQ_TONES[block.frequency];
  const diff = DIFF_TONES[block.difficulty];
  const status = STATUS_TONES[block.status];
  const src = SOURCE_META[block.source];
  const SrcIcon = src.icon;

  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 px-3.5 py-3 text-left transition-colors hover:bg-accent/40 sm:px-4"
      >
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-black text-white"
          style={{ backgroundColor: block.color }}
        >
          S{block.section}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span className="text-[12.5px] font-extrabold leading-tight text-foreground">{block.label}</span>
            <span className={cn("rounded-full border px-1.5 py-px text-[8px] font-black uppercase tracking-wide", freq.chip)}>{freq.label}</span>
            <span className={cn("rounded-full border px-1.5 py-px text-[8px] font-black uppercase tracking-wide", diff.chip)}>{diff.label}</span>
            <span className={cn("rounded-full border px-1.5 py-px text-[8px] font-black uppercase tracking-wide", status.chip)}>{status.label}</span>
          </div>
          <p className="mt-0.5 truncate text-[10.5px] text-muted-foreground">{block.unit} · {block.dayRange}</p>
        </div>
        {block.pyqCount > 0 ? (
          <Badge variant="outline" className="shrink-0 border-rose-300 text-[9px] font-black tabular-nums text-rose-700 dark:border-rose-800/60 dark:text-rose-300">
            <TrendingUp className="mr-0.5 h-2.5 w-2.5" /> {block.pyqCount} PYQs
          </Badge>
        ) : null}
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open ? "" : "-rotate-90")} />
      </button>

      {open ? (
        <div className="space-y-3 border-t border-border/70 bg-muted/20 px-3.5 py-3 sm:px-4">
          {/* topics */}
          <div>
            <div className="mb-1.5 flex items-center gap-1.5">
              <Layers3 className="h-3 w-3 text-muted-foreground" />
              <span className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground">Syllabus topics</span>
            </div>
            <ul className="grid gap-1 sm:grid-cols-2">
              {block.topics.map((t, i) => (
                <li key={i} className="flex items-start gap-1.5 text-[10.5px] leading-snug text-foreground">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: block.color }} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* source strategy — the reasoning */}
          <div className="rounded-lg border border-violet-300/40 bg-violet-50/40 p-2.5 dark:border-violet-800/40 dark:bg-violet-950/20">
            <div className="flex items-center gap-1.5">
              <SrcIcon className={cn("h-3.5 w-3.5", src.tone)} />
              <span className={cn("text-[9.5px] font-black uppercase tracking-widest", src.tone)}>{src.label}</span>
              <span className="ml-auto rounded-full border border-border bg-background px-1.5 py-px text-[9px] font-bold tabular-nums text-muted-foreground">
                {block.marksBand}
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-foreground">{block.sourceWhy}</p>
          </div>

          {/* footer chips */}
          <div className="flex flex-wrap items-center gap-1.5 text-[9.5px] font-semibold text-muted-foreground">
            <span className="rounded border border-border bg-background px-1.5 py-0.5">
              <Target className="mr-0.5 inline h-2.5 w-2.5" /> {block.dayRange}
            </span>
            <span className="rounded border border-border bg-background px-1.5 py-0.5">
              <Gauge className="mr-0.5 inline h-2.5 w-2.5" /> {block.difficulty}
            </span>
            <span className="rounded border border-border bg-background px-1.5 py-0.5">
              <TrendingUp className="mr-0.5 inline h-2.5 w-2.5" /> {block.frequency} freq
            </span>
          </div>
        </div>
      ) : null}
    </Card>
  );
}

function ClusterSection({ cluster }: { cluster: (typeof CLUSTERS_FULL)[number] }) {
  const blocks = SYLLABUS_BLOCKS.filter((b) => b.cluster === cluster.id);
  const Icon = CLUSTER_ICON[cluster.id];
  const done = blocks.filter((b) => b.status === "done").length;
  const total = blocks.length;

  return (
    <section className="space-y-2">
      <div className="flex items-center gap-2.5 rounded-xl border bg-card p-3" style={{ borderColor: `${cluster.color}40` }}>
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
          style={{ backgroundColor: cluster.color }}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[13px] font-extrabold leading-tight">{cluster.label}</h3>
          <p className="text-[10.5px] leading-snug text-muted-foreground">
            {cluster.marksBand} · {cluster.sections.map((s) => `S${s}`).join(" + ")} · {cluster.phase}
          </p>
        </div>
        <Badge variant="outline" className="shrink-0 text-[9.5px] font-bold tabular-nums">
          {done}/{total} sealed
        </Badge>
      </div>
      <div className="space-y-1.5">
        {blocks.map((b, i) => (
          <BlockCard key={b.id} block={b} index={i} />
        ))}
      </div>
    </section>
  );
}

function MatrixCell({ cell }: { cell: (typeof DIFFICULTY_FREQ_MATRIX)[number] }) {
  const diff = DIFF_TONES[cell.difficulty];
  const freq = FREQ_TONES[cell.frequency];
  const isHot = cell.difficulty === "hard" && cell.frequency === "high";
  const isFree = cell.difficulty === "easy" && cell.frequency === "high";

  return (
    <div
      className={cn(
        "rounded-lg border p-2.5",
        isHot && "border-rose-400/60 bg-rose-50/50 dark:border-rose-800/60 dark:bg-rose-950/20",
        isFree && "border-emerald-400/60 bg-emerald-50/50 dark:border-emerald-800/60 dark:bg-emerald-950/20",
        !isHot && !isFree && "border-border bg-card"
      )}
    >
      <div className="flex flex-wrap items-center gap-1">
        <span className={cn("rounded-full border px-1.5 py-px text-[8px] font-black uppercase", diff.chip)}>{diff.label}</span>
        <span className="text-[8px] text-muted-foreground">×</span>
        <span className={cn("rounded-full border px-1.5 py-px text-[8px] font-black uppercase", freq.chip)}>{freq.label}</span>
      </div>
      <p className="mt-1 text-[9px] leading-snug text-muted-foreground">{cell.strategy}</p>
      <div className="mt-1.5 space-y-0.5">
        {cell.blocks.length === 0 ? (
          <p className="text-[9px] italic text-muted-foreground/60">—</p>
        ) : (
          cell.blocks.map((b) => (
            <div key={b.id} className="flex items-center gap-1 text-[9.5px] leading-tight">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: b.color }} />
              <span className="font-semibold text-foreground">{b.label}</span>
              {b.pyqCount > 0 ? <span className="text-muted-foreground">· {b.pyqCount}Q</span> : null}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function SyllabusJourney() {
  const ranked = React.useMemo(() => blocksRankedByPyq().slice(0, 8), []);
  const stats = SYLLABUS_STATS;

  return (
    <section className="mt-6 space-y-5" aria-label="Full GATE ES 2027 syllabus journey">
      {/* ---- header ---- */}
      <div className="rounded-2xl border border-teal-300/40 bg-gradient-to-br from-teal-500/10 via-emerald-500/5 to-transparent p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white">
            <Layers3 className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-extrabold leading-tight tracking-tight sm:text-lg">
              GATE ES 2027 · Full Syllabus Journey
            </h2>
            <p className="text-[11.5px] leading-snug text-muted-foreground">
              {stats.totalBlocks} blocks · {stats.totalSections} sections · {stats.totalPyqs} PYQs catalogued · every block ranked by frequency × difficulty
            </p>
          </div>
        </div>

        {/* progress chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Badge className="bg-emerald-600 text-[9px] font-black text-white hover:bg-emerald-600">
            <CheckCircle2 className="mr-0.5 h-2.5 w-2.5" /> {stats.done} sealed
          </Badge>
          <Badge className="bg-teal-600 text-[9px] font-black text-white hover:bg-teal-600">
            <Zap className="mr-0.5 h-2.5 w-2.5" /> {stats.active} active
          </Badge>
          <Badge variant="outline" className="text-[9px] font-bold">
            <CircleDashed className="mr-0.5 h-2.5 w-2.5" /> {stats.upcoming} upcoming
          </Badge>
          <Badge variant="outline" className="border-amber-300 text-[9px] font-bold text-amber-700 dark:border-amber-800/60 dark:text-amber-300">
            <ShieldCheck className="mr-0.5 h-2.5 w-2.5" /> {stats.maintenance} maintenance
          </Badge>
        </div>
      </div>

      {/* ---- PYQ priority top-8 ---- */}
      <Card className="p-4">
        <div className="mb-3 flex items-center gap-1.5">
          <Trophy className="h-4 w-4 text-amber-500" />
          <h3 className="text-[12px] font-black uppercase tracking-widest text-muted-foreground">
            Top-8 PYQ priority · foundation × frequency
          </h3>
        </div>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {ranked.map((b, i) => (
            <div
              key={b.id}
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-amber-400 to-orange-500 text-[10px] font-black text-white">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-bold leading-tight text-foreground">{b.label}</p>
                <p className="text-[9px] leading-tight text-muted-foreground">S{b.section} · {b.dayRange}</p>
              </div>
              {b.pyqCount > 0 ? (
                <Badge variant="outline" className="shrink-0 border-rose-300 text-[9px] font-black tabular-nums text-rose-700 dark:border-rose-800/60 dark:text-rose-300">
                  {b.pyqCount}Q
                </Badge>
              ) : null}
              <span className={cn("shrink-0 rounded-full border px-1.5 py-px text-[8px] font-black uppercase", FREQ_TONES[b.frequency].chip)}>
                {b.frequency}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* ---- difficulty × frequency matrix ---- */}
      <Card className="p-4">
        <div className="mb-3 flex items-center gap-1.5">
          <Gauge className="h-4 w-4 text-violet-500" />
          <h3 className="text-[12px] font-black uppercase tracking-widest text-muted-foreground">
            Difficulty × Frequency matrix · where to spend time
          </h3>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {DIFFICULTY_FREQ_MATRIX.map((cell) => (
            <MatrixCell key={`${cell.difficulty}-${cell.frequency}`} cell={cell} />
          ))}
        </div>
      </Card>

      {/* ---- the clusters, each with its blocks ---- */}
      <div className="space-y-5">
        {CLUSTERS_FULL.map((cluster) => (
          <ClusterSection key={cluster.id} cluster={cluster} />
        ))}
      </div>
    </section>
  );
}