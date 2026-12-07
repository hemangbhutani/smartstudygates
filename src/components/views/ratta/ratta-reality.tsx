"use client";

// ============================================================
// GATE ES 2027 · SMART STUDY · REALITY view
// (the 60+ target math + the legacy rote ceiling as reference)
// ============================================================

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RATTA_REALITY } from "@/lib/data/ratta-strategy";
import { SMART_TARGET } from "@/lib/data/smart-study";
import { Zap, CheckCircle2, TrendingUp } from "lucide-react";

export function RattaReality() {
  const r = RATTA_REALITY;
  return (
    <section aria-label="Score reality" className="space-y-5">
      {/* hero — the 60+ target */}
      <Card className="border-emerald-200/70 dark:border-emerald-900/60">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Zap className="h-3 w-3" /> SMART STUDY TARGET
            </Badge>
            <CardDescription className="text-[12px]">
              GA + Maths full (22/28) + Sec 2–9 selected chapters (38–42) — cutoff {SMART_TARGET.cutoffBand} cleared with margin
            </CardDescription>
          </div>
          <CardTitle className="text-xl sm:text-2xl">
            Minimum-topic route lands at{" "}
            <span className="text-emerald-600 dark:text-emerald-400">{SMART_TARGET.total}</span>
            <span className="text-muted-foreground font-normal text-base"> / 100</span>
          </CardTitle>
          <CardDescription className="text-[13px] leading-relaxed">
            Not the whole syllabus — only what the 6 ES papers pay, in the cheapest form: direct rote +
            1–2-formula numericals. {SMART_TARGET.gaMaths.why}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <ScoreBar
              label="Smart Study plan"
              band={[60, 64]}
              tone="emerald"
              note="GA+Maths 22 + selected Sec 2–9 38–42"
            />
            <ScoreBar
              label="ES cutoff band (General)"
              band={[45, 53]}
              tone="neutral"
              note="the smart route sits safely above"
            />
            <ScoreBar
              label="Rote-only WITHOUT the smart set"
              band={[40, 46]}
              tone="rose"
              note="the old ceiling — why selection matters"
            />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">track 1 · GA + Maths</div>
              <div className="mt-1 text-lg font-black">{SMART_TARGET.gaMaths.expect} / {SMART_TARGET.gaMaths.available}</div>
              <p className="text-[10.5px] text-muted-foreground">full practice — 10-year grids, timed sets of 10</p>
            </div>
            <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/60 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/25">
              <div className="text-[10px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-300">track 2 · Sec 2–9 smart set</div>
              <div className="mt-1 text-lg font-black">{SMART_TARGET.envSet.expect} / {SMART_TARGET.envSet.available}</div>
              <p className="text-[10.5px] text-muted-foreground">≈25 chapters — standalone rote + atomic + basic numericals</p>
            </div>
          </div>
          <p className="rounded-lg border border-emerald-200/70 bg-emerald-50/70 p-3 text-[13px] font-medium leading-relaxed text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
            22 + 38–42 = {SMART_TARGET.total} — the 60+ the user asked for, on the minimum topic count.
          </p>
        </CardContent>
      </Card>

      {/* component table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Where the marks actually come from</CardTitle>
          <CardDescription>
            paper = GA 15 + subject 85 (maths inside subject) · capture = realistic rote-only take
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-[12px]">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">Component</th>
                  <th className="py-2 pr-3 font-semibold">Available</th>
                  <th className="py-2 pr-3 font-semibold">You capture</th>
                  <th className="py-2 font-semibold">Why</th>
                </tr>
              </thead>
              <tbody>
                {r.components.map((c) => (
                  <tr key={c.name} className="border-b border-border/60 last:border-0 align-top">
                    <td className="py-2.5 pr-3 font-medium">{c.name}</td>
                    <td className="py-2.5 pr-3 text-muted-foreground">{c.available}</td>
                    <td
                      className={cn(
                        "py-2.5 pr-3 font-bold",
                        c.tone === "good"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : c.tone === "ok"
                            ? "text-amber-600 dark:text-amber-400"
                            : "text-rose-600 dark:text-rose-400"
                      )}
                    >
                      {c.capture}
                    </td>
                    <td className="py-2.5 text-muted-foreground leading-relaxed">{c.why}</td>
                  </tr>
                ))}
                <tr className="border-t border-border font-semibold">
                  <td className="py-2.5 pr-3">Total</td>
                  <td className="py-2.5 pr-3 text-muted-foreground">100</td>
                  <td className="py-2.5 pr-3 text-rose-600 dark:text-rose-400">{r.ceiling}</td>
                  <td className="py-2.5 text-muted-foreground">cutoff band {r.cutoffBand} — miss in most years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Separator className="my-4" />
          <p className="text-[12px] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Why rote caps at ~60%: </span>
            {r.whyLeak}
          </p>
        </CardContent>
      </Card>

      {/* the fix */}
      <Card className="border-emerald-200/70 dark:border-emerald-900/60">
        <CardHeader className="pb-3">
          <Badge className="w-fit gap-1 border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Zap className="h-3 w-3" /> the cheapest fix
          </Badge>
          <CardTitle className="text-base">{r.fix.headline}</CardTitle>
          <CardDescription className="text-[13px] leading-relaxed">{r.fix.idea}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2">
            {r.fix.pack.map((p) => (
              <div
                key={p}
                className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-[12px]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                {p}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50/80 p-3 text-[13px] font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
            <TrendingUp className="h-4 w-4 shrink-0" />
            {r.fix.target}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function ScoreBar({
  label,
  band,
  tone,
  note,
}: {
  label: string;
  band: [number, number];
  tone: "rose" | "emerald" | "neutral";
  note: string;
}) {
  const [a, b] = band;
  const barCls =
    tone === "rose"
      ? "bg-rose-500/80 dark:bg-rose-600/80"
      : tone === "emerald"
        ? "bg-emerald-500/80 dark:bg-emerald-600/80"
        : "bg-zinc-400/70 dark:bg-zinc-600/70 border border-dashed border-zinc-600/50";
  return (
    <div>
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-1">
        <span className="text-[12px] font-semibold">{label}</span>
        <span className="text-[11px] text-muted-foreground">
          {a}–{b} <span className="hidden sm:inline">· {note}</span>
        </span>
      </div>
      <div className="relative h-6 overflow-hidden rounded-md border border-border bg-muted/50">
        <div
          className={cn("absolute inset-y-0 rounded-[3px]", barCls)}
          style={{ left: `${a}%`, width: `${b - a}%` }}
          role="img"
          aria-label={`${label}: ${a} to ${b} out of 100`}
        />
        {/* cutoff guide at 45 & 53 for reference on every bar */}
        <div className="absolute inset-y-0 w-px bg-foreground/25" style={{ left: "45%" }} />
        <div className="absolute inset-y-0 w-px bg-foreground/25" style={{ left: "53%" }} />
      </div>
    </div>
  );
}
