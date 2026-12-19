"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Droplets,
  PlayCircle,
  PenLine,
  Timer,
  Layers,
  Play,
  BookOpen,
  MousePointerClick,
  MonitorPlay,
  ListChecks,
  RefreshCw,
  Target,
  CalendarDays,
  AlertTriangle,
  CheckCircle2,
  Gauge,
  Scale,
  ChevronRight,
  Video,
  FlaskConical,
  Zap,
  ClipboardCheck,
  Wrench,
  Scissors,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  LINEAR_DAYS,
  TEST_SUITE,
  WEEKS,
  SCOPE_ROWS,
  TIME_ACCOUNTING,
  CHAPTER_META,
  KIND_BUCKET,
  daySplit,
  fmtMin,
  type PlanBlock,
  type BlockKind,
  type LinearDay,
  type TestEvent,
} from "@/lib/data/linear-water-plan";
import {
  SYLLABUS_AUDIT,
  AUDIT_SECTIONS,
  AUDIT_STATS,
  AUDIT_SKIPS,
  type AuditStatus,
} from "@/lib/data/water-syllabus-audit";

/* ---------------------------------------------------------------- */
/* Block-kind presentation                                           */
/* ---------------------------------------------------------------- */

const KIND_META: Record<
  BlockKind,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    iconBg: string;
    bucket: "teach" | "practice";
  }
> = {
  lecture: {
    label: "Lecture",
    icon: Play,
    iconBg: "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
    bucket: "teach",
  },
  study: {
    label: "Study",
    icon: BookOpen,
    iconBg: "bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300",
    bucket: "teach",
  },
  "solve-along": {
    label: "Solve-along video",
    icon: MousePointerClick,
    iconBg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    bucket: "practice",
  },
  "test-video": {
    label: "Test video",
    icon: MonitorPlay,
    iconBg: "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
    bucket: "practice",
  },
  drill: {
    label: "PYQ drill",
    icon: PenLine,
    iconBg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    bucket: "practice",
  },
  "timed-test": {
    label: "Timed test",
    icon: Timer,
    iconBg: "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
    bucket: "practice",
  },
  review: {
    label: "Review",
    icon: ListChecks,
    iconBg: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    bucket: "practice",
  },
  revision: {
    label: "Revision",
    icon: RefreshCw,
    iconBg: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    bucket: "practice",
  },
};

const TIER_META: Record<
  TestEvent["tier"],
  { label: string; chip: string; icon: React.ComponentType<{ className?: string }> }
> = {
  chapter: {
    label: "Chapter test",
    chip: "border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-800 dark:bg-orange-950/40 dark:text-orange-300",
    icon: FlaskConical,
  },
  sectional: {
    label: "Sectional",
    chip: "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300",
    icon: Layers,
  },
  mock: {
    label: "Full mock",
    chip: "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-700 dark:border-fuchsia-800 dark:bg-fuchsia-950/40 dark:text-fuchsia-300",
    icon: Zap,
  },
};

const AUDIT_STATUS_META: Record<
  AuditStatus,
  { label: string; chip: string; icon: React.ComponentType<{ className?: string }> }
> = {
  covered: {
    label: "Covered",
    chip: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
    icon: CheckCircle2,
  },
  patched: {
    label: "Patched",
    chip: "border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300",
    icon: Wrench,
  },
  partial: {
    label: "Thin",
    chip: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
    icon: AlertTriangle,
  },
  skipped: {
    label: "Skipped",
    chip: "border-zinc-300 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400",
    icon: Scissors,
  },
};

/* ---------------------------------------------------------------- */
/* Small pieces                                                      */
/* ---------------------------------------------------------------- */

function Scorecard({
  icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  tone?: "good" | "warn";
}) {
  return (
    <Card
      className={cn(
        "gap-0 rounded-xl border-border/80 p-3 py-2.5",
        tone === "good" &&
          "border-emerald-300/70 bg-emerald-50/60 dark:border-emerald-800/60 dark:bg-emerald-950/30",
        tone === "warn" &&
          "border-amber-300/70 bg-amber-50/60 dark:border-amber-800/60 dark:bg-amber-950/30"
      )}
    >
      <div className="flex items-center gap-1.5 text-muted-foreground">
        {icon}
        <span className="text-[10px] font-semibold uppercase tracking-wide">{label}</span>
      </div>
      <div className="mt-1 text-lg font-extrabold leading-none tabular-nums">{value}</div>
      <div className="mt-1 text-[10.5px] leading-tight text-muted-foreground">{sub}</div>
    </Card>
  );
}

