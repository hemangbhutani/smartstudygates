"use client";

// ============================================================
// SYLLABUS SWITCHER — the global hierarchy navigator
// ------------------------------------------------------------
// Cluster ▾ › Block ▾ › Topic ▾ › Subtopic ▾ — always available
// in the header on EVERY view. Fixes the "stuck on one fixed
// subject, no way to change cluster/block/topic/subtopic"
// problem: the active study context is now switchable from
// wherever you are in the app.
//
//   • Cluster  → jumps to the Cluster Dashboard
//   • Block    → jumps to the Block Dashboard
//   • Topic    → jumps to the Topic Dashboard
//   • Subtopic → jumps INTO the topic's Learn stage, scrolled
//                to that exact subtopic
//
// Every dropdown lists its siblings with live status
// (done / in-progress / todo + PYQ counts + hours), so it also
// doubles as a mini progress map of the current level.
// ============================================================

import * as React from "react";
import { useGateStore } from "@/store/gate-store";
import {
  CLUSTERS,
  CLUSTER_BLOCKS,
  BLOCK_TOPICS,
  TOPIC_META,
  BLOCK_META,
  topicContent,
} from "@/lib/data/gate-es";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  PlayCircle,
  Circle,
  Layers3,
  Box,
  BookOpen,
  Hash,
} from "lucide-react";

// ---------- types ----------

interface SwitcherItem {
  id: string;
  label: string;
  sub?: string;
  status: "done" | "active" | "todo";
}

// ---------- one breadcrumb crumb ----------

