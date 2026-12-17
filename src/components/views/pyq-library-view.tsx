"use client";

/**
 * PYQ LIBRARY VIEW — "The Arrangement".
 *
 * The single place where every shared PYQ source lives, arranged:
 *  - 31 CE chapter-wise banks (real extracted stats: Qs / years / streak)
 *  - 6 official GATE ES papers (2021–2026) as the Phase-2 mock source
 *  - The locked 20-day water-engineering arrangement (Day 1 = today)
 *  - GA parallel drill track (15 min/day — the cheap-marks engine)
 *
 * Interactions:
 *  - Filter banks by cluster / priority
 *  - Per-bank lifecycle status (available → queued → solving → mastered,
 *    persisted to the store)
 *  - Expand a bank to see its year-by-year distribution
 *  - 20-day board maps every bank to its arranged day
 */

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  CLUSTER_META,
  TOTAL_CE_QUESTIONS,
  arrangedDays,
  banksByCluster,
  clusterTotals,
  dayQuestionCount,
  esPapers,
  getBank,
  pyqBanks,
  type BankPriority,
  type BankStatus,
  type ClusterId,
  type PyqBank,
} from "@/lib/data/pyq-library";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipP
rovider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Brain,
  CheckCircle2,
  ChevronDown,
  CloudRain,
  Droplets,
  FileText,
  Flame,
  Layers3,
  Play,
  Recycle,
  Sigma,
  Sparkles,
  Target,
  Waves,
  Wind,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CLUSTER_ICON: Record<ClusterId, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  fm: Waves,
  hydrology: CloudRain,
  "water-supply": Droplets,
  wastewater: Recycle,
  env: Wind,
  ga: Brain,
  emath: Sigma,
};

/** ArrangedDay.phase uses shortened ids — map them to real cluster ids. */
const PHASE_CLUSTER: Record<"fm" | "hydrology" | "water" | "ww", ClusterId> = {
  fm: "fm",
  hydrology: "hydrology",
  water: "water-supply",
  ww: "wastewater",
};

const PRIORITY_META: Record<
  BankPriority,
  { label: string; className: string; dot: string }
> = {
  critical: {
    label: "CRITICAL",
    className: "bg-red-500/10 text-red-600 border-red-500/30 dark:text-red-400",
    dot: "bg-red-500",
  },
  high: {
    label: "HIGH",
    className:
      "bg-amber-500/10 text-amber-600 border-amber-500/30 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  medium: {
    label: "MED",
    className:
      "bg-sky-500/10 text-sky-600 border-sky-500/30 dark:text-sky-400",
    dot: "bg-sky-500",
  },
  low: {
    label: "LOW",
    className:
      "bg-zinc-500/10 text-zinc-500 border-zinc-400/30 dark:text-zinc-400",
    dot: "bg-zinc-400",
  },
};

const STATUS_META: Record<BankStatus, { label: string; className: string }> = {
  available: { label: "Available", className: "text-muted-foreground" },
  queued: {
    label: "Queued",
    className: "text-amber-600 dark:text-amber-400",
  },
  solving: { label: "Solving", className: "text-sky-600 dark:text-sky-400" },
  mastered: {
    label: "Mastered",
    className: "text-emerald-600 dark:text-emerald-400",
  },
};

