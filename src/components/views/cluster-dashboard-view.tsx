"use client";

// ============================================================
// CLUSTER DASHBOARD — all blocks of one cluster, at a glance
// ------------------------------------------------------------
// ROLE (each dashboard level has its own job — none removed):
//   Master   → today, across all tracks
//   Track    → one track's sessions + plan
//   Cluster  → THIS: every block of one cluster, status + drill-in
//   Block    → one block's topic board + strategy (no content)
//   Topic    → the full content + staged study surface
//
// Whole-syllabus registry (5 clusters incl. the Add-on track),
// gate-store navigation — switching clusters/blocks here always
// reaches the right Block/Topic dashboard.
// ============================================================

import * as React from "react";
import { useGateStore } from "@/store/gate-store";
import { useNotesStore } from "@/store/notes-store";
import {
  CLUSTERS,
  CLUSTER_BLOCKS,
  BLOCK_TOPICS,
  BLOCK_META,
  blockStats,
  type GCluster,
  type GClusterId,
} from "@/lib/data/gate-es";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  Layers3,
  TrendingUp,
  Target,
  Gauge,
  CheckCircle2,
  CircleDashed,
  PlayCircle,
  Droplets,
  Sigma,
  FlaskConical,
  Wind,
  Puzzle,
  Clock,
  Route,
} from "lucide-react";

const CLUSTER_STYLE: Record<GClusterId, { color: string; icon: typeof Droplets }> = {
  water: { color: "#0891b2", icon: Droplets },
  maths: { color: "#d97706", icon: Sigma },
  addon: { color: "#9333ea", icon: Puzzle },
  foundation: { color: "#059669", icon: FlaskConical },
  pollution_swm: { color: "#e11d48", icon: Wind },
};

const FREQ_TONE: Record<string, string> = {
  high: "border-rose-300 bg-rose-50/70 text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-300",
  mid: "border-amber-300 bg-amber-50/70 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-300",
  low: "border-zinc-300 bg-zinc-50/70 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-400",
};

const DIFF_TONE: Record<string, string> = {
  hard: "border-violet-300 bg-violet-50/70 text-violet-700 dark:border-violet-800/60 dark:bg-violet-950/30 dark:text-violet-300",
  moderate: "border-cyan-300 bg-cyan-50/70 text-cyan-700 dark:border-cyan-800/60 dark:bg-cyan-950/30 dark:text-cyan-300",
  easy: "border-emerald-300 bg-emerald-50/70 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-300",
};

