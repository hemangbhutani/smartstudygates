"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  analyzeSubject,
  getTopicAnalysis,
  weightageConfig,
  trendConfig,
  natureConfig,
  type TopicAnalysis,
  type SubjectAnalysis,
} from "@/lib/data/analysis";
import { subjects, getModule } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Microscope,
  Search,
  Flame,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  Target,
  FileQuestion,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  Lightbulb,
  GraduationCap,
  BarChart3,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
  Layers,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { ParetoStrategy } from "@/components/views/pareto-strategy";
import { StudyPlanner } from "@/components/views/study-planner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AnalysisView() {
  const subject = useNotesStore((s) => s.subject);
  const setSubject = useNotesStore((s) => s.setSubject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);
  const [query, setQuery] = React.useState("");
  const [moduleFilter, setModuleFilter] = React.useState<string>("all");
  const [weightageFilter, setWeightageFilter] = React.useState<string>("all");
  const [expandedTopic, setExpandedTopic] = React.useState<string | null>(null);

  const analysis = React.useMemo(() => analyzeSubject(subject), [subject]);

  const subjectMods = subjects
    .find((s) => s.id === subject)!
    .moduleIds.map((mid) => getModule(mid)!)
    .filter(Boolean);

  // Flatten all topic analyses for filtering
  const allTopics = React.useMemo(
    () => analysis.modules.flatMap((m) => m.topics),
    [analysis]
  );

  const filtered = React.useMemo(() => {
    const q = query.toLowerCase().trim();
    return allTopics.filter((t) => {
      if (moduleFilter !== "all" && t.moduleId !== moduleFilter) return false;
      if (weightageFilter !== "all" && t.weightage !== weightageFilter)
        return false;
      if (q) {
        const inTitle = t.topicTitle.toLowerCase().includes(q);
        const inModule = t.moduleTitle.toLowerCase().includes(q);
        const inTags = t.syllabusPosition.toLowerCase().includes(q);
        return inTitle || inModule || inTags;
      }
      return true;
    });
  }, [allTopics, query, moduleFilter, weightageFilter]);

  const sortedFiltered = React.useMemo(
    () => [...filtered].sort((a, b) => b.priority - a.priority),
    [filtered]
  );

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-sm">
            <Microscope className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Analysis &amp; Insights
            </h1>
            <p className="text-[13px] text-muted-foreground">
              Syllabus position, PYQ frequency, direct vs indirect questions,
              weightage &amp; recommendations — tailored for GATE ES 2027
            </p>
          </div>
        </div>
      </div>

      {/* Subject overview */}
      <SubjectOverview analysis={analysis} />

      {/* Pareto study strategy */}
      <div className="mt-3">
        <ParetoStrategy />
      </div>

      {/* Study planner */}
      <div className="mt-3">
        <StudyPlanner />
      </div>

      {/* Module breakdown chart */}
      <ModuleBreakdown analysis={analysis} />

      {/* Filters */}
      <div className="sticky top-14 z-10 -mx-2 mt-5 rounded-lg border border-border bg-background/85 px-3 py-2 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
            <Filter className="h-3.5 w-3.5" /> Filter:
          </span>
          <Select value={moduleFilter} onValueChange={setModuleFilter}>
            <SelectTrigger className="h-8 w-[180px] text-xs">
              <SelectValue placeholder="Module" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Modules</SelectItem>
              {subjectMods.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  M{m.order}. {m.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={weightageFilter} onValueChange={setWeightageFilter}>
            <SelectTrigger className="h-8 w-[140px] text-xs">
              <SelectValue placeholder="Weightage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Weightage</SelectItem>
              <SelectItem value="high">🔥 High</SelectItem>
              <SelectItem value="medium">⚡ Medium</SelectItem>
              <SelectItem value="low">📘 Low</SelectItem>
              <SelectItem value="none">⚪ No PYQs</SelectItem>
            </SelectContent>
          </Select>
          <div className="relative flex-1 min-w-[180px]">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic (e.g. Le Chatelier, Monod, ozone)…"
              className="h-8 pl-8 text-xs"
            />
          </div>
          <span className="text-[11px] tabular-nums text-muted-foreground">
            <strong className="text-foreground">{sortedFiltered.length}</strong>{" "}
            of {allTopics.length} topics
          </span>
        </div>
      </div>

      {/* Topic analysis cards */}
      <div className="mt-4 space-y-2">
        {sortedFiltered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
            No topics match your filters.
          </div>
        ) : (
          sortedFiltered.map((t) => (
            <TopicAnalysisCard
              key={t.topicId}
              analysis={t}
              expanded={expandedTopic === t.topicId}
              onToggle={() =>
                setExpandedTopic((prev) =>
                  prev === t.topicId ? null : t.topicId
                )
              }
              onOpenTopic={() => setActiveTopic(t.topicId, t.moduleId)}
              onPractice={() => {
                useNotesStore.getState().startTopicQuiz(t.topicId);
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}

function Filter({ className }: { className?: string }) {
  return <Target className={className} />;
}

// ===== Subject Overview =====
function SubjectOverview({ analysis }: { analysis: SubjectAnalysis }) {
  const totalTopics = analysis.topicCount;
  const highCount = analysis.modules
    .flatMap((m) => m.topics)
    .filter((t) => t.weightage === "high").length;
  const medCount = analysis.modules
    .flatMap((m) => m.topics)
    .filter((t) => t.weightage === "medium").length;
  const fundamentalCount = analysis.modules
    .flatMap((m) => m.topics)
    .filter((t) => t.isFundamental).length;

  return (
    <section className="mt-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <OverviewStat
          icon={<FileQuestion className="h-4 w-4" />}
          label="Total PYQs"
          value={analysis.totalPyqCount}
          sub={`${analysis.directPyqCount} direct · ${analysis.indirectPyqCount} indirect`}
          accent="violet"
        />
        <OverviewStat
          icon={<Flame className="h-4 w-4" />}
          label="High-weightage"
          value={highCount}
          sub={`topics (${Math.round((highCount / totalTopics) * 100)}%)`}
          accent="rose"
        />
        <OverviewStat
          icon={<Layers className="h-4 w-4" />}
          label="Fundamentals"
          value={fundamentalCount}
          sub={`core concepts`
          }
          accent="emerald"
        />
        <OverviewStat
          icon={<BarChart3 className="h-4 w-4" />}
          label="Modules"
          value={analysis.moduleCount}
          sub={`${totalTopics} topics total`}
          accent="teal"
        />
      </div>

      {/* Top priority topics */}
      {analysis.topTopics.length > 0 ? (
        <Card className="mt-3 p-4">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-bold">Top 10 Priority Topics</h2>
            <span className="text-[10px] text-muted-foreground">
              (ranked by PYQ frequency × fundamental importance × trend)
            </span>
          </div>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {analysis.topTopics.map((t, i) => {
              const wc = weightageConfig[t.weightage];
              return (
                <button
                  key={t.topicId}
                  onClick={() =>
                    useNotesStore.getState().setActiveTopic(t.topicId, t.moduleId)
                  }
                  title={`Priority score ${t.priority} = PYQ frequency (${t.pyqCount}) × fundamental importance × trend. Rows are sorted by this score, not by the visible PYQ count alone.`}
                  className="group flex items-center gap-2 rounded-lg border border-border bg-card p-2 text-left transition-all hover:border-primary/40 hover:bg-accent/40"
                >
                  <span
                    className={cn(
                      "flex h-6 min-w-[24px] items-center justify-center rounded text-[10px] font-bold",
                      i < 3 ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300" : "bg-muted text-muted-foreground"
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-semibold leading-tight">
                      {t.topicTitle}
                    </span>
                    <span className="block truncate text-[10px] text-muted-foreground">
                      M{t.moduleOrder}. {t.moduleTitle}
                    </span>
                  </span>
                  <span className="shrink-0 rounded bg-muted px-1 py-0.5 text-[9px] font-bold tabular-nums text-muted-foreground" title="Priority score (PYQ × importance × trend)">
                    {t.priority}
                  </span>
                  <span className={cn("shrink-0 text-[9px] font-bold", wc.color)} title="PYQ count for this topic">
                    {wc.icon} {t.pyqCount > 0 ? t.pyqCount : "—"}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                </button>
              );
            })}
          </div>
        </Card>
      ) : null}
    </section>
  );
}

function OverviewStat({
  icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  sub: string;
  accent: "violet" | "rose" | "emerald" | "teal";
}) {
  const accentMap = {
    violet: "from-violet-500 to-fuchsia-600",
    rose: "from-rose-500 to-rose-600",
    emerald: "from-emerald-500 to-teal-600",
    teal: "from-teal-500 to-cyan-600",
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div
        className={cn(
          "mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white",
          accentMap[accent]
        )}
      >
        {icon}
      </div>
      <div className="text-xl font-extrabold tabular-nums leading-none">
        {value}
      </div>
      <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5 text-[9px] text-muted-foreground">{sub}</div>
    </div>
  );
}

// ===== Module Breakdown =====
function ModuleBreakdown({ analysis }: { analysis: SubjectAnalysis }) {
  const maxPyq = Math.max(1, ...analysis.modules.map((m) => m.totalPyqCount));
  return (
    <Card className="mt-3 p-4">
      <div className="mb-3 flex items-center gap-2">
        <BarChart3 className="h-4 w-4 text-primary" />
        <h2 className="text-sm font-bold">PYQ Distribution by Module</h2>
      </div>
      <div className="space-y-2">
        {analysis.modules.map((m) => {
          const wc = weightageConfig[m.weightage];
          const pct = Math.round((m.totalPyqCount / maxPyq) * 100);
          return (
            <div key={m.moduleId} className="flex items-center gap-2">
              <div className="w-32 shrink-0 text-[11px]">
                <div className="font-semibold leading-tight">M{m.moduleOrder}</div>
                <div className="truncate text-[9px] text-muted-foreground">
                  {m.moduleTitle}
                </div>
              </div>
              <div className="flex-1">
                <div className="h-5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "flex h-full items-center justify-end rounded-full px-1.5 text-[9px] font-bold text-white transition-all",
                      wc.dot
                    )}
                    style={{ width: `${Math.max(8, pct)}%` }}
                  >
                    {m.totalPyqCount > 0 ? m.totalPyqCount : ""}
                  </div>
                </div>
              </div>
              <div className="w-20 shrink-0 text-right text-[10px] text-muted-foreground">
                {m.topicCount} topics
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ===== Topic Analysis Card =====
function TopicAnalysisCard({
  analysis,
  expanded,
  onToggle,
  onOpenTopic,
  onPractice,
}: {
  analysis: TopicAnalysis;
  expanded: boolean;
  onToggle: () => void;
  onOpenTopic: () => void;
  onPractice: () => void;
}) {
  const wc = weightageConfig[analysis.weightage];
  const tc = trendConfig[analysis.trend];
  const nc = natureConfig[analysis.questionNature];

  return (
    <motion.div
      layout
      className={cn(
        "rounded-xl border bg-card overflow-hidden transition-colors",
        expanded ? "border-primary/40 shadow-sm" : "border-border"
      )}
    >
      {/* Collapsed row */}
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-3 p-3 text-left"
      >
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold",
            wc.bg,
            wc.color
          )}
          title={wc.label}
        >
          {analysis.pyqCount > 0 ? analysis.pyqCount : "—"}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[13px] font-semibold leading-tight">
              {analysis.topicTitle}
            </span>
            {analysis.isFundamental ? (
              <span className="shrink-0 rounded bg-emerald-100 px-1 py-0.5 text-[8px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                FUNDAMENTAL
              </span>
            ) : null}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
            <span>M{analysis.moduleOrder}. {analysis.moduleTitle}</span>
            <span className={nc.color}>· {nc.label}</span>
            {analysis.pyqCount > 0 ? (
              <span className={tc.color}>
                · {tc.icon} {tc.label}
              </span>
            ) : null}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {/* Priority bar */}
          <div className="hidden h-1.5 w-12 overflow-hidden rounded-full bg-muted sm:block">
            <div
              className={cn("h-full rounded-full", wc.dot)}
              style={{ width: `${analysis.priority}%` }}
            />
          </div>
          {expanded ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expanded detail */}
      <AnimatePresence>
        {expanded ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border"
          >
            <div className="space-y-3 p-4">
              {/* Syllabus position */}
              <InsightRow
                icon={<CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                label="In Syllabus?"
                value={
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    YES — {analysis.syllabusPosition}
                  </span>
                }
              />

              {/* Fundamental vs Needed */}
              <InsightRow
                icon={<GraduationCap className="h-4 w-4 text-primary" />}
                label="Fundamental or just needed?"
                value={
                  <span>
                    <span
                      className={cn(
                        "font-semibold",
                        analysis.isFundamental
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-600 dark:text-amber-400"
                      )}
                    >
                      {analysis.isFundamental ? "FUNDAMENTAL" : "Needed"}
                    </span>
                    <span className="text-muted-foreground">
                      {" "}
                      {analysis.isFundamental
                        ? "(core concept, needed for many other topics)"
                        : "(supporting topic)"}
                    </span>
                  </span>
                }
              />

              {/* Weightage */}
              <InsightRow
                icon={<Flame className={cn("h-4 w-4", wc.color)} />}
                label="Dominant in PYQs?"
                value={
                  <span>
                    <span className={cn("font-semibold", wc.color)}>
                      {analysis.weightage === "high"
                        ? "YES — HIGH weightage"
                        : analysis.weightage === "medium"
                        ? "Medium weightage"
                        : analysis.weightage === "low"
                        ? "Low weightage"
                        : "No — not dominant"}
                    </span>
                    <span className="text-muted-foreground">
                      {" "}
                      ({analysis.directPyqCount} direct + {analysis.indirectPyqCount}{" "}
                      indirect = {analysis.pyqCount} total
                      {analysis.lastAppeared
                        ? `, last in ${analysis.lastAppeared}`
                        : ""}
                      )
                    </span>
                  </span>
                }
              />

              {/* Direct questions */}
              <InsightRow
                icon={
                  analysis.directPyqCount > 0 ? (
                    <FileQuestion className="h-4 w-4 text-rose-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-muted-foreground" />
                  )
                }
                label="Direct questions asked?"
                value={
                  analysis.directPyqCount > 0 ? (
                    <span>
                      <span className="font-semibold text-rose-600 dark:text-rose-400">
                        YES — {analysis.directPyqCount} direct question
                        {analysis.directPyqCount !== 1 ? "s" : ""}
                      </span>
                      <span className="text-muted-foreground">
                        {" "}
                        in {analysis.directQuestions
                          .map((q) => q.year)
                          .filter((v, i, a) => a.indexOf(v) === i)
                          .sort()
                          .join(", ")}
                      </span>
                    </span>
                  ) : (
                    <span className="text-muted-foreground">
                      NO direct questions (2021-2026)
                    </span>
                  )
                }
              />

              {/* Indirect questions */}
              {analysis.indirectPyqCount > 0 ? (
                <InsightRow
                  icon={<AlertCircle className="h-4 w-4 text-amber-500" />}
                  label="Indirect/application?"
                  value={
                    <span>
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        YES — {analysis.indirectPyqCount} indirect
                      </span>
                      <span className="text-muted-foreground">
                        {" "}
                        (used as a tool in other topics' questions)
                      </span>
                    </span>
                  }
                />
              ) : null}

              {/* Year-by-year table */}
              {analysis.pyqCount > 0 ? (
                <div className="rounded-lg border border-border bg-muted/30 p-2.5">
                  <div className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                    <Clock className="h-3 w-3" /> PYQ Timeline (2021-2026)
                  </div>
                  <div className="flex gap-1">
                    {[2021, 2022, 2023, 2024, 2025, 2026].map((year) => {
                      const count = analysis.pyqByYear[year]?.length || 0;
                      const isDirect = analysis.pyqByYear[year]?.some(
                        (q) => q.topicId === analysis.topicId
                      );
                      return (
                        <div
                          key={year}
                          className={cn(
                            "flex flex-1 flex-col items-center rounded-md border p-1.5",
                            count > 0
                              ? isDirect
                                ? "border-rose-300 bg-rose-50 dark:border-rose-800/40 dark:bg-rose-950/20"
                                : "border-amber-300 bg-amber-50 dark:border-amber-800/40 dark:bg-amber-950/20"
                              : "border-border bg-background"
                          )}
                          title={`${year}: ${count} question${count !== 1 ? "s" : ""}`}
                        >
                          <span className="text-[9px] font-bold text-muted-foreground">
                            {year}
                          </span>
                          <span
                            className={cn(
                              "text-[11px] font-extrabold tabular-nums",
                              count > 0
                                ? isDirect
                                  ? "text-rose-600 dark:text-rose-400"
                                  : "text-amber-600 dark:text-amber-400"
                                : "text-muted-foreground/40"
                            )}
                          >
                            {count > 0 ? count : "—"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-1.5 flex items-center gap-3 text-[9px] text-muted-foreground">
                    <span className="flex items-center gap-0.5">
                      <span className="h-2 w-2 rounded bg-rose-400" /> Direct
                    </span>
                    <span className="flex items-center gap-0.5">
                      <span className="h-2 w-2 rounded bg-amber-400" /> Indirect
                    </span>
                  </div>
                </div>
              ) : null}

              {/* Recommendation */}
              <div className="rounded-lg border border-violet-300/50 bg-violet-50/50 p-2.5 dark:border-violet-800/40 dark:bg-violet-950/20">
                <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
                  <Lightbulb className="h-3.5 w-3.5" /> Recommendation
                </div>
                <p className="text-[12px] leading-relaxed text-foreground/85">
                  {analysis.recommendation}
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={onOpenTopic}
                  className="h-8 gap-1.5 text-xs"
                >
                  <BookOpen className="h-3.5 w-3.5" /> Open Notes
                </Button>
                {analysis.directPyqCount > 0 ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={onPractice}
                    className="h-8 gap-1.5 text-xs"
                  >
                    <GraduationCap className="h-3.5 w-3.5" /> Practice PYQs
                  </Button>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

function InsightRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </div>
        <div className="text-[12.5px] leading-relaxed">{value}</div>
      </div>
    </div>
  );
}