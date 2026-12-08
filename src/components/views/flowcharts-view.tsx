"use client";

// ============================================================
// FLOWCHARTS — whole-syllabus concept-flow walkthroughs
// ------------------------------------------------------------
// A standalone study surface over ALL_FLOWCHARTS from the
// gate-es topic layer (every cluster, not just one subject).
// Cascade: Cluster -> Block -> Topic selects, then each
// flowchart is a vertical decision-flow card:
//   - reference mode -> all stages visible at once (default)
//   - step-through   -> reveal stages one by one (Space works)
// ============================================================

import * as React from "react";
import {
  ALL_FLOWCHARTS,
  CLUSTERS,
  CLUSTER_BLOCKS,
  BLOCK_TOPICS,
  BLOCK_META,
  TOPIC_META,
  type GBlockMeta,
} from "@/lib/data/gate-es";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  Filter,
  GitBranch,
  ListOrdered,
  RotateCcw,
} from "lucide-react";

// ---------- static enrichment of the whole flowchart bank ----------

type ClusterId = GBlockMeta["cluster"];

interface FlowEntry {
  key: string;
  title: string;
  steps: string[];
  topicId: string;
  topicLabel: string;
  blockId: string;
  clusterId: ClusterId | undefined;
}

const ENTRIES: FlowEntry[] = ALL_FLOWCHARTS.map((f, i) => {
  const topic = TOPIC_META(f.topicId);
  const block = topic ? BLOCK_META(topic.blockId) : null;
  return {
    key: `fc-${i}`,
    title: f.title,
    steps: f.steps,
    topicId: f.topicId,
    topicLabel: f.label,
    blockId: topic?.blockId ?? "unmapped",
    clusterId: block?.cluster,
  };
});

function countBy(pick: (e: FlowEntry) => string | undefined) {
  const m = new Map<string, number>();
  for (const e of ENTRIES) {
    const k = pick(e);
    if (k) m.set(k, (m.get(k) ?? 0) + 1);
  }
  return m;
}

const FC_BY_CLUSTER = countBy((e) => e.clusterId);
const FC_BY_BLOCK = countBy((e) => e.blockId);
const FC_BY_TOPIC = countBy((e) => e.topicId);
const CLUSTER_SHORT = new Map(CLUSTERS.map((c) => [c.id, c.short]));

// ---------- tiny pieces ----------

/** vertical flow connector: 1px line + chevron head, in the cyan accent */
function FlowConnector() {
  return (
    <div aria-hidden="true" className="flex h-7 w-full flex-col items-center">
      <span className="w-px flex-1 bg-cyan-600/50" />
      <ChevronDown className="-mt-0.5 h-3 w-3 text-cyan-600" />
    </div>
  );
}

interface FlowCardProps {
  entry: FlowEntry;
  open: boolean;
  /** undefined = reference mode (all steps); a number = step-through progress */
  revealed: number | undefined;
  onToggle: () => void;
  onStart: () => void;
  onReveal: () => void;
  onShowAll: () => void;
}

