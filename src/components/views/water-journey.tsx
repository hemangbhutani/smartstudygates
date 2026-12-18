"use client";

// ============================================================
// WATER CLUSTER JOURNEY — the reasoned 20-day design
// ------------------------------------------------------------
// Not a link dump: every source sits where it does for a reason.
// This section renders the strategy layer built in
// staged/lecture-source.ts (WATER_BLOCK_PLAN + NOTES_SOURCES +
// COVERAGE_LADDER): why the FM one-shot owns D2-D7, why hydrology
// deliberately has NO video, why the Examon files lead the Water
// Supply block while NPTEL leads Wastewater, and what each
// combination buys at the PYQ level. Lectures are playable
// in-app (embedded) right next to the notes they pair with.
// ============================================================

import * as React from "react";
import {
  WATER_BLOCK_PLAN,
  WATER_NOTES_SOURCES,
  WATER_COVERAGE_LADDER,
  lectureRefsForDays,
  lectureEmbedUrl,
  NPTEL_WWE_PLAYLIST_URL,
  FM_ONESHOT_URL,
  OCF_1_URL,
  OCF_2_URL,
  type LectureRef,
  type WaterBlockPlan,
} from "@/lib/data/staged/lecture-source";
import { useNotesStore } from "@/store/notes-store";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Droplets,
  PlayCircle,
  ExternalLink,
  MonitorPlay,
  NotebookPen,
  Eye,
  FastForward,
  CheckCircle2,
  ChevronDown,
  BookMarked,
  Lightbulb,
  Target,
  ArrowRightCircle,
  Clock,
  SkipForward,
  ListChecks,
  Layers3,
  FileText,
} from "lucide-react";

const PLAN_TONES: Record<string, { chip: string; label: string }> = {
  notes: { chip: "border-teal-300 bg-teal-50/70 text-teal-700 dark:border-teal-800/60 dark:bg-teal-950/30 dark:text-teal-300", label: "TAKE NOTES" },
  watch: { chip: "border-amber-300 bg-amber-50/70 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-300", label: "WATCH-ONLY" },
  ondemand: { chip: "border-orange-300 bg-orange-50/70 text-orange-700 dark:border-orange-800/60 dark:bg-orange-950/30 dark:text-orange-300", label: "ON-DEMAND" },
  appnotes: { chip: "border-emerald-300 bg-emerald-50/70 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-300", label: "APP NOTES = SOURCE" },
  skim: { chip: "border-zinc-300 bg-zinc-50/70 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-300", label: "SKIM" },
  skip: { chip: "border-zinc-300 bg-zinc-100/70 text-zinc-500 line-through dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-400", label: "SKIP" },
};

const STATUS_TONES: Record<WaterBlockPlan["status"], { dot: string; badge: string; label: string }> = {
  done: {
    dot: "bg-emerald-500",
    badge: "border-emerald-300 bg-emerald-50/70 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-300",
    label: "SEALED",
  },
  active: {
    dot: "bg-teal-500 animate-pulse",
    badge: "border-teal-300 bg-teal-50/70 text-teal-700 dark:border-teal-800/60 dark:bg-teal-950/30 dark:text-teal-300",
    label: "IN PROGRESS",
  },
  upcoming: {
    dot: "bg-zinc-400",
    badge: "border-border bg-muted text-muted-foreground",
    label: "UPCOMING",
  },
};

