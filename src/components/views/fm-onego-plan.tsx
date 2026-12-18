"use client";

// ============================================================
// FM ONE-GO DAY PLAN — the whole Fluid Mechanics block in one day
// ------------------------------------------------------------
// The user's directive: "full fm + ocf in one go plus notes for
// remaining topic and includes its pyqs, practice questions +
// nyqs, examples, shortnotes, flowcharts, sprint timed, then a
// test of whole this — todays plan for whole FM block."
//
// REFINEMENT (user): "only i wanna do fm parts i really need in
// water cluster" — so Phase A is now the ES-ESSENTIAL cut of the
// one-shot (real user-verified timestamps, deep-linked), with the
// ME-depth chapters moved to app-notes (Phase B).
//
// PHASE A — ES-essential video marathon (timestamp deep links)
// PHASE B — Notes for the CUT chapters (one-shot gaps)
// PHASE C — PYQ gauntlet (64 Qs across 12 banks, timed)
// PHASE D — Practice + NYQs + Examples
// PHASE E — Shortnotes + Flowcharts
// PHASE F — Final block test (whole FM, timed)
// ============================================================

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  FM_ONESHOT_URL,
  OCF_1_URL,
  OCF_2_URL,
} from "@/lib/data/staged/lecture-source";
import {
  FM_OS_STAMPS,
  OCF_1_STAMPS,
  OCF_2_STAMPS,
  ytAt,
  FM_WATCH_RAW_MIN,
  FM_SKIM_RAW_MIN,
  FM_ENGAGED_AT_SPEED,
  FM_CUT_MIN,
  FM_OS_FULL_MIN,
  OCF_AT_SPEED,
  FM_PHASE_A_AT_SPEED,
  type FmStamp,
} from "@/lib/data/staged/fm-block-timestamps";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  MonitorPlay,
  NotebookPen,
  TrendingUp,
  Pencil,
  StickyNote,
  Timer,
  PlayCircle,
  Clock,
  FastForward,
  FileText,
  Zap,
  Scissors,
  BookOpen,
  Link2,
} from "lucide-react";

// ---------- the PYQ banks for FM (real counts from pyq-library.ts) ----------

const FM_PYQ_BANKS: { id: string; label: string; qs: number; priority: string; note: string }[] = [
  { id: "fm-ocf", label: "Open Channel Flow", qs: 21, priority: "CRITICAL", note: "Specific energy, hydraulic jump, Manning — 4 of last 5 years, 4-7 Qs/yr." },
  { id: "fm-properties", label: "Properties of Fluids", qs: 15, priority: "HIGH", note: "Viscosity, surface tension, capillarity — 9 Qs in 2024 alone." },
  { id: "fm-statics", label: "Fluid Statics", qs: 13, priority: "HIGH", note: "Manometer conversion chains, pressure diagrams — 3 Qs in 2024." },
  { id: "fm-pipes", label: "Flow Through Pipes", qs: 3, priority: "HIGH", note: "Darcy-Weisbach, friction factor, minor losses." },
  { id: "fm-hydrostatic-forces", label: "Hydrostatic Forces", qs: 2, priority: "MEDIUM", note: "Gate/oil-water composites — new pattern since 2025." },
  { id: "fm-dynamics", label: "Fluid Dynamics", qs: 2, priority: "MEDIUM", note: "Bernoulli-with-losses, momentum-advects." },
  { id: "fm-dimensional", label: "Dimensional Analysis", qs: 2, priority: "MEDIUM", note: "Buckingham π, model-prototype relations." },
  { id: "fm-machines", label: "Hydraulic Machines", qs: 2, priority: "MEDIUM", note: "Specific speed, impulse turbines (light for ES)." },
  { id: "fm-pressure-measurement", label: "Pressure Measurement", qs: 1, priority: "LOW", note: "Differential manometer — covered in statics." },
  { id: "fm-laminar", label: "Laminar Flow", qs: 1, priority: "MEDIUM", note: "Hagen-Poiseuille — covered in pipes segment." },
  { id: "fm-drag-lift", label: "Drag and Lift", qs: 1, priority: "LOW", note: "One-shot is thin here — app notes own it." },
  { id: "fm-boundary-layer", label: "Boundary Layer", qs: 1, priority: "LOW", note: "Shallow for ES — skim only." },
];

