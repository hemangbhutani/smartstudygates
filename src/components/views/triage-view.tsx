"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Scissors,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  CircleSlash,
  Scale,
  Link2,
  Unlink,
  Recycle,
  Target,
  Sigma,
  TriangleAlert,
  History,
  Layers,
  CircleDot,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  CUT_ITEMS,
  KEEP_FAMILIES,
  DEPS_KEEP,
  DEPS_CUT,
  SCORE_MATH,
  REALLOCATION,
  TRIAGE_RULES,
  TRIAGE_STATS,
  type CutAction,
  type CutRisk,
} from "@/lib/data/syllabus-triage";

/* ---------------------------------------------------------------- */
/* Presentation maps                                                 */
/* ---------------------------------------------------------------- */

const ACTION_META: Record<CutAction, { label: string; chip: string; icon: React.ComponentType<{ className?: string }> }> = {
  released: {
    label: "RELEASED",
    chip: "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300",
    icon: CircleSlash,
  },
  slimmed: {
    label: "SLIMMED",
    chip: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
    icon: Scissors,
  },
};

const RISK_META: Record<CutRisk, { label: string; chip: string }> = {
  zero: {
    label: "0-PYQ risk",
    chip: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
  },
  low: {
    label: "low risk",
    chip: "border-teal-300 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300",
  },
  watch: {
    label: "WATCH — fading",
    chip: "border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-800 dark:bg-orange-950/40 dark:text-orange-300",
  },
};

const FILTERS: { id: "all" | CutAction | "watch"; label: string }[] = [
  { id: "all", label: `All ${CUT_ITEMS.length}` },
  { id: "released", label: `Released ${CUT_ITEMS.filter((c) => c.action === "released").length}` },
  { id: "slimmed", label: `Slimmed ${CUT_ITEMS.filter((c) => c.action === "slimmed").length}` },
  { id: "watch", label: `Watch ${CUT_ITEMS.filter((c) => c.risk === "watch").length}` },
];

const maxYearMark = Math.max(...SCORE_MATH.clusterByYear.map((y) => y.marks));
const maxPooled = Math.max(...KEEP_FAMILIES.map((f) => f.pooled));

/* ---------------------------------------------------------------- */
/* View                                                              */
/* ---------------------------------------------------------------- */

