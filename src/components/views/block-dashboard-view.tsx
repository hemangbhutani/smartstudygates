"use client";

// ============================================================
// BLOCK DASHBOARD — the block's navigation hub
// ------------------------------------------------------------
// Shows the topic board (every topic with its counts and
// progress), the block tracker, and the block-level strategy,
// pedagogy, learning-objective and trap overview. NO notes,
// NO question content — that lives inside each Topic
// Dashboard. Counts only, by design.
// ============================================================

import * as React from "react";
import { useGateStore } from "@/store/gate-store";
import { useNotesStore } from "@/store/notes-store";
import {
  BLOCK_META,
  BLOCK_TOPICS,
  CLUSTER_BLOCKS,
  blockStats,
  topicContent,
} from "@/lib/data/gate-es";
import { blockObjectives, hasBlockObjectives } from "@/lib/data/gate-es/block-objectives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  ArrowLeft, ArrowRight, CheckCircle2, PlayCircle, Layers, Target,
  AlertTriangle, Lightbulb, ListChecks, Clock, FlaskConical,
} from "lucide-react";

function Stat({ n, label, cls }: { n: React.ReactNode; label: string; cls?: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3 text-center">
      <div className={cn("text-xl font-black tabular-nums", cls)}>{n}</div>
      <div className="text-[9.5px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

export function BlockDashboardView() {
  const activeBlockId = useGateStore((s) => s.activeBlockId);
  const openCluster = useGateStore((s) => s.openCluster);
  const openBlock = useGateStore((s) => s.openBlock);
  const openTopic = useGateStore((s) => s.openTopic);
  const progressMap = useGateStore((s) => s.progress);
  const setView = useNotesStore((s) => s.setView);

  const block = activeBlockId ? BLOCK_META(activeBlockId) : null;
  if (!block) {
    return (
      <div className="py-16 text-center text-sm text-muted-foreground">
        No block selected — pick a cluster in the sidebar.
      </div>
    );
  }

  const topics = BLOCK_TOPICS(block.id);
  const stats = blockStats(block.id);

  // sibling blocks in the same cluster — prev/next block navigation
  const siblings = CLUSTER_BLOCKS(block.cluster);
  const blockIdx = siblings.findIndex((b) => b.id === block.id);
  const prevBlock = blockIdx > 0 ? siblings[blockIdx - 1] : null;
  const nextBlock = blockIdx >= 0 && blockIdx < siblings.length - 1 ? siblings[blockIdx + 1] : null;
  const doneCount = topics.filter((t) => progressMap[t.id]?.stage >= 6).length;
  const activeCount = topics.filter((t) => {
    const st = progressMap[t.id]?.stage ?? -1;
    return st >= 0 && st < 6;
  }).length;
  const nextTopic =
    topics.find((t) => (progressMap[t.id]?.stage ?? 0) < 6) ?? null;
  const pct = topics.length ? Math.round((doneCount / topics.length) * 100) : 0;

  // aggregate block-level pedagogy / objectives / traps from deep topics
  const deep = topics.map((t) => topicContent(t.id)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const authoredLOs = blockObjectives(block.id);
  const blockLOs = deep.flatMap((t) => t.objectives.slice(0, 2).map((o) => ({ topic: t.label, o })));
  const blockTraps = deep.flatMap((t) => t.traps.slice(0, 2).map((tr) => ({ topic: t.label, tr })));
  const blockPedagogy = topics.slice(0, 4).map((t, i) => ({
    n: i + 1,
    title: `Topic ${i + 1}: ${t.label}`,
    detail: topicContent(t.id)?.pedagogy[0]?.detail ?? `${t.hours}h — open the Topic Dashboard and follow its staged flow.`,
  }));

  return (
    <div className="pb-8">
      {/* ---------- header ---------- */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button onClick={() => openCluster(block.cluster)} className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3 w-3" /> back to cluster
        </button>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold tabular-nums text-muted-foreground">block {blockIdx + 1}/{siblings.length}</span>
          {prevBlock ? (
            <Button variant="outline" size="sm" onClick={() => openBlock(prevBlock.id)} className="h-7 gap-1 px-2 text-[10.5px] font-bold" aria-label={`Previous block: ${prevBlock.label}`}>
              <ArrowLeft className="h-3 w-3" /> <span className="max-w-28 truncate sm:max-w-none">{prevBlock.label}</span>
            </Button>
          ) : null}
          {nextBlock ? (
            <Button variant="outline" size="sm" onClick={() => openBlock(nextBlock.id)} className="h-7 gap-1 px-2 text-[10.5px] font-bold" aria-label={`Next block: ${nextBlock.label}`}>
              <span className="max-w-28 truncate sm:max-w-none">{nextBlock.label}</span> <ArrowRight className="h-3 w-3" />
            </Button>
          ) : null}
        </div>
      </div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[10.5px] font-black uppercase tracking-widest text-primary">{block.sectionLabel}</div>
          <h1 className="text-xl font-black tracking-tight sm:text-2xl">{block.label}</h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <Badge variant="outline">~{block.pyqCount} PYQs</Badge>
            <Badge variant="outline">{block.marksBand} marks/yr</Badge>
            <Badge variant="outline" className={block.frequency === "high" ? "border-rose-500/50 text-rose-700 dark:text-rose-300" : ""}>{block.frequency} frequency</Badge>
            <Badge variant="outline">{block.difficulty}</Badge>
            <Badge variant="outline">{block.dayRange}</Badge>
          </div>
        </div>
        {nextTopic ? (
          <Button onClick={() => openTopic(nextTopic.id)} className="font-bold">
            {doneCount === 0 ? "Start" : "Continue"}: {nextTopic.label} <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Badge className="bg-emerald-600 text-white">Block complete</Badge>
        )}
      </div>

      {/* ---------- strategy ---------- */}
      {block.strategy ? (
        <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <Lightbulb className="h-3.5 w-3.5" /> Block strategy
          </div>
          <p className="text-[13px] leading-relaxed">{block.strategy}</p>
        </div>
      ) : null}

      {/* ---------- tracker ---------- */}
      <div className="mt-4 rounded-xl border border-border bg-card p-4">
        <div className="mb-1.5 flex items-center justify-between text-[12px]">
          <span className="font-bold">Block tracker</span>
          <span className="font-mono text-muted-foreground">
            {doneCount}/{topics.length} topics done · {activeCount} active · {pct}%
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          <Stat n={topics.length} label="topics" />
          <Stat n={`${stats.hours}h`} label="study time" />
          <Stat n={stats.questions.total} label="questions" />
          <Stat n={stats.formulas} label="formulas" />
          <Stat n={stats.flowcharts} label="flowcharts" />
          <Stat n={stats.tests} label="topic tests" />
        </div>
      </div>

      {/* ---------- topic board ---------- */}
      <h2 className="mb-2 mt-6 flex items-center gap-2 text-[13px] font-black uppercase tracking-wider">
        <Layers className="h-4 w-4 text-primary" /> Topic board — study in this order
      </h2>
      <div className="grid gap-3 md:grid-cols-2">
        {topics.map((t, i) => {
          const prog = progressMap[t.id];
          const stage = prog?.stage ?? -1;
          const done = stage >= 6;
          const started = stage >= 0 && !done;
          const tc = topicContent(t.id);
          const qn = tc ? tc.questions.length : null;
          return (
            <div
              key={t.id}
              className={cn(
                "group rounded-xl border p-4 transition-colors",
                done ? "border-emerald-600/40 bg-emerald-500/5" : started ? "border-primary/50 bg-primary/5" : "border-border bg-card hover:border-primary/40"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-2.5">
                  <span className={cn(
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-black",
                    done ? "bg-emerald-600 text-white" : started ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}>
                    {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-bold">{t.label}</div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1 text-[10.5px] text-muted-foreground">
                      <span>{t.hours}h</span>
                      {tc ? (
                        <>
                          <span>·</span><span>{qn}Q</span>
                          <span>·</span><span>{tc.practiceSets.length} sets</span>
                          <span>·</span><span>test {tc.test.minutes}m</span>
                        </>
                      ) : (
                        <>
                          <span>·</span><span className="italic">registered</span>
                        </>
                      )}
                      {tc?.priority === "core" ? <Badge className="h-4 bg-primary px-1.5 text-[8px] text-primary-foreground">CORE</Badge> : null}
                      {t.useByDay ? <Badge variant="outline" className="h-4 px-1.5 text-[8px]">by D{t.useByDay}</Badge> : null}
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={done ? "outline" : started ? "default" : "secondary"}
                  onClick={() => openTopic(t.id)}
                  className="shrink-0"
                >
                  {done ? "Revisit" : started ? `Stage ${(stage + 1)}/6` : <><PlayCircle className="h-3.5 w-3.5" /> Open</>}
                </Button>
              </div>

              {tc ? (
                <div className="mt-2 flex flex-wrap gap-1">
                  {tc.subtopics.slice(0, 4).map((s) => (
                    <span key={s.id} className="rounded-full bg-muted px-2 py-0.5 text-[9.5px] font-semibold text-muted-foreground">
                      {s.label}
                    </span>
                  ))}
                  {tc.subtopics.length > 4 ? (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[9.5px] font-semibold text-muted-foreground">
                      +{tc.subtopics.length - 4}
                    </span>
                  ) : null}
                </div>
              ) : null}

              {started ? (
                <div className="mt-2">
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${((stage + 1) / 7) * 100}%` }} />
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* ---------- block-level learning objectives ---------- */}
      {authoredLOs.length > 0 ? (
        <>
          <h2 className="mb-2 mt-6 flex items-center gap-2 text-[13px] font-black uppercase tracking-wider">
            <Target className="h-4 w-4 text-primary" /> Block learning objectives
            <Badge variant="secondary" className="ml-1 h-4 px-1.5 text-[9px]">{authoredLOs.length} outcomes</Badge>
          </h2>
          <ol className="space-y-1.5">
            {authoredLOs.map((o, i) => (
              <li key={i} className="flex items-start gap-2 rounded-lg border border-primary/20 bg-primary/5 p-2.5 text-[12.5px] leading-relaxed">
                <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[9px] font-black text-primary">{i + 1}</span>
                {o}
              </li>
            ))}
          </ol>
        </>
      ) : null}

      {/* ---------- topic objectives at a glance (aggregated fallback) ---------- */}
      {blockLOs.length > 0 ? (
        <>
          <h2 className={cn("mb-2 mt-6 flex items-center gap-2 text-[13px] font-black uppercase tracking-wider", authoredLOs.length > 0 && "text-muted-foreground")}>
            <ListChecks className="h-4 w-4 text-primary" /> {authoredLOs.length > 0 ? "Topic objectives — at a glance" : "Block learning objectives"}
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {blockLOs.map(({ topic, o }, i) => (
              <div key={i} className="rounded-lg border border-border bg-card p-3 text-[12.5px] leading-relaxed">
                <span className="mb-0.5 block text-[9.5px] font-black uppercase tracking-wider text-primary">{topic}</span>
                {o}
              </div>
            ))}
          </div>
        </>
      ) : null}

      {/* ---------- block-level pedagogy ---------- */}
      {blockPedagogy.length > 0 ? (
        <>
          <h2 className="mb-2 mt-6 flex items-center gap-2 text-[13px] font-black uppercase tracking-wider">
            <ListChecks className="h-4 w-4 text-primary" /> Block pedagogy
          </h2>
          <ol className="space-y-2">
            {blockPedagogy.map((p) => (
              <li key={p.n} className="rounded-lg border border-border bg-card p-3">
                <div className="flex items-center gap-2 text-[12.5px] font-bold">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-[10px] font-black text-primary-foreground">{p.n}</span>
                  {p.title}
                </div>
                <p className="mt-1 pl-7 text-[12px] leading-relaxed text-muted-foreground">{p.detail}</p>
              </li>
            ))}
          </ol>
        </>
      ) : null}

      {/* ---------- block-level traps ---------- */}
      {blockTraps.length > 0 ? (
        <>
          <h2 className="mb-2 mt-6 flex items-center gap-2 text-[13px] font-black uppercase tracking-wider">
            <AlertTriangle className="h-4 w-4 text-rose-600" /> Traps across this block
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {blockTraps.map(({ topic, tr }, i) => (
              <div key={i} className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-3">
                <span className="mb-0.5 block text-[9.5px] font-black uppercase tracking-wider text-rose-600">{topic}</span>
                <div className="text-[12px] font-bold">{tr.text}</div>
                <div className="mt-0.5 text-[11.5px] text-muted-foreground">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">Fix: </span>{tr.fix}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {/* ---------- content inventory (counts only) ---------- */}
      <h2 className="mb-2 mt-6 flex items-center gap-2 text-[13px] font-black uppercase tracking-wider">
        <FlaskConical className="h-4 w-4 text-primary" /> Content inventory — how much is inside the topics
      </h2>
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="border-b border-border bg-secondary/50 text-left text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-2 font-black">Topic</th>
              <th className="px-2 py-2 text-center font-black">PYQ</th>
              <th className="px-2 py-2 text-center font-black">NYQ</th>
              <th className="px-2 py-2 text-center font-black">Pract</th>
              <th className="px-2 py-2 text-center font-black">Theory</th>
              <th className="px-2 py-2 text-center font-black">Num</th>
              <th className="px-2 py-2 text-center font-black">Formulas</th>
              <th className="hidden px-2 py-2 text-center font-black sm:table-cell">Traps</th>
              <th className="px-2 py-2 text-center font-black">Status</th>
            </tr>
          </thead>
          <tbody>
            {topics.map((t) => {
              const tc = topicContent(t.id);
              const kinds = tc ? {
                pyq: tc.questions.filter((q) => q.kind === "pyq").length,
                nyq: tc.questions.filter((q) => q.kind === "nyq").length,
                practice: tc.questions.filter((q) => q.kind === "practice").length,
                theory: tc.questions.filter((q) => q.kind === "theory").length,
                numerical: tc.questions.filter((q) => q.kind === "numerical").length,
              } : null;
              const prog = progressMap[t.id];
              return (
                <tr key={t.id} className="border-b border-border last:border-0 hover:bg-accent/40">
                  <td className="px-3 py-2">
                    <button onClick={() => openTopic(t.id)} className="font-semibold hover:text-primary">{t.label}</button>
                  </td>
                  {["pyq", "nyq", "practice", "theory", "numerical"].map((k) => (
                    <td key={k} className="px-2 py-2 text-center font-mono tabular-nums text-muted-foreground">{kinds ? kinds[k as keyof typeof kinds] : "—"}</td>
                  ))}
                  <td className="px-2 py-2 text-center font-mono tabular-nums text-muted-foreground">{tc ? tc.formulas.length : "—"}</td>
                  <td className="hidden px-2 py-2 text-center font-mono tabular-nums text-muted-foreground sm:table-cell">{tc ? tc.traps.length : "—"}</td>
                  <td className="px-2 py-2 text-center">
                    {prog?.stage >= 6 ? (
                      <CheckCircle2 className="mx-auto h-4 w-4 text-emerald-600" />
                    ) : (prog?.stage ?? -1) >= 0 ? (
                      <span className="text-[10px] font-bold text-primary">S{prog!.stage}</span>
                    ) : (
                      <span className="text-[10px] text-muted-foreground">todo</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 text-center">
        <button onClick={() => setView("journey")} className="text-[11px] text-muted-foreground hover:text-foreground">
          full syllabus map
        </button>
      </div>
    </div>
  );
}
