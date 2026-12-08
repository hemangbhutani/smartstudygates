"use client";

// ============================================================
// GATE ES 2027 · SMART STUDY · SMART NOTES view
// ------------------------------------------------------------
// Notes on SELECTED topics only — sections 2–9, the minimum
// set for max output: standalone rote chapters, multi-topic
// rote packs, atomic high-weightage tables (WQP, NAAQS), and
// basic 1–2-formula numericals. NOT the whole syllabus.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, BookOpenCheck } from "lucide-react";
import {
  SMART_CURRICULUM,
  SMART_CURRICULUM_META,
  SMART_KIND_META,
  SMART_TARGET,
  type SmartChapter,
  type SmartKind,
} from "@/lib/data/smart-study";
import { SMART_DEEP, SMART_DEEP_TOTALS } from "@/lib/data/smart-deep-notes";

const SECTION_CHIPS = ["Sec 2", "Sec 3", "Sec 4", "Sec 5", "Sec 6", "Sec 7", "Sec 8", "Sec 9"] as const;
const KINDS: SmartKind[] = ["standalone", "atomic", "numerical", "multi"];

const KIND_CLS: Record<SmartKind, string> = {
  standalone: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
  atomic: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300",
  numerical: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
  multi: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-300",
};

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];

export function SmartNotes() {
  const [sectionFilter, setSectionFilter] = React.useState<string>("all");
  const [kindFilter, setKindFilter] = React.useState<SmartKind | "all">("all");
  const [expanded, setExpanded] = React.useState<Set<string>>(new Set(["wqp"]));
  const [read, setRead] = React.useState<Set<string>>(new Set());

  const chapters = React.useMemo(
    () =>
      SMART_CURRICULUM.filter(
        (c) =>
          (sectionFilter === "all" || c.section === sectionFilter) &&
          (kindFilter === "all" || c.kind === kindFilter)
      ),
    [sectionFilter, kindFilter]
  );

  const toggle = (id: string) =>
    setExpanded((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const markRead = (id: string) =>
    setRead((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section aria-label="Smart notes — selected topics" className="space-y-5">
      {/* header */}
      <Card className="border-emerald-200/70 dark:border-emerald-900/60">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
              <BookOpenCheck className="h-3 w-3" /> selected topics only
            </Badge>
            <Badge variant="outline" className="text-[10px]">
              {SMART_CURRICULUM_META.chapters} chapters · {SMART_CURRICULUM_META.hours}
            </Badge>
            <Badge variant="outline" className="border-amber-200 bg-amber-50 text-[10px] text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
              {SMART_CURRICULUM_META.marksCovered}
            </Badge>
            <Badge variant="outline" className="text-[10px] text-muted-foreground">
              {SMART_DEEP_TOTALS.sections} deep sections · {SMART_DEEP_TOTALS.points} points
            </Badge>
            <Badge variant="outline" className="text-[10px] text-muted-foreground">
              read {read.size}/{SMART_CURRICULUM.length}
            </Badge>
          </div>
          <CardTitle className="text-base">Smart Notes — the minimum-topic set, sections 2–9</CardTitle>
          <CardDescription>
            Not the whole syllabus. Every chapter opens into a deep-dive layer — topic-wise sections beyond the core
            facts. Selected from what the 6 ES papers (2021–2026) actually pay. GA + Maths run separately as the
            full practice track (22/28); these chapters carry the remaining {SMART_TARGET.envSet.expect} to
            reach {SMART_TARGET.total}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-bold">Sections</span>
            <button
              onClick={() => setSectionFilter("all")}
              className={cn(
                "rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:bg-accent",
                sectionFilter === "all" && "bg-accent text-foreground"
              )}
            >
              All (2–9)
            </button>
            {SECTION_CHIPS.map((s) => (
              <button
                key={s}
                onClick={() => setSectionFilter(sectionFilter === s ? "all" : s)}
                aria-pressed={sectionFilter === s}
                className={cn(
                  "rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:bg-accent",
                  sectionFilter === s && "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-bold">Chapter type</span>
            <button
              onClick={() => setKindFilter("all")}
              className={cn(
                "rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:bg-accent",
                kindFilter === "all" && "bg-accent text-foreground"
              )}
            >
              All
            </button>
            {KINDS.map((k) => (
              <button
                key={k}
                onClick={() => setKindFilter(kindFilter === k ? "all" : k)}
                aria-pressed={kindFilter === k}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                  KIND_CLS[k],
                  kindFilter !== k && "opacity-60 hover:opacity-100"
                )}
              >
                {SMART_KIND_META[k].label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* chapters */}
      <div className="space-y-3">
        {chapters.map((c) => (
          <ChapterCard
            key={c.id}
            chapter={c}
            open={expanded.has(c.id)}
            read={read.has(c.id)}
            onToggle={() => toggle(c.id)}
            onRead={() => markRead(c.id)}
          />
        ))}
        {chapters.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center text-[12px] text-muted-foreground">
              No chapters match that filter.
            </CardContent>
          </Card>
        ) : null}
      </div>
    </section>
  );
}

function ChapterCard({
  chapter,
  open,
  read,
  onToggle,
  onRead,
}: {
  chapter: SmartChapter;
  open: boolean;
  read: boolean;
  onToggle: () => void;
  onRead: () => void;
}) {
  const kMeta = SMART_KIND_META[chapter.kind];
  const deep = SMART_DEEP[chapter.id] ?? [];
  return (
    <Card
      className={cn(
        "overflow-hidden transition-all",
        read && "border-emerald-300/70 dark:border-emerald-900/60"
      )}
    >
      <CardHeader
        className="cursor-pointer gap-1.5 pb-3"
        onClick={onToggle}
        role="button"
        aria-expanded={open}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-black text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            {chapter.code}
          </span>
          <Badge variant="outline" className={cn("text-[9px]", KIND_CLS[chapter.kind])}>
            {kMeta.label}
          </Badge>
          <Badge variant="outline" className="text-[9px] text-muted-foreground">
            {chapter.section}
          </Badge>
          <Badge variant="outline" className="text-[9px] text-muted-foreground">~{chapter.marks} marks</Badge>
          <Badge variant="outline" className="text-[9px] text-muted-foreground">{chapter.hours}</Badge>
          {deep.length > 0 ? (
            <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-[9px] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
              deep dive · {deep.length} sections
            </Badge>
          ) : null}
          {read ? (
            <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-[9px] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
              read ✓
            </Badge>
          ) : null}
          <ChevronDown
            className={cn("ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")}
          />
        </div>
        <CardTitle className="text-[15px] leading-snug">{chapter.title}</CardTitle>
        <CardDescription className="text-[11.5px]">{chapter.topics.join(" · ")}</CardDescription>
        {/* year dots — the papers that paid it */}
        <div className="flex items-center gap-1.5 pt-1">
          <span className="text-[9.5px] font-semibold uppercase tracking-wide text-muted-foreground/70">papers</span>
          {YEARS.map((y) => (
            <span
              key={y}
              title={`${y}: ${chapter.years.includes(y) ? "paid" : "not asked"}`}
              className={cn(
                "rounded px-1 py-px font-mono text-[8.5px] font-bold",
                chapter.years.includes(y)
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "bg-muted text-muted-foreground/50"
              )}
            >
              {String(y).slice(2)}
            </span>
          ))}
        </div>
      </CardHeader>

      {open ? (
        <CardContent className="space-y-3 border-t border-border/60 pt-4">
          <p className="text-[10.5px] text-muted-foreground">{kMeta.desc}</p>

          {/* core facts */}
          <div className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground/80">core facts</div>
          <ul className="space-y-1.5">
            {chapter.facts.map((f, i) => (
              <li key={i} className="flex gap-2 text-[12.5px] leading-relaxed">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/70" />
                <span className="flex-1">
                  {f.text}
                  {f.tag ? (
                    <Badge variant="outline" className="ml-1.5 align-middle text-[8.5px] text-muted-foreground">
                      {f.tag}
                    </Badge>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>

          {deep.length > 0 ? (
            <div className="space-y-2">
              <div className="text-[9.5px] font-black uppercase tracking-widest text-emerald-700/90 dark:text-emerald-400/90">
                deep dive · topic-wise sections
              </div>
              <div className="max-h-[28rem] space-y-2 overflow-y-auto scroll-pretty pr-1">
                {deep.map((sec) => (
                  <div key={sec.id} className="rounded-lg border border-border/80 bg-muted/20 p-3">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-bold">{sec.label}</span>
                      <Badge variant="outline" className="text-[9px] text-muted-foreground">{sec.minutes}m</Badge>
                    </div>
                    {sec.desc ? <p className="mb-1.5 text-[10.5px] text-muted-foreground">{sec.desc}</p> : null}
                    <ul className="space-y-1">
                      {sec.points.map((p, i) => (
                        <li key={i} className="flex gap-2 text-[12px] leading-relaxed">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/70" />
                          <span className="flex-1">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {chapter.formulas ? (
            <div className="rounded-lg border border-amber-200/70 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/25">
              <div className="mb-1.5 text-[10px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-300">
                formula kit
              </div>
              <ul className="space-y-1 font-mono text-[11.5px] leading-relaxed text-amber-950 dark:text-amber-100">
                {chapter.formulas.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {chapter.example ? (
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <div className="mb-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                worked example
              </div>
              <p className="text-[12px] leading-relaxed">{chapter.example}</p>
            </div>
          ) : null}

          {chapter.mnemonic ? (
            <div className="rounded-lg border border-violet-200/70 bg-violet-50/60 p-3 text-[12px] leading-relaxed dark:border-violet-900/50 dark:bg-violet-950/25">
              <span className="font-black uppercase text-violet-700 dark:text-violet-300">mnemonic · </span>
              {chapter.mnemonic}
            </div>
          ) : null}

          <div className="pt-1">
            <button
              onClick={onRead}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all hover:-translate-y-0.5",
                read
                  ? "border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "border-border text-muted-foreground hover:bg-accent"
              )}
            >
              {read ? "read ✓ — tap to undo" : "mark as read"}
            </button>
          </div>
        </CardContent>
      ) : null}
    </Card>
  );
}
