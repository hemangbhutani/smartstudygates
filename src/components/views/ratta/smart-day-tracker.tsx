"use client";

// ============================================================
// GATE ES 2027 · SMART STUDY — DAY CALENDAR + ATOMIC TRACKER
// ------------------------------------------------------------
// One page, three jobs:
//   1. THE DAY CALENDAR — D1–D40 with the chapter(s) of the day,
//      done/today/upcoming/college states — click a day to open it.
//   2. THE ATOMIC TRACKER — Track → Cluster → Block → Section →
//      Chapter → Topic → Subtopic: every atom with its
//      done / pending state + a mastery LEVEL per chapter
//      (coverage × your quiz/test accuracy).
//   3. TRACK PERCENTAGES — T1/T2/T3 + overall, computed from
//      progress (stages + atoms) and scores (quiz accuracy).
// The trimmed-syllabus panel closes the page: what was cut and
// what was kept, per section.
// ============================================================

import * as React from "react";
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  CheckCircle2, Circle, ChevronRight, ChevronDown, CalendarDays,
  Target, FlaskConical, Scissors, Layers, RotateCw, Lock, Play,
} from "lucide-react";
import { useRatta } from "./ratta-store";
import { SMART_PLAN_DAYS, SMART_PLAN_PHASES, SMART_TEST_LADDER, currentPlanDay, dayComplete, sessionStagesDone, type SmartDayType } from "@/lib/data/smart-study-plan";
import { SMART_DAY_CONTENTS } from "@/lib/data/smart-day-contents";
import {
  SMART_SYLLABUS_TREE, chaptersForDay, chapterNodeOf, atomsOfTrack,
  TRIM_ACCOUNTING, levelOf, LEVEL_META,
  type TreeChapter, type TreeTrack, type TreeTrackId,
} from "@/lib/data/smart-syllabus-tree";
import type { RattaView } from "./ratta-nav";

// ---------- small helpers ----------

const DAY_TYPE_META: Record<SmartDayType, { label: string; chip: string }> = {
  normal: { label: "NORMAL", chip: "border-border bg-muted/50" },
  "college-eve": { label: "COLLEGE EVE", chip: "border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300" },
  "college-day": { label: "COLLEGE DAY", chip: "border-rose-300 bg-rose-100 text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300" },
};

function Chip({ n, done, today, selected, code, onClick }: { n: number; done: boolean; today: boolean; selected: boolean; code: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      title={`Day ${n} — ${code}`}
      className={cn(
        "flex min-h-[44px] w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-1 py-1.5 text-center transition-all sm:min-h-0",
        done
          ? "border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
          : today
            ? "border-teal-400 bg-teal-50 text-teal-800 ring-2 ring-teal-300 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-200"
            : "border-border bg-muted/40 text-muted-foreground hover:border-teal-300",
        selected && "ring-2 ring-teal-400 ring-offset-1"
      )}
    >
      <span className="font-mono text-[10px] font-black leading-none">D{n}</span>
      <span className="max-w-full truncate text-[8px] font-bold leading-tight">{code}</span>
      {done ? <CheckCircle2 className="h-2.5 w-2.5" /> : null}
    </button>
  );
}

// ---------- the atomic tree renderer (used in day detail + browser) ----------

