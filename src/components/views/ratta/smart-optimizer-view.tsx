"use client";

// ============================================================
// GATE ES 2027 · SMART STUDY · MARKS OPTIMIZER view
// ------------------------------------------------------------
// The least-effort / max-marks combination, quantified:
//   · the combination hero (GA+Maths + core rote + plug bank)
//   · the marks-per-hour ranking of all 24 chapters
//   · the efficiency frontier (cumulative marks vs hours)
//   · per-section coverage + the refusal list
// Data: lib/data/smart-optimizer.ts (derived from the curriculum).
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Ban,
  CheckCircle2,
  Crosshair,
  Gauge,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import {
  COMBO_CORE,
  COMBO_MATH,
  COMBO_PLUG,
  COMBO_STRETCH,
  EFFICIENCY_FRONTIER,
  GA_MATHS_TRACK,
  HIT_COVERAGE,
  OPTIMIZER_CHAPTERS,
  REFUSE_LIST,
  SECTION_COVER,
  type OptimizerChapter,
} from "@/lib/data/smart-optimizer";
import { SMART_SCENARIOS, SMART_TARGET } from "@/lib/data/smart-study";
import { SMART_PLAN_META } from "@/lib/data/smart-study-plan";
import type { RattaView } from "./ratta-nav";

const TIER_CLS: Record<string, string> = {
  "core-rote": "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300",
  "plug-bank": "border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300",
  stretch: "border-border bg-muted text-muted-foreground",
};

const WEIGHT_CLS: Record<string, string> = {
  "very-high": "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300",
  high: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
  medium: "border-border bg-muted text-muted-foreground",
  low: "border-border bg-muted/60 text-muted-foreground/70",
};

