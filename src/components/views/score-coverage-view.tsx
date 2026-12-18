"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  BookOpenCheck,
  ChevronDown,
  ChevronRight,
  Droplets,
  ShieldAlert,
  Sigma,
  CircleDot,
  Library,
  ArrowRight,
  Gauge,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { WEIGHTAGE, SCENARIOS, LEAKS, WATER_CLUSTER } from "@/lib/data/score-projection";
import { LO_CHAPTERS, LO_STATS, BOOK_MAP, type LOStatus } from "@/lib/data/lo-coverage";

/* ---------------------------------------------------------------- */
/* Presentation maps                                                 */
/* ---------------------------------------------------------------- */

const COVERAGE_META: Record<
  string,
  { label: string; chip: string; bar: string; icon: React.ComponentType<{ className?: string }> }
> = {
  full: {
    label: "Full depth",
    chip: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
    bar: "bg-emerald-500",
    icon: CheckCircle2,
  },
  strong: {
    label: "Strong",
    chip: "border-teal-300 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300",
    bar: "bg-teal-500",
    icon: CheckCircle2,
  },
  partial: {
    label: "Partial",
    chip: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
    bar: "bg-amber-500",
    icon: CircleDot,
  },
  light: {
    label: "Light drills",
    chip: "border-yellow-300 bg-yellow-50 text-yellow-700 dark:border-yellow-800 dark:bg-yellow-950/40 dark:text-yellow-300",
    bar: "bg-yellow-400",
    icon: CircleDot,
  },
  none: {
    label: "Zero",
    chip: "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300",
    bar: "bg-rose-500",
    icon: AlertTriangle,
  },
  month2: {
    label: "Month-2",
    chip: "border-zinc-300 bg-zinc-50 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400",
    bar: "bg-zinc-400",
    icon: ArrowRight,
  },
};

const LO_STATUS_META: Record<
  LOStatus,
  { label: string; chip: string; dot: string }