function AtomRow({ id, label, done, onToggle }: { id: string; label: string; done: boolean; onToggle: (id: string) => void }) {
  return (
    <button
      onClick={() => onToggle(id)}
      className="group flex w-full items-start gap-2 rounded-md px-1.5 py-1 text-left hover:bg-accent/50"
      aria-pressed={done}
    >
      <span className={cn("mt-0.5 shrink-0", done ? "text-emerald-500" : "text-muted-foreground/50 group-hover:text-teal-500")}>
        {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
      </span>
      <span className={cn("text-[11px] leading-snug", done ? "text-muted-foreground line-through decoration-emerald-500/40" : "text-foreground/90")}>
        {label}
      </span>
    </button>
  );
}

function TopicList({ chapter, isDone, onToggle }: { chapter: TreeChapter; isDone: (id: string) => boolean; onToggle: (id: string) => void }) {
  const [open, setOpen] = React.useState(true);
  const total = chapter.topics.reduce((a, t) => a + t.subtopics.length, 0);
  const got = chapter.topics.reduce((a, t) => a + t.subtopics.filter((s) => isDone(s.id)).length, 0);
  return (
    <div className="rounded-lg border border-border bg-card/60">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-accent/40"
        aria-expanded={open}
      >
        {open ? <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex flex-wrap items-center gap-1.5">
            <Badge variant="outline" className="h-5 px-1.5 text-[9px] font-black">{chapter.code}</Badge>
            <span className="truncate text-[12px] font-semibold">{chapter.title}</span>
            <Badge variant="outline" className="h-5 px-1.5 text-[8.5px] text-muted-foreground">{chapter.section}</Badge>
            {chapter.dayNote ? <Badge variant="outline" className="h-5 px-1.5 text-[8.5px] text-teal-700 dark:text-teal-300">{chapter.dayNote}</Badge> : null}
            <Badge variant="outline" className="h-5 px-1.5 text-[8.5px] text-amber-700 dark:text-amber-300">≈{chapter.marks}/paper</Badge>
          </span>
          <span className="mt-0.5 text-[9.5px] text-muted-foreground">{chapter.topics.length} topics · {total} atoms · {chapter.hours}</span>
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5">
          <span className={cn("font-mono text-[10px] font-bold", got === total && total > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground")}>
            {got}/{total}
          </span>
          {total > 0 ? <Progress value={(got / total) * 100} className="h-1.5 w-14" /> : null}
        </span>
      </button>
      {open ? (
        <div className="space-y-1 border-t border-border/60 px-2 py-1.5">
          {chapter.topics.map((t) => (
            <div key={t.id}>
              <div className="flex items-center gap-1.5 px-1 pb-0.5 pt-1">
                <Layers className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                <span className="text-[10.5px] font-bold">{t.label}</span>
                <span className="ml-auto font-mono text-[9px] text-muted-foreground">
                  {t.subtopics.filter((s) => isDone(s.id)).length}/{t.subtopics.length}
                </span>
              </div>
              <div className="pl-4">
                {t.subtopics.map((s) => (
                  <AtomRow key={s.id} id={s.id} label={s.label} done={isDone(s.id)} onToggle={onToggle} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

// ---------- main view ----------

export function SmartDayTracker({ onNavigate }: { onNavigate?: (v: RattaView) => void }) {
  const { loaded, done, planStages, dayTypes, setDayType, quizLog, toggleDone, resetSyllabus } = useRatta();
  const today = React.useMemo(() => currentPlanDay(planStages, dayTypes), [planStages, dayTypes]);
  const [sel, setSel] = React.useState(1);
  React.useEffect(() => { if (loaded) setSel(today); }, [loaded, today]);

  const isDone = React.useCallback((id: string) => done[id] === true, [done]);
  const onToggle = React.useCallback((id: string) => toggleDone(id), [toggleDone]);

  // ---- per-chapter accuracy from quiz logs (chapters covered by logged rounds) ----
  const accByChapter = React.useMemo(() => {
    const m: Record<string, { c: number; t: number }> = {};
    for (const q of quizLog) {
      for (const ch of q.chapters ?? []) {
        m[ch] ??= { c: 0, t: 0 };
        m[ch].c += q.correct; m[ch].t += q.total;
      }
    }
    return m;
  }, [quizLog]);

  const chapterAccuracy = React.useCallback(
    (id: string): number | null => {
      const m = accByChapter[id];
      return m && m.t > 0 ? m.c / m.t : null;
    },
    [accByChapter]
  );

  // ---- track percentages ----
  const trackPct = React.useMemo(() => {
    // T2: atoms checked
    const t2Atoms = atomsOfTrack("t2");
    const t2 = t2Atoms.length ? t2Atoms.filter((a) => isDone(a.id)).length / t2Atoms.length : 0;
    // T1: drill stages (16/day) + authored atoms
    let t1Stage = 0;
    const t1StageTotal = SMART_PLAN_DAYS.length * 16;
    for (const d of SMART_PLAN_DAYS) {
      const drill = d.sessions.find((s) => s.track === "drill");
      if (drill) t1Stage += sessionStagesDone(drill, d.day, planStages);
    }
    const t1Atoms = atomsOfTrack("t1");
    const t1AtomsDone = t1Atoms.filter((a) => isDone(a.id)).length;
    const t1 = t1StageTotal + t1Atoms.length
      ? (t1Stage + t1AtomsDone) / (t1StageTotal + t1Atoms.length)
      : 0;
    // T3: t3 session stages + bites
    let t3Stage = 0;
    let t3StageTotal = 0;
    for (const d of SMART_PLAN_DAYS) {
      for (const s of d.sessions) {
        if (s.track === "boost" || s.track === "test" || s.track === "revision" || s.track === "sweep" || s.track === "mock") {
          t3StageTotal += 16;
          t3Stage += sessionStagesDone(s, d.day, planStages);
        }
      }
    }
    const t3Atoms = atomsOfTrack("t3");
    const t3AtomsDone = t3Atoms.filter((a) => isDone(a.id) && !a.id.endsWith("-d")).length;
    const t3 = t3StageTotal + t3Atoms.length
      ? (t3Stage + t3AtomsDone) / (t3StageTotal + t3Atoms.length)
      : 0;
    return { t1, t2, t3, overall: (t1 + t2 + t3) / 3 };
  }, [isDone, planStages]);

  const day = SMART_PLAN_DAYS.find((d) => d.day === sel) ?? SMART_PLAN_DAYS[0];
  const content = SMART_DAY_CONTENTS.find((c) => c.day === sel);
  const dayType = dayTypes[`d${sel}`] ?? "normal";
  const dayChapters = chaptersForDay(sel);
  const dayDone = dayComplete(day, planStages, dayTypes);

  return (
    <section aria-label="Smart Study day calendar and atomic tracker" className="space-y-5">
      {/* ============ 1 · TRACK PERCENTAGES ============ */}
      <Card className="border-teal-200/70 bg-gradient-to-br from-teal-50/60 to-transparent dark:border-teal-900/50 dark:from-teal-950/20">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-teal-600 text-white"><CalendarDays className="h-3 w-3" /> DAY CALENDAR + ATOMIC TRACKER</Badge>
            <Badge variant="outline" className="text-[10.5px]">D1–D40 · 3 tracks · {SMART_SYLLABUS_TREE.reduce((a, t) => a + t.clusters.length, 0)} clusters · {SMART_SYLLABUS_TREE.reduce((a, t) => a + t.clusters.reduce((b, c) => b + c.blocks.length, 0), 0)} blocks · {SMART_SYLLABUS_TREE.reduce((a, t) => a + t.clusters.reduce((b, c) => b + c.blocks.reduce((x, bk) => x + bk.chapters.length, 0), 0), 0)} chapter nodes · {TRIM_ACCOUNTING.keptTopics} topics · {TRIM_ACCOUNTING.keptAtoms} atoms</Badge>
          </div>
          <CardTitle className="text-base sm:text-lg">The whole plan on one page — every day, every atom, every percent</CardTitle>
          <CardDescription className="text-[12.5px] leading-relaxed">
            The calendar below is the tracker: click any day to open its chapters at atomic level (subtopic of topic of chapter of section of block of cluster of track).
            Percentages mix <b>progress</b> (stages completed + atoms checked) and <b>scores</b> (your quiz accuracy per chapter sets the mastery level).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {([
              { id: "t1", pct: trackPct.t1, label: "Track 1 · GA + Maths", sub: "daily drill · 40 days × 16 stages + 31 atoms", cls: "text-rose-700 dark:text-rose-300", bar: "bg-rose-500" },
              { id: "t2", pct: trackPct.t2, label: "Track 2 · 26 chapters", sub: `${TRIM_ACCOUNTING.keptAtoms} atoms — the smart syllabus`, cls: "text-teal-700 dark:text-teal-300", bar: "bg-teal-500" },
              { id: "t3", pct: trackPct.t3, label: "Track 3 · Add-on + retention", sub: "18 bites + T3 stages + maintenance", cls: "text-amber-700 dark:text-amber-300", bar: "bg-amber-500" },
            ] as const).map((t) => (
              <div key={t.id} className="rounded-lg border border-border bg-card/70 p-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] font-bold">{t.label}</span>
                  <span className={cn("font-mono text-[16px] font-black tabular-nums", t.cls)}>{Math.round(t.pct * 100)}%</span>
                </div>
                <Progress value={t.pct * 100} className={cn("mt-1.5 h-2")} />
                <p className="mt-1 text-[9.5px] text-muted-foreground">{t.sub}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
            <span className="font-bold text-foreground">Overall: {Math.round(trackPct.overall * 100)}%</span>
            <span className="text-muted-foreground">= mean of T1 · T2 · T3</span>
            <span className="text-muted-foreground">· mastery levels per chapter: New → Learning → Proficient → Mastered (coverage + quiz accuracy)</span>
            <button
              onClick={() => { if (confirm("Reset all atomic-tracker checkmarks? (plan stage progress stays)")) resetSyllabus(); }}
              className="ml-auto flex items-center gap-1 font-semibold underline-offset-2 hover:text-foreground hover:underline"
            >
              <RotateCw className="h-3 w-3" /> reset atoms
            </button>
          </div>
        </CardContent>
      </Card>

      {/* ============ 2 · THE DAY CALENDAR ============ */}
      <Card>
        <CardHeader className="gap-1.5 pb-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-teal-200 bg-teal-100 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"><CalendarDays className="h-3 w-3" /> THE 40-DAY CALENDAR</Badge>
            <Badge variant="outline" className="text-[10.5px] text-muted-foreground">chapter of the day on every chip</Badge>
          </div>
          <CardTitle className="text-[14px]">D1 → D40 · click a day — its chapters open below at atomic level</CardTitle>
          <CardDescription className="text-[11.5px]">
            ✓ green = day complete · teal ring = today · grey = upcoming. Amber = college eve (drill only), rose = college day (light, no new chapter).
            D25–27 re-pass · D28–32 sectionals · D33–35 sweeps · D36–40 mocks.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {SMART_PLAN_PHASES.map((p) => {
            const days = SMART_PLAN_DAYS.filter((d) => d.day >= p.days[0] && d.day <= p.days[1]);
            return (
              <div key={p.id} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: p.accent }}>{p.id} · {p.label}</span>
                  <span className="font-mono text-[9px] text-muted-foreground">D{p.days[0]}–{p.days[1]}</span>
                </div>
                <div className={cn("grid gap-1.5", days.length <= 5 ? "grid-cols-5" : "grid-cols-5 sm:grid-cols-8 lg:grid-cols-10")}>
                  {days.map((d) => {
                    const subj = d.sessions.find((s) => s.track === "subject")?.chapterIds?.[0];
                    const ch = subj ? chapterNodeOf(subj) : null;
                    const code =
                      d.day >= 25 && d.day <= 27 ? "RE-PASS" :
                      d.day >= 28 && d.day <= 32 ? "SECTION" :
                      d.day === 33 ? "PYQ SWEEP" :
                      d.day === 34 ? "NYQ SWEEP" :
                      d.day === 35 ? "MARATHON" :
                      d.day >= 36 ? (d.day === 37 ? "REPAIR" : d.day === 39 ? "LIGHT" : "MOCK") :
                      (ch?.code ?? "DRILL");
                    const dt = (dayTypes[`d${d.day}`] ?? "normal");
                    return (
                      <div key={d.day} className={cn("rounded-lg p-0.5", dt !== "normal" && (dt === "college-eve" ? "bg-amber-200/60 dark:bg-amber-900/30" : "bg-rose-200/60 dark:bg-rose-900/30"))}>
                        <Chip
                          n={d.day}
                          done={dayComplete(d, planStages, dayTypes)}
                          today={d.day === today}
                          selected={d.day === sel}
                          code={code}
                          onClick={() => setSel(d.day)}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <div className="flex flex-wrap items-center gap-1.5 text-[9.5px] text-muted-foreground">
            <Badge variant="outline" className="text-[9px]">{SMART_TEST_LADDER.length} graded tests</Badge>
            <span>· the ladder: D2 micro → D7/D14/D21 week exits → D24 mixed → 5 sectionals → 3 sweeps → 2 mocks → D40 grand</span>
          </div>
        </CardContent>
      </Card>

      {/* ============ 3 · DAY DETAIL (what to do today) ============ */}
      <Card className={cn("border-2", dayDone ? "border-emerald-300 dark:border-emerald-800" : sel === today ? "border-teal-300 dark:border-teal-800" : "border-border")}>
        <CardHeader className="gap-1.5 pb-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={cn("gap-1 font-black", dayDone ? "bg-emerald-600" : sel === today ? "bg-teal-600" : "bg-muted text-muted-foreground")}>
              <Target className="h-3 w-3" /> DAY {sel} {dayDone ? "· DONE" : sel === today ? "· TODAY" : "· PLANNED"}
            </Badge>
            {content ? <Badge variant="outline" className="text-[10px]">{content.weekId}</Badge> : null}
            <Badge variant="outline" className="text-[10px] text-muted-foreground">{day.weekId} · {day.focus}</Badge>
            {dayDone ? <Badge className="gap-1 bg-emerald-600 text-white"><CheckCircle2 className="h-3 w-3" /> complete</Badge> : null}
          </div>
          <CardTitle className="text-[15px]">{day.goal}</CardTitle>
          {content ? (
            <CardDescription className="text-[12px] leading-relaxed">
              {content.mission} — <b>{content.marksCheckpoint}</b>
            </CardDescription>
          ) : null}
        </CardHeader>
        <CardContent className="space-y-3">
          {/* day type setter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">day type</span>
            {(["normal", "college-eve", "college-day"] as SmartDayType[]).map((t) => (
              <button
                key={t}
                onClick={() => setDayType(sel, t)}
                className={cn("rounded-full border px-2.5 py-1 text-[9.5px] font-bold transition-all", DAY_TYPE_META[t].chip, dayType === t ? "ring-2 ring-teal-400" : "opacity-60 hover:opacity-100")}
              >
                {DAY_TYPE_META[t].label}
              </button>
            ))}
            <span className="text-[9.5px] text-muted-foreground">
              {dayType === "normal" ? "full board runs (2h drill + 6h env)" : dayType === "college-eve" ? "drill only — exams own the day" : "drill + light revisions/tests, no new chapter"}
            </span>
          </div>

          {/* the day map: what to do, in order */}
          {content ? (
            <div className="rounded-lg border border-border bg-muted/30 p-2.5">
              <div className="mb-1 text-[9.5px] font-black uppercase tracking-widest text-muted-foreground">what runs today — the order</div>
              <ol className="space-y-1">
                {content.dayMap.map((m, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] leading-snug">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-600/10 font-mono text-[9px] font-black text-teal-700 dark:text-teal-300">{i + 1}</span>
                    <span><b>{m.label}</b> — {m.detail}</span>
                  </li>
                ))}
              </ol>
              {content.briefing.length ? (
                <ul className="mt-2 space-y-0.5 border-t border-border/60 pt-2">
                  {content.briefing.slice(0, 3).map((b, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[10.5px] leading-snug text-muted-foreground">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal-500/70" />{b}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          {/* sessions with stage progress */}
          <div className="grid gap-1.5 sm:grid-cols-3">
            {day.sessions.map((s) => {
              const stg = sessionStagesDone(s, sel, planStages);
              return (
                <div key={s.id} className="rounded-lg border border-border bg-card/60 p-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-[10.5px] font-bold">{s.label}</span>
                    <span className="font-mono text-[9px] text-muted-foreground">{s.minutes}m</span>
                  </div>
                  <Progress value={(stg / 16) * 100} className="mt-1 h-1.5" />
                  <div className="mt-1 flex items-center justify-between text-[9px] text-muted-foreground">
                    <span>{stg}/16 stages</span>
                    <span>{stg === 16 ? <CheckCircle2 className="h-3 w-3 text-emerald-500" /> : sel === today ? <Play className="h-3 w-3 text-teal-500" /> : <Lock className="h-3 w-3" />}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TODAY'S CHAPTERS AT ATOMIC LEVEL */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="gap-1 bg-teal-600 text-white"><Layers className="h-3 w-3" /> TODAY&apos;S CHAPTERS — ATOMIC</Badge>
              {dayChapters.subject ? (
                (() => {
                  const acc = chapterAccuracy(dayChapters.subject.id);
                  const total = dayChapters.subject.topics.reduce((a, t) => a + t.subtopics.length, 0);
                  const got = dayChapters.subject.topics.reduce((a, t) => a + t.subtopics.filter((s) => isDone(s.id)).length, 0);
                  const lvl = levelOf(total ? got / total : 0, acc);
                  const L = LEVEL_META[lvl];
                  return (
                    <span className="flex items-center gap-1.5 text-[10.5px]">
                      <span className={cn("h-2 w-2 rounded-full", L.dot)} />
                      <span className={cn("font-bold", L.cls)}>{L.label}</span>
                      {acc !== null ? <span className="text-muted-foreground">· quiz accuracy {Math.round(acc * 100)}%</span> : <span className="text-muted-foreground">· no quiz data yet</span>}
                    </span>
                  );
                })()
              ) : (
                <span className="text-[10.5px] text-muted-foreground">no new chapter — test phase day</span>
              )}
            </div>
            {dayChapters.subject ? (
              <TopicList chapter={dayChapters.subject} isDone={isDone} onToggle={onToggle} />
            ) : null}
            {dayChapters.widening.map((w) => (
              <div key={w.id} className="space-y-1">
                <div className="text-[9.5px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-300">widening boost (T3 slot)</div>
                <TopicList chapter={w} isDone={isDone} onToggle={onToggle} />
              </div>
            ))}
            {dayChapters.tested.length ? (
              <div className="rounded-lg border border-cyan-200 bg-cyan-50/60 p-2 text-[10.5px] leading-snug dark:border-cyan-900 dark:bg-cyan-950/40">
                <b className="text-cyan-800 dark:text-cyan-300">Re-tested today ({dayChapters.tested.length} chapters):</b>{" "}
                {dayChapters.tested.map((t) => t.code).join(" · ")} — retention under the clock.
              </div>
            ) : null}
            {content ? (
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-muted-foreground">
                <span><b>Next:</b> {content.nextUp}</span>
                <span className="text-amber-700 dark:text-amber-300">tip: {content.examTip}</span>
              </div>
            ) : null}
          </div>

          {/* run today's session button */}
          {sel === today && onNavigate ? (
            <Button size="sm" className="gap-1.5" onClick={() => onNavigate("smartplan")}>
              <Play className="h-3.5 w-3.5" /> run today&apos;s staged sessions
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {/* ============ 4 · THE FULL ATOMIC TREE (all tracks) ============ */}
      <Card>
        <CardHeader className="gap-1.5 pb-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-violet-200 bg-violet-100 text-violet-800 dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-300"><Layers className="h-3 w-3" /> THE ATOMIC SYLLABUS TREE</Badge>
            <Badge variant="outline" className="text-[10.5px] text-muted-foreground">track → cluster → block → section → chapter → topic → subtopic</Badge>
          </div>
          <CardTitle className="text-[14px]">The whole smart syllabus — every atom, checkable</CardTitle>
          <CardDescription className="text-[11.5px]">
            Expand any track → cluster → block → chapter. Checking a subtopic marks it memorized (persisted). The % bars roll up: subtopic → topic → chapter → block → cluster → track.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[26rem] space-y-1.5 overflow-y-auto pr-1 scroll-pretty">
            {SMART_SYLLABUS_TREE.map((t: TreeTrack) => {
              const atoms = atomsOfTrack(t.id);
              const atomDone = t.id === "t3"
                ? atoms.filter((a) => isDone(a.id) && !a.id.endsWith("-d")).length
                : atoms.filter((a) => isDone(a.id)).length;
              const pct = atoms.length ? Math.round((atomDone / atoms.length) * 100) : 0;
              return <TrackNode key={t.id} track={t} pct={pct} atomDone={atomDone} atomTotal={atoms.length} isDone={isDone} onToggle={onToggle} />;
            })}
          </div>
        </CardContent>
      </Card>

      {/* ============ 5 · TRIMMED SYLLABUS ============ */}
      <Card className="border-amber-200/70 dark:border-amber-900/60">
        <CardHeader className="gap-1.5 pb-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300"><Scissors className="h-3 w-3" /> TRIMMED SYLLABUS — WHAT WAS CUT</Badge>
            <Badge variant="outline" className="text-[10.5px]">35 blocks · 189 official topics → smart {TRIM_ACCOUNTING.keptTopics}</Badge>
          </div>
          <CardTitle className="text-[14px]">{TRIM_ACCOUNTING.keptTopics} of {TRIM_ACCOUNTING.fullTopics} topics kept ({Math.round((TRIM_ACCOUNTING.keptTopics / TRIM_ACCOUNTING.fullTopics) * 100)}%) — the trimmed {TRIM_ACCOUNTING.fullTopics - TRIM_ACCOUNTING.keptTopics} are the low-frequency tail</CardTitle>
          <CardDescription className="text-[11.5px] leading-relaxed">
            The trim is <b>marks-based</b> (6-paper PYQ hit-lists), not convenience-based: the kept {TRIM_ACCOUNTING.keptChapters} chapters carry the repeated question mass (GA {TRIM_ACCOUNTING.gaKept} topics fully kept — 15 fixed marks, no trim). The trimmed tail is the derivation-heavy, once-in-6-papers topics — they are the ones the 60+ plan deliberately does not chase.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-1.5 sm:grid-cols-3">
            {TRIM_ACCOUNTING.perSection.map((p) => {
              const skipPct = 100 - p.keepPct;
              return (
                <div key={p.section} className="rounded-lg border border-border bg-card/60 p-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-bold">Sec {p.section}</span>
                    <span className="font-mono text-[11px] font-black text-amber-700 dark:text-amber-300">{p.kept}/{p.full}</span>
                  </div>
                  <div className="mt-1 flex h-1.5 overflow-hidden rounded-full bg-rose-200/70 dark:bg-rose-900/50" aria-label={`Sec ${p.section}: ${p.keepPct}% topics kept, ${skipPct}% trimmed`}>
                    <div className="h-full bg-emerald-500" style={{ width: `${p.keepPct}%` }} />
                  </div>
                  <div className="mt-1 flex items-baseline justify-between text-[9px]">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-300">{p.keepPct}% kept</span>
                    <span className="font-semibold text-rose-600 dark:text-rose-400">{skipPct}% skipped · {p.trimmed} trimmed</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 rounded-lg border border-amber-200/70 bg-amber-50/50 p-2 dark:border-amber-900/60 dark:bg-amber-950/20">
            <p className="text-[10px] leading-relaxed text-amber-800 dark:text-amber-300">
              <b>Read the bars the right way:</b> the green part is what you <b>KEEP</b> (study + drill), the rose gap is
              what you <b>SKIP</b>. Overall: {TRIM_ACCOUNTING.keptTopics}/{TRIM_ACCOUNTING.fullTopics} topics kept (
              {Math.round((TRIM_ACCOUNTING.keptTopics / TRIM_ACCOUNTING.fullTopics) * 100)}%) ·{" "}
              {TRIM_ACCOUNTING.fullTopics - TRIM_ACCOUNTING.keptTopics} skipped (
              {100 - Math.round((TRIM_ACCOUNTING.keptTopics / TRIM_ACCOUNTING.fullTopics) * 100)}%) — but the kept set is
              the PYQ-paying mass: every topic that paid in ≥5 of the 6 papers is inside it (hit-list cross-check, Marks
              Optimizer). Skipping topic COUNT is not skipping MARKS.
            </p>
          </div>
          <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
            Kept atoms per chapter: {TRIM_ACCOUNTING.keptAtoms} memorization atoms (the checkable rows above) + {TRIM_ACCOUNTING.gaKept} GA drill topics — every one tracked on this page. The 22-test ladder ({SMART_TEST_LADDER.length} graded checkpoints + sweeps + mocks) closes the plan: the syllabus ENDS with tests.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

// ---------- collapsible track/cluster/block nodes ----------

function TrackNode({ track, pct, atomDone, atomTotal, isDone, onToggle }: {
  track: TreeTrack; pct: number; atomDone: number; atomTotal: number;
  isDone: (id: string) => boolean; onToggle: (id: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="rounded-lg border border-border">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left hover:bg-accent/40" aria-expanded={open}>
        {open ? <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[12px] font-bold">{track.label}</span>
          <span className="block truncate text-[9.5px] text-muted-foreground">{track.tagline}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className={cn("font-mono text-[11px] font-black", pct === 100 ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground")}>{pct}%</span>
          <Progress value={pct} className="h-2 w-16" />
          <span className="hidden font-mono text-[9px] text-muted-foreground sm:inline">{atomDone}/{atomTotal}</span>
        </span>
      </button>
      {open ? (
        <div className="space-y-1.5 border-t border-border/60 px-2 py-2">
          <p className="px-1 text-[9px] italic text-muted-foreground">{track.basis}</p>
          {track.clusters.map((c) => {
            const cAtoms: string[] = [];
            for (const b of c.blocks) for (const ch of b.chapters) for (const tp of ch.topics) for (const s of tp.subtopics) cAtoms.push(s.id);
            const cDone = cAtoms.filter((a) => isDone(a)).length;
            return (
              <ClusterNode key={c.id} label={c.label} tagline={c.tagline} blocks={c.blocks} cDone={cDone} cTotal={cAtoms.length} isDone={isDone} onToggle={onToggle} />
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function ClusterNode({ label, tagline, blocks, cDone, cTotal, isDone, onToggle }: {
  label: string; tagline: string; blocks: TreeTrack["clusters"][number]["blocks"]; cDone: number; cTotal: number;
  isDone: (id: string) => boolean; onToggle: (id: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const pct = cTotal ? Math.round((cDone / cTotal) * 100) : 0;
  return (
    <div className="rounded-lg border border-border/70 bg-muted/20">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-accent/30" aria-expanded={open}>
        {open ? <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-bold">{label}</span>
          <span className="block truncate text-[9px] text-muted-foreground">{tagline}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5">
          <span className={cn("font-mono text-[10px] font-black", pct === 100 ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground")}>{pct}%</span>
          <Progress value={pct} className="h-1.5 w-12" />
        </span>
      </button>
      {open ? (
        <div className="space-y-1.5 border-t border-border/50 px-1.5 py-1.5">
          {blocks.map((b) => (
            <div key={b.id} className="space-y-1">
              <div className="flex items-center gap-1.5 px-1">
                <FlaskConical className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                <span className="text-[10.5px] font-bold">{b.label}</span>
                <Badge variant="outline" className="h-4.5 ml-auto px-1 text-[8px] text-muted-foreground">{b.section}</Badge>
              </div>
              {b.chapters.map((ch) => (
                <TopicList key={ch.id} chapter={ch} isDone={isDone} onToggle={onToggle} />
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}