"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · TOPIC-LEVEL BLOCK MATRIX view
// ------------------------------------------------------------
// The 45-item cluster matrix said "Fluid mechanics". This view
// breaks every subject down to the QUESTION-level topics the
// 6 ES papers actually ask — laminar flow, turbulent flow, OCF,
// buoyancy, Bernoulli, BOD dilution, ASP, NAAQS, dB math …
// Evidence base: the 6 shared ES papers (2021–2026) ONLY.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { XCircle } from "lucide-react";
import {
  BLOCK_MATRIX,
  BLOCK_MATRIX_TOTALS,
  type RattaBlock,
  type RattaBlockItem,
} from "@/lib/data/ratta-block-matrix";
import {
  RATTA_QUADRANTS,
  RATTA_VERDICT_META,
  quadrantOf,
  type RattaVerdict,
} from "@/lib/data/ratta-strategy";

type VerdictFilter = RattaVerdict | "all";
type BlockFilter = string; // block id | "all"

export function RattaBlockMatrix() {
  const [verdictFilter, setVerdictFilter] = React.useState<VerdictFilter>("all");
  const [blockFilter, setBlockFilter] = React.useState<BlockFilter>("all");

  const blocks = React.useMemo(() => {
    let list = BLOCK_MATRIX;
    if (blockFilter !== "all") list = list.filter((b) => b.id === blockFilter);
    if (verdictFilter === "all") return list;
    // keep only blocks that still have matching items
    return list
      .map((b) => ({ ...b, items: b.items.filter((i) => i.verdict === verdictFilter) }))
      .filter((b) => b.items.length > 0);
  }, [blockFilter, verdictFilter]);

  const flatItems = React.useMemo(() => {
    const out: { item: RattaBlockItem; block: RattaBlock }[] = [];
    for (const b of BLOCK_MATRIX) for (const item of b.items) out.push({ item, block: b });
    return out;
  }, []);

  const filteredFlat = React.useMemo(
    () =>
      flatItems.filter(
        ({ item, block }) =>
          (verdictFilter === "all" || item.verdict === verdictFilter) &&
          (blockFilter === "all" || block.id === blockFilter)
      ),
    [flatItems, verdictFilter, blockFilter]
  );

  return (
    <section aria-label="Topic-level block matrix" className="space-y-5">
      {/* header */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Topic-level Block Matrix</CardTitle>
          <CardDescription>
            every subject split into the question-level topics the papers actually ask —
            not &quot;Fluid mechanics&quot; but laminar · turbulent · OCF · buoyancy · Bernoulli.
            Evidence: the 6 shared ES papers (2021–2026) only — no CE, no other branches.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* verdict filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-bold">Verdicts</span>
            {(Object.keys(RATTA_VERDICT_META) as RattaVerdict[]).map((v) => {
              const meta = RATTA_VERDICT_META[v];
              const active = verdictFilter === v;
              return (
                <button
                  key={v}
                  onClick={() => setVerdictFilter(active ? "all" : v)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-transform hover:scale-[1.03]",
                    meta.chipCls,
                    active && "ring-2 ring-offset-1 ring-offset-background ring-foreground/40"
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", meta.dotCls)} />
                  {meta.label}
                </button>
              );
            })}
            <button
              onClick={() => setVerdictFilter("all")}
              className={cn(
                "rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:bg-accent",
                verdictFilter === "all" && "bg-accent text-foreground"
              )}
            >
              ALL ({BLOCK_MATRIX_TOTALS.topics} topics)
            </button>
          </div>

          {/* block filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-bold">Blocks</span>
            <button
              onClick={() => setBlockFilter("all")}
              className={cn(
                "rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:bg-accent",
                blockFilter === "all" && "bg-accent text-foreground"
              )}
            >
              All subjects
            </button>
            {BLOCK_MATRIX.map((b) => {
              const active = blockFilter === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => setBlockFilter(active ? "all" : b.id)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:bg-accent",
                    active && "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                  )}
                >
                  {b.code} · {b.name}
                  <span className="ml-1.5 text-[9.5px] opacity-70">{b.items.length}t</span>
                </button>
              );
            })}
          </div>

          {/* quadrant legend */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
            {(Object.keys(RATTA_QUADRANTS) as (keyof typeof RATTA_QUADRANTS)[]).map((q) => (
              <span key={q} className="inline-flex items-center gap-1.5">
                <span className={cn("inline-block h-2.5 w-2.5 rounded-[3px] border", RATTA_QUADRANTS[q].cellCls)} />
                <span className="font-semibold text-foreground">{RATTA_QUADRANTS[q].label}</span>
                {" · "}
                {RATTA_QUADRANTS[q].action}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* block cards with mini grids */}
      <div className="space-y-4">
        {blocks.map((b) => (
          <BlockCard key={b.id} block={b} />
        ))}
      </div>

      {/* full topic ledger */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            Topic ledger · {filteredFlat.length} topics
            {verdictFilter !== "all" ? ` · ${RATTA_VERDICT_META[verdictFilter].label}` : ""}
          </CardTitle>
          <CardDescription>every topic, sorted by importance then difficulty (payoff order)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-96 overflow-y-auto scroll-pretty">
            <table className="w-full min-w-[560px] text-[12px]">
              <thead className="sticky top-0 bg-background">
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">Topic</th>
                  <th className="py-2 pr-2 font-semibold">Block</th>
                  <th className="py-2 pr-2 font-semibold">D</th>
                  <th className="py-2 pr-2 font-semibold">I</th>
                  <th className="py-2 pr-2 font-semibold">Verdict</th>
                  <th className="py-2 pr-2 font-semibold">Marks</th>
                  <th className="py-2 font-semibold">Hours</th>
                </tr>
              </thead>
              <tbody>
                {[...filteredFlat]
                  .sort((a, b) => b.item.i - a.item.i || a.item.d - b.item.d)
                  .map(({ item, block }) => {
                    const meta = RATTA_VERDICT_META[item.verdict];
                    return (
                      <tr key={item.id} className="border-b border-border/50 last:border-0 hover:bg-accent/40">
                        <td className="py-2 pr-3 font-medium">{item.topic}</td>
                        <td className="py-2 pr-2 text-muted-foreground">{block.code}</td>
                        <td className="py-2 pr-2 font-mono">{item.d}</td>
                        <td className="py-2 pr-2 font-mono font-bold">{item.i}</td>
                        <td className="py-2 pr-2">
                          <Badge variant="outline" className={cn("text-[10px]", meta.chipCls)}>
                            {item.verdict === "skip" ? <XCircle className="mr-1 h-3 w-3" /> : null}
                            {meta.label}
                          </Badge>
                        </td>
                        <td className="py-2 pr-2 text-muted-foreground">~{item.marks}</td>
                        <td className="py-2 text-muted-foreground">{item.hours}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

// ---------------- one subject block ----------------

function BlockCard({ block }: { block: RattaBlock }) {
  const importanceRows = [5, 4, 3, 2, 1];
  const difficultyCols = [1, 2, 3, 4, 5];

  const byCell = React.useMemo(() => {
    const map = new Map<string, RattaBlockItem[]>();
    for (const m of block.items) {
      const k = `${m.d}-${m.i}`;
      const arr = map.get(k);
      if (arr) arr.push(m);
      else map.set(k, [m]);
    }
    return map;
  }, [block.items]);

  const quadMix = React.useMemo(() => {
    const counts = { goldmine: 0, premium: 0, filler: 0, trap: 0 } as Record<string, number>;
    for (const m of block.items) counts[quadrantOf(m)]++;
    return counts;
  }, [block.items]);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <CardTitle className="flex items-baseline gap-2 text-[15px]">
            <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 font-mono text-[11px] font-black text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              {block.code}
            </span>
            {block.name}
          </CardTitle>
          <span className="flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
            <Badge variant="outline" className="text-[9px]">{block.marksBand} marks</Badge>
            <Badge variant="outline" className="text-[9px]">{block.items.length} topics</Badge>
            <span className="hidden gap-1 sm:inline-flex">
              {(["goldmine", "premium", "trap"] as const).map((q) =>
                quadMix[q] > 0 ? (
                  <Badge key={q} variant="outline" className={cn("text-[8.5px]", RATTA_QUADRANTS[q].cellCls)}>
                    {quadMix[q]} {RATTA_QUADRANTS[q].label.toLowerCase()}
                  </Badge>
                ) : null
              )}
            </span>
          </span>
        </div>
        <CardDescription>
          {block.section} · {block.note}
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="min-w-[600px]">
          <div className="mb-1 flex items-center justify-end pr-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            difficulty → 1 (trivial) · 5 (brutal)
          </div>
          {importanceRows.map((i) => (
            <div key={i} className="flex items-stretch">
              <div className="flex w-16 shrink-0 items-center justify-end pr-2 text-right">
                <span
                  className={cn(
                    "text-[11px] font-bold",
                    i >= 4 ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground/70"
                  )}
                >
                  I{i}
                </span>
              </div>
              {difficultyCols.map((d) => {
                const items = byCell.get(`${d}-${i}`) ?? [];
                const quad = quadrantOf({ d, i });
                const qMeta = RATTA_QUADRANTS[quad];
                return (
                  <div
                    key={`${d}-${i}`}
                    className={cn(
                      "m-0.5 flex min-h-[52px] w-[calc((100%-4rem)/5)] flex-col gap-1 rounded-md border p-1",
                      qMeta.cellCls
                    )}
                  >
                    {items.map((m) => {
                      const meta = RATTA_VERDICT_META[m.verdict];
                      return (
                        <span
                          key={m.id}
                          title={`${m.topic} · D${m.d} × I${m.i} · ~${m.marks} marks · ${m.hours}`}
                          className={cn(
                            "truncate rounded px-1.5 py-0.5 text-[9.5px] font-semibold leading-tight",
                            meta.chipCls
                          )}
                        >
                          {m.topic}
                        </span>
                      );
                    })}
                    {items.length === 0 ? (
                      <span className="my-auto text-center text-[9px] text-muted-foreground/50">·</span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