function ReasoningBadge({ c }: { c: OptimizerChapter }) {
  return (
    <Badge variant="outline" className={cn("text-[9px] font-black", c.reasoning === "rote" ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300" : "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300")}>
      {c.reasoning === "rote" ? "ROTE · full" : "PLUG · 1–2 formulas"}
    </Badge>
  );
}

export function SmartOptimizer({ onNavigate }: { onNavigate?: (v: RattaView) => void }) {
  const [showStretch, setShowStretch] = React.useState(false);
  const neededHigh = COMBO_MATH.totalHigh;
  const maxCumMarks = Math.max(...EFFICIENCY_FRONTIER.map((p) => p.cumMarksHigh), 1);

  return (
    <section aria-label="Marks optimizer — least effort, max marks" className="space-y-5">
      {/* ---- the scenario ladder — what each list actually scores ---- */}
      <Card className="border-violet-200/70 dark:border-violet-900/60">
        <CardHeader className="gap-1.5 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-violet-200 bg-violet-100 text-violet-800 dark:border-violet-900 dark:bg-violet-950/60 dark:text-violet-300">
              <TrendingUp className="h-3 w-3" /> SCENARIO LADDER
            </Badge>
            <Badge variant="outline" className="text-[10.5px] text-muted-foreground">
              3 coverage levels · the honest what-if
            </Badge>
          </div>
          <CardTitle className="text-base">Lean vs smart vs widened — what does this exact list score?</CardTitle>
          <CardDescription className="text-[12.5px] leading-relaxed">
            The lean minimal list banks ~56 on a good day — under the 60 goal. The smart set sits ON the goal with no
            margin. The widened smart set is the plan: two cheapest adds in the syllabus (ionic-strength/SAR plugs ·
            population forecasting) plus the 2 h/day GA+Maths drill raising the floor to 23 — target {SMART_TARGET.total},
            so one bad exam day still lands 60+.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 lg:grid-cols-3">
            {SMART_SCENARIOS.map((s) => (
              <div
                key={s.id}
                className={cn(
                  "space-y-2 rounded-xl border p-3",
                  s.recommended
                    ? "border-emerald-300 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/25"
                    : "border-border bg-muted/30"
                )}
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {s.recommended ? (
                    <Badge className="gap-1 bg-emerald-600 text-white">
                      <CheckCircle2 className="h-3 w-3" /> THE PLAN
                    </Badge>
                  ) : null}
                  <span className="text-[12px] font-black leading-tight">{s.label}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-black tabular-nums">{s.gaMaths + s.envLow}–{s.gaMaths + s.envHigh}</span>
                  <span className="text-[10px] font-bold text-muted-foreground">expected total</span>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[9.5px]">
                  <Badge variant="outline" className="text-muted-foreground">{s.gaMaths}/28 GA+Maths</Badge>
                  <Badge variant="outline" className="text-muted-foreground">{s.envMarks} env · {s.envChapters} ch</Badge>
                  <Badge variant="outline" className="text-muted-foreground">≈{s.envHours} h env effort</Badge>
                </div>
                <div className={cn(
                  "rounded-lg border p-2 text-[11px] font-bold leading-snug",
                  s.recommended
                    ? "border-emerald-300 bg-emerald-100/70 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : s.id === "lean"
                      ? "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                      : "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
                )}>
                  {s.verdict}
                </div>
                <ul className="space-y-1">
                  {s.detail.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[10.5px] leading-relaxed text-muted-foreground">
                      <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", s.recommended ? "bg-emerald-500/80" : "bg-muted-foreground/50")} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ---- combination hero ---- */}
      <Card className="border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 to-transparent dark:border-emerald-900/60 dark:from-emerald-950/20">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-emerald-600 text-white">
              <Crosshair className="h-3 w-3" /> MARKS OPTIMIZER
            </Badge>
            <Badge variant="outline" className="text-[10.5px]">
              {COMBO_MATH.envChapters} chapters + GA+Maths · {COMBO_MATH.totalHours} h total
            </Badge>
            <Badge variant="outline" className="border-amber-200 bg-amber-50 text-[10.5px] text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
              vs ≈{COMBO_MATH.fullSyllabusHours} h full syllabus
            </Badge>
          </div>
          <CardTitle className="text-base sm:text-lg">
            The least-effort combination — controls {COMBO_MATH.envMarksLow}–{COMBO_MATH.envMarksHigh} env marks for {COMBO_MATH.envHours} h
          </CardTitle>
          <CardDescription className="text-[12.5px] leading-relaxed">
            Every rote topic covered fully · every numerical is a small 1–2 formula plug · nothing hard enters unless
            its weightage is very high · the fewest chapters that control the marks you need. Full rote capture is the
            strategy&apos;s engine: GA+Maths {GA_MATHS_TRACK.expect} + env capture {COMBO_MATH.envMarksLow}–{COMBO_MATH.envMarksHigh} = the {SMART_TARGET.total} target — 2–5 marks of buffer above the 60 goal.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">GA + Maths (full)</div>
              <div className="mt-1 text-xl font-black">
                {GA_MATHS_TRACK.expect}
                <span className="text-sm font-normal text-muted-foreground"> / {GA_MATHS_TRACK.available}</span>
              </div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">{GA_MATHS_TRACK.verdict}</p>
            </div>
            <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/60 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/25">
              <div className="text-[10px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
                Core rote · {COMBO_CORE.count} chapters
              </div>
              <div className="mt-1 text-xl font-black">
                {COMBO_CORE.marksLow}–{COMBO_CORE.marksHigh}
                <span className="text-sm font-normal text-muted-foreground"> marks/paper</span>
              </div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">
                {COMBO_CORE.hours} h — covered FULLY, never partial. The cheap-marks bank.
              </p>
            </div>
            <div className="rounded-lg border border-amber-200/70 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/25">
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-300">
                Plug bank · {COMBO_PLUG.count} chapters
              </div>
              <div className="mt-1 text-xl font-black">
                {COMBO_PLUG.marksLow}–{COMBO_PLUG.marksHigh}
                <span className="text-sm font-normal text-muted-foreground"> marks/paper</span>
              </div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">
                {COMBO_PLUG.hours} h of 1–2-formula plugs — no high-reasoning numericals, ever.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-300/70 bg-emerald-100/70 p-3 dark:border-emerald-800 dark:bg-emerald-950/40">
              <div className="text-[10px] font-black uppercase tracking-widest text-emerald-800 dark:text-emerald-300">the target</div>
              <div className="mt-1 text-xl font-black text-emerald-700 dark:text-emerald-300">
                {SMART_TARGET.total}
              </div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">
                cutoff band {COMBO_MATH.cutoffLow}–{COMBO_MATH.cutoffHigh} · controlled window {COMBO_MATH.totalLow}–{COMBO_MATH.totalHigh}
              </p>
            </div>
          </div>

          {/* the frontier strip */}
          <div className="rounded-lg border border-border bg-muted/30 p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground">
                efficiency frontier — marks banked as hours climb (greedy marks/hour order)
              </div>
              <div className="text-[10.5px] font-bold text-muted-foreground">
                {COMBO_MATH.envHours} h env + {GA_MATHS_TRACK.hours} h GA/Maths = {COMBO_MATH.totalHours} h
              </div>
            </div>
            <div className="flex items-end gap-1" aria-hidden="true">
              {EFFICIENCY_FRONTIER.map((p, i) => {
                const h = Math.max(4, Math.round((p.cumMarksHigh / maxCumMarks) * 56));
                const hot = p.cumMarksHigh >= 36;
                return (
                  <div
                    key={p.id}
                    title={`${p.code}: ${p.cumMarksHigh} marks banked @ ${p.cumHours} h`}
                    className={cn(
                      "flex-1 rounded-t transition-all",
                      hot ? "bg-emerald-500/80" : "bg-emerald-500/40"
                    )}
                    style={{ height: h }}
                  />
                );
              })}
              <div className="flex-1 rounded-t bg-amber-500/70" style={{ height: Math.round((neededHigh / maxCumMarks) * 56) + 6 }} title="GA + Maths 22 — the practice floor" />
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-[3px] bg-emerald-500/80" /> env marks banked (cumulative)</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-[3px] bg-amber-500/70" /> GA+Maths on top</span>
              <span>the curve flattens exactly where the plan stops — every chapter beyond it costs more per mark.</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ---- the ranking table ---- */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Marks-per-hour ranking — all {OPTIMIZER_CHAPTERS.length} chapters</CardTitle>
          <CardDescription>
            sorted by marks/hour · the combination is simply the top of this list — core rote + plug bank
            covers the marks you need with the fewest chapters
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[460px] overflow-y-auto scroll-pretty">
            <table className="w-full min-w-[680px] text-[12px]">
              <thead className="sticky top-0 bg-background">
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 pr-2 font-semibold">#</th>
                  <th className="py-2 pr-2 font-semibold">Chapter</th>
                  <th className="py-2 pr-2 font-semibold">Sec</th>
                  <th className="py-2 pr-2 font-semibold">Type</th>
                  <th className="py-2 pr-2 font-semibold">Weightage</th>
                  <th className="py-2 pr-2 text-right font-semibold">Marks</th>
                  <th className="py-2 pr-2 text-right font-semibold">Hours</th>
                  <th className="py-2 text-right font-semibold">M/h</th>
                </tr>
              </thead>
              <tbody>
                {OPTIMIZER_CHAPTERS.map((c, i) => {
                  const isStretch = c.tier === "stretch";
                  if (isStretch && !showStretch) return null;
                  return (
                    <tr
                      key={c.id}
                      title={c.verdict}
                      className={cn("border-b border-border/50 last:border-0 hover:bg-accent/40", isStretch && "opacity-60")}
                    >
                      <td className="py-2 pr-2 font-mono text-muted-foreground">{i + 1}</td>
                      <td className="py-2 pr-2">
                        <span className="mr-1.5 rounded bg-muted px-1 font-mono text-[9px] font-black">{c.code}</span>
                        <span className="font-medium">{c.title}</span>
                        <span className="mt-0.5 block text-[10px] leading-snug text-muted-foreground">{c.verdict}</span>
                      </td>
                      <td className="py-2 pr-2 text-muted-foreground">{c.section.replace("Sec ", "S")}</td>
                      <td className="py-2 pr-2"><ReasoningBadge c={c} /></td>
                      <td className="py-2 pr-2">
                        <Badge variant="outline" className={cn("text-[9px] font-black uppercase", WEIGHT_CLS[c.weightage])}>
                          {c.yearsSeen}/6 · {c.weightage}
                        </Badge>
                      </td>
                      <td className="py-2 pr-2 text-right font-mono">{c.marksLow}–{c.marksHigh}</td>
                      <td className="py-2 pr-2 text-right font-mono text-muted-foreground">{c.hours}</td>
                      <td className="py-2 text-right font-mono font-black text-emerald-700 dark:text-emerald-300">{c.marksPerHour}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {COMBO_STRETCH.count > 0 ? (
            <Button
              size="sm"
              variant="outline"
              className="mt-3 gap-1.5 text-[11px]"
              onClick={() => setShowStretch((v) => !v)}
            >
              {showStretch ? "hide" : "show"} {COMBO_STRETCH.count} stretch plug{COMBO_STRETCH.count === 1 ? "" : "s"} (low weightage — optional)
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {/* ---- section coverage + refuse list ---- */}
      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-1.5"><Gauge className="h-4 w-4 text-emerald-600" /> Section coverage — the needed set</CardTitle>
            <CardDescription>
              how the {COMBO_MATH.envChapters} chapters distribute across the syllabus sections (marks per paper)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {SECTION_COVER.map((s) => {
              const maxM = Math.max(...SECTION_COVER.map((x) => x.marksHigh), 1);
              return (
                <div key={s.section}>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="font-bold">{s.section} · {s.chapters} chapters · {s.hours} h</span>
                    <span className="font-mono text-muted-foreground">{s.marksLow}–{s.marksHigh} marks</span>
                  </div>
                  <Progress value={(s.marksHigh / maxM) * 100} className="h-2" aria-label={`${s.section} marks coverage`} />
                </div>
              );
            })}
            {HIT_COVERAGE.alwaysPaidCount > 0 ? (
              <div className="mt-3 rounded-lg border border-emerald-200/70 bg-emerald-50/50 p-2.5 text-[11px] leading-relaxed text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-emerald-300">
                <b>Hit-list cross-check:</b> {HIT_COVERAGE.coveredCount}/{HIT_COVERAGE.alwaysPaidCount} topics that paid in ≥5 of the 6 papers are inside the combination.
                {HIT_COVERAGE.gaps.length > 0 ? ` Gaps: ${HIT_COVERAGE.gaps.join(", ")} — deliberate refusals (payoff/hour too low).` : " No gaps — nothing that pays every year was left out."}
              </div>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-1.5"><Ban className="h-4 w-4 text-rose-600" /> The refusal list — what the optimizer refuses</CardTitle>
            <CardDescription>
              the negative space: each refusal is what makes the combination the least-effort route to 60+
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {REFUSE_LIST.map((r) => (
              <div key={r.topic} className="rounded-lg border border-border bg-muted/30 p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-bold">{r.topic}</span>
                  <Badge variant="outline" className="border-rose-200 bg-rose-50 text-[9px] font-black text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                    refuses ≈{r.cost}
                  </Badge>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{r.why}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* ---- rules + CTA ---- */}
      <Card className="border-amber-200/70 bg-amber-50/40 dark:border-amber-900/60 dark:bg-amber-950/20">
        <CardContent className="space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
              <Lightbulb className="h-3 w-3" /> THE DEAL
            </Badge>
            <span className="text-[12px] font-bold">
              {COMBO_MATH.totalHours} hours · {COMBO_MATH.envChapters} chapters + GA+Maths → controls {COMBO_MATH.envMarksLow}–{COMBO_MATH.envMarksHigh} env marks → capture {SMART_TARGET.envSet.expect} + GA/Maths 22 = {SMART_TARGET.total}
            </span>
          </div>
          <ul className="space-y-1">
            {SMART_TARGET.rules.map((r) => (
              <li key={r} className="flex gap-2 text-[12px] leading-relaxed">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <p className="text-[10.5px] leading-relaxed text-muted-foreground">
            Hours reconciliation (audit F-204): the {COMBO_MATH.totalHours} h here is pure chapter effort + the GA/Maths
            drill track; the staged plan board schedules ≈{SMART_PLAN_META.totalHours} of guided sessions — the extra is
            the re-pass days + the sectionals, sweeps and the three mocks the test phase adds on top.
          </p>
          <div className="flex flex-wrap gap-2">
            {onNavigate ? (
              <>
                <Button size="sm" className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600" onClick={() => onNavigate("smartplan")}>
                  <TrendingUp className="h-3.5 w-3.5" /> Run the plan that banks these marks
                </Button>
                <Button size="sm" variant="outline" className="gap-1.5" onClick={() => onNavigate("smartnotes")}>
                  Open Smart Notes — the selected set
                </Button>
              </>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}