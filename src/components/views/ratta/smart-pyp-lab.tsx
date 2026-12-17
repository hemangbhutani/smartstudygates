"use client";

// ============================================================
// GATE ES 2027 · PYP ANALYTICS LAB — the view
// ------------------------------------------------------------
// 6 shared papers × 9 sections × 8 analyst personas: every one
// of the series on this board is computed in
// lib/data/smart-pyp-analytics.ts straight from the shared-paper
// data (marks, hit-list, curriculum hours, PYQ bank) — none of
// it is opinion. Filters: persona chips × angle chips. Series
// cards carry pure-CSS mini bar charts (no chart libraries).
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Brain,
  ClipboardCheck,
  Map as MapIcon,
  Megaphone,
  ShieldAlert,
  Sigma,
  Timer,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import {
  PYP_ANGLES,
  PYP_HIGHLIGHTS,
  PYP_PERSONAS,
  PYP_SERIES,
  PYP_SERIES_COUNT,
  type PypAngle,
  type PypPersonaId,
  type PypSeries,
} from "@/lib/data/smart-pyp-analytics";
import { SECTION_KEYS, SMART_CURRICULUM, SMART_PAPERS, SMART_TOPIC_HITS } from "@/lib/data/smart-study";

// persona chips + card badges — one icon and one accent per persona
const PERSONA_ICON: Record<PypPersonaId, LucideIcon> = {
  statistician: Sigma,
  examiner: ClipboardCheck,
  topper: Trophy,
  coach: Megaphone,
  psychologist: Brain,
  riskmanager: ShieldAlert,
  cartographer: MapIcon,
  timekeeper: Timer,
};

const PERSONA_CLS: Record<PypPersonaId, string> = {
  statistician: "border-teal-300 bg-teal-50 text-teal-700 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-300",
  examiner: "border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-300",
  topper: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
  coach: "border-lime-300 bg-lime-50 text-lime-700 dark:border-lime-900 dark:bg-lime-950/40 dark:text-lime-300",
  psychologist: "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300",
  riskmanager: "border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300",
  cartographer: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
  timekeeper: "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-700 dark:border-fuchsia-900 dark:bg-fuchsia-950/40 dark:text-fuchsia-300",
};

const TONE_CLS: Record<PypSeries["tone"], string> = {
  high: "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300",
  mid: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
  low: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
};

const angleLabel = (a: PypAngle): string => PYP_ANGLES.find((x) => x.id === a)?.label ?? a;

