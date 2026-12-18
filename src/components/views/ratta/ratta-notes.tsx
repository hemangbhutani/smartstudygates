"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · MEMORY NOTES view
// The full rote payload per syllabus item: category index →
// item → note (tables / lists / formulas), a mnemonic hook, the
// exam angle, and a "memorized" tick wired to the same store
// as the syllabus tracker (one source of truth).
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  RATTA_SYLLABUS,
  RATTA_TOTALS,
} from "@/lib/data/ratta-strategy";
import { RATTA_NOTES, RATTA_NOTES_META, type NoteBlock } from "@/lib/data/ratta-notes";
import {
  StickyNote,
  Search,
  CheckCheck,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Printer,
  Table as TableIcon,
  List as ListIcon,
  Sigma,
} from "lucide-react";
import { useRatta } from "./ratta-store";
import { PRIORITY_CLS } from "./ratta-utils";
import { toast } from "sonner";

type NoteFilter = "all" | "pending" | "done" | "P0";

const FILTERS: { id: NoteFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "done", label: "Memorized" },
  { id: "P0", label: "P0 only" },
];

export function RattaNotes() {
  const { done, toggleDone } = useRatta();
  const [activeCat, setActiveCat] = React.useState<string | null>(null);
  const [activeItem, setActiveItem] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<NoteFilter>("all");

  const allItems = React.useMemo(
    () => RATTA_SYLLABUS.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id }))),
    []
  );
  const doneCount = allItems.filter((i) => done[i.id]).length;

  const q = query.trim().toLowerCase();

  // ---------------- item detail ----------------
  if (activeItem) {
    const cat = RATTA_SYLLABUS.find((c) => c.id === activeCat);
    const item = cat?.items.find((i) => i.id === activeItem);
    const note = RATTA_NOTES[activeItem];
    if (cat && item && note) {
      const catItems = cat.items;
      const idx = catItems.findIndex((i) => i.id === item.id);
      const prev = idx > 0 ? catItems[idx - 1] : null;
      const next = idx < catItems.length - 1 ? catItems[idx + 1] : null;
      const isDone = !!done[item.id];
      return (
        <section aria-label="Smart Study note detail" className="space-y-4">
          {/* breadcrumb + actions */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="gap-1 font-mono text-[11px]">
              {cat.code} · {item.priority}
            </Badge>
            <Badge variant="outline" className="text-[10.5px]">
              {item.hours} · {item.marks} marks
            </Badge>
            <div className="ml-auto flex items-center gap-1.5">
              <Button
                size="sm"
                variant={isDone ? "default" : "outline"}
                className={cn("h-8 gap-1.5", isDone && "bg-emerald-600 text-white hover:bg-emerald-700")}
                onClick={() => {
                  toggleDone(item.id);
                  toast.success(isDone ? "Un-marked" : "Marked as memorized ✓", {
                    description: isDone ? "Removed from memorized list." : "Progress +1 — same tick as the Syllabus view.",
                    duration: 1800,
                  });
                }}
              >
                <CheckCheck className="h-4 w-4" />
                <span className="hidden sm:inline">{isDone ? "Memorized" : "Mark memorized"}</span>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-8 gap-1.5"
                onClick={() => window.print()}
                title="Print or save as PDF"
              >
                <Printer className="h-4 w-4" />
                <span className="hidden sm:inline">PDF</span>
              </Button>
            </div>
          </div>

          {/* title */}
          <div className="border-b border-border pb-4">
            <h1 className="text-xl font-black leading-tight tracking-tight sm:text-2xl">
              {note.title}
            </h1>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
              {item.text}
            </p>
          </div>

          {/* blocks */}
          <div className="space-y-3">
            {note.blocks.map((b, i) => (
              <NoteBlockView key={i} block={b} />
            ))}
          </div>

          {/* hook + exam angle */}
          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="border-amber-200/70 bg-amber-50/40 dark:border-amber-900/60 dark:bg-amber-950/20">
              <CardContent className="flex gap-2.5 p-3.5">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Memory hook
                  </div>
                  <p className="mt-0.5 text-[12.5px] font-semibold leading-relaxed">
                    {note.hook}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-rose-200/70 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/20">
              <CardContent className="flex gap-2.5 p-3.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    How GATE asks it
                  </div>
                  <p className="mt-0.5 text-[12.5px] font-semibold leading-relaxed">
                    {note.exam}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* technique strip */}
          <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-[11.5px] text-muted-foreground">
            <span className="font-bold text-foreground">Technique:</span> {item.technique}
          </div>

          {/* prev / next */}
          <div className="flex items-stretch gap-3 border-t border-border pt-4">
            {prev && RATTA_NOTES[prev.id] ? (
              <button
                onClick={() => setActiveItem(prev.id)}
                className="group flex flex-1 items-center gap-2 rounded-lg border border-border p-2.5 text-left transition-colors hover:border-emerald-300 hover:bg-accent/50"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-emerald-600" />
                <span className="min-w-0">
                  <span className="block text-[9.5px] uppercase tracking-wide text-muted-foreground">
                    Previous
                  </span>
                  <span className="block truncate text-[12px] font-semibold">{prev.text.split("—")[0]}</span>
                </span>
              </button>
            ) : (
              <div className="flex-1" />
            )}
            {next && RATTA_NOTES[next.id] ? (
              <button
                onClick={() => setActiveItem(next.id)}
                className="group flex flex-1 items-center justify-end gap-2 rounded-lg border border-border p-2.5 text-right transition-colors hover:border-emerald-300 hover:bg-accent/50"
              >
                <span className="min-w-0">
                  <span className="block text-[9.5px] uppercase tracking-wide text-muted-foreground">
                    Next
                  </span>
                  <span className="block truncate text-[12px] font-semibold">{next.text.split("—")[0]}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-emerald-600" />
              </button>
            ) : (
              <div className="flex-1" />
            )}
          </div>

          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => setActiveItem(null)}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to {cat.code} · category list
          </Button>
        </section>
      );
    }
    // invalid id → falls through to the category list / index below
  }

  // ---------------- item list (category chosen) ----------------
  if (activeCat) {
    const cat = RATTA_SYLLABUS.find((c) => c.id === activeCat);
    if (cat) {
    const items = cat.items.filter((i) => {
      if (q && !i.text.toLowerCase().includes(q) && !RATTA_NOTES[i.id]?.title.toLowerCase().includes(q))
        return false;
      if (filter === "pending") return !done[i.id];
      if (filter === "done") return !!done[i.id];
      if (filter === "P0") return i.priority === "P0";
      return true;
    });
    return (
      <section aria-label="Smart Study notes category" className="space-y-4">
        <Card>
          <CardContent className="space-y-3 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="gap-1 bg-emerald-600 text-white">
                <StickyNote className="h-3 w-3" /> {cat.code}
              </Badge>
              <span className="text-[15px] font-bold">{cat.name}</span>
              <span className="ml-auto text-[11px] font-semibold text-muted-foreground">
                {cat.items.filter((i) => done[i.id]).length}/{cat.items.length} memorized
              </span>
            </div>
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              {RATTA_NOTES_META[cat.id]?.blurb} — {cat.why}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-40 flex-1">
                <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search notes…"
                  className="h-8 pl-8 text-[12px]"
                />
              </div>
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-colors",
                    filter === f.id
                      ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  {f.label}
                </button>
              ))}
              <Button variant="outline" size="sm" className="h-8 gap-1.5" onClick={() => setActiveCat(null)}>
                <ArrowLeft className="h-3.5 w-3.5" /> All categories
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-2 md:grid-cols-2">
          {items.map((i) => {
            const note = RATTA_NOTES[i.id];
            const isDone = !!done[i.id];
            return (
              <div
                key={i.id}
                role="button"
                tabIndex={note ? 0 : -1}
                aria-disabled={!note}
                onClick={() => note && setActiveItem(i.id)}
                onKeyDown={(e) => {
                  if (note && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setActiveItem(i.id);
                  }
                }}
                className={cn(
                  "group flex items-start gap-2.5 rounded-xl border border-border bg-card p-3 text-left shadow-sm transition-all",
                  note && "cursor-pointer hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:hover:border-emerald-900",
                  !note && "cursor-default opacity-60"
                )}
              >
                <Checkbox
                  checked={isDone}
                  onCheckedChange={() => toggleDone(i.id)}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-0.5"
                  aria-label={`Mark ${i.text} memorized`}
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[12.5px] font-bold leading-snug">
                      {note ? note.title : i.text}
                    </span>
                    <Badge variant="outline" className={cn("text-[8.5px] font-black", PRIORITY_CLS[i.priority])}>
                      {i.priority}
                    </Badge>
                  </span>
                  <span className="mt-0.5 block truncate text-[10.5px] leading-snug text-muted-foreground">
                    {note ? note.hook : "no payload — skipped by design"}
                  </span>
                </span>
                {note ? (
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                ) : null}
              </div>
            );
          })}
          {items.length === 0 ? (
            <div className="col-span-full rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center text-[12px] text-muted-foreground">
              No notes match this filter.
            </div>
          ) : null}
        </div>
      </section>
    );
    }
  }

  // ---------------- category index ----------------
  return (
    <section aria-label="Smart Study memory notes" className="space-y-5">
      <Card className="border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 to-transparent dark:border-emerald-900/60 dark:from-emerald-950/20">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-emerald-600 text-white">
              <BookOpen className="h-3 w-3" /> MEMORY NOTES
            </Badge>
            <Badge variant="outline" className="text-[11px]">
              {Object.keys(RATTA_NOTES).length} note payloads
            </Badge>
          </div>
          <CardTitle className="text-lg sm:text-xl">
            The rote payload — every item&apos;s full facts, one tap away.
          </CardTitle>
          <CardDescription className="text-[12.5px] leading-relaxed">
            Notes for the entire smart-study syllabus: real tables, values and definitions to memorize,
            a mnemonic hook per item, and the exact exam angle. Ticks here are the same
            memorized-tracker as the Syllabus view — one source of truth.
          </CardDescription>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
            <span className="font-semibold text-foreground">
              {doneCount}/{RATTA_TOTALS.syllabusItems} memorized
            </span>
            <span>· pick a category below</span>
          </div>
          <Progress
            value={(doneCount / Math.max(1, RATTA_TOTALS.syllabusItems)) * 100}
            className="mt-1.5 h-1.5"
            aria-label="Memorization progress"
          />
        </CardHeader>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {RATTA_SYLLABUS.map((cat) => {
          const catDone = cat.items.filter((i) => done[i.id]).length;
          const noteCount = cat.items.filter((i) => RATTA_NOTES[i.id]).length;
          const isSkip = cat.id === "cat-skip";
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={cn(
                "group flex flex-col rounded-xl border p-3.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
                isSkip
                  ? "border-rose-200/70 bg-rose-50/30 dark:border-rose-900/50 dark:bg-rose-950/10"
                  : "border-border bg-card hover:border-emerald-300 dark:hover:border-emerald-900"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <Badge
                  className={cn(
                    "gap-1 font-mono",
                    isSkip
                      ? "bg-rose-600 text-white"
                      : "bg-emerald-600 text-white"
                  )}
                >
                  {cat.code}
                </Badge>
                <span className="text-[10px] font-semibold tabular-nums text-muted-foreground">
                  {noteCount} notes · {catDone}/{cat.items.length} ✓
                </span>
              </div>
              <div className="text-[13px] font-bold leading-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
                {cat.name}
              </div>
              <p className="mt-1 line-clamp-2 text-[10.5px] leading-snug text-muted-foreground">
                {RATTA_NOTES_META[cat.id]?.blurb}
              </p>
              <Progress
                value={(catDone / cat.items.length) * 100}
                className={cn("mt-2 h-1", isSkip && "opacity-50")}
                aria-label={`${cat.name} coverage`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}

// ---------------- note block renderers ----------------

function NoteBlockView({ block }: { block: NoteBlock }) {
  if (block.kind === "table") {
    return (
      <Card className="overflow-hidden">
        <CardHeader className="gap-0 border-b border-border/60 bg-muted/40 px-3 py-2">
          <CardTitle className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            <TableIcon className="h-3.5 w-3.5" /> {block.caption}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-border/60 bg-muted/30">
                  {block.cols.map((c) => (
                    <th
                      key={c}
                      className="whitespace-nowrap px-3 py-1.5 text-left text-[10px] font-black uppercase tracking-wide text-muted-foreground"
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr
                    key={i}
                    className={cn(
                      "border-b border-border/40 last:border-0",
                      i % 2 === 1 && "bg-muted/20"
                    )}
                  >
                    {r.map((cell, j) => (
                      <td
                        key={j}
                        className={cn(
                          "px-3 py-1.5",
                          j === 0 ? "font-semibold" : "text-muted-foreground",
                          j > 0 && "tabular-nums"
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    );
  }
  if (block.kind === "list") {
    return (
      <Card>
        <CardHeader className="gap-0 px-3 pt-2.5 pb-1">
          <CardTitle className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            <ListIcon className="h-3.5 w-3.5" /> {block.caption}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-3 pb-3">
          <ul className="space-y-1.5">
            {block.items.map((it, i) => (
              <li key={i} className="flex gap-2 text-[12.5px] leading-relaxed">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    );
  }
  // formula
  return (
    <Card className="border-emerald-200/60 bg-emerald-50/30 dark:border-emerald-900/50 dark:bg-emerald-950/15">
      <CardHeader className="gap-0 px-3 pt-2.5 pb-1">
        <CardTitle className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
          <Sigma className="h-3.5 w-3.5" /> {block.caption}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-3 pb-3">
        <div className="space-y-1.5">
          {block.lines.map((l, i) => (
            <div
              key={i}
              className="rounded-md border border-emerald-200/50 bg-background px-2.5 py-1.5 font-mono text-[12.5px] font-semibold text-emerald-800 dark:border-emerald-900/60 dark:text-emerald-200"
            >
              {l}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}