const TOTAL_FM_PYQS = FM_PYQ_BANKS.reduce((s, b) => s + b.qs, 0);

// ---------- derived sets ----------

const ENGAGED: FmStamp[] = FM_OS_STAMPS.filter((s) => s.plan !== "skip");
const WATCH_PARTS = ENGAGED.filter((s) => s.plan === "watch-part");
const SKIMS = ENGAGED.filter((s) => s.plan === "skim");
const CUTS = FM_OS_STAMPS.filter((s) => s.plan === "skip" && s.durMin >= 3);

/** app-note fallback per cut chapter (Phase B) */
const CUT_FALLBACKS: { stampId: string; title: string; body: string; view: "notes" | null }[] = [
  {
    stampId: "os-nonnewt",
    title: "Non-Newtonian classification (1:18:06 · 47m cut)",
    body: "D2 notes: 4 rheogram classes (dilatant / pseudoplastic / Bingham / thixotropic) + yield stress one-liner — all ES asks.",
    view: "notes",
  },
  {
    stampId: "os-cvmom",
    title: "Momentum equation via control volume (6:31:55 · 23m cut)",
    body: "D6 notes: jet thrust on plates, force on pipe bends, momentum-advects — the fm-dynamics bank (2Q) tests exactly these.",
    view: "notes",
  },
  {
    stampId: "os-bl",
    title: "Boundary layer theory (9:30:45 · 77m cut)",
    body: "D7 notes: δ, δ* and separation as one-liners. 1 Q/yr, low — 77 ME-depth minutes are not worth it.",
    view: "notes",
  },
  {
    stampId: "os-props",
    title: "Drag & lift + pipe networks (thin/absent in video)",
    body: "D6 §jet-plates owns drag & lift; pipe networks defer to NPTEL L37 (D16). Pipe-network numericals sit in the water block.",
    view: "notes",
  },
];

// ---------- small pieces ----------

function StampChip({ href, stamp }: { href: string; stamp: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 rounded border border-violet-400/60 bg-violet-100/70 px-1.5 py-px text-[9.5px] font-black tabular-nums text-violet-800 transition-colors hover:bg-violet-200 dark:border-violet-700/60 dark:bg-violet-900/40 dark:text-violet-200 dark:hover:bg-violet-900/70"
      title="Open the video at this exact timestamp"
    >
      <Link2 className="h-2.5 w-2.5" /> {stamp}
    </a>
  );
}

function EngagedRow({
  stamp,
  checked,
  onToggle,
}: {
  stamp: FmStamp;
  checked: boolean;
  onToggle: () => void;
}) {
  const isSkim = stamp.plan === "skim";
  return (
    <li
      className={cn(
        "rounded-lg border p-2.5 transition-colors",
        checked
          ? "border-emerald-300 bg-emerald-50/50 dark:border-emerald-800/50 dark:bg-emerald-950/20"
          : "border-border bg-card hover:border-violet-300/50"
      )}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <button
          onClick={onToggle}
          aria-label={checked ? "Mark segment not done" : "Mark segment done"}
          className={cn(
            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-black transition-colors",
            checked
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-border bg-background text-transparent hover:border-violet-400"
          )}
        >
          ✓
        </button>
        <StampChip href={ytAt(FM_ONESHOT_URL, stamp.startSec)} stamp={stamp.stamp} />
        <span className={cn("text-[12px] font-bold leading-snug", checked && "line-through opacity-70")}>
          {stamp.label}
        </span>
        <Badge variant="outline" className="text-[8.5px] font-black text-muted-foreground">
          D{stamp.day}
        </Badge>
        {isSkim ? (
          <span className="flex items-center gap-0.5 rounded border border-sky-300/60 bg-sky-50/50 px-1 py-px text-[9px] font-bold text-sky-700 dark:border-sky-800/50 dark:bg-sky-950/30 dark:text-sky-300">
            <FastForward className="h-2.5 w-2.5" />1.5×
          </span>
        ) : (
          <span className="flex items-center gap-0.5 rounded border border-violet-300/60 bg-violet-50/50 px-1 py-px text-[9px] font-bold text-violet-700 dark:border-violet-800/50 dark:bg-violet-950/30 dark:text-violet-300">
            <FastForward className="h-2.5 w-2.5" />1.25×
          </span>
        )}
        <span className="rounded border border-border px-1 py-px text-[9px] font-bold tabular-nums text-muted-foreground">
          {stamp.engagedMin}m
        </span>
        {stamp.stopAt ? (
          <span className="rounded border border-rose-300/70 bg-rose-50/60 px-1 py-px text-[9px] font-black tabular-nums text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-300">
            STOP @ {stamp.stopAt}
          </span>
        ) : null}
      </div>
      <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{stamp.why}</p>
    </li>
  );
}

