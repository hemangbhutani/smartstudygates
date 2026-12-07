"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · SYLLABUS view
// The memorize list with a live tracker (store-persisted —
// same legacy storage key, so old ticked progress survives),
// upgraded with search + priority/status filters.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { RATTA_SYLLABUS, RATTA_TOTALS, type RattaItem } from "@/lib/data/ratta-strategy";
import { Search, CheckCheck, Filter } from "lucide-react";
import { useRatta } from "./ratta-store";
import { PRIORITY_CLS } from "./ratta-utils";

type SyllabusFilter = "all" | "pending" | "done" | "P0";

const FILTERS: { id: SyllabusFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "done", label: "Memorized" },
  { id: "P0", label: "P0 only" },
];

export function RattaSyllabus() {
  const { done, toggleDone } = useRatta();
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<SyllabusFilter>("all");

  const allItems = React.useMemo(
    () => RATTA_SYLLABUS.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id }))),
    []
  );
  const total = allItems.length;
  const doneCount = allItems.filter((i) => done[i.id]).length;
  const p0 = allItems.filter((i) => i.priority === "P0");
  const p0Done = p0.filter((i) => done[i.id]).length;

  const q = query.trim().toLowerCase();
  const matches = (i: RattaItem) => {
    if (q && !i.text.toLowerCase().includes(q)) return false;
    if (filter === "pending") return !done[i.id];
    if (filter === "done") return !!done[i.id];
    if (filter === "P0") return i.priority === "P0";
    return true;
  };

  return (
    <section aria-label="Smart Study syllabus" className="space-y-5">
      {/* progress header + search/filter */}
      <Card>
        <CardContent className="space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[13px] font-bold">Memorization progress</span>
            <Badge variant="outline" className="text-[11px]">
              {doneCount}/{total} done
            </Badge>
            <Badge
              variant="outline"
              className="border-emerald-200 bg-emerald-50 text-[11px] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              P0: {p0Done}/{p0.length}
            </Badge>
            <span className="ml-auto flex items-center gap-1 text-[11px] text-muted-foreground">
              <CheckCheck className="h-3 w-3" />
              saved locally (auto)
            </span>
          </div>
          <Progress
            value={total ? (doneCount / total) * 100 : 0}
            className="h-2"
            aria-label="Syllabus completion"
          />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search smart-study items (e.g. NAAQS, landfill, Monod…)"
                className="h-8 pl-7 pr-3 text-[12px]"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <Filter className="mr-0.5 hidden h-3 w-3 text-muted-foreground sm:block" />
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setFilter(f.id)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[10.5px] font-semibold transition-colors",
                      active
                        ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* categories */}
      {RATTA_SYLLABUS.map((cat) => {
        const visible = cat.items.filter(matches);
        if (visible.length === 0) return null;
        const catDone = cat.items.filter((i) => done[i.id]).length;
        const isSkip = cat.id === "cat-skip";
        return (
          <Card key={cat.id} className={cn(isSkip && "border-rose-200/70 dark:border-rose-900/60")}>
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  className={cn(
                    "font-mono",
                    isSkip
                      ? "border-rose-200 bg-rose-100 text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300"
                      : "border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                  )}
                >
                  {cat.code}
                </Badge>
                <CardTitle className="text-[15px]">{cat.name}</CardTitle>
                <Badge variant="outline" className="ml-auto text-[10px]">
                  {catDone}/{cat.items.length}
                </Badge>
              </div>
              <CardDescription className="text-[12px] leading-relaxed">{cat.why}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-1">
              {visible.map((item) => {
                const checked = !!done[item.id];
                return (
                  <label
                    key={item.id}
                    className={cn(
                      "flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2 transition-colors hover:bg-accent/50",
                      checked
                        ? "border-emerald-300/60 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20"
                        : "border-border/70"
                    )}
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleDone(item.id)}
                      className="mt-0.5"
                      aria-label={`Mark ${item.text} as done`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={cn(
                            "text-[12.5px] font-medium leading-relaxed",
                            checked && "line-through opacity-60"
                          )}
                        >
                          {item.text}
                        </span>
                        <Badge variant="outline" className={cn("text-[9px]", PRIORITY_CLS[item.priority])}>
                          {item.priority}
                        </Badge>
                        <Badge variant="outline" className="text-[9px]">{item.hours}</Badge>
                        <Badge variant="outline" className="text-[9px]">~{item.marks}m</Badge>
                      </div>
                      <div className="mt-0.5 text-[11px] text-muted-foreground">technique: {item.technique}</div>
                    </div>
                  </label>
                );
              })}
            </CardContent>
          </Card>
        );
      })}

      {allItems.filter(matches).length === 0 ? (
        <Card>
          <CardContent className="p-6 text-center text-[12px] text-muted-foreground">
            No items match this search/filter combination.
          </CardContent>
        </Card>
      ) : null}
    </section>
  );
}