function SplitBar({
  teach,
  practice,
  height = "h-3",
}: {
  teach: number;
  practice: number;
  height?: string;
}) {
  const total = teach + practice || 1;
  return (
    <div
      className={cn("flex w-full overflow-hidden rounded-full bg-muted", height)}
      role="img"
      aria-label={`Teaching ${Math.round((teach / total) * 100)} percent, practice ${Math.round((practice / total) * 100)} percent`}
    >
      <div
        className="h-full bg-sky-500 transition-all"
        style={{ width: `${(teach / total) * 100}%` }}
      />
      <div
        className="h-full bg-emerald-500 transition-all"
        style={{ width: `${(practice / total) * 100}%` }}
      />
    </div>
  );
}

function BlockRow({ block }: { block: PlanBlock }) {
  const meta = KIND_META[block.kind];
  const Icon = meta.icon;
  const isTeach = KIND_BUCKET[block.kind] === "teach";
  return (
    <li className="flex gap-2.5 px-3 py-2.5 sm:px-3.5">
      <div
        className={cn(
          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
          meta.iconBg
        )}
        title={meta.label}
      >
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[12.5px] font-semibold leading-snug">{block.title}</span>
          {block.ref ? (
            <Badge
              variant="outline"
              className={cn(
                "h-[18px] shrink-0 px-1.5 font-mono text-[9.5px] font-semibold",
                isTeach
                  ? "border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
                  : "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
              )}
            >
              <Video className="mr-0.5 h-2.5 w-2.5" />
              {block.ref}
            </Badge>
          ) : null}
          {block.source && !block.ref ? (
            <Badge
              variant="outline"
              className="h-[18px] shrink-0 px-1.5 text-[9.5px] font-medium text-muted-foreground"
            >
              {block.source}
            </Badge>
          ) : null}
          <span
            className={cn(
              "ml-auto shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums",
              isTeach
                ? "bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-200"
                : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200"
            )}
            aria-label={`${block.minutes} minutes`}
          >
            {block.minutes}m
          </span>
        </div>
        {block.detail ? (
          <p className="mt-0.5 text-[11.5px] leading-snug text-muted-foreground">
            {block.detail}
          </p>
        ) : null}
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {block.source && block.ref ? (
            <Badge
              variant="outline"
              className="h-[17px] border-border/70 bg-muted/50 px-1.5 font-mono text-[9.5px] font-semibold text-muted-foreground"
            >
              {block.source}
            </Badge>
          ) : null}
          {typeof block.pyqs === "number" && block.pyqs > 0 ? (
            <Badge
              variant="outline"
              className="h-[17px] border-emerald-300 bg-emerald-50 px-1.5 text-[9.5px] font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              {block.pyqs} PYQs
            </Badge>
          ) : null}
          {block.test ? (
            <>
              <Badge
                variant="outline"
                className="h-[17px] border-orange-300 bg-orange-50 px-1.5 text-[9.5px] font-bold text-orange-700 dark:border-orange-800 dark:bg-orange-950/50 dark:text-orange-300"
              >
                <Timer className="mr-0.5 h-2.5 w-2.5" />
                {block.test.questions}Q / {block.test.minutes}m
              </Badge>
              <Badge
                variant="outline"
                className="h-[17px] border-rose-300 bg-rose-50 px-1.5 text-[9.5px] font-bold text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
              >
                pass ≥ {block.test.passPct}%
              </Badge>
              <span className="text-[10px] text-muted-foreground">{block.test.scope}</span>
            </>
          ) : null}
          {block.kind === "solve-along" ? (
            <Badge
              variant="outline"
              className="h-[17px] border-emerald-400 bg-emerald-100 px-1.5 text-[9.5px] font-bold text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200"
            >
              COUNTS AS PRACTICE
            </Badge>
          ) : null}
          {block.kind === "test-video" ? (
            <Badge
              variant="outline"
              className="h-[17px] border-orange-400 bg-orange-100 px-1.5 text-[9.5px] font-bold text-orange-800 dark:border-orange-700 dark:bg-orange-900/60 dark:text-orange-200"
            >
              COUNTS AS TESTING
            </Badge>
          ) : null}
        </div>
      </div>
    </li>
  );
}