function OcfRow({
  id,
  url,
  label,
  stamps,
  checked,
  onToggle,
}: {
  id: string;
  url: string;
  label: string;
  stamps: { id: string; label: string; sec: number; plan: "watch" | "skip" }[];
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <li
      className={cn(
        "rounded-lg border p-2.5 transition-colors",
        checked
          ? "border-emerald-300 bg-emerald-50/50 dark:border-emerald-800/50 dark:bg-emerald-950/20"
          : "border-border bg-card hover:border-teal-300/50"
      )}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <button
          onClick={onToggle}
          aria-label={checked ? "Mark video not done" : "Mark video done"}
          className={cn(
            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-black transition-colors",
            checked
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-border bg-background text-transparent hover:border-teal-400"
          )}
        >
          ✓
        </button>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 rounded border border-teal-300/60 bg-teal-50/60 px-1.5 py-px text-[9.5px] font-bold text-teal-700 transition-colors hover:bg-teal-100 dark:border-teal-800/50 dark:bg-teal-950/30 dark:text-teal-300"
        >
          <PlayCircle className="h-2.5 w-2.5" /> Play
        </a>
        <span className={cn("text-[12px] font-bold leading-snug", checked && "line-through opacity-70")}>{label}</span>
        <span className="flex items-center gap-0.5 rounded border border-teal-300/60 bg-teal-50/50 px-1 py-px text-[9px] font-bold text-teal-700 dark:border-teal-800/50 dark:bg-teal-950/30 dark:text-teal-300">
          <FastForward className="h-2.5 w-2.5" />1.25×
        </span>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-1">
        {stamps.map((st) =>
          st.plan === "skip" ? (
            <span
              key={st.id}
              className="inline-flex items-center gap-0.5 rounded border border-rose-300/70 bg-rose-50/60 px-1.5 py-px text-[9px] font-bold text-rose-700 line-through dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-300"
            >
              {st.label} · {Math.floor(st.sec / 3600)}:{String(Math.floor((st.sec % 3600) / 60)).padStart(2, "0")}:{String(st.sec % 60).padStart(2, "0")}
            </span>
          ) : (
            <StampChip key={st.id} href={ytAt(url, st.sec)} stamp={st.label} />
          )
        )}
      </div>
    </li>
  );
}

// ---------- component ----------

