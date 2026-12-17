"use client";

// ============================================================
// GATE ES 2027 · SMART STUDY · ANALYTICS HUB
// ------------------------------------------------------------
// Three tabs, one view (id: "analytics"):
//   · Papers    — 6-paper evidence (the existing deep view)
//   · Progress  — the analytics ladder from live session data
//   · Optimizer — the least-effort / max-marks combination
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileSpreadsheet, CheckCircle2, XCircle, Crosshair, BarChart3 } from "lucide-react";
import {
  SMART_PAPERS,
  SECTION_AVG,
  SECTION_KEYS,
  SECTION_META,
  SMART_TARGET,
  SMART_TOPIC_HITS,
  type SectionKey,
} from "@/lib/data/smart-study";
import { SmartDeepAnalytics } from "./smart-deep-analytics";
import { SmartOptimizer } from "./smart-optimizer-view";
import type { RattaView } from "./ratta-nav";

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const MAX_SEC_MARK = 20; // cell shading scale

function heatCls(v: number): string {
  if (v >= 15) return "bg-rose-100 dark:bg-rose-950/50 font-bold";
  if (v >= 11) return "bg-amber-100 dark:bg-amber-950/40 font-semibold";
  if (v >= 7) return "bg-emerald-100 dark:bg-emerald-950/40";
  if (v > 0) return "bg-muted";
  return "";
}