function DayCard({ day, index }: { day: LinearDay; index: number }) {
  const chapter = CHAPTER_META[day.chapter];
  const split = daySplit(day);
  const isTestDay = day.blocks.some(
    (b) => b.kind === "timed-test" || b.kind === "test-video"
  );
  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.25) }}
      className={cn(
        "overflow-hidden rounded-xl border bg-card shadow-sm",
        isTestDay
          ? "border-amber-300/80 dark:border-amber-800/70"
          : "border-border/80"
      )}
    >
      {/* header */}
      <div className="flex items-stretch">
        <div
          className={cn("w-1.5 shrink-0", chapter.stripe)}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 px-3 py-2.5 sm:px-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <span
              className={cn(
                "rounded-lg px-2 py-1 font-mono text-[11px] font-extrabold tabular-nums",
                isTestDay
                  ? "bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-200"
                  : "bg-muted text-foreground"
              )}
            >
              D{day.d}
            </span>
            <h3 className="min-w-0 text-[13.5px] font-bold leading-tight sm:text-sm">
              {day.title}
            </h3>
            <Badge
              variant="outline"
              className={cn("h-[19px] shrink-0 px-1.5 text-[9.5px] font-semibold", chapter.chip)}
            >
              <span className={cn("mr-1 h-1.5 w-1.5 rounded-full", chapter.dot)} />
              {chapter.label}
            </Badge>
            <span className="ml-auto shrink-0 text-[10px] font-medium text-muted-foreground">
              Week {day.week}
            </span>
          </div>
          <p className="mt-1 flex items-start gap-1.5 text-[11.5px] leading-snug text-muted-foreground">
            <Target className="mt-[1px] h-3 w-3 shrink-0 text-rose-500" />
            <span>
              <span className="font-semibold text-foreground/80">Mastery target:</span>{" "}
              {day.focus}
            </span>
          </p>
        </div>
      </div>
      {/* blocks */}
      <ul className="divide-y divide-border/60 border-t border-border/60 bg-muted/20">
        {day.blocks.map((b) => (
          <BlockRow key={day.d + "-" + b.title} block={b} />
        ))}
      </ul>
      {/* footer split */}
      <div className="flex items-center gap-2.5 border-t border-border/60 bg-card px-3 py-2 sm:px-4">
        <span className="shrink-0 font-mono text-[9.5px] font-bold uppercase tracking-wide text-sky-600 dark:text-sky-400">
          Teach {fmtMin(split.teach)}
        </span>
        <SplitBar teach={split.teach} practice={split.practice} height="h-1.5" />
        <span className="shrink-0 font-mono text-[9.5px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
          Practice {fmtMin(split.practice)}
        </span>
      </div>
    </motion.li>
  );
}

/* ---------------------------------------------------------------- */
/* Main view                                                         */
/* ---------------------------------------------------------------- */

