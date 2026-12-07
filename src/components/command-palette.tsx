"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { allTopics, getModule, subjects } from "@/lib/data";
import { pyqBank } from "@/lib/data/pyq";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Search,
  BookOpen,
  FileQuestion,
  Calculator,
  ArrowRight,
  Hash,
  Sigma,
  Zap,
  GraduationCap,
  StickyNote,
  GitBranch,
  Layers3,
  LayoutDashboard,
  ListTree,
  Activity,
  Bookmark,
  GitCompareArrows,
  ListChecks,
  Map,
  Route,
  ScrollText,
  ClipboardCheck,
  PencilRuler,
  RotateCw,
  CalendarDays,
  Microscope,
  Eye,
  FlaskConical,
  Target,
  Scissors,
  Droplets,
  MonitorPlay,
  CircleHelp,
  Trophy,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { ViewId, SubjectId } from "@/lib/types";

interface SearchResult {
  id: string;
  type: "topic" | "pyq" | "lecture" | "formula" | "view";
  title: string;
  subtitle: string;
  icon: typeof BookOpen;
  action: () => void;
  score: number;
}

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const setView = useNotesStore((s) => s.setView);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setSubject = useNotesStore((s) => s.setSubject);
  const startTopicQuiz = useNotesStore((s) => s.startTopicQuiz);

  // Listen for Cmd+K / Ctrl+K
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  // Build search results
  const results = React.useMemo<SearchResult[]>(() => {
    const q = query.toLowerCase().trim();
    if (!q) {
      // Show quick navigation when no query
      const quickNav: { id: ViewId; title: string; subtitle: string; icon: typeof BookOpen }[] = [
        { id: "superdash", title: "Master Dashboard", subtitle: "Today's sessions · journey · analytics", icon: LayoutDashboard },
        { id: "subject_track", title: "Subject Tracks", subtitle: "GA+Maths · Environment staged sessions", icon: ListTree },
        { id: "perf_history", title: "Performance History", subtitle: "7-aspect deep analysis", icon: Activity },
        { id: "sprint", title: "Daily Sprint", subtitle: "60-min adaptive practice", icon: Zap },
        { id: "notes", title: "Browse Notes", subtitle: "63 topics", icon: BookOpen },
        { id: "pyq", title: "PYQ Bank", subtitle: "71 verified questions", icon: FileQuestion },
        { id: "pyqlib", title: "PYQ Library — The Arrangement", subtitle: "53 banks · 1244 Qs · 20-day board", icon: Layers3 },
        { id: "solver", title: "PYQ Solver Lab", subtitle: "3-filter protocol", icon: FlaskConical },
        { id: "qbank", title: "Question Bank", subtitle: "NYQs + Examples", icon: GraduationCap },
        { id: "eznumerical", title: "EZNumerical", subtitle: "Worked numerical examples", icon: Sigma },
        { id: "boosters", title: "IISc Score Boosters", subtitle: "9 standalone packs · 54 worked numericals · +8-10 marks", icon: Trophy },
        { id: "numerical", title: "Numericals", subtitle: "Examples + NYQs by section", icon: PencilRuler },
        { id: "practice", title: "Practice", subtitle: "Topic-wise practice", icon: Target },
        { id: "customquiz", title: "Custom Quiz", subtitle: "Build your own quiz", icon: ListChecks },
        { id: "mocktest", title: "Mock Test", subtitle: "Timed test mode", icon: ClipboardCheck },
        { id: "review", title: "Review Session", subtitle: "Spaced-repetition review", icon: RotateCw },
        { id: "quiz", title: "Topic Quiz", subtitle: "Per-topic quiz engine", icon: CircleHelp },
        { id: "lectures", title: "Lectures", subtitle: "NPTEL courses + transcripts", icon: MonitorPlay },
        { id: "calendar", title: "Study Calendar", subtitle: "Heatmap + time breakdown", icon: CalendarDays },
        { id: "bookmarks", title: "Bookmarks", subtitle: "Saved topics", icon: Bookmark },
        { id: "compare", title: "Topic Comparison", subtitle: "Side-by-side", icon: GitCompareArrows },
        { id: "analysis", title: "Analysis & Insights", subtitle: "Syllabus + PYQ engine + Pareto", icon: Microscope },
        { id: "syllabus", title: "Syllabus Tracker", subtitle: "Coverage status", icon: ScrollText },
        { id: "roadmap", title: "15-Day Roadmap", subtitle: "Maths foundation plan", icon: Map },
        { id: "journey", title: "Journey", subtitle: "Your study timeline", icon: Route },
        { id: "foundation", title: "Foundation Plan", subtitle: "Sec 2/3 consolidation", icon: Eye },
        { id: "flashcards", title: "Flashcards", subtitle: "85 cards", icon: Layers3 },
        { id: "formulas", title: "Formula Sheet", subtitle: "360+ formulas", icon: Calculator },
        { id: "shortnotes", title: "Short Notes", subtitle: "349 revision cards", icon: StickyNote },
        { id: "flowcharts", title: "Flowcharts", subtitle: "Concept diagrams", icon: GitBranch },
        { id: "month1", title: "Month 1 Water Plan", subtitle: "30-day linear plan", icon: Droplets },
        { id: "scorecov", title: "Score Projection", subtitle: "Honest weightage math", icon: Target },
        { id: "triage", title: "22+/25 Cut List", subtitle: "Syllabus triage", icon: Scissors },
        { id: "settings", title: "Settings", subtitle: "Goals + data export", icon: Calculator },
      ];
      return quickNav.map((v) => ({
        id: v.id,
        type: "view" as const,
        title: v.title,
        subtitle: v.subtitle,
        icon: v.icon,
        action: () => {
          setView(v.id);
          setOpen(false);
        },
        score: 1,
      }));
    }

    const out: SearchResult[] = [];

    // Search topics
    for (const topic of allTopics) {
      const inTitle = topic.title.toLowerCase().includes(q);
      const inSummary = topic.summary.toLowerCase().includes(q);
      const inTags = topic.gateTags.some((t) => t.toLowerCase().includes(q));
      if (inTitle || inSummary || inTags) {
        const mod = getModule(topic.moduleId);
        out.push({
          id: topic.id,
          type: "topic",
          title: topic.title,
          subtitle: `${mod?.title || ""} · ${topic.readingTime} min`,
          icon: BookOpen,
          action: () => {
            setActiveTopic(topic.id, topic.moduleId);
            setOpen(false);
          },
          score: inTitle ? 100 : inTags ? 80 : 60,
        });
      }
    }

    // Search PYQs
    for (const pyq of pyqBank) {
      const inQ = pyq.question.toLowerCase().includes(q);
      const inExp = pyq.explanation.toLowerCase().includes(q);
      const inYear = String(pyq.year).includes(q);
      if (inQ || inExp || inYear) {
        out.push({
          id: pyq.id,
          type: "pyq",
          title: `${pyq.year} ${pyq.questionNumber} (${pyq.marks}m)`,
          subtitle: pyq.question.slice(0, 80) + "...",
          icon: FileQuestion,
          action: () => {
            if (pyq.topicId) {
              setActiveTopic(pyq.topicId, pyq.moduleId);
            }
            setOpen(false);
          },
          score: inYear ? 90 : 70,
        });
      }
    }

    // Search formulas
    for (const topic of allTopics) {
      if (!topic.formulas) continue;
      for (const f of topic.formulas) {
        const inName = f.name.toLowerCase().includes(q);
        const inExpr = f.expression.toLowerCase().includes(q);
        if (inName || inExpr) {
          out.push({
            id: `${topic.id}-formula-${f.name}`,
            type: "formula",
            title: f.name,
            subtitle: `${f.expression} · ${topic.title}`,
            icon: Calculator,
            action: () => {
              setActiveTopic(topic.id, topic.moduleId);
              setOpen(false);
            },
            score: inExpr ? 85 : 65,
          });
        }
      }
    }

    // Sort by score, limit to 20
    return out.sort((a, b) => b.score - a.score).slice(0, 20);
  }, [query, setActiveTopic, setView]);

  // Keyboard navigation
  React.useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const r = results[selectedIndex];
        if (r) r.action();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, results, selectedIndex]);

  // Reset selection when query changes
  React.useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const typeColors: Record<SearchResult["type"], string> = {
    topic: "text-emerald-600 dark:text-emerald-400",
    pyq: "text-rose-600 dark:text-rose-400",
    lecture: "text-red-600 dark:text-red-400",
    formula: "text-amber-600 dark:text-amber-400",
    view: "text-violet-600 dark:text-violet-400",
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl gap-0 overflow-hidden p-0">
        {/* accessible title (visually hidden — Radix requires it for screen readers) */}
        <DialogTitle className="sr-only">Command palette — jump to any view, topic or PYQ</DialogTitle>
        {/* Search input */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 border-0 p-0 text-sm focus-visible:ring-0"
          />
          <kbd className="shrink-0 rounded border border-border bg-muted px-1.5 py-0.5 text-[9px] font-mono text-muted-foreground">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto scroll-pretty p-2">
          {results.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No results for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <>
              {!query ? (
                <div className="mb-1 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                  Quick Navigation
                </div>
              ) : null}
              <AnimatePresence>
                {results.map((r, i) => {
                  const Icon = r.icon;
                  const isSel = i === selectedIndex;
                  return (
                    <motion.button
                      key={r.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.01 }}
                      onMouseEnter={() => setSelectedIndex(i)}
                      onClick={r.action}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                        isSel ? "bg-accent" : "hover:bg-accent/50"
                      )}
                    >
                      <Icon className={cn("h-4 w-4 shrink-0", typeColors[r.type])} />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13px] font-medium leading-tight">
                          {r.title}
                        </div>
                        <div className="truncate text-[11px] text-muted-foreground">
                          {r.subtitle}
                        </div>
                      </div>
                      {isSel ? (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      ) : null}
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border px-4 py-2 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-2">
            <kbd className="rounded border border-border bg-muted px-1 font-mono">↑↓</kbd>
            navigate
            <kbd className="ml-1 rounded border border-border bg-muted px-1 font-mono">↵</kbd>
            select
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-border bg-muted px-1 font-mono">⌘K</kbd>
            toggle
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}