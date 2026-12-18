"use client";

// ============================================================
// GATE ES 2027 · MODEL NOTEBOOK VIEW
// ------------------------------------------------------------
// All numerical model types across the syllabus, each with:
//   • 5-level cascading filters (cluster/section/block/topic/subtopic)
//   • fully detailed solutions (concept → theory → formula +
//     symbol meanings → calculations → result)
//   • ANSWERED FROM PYQs — every model traces the real bank
//     PYQs it solves, with year + official answer
//   • variants, SVG visuals, takeaways, traps
// ============================================================

import * as React from "react";
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  Eye,
  Filter,
  Lightbulb,
  ListTree,
  RotateCcw,
  Search,
  Sigma,
  Target,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { FigureRenderer } from "@/components/study/figure-renderer";
import { cn } from "@/lib/utils";

import {
  ALL_MODELS,
  MODEL_BLOCKS,
  MODEL_CLUSTERS,
  MODEL_SECTIONS,
  MODEL_STATS,
  MODEL_SUBTOPICS,
  MODEL_TOPICS,
  MODEL_PYQ_MAP,
  filterModels,
  modelHierarchy,
  type ModelRecord,
} from "@/lib/data/models";

// ---------- small UI atoms ----------

const DIFF_STYLE: Record<ModelRecord["difficulty"], string> = {
  easy: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
  medium: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/25",
  hard: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/25",
};

const FREQ_STYLE: Record<ModelRecord["frequency"], string> = {
  high: "bg-primary/15 text-primary border-primary/25",
  mid: "bg-muted text-muted-foreground border-border",
  low: "bg-muted text-muted-foreground/80 border-border",
};

function StatChip({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border bg-card px-3 py-1.5">
      <span className="text-primary">{icon}</span>
      <span className="text-sm font-black tabular-nums">{value}</span>
      <span className="text-[10.5px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
    </div>
  );
}

// ---------- master view ----------