export function SmartAnalytics({ onNavigate }: { onNavigate?: (v: RattaView) => void }) {
  const [tab, setTab] = React.useState<string>("papers");
  return (
    <section aria-label="Smart Study analytics hub" className="space-y-4">
      <Tabs value={tab} onValueChange={setTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 sm:w-auto sm:grid-cols-3">
          <TabsTrigger value="papers" className="gap-1.5 text-[11.5px]">
            <FileSpreadsheet className="h-3.5 w-3.5" /> Papers
          </TabsTrigger>
          <TabsTrigger value="progress" className="gap-1.5 text-[11.5px]">
            <BarChart3 className="h-3.5 w-3.5" /> Progress
          </TabsTrigger>
          <TabsTrigger value="optimizer" className="gap-1.5 text-[11.5px]">
            <Crosshair className="h-3.5 w-3.5" /> Optimizer
          </TabsTrigger>
        </TabsList>
        <TabsContent value="papers">
          <PapersTab />
        </TabsContent>
        <TabsContent value="progress">
          <SmartDeepAnalytics onNavigate={onNavigate} />
        </TabsContent>
        <TabsContent value="optimizer">
          <SmartOptimizer onNavigate={onNavigate} />
        </TabsContent>
      </Tabs>
    </section>
  );
}

// ---------------- tab 1 · the 6-paper evidence ----------------

function PapersTab() {
  const [onlySet, setOnlySet] = React.useState(false);
  const hits = React.useMemo(
    () => (onlySet ? SMART_TOPIC_HITS.filter((h) => h.inSet) : SMART_TOPIC_HITS),
    [onlySet]
  );
  const coveredCount = SMART_TOPIC_HITS.filter((h) => h.inSet).length;

  return (
    <section aria-label="Deep analytics — the 6 GATE ES papers" className="space-y-5">
      {/* target hero */}
      <Card className="border-emerald-200/70 dark:border-emerald-900/60">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
              <FileSpreadsheet className="h-3 w-3" /> 6-paper evidence
            </Badge>
            <Badge variant="outline" className="text-[10px] text-muted-foreground">
              GATE ES 2021–2026 · shared papers only
            </Badge>
          </div>
          <CardTitle className="text-base">The 60+ math, straight from the papers</CardTitle>
          <CardDescription className="text-[13px] leading-relaxed">
            GA 15 + Maths 13 = 28 available, full practice → <b>{SMART_TARGET.gaMaths.expect}/28</b>.
            Sections 2–9 smart set (≈25 chapters, all rote or 1–2-formula numericals) →{" "}
            <b>{SMART_TARGET.envSet.expect}</b> of the 72 env marks. Total ={" "}
            <b>{SMART_TARGET.total}</b> — above the cutoff band ({SMART_TARGET.cutoffBand}) with margin.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                GA + Maths (full)
              </div>
              <div className="mt-1 text-xl font-black">
                {SMART_TARGET.gaMaths.expect}
                <span className="text-sm font-normal text-muted-foreground"> / {SMART_TARGET.gaMaths.available}</span>
              </div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">
                {SMART_TARGET.gaMaths.why}
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/60 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/25">
              <div className="text-[10px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
                Sec 2–9 smart set
              </div>
              <div className="mt-1 text-xl font-black">
                {SMART_TARGET.envSet.expect}
                <span className="text-sm font-normal text-muted-foreground"> / {SMART_TARGET.envSet.available}</span>
              </div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">
                {SMART_TARGET.envSet.why}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                final target
              </div>
              <div className="mt-1 text-xl font-black text-emerald-600 dark:text-emerald-400">
                {SMART_TARGET.total}
              </div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">
                cutoff band {SMART_TARGET.cutoffBand} — cleared with margin.
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {SMART_TARGET.rules.map((r) => (
              <span
                key={r}
                className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[10px] font-semibold text-muted-foreground"
              >
                {r}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* year-by-year section marks heat table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Section marks, paper by paper</CardTitle>
          <CardDescription>
            calibrated to the 6 shared papers (rounded) — the weightage the smart set is built on
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-[12px]">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Section</th>
                {YEARS.map((y) => (
                  <th key={y} className="py-2 pr-2 text-center font-semibold">{y}</th>
                ))}
                <th className="py-2 text-center font-semibold">avg</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-2 pr-3 font-medium">GA (fixed)</td>
                {YEARS.map((y) => (
                  <td key={y} className="py-2 pr-2 text-center text-muted-foreground">15</td>
                ))}
                <td className="py-2 text-center font-mono font-bold text-muted-foreground">15.0</td>
              </tr>
              {SECTION_KEYS.map((k) => (
                <tr key={k} className="border-b border-border/50 last:border-0">
                  <td className="py-2 pr-3 font-medium">{SECTION_META[k]}</td>
                  {SMART_PAPERS.map((p) => (
                    <td key={p.year} className={cn("py-2 pr-2 text-center", heatCls(p[k]))}>
                      {p[k]}
                    </td>
                  ))}
                  <td className="py-2 text-center font-mono font-bold">{SECTION_AVG[k]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-rose-100 dark:bg-rose-950" /> ≥ 15 marks
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-amber-100 dark:bg-amber-950" /> 11–14
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-emerald-100 dark:bg-emerald-950" /> 7–10
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-muted" /> ≤ 6
            </span>
          </div>
        </CardContent>
      </Card>

      {/* per-paper notes */}
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {SMART_PAPERS.map((p) => (
          <Card key={p.year} className="transition-all hover:-translate-y-0.5 hover:shadow-md">
            <CardHeader className="pb-2">
              <div className="flex items-baseline justify-between">
                <CardTitle className="text-[15px] font-black">ES {p.year}</CardTitle>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[9px]",
                    p.year === 2026
                      ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                      : "text-muted-foreground"
                  )}
                >
                  {p.year === 2026 ? "2027 predictor" : "pattern anchor"}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="text-[9px]">S1 {p.s1}</Badge>
                <Badge variant="outline" className="text-[9px]">S2 {p.s2}</Badge>
                <Badge variant="outline" className="text-[9px]">S3 {p.s3}</Badge>
                <Badge variant="outline" className="text-[9px]">S4 {p.s4}</Badge>
                <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-[9px] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                  S5 {p.s5}
                </Badge>
                <Badge variant="outline" className="text-[9px]">S6 {p.s6}</Badge>
                <Badge variant="outline" className="text-[9px]">S7 {p.s7}</Badge>
                <Badge variant="outline" className="text-[9px]">S8 {p.s8}</Badge>
                <Badge variant="outline" className="text-[9px]">S9 {p.s9}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-[11.5px] leading-relaxed text-muted-foreground">{p.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* topic hit list */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base">Topic hit-list — what the 6 papers actually repeat</CardTitle>
            <button
              onClick={() => setOnlySet((v) => !v)}
              className={cn(
                "rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:bg-accent",
                onlySet && "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
              )}
            >
              {onlySet ? "in smart set only" : "show all topics"}
            </button>
          </div>
          <CardDescription>
            frequency across the 6 papers · {coveredCount}/{SMART_TOPIC_HITS.length} hits are covered by the smart
            set — the uncovered ones are deliberately skipped (low payoff per hour)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[420px] overflow-y-auto scroll-pretty">
            <table className="w-full min-w-[620px] text-[12px]">
              <thead className="sticky top-0 bg-background">
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">Topic</th>
                  <th className="py-2 pr-2 font-semibold">Sec</th>
                  <th className="py-2 pr-2 font-semibold">Papers</th>
                  <th className="py-2 pr-2 font-semibold">Marks</th>
                  <th className="py-2 font-semibold">Smart set</th>
                </tr>
              </thead>
              <tbody>
                {[...hits]
                  .sort((a, b) => b.years.length - a.years.length)
                  .map((h) => (
                    <tr key={h.id} className="border-b border-border/50 last:border-0 hover:bg-accent/40">
                      <td className="py-2 pr-3 font-medium">{h.topic}</td>
                      <td className="py-2 pr-2 text-muted-foreground">{SECTION_META[h.section as SectionKey].replace(/^S\d\s/, "")}</td>
                      <td className="py-2 pr-2">
                        <span className="inline-flex gap-0.5">
                          {YEARS.map((y) => (
                            <span
                              key={y}
                              title={String(y)}
                              className={cn(
                                "rounded px-1 font-mono text-[8.5px] font-bold",
                                h.years.includes(y)
                                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                                  : "bg-muted text-muted-foreground/50"
                              )}
                            >
                              {String(y).slice(2)}
                            </span>
                          ))}
                        </span>
                      </td>
                      <td className="py-2 pr-2 text-muted-foreground">~{h.marks}</td>
                      <td className="py-2">
                        {h.inSet ? (
                          <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-[9px] font-bold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                            <CheckCircle2 className="mr-1 h-3 w-3" /> in
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-[9px] text-muted-foreground">
                            <XCircle className="mr-1 h-3 w-3" /> skipped
                          </Badge>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}