> = {
  covered: {
    label: "Covered",
    chip: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  patched: {
    label: "Patched",
    chip: "border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-300",
    dot: "bg-violet-500",
  },
  partial: {
    label: "Partial",
    chip: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
    dot: "bg-amber-500",
  },
};

const SCENARIO_STYLES: Record<string, { ring: string; bg: string; text: string; bar: string }> = {
  rose: { ring: "border-rose-300 dark:border-rose-800", bg: "bg-rose-50 dark:bg-rose-950/20", text: "text-rose-700 dark:text-rose-300", bar: "bg-rose-500" },
  amber: { ring: "border-amber-400 dark:border-amber-800", bg: "bg-amber-50 dark:bg-amber-950/20", text: "text-amber-700 dark:text-amber-300", bar: "bg-amber-500" },
  teal: { ring: "border-teal-300 dark:border-teal-800", bg: "bg-teal-50 dark:bg-teal-950/20", text: "text-teal-700 dark:text-teal-300", bar: "bg-teal-500" },
  emerald: { ring: "border-emerald-300 dark:border-emerald-800", bg: "bg-emerald-50 dark:bg-emerald-950/20", text: "text-emerald-700 dark:text-emerald-300", bar: "bg-emerald-500" },
};

/* ---------------------------------------------------------------- */
/* View                                                              */
/* ---------------------------------------------------------------- */

export function ScoreCoverageView() {
  const [loFilter, setLoFilter] = React.useState<LOStatus | "all">("all");
  const [openChapter, setOpenChapter] = React.useState<string | null>("kr");

  const maxTypical = Math.max(...WEIGHTAGE.map((w) => w.typical));
  const totalTypical = WEIGHTAGE.reduce((n, w) => n + w.typical, 0);
  const achievableLow = WEIGHTAGE.reduce((n, w) => n + w.achievableLow, 0);
  const achievableHigh = WEIGHTAGE.reduce((n, w) => n + w.achievableHigh, 0);

  const filteredChapters = LO_CHAPTERS.map((ch) => ({
    ...ch,
    objectives: loFilter === "all" ? ch.objectives : ch.objectives.filter((o) => o.status === loFilter),
  })).filter((ch) => ch.objectives.length > 0);

  return (
    <div className="space-y-6 pb-6">
      {/* ============ HERO ============ */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-amber-50 dark:border-rose-900/50 dark:from-rose-950/20 dark:via-background dark:to-amber-950/10"
      >
        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex basis-56 flex-col gap-2 sm:basis-72">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-md">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold leading-tight tracking-tight sm:text-2xl">
                    Honest Score Projection
                  </h1>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    Weightage-based · retention-adjusted · strictly told
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Your question: <span className="font-medium text-foreground">&ldquo;how much could I score based on weightage using this plan — honestly, strictly&rdquo;</span>. No sugar-coating: every number below accounts for negative marking, first-pass retention (70–85%), and what the plan actually touches.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-center dark:border-rose-800 dark:bg-rose-950/40">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-300">
                  Current state → after 30 days
                </div>
                <div className="text-3xl font-black tabular-nums text-rose-700 dark:text-rose-300">
                  48–55
                  <span className="text-base font-bold text-rose-500">/100</span>
                </div>
                <div className="text-[10px] font-medium text-rose-600/80 dark:text-rose-300/80">
                  Month-1 + your done Sec 2/3
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { k: "Water cluster (S4+S5)", v: "≈23.4 / yr", s: "score 19–23 (post-triage)" },
              { k: "Done Sec 2+3", v: "≈18 marks", s: "score 12–18" },
              { k: "GA (light drills)", v: "15 marks", s: "score 10–13" },
              { k: "Math + S6–9 (untouched)", v: "≈36 marks", s: "score ~0–5" },
            ].map((x) => (
              <div key={x.k} className="rounded-xl border border-border bg-background/70 p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{x.k}</div>
                <div className="mt-1 text-sm font-bold tabular-nums">{x.v}</div>
                <div className="text-[10px] font-medium text-muted-foreground">→ {x.s}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ============ SCENARIOS ============ */}
      <section className="space-y-3">
        <header className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <div>
            <h2 className="text-lg font-bold tracking-tight">The 4 Scenarios</h2>
            <p className="text-xs text-muted-foreground">
              Where you land depends entirely on how much of the arc you execute
            </p>
          </div>
        </header>
        <div className="grid gap-3 md:grid-cols-2">
          {SCENARIOS.map((sc, i) => {
            const st = SCENARIO_STYLES[sc.color];
            const isCurrent = sc.id === "b";
            return (
              <motion.div
                key={sc.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className={cn(
                  "relative overflow-hidden rounded-xl border p-4",
                  st.ring,
                  st.bg,
                  isCurrent && "ring-2 ring-amber-400 dark:ring-amber-500"
                )}
              >
                {isCurrent ? (
                  <Badge className="absolute right-3 top-3 border-amber-400 bg-amber-100 text-[10px] font-bold text-amber-800 dark:border-amber-600 dark:bg-amber-900/60 dark:text-amber-200">
                    YOU ARE HERE
                  </Badge>
                ) : null}
                <div className="flex items-baseline gap-2">
                  <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg text-sm font-black text-white", st.bar)}>
                    {sc.tag}
                  </span>
                  <h3 className="pr-16 text-sm font-bold leading-tight">{sc.title}</h3>
                </div>
                <div className="mt-3 flex items-end gap-3">
                  <div className={cn("text-3xl font-black tabular-nums leading-none", st.text)}>
                    {sc.rangeLow}–{sc.rangeHigh}
                    <span className="text-sm font-bold">/100</span>
                  </div>
                  <div className="pb-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {sc.pctLow}–{sc.pctHigh}%
                  </div>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-background/70">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${sc.pctHigh}%` }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: "easeOut" }}
                    className={cn("h-full rounded-full", st.bar)}
                  />
                </div>
                <p className="mt-2.5 text-xs font-medium italic text-foreground/80">{sc.verdict}</p>
                <ul className="mt-2 space-y-1">
                  {sc.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-1.5 text-[11px] leading-snug text-muted-foreground">
                      <span className={cn("mt-1 h-1.5 w-1.5 shrink-0 rounded-full", st.bar)} />
                      {inc}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 rounded-md bg-background/60 px-2 py-1.5 font-mono text-[10px] leading-relaxed text-muted-foreground">
                  {sc.math}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ============ WEIGHTAGE TABLE ============ */}
      <section className="space-y-3">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-primary" />
            <div>
              <h2 className="text-lg font-bold tracking-tight">GATE ES 2027 — 100-Mark Weightage Map</h2>
              <p className="text-xs text-muted-foreground">
                2021–2026 paper averages · coverage bar = what the plan touches, overlay = honest achievable
              </p>
            </div>
          </div>
          <Badge variant="outline" className="text-[10px] font-semibold">
            Σ typical {totalTypical}m · achievable now {achievableLow}–{achievableHigh}
          </Badge>
        </header>
        <Card className="overflow-hidden p-0">
          <div className="hidden grid-cols-[1.9fr_0.6fr_2.2fr_1.1fr] gap-3 border-b border-border bg-muted/40 px-4 py-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground sm:grid">
            <div>Section</div>
            <div className="text-right">Marks</div>
            <div>Coverage → achievable</div>
            <div>Status</div>
          </div>
          <div className="divide-y divide-border">
            {WEIGHTAGE.map((w, i) => {
              const cm = COVERAGE_META[w.coverage];
              const Icon = cm.icon;
              return (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="grid grid-cols-1 gap-2 px-4 py-3 transition-colors hover:bg-muted/30 sm:grid-cols-[1.9fr_0.6fr_2.2fr_1.1fr] sm:items-center sm:gap-3"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{w.label}</div>
                    <div className="truncate text-[11px] text-muted-foreground">{w.source}</div>
                  </div>
                  <div className="text-right text-sm font-bold tabular-nums">
                    ~{w.typical}
                    <span className="ml-1 hidden text-[10px] font-normal text-muted-foreground sm:inline">
                      ({w.low}–{w.high})
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={cn("absolute inset-y-0 left-0 rounded-full opacity-40", cm.bar)}
                        style={{ width: `${(w.typical / maxTypical) * 100}%` }}
                      />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(w.achievableHigh / maxTypical) * 100}%` }}
                        transition={{ delay: 0.15 + i * 0.03, duration: 0.5 }}
                        className={cn("absolute inset-y-0 left-0 rounded-full", cm.bar)}
                      />
                      <div className="absolute inset-y-0 right-1 flex items-center text-[9px] font-bold tabular-nums text-foreground/70">
                        {w.achievableLow}–{w.achievableHigh}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 sm:justify-start">
                    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold", cm.chip)}>
                      <Icon className="h-3 w-3" />
                      {cm.label}
                    </span>
                  </div>
                  <div className="col-span-1 text-[11px] leading-snug text-muted-foreground sm:col-span-4">
                    {w.note}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* ============ WATER CLUSTER DEEP DIVE ============ */}
      <section className="space-y-3">
        <header className="flex items-center gap-2">
          <Droplets className="h-5 w-5 text-primary" />
          <div>
            <h2 className="text-lg font-bold tracking-tight">Water-Cluster Deep Dive — where the ~23.4 marks/yr actually sit</h2>
            <p className="text-xs text-muted-foreground">
              After the 30 days: {WATER_CLUSTER.afterPlan.low}–{WATER_CLUSTER.afterPlan.high} of ~{WATER_CLUSTER.totalMarks.typical} — target {WATER_CLUSTER.masteryTargetPct}% mastery inside the cluster
            </p>
          </div>
        </header>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {WATER_CLUSTER.breakdown.map((b, i) => (
            <motion.div
              key={b.family}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              className="rounded-xl border border-border bg-card p-3"
            >
              <div className="text-xs font-bold leading-tight">{b.family}</div>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <Badge variant="secondary" className="text-[10px] font-bold tabular-nums">{b.marks}</Badge>
                <span className="text-[10px] font-medium text-muted-foreground">{b.confidence}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ LEAKS ============ */}
      <section className="space-y-3">
        <header className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-primary" />
          <div>
            <h2 className="text-lg font-bold tracking-tight">The Leaks — ranked by marks lost</h2>
            <p className="text-xs text-muted-foreground">
              Fix #1 and #2 and your ceiling moves from ~55 to ~85+
            </p>
          </div>
        </header>
        <div className="space-y-2">
          {LEAKS.map((l, i) => (
            <motion.div
              key={l.rank}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={cn(
                "flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-center sm:gap-4",
                l.rank <= 2
                  ? "border-rose-200 bg-rose-50/60 dark:border-rose-900/50 dark:bg-rose-950/20"
                  : "border-border bg-card"
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-black text-white",
                  l.rank === 1 ? "bg-rose-500" : l.rank === 2 ? "bg-rose-400" : l.rank === 3 ? "bg-amber-500" : "bg-zinc-400"
                )}
              >
                {l.rank}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold leading-tight">{l.leak}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                  <span className="font-semibold text-foreground/80">{l.marksAtStake}</span> — {l.fix}
                </div>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "shrink-0 text-[10px] font-bold",
                  l.rank <= 2
                    ? "border-rose-300 bg-rose-100 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                    : "border-border"
                )}
              >
                {l.urgency.split(" — ")[0]}
              </Badge>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ LEARNING OBJECTIVES AUDIT ============ */}
      <section className="space-y-3">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5 text-primary" />
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                Learning-Objectives Audit — your book&apos;s water cluster
              </h2>
              <p className="text-xs text-muted-foreground">
                55 objectives · 9 chapters (Ch. 14–21 + Kinetics) from DOC-20261018-WA0000.pdf — {LO_STATS.fullDepth}/55 at full depth ({LO_STATS.fullDepthPct}%)
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            {(["all", "covered", "patched", "partial"] as const).map((f) => {
              const count = f === "all" ? LO_STATS.totalObjectives : LO_STATS[f];
              return (
                <button
                  key={f}
                  onClick={() => setLoFilter(f)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[10px] font-bold capitalize transition-colors",
                    loFilter === f
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-muted/50 text-muted-foreground hover:bg-accent"
                  )}
                >
                  {f} · {count}
                </button>
              );
            })}
          </div>
        </header>

        {/* stat cards */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {[
            { k: "Objectives", v: LO_STATS.totalObjectives, c: "text-foreground" },
            { k: "Covered", v: LO_STATS.covered, c: "text-emerald-600 dark:text-emerald-400" },
            { k: "Patched in", v: LO_STATS.patched, c: "text-violet-600 dark:text-violet-400" },
            { k: "Partial", v: LO_STATS.partial, c: "text-amber-600 dark:text-amber-400" },
            { k: "Skipped", v: 0, c: "text-rose-600 dark:text-rose-400" },
          ].map((s) => (
            <div key={s.k} className="rounded-xl border border-border bg-card p-3 text-center">
              <div className={cn("text-2xl font-black tabular-nums", s.c)}>{s.v}</div>
              <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{s.k}</div>
            </div>
          ))}
        </div>

        {/* chapters accordion */}
        <div className="space-y-2">
          {filteredChapters.map((ch) => {
            const open = openChapter === ch.id;
            const nCov = ch.objectives.filter((o) => o.status === "covered").length;
            const nPat = ch.objectives.filter((o) => o.status === "patched").length;
            const nPar = ch.objectives.filter((o) => o.status === "partial").length;
            return (
              <Card key={ch.id} className="overflow-hidden p-0">
                <button
                  onClick={() => setOpenChapter(open ? null : ch.id)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40"
                  aria-expanded={open}
                >
                  {open ? <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-sm font-bold">{ch.title}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {ch.bookChapter} · {ch.gateSection}
                      </span>
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {ch.weightage} · plan days {ch.days}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    {nCov > 0 ? <Badge className={cn("border text-[10px]", LO_STATUS_META.covered.chip)}>{nCov}✓</Badge> : null}
                    {nPat > 0 ? <Badge className={cn("border text-[10px]", LO_STATUS_META.patched.chip)}>{nPat}+patch</Badge> : null}
                    {nPar > 0 ? <Badge className={cn("border text-[10px]", LO_STATUS_META.partial.chip)}>{nPar}~</Badge> : null}
                  </div>
                </button>
                {open ? (
                  <div className="divide-y divide-border border-t border-border">
                    {ch.objectives.map((o, idx) => {
                      const meta = LO_STATUS_META[o.status];
                      return (
                        <div key={idx} className="flex items-start gap-2.5 px-4 py-2.5 pl-6 sm:pl-10">
                          <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", meta.dot)} />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-medium leading-snug">{o.text}</div>
                            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[10px] text-muted-foreground">
                              <span className={cn("rounded-full border px-1.5 py-0.5 font-bold", meta.chip)}>{meta.label}</span>
                              <span>{o.ref}</span>
                              {o.note ? <span className="italic">· {o.note}</span> : null}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </Card>
            );
          })}
        </div>

        {/* the 3 partials + patch blocks */}
        <div className="grid gap-3 lg:grid-cols-2">
          <Card className="p-4">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-violet-500" />
              <h3 className="text-sm font-bold">The 7 LO-PATCH blocks added to the plan</h3>
            </div>
            <div className="mt-3 space-y-1.5">
              {LO_STATS.loPatchBlocks.map((p) => (
                <div key={p.day} className="flex items-center gap-2.5 rounded-lg border border-violet-200 bg-violet-50/60 px-3 py-2 dark:border-violet-900/50 dark:bg-violet-950/20">
                  <Badge className="shrink-0 border-violet-300 bg-violet-100 text-[10px] font-black text-violet-700 dark:border-violet-800 dark:bg-violet-900/60 dark:text-violet-300">
                    D{p.day}
                  </Badge>
                  <span className="min-w-0 flex-1 text-[11px] font-medium leading-snug">{p.what}</span>
                  <span className="shrink-0 text-[10px] font-bold tabular-nums text-muted-foreground">{p.minutes}m</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
              110 minutes of new structured content — every day still exactly 120m, the teach/practice split rebalanced to 30.8h / 29.2h (still ≈50% practice cluster).
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <h3 className="text-sm font-bold">The 3 honest partials (each with a documented path)</h3>
            </div>
            <div className="mt-3 space-y-2">
              {LO_STATS.partials.map((p) => (
                <div key={p.objective} className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/20">
                  <div className="text-xs font-bold leading-tight">{p.objective}</div>
                  <div className="mt-1 text-[11px] leading-snug text-muted-foreground">
                    <span className="font-semibold">Why:</span> {p.why}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    <ArrowRight className="h-3 w-3" /> {p.path}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* ============ BOOK MAP ============ */}
      <section className="space-y-3">
        <header className="flex items-center gap-2">
          <Library className="h-5 w-5 text-primary" />
          <div>
            <h2 className="text-lg font-bold tracking-tight">Where the Rest of the Book Sits</h2>
            <p className="text-xs text-muted-foreground">
              The 34 scanned chapter-openers mapped — water cluster is this Month-1; everything else is Month-2+
            </p>
          </div>
        </header>
        <Card className="overflow-hidden p-0">
          <div className="divide-y divide-border">
            {BOOK_MAP.map((b) => {
              const isWater = b.status === "app-covered" && b.gateSection.includes("4 + 5");
              return (
                <div
                  key={b.chapters}
                  className={cn(
                    "flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-center sm:gap-4",
                    isWater && "bg-emerald-50/50 dark:bg-emerald-950/20"
                  )}
                >
                  <div className="min-w-0 sm:w-56">
                    <div className="text-sm font-bold leading-tight">{b.title}</div>
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {b.chapters} · {b.part} · {b.gateSection}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 text-[11px] leading-snug text-muted-foreground">{b.note}</div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0 text-[10px] font-bold",
                      isWater
                        ? "border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300"
                        : b.status === "month2"
                          ? "border-zinc-300 bg-zinc-50 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400"
                          : "border-teal-300 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300"
                    )}
                  >
                    {b.status === "month2" ? "MONTH-2+" : b.status === "app-covered" ? (isWater ? "MONTH-1 PLAN" : "DONE (APP)") : b.status}
                  </Badge>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* ============ BOTTOM LINE ============ */}
      <section className="rounded-2xl border border-border bg-gradient-to-br from-muted/40 to-background p-5">
        <div className="flex items-start gap-3">
          <Sigma className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div className="space-y-2">
            <h2 className="text-base font-bold tracking-tight">The strictly-honest bottom line</h2>
            <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">1.</span> This 30-day plan was never going to give you 100/100 — and it was never designed to. It is a <span className="font-semibold text-foreground">depth strike on the water cluster's ~23.4 marks/yr</span> with a realistic post-triage outcome of 19–23 in the cluster (94% accuracy target on the KEPT families — the 22+/25 triage released 465m of zero-PYQ teaching and reinvested every minute as drill reps; see the Cut List view).
              </li>
              <li>
                <span className="font-semibold text-foreground">2.</span> With your done Sec 2/3 + light GA, you land at <span className="font-bold text-foreground">48–55/100</span>. To go past 55 you MUST execute Month-2 (Math first — it is the single biggest leak at ~12 marks/yr, then Air/Solid/Mgmt at ~24).
              </li>
              <li>
                <span className="font-semibold text-foreground">3.</span> Full 3-month arc (Month-1 + Month-2 + Month-3 revision/mocks) = <span className="font-bold text-foreground">88–95</span> — the topper band. That is the honest ceiling, and it requires all three months executed, not just this one.
              </li>
              <li>
                <span className="font-semibold text-foreground">4.</span> Inside the water cluster itself, coverage is now airtight: <span className="font-bold text-foreground">100/100 official topics mapped, 52/55 book objectives at full depth</span>, 0 skipped — the only sourceless area is hydrology (external study D3/D4; share a playlist and it flips).
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
