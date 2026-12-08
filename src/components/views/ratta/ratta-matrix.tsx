"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · D×I MATRIX view
// (ported from the old 4-tab app — verdict filter, quadrant
// stats, the 5×5 grid and the topic ledger, unchanged)
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  RATTA_MATRIX,
  RATTA_QUADRANTS,
  RATTA_VERDICT_META,
  RATTA_TOTALS,
  quadrantOf,
  type RattaVerdict,
  type RattaMatrixItem,
} from "@/lib/data/ratta-strategy";
import { XCircle, ArrowRight } from "lucide-react";

export function RattaMatrix({ onNavigate }: { onNavigate?: (v: "blockmatrix") => void }) {
  const [verdictFilter, setVerdictFilter] = React.useState<RattaVerdict | "all">("all");

  const filtered = React.useMemo(
    () => (verdictFilter === "all" ? RATTA_MATRIX : RATTA_MATRIX.filter((m) => m.verdict === verdictFilter)),
    [verdictFilter]
  );

  // grid cells: d (columns 1..5) × i (rows 5..1)
  const byCell = React.useMemo(() => {
    const map = new Map<string, RattaMatrixItem[]>();
    for (const m of filtered) {
      const k = `${m.d}-${m.i}`;
      const arr = map.get(k);
      if (arr) arr.push(m);
      else map.set(k, [m]);
    }
    return map;
  }, [filtered]);

  const importanceRows = [5, 4, 3, 2, 1];
  const difficultyCols = [1, 2, 3, 4, 5];

  return (
    <section aria-label="Difficulty × importance matrix" className="space-y-5">
      {/* cross-link to the topic-level block matrix */}
      {onNavigate ? (
        <div className="flex justify-end">
          <button
            onClick={() => onNavigate("blockmatrix")}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 transition-all hover:-translate-y-0.5 hover:shadow-sm dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            topic-level split → Block Matrix
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}
      {/* legend */}
      <Card>
        <CardContent className="space-y-3 p-4">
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
              ALL ({RATTA_MATRIX.length})
            </button>
          </div>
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

      {/* quadrant summary */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <QuadrantStat q="goldmine" count={RATTA_TOTALS.goldmines} />
        <QuadrantStat q="premium" count={RATTA_TOTALS.premium} />
        <QuadrantStat q="trap" count={RATTA_TOTALS.traps} />
        <QuadrantStat q="filler" count={RATTA_MATRIX.filter((m) => quadrantOf(m) === "filler").length} />
      </div>

      {/* the 5×5 grid */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Difficulty × Importance grid</CardTitle>
          <CardDescription>
            columns = difficulty 1–5 (memory/skill cost) · rows = importance 5–1 (expected marks) ·
            click a chip to see its details in the table below
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="min-w-[620px]">
            {/* x axis label */}
            <div className="mb-1 flex items-center justify-end pr-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              difficulty → 1 (trivial) · 5 (brutal)
            </div>
            {importanceRows.map((i) => (
              <div key={i} className="flex items-stretch">
                {/* y axis label */}
                <div className="flex w-20 shrink-0 items-center justify-end pr-2 text-right">
                  <span
                    className={cn(
                      "text-[11px] font-bold",
                      i >= 4 ? "text-emerald-600 dark:text-emerald-400" : i === 3 ? "text-muted-foreground" : "text-muted-foreground/70"
                    )}
                  >
                    I{i}{i === 5 ? " · must-do" : i === 1 ? " · barely" : ""}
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
                        "m-0.5 flex min-h-[64px] w-[calc((100%-5rem)/5)] flex-col gap-1 rounded-md border p-1",
                        qMeta.cellCls
                      )}
                    >
                      {items.map((m) => {
                        const meta = RATTA_VERDICT_META[m.verdict];
                        return (
                          <span
                            key={m.id}
                            title={`${m.topic} · cluster ${m.cluster} · D${m.d} × I${m.i} · ~${m.marks} marks · ${m.hours}`}
                            className={cn(
                              "truncate rounded px-1.5 py-0.5 text-[10px] font-semibold leading-tight",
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
            {/* axis footer */}
            <div className="mt-1 pl-20 text-[10px] text-muted-foreground">
              D1 trivial → D5 brutal · verbatim memory cost / skill reps required
            </div>
          </div>
        </CardContent>
      </Card>

      {/* detail table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            Topic ledger {verdictFilter !== "all" ? `· ${RATTA_VERDICT_META[verdictFilter].label}` : "· all verdicts"}
          </CardTitle>
          <CardDescription>sorted by importance, then difficulty (descending payoff)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[420px] overflow-y-auto scroll-pretty">
            <table className="w-full min-w-[560px] text-[12px]">
              <thead className="sticky top-0 bg-background">
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">Topic</th>
                  <th className="py-2 pr-2 font-semibold">Cluster</th>
                  <th className="py-2 pr-2 font-semibold">D</th>
                  <th className="py-2 pr-2 font-semibold">I</th>
                  <th className="py-2 pr-2 font-semibold">Verdict</th>
                  <th className="py-2 pr-2 font-semibold">Marks</th>
                  <th className="py-2 font-semibold">Hours</th>
                </tr>
              </thead>
              <tbody>
                {[...filtered]
                  .sort((a, b) => b.i - a.i || a.d - b.d)
                  .map((m) => {
                    const meta = RATTA_VERDICT_META[m.verdict];
                    return (
                      <tr key={m.id} className="border-b border-border/50 last:border-0 hover:bg-accent/40">
                        <td className="py-2 pr-3 font-medium">{m.topic}</td>
                        <td className="py-2 pr-2 text-muted-foreground">{m.cluster}</td>
                        <td className="py-2 pr-2 font-mono">{m.d}</td>
                        <td className="py-2 pr-2 font-mono font-bold">{m.i}</td>
                        <td className="py-2 pr-2">
                          <Badge variant="outline" className={cn("text-[10px]", meta.chipCls)}>
                            {m.verdict === "skip" ? <XCircle className="mr-1 h-3 w-3" /> : null}
                            {meta.label}
                          </Badge>
                        </td>
                        <td className="py-2 pr-2 text-muted-foreground">~{m.marks}</td>
                        <td className="py-2 text-muted-foreground">{m.hours}</td>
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

function QuadrantStat({ q, count }: { q: keyof typeof RATTA_QUADRANTS; count: number }) {
  const meta = RATTA_QUADRANTS[q];
  return (
    <div className={cn("rounded-lg border p-3", meta.cellCls)}>
      <div className="flex items-baseline justify-between">
        <span className="text-[11px] font-bold tracking-wide">{meta.label}</span>
        <span className="text-lg font-black">{count}</span>
      </div>
      <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{meta.action}</p>
    </div>
  );
}
