"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  subjects,
  getModulesBySubject,
  getTopicsByModule,
  totalNoteBlocks,
  totalFormulas,
  getTopic,
} from "@/lib/data";
import { learningBlocks, type TopicRole } from "@/lib/data/learning-blocks";
import { pyqBank } from "@/lib/data/pyq";
import { flashcards } from "@/lib/data/flashcards";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Calculator,
  FileQuestion,
  Layers3,
  TrendingUp,
  Target,
  Clock,
  ArrowRight,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Flame,
  RotateCw,
  Zap,
  CalendarCheck,
  Droplets,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SubjectId, ViewId } from "@/lib/types";
import {
  StudyStreakWidget,
  PerformanceWidget,
  WeeklyGoalWidget,
} from "@/components/views/study-stats";
import { RecommendationsWidget } from "@/components/views/recommendations-widget";
import { RevisionQueueWidget } from "@/components/views/revision-queue-widget";
import { StudyTimeWidget } from "@/components/views/study-timer";

/** Visual style + suggested minutes per topic role in a learning block */
const ROLE_STYLE: Record<
  TopicRole,
  { dot: string; badge: string; min: number }
> = {
  core: {
    dot: "bg-rose-500",
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400",
    min: 25,
  },
  support: {
    dot: "bg-amber-500",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
    min: 15,
  },
  fasttrack: {
    dot: "bg-sky-500",
    badge: "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400",
    min: 15,
  },
  minimal: {
    dot: "bg-muted-foreground/40",
    badge: "bg-muted text-muted-foreground",
    min: 10,
  },
};