export function FMOneGoPlan() {
  const setView = useNotesStore((s) => s.setView);
  const [checked, setChecked] = React.useState<Record<string, boolean>>({});
  const toggle = (id: string) => setChecked((c) => ({ ...c, [id]: !c[id] }));
  const doneCount = Object.values(checked).filter(Boolean).length;
  const totalSteps = ENGAGED.length + 2 + 5; // engaged one-shot stamps + 2 OCF videos + 5 phases

  return (
    <Card className="overflow-hidden border-rose-300/60 dark:border-rose-800/50">
      {/* header */}
      <div className="bg-gradient-to-br from-rose-500/10 via-teal-500/5 to-transparent p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-teal-600 text-white">
            <Zap className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-black leading-tight sm:text-lg">TODAY · FM Block in ONE GO</h2>
            <p className="text-[11.5px] leading-snug text-muted-foreground">
              ES-essential cut of the FM one-shot (real timestamps, deep-linked) → cut-chapter notes → 64-PYQ gauntlet → practice → shortnotes → final test
            </p>
          </div>
          <Badge variant="outline" className="shrink-0 border-rose-300 text-[10px] font-black tabular-nums text-rose-700 dark:border-rose-800/60 dark:text-rose-300">
            {doneCount}/{totalSteps} done
          </Badge>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Badge variant="outline" className="text-[9.5px] font-bold"><MonitorPlay className="mr-0.5 h-2.5 w-2.5" /> {(FM_PHASE_A_AT_SPEED / 60).toFixed(1)}h video @1.25-1.5×</Badge>
          <Badge variant="outline" className="text-[9.5px] font-bold"><Scissors className="mr-0.5 h-2.5 w-2.5" /> cut {Math.round((FM_OS_FULL_MIN / 1.25 - FM_ENGAGED_AT_SPEED) / 60 * 10) / 10}h vs full one-shot</Badge>
          <Badge variant="outline" className="text-[9.5px] font-bold"><TrendingUp className="mr-0.5 h-2.5 w-2.5" /> {TOTAL_FM_PYQS} PYQs</Badge>
          <Badge variant="outline" className="text-[9.5px] font-bold"><Timer className="mr-0.5 h-2.5 w-2.5" /> Final test 15Q/30m</Badge>
          <Badge variant="outline" className="text-[9.5px] font-bold"><Clock className="mr-0.5 h-2.5 w-2.5" /> Mega-day ≈ {Math.round((FM_PHASE_A_AT_SPEED + 330) / 30) / 2}h total</Badge>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* ---- PHASE A · ES-ESSENTIAL VIDEO MARATHON ---- */}
        <section>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-100 text-[10px] font-black text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">A</span>
            <MonitorPlay className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <h3 className="text-[12px] font-black uppercase tracking-wide">Video marathon — only the parts ES needs</h3>
            <Badge variant="outline" className="ml-auto text-[9px] font-bold tabular-nums">
              {FM_ENGAGED_AT_SPEED}m one-shot ({FM_WATCH_RAW_MIN}m watch + {FM_SKIM_RAW_MIN}m skim) + {OCF_AT_SPEED}m OCF · raw {(FM_OS_FULL_MIN / 60).toFixed(1)}h cut to {((FM_ENGAGED_AT_SPEED + OCF_AT_SPEED) / 60).toFixed(1)}h
            </Badge>
          </div>

          {/* watch / watch-part list */}
          <ul className="space-y-1.5">
            {ENGAGED.filter((s) => s.plan !== "skim").map((s) => (
              <EngagedRow key={s.id} stamp={s} checked={!!checked[s.id]} onToggle={() => toggle(s.id)} />
            ))}
            {/* skims */}
            {SKIMS.map((s) => (
              <EngagedRow key={s.id} stamp={s} checked={!!checked[s.id]} onToggle={() => toggle(s.id)} />
            ))}
            {/* OCF pair — the channel half (ES-critical, 21-Q bank) */}
            <OcfRow
              id="ocf-1"
              url={OCF_1_URL}
              label="OCF 1 — Froude, Chezy/Manning, specific energy & force"
              stamps={OCF_1_STAMPS}
              checked={!!checked["ocf-1"]}
              onToggle={() => toggle("ocf-1")}
            />
            <OcfRow
              id="ocf-2"
              url={OCF_2_URL}
              label="OCF 2 — transitions, GVF, hydraulic jump (surge cut)"
              stamps={OCF_2_STAMPS}
              checked={!!checked["ocf-2"]}
              onToggle={() => toggle("ocf-2")}
            />
          </ul>

          {/* the CUT strip */}
          <div className="mt-2.5 rounded-lg border border-amber-300/60 bg-amber-50/50 p-2.5 dark:border-amber-800/50 dark:bg-amber-950/20">
            <div className="flex items-center gap-1.5">
              <Scissors className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-800 dark:text-amber-300">
                Cut from the one-shot ({FM_CUT_MIN}m saved) — covered by notes instead
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {CUTS.map((c) => (
                <span key={c.id} className="inline-flex items-center gap-1 rounded border border-amber-300/70 bg-background/60 px-1.5 py-px text-[9px] font-bold text-amber-800 dark:border-amber-800/60 dark:text-amber-300">
                  <Clock className="h-2.5 w-2.5" />{c.stamp} {c.label} ({c.durMin}m)
                </span>
              ))}
              <span className="inline-flex items-center gap-1 rounded border border-border px-1.5 py-px text-[9px] font-bold text-muted-foreground">
                + 3 section headers / intro
              </span>
            </div>
          </div>
        </section>

        {/* ---- PHASE B · NOTES FOR THE CUT CHAPTERS ---- */}
        <section>
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-teal-100 text-[10px] font-black text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">B</span>
            <NotebookPen className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <h3 className="text-[12px] font-black uppercase tracking-wide">Notes — exactly what we cut + post-video compression</h3>
            <Badge variant="outline" className="ml-auto text-[9px] font-bold">~45m</Badge>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {CUT_FALLBACKS.map((f) => (
              <div key={f.stampId} className="rounded-lg border border-teal-300/50 bg-teal-50/40 p-2.5 dark:border-teal-800/40 dark:bg-teal-950/20">
                <p className="text-[11.5px] font-bold text-foreground">{f.title}</p>
                <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{f.body}</p>
                {f.view ? (
                  <Button size="sm" variant="outline" className="mt-2 h-7 w-full text-[10px]" onClick={() => setView("notes")}>
                    <FileText className="mr-1 h-3 w-3" /> Open Notes
                  </Button>
                ) : null}
              </div>
            ))}
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="flex items-center gap-1.5 text-[11.5px] font-bold"><BookOpen className="h-3.5 w-3.5 text-teal-600" /> After each segment — compress</p>
              <p className="text-[10px] text-muted-foreground">Read the matching D2-D7 in-app note card right after watching, to compress the video into exam shape.</p>
              <Button size="sm" variant="outline" className="mt-2 h-7 w-full text-[10px]" onClick={() => setView("notes")}>
                <FileText className="mr-1 h-3 w-3" /> Open Notes
              </Button>
            </div>
          </div>
        </section>

        {/* ---- PHASE C · PYQ GAUNTLET ---- */}
        <section>
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-rose-100 text-[10px] font-black text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">C</span>
            <TrendingUp className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            <h3 className="text-[12px] font-black uppercase tracking-wide">PYQ gauntlet — all {TOTAL_FM_PYQS} FM questions, timed</h3>
            <Badge variant="outline" className="ml-auto text-[9px] font-bold">~2h sprint</Badge>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {FM_PYQ_BANKS.map((bank) => (
              <div key={bank.id} className="flex items-start gap-2 rounded-lg border border-border bg-card px-2.5 py-2">
                <span className={cn(
                  "mt-0.5 shrink-0 rounded-full border px-1.5 py-px text-[8px] font-black uppercase",
                  bank.priority === "CRITICAL" ? "border-rose-400 bg-rose-100 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                  : bank.priority === "HIGH" ? "border-amber-400 bg-amber-100 text-amber-700 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                  : "border-border bg-muted text-muted-foreground"
                )}>{bank.priority}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11.5px] font-bold leading-tight text-foreground">{bank.label}</span>
                    <span className="ml-auto text-[10px] font-black tabular-nums text-rose-600 dark:text-rose-400">{bank.qs}Q</span>
                  </div>
                  <p className="text-[9.5px] leading-snug text-muted-foreground">{bank.note}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" className="flex-1" onClick={() => setView("pyq")}>
              <TrendingUp className="mr-1.5 h-3.5 w-3.5" /> Open PYQ Bank (FM filters)
            </Button>
            <Button size="sm" variant="outline" className="flex-1" onClick={() => setView("sprint")}>
              <Timer className="mr-1.5 h-3.5 w-3.5" /> Timed sprint mode
            </Button>
          </div>
        </section>

        {/* ---- PHASE D · PRACTICE + NYQs + EXAMPLES ---- */}
        <section>
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-100 text-[10px] font-black text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">D</span>
            <Pencil className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <h3 className="text-[12px] font-black uppercase tracking-wide">Practice + NYQs + Examples</h3>
            <Badge variant="outline" className="ml-auto text-[9px] font-bold">~1.5h</Badge>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="text-[11.5px] font-bold">Practice sets</p>
              <p className="text-[10px] text-muted-foreground">Concept + numerical mix, FM topics</p>
              <Button size="sm" variant="outline" className="mt-2 h-7 w-full text-[10px]" onClick={() => setView("practice")}>Open Practice</Button>
            </div>
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="text-[11.5px] font-bold">NYQs (next-year Qs)</p>
              <p className="text-[10px] text-muted-foreground">Fresh-pattern questions predicted for 2027</p>
              <Button size="sm" variant="outline" className="mt-2 h-7 w-full text-[10px]" onClick={() => setView("qbank")}>Open Question Bank</Button>
            </div>
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="text-[11.5px] font-bold">Worked examples</p>
              <p className="text-[10px] text-muted-foreground">Step-by-step solved FM numericals</p>
              <Button size="sm" variant="outline" className="mt-2 h-7 w-full text-[10px]" onClick={() => setView("numerical")}>Open Numericals</Button>
            </div>
          </div>
        </section>

        {/* ---- PHASE E · SHORTNOTES + FLOWCHARTS ---- */}
        <section>
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-[10px] font-black text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">E</span>
            <StickyNote className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[12px] font-black uppercase tracking-wide">Shortnotes + Flowcharts</h3>
            <Badge variant="outline" className="ml-auto text-[9px] font-bold">~45m</Badge>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="text-[11.5px] font-bold">Shortnotes skim — FM formula sheet</p>
              <p className="text-[10px] text-muted-foreground">All FM formulas compressed: manometer, hydrostatic, Bernoulli, Moody, Manning, jump, specific energy.</p>
              <Button size="sm" variant="outline" className="mt-2 h-7 w-full text-[10px]" onClick={() => setView("shortnotes")}>Open Short Notes</Button>
            </div>
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="text-[11.5px] font-bold">Flowcharts — decision trees</p>
              <p className="text-[10px] text-muted-foreground">Reynolds regime classification, Moody chart logic, HGL/TEL rules, sub/super-critical flow.</p>
              <Button size="sm" variant="outline" className="mt-2 h-7 w-full text-[10px]" onClick={() => setView("flowcharts")}>Open Flowcharts</Button>
            </div>
          </div>
        </section>

        {/* ---- PHASE F · FINAL TEST ---- */}
        <section className="rounded-xl border-2 border-amber-400/60 bg-amber-50/40 p-3 dark:border-amber-800/60 dark:bg-amber-950/20">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-500 text-[10px] font-black text-white">F</span>
            <Timer className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[12px] font-black uppercase tracking-wide">Final block test — the whole FM block</h3>
            <Badge variant="outline" className="ml-auto border-amber-400 text-[9px] font-black text-amber-700 dark:border-amber-700 dark:text-amber-300">15Q · 30m · ≥70% to seal</Badge>
          </div>
          <p className="text-[10.5px] leading-relaxed text-muted-foreground">
            Mixed gauntlet drawing from all 12 FM banks — properties, statics, kinematics, Bernoulli applications, momentum, dimensional analysis, pipes, and the OCF pair&apos;s specific energy / Manning / hydraulic jump. Every wrong answer goes to the Error-Lock Book with a 48h re-solve. Pass at ≥70% → the block seals and the cluster progress advances.
          </p>
          <Button size="sm" className="mt-2.5 w-full bg-amber-600 text-white hover:bg-amber-700" onClick={() => setView("mocktest")}>
            <Timer className="mr-1.5 h-3.5 w-3.5" /> Start the FM block test
          </Button>
        </section>
      </div>
    </Card>
  );
}