function BlockRow({
  clusterColor,
  blockId,
  onOpen,
}: {
  clusterColor: string;
  blockId: string;
  onOpen: () => void;
}) {
  const progressMap = useGateStore((s) => s.progress);
  const b = BLOCK_META(blockId);
  if (!b) return null;

  const topics = BLOCK_TOPICS(b.id);
  const stats = blockStats(b.id);
  const done = topics.filter((t) => (progressMap[t.id]?.stage ?? -1) >= 6).length;
  const active = topics.filter((t) => {
    const st = progressMap[t.id]?.stage ?? -1;
    return st >= 0 && st < 6;
  }).length;
  const nextTopic = topics.find((t) => (progressMap[t.id]?.stage ?? 0) < 6) ?? null;
  const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;
  const sealed = done === topics.length && topics.length > 0;

  return (
    <Card className="group overflow-hidden transition-all hover:border-foreground/20 hover:shadow-sm">
      <div className="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:gap-3 sm:p-3.5">
        <button
          onClick={onOpen}
          className="flex min-w-0 flex-1 items-start gap-3 text-left"
          aria-label={`Open ${b.label} block dashboard`}
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-black text-white"
            style={{ backgroundColor: clusterColor }}
            title={`GATE syllabus Section ${b.section} — one section spans several blocks (e.g. S4 = all of Fluid Mechanics, Hydrology, Groundwater, Global Water)`}
            aria-label={`GATE Section ${b.section}`}
          >
            S{b.section}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <span className="text-[12.5px] font-extrabold leading-tight text-foreground">{b.label}</span>
              {sealed ? (
                <Badge className="h-4 border-emerald-300 bg-emerald-100/80 px-1 text-[8px] font-black uppercase text-emerald-700 hover:bg-emerald-100/80 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="mr-0.5 h-2.5 w-2.5" /> sealed
                </Badge>
              ) : active > 0 ? (
                <Badge className="h-4 border-cyan-300 bg-cyan-100/80 px-1 text-[8px] font-black uppercase text-cyan-700 hover:bg-cyan-100/80 dark:border-cyan-800/60 dark:bg-cyan-950/40 dark:text-cyan-300">
                  <PlayCircle className="mr-0.5 h-2.5 w-2.5" /> {active} in progress
                </Badge>
              ) : null}
            </div>
            <p className="mt-0.5 truncate text-[10.5px] text-muted-foreground">
              {b.unit} · {b.dayRange} · {topics.length} topics ({stats.fullTopics} with full content) · ~{stats.hours}h
            </p>
            {/* per-block topic progress */}
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted sm:w-32">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: clusterColor }}
                />
              </div>
              <span className="text-[9.5px] font-bold tabular-nums text-muted-foreground">
                {done}/{topics.length} topics
              </span>
            </div>
          </div>
        </button>
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:flex-col sm:items-end">
          <div className="flex items-center gap-1.5">
            <span className={cn("rounded-full border px-1.5 py-0.5 text-[8px] font-black uppercase", FREQ_TONE[b.frequency])}>
              {b.frequency}
            </span>
            <span className={cn("rounded-full border px-1.5 py-0.5 text-[8px] font-black uppercase", DIFF_TONE[b.difficulty])}>
              {b.difficulty}
            </span>
            <span className="rounded-full border border-rose-300 px-1.5 py-0.5 text-[8px] font-black tabular-nums text-rose-700 dark:border-rose-800/60 dark:text-rose-300">
              <TrendingUp className="mr-0.5 inline h-2.5 w-2.5" />
              {b.pyqCount}
            </span>
          </div>
          <Button
            size="sm"
            onClick={onOpen}
            className="h-7 gap-1 px-2.5 text-[10.5px] font-bold"
            variant={nextTopic ? "default" : "outline"}
          >
            {sealed ? "Review" : done === 0 ? "Start" : "Continue"}
            <ArrowRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
      {b.strategy ? (
        <p className="border-t border-border bg-muted/30 px-3.5 py-1.5 text-[10px] leading-snug text-muted-foreground sm:px-4">
          <span className="font-black uppercase tracking-wide">Strategy</span> · {b.strategy}
        </p>
      ) : null}
    </Card>
  );
}

