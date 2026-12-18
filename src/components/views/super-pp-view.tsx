"use client";

/**
 * SUPER PP — COMMAND CENTER (3-Track Mission Control)
 *
 * The single daily entry point for the final 15-20 day Water Engineering
 * sprint. Three parallel tracks, one board:
 *   Track A — Water Engineering  (the 20-day PYQ board, primary sprint)
 *   Track B — Engineering Maths  (4 timed drill lanes, Sec-1)
 *   Track C — General Aptitude   (15-min parallel drill)
 *
 * Also hosts the MASTER OUTLINE: everything done, everything active, and
 * the flagship build queue — so the plan lives inside the app itself.
 */

import * as React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  Circle,
  ClipboardList,
  Flag,
  FlaskConical,
  Layers3,
  ListChecks,
  Lock,
  Rocket,
  Sigma,
  Target,
  Timer,
  Unlock,
  Waves,
} from "lucide-react";
import { useNotesStore } from "@/store/notes-store";
import {
  arrangedDays,
  dayBanks,
  dayQuestionCount,
  getBank,
} from "@/lib/data/pyq-library";
import {
  MASTER_OUTLINE,
  MATH_LANES,
  MISSION_MATH,
  SUPER_TRACKS,
  TOTAL_SPRINT_DAYS,
  currentSprintDay,
  daysRemaining,
  gaDoseForDay,
  LIB_BANKS,
  LIB_QUESTIONS,
  mathsLaneBanks,
  mathsLaneForDay,
  phaseColor,
  phaseLabel,
  sprintPhase,
  type OutlineStatus,
} from "@/lib/data/super-pp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const STATUS_STYLE: Record<OutlineStatus, { label: string; cls: string }> = {
  done: { label: "DONE", cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" },
  active: { label: "ACTIVE", cls: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300" },
  flagship: { label: "FLAGSHIP QUEUE", cls: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300" },
  later: { label: "PHASE 2", cls: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" },
};

export function SuperPPView() {
  const setView = useNotesStore((s) => s.setView);
  const sprintDaysDone = useNotesStore((s) => s.sprintDaysDone);
  const markSprintDayDone = useNotesStore((s) => s.markSprintDayDone);
  const unmarkSprintDayDone = useNotesStore((s) => s.unmarkSprintDayDone);
  const toggleSprintDay = (day: number) =>
    sprintDaysDone.includes(day) ? unmarkSprintDayDone(day) : markSprintDayDone(day);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const done = mounted ? sprintDaysDone : [1];
  const current = currentSprintDay(done);
  const remaining = daysRemaining(done);
  const completedCount = done.filter((d) => d >= 1 && d <= TOTAL_SPRINT_DAYS).length;
  const pct = Math.round((completedCount / TOTAL_SPRINT_DAYS) * 100);

  const todayArr = arrangedDays.find((d) => d.day === current);
  const lane = mathsLaneForDay(current);
  const ga = gaDoseForDay(current);
  const todayBanks = dayBanks(current);
  const sprintFinished = remaining === 0;

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-5 sm:py-6" aria-label="Super Platform Command Center">
      {/* ================= HERO ================= */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-xl border border-teal-600/40 bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-600 p-4 text-white shadow-md sm:p-6"
        aria-labelledby="superpp-hero-title"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="gap-1 border-none bg-white/20 text-[9px] font-black tracking-widest text-white hover:bg-white/20">
            <Rocket className="h-3 w-3" /> SUPER PLATFORM · COMMAND CENTER
          </Badge>
          <Badge className="gap-1 border-none bg-white/15 text-[9px] font-bold text-white hover:bg-white/15">
            <Timer className="h-3 w-3" /> 15–20 DAY MISSION
          </Badge>
          {!sprintFinished && (
            <Badge className="gap-1 border-none bg-amber-400/90 text-[9px] font-black text-amber-950 hover:bg-amber-400/90">
              <Flag className="h-3 w-3" /> DAY 1 COMPLETE
            </Badge>
          )}
        </div>
        <h1 id="superpp-hero-title" className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">
          Water Engineering done in {sprintFinished ? "0" : remaining} days — three tracks, one board
        </h1>
        <p className="mt-1.5 max-w-3xl text-[12px] leading-relaxed text-white/85 sm:text-[13px]">
          Every day runs the same triple dose: the day&apos;s Water Engineering banks
          (3-filter protocol) + one timed Maths lane + one 15-minute GA drill.
          Errors from all three tracks feed a single Error Lock Book. Day 1 (WQP)
          is complete — the machine is already rolling.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Sprint statistics">
          {[
            { label: "Days completed", value: `${completedCount}/${TOTAL_SPRINT_DAYS}`, sub: pct >= 100 ? "MISSION COMPLETE" : `Day ${current} is next` },
            { label: "Days remaining", value: sprintFinished ? "0" : String(remaining), sub: "on the 20-day board" },
            { label: "Question pool", value: String(LIB_QUESTIONS), sub: `${LIB_BANKS} banks · all real PYQs` },
            { label: "Marks defended", value: "~44+", sub: "Water 22+ · Maths 10–12 · GA 10+" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg bg-white/10 p-2.5 backdrop-blur-sm">
              <div className="text-lg font-black leading-none sm:text-xl">{s.value}</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-wide text-white/80">{s.label}</div>
              <div className="text-[10px] text-white/70">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-[10px] font-bold text-white/80">
            <span>SPRINT PROGRESS</span>
            <span>{pct}%</span>
          </div>
          <Progress value={pct} className="mt-1 h-2 bg-white/20" aria-label={`Sprint progress ${pct} percent`} />
        </div>
      </motion.section>

      {/* ================= TODAY · TRIPLE DOSE ================= */}
      <section className="mt-5" aria-labelledby="today-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="today-title" className="flex items-center gap-2 text-base font-extrabold tracking-tight sm:text-lg">
            <ListChecks className="h-5 w-5 text-teal-700" aria-hidden="true" />
            {sprintFinished ? "Mission complete — Phase 2 next" : `TODAY · DAY ${current} — the triple dose`}
          </h2>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={() => setView("pyqlib")}
            aria-label="Open the 20-day board in the PYQ Library"
          >
            <Layers3 className="h-3.5 w-3.5" /> 20-Day Board
          </Button>
        </div>

        {!sprintFinished && todayArr && (
          <div className="mt-3 grid gap-3 lg:grid-cols-3">
            {/* Track A */}
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
              <Card className="h-full border-teal-600/30 p-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="border-none text-[9px] font-black tracking-wide text-white" style={{ backgroundColor: "#0d9488" }}>
                    TRACK A · PRIMARY
                  </Badge>
                  <span className="text-[10px] font-bold text-muted-foreground">{todayArr.solveMinutes} min</span>
                </div>
                <h3 className="mt-2 flex items-center gap-1.5 text-sm font-extrabold leading-snug">
                  <Waves className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  {todayArr.title}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-muted-foreground">{todayArr.focus}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {todayBanks.map((b) => (
                    <Badge key={b.id} variant="outline" className="text-[9px] font-semibold">
                      {b.title} · {b.questions}Q
                    </Badge>
                  ))}
                  <Badge variant="outline" className="text-[9px] font-semibold">
                    {phaseLabel(todayArr.phase)} · D{todayArr.day}
                  </Badge>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" className="h-9 flex-1 gap-1 bg-teal-700 text-[11px] font-bold hover:bg-teal-800" onClick={() => setView("solver")}>
                    <FlaskConical className="h-3.5 w-3.5" /> Solver Lab
                  </Button>
                  <Button size="sm" variant="outline" className="h-9 flex-1 gap-1 text-[11px] font-bold" onClick={() => setView("pyqlib")}>
                    Banks <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Track B */}
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
              <Card className="h-full border-pink-600/30 p-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="border-none bg-pink-700 text-[9px] font-black tracking-wide text-white hover:bg-pink-700">
                    TRACK B · MATHS LANE
                  </Badge>
                  <span className="text-[10px] font-bold text-muted-foreground">20–25 min</span>
                </div>
                {lane ? (
                  <>
                    <h3 className="mt-2 flex items-center gap-1.5 text-sm font-extrabold leading-snug">
                      <Sigma className="h-4 w-4 shrink-0 text-pink-700" aria-hidden="true" />
                      {lane.label} — {lane.assignedDays}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{lane.templateFocus}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {mathsLaneBanks(lane).map((b) => (
                        <Badge
                          key={b.id}
                          variant="outline"
                          className={
                            b.id === lane.primary
                              ? "border-pink-600 bg-pink-50 text-[9px] font-bold text-pink-800 dark:bg-pink-950 dark:text-pink-300"
                              : "text-[9px] font-semibold text-muted-foreground"
                          }
                        >
                          {b.id === lane.primary ? "PRIMARY · " : "volume · "}
                          {b.cluster.toUpperCase()} {b.questions}Q
                        </Badge>
                      ))}
                    </div>
                    <p className="mt-2 text-[10px] font-semibold text-muted-foreground">
                      Dose: ~10 timed questions from the CE primary bank. Wobble on a template → re-drill it tomorrow.
                    </p>
                  </>
                ) : (
                  <p className="mt-2 text-[11px] text-muted-foreground">No lane today — catch up on the weakest template.</p>
                )}
                <Button size="sm" className="mt-3 h-9 w-full gap-1 bg-pink-700 text-[11px] font-bold hover:bg-pink-800" onClick={() => setView("pyqlib")}>
                  Open Maths Banks <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Card>
            </motion.div>

            {/* Track C */}
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
              <Card className="h-full border-violet-600/30 p-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="border-none bg-violet-700 text-[9px] font-black tracking-wide text-white hover:bg-violet-700">
                    TRACK C · GA DRILL
                  </Badge>
                  <span className="text-[10px] font-bold text-muted-foreground">15 min</span>
                </div>
                {ga && (
                  <>
                    <h3 className="mt-2 flex items-center gap-1.5 text-sm font-extrabold leading-snug">
                      <Brain className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
                      {ga.kind}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{ga.detail}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <Badge variant="outline" className="text-[9px] font-bold">{ga.quota}</Badge>
                      <Badge variant="outline" className="text-[9px] font-semibold">{ga.bank}</Badge>
                    </div>
                  </>
                )}
                <Button size="sm" className="mt-3 h-9 w-full gap-1 bg-violet-700 text-[11px] font-bold hover:bg-violet-800" onClick={() => setView("pyqlib")}>
                  Open GA Bank <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Card>
            </motion.div>
          </div>
        )}

        {/* End-of-day ritual */}
        {!sprintFinished && (
          <Card className="mt-3 border-dashed p-3">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[11px] font-semibold text-muted-foreground">
              <span className="flex items-center gap-1.5 font-extrabold text-foreground">
                <ClipboardList className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" /> End-of-day ritual (10 min):
              </span>
              <span>1 · bank statuses updated</span>
              <span>2 · day marked done below</span>
              <span>3 · errors → Error Lock Book (48-h rule)</span>
              <span>4 · 3-line journal: clicked / leaked / tomorrow&apos;s first question</span>
            </div>
          </Card>
        )}
      </section>

      {/* ================= MISSION MATH ================= */}
      <section className="mt-6" aria-labelledby="mission-math-title">
        <h2 id="mission-math-title" className="flex items-center gap-2 text-base font-extrabold tracking-tight sm:text-lg">
          <Target className="h-5 w-5 text-teal-700" aria-hidden="true" /> Mission math — what these 20 days buy
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MISSION_MATH.rows.map((r) => (
            <Card key={r.label} className="p-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: r.color }} aria-hidden="true" />
                <span className="text-[11px] font-extrabold">{r.label}</span>
              </div>
              <div className="mt-2 text-xl font-black" style={{ color: r.color }}>{r.target}</div>
              <div className="mt-1 text-[10px] font-semibold text-muted-foreground">yearly pool: {r.yearly}</div>
            </Card>
          ))}
        </div>
        <Card className="mt-3 border-teal-600/30 bg-teal-50/50 p-3 dark:bg-teal-950/30">
          <p className="text-[11.5px] font-semibold leading-relaxed text-teal-900 dark:text-teal-200">{MISSION_MATH.line}</p>
        </Card>
      </section>

      {/* ================= MATHS LANES ================= */}
      <section className="mt-6" aria-labelledby="lanes-title">
        <h2 id="lanes-title" className="flex items-center gap-2 text-base font-extrabold tracking-tight sm:text-lg">
          <Sigma className="h-5 w-5 text-pink-700" aria-hidden="true" /> Maths drill lanes — 932 questions, 5 lanes, one sprint block each
        </h2>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Base is ~90% done — these lanes convert knowledge into exam speed. CE bank primary in every lane; other branches are volume for wobbling templates only.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {MATH_LANES.map((l, i) => (
            <motion.div key={l.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="h-full p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-pink-700 px-2 py-0.5 text-[10px] font-black text-white">{l.short}</span>
                    <h3 className="text-sm font-extrabold">{l.label}</h3>
                  </div>
                  <Badge variant="outline" className="text-[9px] font-bold">{l.questions} Qs</Badge>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  <Badge variant="outline" className="text-[9px] font-bold">{l.assignedDays}</Badge>
                  <Badge variant="outline" className="text-[9px] font-semibold">{phaseLabel(l.assignedPhase)}</Badge>
                  {mathsLaneBanks(l).map((b) => (
                    <Badge
                      key={b.id}
                      variant="outline"
                      className={b.id === l.primary ? "border-pink-600 bg-pink-50 text-[9px] font-bold text-pink-800 dark:bg-pink-950 dark:text-pink-300" : "text-[9px] font-semibold text-muted-foreground"}
                    >
                      {b.questions}Q {b.id === l.primary ? "primary" : "volume"}
                    </Badge>
                  ))}
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{l.templateFocus}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= MASTER OUTLINE ================= */}
      <section className="mt-6" aria-labelledby="outline-title">
        <h2 id="outline-title" className="flex items-center gap-2 text-base font-extrabold tracking-tight sm:text-lg">
          <BookOpenCheck className="h-5 w-5 text-teal-700" aria-hidden="true" /> Master outline — done · active · what ships next
        </h2>
        <div className="mt-3 flex flex-col gap-4">
          {MASTER_OUTLINE.map((g) => (
            <Card key={g.id} className="p-4">
              <h3 className="text-sm font-extrabold">{g.title}</h3>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{g.blurb}</p>
              <div className="mt-3 flex flex-col gap-2.5">
                {g.items.map((it) => (
                  <div key={it.id} className="rounded-lg border p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {it.status === "done" && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />}
                      {it.status === "active" && <ListChecks className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />}
                      {it.status === "flagship" && <Lock className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />}
                      {it.status === "later" && <Unlock className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />}
                      <span className="text-[12px] font-extrabold leading-snug">{it.title}</span>
                      <Badge className={`border-none text-[8.5px] font-black tracking-wide ${STATUS_STYLE[it.status].cls}`}>
                        {STATUS_STYLE[it.status].label}
                      </Badge>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{it.detail}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ================= COUNTDOWN BOARD ================= */}
      <section className="mt-6" aria-labelledby="board-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="board-title" className="flex items-center gap-2 text-base font-extrabold tracking-tight sm:text-lg">
            <Award className="h-5 w-5 text-teal-700" aria-hidden="true" /> The 20-day board — mark each day done
          </h2>
          <span className="text-[10px] font-bold text-muted-foreground">
            {completedCount}/{TOTAL_SPRINT_DAYS} done · tap a day to toggle
          </span>
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {arrangedDays.map((d) => {
            const isDone = done.includes(d.day);
            const isCurrent = !sprintFinished && d.day === current;
            const banks = dayBanks(d.day);
            const qcount = dayQuestionCount(d.day);
            return (
              <motion.div key={d.day} whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
                <Card
                  className={`h-full p-3.5 ${isCurrent ? "border-teal-600 ring-2 ring-teal-600/40" : isDone ? "border-emerald-600/40 bg-emerald-50/40 dark:bg-emerald-950/20" : ""}`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-black text-white" style={{ backgroundColor: phaseColor(d.phase) }}>
                        {d.day}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-[11px] font-extrabold leading-tight" title={d.title}>{d.title}</div>
                        <div className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">
                          {phaseLabel(d.phase)} · {qcount} Qs · {d.solveMinutes}m
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSprintDay(d.day)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors hover:bg-muted"
                      aria-label={isDone ? `Mark day ${d.day} as not complete` : `Mark day ${d.day} as complete`}
                      aria-pressed={isDone}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {banks.map((b) => (
                      <Badge key={b.id} variant="outline" className="text-[8.5px] font-semibold">
                        {b.title} · {b.questions}Q
                      </Badge>
                    ))}
                  </div>
                  {isCurrent && (
                    <div className="mt-2 flex items-center gap-1.5 text-[10px] font-black text-teal-700">
                      <Flag className="h-3 w-3" aria-hidden="true" /> TODAY — run the triple dose
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
        {!sprintFinished && (
          <Card className="mt-3 flex flex-wrap items-center justify-between gap-2 border-amber-600/40 bg-amber-50/60 p-3 dark:bg-amber-950/30">
            <div className="flex items-center gap-2 text-[11px] font-extrabold text-amber-900 dark:text-amber-200">
              <Timer className="h-4 w-4" aria-hidden="true" />
              Finished Day {current}?
            </div>
            <Button
              size="sm"
              className="h-9 gap-1 bg-teal-700 text-[11px] font-bold hover:bg-teal-800"
              onClick={() => toggleSprintDay(current)}
              aria-label={`Mark day ${current} complete and advance`}
            >
              <CheckCircle2 className="h-4 w-4" /> Mark Day {current} done → unlock Day {Math.min(current + 1, TOTAL_SPRINT_DAYS)}
            </Button>
          </Card>
        )}
        {sprintFinished && (
          <Card className="mt-3 flex flex-wrap items-center justify-between gap-2 border-emerald-600/40 bg-emerald-50/60 p-4 dark:bg-emerald-950/30">
            <div className="flex items-center gap-2 text-[12px] font-extrabold text-emerald-900 dark:text-emerald-200">
              <Flag className="h-4 w-4" aria-hidden="true" />
              20/20 — Water Engineering sprint complete. Phase 2 (Air → Solid → Noise → 6 ES papers) unlocks in the PYQ Library.
            </div>
            <Button size="sm" className="h-9 gap-1 bg-emerald-700 text-[11px] font-bold hover:bg-emerald-800" onClick={() => setView("pyqlib")}>
              Open Phase 2 <ArrowRight className="h-4 w-4" />
            </Button>
          </Card>
        )}
      </section>

      <footer className="mt-8 pb-2 text-center text-[10px] font-semibold text-muted-foreground">
        Super Platform · {LIB_QUESTIONS} real PYQs · {LIB_BANKS} banks · 3 tracks · 1 Error Lock Book — Day 1 done, {remaining} to go.
      </footer>
    </div>
  );
}