export function TriageView() {
  const [cutFilter, setCutFilter] = React.useState<"all" | CutAction | "watch">("all");

  const visibleCuts =
    cutFilter === "all"
      ? CUT_ITEMS
      : cutFilter === "watch"
        ? CUT_ITEMS.filter((c) => c.risk === "watch")
        : CUT_ITEMS.filter((c) => c.action === cutFilter);

  return (
    <div className="space-y-6 pb-6">
      {/* ============ HERO ============ */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-emerald-50 dark:border-rose-900/50 dark:from-rose-950/20 dark:via-background dark:to-emerald-950/10"
      >
        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex basis-56 flex-col gap-2 sm:basis-72">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-sm">
                  <Scissors className="h-4 w-4" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">
                  22+ / 25 · PYQ-evidence cut list
                </span>
              </div>
              <h1 className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
                Syllabus Triage — release what never pays, drill what does
              </h1>
              <p className="text-[12.5px] leading-relaxed text-muted-foreground sm:text-sm">
                Your directive: <i>not 100% syllabus — 22+ of the water cluster, cutting every topic
                that is never asked, never needed, not even foundational.</i> Evidence = the 5
                classified GATE ES papers (2022–2026, 275 questions): every family pooled, every
                cut justified by exact PYQ counts, every dependency checked before release.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-center gap-1 rounded-xl border border-rose-200 bg-white/80 px-4 py-3 text-center shadow-sm dark:border-rose-900 dark:bg-rose-950/30">
              <span className="text-[9px] font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">
                kept-family marks
              </span>
              <span className="text-3xl font-extrabold tabular-nums leading-none text-rose-700 dark:text-rose-300">
                ~22.6<span className="text-base font-bold text-muted-foreground">/yr</span>
              </span>
              <span className="text-[10px] font-semibold text-muted-foreground">
                of the cluster&apos;s ~{SCORE_MATH.avgPerYr}/yr
              </span>
              <span className="mt-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                {SCORE_MATH.keptCoveragePct}% of marks kept
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              {
                icon: Scissors,
                v: `${TRIAGE_STATS.releasedMinutes}m`,
                k: "teaching released",
                s: `${TRIAGE_STATS.pctOfTeaching}% of teaching · ${TRIAGE_STATS.pctOfPlan}% of the 60h`,
                tone: "text-rose-700 dark:text-rose-300",
              },
              {
                icon: CircleSlash,
                v: `${TRIAGE_STATS.cutRows}`,
                k: "topic areas cut",
                s: `+ 1 video fully released (${TRIAGE_STATS.videoRef})`,
                tone: "text-orange-700 dark:text-orange-300",
              },
              {
                icon: Recycle,
                v: `${TRIAGE_STATS.releasedMinutes}m`,
                k: "reinvested",
                s: `${REALLOCATION.toPracticing}m drills + ${REALLOCATION.toRevising}m revising + ${REALLOCATION.toRisingDeepDive}m membrane deep-dive`,
                tone: "text-teal-700 dark:text-teal-300",
              },
              {
                icon: TrendingUp,
                v: `${TRIAGE_STATS.practiceShareAfter}%`,
                k: "practice share",
                s: `was ${TRIAGE_STATS.practiceShareBefore}% — your 50% floor cleared`,
                tone: "text-emerald-700 dark:text-emerald-300",
              },
            ].map((x) => (
              <div key={x.k} className="rounded-xl border border-border bg-background/70 p-3">
                <div className="flex items-center gap-1.5">
                  <x.icon className={cn("h-3.5 w-3.5", x.tone)} />
                  <span className="text-[9.5px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {x.k}
                  </span>
                </div>
                <div className={cn("mt-1 text-lg font-extrabold tabular-nums", x.tone)}>{x.v}</div>
                <div className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{x.s}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ============ SCORE MATH ============ */}
      <section className="space-y-3" aria-labelledby="math-heading">
        <header className="flex items-center gap-2">
          <Sigma className="h-4 w-4 text-primary" />
          <h2 id="math-heading" className="text-base font-bold tracking-tight sm:text-lg">
            The 22+ math — strictly honest
          </h2>
        </header>
        <p className="text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
          The water cluster is not a fixed 25 — it was <b>28</b> (2022), <b>22</b> (2023), <b>20</b>{" "}
          (2024), <b>25</b> (2025), <b>22</b> (2026): <b>avg ~23.4/yr</b>. The cuts cost at most{" "}
          <b>≤1.5 expected marks/yr</b> (all fading or concept-only). 22+ therefore comes down to{" "}
          <b>accuracy on the kept families</b> — which is exactly what the reinvested 465 minutes
          buy.
        </p>
        <div className="grid gap-3 lg:grid-cols-5">
          {/* year bars */}
          <Card className="rounded-xl border-border/80 p-4 lg:col-span-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              <History className="h-3.5 w-3.5" /> Cluster marks by year (classified PYQs)
            </div>
            <div className="mt-3 flex h-28 items-end gap-3">
              {SCORE_MATH.clusterByYear.map((y) => (
                <div key={y.year} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-[10px] font-bold tabular-nums text-foreground">{y.marks}</span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(y.marks / maxYearMark) * 100}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={cn(
                      "w-full rounded-t-md",
                      y.marks >= 22 ? "bg-emerald-500" : "bg-orange-400"
                    )}
                  />
                  <span className="text-[9.5px] font-semibold text-muted-foreground">{y.year}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> 22+ reachable (≥22 marks offered)
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-orange-400" /> lean year (22 impossible)
              </span>
            </div>
          </Card>

          {/* accuracy ladder */}
          <Card className="rounded-xl border-border/80 p-4 lg:col-span-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              <Target className="h-3.5 w-3.5" /> Accuracy ladder on kept families (~22.6 marks/yr)
            </div>
            <div className="mt-3 space-y-1.5">
              {SCORE_MATH.accuracyLadder.map((r) => {
                const hit = r.score >= 22;
                return (
                  <div key={r.accuracy} className="flex items-center gap-2">
                    <span className="w-14 shrink-0 text-right font-mono text-[11px] font-bold text-muted-foreground">
                      {r.accuracy}%
                    </span>
                    <div className="h-5 flex-1 overflow-hidden rounded-md bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(r.score / 24) * 100}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className={cn(
                          "flex h-full items-center justify-end pr-1.5",
                          hit ? "bg-emerald-500" : "bg-amber-400"
                        )}
                      >
                        <span className="text-[10px] font-extrabold tabular-nums text-white">
                          {r.score.toFixed(1)}
                        </span>
                      </motion.div>
                    </div>
                    <span
                      className={cn(
                        "w-20 shrink-0 text-[10px] font-bold",
                        hit ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                      )}
                    >
                      {hit ? "✓ 22+ hit" : "short"}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
              <b>Honest verdict:</b> {SCORE_MATH.verdict}
            </p>
          </Card>
        </div>
      </section>

      {/* ============ CUT LIST ============ */}
      <section className="space-y-3" aria-labelledby="cut-heading">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scissors className="h-4 w-4 text-rose-500" />
            <h2 id="cut-heading" className="text-base font-bold tracking-tight sm:text-lg">
              The Cut List — {CUT_ITEMS.length} topic areas, {TRIAGE_STATS.releasedMinutes} minutes freed
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setCutFilter(f.id)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  cutFilter === f.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </header>
        <p className="text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
          Every row shows the exact PYQ evidence from the 5 classified papers, the risk rating, and
          the one-click restore path. Nothing was cut that feeds a kept family — checked via the
          dependency map below.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {visibleCuts.map((c, i) => {
            const ActionIcon = ACTION_META[c.action].icon;
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.02, 0.3) }}
                className={cn(
                  "rounded-xl border p-3.5",
                  c.action === "released"
                    ? "border-rose-200 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/20"
                    : "border-amber-200 bg-amber-50/40 dark:border-amber-900/60 dark:bg-amber-950/20"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline" className={cn("px-1.5 py-0 text-[9px] font-bold", ACTION_META[c.action].chip)}>
                        <ActionIcon className="mr-0.5 h-2.5 w-2.5" />
                        {ACTION_META[c.action].label}
                      </Badge>
                      <Badge variant="outline" className={cn("px-1.5 py-0 text-[9px] font-bold", RISK_META[c.risk].chip)}>
                        {RISK_META[c.risk].label}
                      </Badge>
                      <span className="rounded-full bg-foreground/5 px-1.5 py-0.5 font-mono text-[9px] font-bold text-muted-foreground dark:bg-background/10">
                        D{c.day}
                      </span>
                      <span className="rounded-full bg-foreground/5 px-1.5 py-0.5 font-mono text-[9px] font-bold text-muted-foreground dark:bg-background/10">
                        {c.years}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[13px] font-bold leading-snug">{c.topic}</h3>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-mono text-[10px] font-bold text-muted-foreground line-through">
                      {c.wasMin}m
                    </div>
                    <div className="font-mono text-sm font-extrabold text-rose-600 dark:text-rose-400">
                      →{c.nowMin}m
                    </div>
                    <div className="text-[9px] font-bold text-rose-500">+{c.freed}m freed</div>
                  </div>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
                  <b className="text-foreground">Evidence:</b> {c.evidence}
                </p>
                <p className="mt-1 text-[10.5px] text-muted-foreground/80">
                  <b className="text-foreground/70">Restore:</b> {c.restore}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ============ KEEP CORE ============ */}
      <section className="space-y-3" aria-labelledby="keep-heading">
        <header className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <h2 id="keep-heading" className="text-base font-bold tracking-tight sm:text-lg">
            The Keep Core — {KEEP_FAMILIES.length} families that generate the 22+
          </h2>
        </header>
        <p className="text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
          Pooled marks = 5-year total in the water cluster. Every-year families carry an{" "}
          <b>EVERY YEAR</b> badge — these are untouchable. {TRIAGE_STATS.everyYearFamilies} of{" "}
          {TRIAGE_STATS.keptFamilies} families asked in all 5 papers.
        </p>
        <Card className="rounded-xl border-border/80 p-0">
          <div className="divide-y divide-border/70">
            {KEEP_FAMILIES.map((f) => (
              <div key={f.id} className="flex flex-col gap-2 p-3.5 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex w-full min-w-0 items-center gap-2 sm:w-64 sm:shrink-0">
                  <Layers className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold leading-snug">{f.family}</div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1">
                      {f.everyYear ? (
                        <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[8.5px] font-extrabold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          EVERY YEAR
                        </span>
                      ) : null}
                      <span className="rounded-full bg-foreground/5 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-muted-foreground dark:bg-background/10">
                        D{f.day} · {f.drills}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="h-4 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max((f.pooled / maxPooled) * 100, f.pooled > 0 ? 8 : 4)}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className={cn("h-full", f.everyYear ? "bg-emerald-500" : "bg-teal-400")}
                      />
                    </div>
                    <p className="mt-1 text-[10.5px] leading-snug text-muted-foreground">{f.note}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-[12px] font-extrabold tabular-nums text-emerald-700 dark:text-emerald-300">
                      {f.marksPerYr}
                    </div>
                    <div className="text-[9px] font-semibold text-muted-foreground">
                      {f.pooled > 0 ? `${f.pooled} pooled · ${f.pyqCount} PYQs` : "cross-section value"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* ============ DEPENDENCY MAP ============ */}
      <section className="space-y-3" aria-labelledby="dep-heading">
        <header className="flex items-center gap-2">
          <Link2 className="h-4 w-4 text-primary" />
          <h2 id="dep-heading" className="text-base font-bold tracking-tight sm:text-lg">
            Dependency map — the linkage check behind every cut
          </h2>
        </header>
        <div className="grid gap-3 lg:grid-cols-2">
          <Card className="rounded-xl border-emerald-200 bg-emerald-50/30 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/15">
            <div className="flex items-center gap-2">
              <Link2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-[13px] font-bold text-emerald-900 dark:text-emerald-100">
                Foundations that FEED kept families — never cuttable
              </h3>
            </div>
            <p className="mt-1 text-[11px] text-emerald-800/70 dark:text-emerald-200/60">
              This is why the FM core (continuity, Bernoulli, Darcy, Manning, Stokes,
              hydrostatics) stays despite &quot;FM removal&quot; requests — they ARE the asked
              families&apos; engines. Several pay across sections (S1/S5/S6).
            </p>
            <div className="mt-3 space-y-2">
              {DEPS_KEEP.map((d) => (
                <div key={d.foundation} className="rounded-lg bg-background/80 p-2.5 dark:bg-background/50">
                  <div className="text-[11.5px] font-bold">{d.foundation}</div>
                  <div className="mt-0.5 flex items-start gap-1 text-[10.5px] leading-snug text-muted-foreground">
                    <ChevronDown className="mt-0.5 h-3 w-3 shrink-0 rotate-[-90deg] text-emerald-500" />
                    <span>
                      <b className="text-foreground/80">feeds:</b> {d.feeds}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[10px] italic text-muted-foreground/70">{d.why}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="rounded-xl border-rose-200 bg-rose-50/30 p-4 dark:border-rose-900/60 dark:bg-rose-950/15">
            <div className="flex items-center gap-2">
              <Unlink className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              <h3 className="text-[13px] font-bold text-rose-900 dark:text-rose-100">
                Safe-to-cut confirmations — no downstream dependents
              </h3>
            </div>
            <p className="mt-1 text-[11px] text-rose-800/70 dark:text-rose-200/60">
              Each cut was checked against the kept families: if nothing kept builds on it and the
              PYQ trail is zero or fading, it is releasable with a documented restore path.
            </p>
            <div className="mt-3 space-y-2">
              {DEPS_CUT.map((d) => (
                <div key={d.foundation} className="rounded-lg bg-background/80 p-2.5 dark:bg-background/50">
                  <div className="text-[11.5px] font-bold">{d.foundation}</div>
                  <div className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">{d.why}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* ============ REALLOCATION ============ */}
      <section className="space-y-3" aria-labelledby="rein-heading">
        <header className="flex items-center gap-2">
          <Recycle className="h-4 w-4 text-teal-600 dark:text-teal-400" />
          <h2 id="rein-heading" className="text-base font-bold tracking-tight sm:text-lg">
            Reallocation — where every freed minute went
          </h2>
        </header>
        <div className="grid gap-3 lg:grid-cols-3">
          <Card className="rounded-xl border-border/80 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              <Scale className="h-3.5 w-3.5" /> Teach → Practice shift
            </div>
            <div className="mt-3 space-y-2.5">
              <div>
                <div className="flex justify-between text-[10px] font-semibold text-muted-foreground">
                  <span>Teaching</span>
                  <span>30.8h → 23.7h (−6.5h)</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-sky-500" style={{ width: "39.4%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-semibold text-muted-foreground">
                  <span>Practice cluster</span>
                  <span>29.2h → 36.3h (+7.1h)</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: "48.6%" }}
                    animate={{ width: "60.6%" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="h-full bg-emerald-500"
                  />
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-[10.5px] leading-relaxed text-muted-foreground">
              {REALLOCATION.toPracticing}m → new/extended drills · {REALLOCATION.toRevising}m →
              flashcards + deeper reviews · {REALLOCATION.toRisingDeepDive}m → the membrane/RO/ZLD
              deep-dive (the RISING family).
            </p>
          </Card>
          <Card className="rounded-xl border-border/80 p-0 lg:col-span-2">
            <div className="border-b border-border/70 p-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Question target: {TRIAGE_STATS.drillQuestionsBefore} → {TRIAGE_STATS.drillQuestionsAfter} (+{TRIAGE_STATS.drillQuestionsAfter - TRIAGE_STATS.drillQuestionsBefore} reps)
            </div>
            <div className="max-h-96 divide-y divide-border/70 overflow-y-auto scroll-pretty">
              {REALLOCATION.entries.map((e) => (
                <div key={`${e.day}-${e.what}`} className="flex items-center gap-3 px-3.5 py-2.5">
                  <span className="w-9 shrink-0 rounded-md bg-teal-100 py-0.5 text-center font-mono text-[10px] font-extrabold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                    D{e.day}
                  </span>
                  <span className="min-w-0 flex-1 text-[11.5px] leading-snug">{e.what}</span>
                  <span className="shrink-0 font-mono text-[10px] font-bold text-teal-700 dark:text-teal-300">
                    {e.min > 0 ? `+${e.min}m` : "rebalanced"}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* ============ RULES ============ */}
      <section className="space-y-3" aria-labelledby="rules-heading">
        <header className="flex items-center gap-2">
          <CircleDot className="h-4 w-4 text-primary" />
          <h2 id="rules-heading" className="text-base font-bold tracking-tight sm:text-lg">
            The triage rules — how every decision was made
          </h2>
        </header>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {TRIAGE_RULES.map((r, i) => (
            <Card key={r.rule} className="rounded-xl border-border/80 p-3.5">
              <div className="flex items-start gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground/5 font-mono text-[10px] font-extrabold text-muted-foreground dark:bg-background/10">
                  {i + 1}
                </span>
                <div>
                  <div className="text-[12px] font-bold leading-snug">{r.rule}</div>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-muted-foreground">{r.why}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ============ HONEST BOTTOM LINE ============ */}
      <section className="rounded-2xl border border-border bg-gradient-to-br from-muted/40 to-background p-5">
        <div className="flex items-start gap-3">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
          <div className="space-y-2">
            <h2 className="text-base font-bold tracking-tight">The strictly-honest bottom line</h2>
            <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">1.</span> The cluster offers{" "}
                <b className="text-foreground">20–28 marks/yr (avg 23.4)</b> — not a guaranteed 25.{" "}
                22+ is reachable in normal years (22–28 offered) at <b className="text-foreground">93–99% accuracy</b> on
                kept families; in a 2024-type lean year (20 marks) it is mathematically out of reach —
                the honest target there is 18–19 of 20.
              </li>
              <li>
                <span className="font-semibold text-foreground">2.</span> The 24 cuts cost{" "}
                <b className="text-foreground">≤1.5 expected marks/yr</b> — all fading (UH),
                concept-kept (routing, DO-sag), or never-asked design depth. Recognition-level
                insurance stays for every official-syllabus line.
              </li>
              <li>
                <span className="font-semibold text-foreground">3.</span> Nothing foundational was
                cut: the FM/hydrology engines that produce the asked families all stay — verified
                edge-by-edge in the dependency map.
              </li>
              <li>
                <span className="font-semibold text-foreground">4.</span> 22+ is an{" "}
                <b className="text-foreground">accuracy target, not a coverage target</b>: the 465
                reinvested minutes (+84 drill reps, practice 60.6%) are what convert kept coverage
                into actual marks. Skip the reps and the ceiling drops to ~20.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}