export function ClusterDashboardView() {
  const setView = useNotesStore((s) => s.setView);
  const activeClusterId = useGateStore((s) => s.activeClusterId);
  const openCluster = useGateStore((s) => s.openCluster);
  const openBlock = useGateStore((s) => s.openBlock);
  const progressMap = useGateStore((s) => s.progress);

  const cluster: GCluster = CLUSTERS.find((c) => c.id === activeClusterId) ?? CLUSTERS[0];
  const style = CLUSTER_STYLE[cluster.id];
  const Icon = style.icon;

  const blocks = CLUSTER_BLOCKS(cluster.id);
  const allTopics = blocks.flatMap((b) => BLOCK_TOPICS(b.id));
  const topicsDone = allTopics.filter((t) => (progressMap[t.id]?.stage ?? -1) >= 6).length;
  const totalPyqs = blocks.reduce((s, b) => s + b.pyqCount, 0);
  const totalHours = allTopics.reduce((s, t) => s + t.hours, 0);
  const progressPct = allTopics.length ? Math.round((topicsDone / allTopics.length) * 100) : 0;
  const nextBlock =
    blocks.find((b) => BLOCK_TOPICS(b.id).some((t) => (progressMap[t.id]?.stage ?? 0) < 6)) ?? null;

  return (
    <div className="space-y-4 pb-4">
      {/* breadcrumb back to master */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => setView("superdash")} className="h-8">
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Master
        </Button>
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          / Cluster Dashboard
        </span>
      </div>

      {/* ---- CLUSTER SWITCHER — all 5 clusters, nothing fixed ---- */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5" role="tablist" aria-label="Switch study cluster">
        {CLUSTERS.map((c) => {
          const st = CLUSTER_STYLE[c.id];
          const CIcon = st.icon;
          const isActive = c.id === cluster.id;
          const cBlocks = CLUSTER_BLOCKS(c.id);
          const cTopics = cBlocks.flatMap((b) => BLOCK_TOPICS(b.id));
          const cDone = cTopics.filter((t) => (progressMap[t.id]?.stage ?? -1) >= 6).length;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => openCluster(c.id)}
              className={cn(
                "flex flex-col items-start gap-1 rounded-xl border p-2.5 text-left transition-all",
                isActive ? "shadow-sm" : "border-border bg-card hover:border-foreground/20"
              )}
              style={isActive ? { borderColor: st.color, backgroundColor: `${st.color}14` } : undefined}
            >
              <div className="flex items-center gap-1.5">
                <CIcon className="h-3.5 w-3.5" style={{ color: st.color }} />
                <span className="text-[11px] font-black leading-tight" style={{ color: isActive ? st.color : undefined }}>
                  {c.short}
                </span>
              </div>
              <span className="text-[9px] leading-tight text-muted-foreground">
                {cBlocks.length} blocks · {cTopics.length} topics · {cDone} done
              </span>
            </button>
          );
        })}
      </div>

      {/* ---- cluster hero ---- */}
      <Card className="overflow-hidden p-5" style={{ borderColor: `${style.color}40` }}>
        <div className="flex flex-wrap items-center gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: style.color }}
          >
            <Icon className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">{cluster.label}</h1>
            <p className="text-[12px] text-muted-foreground">{cluster.role}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <Badge variant="outline" className="text-[9.5px] font-bold">
                <Route className="mr-1 h-2.5 w-2.5" /> {cluster.track}
              </Badge>
              <Badge variant="outline" className="text-[9.5px] font-bold">
                {blocks.map((b) => (b.section ? `S${b.section}` : "GA")).filter((v, i, a) => a.indexOf(v) === i).join("+")}
              </Badge>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="text-2xl font-black tabular-nums" style={{ color: style.color }}>
              {topicsDone}/{allTopics.length}
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">topics done</div>
          </div>
        </div>
        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: `${style.color}20` }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%`, backgroundColor: style.color }}
            />
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-muted-foreground">
            <span className="flex items-center gap-1"><Layers3 className="h-3 w-3" /> {blocks.length} blocks</span>
            <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3" /> ~{totalPyqs} PYQs</span>
            <span className="flex items-center gap-1"><Target className="h-3 w-3" /> {blocks[0]?.marksBand ?? "—"} marks/yr band</span>
            <span className="flex items-center gap-1"><Gauge className="h-3 w-3" /> ~{Math.round(totalHours)}h of study</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {blocks[0]?.dayRange ?? "—"} onwards</span>
          </div>
        </div>
        {nextBlock ? (
          <Button onClick={() => openBlock(nextBlock.id)} className="mt-4 w-full gap-1.5 font-bold sm:w-auto">
            Continue: {nextBlock.label} <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Badge className="mt-4 bg-emerald-600 text-white">Cluster complete — every topic submitted</Badge>
        )}
      </Card>

      {/* ---- blocks list ---- */}
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <Layers3 className="h-3.5 w-3.5 text-muted-foreground" />
          <h2 className="text-[12px] font-black uppercase tracking-widest text-muted-foreground">Blocks in this cluster</h2>
          <span className="text-[10px] text-muted-foreground">— open one to reach its topic board</span>
          <span className="ml-auto hidden text-[9.5px] text-muted-foreground sm:block">
            S-numbers are GATE syllabus sections — one section spans several blocks
          </span>
        </div>
        <div className="space-y-2">
          {blocks.map((b) => (
            <BlockRow key={b.id} clusterColor={style.color} blockId={b.id} onOpen={() => openBlock(b.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}