function Crumb({
  icon: Icon,
  label,
  placeholder,
  items,
  onPick,
  active,
  disabled,
  className,
}: {
  icon: typeof Layers3;
  label: string;
  placeholder: string;
  items: SwitcherItem[];
  onPick: (id: string) => void;
  active?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  if (disabled || items.length === 0) {
    return (
      <span
        className={cn(
          "flex h-8 items-center gap-1.5 rounded-md px-2 text-[11.5px] font-semibold text-muted-foreground/60",
          className
        )}
        title={placeholder}
      >
        <Icon className="h-3.5 w-3.5" />
        <span className="max-w-24 truncate">{placeholder}</span>
      </span>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex h-8 min-w-0 items-center gap-1.5 overflow-hidden rounded-md border px-2 text-[11.5px] font-bold transition-colors hover:bg-accent",
            active
              ? "border-primary/40 bg-primary/8 text-primary"
              : "border-transparent text-foreground",
            className
          )}
          title={label}
        >
          <Icon className="h-3.5 w-3.5 shrink-0 opacity-70" />
          <span className="min-w-0 flex-1 truncate text-left max-w-[4.5rem] sm:max-w-24 xl:max-w-28">
            {label}
          </span>
          <ChevronDown className="h-3 w-3 shrink-0 opacity-50" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        {items.map((it) => (
          <DropdownMenuItem
            key={it.id}
            onClick={() => onPick(it.id)}
            title={`${it.label}${it.sub ? ` — ${it.sub}` : ""}`}
            className={cn("gap-2 py-1.5", it.id === label && "bg-accent")}
          >
            <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center">
              {it.status === "done" ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : it.status === "active" ? (
                <PlayCircle className="h-3.5 w-3.5 text-primary" />
              ) : (
                <Circle className="h-3 w-3 text-muted-foreground/50" />
              )}
            </span>
            <span className="min-w-0 flex-1">
              {/* 2-line clamp instead of hard truncate — long topic names
                  ("Hydrostatic Forces & Buoyancy") stay readable */}
              <span className="block line-clamp-2 text-[12px] font-semibold leading-tight">
                {it.label}
              </span>
              {it.sub ? (
                <span className="block truncate text-[10px] leading-tight text-muted-foreground">
                  {it.sub}
                </span>
              ) : null}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ---------- the switcher ----------

export function SyllabusSwitcher({ className }: { className?: string }) {
  const activeTopicId = useGateStore((s) => s.activeTopicId);
  const activeBlockId = useGateStore((s) => s.activeBlockId);
  const activeClusterId = useGateStore((s) => s.activeClusterId);
  const progressMap = useGateStore((s) => s.progress);
  const openCluster = useGateStore((s) => s.openCluster);
  const openBlock = useGateStore((s) => s.openBlock);
  const openTopic = useGateStore((s) => s.openTopic);
  const openSubtopic = useGateStore((s) => s.openSubtopic);

  // ---- the effective chain, derived from the deepest active id ----
  const topicMeta = activeTopicId ? TOPIC_META(activeTopicId) : null;
  const topicBlock = topicMeta ? BLOCK_META(topicMeta.blockId) : null;
  const block = topicBlock ?? (activeBlockId ? BLOCK_META(activeBlockId) : null);
  const clusterId = block?.cluster ?? activeClusterId ?? "water";

  const topicStatus = React.useCallback(
    (id: string): SwitcherItem["status"] => {
      const st = progressMap[id]?.stage ?? -1;
      if (st >= 6) return "done";
      if (st >= 0 && progressMap[id]) return "active";
      return "todo";
    },
    [progressMap]
  );

  // ---- cluster items ----
  const clusterItems = React.useMemo<SwitcherItem[]>(
    () =>
      CLUSTERS.map((c) => {
        const topics = CLUSTER_BLOCKS(c.id).flatMap((b) => BLOCK_TOPICS(b.id));
        const done = topics.filter((t) => topicStatus(t.id) === "done").length;
        return {
          id: c.id,
          label: c.label,
          sub: `${done}/${topics.length} topics done · ${c.track}`,
          status: (done > 0 ? "active" : "todo") as SwitcherItem["status"],
        };
      }),
    [topicStatus]
  );

  // ---- block items (of the active cluster) ----
  const blocks = React.useMemo(() => CLUSTER_BLOCKS(clusterId), [clusterId]);
  const blockItems = React.useMemo<SwitcherItem[]>(
    () =>
      blocks.map((b) => {
        const bTopics = BLOCK_TOPICS(b.id);
        const done = bTopics.filter((t) => topicStatus(t.id) === "done").length;
        return {
          id: b.id,
          label: b.label,
          sub: `S${b.section || "GA"} · ${bTopics.length} topics · ~${b.pyqCount} PYQ · ${b.dayRange}`,
          status: (done === bTopics.length && bTopics.length > 0
            ? "done"
            : done > 0
              ? "active"
              : "todo") as SwitcherItem["status"],
        };
      }),
    [blocks, topicStatus]
  );

  // ---- topic items (of the active block) ----
  const topics = React.useMemo(
    () => (block ? BLOCK_TOPICS(block.id) : []),
    [block]
  );
  const topicItems = React.useMemo<SwitcherItem[]>(
    () =>
      topics.map((t) => ({
        id: t.id,
        label: t.label,
        sub: `${t.hours}h · ~${t.pyqCount} PYQ · ${t.depth === "full" ? "deep content" : "outline"}${t.useByDay ? ` · D${t.useByDay}` : ""}`,
        status: topicStatus(t.id),
      })),
    [topics, topicStatus]
  );

  // ---- subtopic items (of the active topic) ----
  const subtopicItems = React.useMemo<SwitcherItem[]>(() => {
    if (!topicMeta) return [];
    const deep = topicContent(topicMeta.id);
    if (!deep) return [];
    const learned = progressMap[topicMeta.id]?.learnedSubtopics ?? [];
    return deep.subtopics.map((s) => ({
      id: s.id,
      label: s.label,
      sub: learned.includes(s.id) ? "learned ✓" : "jump to this subtopic",
      status: (learned.includes(s.id) ? "done" : "todo") as SwitcherItem["status"],
    }));
  }, [topicMeta, progressMap]);

  const cluster = CLUSTERS.find((c) => c.id === clusterId) ?? CLUSTERS[0];

  return (
    <div className={cn("flex min-w-0 items-center gap-0.5", className)}>
      {/* CLUSTER */}
      <Crumb
        icon={Layers3}
        label={cluster.short}
        placeholder="Cluster"
        items={clusterItems}
        onPick={openCluster}
        active
      />

      <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/40" />

      {/* BLOCK */}
      <Crumb
        icon={Box}
        label={block?.label ?? "—"}
        placeholder="Block"
        items={blockItems}
        onPick={openBlock}
        active={Boolean(block)}
        className="hidden sm:flex"
      />

      <ChevronRight className="hidden h-3 w-3 shrink-0 text-muted-foreground/40 sm:block" />

      {/* TOPIC */}
      <Crumb
        icon={BookOpen}
        label={topicMeta?.label ?? "—"}
        placeholder="Topic"
        items={topicItems}
        onPick={openTopic}
        active={Boolean(topicMeta)}
        disabled={topics.length === 0}
      />

      {subtopicItems.length > 0 ? (
        <>
          <ChevronRight className="hidden h-3 w-3 shrink-0 text-muted-foreground/40 xl:block" />

          {/* SUBTOPIC */}
          <Crumb
            icon={Hash}
            label="Subtopic"
            placeholder="Subtopic"
            items={subtopicItems}
            onPick={(subId) => {
              if (topicMeta) openSubtopic(topicMeta.id, subId);
            }}
            className="hidden xl:flex"
          />
        </>
      ) : null}
    </div>
  );
}