export function Month1PlanView() {
  const acc = TIME_ACCOUNTING;
  const practicePctExact = Math.round((acc.practiceMinutes / acc.totalMinutes) * 1000) / 10;
  const clusterTotal = acc.clusters.practicing.minutes + acc.clusters.testing.minutes + acc.clusters.revising.minutes;
  const [auditFilter, setAuditFilter] = React.useState<"all" | AuditStatus>("all");
  const auditCounts: Record<"all" | AuditStatus, number> = {
    all: AUDIT_STATS.totalTopics,
    covered: AUDIT_STATS.covered,
    patched: AUDIT_STATS.patched,
    partial: AUDIT_STATS.partial,
    skipped: AUDIT_STATS.skipped,
  };

  return (
    <div className="mx-auto w-full max-w-7xl pb-12">
      {/* ============ HERO ============ */}
      <div className="border-b border-border pb-5">
        <div className="flex flex-wrap items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-sm">
            <Droplets className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1 basis-56 sm:basis-72">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Linear 30-Day Water Engineering Plan
            </h1>
            <p className="mt-1 text-[13px] text-muted-foreground sm:text-sm">
              Day 1 → Day 30 straight through Section 4 + Section 5 + every prerequisite
              (water chemistry, FM, hydraulics, hydrology, water quality).{" "}
              <span className="font-semibold text-foreground">
                120 minutes every day — no jumps, no gaps
              </span>
              , ending in a full-water mock at GATE pace.
            </p>
          </div>
          <Badge
            variant="outline"
            className="shrink-0 border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Practice cluster ≈ {practicePctExact}% — floor met
          </Badge>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          <Scorecard
            icon={<CalendarDays className="h-4 w-4" />}
            label="Duration"
            value="30d"
            sub="2h/day = 60h total"
          />
          <Scorecard
            icon={<PlayCircle className="h-4 w-4" />}
            label="Teaching"
            value={`${acc.teachHours}h`}
            sub={`${acc.teachingVideos} concept videos + study blocks (hydro ×2 + membrane)`}
          />
          <Scorecard
            icon={<PenLine className="h-4 w-4" />}
            label="Practice cluster"
            value={`${acc.practiceHours}h`}
            sub={`${practicePctExact}% — testing + practicing + revising`}
            tone="good"
          />
          <Scorecard
            icon={<Timer className="h-4 w-4" />}
            label="Timed events"
            value={String(acc.timedEvents)}
            sub="5 chapter + 2 sectional + 1 mock"
          />
          <Scorecard
            icon={<Video className="h-4 w-4" />}
            label="Videos mapped"
            value={String(acc.videosMapped)}
            sub={`${acc.teachingVideos} teaching + ${acc.practiceVideoCount} practice-oriented (#27 released)`}
          />
          <Scorecard
            icon={<Zap className="h-4 w-4" />}
            label="Questions"
            value={`${acc.questionsTarget}+`}
            sub="drills + timed tests + solve-alongs"
          />
        </div>
      </div>

      {/* ============ TIME ACCOUNTING (the user's rule, explicit) ============ */}
      <section className="mt-6" aria-labelledby="acc-heading">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 text-primary" />
          <h2 id="acc-heading" className="text-base font-bold tracking-tight sm:text-lg">
            Time Accounting — the 50% rule, post-triage
          </h2>
        </div>
        <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
          <span className="font-semibold text-foreground">Your rule, applied:</span> practice =
          <span className="font-semibold text-emerald-600 dark:text-emerald-400"> testing + practicing + revising together</span> ≥ 50% of
          the 60h — not just drills. Lecture videos that{" "}
          <span className="font-semibold text-foreground">are totally practice</span> (numerical
          solve-along marathons + P1&apos;s chapter-test videos) count toward PRACTICE, never
          lecture time.{" "}
          <span className="font-semibold text-rose-600 dark:text-rose-400">Post-triage:</span> the
          22+/25 cut list released 465m of zero-PYQ teaching and reinvested every minute as drill
          reps — practice now clears the 50% floor at 60.6%.
        </p>

        <div className="mt-3 grid gap-3 lg:grid-cols-5">
          {/* main split */}
          <Card className="rounded-xl border-border/80 p-4 lg:col-span-2">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Whole plan · 60h
              </span>
              <span className="font-mono text-[11px] font-bold text-muted-foreground">
                {acc.totalMinutes}m
              </span>
            </div>
            <div className="mt-3">
              <SplitBar teach={acc.teachMinutes} practice={acc.practiceMinutes} height="h-4" />
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-sky-50 p-2.5 dark:bg-sky-950/40">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">
                  <PlayCircle className="h-3 w-3" /> Teaching
                </div>
                <div className="mt-0.5 text-lg font-extrabold tabular-nums text-sky-800 dark:text-sky-200">
                  {acc.teachHours}h
                </div>
                <div className="text-[10px] text-sky-700/80 dark:text-sky-300/80">
                  {acc.teachPct}% — every minute maps to asked content
                </div>
              </div>
              <div className="rounded-lg bg-emerald-50 p-2.5 dark:bg-emerald-950/40">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                  <PenLine className="h-3 w-3" /> Practice cluster
                </div>
                <div className="mt-0.5 text-lg font-extrabold tabular-nums text-emerald-800 dark:text-emerald-200">
                  {acc.practiceHours}h
                </div>
                <div className="text-[10px] text-emerald-700/80 dark:text-emerald-300/80">
                  {acc.practicePct}% — 50% floor exceeded via triage
                </div>
              </div>
            </div>
          </Card>

          {/* cluster breakdown */}
          <Card className="rounded-xl border-border/80 p-4 lg:col-span-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Practice cluster breakdown · {fmtMin(clusterTotal)}
              </span>
              <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                = {practicePctExact}% of plan
              </span>
            </div>
            <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label="Practice cluster split bar">
              <div className="h-full bg-emerald-500" style={{ width: `${(acc.clusters.practicing.minutes / clusterTotal) * 100}%` }} />
              <div className="h-full bg-orange-500" style={{ width: `${(acc.clusters.testing.minutes / clusterTotal) * 100}%` }} />
              <div className="h-full bg-amber-400" style={{ width: `${(acc.clusters.revising.minutes / clusterTotal) * 100}%` }} />
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <ClusterCell
                color="bg-emerald-500"
                label="Practicing"
                hours={acc.clusters.practicing.hours}
                minutes={acc.clusters.practicing.minutes}
                detail="PYQ drill sets (daily) + 5 solve-along numerical videos"
              />
              <ClusterCell
                color="bg-orange-500"
                label="Testing"
                hours={acc.clusters.testing.hours}
                minutes={acc.clusters.testing.minutes}
                detail="6 timed tests + P1 #72 / #74 chapter-test videos"
              />
              <ClusterCell
                color="bg-amber-400"
                label="Revising"
                hours={acc.clusters.revising.hours}
                minutes={acc.clusters.revising.minutes}
                detail="Post-test reviews + error logs + flashcards + mastery blitz"
              />
            </div>
          </Card>
        </div>

        {/* practice-videos callout */}
        <Card className="mt-3 rounded-xl border-emerald-300/70 bg-emerald-50/50 p-3.5 dark:border-emerald-800/60 dark:bg-emerald-950/20">
          <div className="flex flex-wrap items-start gap-2">
            <MousePointerClick className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-semibold text-emerald-900 dark:text-emerald-100">
                7 videos that ARE practice — counted in the practice bucket, not lecture time:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {acc.practiceVideos.map((v) => (
                  <Badge
                    key={v.ref}
                    variant="outline"
                    className="border-emerald-300 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
                  >
                    {v.ref}
                    <span className="ml-1 font-sans font-medium opacity-70">{v.what}</span>
                  </Badge>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-emerald-800/80 dark:text-emerald-200/70">
                #17, #20, #25, #42, #51 are numerical solve-along marathons (pause &amp; solve) →{" "}
                <b>practicing</b>. #72, #74 are Mrigank&apos;s own chapter tests watched at 1.0x →{" "}
                <b>testing</b>. Days that mix lecture + practice are intentional — and post-triage
                the released teach minutes pushed practice past the 50% floor (every cut minute
                became a drill rep on an every-year family).
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* ============ TIMED TEST SUITE ============ */}
      <section className="mt-7" aria-labelledby="tests-heading">
        <div className="flex items-center gap-2">
          <Timer className="h-4 w-4 text-primary" />
          <h2 id="tests-heading" className="text-base font-bold tracking-tight sm:text-lg">
            Timed Test Suite — every event is time-bounded
          </h2>
        </div>
        <p className="mt-1 text-[12px] text-muted-foreground sm:text-[13px]">
          Chapter tests + sectionals + mock, each with a question count, a minute limit and an
          80% pass line. Fail a line → the error log feeds the next day before you advance.
          The goal: <span className="font-semibold text-foreground">100% scoring capability</span>{" "}
          in these chapters.
        </p>
        <ol className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {TEST_SUITE.map((t, i) => {
            const tier = TIER_META[t.tier];
            const TierIcon = tier.icon;
            return (
              <motion.li
                key={t.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
              >
                <Card className="h-full gap-0 rounded-xl border-border/80 p-3.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-md bg-muted font-mono text-[10px] font-extrabold">
                      D{t.day}
                    </div>
                    <Badge variant="outline" className={cn("h-[19px] gap-1 px-1.5 text-[9.5px] font-bold", tier.chip)}>
                      <TierIcon className="h-2.5 w-2.5" />
                      {tier.label}
                    </Badge>
                    <span className="ml-auto font-mono text-[10px] font-bold text-muted-foreground">
                      {t.id}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] font-bold leading-tight">{t.name}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {t.questions ? (
                      <Badge variant="outline" className="h-[18px] border-border bg-muted/50 px-1.5 font-mono text-[10px] font-bold">
                        {t.questions}Q
                      </Badge>
                    ) : null}
                    <Badge variant="outline" className="h-[18px] border-orange-300 bg-orange-50 px-1.5 font-mono text-[10px] font-bold text-orange-700 dark:border-orange-800 dark:bg-orange-950/50 dark:text-orange-300">
                      <Timer className="mr-0.5 h-2.5 w-2.5" />
                      {t.minutes}m
                    </Badge>
                    <Badge variant="outline" className="h-[18px] border-rose-300 bg-rose-50 px-1.5 font-mono text-[10px] font-bold text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
                      ≥{t.passPct}%
                    </Badge>
                    {t.video ? (
                      <Badge variant="outline" className="h-[18px] border-sky-300 bg-sky-50 px-1.5 font-mono text-[10px] font-bold text-sky-700 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300">
                        {t.video}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{t.scope}</p>
                </Card>
              </motion.li>
            );
          })}
        </ol>
      </section>

      {/* ============ WEEK RAIL ============ */}
      <section className="mt-7" aria-labelledby="weeks-heading">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-primary" />
          <h2 id="weeks-heading" className="text-base font-bold tracking-tight sm:text-lg">
            The 5-Week Linear Arc
          </h2>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {WEEKS.map((w) => {
            const total = w.teachMin + w.practiceMin;
            const pPct = Math.round((w.practiceMin / total) * 100);
            return (
              <Card key={w.week} className="gap-0 rounded-xl border-border/80 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold text-primary">
                    W{w.week}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-muted-foreground">
                    {w.days} · {fmtMin(total)}
                  </span>
                </div>
                <p className="mt-1.5 text-[12.5px] font-bold leading-tight">{w.title}</p>
                <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{w.focus}</p>
                <div className="mt-2.5">
                  <SplitBar teach={w.teachMin} practice={w.practiceMin} height="h-1.5" />
                  <div className="mt-1 flex justify-between font-mono text-[9.5px] font-bold">
                    <span className="text-sky-600 dark:text-sky-400">
                      teach {fmtMin(w.teachMin)}
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      practice {fmtMin(w.practiceMin)} · {pPct}%
                    </span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Early weeks lean teaching (concepts first); later weeks lean practice — the arc ends
          at 100% practice. The <b>whole-plan</b> split is what holds at ~50/50.
        </p>
      </section>

      {/* ============ 30-DAY CALENDAR ============ */}
      <section className="mt-7" aria-labelledby="cal-heading">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-primary" />
          <h2 id="cal-heading" className="text-base font-bold tracking-tight sm:text-lg">
            Day-by-Day Calendar — exactly 120 minutes each
          </h2>
        </div>
        <p className="mt-1 text-[12px] text-muted-foreground sm:text-[13px]">
          Every lecture you&apos;ll watch that day is mapped (playlist ref + speed). Timed tests
          carry their Q/min/pass spec. Solve-along videos are tagged{" "}
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            COUNTS AS PRACTICE
          </span>
          .
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {WEEKS.map((w) => (
            <a
              key={w.week}
              href={`#plan-week-${w.week}`}
              className="rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Jump to W{w.week}
            </a>
          ))}
        </div>

        <div className="mt-4 space-y-6">
          {WEEKS.map((w) => (
            <div key={w.week} id={`plan-week-${w.week}`} className="scroll-mt-24">
              <div className="sticky top-3 z-10 -mx-1 mb-2.5 flex items-center gap-2.5 rounded-lg border border-border/70 bg-background/95 px-3 py-2 backdrop-blur-sm">
                <span className="rounded-md bg-primary px-2 py-0.5 font-mono text-[10.5px] font-extrabold text-primary-foreground">
                  WEEK {w.week}
                </span>
                <span className="min-w-0 truncate text-[12px] font-bold">{w.title}</span>
                <span className="ml-auto hidden shrink-0 text-[10.5px] text-muted-foreground sm:block">
                  {w.days}
                </span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              </div>
              <ol className="space-y-2.5">
                {LINEAR_DAYS.filter((d) => d.week === w.week).map((d, i) => (
                  <DayCard key={d.d} day={d} index={i} />
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* ============ SCOPE COVERAGE ============ */}
      <section className="mt-8" aria-labelledby="scope-heading">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-primary" />
          <h2 id="scope-heading" className="text-base font-bold tracking-tight sm:text-lg">
            Scope Coverage — everything water engineering
          </h2>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {SCOPE_ROWS.map((row) => (
            <Card
              key={row.label}
              className={cn(
                "gap-0 rounded-xl p-3.5",
                row.status === "gap"
                  ? "border-amber-300/80 bg-amber-50/50 dark:border-amber-800/60 dark:bg-amber-950/20"
                  : "border-border/80"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[13px] font-bold leading-tight">{row.label}</p>
                {row.status === "covered" ? (
                  <Badge variant="outline" className="h-[19px] shrink-0 gap-1 border-emerald-300 bg-emerald-50 px-1.5 text-[9.5px] font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <CheckCircle2 className="h-2.5 w-2.5" /> COVERED
                  </Badge>
                ) : (
                  <Badge variant="outline" className="h-[19px] shrink-0 gap-1 border-amber-400 bg-amber-100 px-1.5 text-[9.5px] font-bold text-amber-800 dark:border-amber-700 dark:bg-amber-900/60 dark:text-amber-200">
                    <AlertTriangle className="h-2.5 w-2.5" /> GAP
                  </Badge>
                )}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <Badge variant="outline" className="h-[18px] border-border bg-muted/50 px-1.5 font-mono text-[10px] font-bold">
                  teach {fmtMin(row.teachMin)}
                </Badge>
                <Badge variant="outline" className="h-[18px] border-emerald-300 bg-emerald-50 px-1.5 font-mono text-[10px] font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                  practice {fmtMin(row.practiceMin)}
                </Badge>
              </div>
              <p className="mt-1.5 font-mono text-[10.5px] font-semibold text-muted-foreground">
                {row.source}
              </p>
              {row.note ? (
                <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{row.note}</p>
              ) : null}
            </Card>
          ))}
        </div>
      </section>

      {/* ============ OFFICIAL SYLLABUS AUDIT ============ */}
      <section className="mt-8" aria-labelledby="audit-heading">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-primary" />
          <h2 id="audit-heading" className="text-base font-bold tracking-tight sm:text-lg">
            Official Syllabus Audit — every topic, chapter, unit, section
          </h2>
        </div>
        <p className="mt-1 max-w-4xl text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
          The Water Engineering cluster checked against the official GATE ES syllabus — Section 4 (Water
          Resources &amp; Environmental Engineering) + Section 5 (Water &amp; Wastewater Treatment &amp;
          Management) + the prerequisites you scoped (water chemistry, water microbiology, FM,
          hydrology).{" "}
          <span className="font-semibold text-foreground">
            Verdict: every unit is mapped — 0 true gaps remain.
          </span>{" "}
          The audit caught {AUDIT_STATS.patched} missing/thin topics and patched them straight into
          the plan; {AUDIT_STATS.skipped} low-ROI topics are deliberately skipped (documented below —
          restorable in ~{AUDIT_STATS.restoreHours}h if you want them).
        </p>

        {/* verdict stat cards */}
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          <Scorecard
            icon={<ClipboardCheck className="h-4 w-4" />}
            label="Topics audited"
            value={String(AUDIT_STATS.totalTopics)}
            sub={`${AUDIT_STATS.units} units · ${AUDIT_STATS.sectionsCovered}`}
          />
          <Scorecard
            icon={<CheckCircle2 className="h-4 w-4" />}
            label="Covered"
            value={String(AUDIT_STATS.covered)}
            sub="full lecture + drill depth"
            tone="good"
          />
          <Scorecard
            icon={<Wrench className="h-4 w-4" />}
            label="Patched"
            value={String(AUDIT_STATS.patched)}
            sub="were missing/thin → now in plan"
          />
          <Scorecard
            icon={<AlertTriangle className="h-4 w-4" />}
            label="Thin"
            value={String(AUDIT_STATS.partial)}
            sub="touched — watch in drills"
            tone="warn"
          />
          <Scorecard
            icon={<Scissors className="h-4 w-4" />}
            label="Skipped"
            value={String(AUDIT_STATS.skipped)}
            sub={`deliberate · restorable ~${AUDIT_STATS.restoreHours}h`}
          />
          <Scorecard
            icon={<Zap className="h-4 w-4" />}
            label="True gaps"
            value={String(AUDIT_STATS.trueGaps)}
            sub={`${AUDIT_STATS.fullDepthPct}% at full depth`}
            tone="good"
          />
        </div>

        {/* filter */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter audit topics by status">
          <span className="mr-0.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Filter
          </span>
          {(["all", "covered", "patched", "partial", "skipped"] as const).map((f) => {
            const active = auditFilter === f;
            const meta = f === "all" ? null : AUDIT_STATUS_META[f];
            return (
              <button
                key={f}
                type="button"
                onClick={() => setAuditFilter(f)}
                aria-pressed={active}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {meta ? meta.label : "All topics"} ({auditCounts[f]})
              </button>
            );
          })}
        </div>

        {/* sections */}
        {AUDIT_SECTIONS.map((sec) => {
          const units = SYLLABUS_AUDIT.filter(
            (u) =>
              u.section === sec.key &&
              (auditFilter === "all" || u.topics.some((t) => t.status === auditFilter))
          );
          if (units.length === 0) return null;
          return (
            <div key={sec.key} className="mt-4">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-[13px] font-extrabold tracking-tight">
                  {sec.label}
                </h3>
                <span className="text-[11px] text-muted-foreground">{sec.sub}</span>
              </div>
              <div className="mt-2 grid grid-cols-1 gap-2.5 lg:grid-cols-2 2xl:grid-cols-3">
                {units.map((u) => {
                  const topics =
                    auditFilter === "all"
                      ? u.topics
                      : u.topics.filter((t) => t.status === auditFilter);
                  return (
                    <Card key={u.id} className="gap-0 rounded-xl border-border/80 p-3.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-muted-foreground">
                          {u.id}
                        </span>
                        <p className="min-w-0 flex-1 text-[13px] font-bold leading-tight">
                          {u.title}
                        </p>
                        <Badge
                          variant="outline"
                          className="h-[18px] shrink-0 border-border bg-muted/50 px-1.5 font-mono text-[9.5px] font-bold text-muted-foreground"
                        >
                          {u.days}
                        </Badge>
                      </div>
                      <ul className="mt-2 divide-y divide-border/50">
                        {topics.map((t) => {
                          const meta = AUDIT_STATUS_META[t.status];
                          const TIcon = meta.icon;
                          return (
                            <li key={t.topic} className="flex items-start gap-2 py-1.5">
                              <Badge
                                variant="outline"
                                className={cn(
                                  "h-[18px] shrink-0 gap-1 px-1.5 text-[9px] font-bold",
                                  meta.chip
                                )}
                              >
                                <TIcon className="h-2.5 w-2.5" />
                                {meta.label}
                              </Badge>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-[11.5px] font-medium leading-snug">
                                    {t.topic}
                                  </p>
                                  {t.day !== null ? (
                                    <span className="shrink-0 rounded bg-muted px-1 py-0.5 font-mono text-[9px] font-extrabold tabular-nums">
                                      D{t.day}
                                    </span>
                                  ) : null}
                                </div>
                                <p className="mt-0.5 font-mono text-[9.5px] font-semibold leading-tight text-muted-foreground">
                                  {t.ref}
                                </p>
                                {t.note ? (
                                  <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground/90">
                                    {t.note}
                                  </p>
                                ) : null}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* deliberate skips */}
        <Card className="mt-4 rounded-xl border-border/80 bg-muted/20 p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <Scissors className="h-4 w-4 text-muted-foreground" />
            <p className="text-[13px] font-bold">
              The {AUDIT_STATS.skipped} deliberate skips — documented, restorable
            </p>
            <span className="text-[11px] text-muted-foreground">
              (3 entries below cover all 6 skipped topics)
            </span>
          </div>
          <div className="mt-2 space-y-1.5">
            {AUDIT_SKIPS.map((s) => (
              <div
                key={s.topic}
                className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded-lg border border-border/60 bg-card px-2.5 py-1.5"
              >
                <Badge
                  variant="outline"
                  className="h-[18px] shrink-0 border-border bg-muted/60 px-1.5 font-mono text-[9.5px] font-bold text-muted-foreground"
                >
                  {s.unit}
                </Badge>
                <span className="text-[12px] font-semibold">{s.topic}</span>
                <span className="basis-full text-[10.5px] leading-snug text-muted-foreground sm:basis-auto">
                  {s.why}
                </span>
                <span className="ml-auto shrink-0 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  restore: {s.restore}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px] leading-snug text-muted-foreground">
            Skips are decisions, not holes — every one has a restore path from playlists you already
            shared. Say the word and they slot back in (~{AUDIT_STATS.restoreHours}h at 1.75x,
            offset by trimming drills).
          </p>
        </Card>
      </section>

      {/* ============ METHOD FOOTER ============ */}
      <section className="mt-8">
        <Card className="rounded-xl border-border/80 bg-muted/30 p-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                <Gauge className="h-3.5 w-3.5" /> Playback speeds
              </p>
              <p className="mt-1.5 font-mono text-[11.5px] font-semibold leading-relaxed">
                {acc.rates}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Chapter-test videos (#72, #74) never get sped up — 1.0x, exam tempo.
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                <Video className="h-3.5 w-3.5" /> Sources (user-shared only)
              </p>
              <ul className="mt-1.5 space-y-1 text-[11.5px] leading-snug">
                <li>
                  <b>P1 Mrigank Full 2022</b> — backbone, 38 cherry-picked videos
                </li>
                <li>
                  <b>NEW-1 GATE Wallah FM Crash</b> — patch, FM-15 + FM-17 only
                </li>
                <li>
                  <b>Hydrology</b> — external structured study, no shared playlist covers it
                </li>
              </ul>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                <Target className="h-3.5 w-3.5" /> Mastery loop
              </p>
              <p className="mt-1.5 text-[11.5px] leading-snug text-muted-foreground">
                Learn (mapped video @ speed) → same-day PYQ drill → time-bounded chapter test
                with 80% line → error log → advance. Sectional + mock close the arc. Miss
                something → it returns in the next day&apos;s drill and the final mastery blitz.
              </p>
            </div>
          </div>
        </Card>
        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          30 days × 120 min = 3,600 minutes · teaching {acc.teachMinutes}m · practice cluster {acc.practiceMinutes}m ·
          every day audited to exactly 120 minutes · every official syllabus topic mapped.
        </p>
      </section>
    </div>
  );
}

function ClusterCell({
  color,
  label,
  hours,
  minutes,
  detail,
}: {
  color: string;
  label: string;
  hours: number;
  minutes: number;
  detail: string;
}) {
  return (
    <div className="rounded-lg border border-border/70 bg-card p-2.5">
      <div className="flex items-center gap-1.5">
        <span className={cn("h-2.5 w-2.5 rounded-full", color)} aria-hidden="true" />
        <span className="text-[11px] font-bold uppercase tracking-wide">{label}</span>
        <span className="ml-auto font-mono text-[12px] font-extrabold tabular-nums">
          {hours}h
        </span>
      </div>
      <div className="mt-0.5 font-mono text-[9.5px] text-muted-foreground">{minutes}m total</div>
      <p className="mt-1 text-[10.5px] leading-snug text-muted-foreground">{detail}</p>
    </div>
  );
}