/** pure-CSS mini bar chart: emerald gradient bars, 9px labels, horizontal scroll on mobile */
function BarChart({ points }: { points: PypSeries["points"] }) {
  const max = Math.max(...points.map((p) => p.value), 1);
  return (
    <div className="overflow-x-auto pb-1" aria-hidden="true">
      <div className="flex min-w-max items-end gap-1.5">
        {points.map((p) => {
          const h = Math.max(4, Math.round((p.value / max) * 52));
          return (
            <div key={p.label} className="flex w-[38px] shrink-0 flex-col items-center gap-1">
              <div className="flex h-[52px] w-full flex-col justify-end">
                <div
                  title={`${p.label}: ${p.value}`}
                  className={cn(
                    "w-full rounded-t",
                    p.value > 0
                      ? "bg-gradient-to-t from-emerald-600 to-emerald-400 dark:from-emerald-500 dark:to-emerald-300"
                      : "bg-muted-foreground/20"
                  )}
                  style={{ height: `${h}px` }}
                />
              </div>
              <span className="w-full break-words text-center text-[9px] leading-[1.15] text-muted-foreground">
                {p.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SeriesCard({ s }: { s: PypSeries }) {
  const Icon = PERSONA_ICON[s.persona];
  const personaMeta = PYP_PERSONAS.find((p) => p.id === s.persona);
  return (
    <Card className="break-inside-avoid">
      <CardContent className="space-y-2.5 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge
            variant="outline"
            className={cn("gap-1 text-[9px] font-black uppercase tracking-wider", PERSONA_CLS[s.persona])}
            title={personaMeta?.blurb}
          >
            <Icon className="h-3 w-3" />
            {personaMeta?.label ?? s.persona}
          </Badge>
          <Badge variant="outline" className="text-[9px] font-black uppercase tracking-wider text-muted-foreground">
            {angleLabel(s.angle)}
          </Badge>
          <Badge variant="outline" className={cn("text-[9px] font-black uppercase tracking-wider", TONE_CLS[s.tone])}>
            {s.tone}
          </Badge>
          <span className="ml-auto text-[9px] font-black uppercase tracking-widest text-muted-foreground/70">
            {s.scope}
          </span>
        </div>
        <div>
          <h4 className="text-[13px] font-bold leading-snug">{s.title}</h4>
          <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{s.question}</p>
        </div>
        <BarChart points={s.points} />
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/70">headline</span>
          <span className="font-mono text-[18px] font-black leading-tight">{s.headline}</span>
        </div>
        <p className="text-[12px] leading-relaxed text-muted-foreground">{s.insight}</p>
        <div className="border-l-2 border-emerald-500 bg-emerald-50/60 pl-2.5 dark:bg-emerald-950/25">
          <p className="py-1.5 text-[12px] leading-relaxed">{s.action}</p>
        </div>
        <ul className="sr-only">
          {s.points.map((p) => (
            <li key={p.label}>{`${p.label}: ${p.value}`}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

type PersonaFilter = "all" | PypPersonaId;
type AngleFilter = "all" | PypAngle;

const CHIP_ON =
  "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700 dark:border-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-600";
const CHIP_OFF = "border-border bg-muted/50 text-foreground hover:bg-accent";

export function SmartPypLab() {
  const [persona, setPersona] = React.useState<PersonaFilter>("all");
  const [angle, setAngle] = React.useState<AngleFilter>("all");

  const personaCounts = React.useMemo(() => {
    const m = new Map<PypPersonaId, number>();
    PYP_SERIES.forEach((s) => m.set(s.persona, (m.get(s.persona) ?? 0) + 1));
    return m;
  }, []);

  const angleCounts = React.useMemo(() => {
    const m = new Map<PypAngle, number>();
    PYP_SERIES.forEach((s) => m.set(s.angle, (m.get(s.angle) ?? 0) + 1));
    return m;
  }, []);

  const filtered = React.useMemo(
    () =>
      PYP_SERIES.filter(
        (s) => (persona === "all" || s.persona === persona) && (angle === "all" || s.angle === angle)
      ),
    [persona, angle]
  );

  const hasFilter = persona !== "all" || angle !== "all";

  return (
    <section aria-label="PYP Analytics Lab — 6-paper analytics" className="space-y-5">
      {/* ---- hero ---- */}
      <Card className="border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 to-transparent dark:border-emerald-900/60 dark:from-emerald-950/20">
        <CardContent className="space-y-3 p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-emerald-600 text-white">
              <Sigma className="h-3 w-3" /> PYP ANALYTICS LAB
            </Badge>
            <Badge variant="outline" className="text-[10.5px] font-bold">
              {PYP_SERIES_COUNT} computed series
            </Badge>
            <Badge variant="outline" className="text-[10.5px] font-bold">
              {PYP_PERSONAS.length} personas · {PYP_ANGLES.length} angles
            </Badge>
          </div>
          <h2 className="text-base font-black sm:text-lg">
            The 6-paper evidence, computed to {PYP_SERIES_COUNT} series
          </h2>
          <p className="text-[12.5px] leading-relaxed text-muted-foreground">
            6 papers × 9 sections × 8 personas — every series is computed from the shared-paper data, not opinion.
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">papers</div>
              <div className="mt-1 text-xl font-black font-mono">{SMART_PAPERS.length}</div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">2021–2026, shared ES only</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">sections</div>
              <div className="mt-1 text-xl font-black font-mono">{SECTION_KEYS.length}</div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">s1 maths + s2–s9 env</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">chapters</div>
              <div className="mt-1 text-xl font-black font-mono">{SMART_CURRICULUM.length}</div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">the smart-set curriculum</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">hit-topics</div>
              <div className="mt-1 text-xl font-black font-mono">{SMART_TOPIC_HITS.length}</div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">6-paper frequency list</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ---- highlights strip ---- */}
      <Card>
        <CardContent className="space-y-2 p-4">
          <div className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground">
            what the {SMART_PAPERS.length} papers scream — {PYP_HIGHLIGHTS.length} headline findings
          </div>
          <ul className="flex flex-wrap gap-1.5">
            {PYP_HIGHLIGHTS.map((h) => (
              <li key={h.id}>
                <Badge
                  variant="outline"
                  className="max-w-full border-amber-200 bg-amber-50 text-[10px] leading-snug text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
                >
                  {h.text}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* ---- filters ---- */}
      <Card>
        <CardContent className="space-y-4 p-4">
          <div className="space-y-2">
            <div className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground">
              persona — who reads the data
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by persona">
              <Button
                variant="outline"
                aria-pressed={persona === "all"}
                onClick={() => setPersona("all")}
                className={cn("min-h-[44px] gap-1.5 px-3 text-[11px] font-bold", persona === "all" ? CHIP_ON : CHIP_OFF)}
              >
                All personas
                <span className={cn("font-mono text-[9px]", persona === "all" ? "text-white/80" : "text-muted-foreground")}>
                  {PYP_SERIES_COUNT}
                </span>
              </Button>
              {PYP_PERSONAS.map((p) => {
                const Icon = PERSONA_ICON[p.id];
                const active = persona === p.id;
                return (
                  <Button
                    key={p.id}
                    variant="outline"
                    aria-pressed={active}
                    title={p.blurb}
                    onClick={() => setPersona(active ? "all" : p.id)}
                    className={cn("min-h-[44px] gap-1.5 px-3 text-[11px] font-bold", active ? CHIP_ON : CHIP_OFF)}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {p.label}
                    <span className={cn("font-mono text-[9px]", active ? "text-white/80" : "text-muted-foreground")}>
                      {personaCounts.get(p.id) ?? 0}
                    </span>
                  </Button>
                );
              })}
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground">
              angle — the analytical lens
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by angle">
              <Button
                variant="outline"
                aria-pressed={angle === "all"}
                onClick={() => setAngle("all")}
                className={cn("min-h-[44px] gap-1.5 px-3 text-[10.5px] font-bold", angle === "all" ? CHIP_ON : CHIP_OFF)}
              >
                All angles
              </Button>
              {PYP_ANGLES.map((x) => {
                const active = angle === x.id;
                return (
                  <Button
                    key={x.id}
                    variant="outline"
                    aria-pressed={active}
                    title={x.blurb}
                    onClick={() => setAngle(active ? "all" : x.id)}
                    className={cn("min-h-[44px] gap-1.5 px-3 text-[10.5px] font-bold", active ? CHIP_ON : CHIP_OFF)}
                  >
                    {x.label}
                    <span className={cn("font-mono text-[9px]", active ? "text-white/80" : "text-muted-foreground")}>
                      {angleCounts.get(x.id) ?? 0}
                    </span>
                  </Button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
            <span className="text-[11px] font-bold text-muted-foreground">
              showing {filtered.length} of {PYP_SERIES_COUNT} series
            </span>
            {hasFilter ? (
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5 text-[11px]"
                onClick={() => {
                  setPersona("all");
                  setAngle("all");
                }}
              >
                Clear filters
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>

      {/* ---- the series grid ---- */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filtered.map((s) => (
            <SeriesCard key={s.id} s={s} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="space-y-3 p-6 text-center">
            <p className="text-[12px] text-muted-foreground">
              No series under this persona × angle pair yet — try another combination.
            </p>
            <Button
              size="sm"
              className="bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              onClick={() => {
                setPersona("all");
                setAngle("all");
              }}
            >
              Clear filters
            </Button>
          </CardContent>
        </Card>
      )}
    </section>
  );
}

export default SmartPypLab;