function LectureRow({ l, onPlay }: { l: LectureRef; onPlay: (l: LectureRef) => void }) {
  const tone = PLAN_TONES[l.plan] ?? PLAN_TONES.watch;
  const embed = lectureEmbedUrl(l.url);
  const sourceTag =
    l.source === "NPTEL-WWE" ? `L${l.no}`
    : l.source === "APP-NOTES" ? "app"
    : l.source === "FM-ONESHOT" ? "one-shot"
    : l.source === "OCF-1" ? "OCF v1"
    : l.source === "OCF-2" ? "OCF v2"
    : l.source;
  return (
    <li
      className={cn(
        "flex flex-wrap items-start gap-x-2 gap-y-1 rounded-lg border border-border/70 bg-background px-2.5 py-2",
        embed && "cursor-pointer transition-colors hover:border-violet-400/60 hover:bg-violet-50/30 dark:hover:bg-violet-950/20"
      )}
      onClick={() => embed && onPlay(l)}
    >
      <span className={cn("shrink-0 rounded-full border px-1.5 py-0.5 text-[8.5px] font-black uppercase tracking-wide", tone.chip)}>
        {tone.label}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-1.5">
          {embed ? <PlayCircle className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" aria-label="Play embedded" /> : null}
          <span className="text-[11.5px] font-bold leading-snug text-foreground">
            {sourceTag}
            {l.source === "NPTEL-WWE" ? " · " : " "}
            {l.title}
          </span>
          {l.minutes > 0 ? (
            <span className="rounded border border-border px-1 py-px text-[9px] font-bold tabular-nums text-muted-foreground">{l.minutes}m</span>
          ) : null}
          {l.speed ? (
            <span className="flex items-center gap-0.5 rounded border border-border px-1 py-px text-[9px] font-bold text-muted-foreground">
              <FastForward className="h-2.5 w-2.5" /> {l.speed}
            </span>
          ) : null}
          {l.url ? (
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex items-center gap-1 rounded border border-border px-1 py-px text-[9px] font-bold text-muted-foreground transition-colors hover:border-violet-400/60 hover:text-violet-700 dark:hover:text-violet-300"
            >
              <ExternalLink className="h-2.5 w-2.5" /> YouTube
            </a>
          ) : null}
        </div>
        {l.note ? <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted-foreground">{l.note}</p> : null}
      </div>
      {l.plan === "notes" ? (
        <NotebookPen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
      ) : l.plan === "appnotes" ? (
        <BookMarked className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
      ) : l.plan === "skip" || l.plan === "skim" ? (
        <SkipForward className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" />
      ) : (
        <Eye className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
      )}
    </li>
  );
}

function BlockCard({
  plan,
  index,
  open,
  onToggle,
  isLast,
}: {
  plan: WaterBlockPlan;
  index: number;
  open: boolean;
  onToggle: () => void;
  isLast: boolean;
}) {
  const [playing, setPlaying] = React.useState<LectureRef | null>(null);
  const status = STATUS_TONES[plan.status];
  const refs = React.useMemo(
    () => lectureRefsForDays(plan.dayRange[0], plan.dayRange[1]),
    [plan.dayRange]
  );
  const playable = refs.filter((r) => lectureEmbedUrl(r.url));
  const notesSources = WATER_NOTES_SOURCES.filter((n) => n.blocks.includes(plan.blockId));

  return (
    <Card className={cn("overflow-hidden", plan.status === "active" && "ring-1 ring-teal-500/40")}>
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center gap-x-2.5 gap-y-1.5 px-4 py-3 text-left transition-colors hover:bg-accent/40 sm:px-5"
      >
        <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", status.dot)} aria-hidden />
        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Block {index + 1}</span>
        <span className="text-[13px] font-extrabold leading-tight">{plan.label}</span>
        <span className="rounded-md border border-border bg-muted px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums text-muted-foreground">{plan.days}</span>
        <span className={cn("rounded-full border px-1.5 py-0.5 text-[8.5px] font-black uppercase tracking-wide", status.badge)}>{status.label}</span>
        <span className="ml-auto hidden items-center gap-1 rounded-full border border-border bg-background px-2 py-0.5 text-[9px] font-bold text-muted-foreground sm:flex">
          <Clock className="h-2.5 w-2.5" /> {plan.videoPlan.split("—")[0].trim()}
        </span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open ? "" : "-rotate-90")} />
      </button>

      {open ? (
        <div className="space-y-4 border-t border-border/70 p-4 sm:p-5">
          {/* ---- the strategy: why this source, why these notes ---- */}
          <div className="grid gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-violet-300/40 bg-violet-50/40 p-3 dark:border-violet-800/40 dark:bg-violet-950/20">
              <div className="flex items-center gap-1.5">
                <MonitorPlay className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                <h4 className="text-[10px] font-black uppercase tracking-widest text-violet-700 dark:text-violet-300">Video strategy</h4>
              </div>
              <p className="mt-1.5 text-[11.5px] font-bold leading-snug text-foreground">{plan.primaryVideo}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{plan.primaryWhy}</p>
              <p className="mt-2 flex items-start gap-1 text-[10.5px] font-semibold text-violet-700 dark:text-violet-300">
                <Clock className="mt-0.5 h-3 w-3 shrink-0" /> {plan.videoPlan}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-300/40 bg-emerald-50/40 p-3 dark:border-emerald-800/40 dark:bg-emerald-950/20">
              <div className="flex items-center gap-1.5">
                <BookMarked className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-300">Notes strategy</h4>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{plan.notesWhy}</p>
              <ul className="mt-2 space-y-1.5">
                {notesSources.map((n) => (
                  <li key={n.id} className="flex items-start gap-1.5">
                    <FileText className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold leading-snug text-foreground">{n.label}</p>
                      <p className="text-[10px] leading-snug text-muted-foreground">{n.why}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---- playable lectures + inline embed ---- */}
          {refs.length > 0 ? (
            <div>
              <div className="mb-2 flex items-center gap-1.5">
                <PlayCircle className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  Lectures for this block
                </h4>
                <span className="rounded-full border border-violet-300 bg-violet-50/70 px-1.5 py-0.5 text-[9px] font-black text-violet-700 dark:border-violet-800/60 dark:bg-violet-950/30 dark:text-violet-300">
                  {playable.length} playable in-app
                </span>
                <span className="text-[9.5px] text-muted-foreground">tap a row to play it here</span>
              </div>

              {playing && lectureEmbedUrl(playing.url) ? (
                <div className="mb-3 overflow-hidden rounded-xl border border-violet-300/50 bg-black dark:border-violet-800/50">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 bg-violet-50/70 px-3 py-2 dark:bg-violet-950/40">
                    <MonitorPlay className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
                    <span className="text-[11px] font-bold leading-snug text-foreground">
                      {playing.source === "NPTEL-WWE" ? `L${playing.no} · ` : ""}
                      {playing.title}
                    </span>
                    <a
                      href={playing.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto flex items-center gap-1 rounded border border-violet-300 bg-background px-1.5 py-0.5 text-[9px] font-black text-violet-700 dark:border-violet-800/60 dark:text-violet-300"
                    >
                      <ExternalLink className="h-2.5 w-2.5" /> Open on YouTube
                    </a>
                    <button
                      onClick={() => setPlaying(null)}
                      className="rounded border border-border bg-background px-1.5 py-0.5 text-[9px] font-black text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Close player
                    </button>
                  </div>
                  <div className="aspect-video w-full">
                    <iframe
                      key={playing.id}
                      src={lectureEmbedUrl(playing.url)}
                      title={playing.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                </div>
              ) : null}

              <ul className="max-h-80 space-y-1.5 overflow-y-auto pr-1">
                {refs.map((l) => (
                  <LectureRow key={l.id} l={l} onPlay={setPlaying} />
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-50/40 p-3 dark:border-emerald-800/40 dark:bg-emerald-950/20">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Sealed with zero video — this block was closed with the Examon notes and the app drills. Nothing left to watch, nothing left to read: it only returns as revision before the D20 gauntlet.
              </p>
            </div>
          )}

          {/* ---- the day spine ---- */}
          <div>
            <div className="mb-2 flex items-center gap-1.5">
              <ListChecks className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">The day spine</h4>
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
              {plan.dayMap.map((d) => (
                <div key={d.day} className="rounded-lg border border-border/70 bg-background px-2.5 py-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-teal-700 dark:text-teal-300">Day {d.day}</span>
                  <p className="mt-0.5 text-[10.5px] font-semibold leading-snug text-foreground">{d.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ---- what it buys + why here ---- */}
          <div className="grid gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-amber-300/40 bg-amber-50/40 p-3 dark:border-amber-800/40 dark:bg-amber-950/20">
              <div className="flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                <h4 className="text-[10px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-300">What it buys in the paper</h4>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{plan.examBuys}</p>
            </div>
            <div className="rounded-xl border border-teal-300/40 bg-teal-50/40 p-3 dark:border-teal-800/40 dark:bg-teal-950/20">
              <div className="flex items-center gap-1.5">
                <Lightbulb className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                <h4 className="text-[10px] font-black uppercase tracking-widest text-teal-700 dark:text-teal-300">Why it sits here in the sequence</h4>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{plan.sequenceWhy}</p>
            </div>
          </div>

          {!isLast ? (
            <div className="flex items-center justify-end gap-1 text-[9.5px] font-semibold text-muted-foreground">
              unlocks <ArrowRightCircle className="h-3 w-3" /> Block {index + 2}
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}

export function WaterClusterJourney() {
  const setView = useNotesStore((s) => s.setView);
  const [openBlock, setOpenBlock] = React.useState<string | null>("fm"); // WQP sealed → FM is where you are

  const sharedSources = [
    { label: "NPTEL · Water & Wastewater 40 L", url: NPTEL_WWE_PLAYLIST_URL, note: "the wastewater engine" },
    { label: "FM ONE-SHOT (~11 h)", url: FM_ONESHOT_URL, note: "the D2-D7 engine" },
    { label: "OCF 01", url: OCF_1_URL, note: "D7 · efficient channels" },
    { label: "OCF 02", url: OCF_2_URL, note: "D7 · GVF + jump" },
  ];

  return (
    <section className="mt-6" aria-label="Water Engineering reasoned journey">
      {/* ---- section header ---- */}
      <div className="rounded-2xl border border-teal-300/40 bg-gradient-to-br from-teal-500/10 via-emerald-500/5 to-transparent p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white">
            <Droplets className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-extrabold leading-tight tracking-tight sm:text-lg">
              Water Engineering — the reasoned journey
            </h2>
            <p className="text-[11.5px] leading-snug text-muted-foreground">
              CLUSTER &gt;&gt; 5 BLOCKS &gt;&gt; 20 DAYS · every source placed on purpose, not pasted
            </p>
          </div>
          <button
            onClick={() => setView("waterplan")}
            className="flex items-center gap-1.5 rounded-lg border border-teal-300 bg-background px-2.5 py-1.5 text-[10.5px] font-black uppercase tracking-wide text-teal-700 transition-colors hover:bg-teal-50 dark:border-teal-800/60 dark:text-teal-300 dark:hover:bg-teal-950/40"
          >
            <Layers3 className="h-3.5 w-3.5" /> 20-day board
          </button>
        </div>

        {/* the 4 shared sources, linked */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Your shared sources</span>
          {sharedSources.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-lg border border-violet-300/60 bg-violet-50/50 px-2 py-1 text-[10px] font-bold text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-800/50 dark:bg-violet-950/30 dark:text-violet-300 dark:hover:bg-violet-950/60"
            >
              <ExternalLink className="h-2.5 w-2.5" /> {s.label}
              <span className="font-medium text-muted-foreground">· {s.note}</span>
            </a>
          ))}
          <span className="flex items-center gap-1 rounded-lg border border-emerald-300/60 bg-emerald-50/50 px-2 py-1 text-[10px] font-bold text-emerald-700 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-300">
            <BookMarked className="h-2.5 w-2.5" /> 3 Examon note files · WQP block (done) + Water Supply
          </span>
        </div>
      </div>

      {/* ---- coverage ladder: what each layer buys ---- */}
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {WATER_COVERAGE_LADDER.map((step, i) => (
          <div
            key={step.layer}
            className={cn(
              "rounded-xl border p-3",
              i === 0 && "border-zinc-300/60 bg-zinc-50/50 dark:border-zinc-700/60 dark:bg-zinc-900/40",
              i === 1 && "border-amber-300/50 bg-amber-50/40 dark:border-amber-800/40 dark:bg-amber-950/20",
              i === 2 && "border-emerald-300/50 bg-emerald-50/40 dark:border-emerald-800/40 dark:bg-emerald-950/20"
            )}
          >
            <div className="flex items-baseline gap-1.5">
              <span className={cn("text-lg font-extrabold tabular-nums", i === 2 ? "text-emerald-600 dark:text-emerald-400" : i === 1 ? "text-amber-600 dark:text-amber-400" : "text-zinc-600 dark:text-zinc-300")}>
                {step.pct}
              </span>
              <span className="text-[10px] font-black uppercase tracking-wide text-muted-foreground">{step.layer}</span>
            </div>
            <p className="mt-1 text-[10.5px] leading-relaxed text-muted-foreground">{step.why}</p>
          </div>
        ))}
      </div>

      {/* ---- sequence rail ---- */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-card p-3">
        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Sequence</span>
        {WATER_BLOCK_PLAN.map((b, i) => (
          <span key={b.blockId} className="flex items-center gap-1.5">
            <button
              onClick={() => setOpenBlock(b.blockId)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[10.5px] font-bold transition-colors",
                b.status === "done" && "border-emerald-300/70 bg-emerald-50/60 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-300",
                b.status === "active" && "border-teal-400/70 bg-teal-50/70 text-teal-800 ring-1 ring-teal-500/30 dark:border-teal-700/60 dark:bg-teal-950/40 dark:text-teal-300",
                b.status === "upcoming" && "border-border bg-background text-muted-foreground hover:bg-accent/50"
              )}
            >
              {b.status === "done" ? <CheckCircle2 className="h-3 w-3" /> : null}
              {b.days} {b.label.split(" (")[0]}
            </button>
            {i < WATER_BLOCK_PLAN.length - 1 ? <ArrowRightCircle className="h-3 w-3 shrink-0 text-muted-foreground/60" aria-hidden /> : null}
          </span>
        ))}
      </div>

      {/* ---- the block strategy cards ---- */}
      <div className="mt-3 space-y-2.5">
        {WATER_BLOCK_PLAN.map((plan, i) => (
          <BlockCard
            key={plan.blockId}
            plan={plan}
            index={i}
            open={openBlock === plan.blockId}
            onToggle={() => setOpenBlock(openBlock === plan.blockId ? null : plan.blockId)}
            isLast={i === WATER_BLOCK_PLAN.length - 1}
          />
        ))}
      </div>
    </section>
  );
}