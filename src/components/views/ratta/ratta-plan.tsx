"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · PLAN view
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RATTA_PHASES, RATTA_ROUTINE, RATTA_RULES } from "@/lib/data/ratta-strategy";
import { CheckCircle2, Route } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRatta } from "./ratta-store";
import { phaseProgress } from "./ratta-utils";
import type { RattaView } from "./ratta-nav";
import { SMART_PLAN_META } from "@/lib/data/smart-study-plan";

export function RattaPlan({ onNavigate }: { onNavigate?: (v: RattaView) => void }) {
  const { done } = useRatta();
  const live = React.useMemo(() => phaseProgress(done), [done]);

  return (
    <section aria-label="Smart Study plan" className="space-y-5">
      {/* staged plan bridge */}
      <Card className="border-emerald-300/70 bg-gradient-to-br from-emerald-50/70 to-transparent dark:border-emerald-800/60 dark:from-emerald-950/20">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Route className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[13.5px] font-bold">
              The staged 40-day board — the syllabus ends with tests
            </div>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
              {SMART_PLAN_META.chapters} chapters in P1 (D1–D24), then the test phase — P2 re-pass, P3 five sectionals, P4
              the all-PYQ + all-NYQ sweeps + the practice marathon, P5 the mock finale ending in the D40 grand-mock verdict.
              16-stage sessions, a GA+Maths drill every day, weekly goals W1–W6, and the college-exam day types riding
              through the whole board.
            </p>
          </div>
          {onNavigate ? (
            <Button
              size="sm"
              className="shrink-0 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              onClick={() => onNavigate("smartplan")}
            >
              <Route className="h-3.5 w-3.5" /> Open Staged Plan
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {/* phases — with live progress */}
      <div className="space-y-3">
        {RATTA_PHASES.map((p, idx) => {
          const lp = live.find((x) => x.id === p.id);
          const pct = lp && lp.total > 0 ? (lp.done / lp.total) * 100 : 0;
          return (
            <Card key={p.id}>
              <CardContent className="p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="border-emerald-200 bg-emerald-100 font-mono text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {p.id}
                  </Badge>
                  <span className="text-[14px] font-bold">{p.name}</span>
                  <Badge variant="outline" className="text-[11px] font-medium">{p.days}</Badge>
                  <Badge variant="outline" className="text-[11px] font-medium">{p.hours}</Badge>
                  <Badge
                    className={cn(
                      "text-[11px]",
                      idx === 2
                        ? "border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300"
                        : "border-border bg-muted text-muted-foreground"
                    )}
                  >
                    target: {p.target}
                  </Badge>
                  {lp ? (
                    <Badge variant="outline" className="ml-auto text-[10px]">
                      {lp.done}/{lp.total} tracked
                    </Badge>
                  ) : null}
                </div>
                {lp && lp.total > 0 ? (
                  <Progress value={pct} className="mt-2 h-1.5" aria-label={`${p.name} progress`} />
                ) : null}
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{p.goal}</p>
                <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                  {p.actions.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-[12px] leading-relaxed">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      {a}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* routine + rules */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">The smart-study day · 1.5 h total</CardTitle>
            <CardDescription>four fixed slots — same shape every day</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {RATTA_ROUTINE.map((s) => (
              <div key={s.slot} className="flex items-start gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <Badge variant="outline" className="mt-0.5 shrink-0 text-[10px] font-semibold">
                  {s.slot}
                </Badge>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-semibold">{s.name}</div>
                  <div className="text-[11.5px] leading-relaxed text-muted-foreground">{s.detail}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Non-negotiable rules</CardTitle>
            <CardDescription>breaking any one of these caps the ceiling back at ~60%</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {RATTA_RULES.map((r) => (
              <div key={r.rule} className="flex items-start gap-2 text-[12px]">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <div>
                  <span className="font-semibold">{r.rule}</span>
                  <span className="text-muted-foreground"> — {r.detail}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
