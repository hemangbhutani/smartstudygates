"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Youtube,
  TrendingUp,
  Clock,
  Video,
  Award,
  GitCompare,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Layers,
  Target,
  Lightbulb,
  Ban,
  RefreshCw,
  Plus,
  ArrowRight,
  Trophy,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  COMPARED_PLAYLISTS,
  ROUND_META,
  DUP_REVEALS,
  HEAD_TO_HEAD,
  PLAYLIST_UNIVERSE_STATS,
  UNIVERSE_GAPS,
  VERDICT_META,
  type ComparedPlaylist,
  type PlaylistVerdict,
} from "@/lib/data/playlist-comparison";

type SortKey = "rank" | "coverage" | "hours" | "efficiency" | "videos";

const VERDICT_ORDER: PlaylistVerdict[] = [
  "backbone",
  "repass",
  "depth-addon",
  "optional",
  "patch",
  "superseded",
  "skip",
  "ignore",
];

export function PlaylistsCompareView() {
  const [sortKey, setSortKey] = React.useState<SortKey>("rank");
  const [expandedId, setExpandedId] = React.useState<string | null>("p1");
  const [filterRound, setFilterRound] = React.useState<1 | 2 | 0>(0);

  const sorted = React.useMemo(() => {
    const arr = [...COMPARED_PLAYLISTS];
    switch (sortKey) {
      case "coverage":
        arr.sort((a, b) => b.pyqCoveragePct - a.pyqCoveragePct);
        break;
      case "hours":
        arr.sort((a, b) => a.totalHours - b.totalHours);
        break;
      case "efficiency":
        arr.sort(
          (a, b) =>
            (a.hoursPerPoint ?? 99) - (b.hoursPerPoint ?? 99)
        );
        break;
      case "videos":
        arr.sort((a, b) => b.videoCount - a.videoCount);
        break;
      case "rank":
      default:
        arr.sort(
          (a, b) =>
            VERDICT_META[a.verdict].rank - VERDICT_META[b.verdict].rank
        );
        break;
    }
    return arr;
  }, [sortKey]);

  const visible = React.useMemo(
    () =>
      filterRound === 0
        ? sorted
        : sorted.filter((p) => p.round === filterRound),
    [sorted, filterRound]
  );

  const stats = PLAYLIST_UNIVERSE_STATS;

  return (
    <div className="mx-auto w-full max-w-7xl pb-12">
      {/* Hero header */}
      <div className="border-b border-border pb-5">
        <div className="flex flex-wrap items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-sm">
            <Youtube className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1 basis-56 sm:basis-72">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Playlist Universe — Comparative Analysis
            </h1>
            <p className="mt-1 text-[13px] text-muted-foreground sm:text-sm">
              Every YouTube playlist {" "}
              <span className="font-semibold text-foreground">
                you have personally shared
              </span>{" "}
              for GATE ES 2027 — ranked, head-to-headed, and mapped to the
              120h plan. No agent-discovered playlists included.
            </p>
          </div>
          <Badge
            variant="outline"
            className="shrink-0 border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <Trophy className="mr-1 h-3 w-3" />
            {stats.distinctPlaylists} playlists · {stats.totalVideos}{" "}
            videos · {stats.totalHours}h total
          </Badge>
        </div>

        {/* Universe scoreboard */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          <Scorecard
            icon={<Video className="h-4 w-4" />}
            label="Playlists"
            value={String(stats.distinctPlaylists)}
            sub={`${stats.channelsSupplyingThePlan.length} channels`}
          />
          <Scorecard
            icon={<Clock className="h-4 w-4" />}
            label="Plan video hours"
            value={`${stats.videoHoursInPlan}h`}
            sub={`${stats.videoShareOfUniversePct}% of universe`}
          />
          <Scorecard
            icon={<TrendingUp className="h-4 w-4" />}
            label="Practice share"
            value={`${stats.planPracticePct}%`}
            sub={`floor ${stats.planPracticeFloorPct}%`}
            tone={stats.planPracticePct >= stats.planPracticeFloorPct ? "good" : "warn"}
          />
          <Scorecard
            icon={<Target className="h-4 w-4" />}
            label="Plan budget"
            value="120h"
            sub="2h/day × 60d"
          />
          <Scorecard
            icon={<Award className="h-4 w-4" />}
            label="Earning plan time"
            value={String(stats.playlistsEarningPlanTime)}
            sub={`of ${stats.distinctPlaylists}`}
          />
          <Scorecard
            icon={<Ban className="h-4 w-4" />}
            label="Skipped / ignored"
            value={String(
              COMPARED_PLAYLISTS.filter(
                (p) => p.verdict === "skip" || p.verdict === "ignore"
              ).length
            )}
            sub="redundant or off-scope"
          />
        </div>
      </div>

      {/* Round legend */}
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {ROUND_META.map((r) => (
          <div
            key={r.round}
            className={cn(
              "rounded-lg border p-3",
              r.round === 1
                ? "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                : "border-amber-200 bg-amber-50/60 dark:border-amber-900/50 dark:bg-amber-950/20"
            )}
          >
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={cn(
                  "shrink-0 font-mono text-[10px]",
                  r.round === 1
                    ? "border-emerald-400 bg-emerald-100 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    : "border-amber-400 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300"
                )}
              >
                Round {r.round}
              </Badge>
              <h3 className="text-sm font-bold">{r.title}</h3>
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
              {r.note}
            </p>
            <div className="mt-2 flex gap-3 text-[11px] font-semibold text-muted-foreground">
              <span className="flex items-center gap-1">
                <Video className="h-3 w-3" />
                {r.videos} videos
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {r.hours}h
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Dup reveals */}
      <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
        {DUP_REVEALS.map((d) => (
          <div
            key={d.slot}
            className="flex items-start gap-2.5 rounded-lg border border-violet-200 bg-violet-50/50 p-3 dark:border-violet-900/50 dark:bg-violet-950/20"
          >
            <div className="flex h-7 w-9 shrink-0 items-center justify-center rounded-md bg-violet-100 font-mono text-[11px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
              {d.slot}
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-semibold leading-snug">
                {d.title}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                {d.note}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <Layers className="h-5 w-5 text-primary" />
          The Comparison Matrix
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-0.5">
            {(
              [
                { k: 0, label: "All" },
                { k: 1, label: "R1" },
                { k: 2, label: "R2" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.k}
                onClick={() => setFilterRound(opt.k)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors",
                  filterRound === opt.k
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-0.5">
            <span className="px-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Sort
            </span>
            {(
              [
                { k: "rank", label: "Verdict" },
                { k: "coverage", label: "PYQ %" },
                { k: "efficiency", label: "h/pt" },
                { k: "hours", label: "Hours" },
                { k: "videos", label: "Videos" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.k}
                onClick={() => setSortKey(opt.k)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors",
                  sortKey === opt.k
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Verdict legend */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {VERDICT_ORDER.map((v) => {
          const meta = VERDICT_META[v];
          const count = COMPARED_PLAYLISTS.filter(
            (p) => p.verdict === v
          ).length;
          if (count === 0) return null;
          return (
            <span
              key={v}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                meta.badge
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
              {meta.label}
              <span className="opacity-70">×{count}</span>
            </span>
          );
        })}
      </div>

      {/* Playlist cards */}
      <div className="mt-4 space-y-2.5">
        {visible.map((p) => (
          <PlaylistCard
            key={p.id}
            playlist={p}
            expanded={expandedId === p.id}
            onToggle={() =>
              setExpandedId((cur) => (cur === p.id ? null : p.id))
            }
          />
        ))}
      </div>

      {/* Head-to-head duels */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <GitCompare className="h-5 w-5 text-primary" />
          Head-to-Head Duels
        </h2>
        <p className="mt-1 text-[12px] text-muted-foreground">
          The pairwise comparisons that actually drive the verdicts above.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {HEAD_TO_HEAD.map((duel, i) => (
            <Card
              key={i}
              className="overflow-hidden border-border bg-card p-0"
            >
              <div className="border-b border-border bg-muted/40 px-4 py-2.5">
                <h3 className="text-[13px] font-bold leading-snug">
                  {duel.title}
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
                <DuelSide slot={duel.a.slot} claim={duel.a.claim} />
                <DuelSide slot={duel.b.slot} claim={duel.b.claim} />
              </div>
              <div className="flex items-start gap-2 bg-card px-4 py-3">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <p className="text-[12px] leading-relaxed text-foreground">
                  {duel.verdict}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Gap register */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          Honest Gap Register
        </h2>
        <p className="mt-1 text-[12px] text-muted-foreground">
          What{" "}
          <span className="font-semibold">no shared playlist</span> covers.
          Per your instruction, the agent will not search for new playlists —
          these gaps need either an external source you share, or an in-app
          build.
        </p>
        <div className="mt-4 space-y-2">
          {UNIVERSE_GAPS.map((g, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 rounded-lg border border-amber-200 bg-amber-50/40 p-3 dark:border-amber-900/50 dark:bg-amber-950/10 sm:flex-row sm:items-start"
            >
              <div className="flex shrink-0 items-center gap-2 sm:w-72">
                <Ban className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span className="text-[12px] font-bold leading-snug">
                  {g.gap}
                </span>
              </div>
              <div className="flex-1 text-[12px] leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {g.pyqWeight}
                </span>
                <span className="mx-1.5 text-border">·</span>
                {g.mitigation}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer note */}
      <div className="mt-10 rounded-lg border border-border bg-muted/30 p-4 text-[12px] leading-relaxed text-muted-foreground">
        <p className="font-semibold text-foreground">Sources &amp; method</p>
        <p className="mt-1.5">
          All playlist metadata (video count, total hours, episode lists) for
          P1–P6 and NEW-1–NEW-3 was extracted live via{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[11px]">
            agent-browser
          </code>{" "}
          from each playlist&apos;s{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[11px]">
            ytInitialData
          </code>
          . P4 and P3 episode lists were verified verbatim against the
          titles + durations you pasted. PYQ-coverage percentages for Round-1
          playlists come from a keyword→syllabus mapping (exact); Round-2
          percentages are honest estimates flagged with{" "}
          <span className="font-mono">~</span> in the data. The 120h plan
          references live in{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[11px]">
            youtube-playlist-research.ts
          </code>
          .
        </p>
      </div>
    </div>
  );
}

/* ---------- Sub-components ---------- */

function Scorecard({
  icon,
  label,
  value,
  sub,
  tone = "neutral",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  tone?: "neutral" | "good" | "warn";
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-2.5">
      <div className="flex items-center gap-1.5 text-muted-foreground">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-wider">
          {label}
        </span>
      </div>
      <div
        className={cn(
          "mt-1 text-xl font-extrabold leading-none",
          tone === "good" && "text-emerald-600 dark:text-emerald-400",
          tone === "warn" && "text-amber-600 dark:text-amber-400"
        )}
      >
        {value}
      </div>
      <div className="mt-0.5 text-[10px] text-muted-foreground">{sub}</div>
    </div>
  );
}

function PlaylistCard({
  playlist: p,
  expanded,
  onToggle,
}: {
  playlist: ComparedPlaylist;
  expanded: boolean;
  onToggle: () => void;
}) {
  const meta = VERDICT_META[p.verdict];
  return (
    <Card className="overflow-hidden border-border bg-card p-0">
      <Collapsible open={expanded} onOpenChange={onToggle}>
        {/* Header row — always visible */}
        <CollapsibleTrigger asChild>
          <button
            className={cn(
              "flex w-full items-stretch gap-0 text-left transition-colors hover:bg-accent/40",
              expanded && "bg-accent/30"
            )}
          >
            {/* Verdict stripe */}
            <div className={cn("w-1.5 shrink-0", meta.dot)} />
            {/* Slot badge */}
            <div className="flex w-16 shrink-0 items-center justify-center border-r border-border py-3">
              <span className="font-mono text-[13px] font-extrabold">
                {p.slot}
              </span>
            </div>
            {/* Main */}
            <div className="min-w-0 flex-1 px-3 py-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide",
                    meta.badge
                  )}
                >
                  <span
                    className={cn("h-1.5 w-1.5 rounded-full", meta.dot)}
                  />
                  {meta.label}
                </span>
                <Badge
                  variant="outline"
                  className={cn(
                    "h-5 border-border px-1.5 text-[10px] font-semibold",
                    p.round === 1
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                      : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                  )}
                >
                  R{p.round}
                </Badge>
                {p.pyqCoverageIsEstimate ? (
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="cursor-help text-[11px] font-bold text-primary">
                          ~{p.pyqCoveragePct}% PYQ
                        </span>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-[11px]">
                        Estimated coverage (keyword-mapped, not exact)
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ) : (
                  <span className="text-[11px] font-bold text-primary">
                    {p.pyqCoveragePct}% PYQ
                  </span>
                )}
                <span className="text-[11px] text-muted-foreground">
                  · {p.videoCount} vids · {p.totalHours}h
                </span>
                {p.hoursPerPoint !== null && (
                  <span className="text-[10px] text-muted-foreground">
                    · {p.hoursPerPoint}h/pt
                  </span>
                )}
                {p.hoursUsedInPlan > 0 && (
                  <Badge
                    variant="outline"
                    className="h-5 border-emerald-300 bg-emerald-50 px-1.5 text-[10px] font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="mr-1 h-2.5 w-2.5" />
                    {p.hoursUsedInPlan}h in plan
                  </Badge>
                )}
              </div>
              <h3 className="mt-1 line-clamp-1 text-[13px] font-bold leading-snug">
                {p.title}
              </h3>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                {p.channel} · {p.instructor} · {p.vintage}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {p.esSections.length === 0 ? (
                  <span className="text-[10px] italic text-muted-foreground">
                    No ES section overlap
                  </span>
                ) : (
                  p.esSections.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-border bg-muted/60 px-1.5 py-0.5 text-[9px] font-semibold text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))
                )}
              </div>
            </div>
            {/* Expand chevron */}
            <div className="flex items-center pr-3">
              {expanded ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          </button>
        </CollapsibleTrigger>

        {/* Expanded detail */}
        <CollapsibleContent>
          <div className="border-t border-border bg-muted/20 px-4 py-4 sm:px-5">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* Left: plan + verdict */}
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    <Target className="h-3 w-3" />
                    Verdict
                  </div>
                  <p className="mt-1 text-[12px] font-semibold leading-snug text-foreground">
                    {p.verdictLabel}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    <RefreshCw className="h-3 w-3" />
                    Role in the 120h plan
                  </div>
                  <p className="mt-1 text-[12px] leading-relaxed text-foreground">
                    {p.planUse}
                  </p>
                </div>
                {p.playlistUrl && (
                  <a
                    href={p.playlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-semibold transition-colors hover:bg-accent"
                  >
                    <Youtube className="h-3.5 w-3.5 text-rose-500" />
                    Open playlist
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              {/* Middle: strengths */}
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" />
                  Strengths
                </div>
                <ul className="mt-1.5 space-y-1">
                  {p.strengths.map((s, i) => (
                    <li
                      key={i}
                      className="flex gap-1.5 text-[12px] leading-relaxed text-foreground"
                    >
                      <Plus className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: weaknesses + cherry-pick */}
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    <XCircle className="h-3 w-3" />
                    Weaknesses
                  </div>
                  <ul className="mt-1.5 space-y-1">
                    {p.weaknesses.map((s, i) => (
                      <li
                        key={i}
                        className="flex gap-1.5 text-[12px] leading-relaxed text-foreground"
                      >
                        <XCircle className="mt-0.5 h-3 w-3 shrink-0 text-rose-400" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {p.cherryPick && (
                  <div className="rounded-md border border-amber-200 bg-amber-50/60 p-2.5 dark:border-amber-900/50 dark:bg-amber-950/20">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      <Lightbulb className="h-3 w-3" />
                      Cherry-pick
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-foreground">
                      {p.cherryPick}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Structure */}
            <div className="mt-4 rounded-md border border-border bg-card p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                <Layers className="h-3 w-3" />
                Structure
              </div>
              <p className="mt-1 text-[12px] leading-relaxed text-foreground">
                {p.structure}
              </p>
            </div>

            {/* Episode list */}
            {p.episodes && p.episodes.length > 0 && (
              <EpisodeList episodes={p.episodes} slot={p.slot} />
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}

function EpisodeList({
  episodes,
  slot,
}: {
  episodes: { ep: string; title: string; dur: string }[];
  slot: string;
}) {
  const [showAll, setShowAll] = React.useState(false);
  const shown = showAll ? episodes : episodes.slice(0, 6);
  const totalMin = React.useMemo(() => {
    return episodes.reduce((sum, e) => {
      const parts = e.dur.replace("~", "").split(":").map(Number);
      if (parts.some(isNaN)) return sum;
      // h:m:s or m:s
      const min =
        parts.length === 3
          ? parts[0] * 60 + parts[1] + parts[2] / 60
          : parts[0] + parts[1] / 60;
      return sum + min;
    }, 0);
  }, [episodes]);
  const totalH = (totalMin / 60).toFixed(1);

  return (
    <div className="mt-3 rounded-md border border-border bg-card p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          <Video className="h-3 w-3" />
          Episode list — {slot} ({episodes.length} videos · ~{totalH}h)
        </div>
        {episodes.length > 6 && (
          <button
            onClick={() => setShowAll((s) => !s)}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold text-primary transition-colors hover:bg-accent"
          >
            {showAll ? "Show less" : `Show all ${episodes.length}`}
            <ChevronDown
              className={cn(
                "h-3 w-3 transition-transform",
                showAll && "rotate-180"
              )}
            />
          </button>
        )}
      </div>
      <ul className="mt-2 divide-y divide-border">
        {shown.map((e, i) => (
          <li
            key={i}
            className="flex items-center gap-2 py-1.5 text-[12px]"
          >
            <span className="w-16 shrink-0 font-mono text-[10px] font-bold text-muted-foreground">
              {e.ep}
            </span>
            <span className="min-w-0 flex-1 truncate text-foreground">
              {e.title}
            </span>
            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
              {e.dur}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DuelSide({ slot, claim }: { slot: string; claim: string }) {
  const playlist = COMPARED_PLAYLISTS.find((p) => p.slot === slot);
  const meta = playlist ? VERDICT_META[playlist.verdict] : null;
  return (
    <div className="bg-card p-3">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] font-extrabold">{slot}</span>
        {meta && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-1.5 py-0 text-[8px] font-bold uppercase",
              meta.badge
            )}
          >
            <span
              className={cn("h-1 w-1 rounded-full", meta.dot)}
            />
            {meta.label}
          </span>
        )}
      </div>
      <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
        {claim}
      </p>
    </div>
  );
}