export function ModelNotebookView() {
  const [clusterId, setClusterId] = React.useState<string>("all");
  const [section, setSection] = React.useState<string>("all");
  const [blockId, setBlockId] = React.useState<string>("all");
  const [topicId, setTopicId] = React.useState<string>("all");
  const [subtopicId, setSubtopicId] = React.useState<string>("all");
  const [origin, setOrigin] = React.useState<string>("all");
  const [difficulty, setDifficulty] = React.useState<string>("all");
  const [search, setSearch] = React.useState("");
  const [openId, setOpenId] = React.useState<string | null>(ALL_MODELS[0]?.id ?? null);

  const filtered = React.useMemo(
    () =>
      filterModels({
        clusterId: clusterId !== "all" ? clusterId : undefined,
        section: section !== "all" ? section : undefined,
        blockId: blockId !== "all" ? blockId : undefined,
        topicId: topicId !== "all" ? topicId : undefined,
        subtopicId: subtopicId !== "all" ? subtopicId : undefined,
        origin: origin !== "all" ? (origin as "pyq" | "new") : undefined,
        difficulty: difficulty !== "all" ? (difficulty as "easy" | "medium" | "hard") : undefined,
        search: search || undefined,
      }),
    [clusterId, section, blockId, topicId, subtopicId, origin, difficulty, search]
  );

  const reset = () => {
    setClusterId("all"); setSection("all"); setBlockId("all");
    setTopicId("all"); setSubtopicId("all"); setOrigin("all");
    setDifficulty("all"); setSearch("");
  };

  return (
    <div className="space-y-5">
      {/* ---------- title + stats ---------- */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-black tracking-tight">
            <span className="text-primary">MODEL</span> Notebook
          </h1>
          <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">GATE ES 2027</Badge>
        </div>
        <p className="mt-1 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
          Every numerical model type across the syllabus — one card per type, each with the full theory,
          symbol meanings, complete derivation, every GATE variation, and its own visual. Models marked{" "}
          <span className="font-bold text-emerald-600 dark:text-emerald-400">PYQ-ANSWERED</span> are traced live to the real
          question bank: year + official answer included.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <StatChip icon={<ListTree className="h-4 w-4" />} label="models" value={MODEL_STATS.total} />
          <StatChip icon={<BookOpenCheck className="h-4 w-4" />} label="PYQ-traced" value={MODEL_STATS.fromPyq} />
          <StatChip icon={<Zap className="h-4 w-4" />} label="new models" value={MODEL_STATS.newModels} />
          <StatChip icon={<Sigma className="h-4 w-4" />} label="variations" value={MODEL_STATS.variants} />
          <StatChip icon={<Target className="h-4 w-4" />} label="PYQs answered" value={MODEL_STATS.pyqsAnswered} />
          <StatChip icon={<Eye className="h-4 w-4" />} label="visuals" value={MODEL_STATS.visuals} />
        </div>
      </div>

      {/* ---------- cascading filter bar ---------- */}
      <Card className="border-border/70 shadow-sm">
        <CardHeader className="border-b border-border/70 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Filter className="h-4 w-4 text-primary" />
              Multi-level filter
              <span className="text-muted-foreground">· cluster → section → block → topic → subtopic</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="tabular-nums">{filtered.length}/{ALL_MODELS.length} shown</Badge>
              <Button variant="outline" size="sm" onClick={reset} className="h-7 gap-1 text-[11px]">
                <RotateCcw className="h-3 w-3" /> Reset
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2.5 py-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            <FilterSelect label="Cluster" value={clusterId} onChange={(v) => { setClusterId(v); setSection("all"); setBlockId("all"); setTopicId("all"); setSubtopicId("all"); }} options={MODEL_CLUSTERS} />
            <FilterSelect label="Section" value={section} onChange={(v) => { setSection(v); setBlockId("all"); setTopicId("all"); setSubtopicId("all"); }} options={MODEL_SECTIONS} />
            <FilterSelect label="Block" value={blockId} onChange={(v) => { setBlockId(v); setTopicId("all"); setSubtopicId("all"); }} options={MODEL_BLOCKS} />
            <FilterSelect label="Topic" value={topicId} onChange={(v) => { setTopicId(v); setSubtopicId("all"); }} options={MODEL_TOPICS} />
            <FilterSelect label="Subtopic" value={subtopicId} onChange={setSubtopicId} options={MODEL_SUBTOPICS} />
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Search</span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="model, keyword, pyq…" className="h-8 pl-8 text-xs" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            <FilterSelect label="Origin" value={origin} onChange={setOrigin} options={[
              { id: "pyq", label: "PYQ model (asked)" },
              { id: "new", label: "New model (NYQ)" },
            ]} />
            <FilterSelect label="Difficulty" value={difficulty} onChange={setDifficulty} options={[
              { id: "easy", label: "Easy" },
              { id: "medium", label: "Medium" },
              { id: "hard", label: "Hard" },
            ]} />
          </div>
        </CardContent>
      </Card>

      {/* ---------- model list ---------- */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
            <Filter className="h-8 w-8 text-muted-foreground/40" />
            <p className="text-sm font-semibold text-muted-foreground">No model matches this filter combination.</p>
            <Button variant="outline" size="sm" onClick={reset}>Reset filters</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((m) => (
            <ModelCard
              key={m.id}
              model={m}
              open={openId === m.id}
              onToggle={() => setOpenId(openId === m.id ? null : m.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- filter select ----------

function FilterSelect({
  label, value, onChange, options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string; count?: number }[];
}) {
  return (
    <div className="space-y-1">
      <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{label}</span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-8 w-full text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="max-h-72">
          <SelectItem value="all" className="text-xs">All</SelectItem>
          {options.map((o) => (
            <SelectItem key={o.id} value={o.id} className="text-xs">
              {o.label}{typeof o.count === "number" ? ` · ${o.count}` : ""}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// ---------- one model card ----------

function ModelCard({
  model, open, onToggle,
}: {
  model: ModelRecord;
  open: boolean;
  onToggle: () => void;
}) {
  const h = modelHierarchy(model);
  const pyqs = MODEL_PYQ_MAP.get(model.id) ?? [];

  return (
    <Card className={cn("overflow-hidden border-border/70 shadow-sm transition-shadow", open && "shadow-md ring-1 ring-primary/20")}>
      {/* header row — always visible */}
      <button onClick={onToggle} className="w-full text-left" aria-expanded={open}>
        <div className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span className="shrink-0 rounded-md bg-primary px-2 py-1 font-mono text-[10px] font-black text-primary-foreground">{model.id}</span>
            <div className="min-w-0">
              <div className="truncate text-[13.5px] font-bold leading-tight">{model.family}</div>
              <div className="truncate text-[11px] text-muted-foreground">{model.title}</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
            <Badge variant="outline" className={cn("px-1.5 text-[9.5px] font-bold", DIFF_STYLE[model.difficulty])}>{model.difficulty}</Badge>
            <Badge variant="outline" className={cn("px-1.5 text-[9.5px] font-bold", FREQ_STYLE[model.frequency])}>{model.frequency} freq</Badge>
            <Badge variant="outline" className="px-1.5 text-[9.5px] font-bold text-muted-foreground">{model.marksBand}</Badge>
            {pyqs.length > 0 ? (
              <Badge variant="outline" className="gap-1 border-emerald-500/30 bg-emerald-500/10 px-1.5 text-[9.5px] font-black text-emerald-700 dark:text-emerald-400">
                <BookOpenCheck className="h-2.5 w-2.5" /> PYQ ×{pyqs.length}
              </Badge>
            ) : (
              <Badge variant="outline" className="gap-1 border-amber-500/30 bg-amber-500/10 px-1.5 text-[9.5px] font-black text-amber-700 dark:text-amber-400">
                <Zap className="h-2.5 w-2.5" /> NEW
              </Badge>
            )}
            <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
          </div>
        </div>
        {/* hierarchy breadcrumb */}
        <div className="flex flex-wrap items-center gap-1 border-t border-border/60 bg-muted/30 px-4 py-1.5 text-[10px] text-muted-foreground">
          <span className="font-semibold">{h.cluster}</span>
          <span>→</span>
          <span>{h.sectionLabel}</span>
          <span>→</span>
          <span className="font-semibold">{h.block}</span>
          <span>→</span>
          <span>{h.topic}</span>
          <span>→</span>
          <span className="text-foreground/80">{h.subtopic}</span>
          {model.variants.length > 0 ? <span className="ml-auto hidden sm:inline">· {model.variants.length} variations</span> : null}
        </div>
      </button>

      {/* ---------- detailed body ---------- */}
      {open ? (
        <div className="space-y-4 border-t border-border px-4 py-4">
          {/* statement */}
          <section className="space-y-1.5">
            <SectionLabel icon={<Target className="h-3.5 w-3.5" />} text="Problem" />
            <p className="rounded-lg border border-primary/15 bg-primary/5 px-3.5 py-2.5 text-[13px] leading-relaxed">{model.statement}</p>
          </section>

          {/* given table + find */}
          <section className="grid gap-3 lg:grid-cols-2">
            <div className="space-y-1.5">
              <SectionLabel icon={<Sigma className="h-3.5 w-3.5" />} text="Given" />
              <div className="overflow-hidden rounded-lg border">
                <table className="w-full text-[11.5px]">
                  <tbody>
                    {model.given.map((g, i) => (
                      <tr key={i} className={i % 2 ? "bg-muted/40" : ""}>
                        <td className="px-2.5 py-1.5 font-mono font-bold text-primary">{g.symbol}</td>
                        <td className="px-1 py-1.5 font-mono tabular-nums">{g.value}</td>
                        <td className="px-1 py-1.5 text-muted-foreground">{g.unit}</td>
                        <td className="px-2.5 py-1.5 text-muted-foreground">{g.meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="space-y-1.5">
              <SectionLabel icon={<Eye className="h-3.5 w-3.5" />} text="Find" />
              <p className="rounded-lg border bg-muted/30 px-3.5 py-2.5 text-[12.5px] leading-relaxed">{model.find}</p>
              {model.visuals.length > 0 ? null : null}
            </div>
          </section>

          {/* visuals */}
          {model.visuals.length > 0 ? (
            <section className="space-y-1.5">
              <SectionLabel icon={<Eye className="h-3.5 w-3.5" />} text="Visual" />
              <div className="grid gap-3 md:grid-cols-2">
                {model.visuals.map((v, i) => (
                  <div key={i} className="overflow-hidden rounded-lg border bg-background">
                    <FigureRenderer kind={v.kind} caption={v.caption} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* solution steps */}
          <section className="space-y-2.5">
            <SectionLabel icon={<BookOpenCheck className="h-3.5 w-3.5" />} text="Detailed solution" />
            <ol className="space-y-2.5">
              {model.solution.map((step, i) => (
                <li key={i} className="rounded-lg border bg-card">
                  <div className="flex items-center gap-2 border-b border-border/60 px-3 py-1.5">
                    <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary text-[9px] font-black text-primary-foreground">{i + 1}</span>
                    <span className="text-[12px] font-bold">{step.title}</span>
                  </div>
                  <div className="space-y-2 px-3 py-2.5">
                    {/* theory */}
                    {step.theory ? (
                      <p className="text-[12px] leading-relaxed text-muted-foreground"><span className="font-bold text-foreground">Concept · </span>{step.theory}</p>
                    ) : null}
                    {/* formula */}
                    {step.formula ? (
                      <div className="rounded-md border border-primary/20 bg-primary/5 px-3 py-2">
                        <div className="text-[10px] font-black uppercase tracking-wide text-primary">{step.formula.name}</div>
                        <div className="mt-0.5 font-mono text-[12.5px] font-bold">{step.formula.expr}</div>
                        {step.formula.symbols.length > 0 ? (
                          <div className="mt-1.5 grid gap-x-3 gap-y-0.5 sm:grid-cols-2">
                            {step.formula.symbols.map((s, j) => (
                              <div key={j} className="text-[10.5px] leading-snug text-muted-foreground">
                                <span className="font-mono font-bold text-foreground/80">{s.sym}</span> — {s.meaning}
                              </div>
                            ))}
                          </div>
                        ) : null}
                        {step.formula.note ? (
                          <div className="mt-1 text-[10.5px] italic text-primary/90">note: {step.formula.note}</div>
                        ) : null}
                      </div>
                    ) : null}
                    {/* calc lines */}
                    {step.calc && step.calc.length > 0 ? (
                      <div className="rounded-md bg-muted/50 px-3 py-1.5">
                        {step.calc.map((c, j) => (
                          <div key={j} className="font-mono text-[11.5px] leading-relaxed">{c}</div>
                        ))}
                      </div>
                    ) : null}
                    {/* result */}
                    {step.result ? (
                      <div className="flex items-start gap-1.5 text-[12px] font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{step.result}</span>
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* final answer */}
          <div className="flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <div className="text-[10px] font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-400">Final answer</div>
              <div className="text-[13px] font-bold">{model.finalAnswer}</div>
            </div>
          </div>

          {/* ANSWERED FROM PYQs — live from the question bank */}
          {pyqs.length > 0 ? (
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <SectionLabel icon={<BookOpenCheck className="h-3.5 w-3.5" />} text="Answered from PYQs — live from the question bank" />
                <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-[9.5px] font-black text-emerald-700 dark:text-emerald-400">{pyqs.length} PYQs</Badge>
              </div>
              <div className="max-h-96 overflow-y-auto scroll-pretty space-y-2 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.04] p-2.5">
                {pyqs.map((p) => (
                  <PyqAnswerRow key={p.qId} entry={p} />
                ))}
              </div>
            </section>
          ) : null}

          {/* variants */}
          {model.variants.length > 0 ? (
            <section className="space-y-2">
              <SectionLabel icon={<Zap className="h-3.5 w-3.5" />} text={`Variations (${model.variants.length})`} />
              <div className="space-y-2">
                {model.variants.map((v) => (
                  <VariantCard key={v.id} variant={v} />
                ))}
              </div>
            </section>
          ) : null}

          {/* takeaways + traps */}
          <div className="grid gap-3 md:grid-cols-2">
            {model.takeaways.length > 0 ? (
              <div className="space-y-1.5 rounded-lg border border-primary/20 bg-primary/5 p-3">
                <SectionLabel icon={<Lightbulb className="h-3.5 w-3.5" />} text="Takeaways" />
                <ul className="space-y-1">
                  {model.takeaways.map((t, i) => (
                    <li key={i} className="flex gap-1.5 text-[11.5px] leading-snug">
                      <span className="font-black text-primary">›</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {model.traps.length > 0 ? (
              <div className="space-y-1.5 rounded-lg border border-rose-500/20 bg-rose-500/[0.04] p-3">
                <SectionLabel icon={<AlertTriangle className="h-3.5 w-3.5" />} text="GATE traps" />
                <ul className="space-y-1.5">
                  {model.traps.map((t, i) => (
                    <li key={i} className="text-[11.5px] leading-snug">
                      <span className="font-bold text-rose-700 dark:text-rose-400">✗ {t.trap}</span>
                      <br /><span className="text-muted-foreground">✓ fix: {t.fix}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <Separator />
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span>{model.id} · order #{model.order} · {h.block}</span>
            <span>MODEL Notebook · GATE ES 2027 prep</span>
          </div>
        </div>
      ) : null}
    </Card>
  );
}

// ---------- PYQ answer row (resolved live) ----------

function PyqAnswerRow({ entry }: { entry: { qId: string; year: string; marks: 1 | 2; q: string; answer: string; options: string[] } }) {
  const [show, setShow] = React.useState(false);
  return (
    <div className="rounded-md border bg-card p-2.5">
      <div className="flex items-center gap-1.5">
        <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 px-1.5 text-[9px] font-black text-emerald-700 dark:text-emerald-400">{entry.year}</Badge>
        <Badge variant="outline" className="text-[9px] font-bold text-muted-foreground">{entry.marks} mark</Badge>
        <span className="ml-auto font-mono text-[9px] text-muted-foreground/70">{entry.qId}</span>
      </div>
      <p className={cn("mt-1.5 text-[11.5px] leading-relaxed", !show && "line-clamp-2")}>{entry.q}</p>
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
        <Badge className="bg-emerald-600 text-[10px] font-bold text-white">Answer: {entry.answer}</Badge>
        {entry.options.length > 0 ? (
          <button onClick={() => setShow(!show)} className="text-[10px] font-bold text-primary hover:underline">
            {show ? "hide options" : "show options"}
          </button>
        ) : (
          <Badge variant="outline" className="text-[9px] text-muted-foreground">NAT</Badge>
        )}
      </div>
      {show && entry.options.length > 0 ? (
        <div className="mt-1.5 space-y-0.5 rounded bg-muted/40 p-1.5">
          {entry.options.map((o, i) => (
            <div key={i} className="font-mono text-[10.5px] text-muted-foreground">({String.fromCharCode(65 + i)}) {o}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

// ---------- variant card ----------

function VariantCard({ variant }: { variant: ModelRecord["variants"][number] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="rounded-lg border">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center gap-2 px-3 py-2 text-left" aria-expanded={open}>
        <Badge variant="outline" className={cn(
          "shrink-0 px-1.5 text-[9px] font-black",
          variant.origin === "pyq-variant" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400"
        )}>
          {variant.origin === "pyq-variant" ? (variant.pyqYear ?? "PYQ") : "NEW"}
        </Badge>
        <span className="min-w-0 flex-1 truncate text-[12px] font-bold">{variant.title}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {open ? (
        <div className="space-y-2 border-t border-border/60 px-3 py-2.5">
          <div className="text-[10.5px] font-semibold italic text-muted-foreground">twist: {variant.twist}</div>
          <p className="text-[11.5px] leading-relaxed">{variant.statement}</p>
          <div className="rounded-md bg-muted/50 px-2.5 py-1.5">
            {variant.solution.map((s, i) => (
              <div key={i} className="font-mono text-[11px] leading-relaxed">{s}</div>
            ))}
          </div>
          <div className="flex items-start gap-1.5 text-[11.5px] font-bold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0" />{variant.answer}
          </div>
        </div>
      ) : null}
    </div>
  );
}

// ---------- section label atom ----------

function SectionLabel({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground">
      {icon}<span>{text}</span>
    </div>
  );
}