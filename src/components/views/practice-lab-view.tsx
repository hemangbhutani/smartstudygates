"use client";

// ============================================================
// PRACTICE LAB — practice questions only, never PYQs
// ------------------------------------------------------------
// Filter the whole deep-content bank by cluster → block →
// topic, then run timed random sets. GATE-style questions
// (practice / numerical / theory kinds), instant-reveal mode.
// ============================================================

import * as React from "react";
import { ALL_QUESTIONS, CLUSTERS, CLUSTER_BLOCKS, BLOCK_TOPICS, topicContent } from "@/lib/data/gate-es";
import type { GQuestion } from "@/lib/data/gate-es/types";
import { QuizRunner, type QuizResult } from "@/components/study/quiz-runner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Dumbbell, Shuffle, Timer, Filter } from "lucide-react";

const PRACTICE_KINDS = new Set(["practice", "numerical", "theory"]);

export function PracticeLabView() {
  const [clusterId, setClusterId] = React.useState<string>("water");
  const [blockId, setBlockId] = React.useState<string>("all");
  const [topicId, setTopicId] = React.useState<string>("all");
  const [setSize, setSetSize] = React.useState<6 | 10>(6);
  const [running, setRunning] = React.useState<GQuestion[] | null>(null);
  const [lastResult, setLastResult] = React.useState<QuizResult | null>(null);

  const blocks = clusterId ? CLUSTER_BLOCKS(clusterId) : [];
  const topics = blockId !== "all" ? BLOCK_TOPICS(blockId) : blocks.flatMap((b) => BLOCK_TOPICS(b.id));

  const pool = React.useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (!PRACTICE_KINDS.has(q.kind)) return false;
      if (topicId !== "all") return q.topicId === topicId;
      if (blockId !== "all") return q.blockId === blockId;
      const blk = CLUSTER_BLOCKS(clusterId).find((b) => b.id === q.blockId);
      return Boolean(blk);
    });
  }, [clusterId, blockId, topicId]);

  const makeSet = () => {
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(setSize, pool.length));
    setLastResult(null);
    setRunning(shuffled);
  };

  const minutes = running ? Math.max(6, Math.round(running.reduce((s, q) => s + q.targetSec, 0) / 60)) : 0;

  return (
    <div className="pb-8">
      <div className="mb-1 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
          <Dumbbell className="h-4.5 w-4.5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight">Practice Lab</h1>
          <p className="text-[11.5px] text-muted-foreground">
            Fresh GATE-style practice only — PYQs live in the PYQ Library.
          </p>
        </div>
      </div>

      {running ? (
        <div className="mt-4">
          <QuizRunner
            mode="practice"
            title={`Practice Lab · ${running.length}Q random set`}
            minutes={minutes}
            questions={running}
            onSubmit={(r) => {
              setLastResult(r);
              setRunning(null);
            }}
          />
        </div>
      ) : (
        <>
          {/* filters */}
          <div className="mt-4 rounded-xl border border-border bg-card p-4">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-muted-foreground">
              <Filter className="h-3.5 w-3.5" /> Filters
            </div>
            <FilterRow label="Cluster">
              {CLUSTERS.map((c) => (
                <Chip key={c.id} active={clusterId === c.id} onClick={() => { setClusterId(c.id); setBlockId("all"); setTopicId("all"); }}>
                  {c.label}
                </Chip>
              ))}
            </FilterRow>
            <FilterRow label="Block">
              <Chip active={blockId === "all"} onClick={() => { setBlockId("all"); setTopicId("all"); }}>All</Chip>
              {blocks.map((b) => (
                <Chip key={b.id} active={blockId === b.id} onClick={() => { setBlockId(b.id); setTopicId("all"); }}>
                  {b.label}
                </Chip>
              ))}
            </FilterRow>
            <FilterRow label="Topic">
              <Chip active={topicId === "all"} onClick={() => setTopicId("all")}>All</Chip>
              {topics.filter((t) => topicContent(t.id)).map((t) => (
                <Chip key={t.id} active={topicId === t.id} onClick={() => setTopicId(t.id)}>
                  {t.label}
                </Chip>
              ))}
            </FilterRow>
            <FilterRow label="Set size">
              <Chip active={setSize === 6} onClick={() => setSetSize(6)}>6Q · ~10m</Chip>
              <Chip active={setSize === 10} onClick={() => setSetSize(10)}>10Q · ~17m</Chip>
            </FilterRow>
          </div>

          {/* pool summary */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/5 p-4">
            <div>
              <div className="text-2xl font-black tabular-nums">{pool.length}</div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">practice questions in pool</div>
            </div>
            <div className="text-[11px] text-muted-foreground">
              {pool.filter((q) => q.kind === "numerical").length} numerical ·{" "}
              {pool.filter((q) => q.kind === "theory").length} theory ·{" "}
              {pool.filter((q) => q.kind === "practice").length} mixed
            </div>
            <Button onClick={makeSet} disabled={pool.length < 3} className="font-bold">
              <Shuffle className="h-4 w-4" /> Generate timed set
            </Button>
          </div>

          {pool.length < 3 ? (
            <p className="mt-3 text-center text-[12px] text-muted-foreground">
              This slice has fewer than 3 practice questions — widen the filters.
            </p>
          ) : null}

          {lastResult ? (
            <div className={cn(
              "mt-4 rounded-xl border p-4 text-center",
              lastResult.correct / lastResult.total >= 0.7
                ? "border-emerald-600/40 bg-emerald-500/5"
                : "border-amber-500/40 bg-amber-500/5"
            )}>
              <div className="text-[13px] font-bold">
                Last set: {lastResult.correct}/{lastResult.total} correct · {lastResult.score}/{lastResult.maxScore} marks · {Math.round(lastResult.timeSec / 60)}m{lastResult.timeSec % 60}s
              </div>
              <div className="mt-0.5 text-[11.5px] text-muted-foreground">
                {lastResult.correct / lastResult.total >= 70 ? "Above the 70% bar — keep this pace." : "Under 70% — rerun the same filters before moving on."}
              </div>
            </div>
          ) : null}

          {/* pool preview */}
          <div className="mt-6 space-y-2">
            <div className="text-[11px] font-black uppercase tracking-wider text-muted-foreground">
              Pool preview ({Math.min(6, pool.length)} of {pool.length})
            </div>
            {pool.slice(0, 6).map((q) => (
              <div key={q.id} className="rounded-lg border border-border bg-card p-3">
                <div className="flex items-center gap-1.5">
                  <Badge variant="outline" className="text-[9px] uppercase">{q.kind}</Badge>
                  <Badge variant="outline" className="text-[9px]">{q.marks}m</Badge>
                  <span className="ml-auto flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Timer className="h-3 w-3" /> {q.targetSec}s
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[12.5px]">{q.q}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-2 flex items-start gap-2 last:mb-0">
      <span className="mt-1 w-12 shrink-0 text-[10px] font-black uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="flex flex-wrap gap-1">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