/** Compact year-by-year bar strip for a bank (2013→2026 window). */
function YearSpark({ bank }: { bank: PyqBank }) {
  const years = Array.from({ length: 14 }, (_, i) => 2013 + i);
  const max = Math.max(...bank.yearByYear.map((y) => y.count), 1);
  return (
    <div className="flex items-end gap-[3px] h-10" aria-hidden="true">
      {years.map((y) => {
        const hit = bank.yearByYear.find((x) => x.year === y);
        const c = hit?.count ?? 0;
        return (
          <Tooltip key={y}>
            <TooltipTrigger asChild>
              <div className="flex flex-col items-center gap-[2px]">
                <div
                  className={cn(
                    "w-[6px] rounded-sm transition-all",
                    c > 0 ? "bg-teal-500" : "bg-muted"
                  )}
                  style={{ height: `${Math.max(c > 0 ? 6 : 2, (c / max) * 28)}px` }}
                />
                <span className="text-[7px] leading-none text-muted-foreground/70">
                  {String(y).slice(2)}
                </span>
              </div>
            </TooltipTrigger>
            <TooltipContent className="text-xs">
              {y}: {c > 0 ? `${c} Q${c > 1 ? "s" : ""}` : "no question"}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}

function BankCard({ bank }: { bank: PyqBank }) {
  const pyqBankStatus = useNotesStore((s) => s.pyqBankStatus);
  const setPyqBankStatus = useNotesStore((s) => s.setPyqBankStatus);
  const [expanded, setExpanded] = React.useState(false);
  const status = pyqBankStatus[bank.id] ?? bank.status;
  const prio = PRIORITY_META[bank.priority];
  const Icon = CLUSTER_ICON[bank.cluster];

  return (
    <Card
      className={cn(
        "p-4 flex flex-col gap-3 transition-shadow hover:shadow-md",
        bank.priority === "critical" &&
          "border-red-500/25 bg-gradient-to-br from-red-500/[0.04] to-transparent"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 min-w-0">
          <div
            className="mt-0.5 shrink-0 flex h-8 w-8 items-center justify-center rounded-lg"
            style={{
              backgroundColor: `${CLUSTER_META[bank.cluster].color}18`,
              color: CLUSTER_META[bank.cluster].color,
            }}
          >
            <Icon className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h4 className="font-semibold text-sm leading-tight truncate">
              {bank.title}
            </h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              {bank.questions} questions · {bank.yearFrom}–{bank.yearTo}
            </p>
          </div>
        </div>
        <span
          className={cn(
            "shrink-0 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide",
            prio.className
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", prio.dot)} />
          {prio.label}
        </span>
      </div>

      <YearSpark bank={bank} />

      <div className="flex flex-wrap items-center gap-1.5">
        {bank.streak >= 3 && (
          <Badge variant="destructive" className="text-[10px] gap-1">
            <Flame className="h-3 w-3" /> {bank.streak}-yr streak
          </Badge>
        )}
        {bank.dayAssignment !== null && (
          <Badge
            variant="outline"
            className="text-[10px] border-teal-500/40 text-teal-600 dark:text-teal-400"
          >
            {bank.dayAssignment === 0
              ? bank.cluster === "emath"
                ? "Maths drill"
                : "GA parallel"
              : `Day ${bank.dayAssignment}`}
          </Badge>
        )}
        <Badge
          variant="outline"
          className="text-[10px] text-muted-foreground max-w-full truncate"
        >
          {bank.esMapping.startsWith("ES")
            ? bank.esMapping
            : `ES ${bank.esMapping}`}
        </Badge>
      </div>

      {expanded && (
        <p className="text-xs text-muted-foreground leading-relaxed border-l-2 border-teal-500/40 pl-2.5">
          {bank.note}
        </p>
      )}

      <div className="flex items-center justify-between gap-2 mt-auto">
        <Select
          value={status}
          onValueChange={(v) => setPyqBankStatus(bank.id, v as BankStatus)}
        >
          <SelectTrigger className="h-7 w-[130px] text-xs">
            <span className={cn("flex items-center gap-1.5", STATUS_META[status].className)}>
              <CheckCircle2 className="h-3 w-3" />
              {STATUS_META[status].label}
            </span>
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(STATUS_META) as BankStatus[]).map((s) => (
              <SelectItem key={s} value={s} className="text-xs">
                {STATUS_META[s].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 text-xs text-muted-foreground"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
        >
          {expanded ? "Less" : "Trend"}
          <ChevronDown
            className={cn("h-3.5 w-3.5 transition-transform", expanded && "rotate-180")}
          />
        </Button>
      </div>
    </Card>
  );
}

export function PyqLibraryView() {
  const setView = useNotesStore((s) => s.setView);
  const pyqBankStatus = useNotesStore((s) => s.pyqBankStatus);
  const [clusterFilter, setClusterFilter] = React.useState<ClusterId | "all">("all");
  const [prioFilter, setPrioFilter] = React.useState<BankPriority | "all">("all");

  const totals = React.useMemo(() => clusterTotals(), []);
  const masteredCount = pyqBanks.filter(
    (b) => (pyqBankStatus[b.id] ?? b.status) === "mastered"
  ).length;
  const solvingCount = pyqBanks.filter(
    (b) => (pyqBankStatus[b.id] ?? b.status) === "solving" ||
           (pyqBankStatus[b.id] ?? b.status) === "queued"
  ).length;

  const visibleBanks = React.useMemo(() => {
    let banks =
      clusterFilter === "all" ? pyqBanks : banksByCluster(clusterFilter);
    if (prioFilter !== "all") banks = banks.filter((b) => b.priority === prioFilter);
    return banks;
  }, [clusterFilter, prioFilter]);

  return (
    <TooltipProvider delayDuration={100}>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 py-6 flex flex-col gap-6">
        {/* ---------- hero ---------- */}
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Layers3 className="h-6 w-6 text-teal-600 dark:text-teal-400" />
            <h1 className="text-2xl font-bold tracking-tight">PYQ Library</h1>
            <Badge className="bg-teal-600 text-white text-[11px]">
              The Arrangement
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground max-w-3xl leading-relaxed">
            Every question source you shared, catalogued and arranged —{" "}
            <strong className="text-foreground">
              {pyqBanks.length} CE/GA chapter banks (mapped onto the ES
              syllabus) · {TOTAL_CE_QUESTIONS} questions
            </strong>{" "}
            (2000–2026) + 6 official GATE ES papers (2021–2026). CE papers
            supply the shared water/env/maths topics at PYQ depth; the ES
            papers set the exam&apos;s own pattern. Priority is computed from the
            real year-by-year trend of each bank — nothing here is a guess.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Card className="p-3">
              <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
                Total questions
              </p>
              <p className="text-xl font-bold mt-0.5">{TOTAL_CE_QUESTIONS}</p>
            </Card>
            <Card className="p-3">
              <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
                Critical banks
              </p>
              <p className="text-xl font-bold mt-0.5 text-red-600 dark:text-red-400">
                {pyqBanks.filter((b) => b.priority === "critical").length}
              </p>
            </Card>
            <Card className="p-3">
              <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
                In progress
              </p>
              <p className="text-xl font-bold mt-0.5 text-sky-600 dark:text-sky-400">
                {solvingCount}
              </p>
            </Card>
            <Card className="p-3">
              <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
                Mastered
              </p>
              <p className="text-xl font-bold mt-0.5 text-emerald-600 dark:text-emerald-400">
                {masteredCount}/{pyqBanks.length}
              </p>
              <Progress
                value={(masteredCount / pyqBanks.length) * 100}
                className="h-1.5 mt-1.5"
              />
            </Card>
          </div>
        </header>

        {/* ---------- Day 1 today ---------- */}
        <Card className="p-5 border-teal-500/40 bg-gradient-to-br from-teal-500/[0.07] via-transparent to-transparent">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-teal-600 text-white">TODAY · DAY 1</Badge>
                <span className="text-sm font-semibold">
                  Water Quality Parameters — physical · chemical · biological
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                The bridge into Sections 4/5. AM: concept sweep on pH, turbidity,
                TDS, hardness &amp; alkalinity, DO/BOD/COD, coliform. PM: first
                10 questions of the 33-Q <em>Quality Control of Water</em> bank
                (2022→2025) with the 3-filter protocol. GA drill: 15 min
                numerical.
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button
                size="sm"
                className="bg-teal-600 hover:bg-teal-700 text-white"
                onClick={() => setView("wqpday")}
              >
                <Play className="h-3.5 w-3.5 mr-1" /> WQP Day
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setView("solver")}
              >
                <Target className="h-3.5 w-3.5 mr-1" /> Solver Lab
              </Button>
            </div>
          </div>
        </Card>

        {/* ---------- main tabs ---------- */}
        <Tabs defaultValue="banks">
          <TabsList className="w-full justify-start overflow-x-auto h-auto flex-nowrap sm:flex-wrap">
            <TabsTrigger value="banks" className="text-xs">
              Topic Banks ({pyqBanks.length})
            </TabsTrigger>
            <TabsTrigger value="board" className="text-xs">
              20-Day Board
            </TabsTrigger>
            <TabsTrigger value="ga" className="text-xs">
              GA + Maths
            </TabsTrigger>
            <TabsTrigger value="papers" className="text-xs">
              ES Papers ({esPapers.length})
            </TabsTrigger>
            <TabsTrigger value="phase2" className="text-xs">
              Days 21–40
            </TabsTrigger>
          </TabsList>

          {/* ===== TAB: banks ===== */}
          <TabsContent value="banks" className="mt-4 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Select
                value={clusterFilter}
                onValueChange={(v) => setClusterFilter(v as ClusterId | "all")}
              >
                <SelectTrigger className="h-8 w-[220px] text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All clusters</SelectItem>
                  {(Object.keys(CLUSTER_META) as ClusterId[]).map((c) => (
                    <SelectItem key={c} value={c}>
                      {CLUSTER_META[c].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={prioFilter}
                onValueChange={(v) => setPrioFilter(v as BankPriority | "all")}
              >
                <SelectTrigger className="h-8 w-[150px] text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All priorities</SelectItem>
                  {(Object.keys(PRIORITY_META) as BankPriority[]).map((p) => (
                    <SelectItem key={p} value={p}>
                      {PRIORITY_META[p].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className="text-xs text-muted-foreground ml-auto">
                {visibleBanks.length} of {pyqBanks.length} banks
              </span>
            </div>

            {/* cluster summary strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {totals.map((t) => {
                const Icon = CLUSTER_ICON[t.cluster];
                return (
                  <button
                    key={t.cluster}
                    onClick={() =>
                      setClusterFilter((c) => (c === t.cluster ? "all" : t.cluster))
                    }
                    className={cn(
                      "flex items-center gap-2 rounded-lg border p-2.5 text-left transition-colors hover:bg-accent",
                      clusterFilter === t.cluster && "border-teal-500/60 bg-teal-500/5"
                    )}
                    aria-pressed={clusterFilter === t.cluster}
                  >
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: CLUSTER_META[t.cluster].color }}
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium truncate">
                        {CLUSTER_META[t.cluster].short}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.questions} Qs · {t.banks}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 max-h-[62vh] overflow-y-auto pr-1
              [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-muted-foreground/25">
              {visibleBanks.map((b) => (
                <BankCard key={b.id} bank={b} />
              ))}
            </div>
          </TabsContent>

          {/* ===== TAB: 20-day board ===== */}
          <TabsContent value="board" className="mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 max-h-[64vh] overflow-y-auto pr-1
              [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-muted-foreground/25">
              {arrangedDays.map((d) => {
                const banks = d.banks.map((id) => getBank(id)).filter((b): b is PyqBank => !!b);
                const critical = banks.some((b) => b.priority === "critical");
                return (
                  <Card
                    key={d.day}
                    className={cn(
                      "p-4 flex flex-col gap-2.5",
                      d.day === 1 && "border-teal-500/50 ring-1 ring-teal-500/30",
                      critical && "border-l-2 border-l-red-500/50"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold text-white"
                          style={{
                            backgroundColor:
                              banks[0] && CLUSTER_META[banks[0].cluster].color,
                          }}
                        >
                          {d.day}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {CLUSTER_META[PHASE_CLUSTER[d.phase]].short} phase
                        </span>
                      </div>
                      <Badge variant="outline" className="text-[10px]">
                        {banks.reduce((s, b) => s + b.questions, 0)} Q bank
                      </Badge>
                    </div>
                    <h4 className="text-sm font-semibold leading-snug">
                      {d.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">
                      {d.focus}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-auto pt-1">
                      {banks.map((b) => (
                        <Tooltip key={b.id}>
                          <TooltipTrigger asChild>
                            <span
                              className="inline-flex items-center rounded-full border px-1.5 py-0.5 text-[9px] font-medium cursor-default"
                              style={{
                                borderColor: `${CLUSTER_META[b.cluster].color}55`,
                                color: CLUSTER_META[b.cluster].color,
                              }}
                            >
                              {b.title.length > 22
                                ? `${b.title.slice(0, 22)}…`
                                : b.title}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent className="text-xs max-w-[240px]">
                            {b.title} — {b.questions} Qs ({b.yearFrom}–{b.yearTo})
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground border-t pt-2">
                      <span>{d.solveMinutes} min solve block</span>
                      <span className="capitalize">
                        GA: {d.gaDrill === "test" ? "mock drill" : d.gaDrill}
                      </span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* ===== TAB: GA + Maths parallel tracks ===== */}
          <TabsContent value="ga" className="mt-4 flex flex-col gap-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {banksByCluster("ga").map((b) => (
                <BankCard key={b.id} bank={b} />
              ))}
            </div>
            <Card className="p-5 border-violet-500/30 bg-gradient-to-br from-violet-500/[0.05] to-transparent">
              <h3 className="font-semibold flex items-center gap-2">
                <Brain className="h-4 w-4 text-violet-500" />
                GA parallel drill — 15 min, every single day
              </h3>
              <div className="grid sm:grid-cols-3 gap-3 mt-3 text-sm">
                <div className="rounded-lg border p-3">
                  <p className="font-medium text-xs">Days 1–7 · Numerical</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Ratios, work-rate, sequences. 61-Q bank → ~9 Qs/day.
                  </p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="font-medium text-xs">Days 8–14 · Logical</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Syllogisms, calendars, directions. 34-Q bank → ~5 Qs/day.
                  </p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="font-medium text-xs">Days 15–20 · Verbal</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Grammar + word pairs. 24-Q bank → ~4 Qs/day, then repeat.
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Why this matters: GA gives 7–13 questions ≈ 10–17 marks{" "}
                <em>every single year</em> with zero dependency on the technical
                syllabus — it is the fastest route to your GA+Maths 24+ target.
              </p>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {banksByCluster("emath").map((b) => (
                <BankCard key={b.id} bank={b} />
              ))}
            </div>
            <Card className="p-5 border-pink-500/30 bg-gradient-to-br from-pink-500/[0.05] to-transparent">
              <h3 className="font-semibold flex items-center gap-2">
                <Sigma className="h-4 w-4 text-pink-600" />
                Maths drill track — 20 min, 3×/week (your 90%-covered lane)
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 mt-3 text-sm">
                <div className="rounded-lg border p-3">
                  <p className="font-medium text-xs">
                    Lane A · Linear Algebra — CE primary (73 Qs)
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Eigenvalues, rank, system consistency. EE/ME/ECE banks only
                    as volume reps when a family feels shaky.
                  </p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="font-medium text-xs">
                    Lane B · Differential Equations — CE primary (53 Qs)
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    First/second-order ODEs, exact equations. Volume banks
                    after the CE set is automatic.
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Your maths is already ~90% covered — so this is a{" "}
                <strong>drill lane, not a study lane</strong>: timed solving to
                lock speed, with the Error Lock Book catching any rust.
                ES Sec-1 maths + GA together carry your 24+ marks target.
              </p>
            </Card>
          </TabsContent>

          {/* ===== TAB: ES papers ===== */}
          <TabsContent value="papers" className="mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {esPapers.map((p) => (
                <Card key={p.year} className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-teal-600" />
                      <span className="font-semibold text-sm">
                        GATE ES {p.year}
                      </span>
                    </div>
                    {p.year === 2026 && (
                      <Badge className="bg-teal-600 text-white text-[10px]">
                        <Sparkles className="h-3 w-3 mr-0.5" /> newest
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {p.questions} questions · Shift-1 official paper
                  </p>
                  <p className="text-xs text-muted-foreground/80 italic mt-auto">
                    {p.role}
                  </p>
                </Card>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4 max-w-3xl leading-relaxed">
              These six papers are the Phase-2 engine: during Days 21–40 each
              section (6/7/8/9) is studied <em>only</em> to the depth the ES
              papers demand, and the papers themselves become timed sectional
              mocks. The 2026 paper is treated as the closest predictor of the
              2027 pattern.
            </p>
          </TabsContent>

          {/* ===== TAB: phase 2 ===== */}
          <TabsContent value="phase2" className="mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  d: "Days 21–23",
                  bank: "env-air",
                  title: "Air Pollution",
                  detail:
                    "9-Q bank first, then ES Sec 6 scope: meteorology, plume behaviour, APCDs, national standards. ES papers 2021→2026 sectionals.",
                },
                {
                  d: "Days 24–26",
                  bank: "env-solid-waste",
                  title: "Solid & Hazardous Waste",
                  detail:
                    "6-Q bank + SWM Rules 2016, landfill design, compost/energy. ES Sec 7 sectionals.",
                },
                {
                  d: "Days 27–28",
                  bank: "env-noise",
                  title: "Noise Pollution",
                  detail:
                    "dB maths (3-Q bank) + ES Sec 9 full scope in one afternoon. Low cost, fixed marks.",
                },
                {
                  d: "Days 29–40",
                  bank: null,
                  title: "Sec 8 + ES-only scope + full mocks",
                  detail:
                    "Environmental management basics (EIA, ISO 14001, climate) from the 6 ES papers — study only what the papers test, then full-paper mocks 2021→2026 under 3-h timing.",
                },
              ].map((blk) => {
                const bank = blk.bank ? getBank(blk.bank) : undefined;
                return (
                  <Card key={blk.d} className="p-4 flex flex-col gap-2">
                    <Badge
                      variant="outline"
                      className="text-[10px] w-fit border-red-500/40 text-red-600 dark:text-red-400"
                    >
                      {blk.d}
                    </Badge>
                    <h4 className="text-sm font-semibold">{blk.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {blk.detail}
                    </p>
                    {bank && (
                      <Badge variant="outline" className="text-[10px] w-fit">
                        {bank.questions} CE PYQs loaded
                      </Badge>
                    )}
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  );
}