export function DashboardView() {
  const subject = useNotesStore((s) => s.subject);
  const setSubject = useNotesStore((s) => s.setSubject);
  const setView = useNotesStore((s) => s.setView);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const readTopics = useNotesStore((s) => s.readTopics);
  const bookmarks = useNotesStore((s) => s.bookmarks);
  const answerHistory = useNotesStore((s) => s.answerHistory);
  const weakConcepts = useNotesStore((s) => s.weakConcepts);
  const quizHistory = useNotesStore((s) => s.quizHistory);
  const studiedTopics = useNotesStore((s) => s.studiedTopics);
  const difficultyLevel = useNotesStore((s) => s.difficultyLevel);
  const dailyGoalQuestions = useNotesStore((s) => s.dailyGoalQuestions);
  const sprintHistory = useNotesStore((s) => s.sprintHistory);
  const prepStartDate = useNotesStore((s) => s.prepStartDate);
  const ensurePrepStart = useNotesStore((s) => s.ensurePrepStart);
  const startFocusSprint = useNotesStore((s) => s.startFocusSprint);

  // Day-1 anchor: set prepStartDate on first ever visit
  React.useEffect(() => {
    ensurePrepStart();
  }, [ensurePrepStart]);

  const prepDay = React.useMemo(() => {
    if (!prepStartDate) return 1;
    const start = new Date(prepStartDate + "T00:00:00").getTime();
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return Math.max(1, Math.round((now.getTime() - start) / 86400000) + 1);
  }, [prepStartDate]);

  // Current learning block — first block whose core topics aren't all studied
  const currentBlock = React.useMemo(() => {
    for (const b of learningBlocks) {
      const coreIds = b.topics.filter((t) => t.role === "core").map((t) => t.topicId);
      if (coreIds.length === 0 || !coreIds.every((id) => studiedTopics.includes(id))) {
        return b;
      }
    }
    return learningBlocks[learningBlocks.length - 1];
  }, [studiedTopics]);

  const blockTopics = React.useMemo(
    () =>
      currentBlock.topics
        .map((bt) => ({ ...bt, topic: getTopic(bt.topicId) }))
        .filter((x) => x.topic),
    [currentBlock]
  );
  const blockStudiedCount = blockTopics.filter((bt) =>
    studiedTopics.includes(bt.topicId)
  ).length;
  const todaySprint = React.useMemo(() => {
    const todayStr = new Date().toDateString();
    return (
      [...sprintHistory]
        .reverse()
        .find(
          (s) =>
            s.label === currentBlock.title &&
            new Date(s.finishedAt).toDateString() === todayStr
        ) ?? null
    );
  }, [sprintHistory, currentBlock]);

  // Calculate today's results (FIX: store writes answeredAt, not timestamp)
  const today = new Date().toDateString();
  const todayAnswers = Object.values(answerHistory || {}).filter(
    (a) => a && new Date(a.answeredAt).toDateString() === today
  );
  const todayCorrect = todayAnswers.filter((a) => a.correct).length;
  const todayWrong = todayAnswers.length - todayCorrect;
  const todayAccuracy = todayAnswers.length > 0 ? Math.round((todayCorrect / todayAnswers.length) * 100) : 0;
  const dailyGoalProgress = Math.min(100, Math.round((todayAnswers.length / dailyGoalQuestions) * 100));
  const timedToday = todayAnswers.filter((a) => typeof a.durationMs === "number");
  const todayAvgMs = timedToday.length
    ? Math.round(timedToday.reduce((s, a) => s + (a.durationMs ?? 0), 0) / timedToday.length)
    : null;
  const fmtMs = (ms: number | null) => {
    if (ms == null) return "—";
    const s = ms / 1000;
    return s < 60 ? `${s.toFixed(s < 10 ? 1 : 0)}s` : `${Math.floor(s / 60)}m ${Math.round(s % 60)}s`;
  };

  // Weak topics count
  const weakCount = Object.values(weakConcepts || {}).filter((w) => w && w.wrongCount > 0).length;

  // Latest quiz result
  const latestQuiz = quizHistory.length > 0 ? quizHistory[quizHistory.length - 1] : null;

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-6 dark:border-emerald-500/20 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-cyan-950/30 sm:p-8"
      >
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="relative">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-emerald-600 text-white hover:bg-emerald-700">
              <GraduationCap className="h-3 w-3" /> GATE ES 2027
            </Badge>
            <Badge variant="outline" className="gap-1 bg-background/70">
              <Sparkles className="h-3 w-3 text-amber-500" /> IIT Madras ·
              Organizing Institute
            </Badge>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Environmental Chemistry &amp;{" "}
            <span className="gradient-text-eco">Microbiology</span>
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-foreground/70">
            Comprehensive chapter-wise, topic-wise notes mapped to the official
            GATE ES 2027 syllabus — with formulas, previous-year questions,
            flashcards &amp; progress tracking. Built for serious aspirants.
          </p>
          {/* Hero CTA row */}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              onClick={() => setView("notes")}
              className="h-9 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <BookOpen className="h-4 w-4" /> Start Studying
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => setView("sprint")}
              className="h-9 gap-1.5"
            >
              <Zap className="h-4 w-4" /> Daily Sprint
            </Button>
          </div>
        </div>
      </motion.section>

      {/* ===== TODAY · DAY 2 — Interactive Staged Session (all 3 tracks) ===== */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="mt-4 overflow-hidden rounded-xl border border-emerald-600/40 bg-gradient-to-r from-emerald-600 to-teal-600 p-4 text-white shadow-md sm:p-5"
        aria-labelledby="ds-day-cta-title"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="gap-1 border-none bg-white/20 text-[9px] font-black tracking-widest text-white hover:bg-white/20">
            <CalendarCheck className="h-3 w-3" /> TODAY · DAY 2 · ALL 3 TRACKS
          </Badge>
          <Badge className="gap-1 border-none bg-white/15 text-[9px] font-bold text-white hover:bg-white/15">
            <Clock className="h-3 w-3" /> Env 90m · Maths 120m · Add-on 25m
          </Badge>
        </div>
        <h2
          id="ds-day-cta-title"
          className="mt-1.5 text-lg font-extrabold leading-tight tracking-tight sm:text-xl"
        >
          Interactive Staged Session — Fluid Properties + Manometry
        </h2>
        <p className="mt-1 max-w-2xl text-[12px] leading-relaxed text-white/85">
          The WQP Day-1 pattern, live for today: theory deep-read → examples
          bootcamp → PYQ gauntlet → NYQ round → timed sprint → report &amp;
          analysis. Interactive questions, instant checking, weighted mastery
          score — for Environment, GA+Maths and Add-on alike.
        </p>
        <Button
          onClick={() => setView("daysession")}
          className="mt-3 h-10 gap-1.5 bg-white font-bold text-emerald-700 hover:bg-white/90"
          aria-label="Open today's interactive staged session"
        >
          <CalendarCheck className="h-4 w-4" /> Start Day 2 Interactive Session
          <ArrowRight className="h-4 w-4" />
        </Button>
      </motion.section>

      {/* Stats grid */}
      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          label="Note Sections"
          value={totalNoteBlocks}
          icon={<BookOpen className="h-4 w-4" />}
          accent="emerald"
        />
        <StatCard
          label="Key Formulas"
          value={totalFormulas}
          icon={<Calculator className="h-4 w-4" />}
          accent="teal"
        />
        <StatCard
          label="PYQs (2021-26)"
          value={pyqBank.length}
          icon={<FileQuestion className="h-4 w-4" />}
          accent="amber"
        />
        <StatCard
          label="Flashcards"
          value={flashcards.length}
          icon={<Layers3 className="h-4 w-4" />}
          accent="rose"
        />
      </section>

      {/* ===== TODAY'S RESULTS + TODAY'S PLAN (learning block) ===== */}
      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Today's Results */}
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            <h3 className="text-sm font-bold">Today's Results</h3>
            <Badge variant="outline" className="ml-auto text-[9px]">
              {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            </Badge>
          </div>
          {todayAnswers.length > 0 ? (
            <div className="space-y-2">
              {/* Daily goal progress */}
              <div>
                <div className="mb-1 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Daily Goal Progress</span>
                  <span className="font-bold">{todayAnswers.length}/{dailyGoalQuestions} Q ({dailyGoalProgress}%)</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all"
                    style={{ width: `${dailyGoalProgress}%` }}
                  />
                </div>
              </div>
              {/* Accuracy + pace */}
              <div className="grid grid-cols-4 gap-2 text-center">
                <div>
                  <div className="text-xl font-extrabold text-emerald-600">{todayCorrect}</div>
                  <div className="text-[9px] uppercase text-muted-foreground">Correct</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-rose-600">{todayWrong}</div>
                  <div className="text-[9px] uppercase text-muted-foreground">Wrong</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-amber-600">{todayAccuracy}%</div>
                  <div className="text-[9px] uppercase text-muted-foreground">Accuracy</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-violet-600">{fmtMs(todayAvgMs)}</div>
                  <div className="text-[9px] uppercase text-muted-foreground">Avg / Q</div>
                </div>
              </div>
              {/* Difficulty level */}
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <Target className="h-3 w-3 text-violet-500" />
                <span className="text-muted-foreground">Difficulty:</span>
                <Badge variant="secondary" className="text-[9px]">Level {difficultyLevel}/5</Badge>
                {weakCount > 0 ? (
                  <Badge variant="outline" className="text-[9px] text-rose-600">{weakCount} weak topics</Badge>
                ) : null}
                {todayAvgMs ? (
                  <Badge variant="outline" className="ml-auto text-[9px] text-violet-600">{timedToday.length} timed answers</Badge>
                ) : null}
              </div>
              {/* Latest sprint result */}
              {latestQuiz ? (
                <div className="mt-2 rounded-md border border-border bg-muted/30 p-2 text-[11px]">
                  <span className="font-semibold">Last sprint:</span> {latestQuiz.correct}/{latestQuiz.totalQuestions} correct · {latestQuiz.pct}%
                </div>
              ) : null}
            </div>
          ) : (
            <div className="py-4 text-center">
              <p className="text-[12px] text-muted-foreground">No practice data for today yet.</p>
              <Button
                size="sm"
                onClick={() => setView("sprint")}
                className="mt-2 gap-1 text-[11px]"
              >
                <Zap className="h-3 w-3" /> Start Sprint
              </Button>
            </div>
          )}
        </div>

        {/* Today's Plan — current learning block (Day 1 = Block b1) */}
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center gap-2">
            <CalendarCheck className="h-4 w-4 text-violet-500" />
            <h3 className="text-sm font-bold">Today&apos;s Plan</h3>
            <Badge className="ml-auto gap-1 bg-violet-600 text-[9px] text-white hover:bg-violet-600">
              Day {prepDay}
            </Badge>
          </div>
          <div className="mb-2.5">
            <div className="text-[13px] font-bold">{currentBlock.title}</div>
            <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{currentBlock.theme}</p>
          </div>
          <div className="space-y-1">
            {blockTopics.map((bt) => {
              const studied = studiedTopics.includes(bt.topicId);
              const role = ROLE_STYLE[bt.role];
              return (
                <button
                  key={bt.topicId}
                  onClick={() => setActiveTopic(bt.topicId, bt.topic?.moduleId)}
                  className="group flex w-full items-center gap-2 rounded-lg border border-border px-2.5 py-1.5 text-left transition-colors hover:border-violet-400/60 hover:bg-violet-50/40 dark:hover:bg-violet-950/10"
                >
                  <span className={cn("h-2 w-2 shrink-0 rounded-full", role.dot)} />
                  <span className="min-w-0 flex-1 truncate text-[12px] font-semibold">{bt.topic?.title}</span>
                  <span className={cn("shrink-0 rounded px-1.5 py-0.5 text-[8px] font-bold uppercase", role.badge)}>{bt.role}</span>
                  <span className="w-7 shrink-0 text-right text-[10px] tabular-nums text-muted-foreground">{role.min}m</span>
                  {studied ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-muted-foreground/30" />
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-2.5 text-[10.5px] text-muted-foreground">
            {blockStudiedCount}/{blockTopics.length} studied · Checkpoint: <span className="font-semibold text-foreground/80">{currentBlock.checkpoint.label}</span>
          </div>
          <div className="mt-2.5">
            {todaySprint ? (
              <div className="flex w-full flex-wrap items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-50/70 px-3 py-2 text-[12px] dark:bg-emerald-950/20">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span className="min-w-0 flex-1">
                  <strong>Day sprint done</strong> — {todaySprint.correct}/{todaySprint.attempted} correct ({todaySprint.accuracy}%) · avg {fmtMs(todaySprint.avgDurationMs ?? null)}/Q
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 gap-1 text-[11px]"
                  onClick={() => startFocusSprint(currentBlock.topics.map((t) => t.topicId), currentBlock.title)}
                >
                  <RotateCw className="h-3 w-3" /> Again
                </Button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() => startFocusSprint(currentBlock.topics.map((t) => t.topicId), currentBlock.title)}
                  className="gap-1 text-[11px]"
                >
                  <Zap className="h-3 w-3" /> Day Sprint — 16 Q · 25 min
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setView("shortnotes")}
                  className="gap-1 text-[11px]"
                >
                  <BookOpen className="h-3 w-3" /> Short Notes
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Subject picker */}
      <section className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <h2 className="text-lg font-bold">Choose Your Course</h2>
          <Badge variant="secondary" className="text-[10px]">
            2 subjects
          </Badge>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {subjects.map((s) => {
            const mods = getModulesBySubject(s.id);
            const topics = mods.flatMap((m) => getTopicsByModule(m.id));
            const readCount = topics.filter((t) =>
              readTopics.includes(t.id)
            ).length;
            const pct = topics.length
              ? Math.round((readCount / topics.length) * 100)
              : 0;
            const active = subject === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSubject(s.id)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg",
                  active
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border hover:border-primary/40"
                )}
              >
                <div className="mb-2 flex items-center justify-between">
                  <Badge className="gap-1 bg-primary/15 text-primary">
                    {s.gateSection}
                  </Badge>
                  <span className="text-[11px] tabular-nums text-muted-foreground">
                    {mods.length} modules · {topics.length} topics
                  </span>
                </div>
                <h3 className="text-xl font-bold tracking-tight group-hover:text-primary">
                  {s.name}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <TrendingUp className="h-3 w-3" /> Progress
                    </span>
                    <span className="font-semibold tabular-nums text-foreground">
                      {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    {readCount} read
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame className="h-3 w-3 text-amber-500" />
                    {
                      bookmarks.filter((b) =>
                        topics.some((t) => t.id === b)
                      ).length
                    }{" "}
                    saved
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Your Progress — study streak + study time + weekly goal + quiz performance */}
      <section className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <h2 className="text-lg font-bold">Your Progress</h2>
          <Badge variant="secondary" className="text-[10px]">
            Personal analytics
          </Badge>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StudyStreakWidget />
          <StudyTimeWidget />
          <WeeklyGoalWidget />
          <PerformanceWidget />
        </div>
      </section>

      {/* Smart recommendations + recent activity */}
      <section className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold">Recommended Next</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("notes")}
              className="h-8 gap-1 text-primary"
            >
              All notes <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
          <RecommendationsWidget />
        </div>
        <div>
          <div className="mb-3 flex items-center gap-2">
            <RotateCw className="h-4 w-4 text-rose-500" />
            <h2 className="text-lg font-bold">Revision Queue</h2>
          </div>
          <RevisionQueueWidget />
          <div className="mt-3 mb-3 flex items-center gap-2">
            <Target className="h-4 w-4 text-rose-500" />
            <h2 className="text-lg font-bold">Quick Actions</h2>
          </div>
          <div className="space-y-2">
            <QuickAction
              label="Browse PYQ Bank"
              desc={`${pyqBank.filter((p) => p.subjectId === subject).length} questions for ${subject}`}
              icon={<FileQuestion className="h-4 w-4" />}
              onClick={() => setView("pyq")}
            />
            <QuickAction
              label="Revise Flashcards"
              desc={`${flashcards.filter((f) => f.subjectId === subject).length} cards ready`}
              icon={<Layers3 className="h-4 w-4" />}
              onClick={() => setView("flashcards")}
            />
            <QuickAction
              label="Formula Sheet"
              desc="All key formulas in one place"
              icon={<Calculator className="h-4 w-4" />}
              onClick={() => setView("formulas")}
            />
            <QuickAction
              label="Explore Syllabus Tree"
              desc="63 topics across 9 modules"
              icon={<Clock className="h-4 w-4" />}
              onClick={() => setView("notes")}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  accent: "emerald" | "teal" | "amber" | "rose";
}) {
  const accentMap = {
    emerald: "from-emerald-500 to-emerald-600",
    teal: "from-teal-500 to-teal-600",
    amber: "from-amber-500 to-amber-600",
    rose: "from-rose-500 to-rose-600",
  } as const;
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card p-3.5">
      <div
        className={cn(
          "absolute right-0 top-0 h-16 w-16 rounded-full bg-gradient-to-br opacity-10 blur-xl",
          accentMap[accent]
        )}
      />
      <div className="relative flex items-center gap-2">
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white",
            accentMap[accent]
          )}
        >
          {icon}
        </div>
        <div>
          <div className="text-xl font-extrabold tabular-nums leading-none">
            {value.toLocaleString()}
          </div>
          <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContinueReadingList({
  subjectId,
  readTopics,
  onPick,
}: {
  subjectId: SubjectId;
  readTopics: string[];
  onPick: (topicId: string, moduleId: string) => void;
}) {
  const mods = getModulesBySubject(subjectId);
  const allTopics = mods.flatMap((m) =>
    getTopicsByModule(m.id).map((t) => ({ topic: t, module: m }))
  );
  // Show unread topics first, prioritizing first topics of each module
  const unread = allTopics.filter(({ topic }) => !readTopics.includes(topic.id));
  const picks = unread.slice(0, 6);
  if (picks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center">
        <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-emerald-500" />
        <p className="text-sm font-semibold">All topics read! 🎉</p>
        <p className="text-xs text-muted-foreground">
          Great work — review your flashcards or practice PYQs.
        </p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {picks.map(({ topic, module }) => (
        <button
          key={topic.id}
          onClick={() => onPick(topic.id, module.id)}
          className="group flex items-center gap-2.5 rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/40 hover:bg-accent/40"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
            <BookOpen className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold">
              {topic.title}
            </div>
            <div className="truncate text-[10.5px] text-muted-foreground">
              {module.title}
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
        </button>
      ))}
    </div>
  );
}

function QuickAction({
  label,
  desc,
  icon,
  onClick,
}: {
  label: string;
  desc: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-lg border border-border bg-card p-3 text-left transition-all hover:border-primary/40 hover:bg-accent/40"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold">{label}</span>
        <span className="block truncate text-[11px] text-muted-foreground">
          {desc}
        </span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
    </button>
  );
}