function FlowCard({ entry, open, revealed, onToggle, onStart, onReveal, onShowAll }: FlowCardProps) {
  const total = entry.steps.length;
  const stepMode = typeof revealed === "number";
  const visibleCount = stepMode ? Math.min(revealed, total) : total;
  const complete = stepMode && visibleCount >= total;
  const headId = `fc-head-${entry.key}`;
  const bodyId = `fc-body-${entry.key}`;

  return (
    <Card className="gap-0 overflow-hidden py-0">
      {/* header — always shows topic eyebrow, title and step count (collapsed state) */}
      <button
        type="button"
        id={headId}
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={bodyId}
        className="flex min-h-14 w-full items-start gap-3 px-4 py-3.5 text-left outline-none transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-5"
      >
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-[9.5px] font-black uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-400">
              From topic
            </span>
            <span className="text-[11.5px] font-semibold leading-tight text-muted-foreground">
              {entry.topicLabel}
            </span>
          </span>
          <span className="mt-1 block text-[15px] font-bold leading-snug text-foreground">
            {entry.title}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2 self-start pt-0.5">
          <Badge variant="secondary" className="h-6 px-2 text-[10.5px] font-bold tabular-nums">
            {total} step{total === 1 ? "" : "s"}
          </Badge>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </span>
      </button>

      {/* body — grid-rows animation keeps expand/collapse smooth both ways */}
      <div
        id={bodyId}
        role="region"
        aria-labelledby={headId}
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "grid transition-all duration-300 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border bg-muted/20 px-4 py-4 sm:px-5">
            {/* study-mode toolbar */}
            <div className="flex flex-wrap items-center gap-2">
              {stepMode ? (
                <>
                  <Badge
                    variant="secondary"
                    aria-live="polite"
                    className="h-7 px-2.5 text-[11.5px] font-bold tabular-nums"
                  >
                    {visibleCount} / {total} revealed
                  </Badge>
                  <Button
                    type="button"
                    onClick={onReveal}
                    disabled={complete}
                    autoFocus
                    className="h-11 gap-1.5 px-4"
                  >
                    {complete ? (
                      <Check className="size-4" />
                    ) : (
                      <ChevronRight className="size-4" />
                    )}
                    {complete ? "All revealed" : "Next step"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onShowAll}
                    className="h-11 gap-1.5 px-4"
                  >
                    Show all
                  </Button>
                  <span className="hidden text-[11.5px] text-muted-foreground sm:inline">
                    Space reveals the next stage
                  </span>
                </>
              ) : (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onStart}
                    className="h-11 gap-1.5 border-cyan-700/40 px-4 text-cyan-800 hover:bg-cyan-600/10 hover:text-cyan-900 dark:text-cyan-300 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-200"
                  >
                    <ListOrdered className="size-4" />
                    Step through
                  </Button>
                  <span className="text-[11.5px] text-muted-foreground">
                    All {total} stages visible
                  </span>
                </>
              )}
            </div>

            {/* the vertical concept flow */}
            <ol className="mt-4" aria-label={`Concept flow: ${entry.title}`}>
              {entry.steps.slice(0, visibleCount).map((step, i) => (
                <li
                  key={i}
                  className="animate-in fade-in slide-in-from-top-2 duration-300"
                >
                  {i > 0 ? <FlowConnector /> : null}
                  <div
                    className={cn(
                      "flex items-start gap-3 rounded-lg border px-3.5 py-3",
                      i % 2 === 1 ? "border-cyan-700/20 bg-muted/45" : "border-cyan-700/30 bg-card",
                      stepMode && i === visibleCount - 1 && "border-cyan-600/70 ring-1 ring-cyan-600/15"
                    )}
                  >
                    <span className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-700/30 bg-cyan-600/10 text-[11px] font-black tabular-nums text-cyan-700 dark:text-cyan-300">
                      {i + 1}
                    </span>
                    <p className="min-w-0 flex-1 break-words text-[13px] leading-relaxed text-foreground">
                      {step}
                    </p>
                  </div>
                </li>
              ))}
              {stepMode && !complete ? (
                <li>
                  <FlowConnector />
                  <button
                    type="button"
                    onClick={onReveal}
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-cyan-700/45 bg-cyan-600/[0.03] px-3 py-2.5 text-[12px] font-semibold text-muted-foreground outline-none transition-colors hover:border-cyan-600/70 hover:text-cyan-800 focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-cyan-300"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Reveal step {visibleCount + 1} of {total}
                  </button>
                </li>
              ) : null}
            </ol>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ---------- main view ----------

export function FlowchartsView() {
  const [clusterId, setClusterId] = React.useState<string>("water");
  const [blockId, setBlockId] = React.useState<string>("all");
  const [topicId, setTopicId] = React.useState<string>("all");
  const [expanded, setExpanded] = React.useState<ReadonlySet<string>>(() => {
    const first = ENTRIES.find((e) => e.clusterId === "water") ?? ENTRIES[0];
    return new Set(first ? [first.key] : []);
  });
  /** key -> number of revealed steps (absent = reference mode) */
  const [stepping, setStepping] = React.useState<Record<string, number>>({});

  const activeBlocks = React.useMemo(
    () =>
      clusterId === "all"
        ? CLUSTERS.flatMap((c) => CLUSTER_BLOCKS(c.id))
        : CLUSTER_BLOCKS(clusterId),
    [clusterId]
  );
  const activeTopics = React.useMemo(
    () =>
      blockId === "all"
        ? activeBlocks.flatMap((b) => BLOCK_TOPICS(b.id))
        : BLOCK_TOPICS(blockId),
    [activeBlocks, blockId]
  );
  const filtered = React.useMemo(
    () =>
      ENTRIES.filter(
        (e) =>
          (clusterId === "all" || e.clusterId === clusterId) &&
          (blockId === "all" || e.blockId === blockId) &&
          (topicId === "all" || e.topicId === topicId)
      ),
    [clusterId, blockId, topicId]
  );
  const topicCount = React.useMemo(
    () => new Set(filtered.map((e) => e.topicId)).size,
    [filtered]
  );

  const onCluster = (v: string) => {
    setClusterId(v);
    setBlockId("all");
    setTopicId("all");
  };
  const onBlock = (v: string) => {
    setBlockId(v);
    setTopicId("all");
  };

  const toggle = (key: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const startStepping = (key: string) =>
    setStepping((prev) => ({ ...prev, [key]: 1 }));
  const revealNext = (key: string, total: number) =>
    setStepping((prev) => ({ ...prev, [key]: Math.min(total, (prev[key] ?? 0) + 1) }));
  const showAll = (key: string) =>
    setStepping((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const reset = () => {
    setClusterId("water");
    setBlockId("all");
    setTopicId("all");
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm">
            <GitBranch className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight">Flowcharts</h1>
            <p className="text-[13px] text-muted-foreground">
              Whole-syllabus decision walkthroughs — follow every concept chain across all five
              GATE ES clusters, stage by stage.
            </p>
          </div>
          <Badge
            variant="secondary"
            className="h-7 shrink-0 px-2.5 text-[11.5px] font-bold tabular-nums"
          >
            {filtered.length} flowchart{filtered.length === 1 ? "" : "s"} · from{" "}
            {topicCount} topic{topicCount === 1 ? "" : "s"}
          </Badge>
        </div>
      </div>

      {/* cascading scope filters */}
      <Card className="mt-4 gap-4 p-4 sm:p-5">
        <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-muted-foreground">
          <Filter className="h-3.5 w-3.5" />
          Scope
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="min-w-0 space-y-1.5">
            <label
              htmlFor="fc-filter-cluster"
              className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Cluster
            </label>
            <Select value={clusterId} onValueChange={onCluster}>
              <SelectTrigger id="fc-filter-cluster" className="h-11 w-full">
                <SelectValue placeholder="Cluster" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All clusters</SelectItem>
                {CLUSTERS.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.label} · {FC_BY_CLUSTER.get(c.id) ?? 0}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="min-w-0 space-y-1.5">
            <label
              htmlFor="fc-filter-block"
              className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Block
            </label>
            <Select value={blockId} onValueChange={onBlock}>
              <SelectTrigger id="fc-filter-block" className="h-11 w-full">
                <SelectValue placeholder="Block" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All blocks</SelectItem>
                {activeBlocks.map((b) => (
                  <SelectItem key={b.id} value={b.id}>
                    {clusterId === "all" ? `${CLUSTER_SHORT.get(b.cluster) ?? ""} · ` : ""}
                    {b.label} · {FC_BY_BLOCK.get(b.id) ?? 0}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="min-w-0 space-y-1.5">
            <label
              htmlFor="fc-filter-topic"
              className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Topic
            </label>
            <Select value={topicId} onValueChange={setTopicId}>
              <SelectTrigger id="fc-filter-topic" className="h-11 w-full">
                <SelectValue placeholder="Topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All topics</SelectItem>
                {activeTopics.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.label} · {FC_BY_TOPIC.get(t.id) ?? 0}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* flowchart cards */}
      <div className="mt-4 space-y-3 pb-8">
        {filtered.map((e) => (
          <FlowCard
            key={e.key}
            entry={e}
            open={expanded.has(e.key)}
            revealed={stepping[e.key]}
            onToggle={() => toggle(e.key)}
            onStart={() => startStepping(e.key)}
            onReveal={() => revealNext(e.key, e.steps.length)}
            onShowAll={() => showAll(e.key)}
          />
        ))}

        {filtered.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 border-dashed p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <GitBranch className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-bold">No flowcharts match these filters</p>
              <p className="mx-auto mt-1 max-w-md text-[12px] leading-relaxed text-muted-foreground">
                Flowchart walkthroughs currently exist for the Water, Maths+GA and Add-on
                clusters. Loosen the scope or reset below.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={reset}
              className="h-11 gap-1.5 px-4"
            >
              <RotateCcw className="size-4" />
              Reset filters
            </Button>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
