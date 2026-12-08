"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
// single source of truth for the exam date (first Sunday of Feb 2027)
import { GATE_ES_2027_DATE } from "@/lib/analytics/exam-deep-analytics";
import {
  LayoutDashboard,
  BookOpen,
  FileQuestion,
  Layers3,
  Calculator,
  ListTree,
  Activity,
  GraduationCap,
  Settings,
  CalendarDays,
  CalendarCheck,
  Eye,
  Microscope,
  Youtube,
  Search,
  Menu,
  Sun,
  Moon,
  Keyboard,
  Sigma,
  StickyNote,
  Zap,
  GitBranch,
  Droplets,
  Target,
  Scissors,
  FlaskConical,
  Library,
  Bookmark,
  GitCompareArrows,
  ListChecks,
  Map,
  Route,
  ScrollText,
  ClipboardCheck,
  PencilRuler,
  RotateCw,
  MonitorPlay,
  CircleHelp,
  CalendarRange,
  Archive,
  Brain,
} from "lucide-react";
import type { ViewId } from "@/lib/types";
import { SyllabusSwitcher } from "@/components/layout/syllabus-switcher";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";

// LABEL MAP — used by the header to display the current view's name.
// The actual nav lives in the sidebar; this is just for the breadcrumb label.
const navItems: { id: ViewId; label: string; icon: typeof BookOpen; key: string }[] = [
  // DASHBOARDS
  { id: "superdash", label: "Master Dashboard", icon: LayoutDashboard, key: "d" },
  { id: "subject_track", label: "Track Dashboard", icon: ListTree, key: "t" },
  { id: "clusterdash", label: "Cluster Dashboard", icon: Layers3, key: "c" },
  { id: "blockdash", label: "Block Dashboard", icon: Target, key: "b" },
  // PLAN
  { id: "waterplan", label: "Water 20-Day Planner", icon: CalendarRange, key: "a" },
  { id: "daysession", label: "Day Session", icon: CalendarCheck, key: "z" },
  { id: "sprint", label: "Daily Sprint", icon: Zap, key: "z" },
  // TRACK
  { id: "perf_history", label: "Performance History", icon: Activity, key: "h" },
  { id: "analysis", label: "Analytics & Insights", icon: Microscope, key: "i" },
  { id: "calendar", label: "Study Calendar", icon: CalendarDays, key: "l" },
  { id: "bookmarks", label: "Bookmarks", icon: Bookmark, key: "b" },
  // LEARN
  { id: "journey", label: "Journey · Full Syllabus", icon: Route, key: "j" },
  { id: "syllabus", label: "Syllabus Tracker", icon: ScrollText, key: "s" },
  { id: "notes", label: "Notes", icon: BookOpen, key: "n" },
  { id: "flashcards", label: "Flashcards", icon: Layers3, key: "f" },
  { id: "formulas", label: "Formulas", icon: Calculator, key: "s" },
  { id: "shortnotes", label: "Short Notes", icon: StickyNote, key: "o" },
  // PYQ
  { id: "pyq", label: "PYQ Bank", icon: FileQuestion, key: "p" },
  { id: "pyqlib", label: "PYQ Library", icon: Library, key: "l" },
  { id: "mocktest", label: "Mock Test", icon: ClipboardCheck, key: "m" },
  { id: "practice", label: "Practice", icon: Target, key: "c" },
  { id: "qbank", label: "Question Bank", icon: GraduationCap, key: "q" },
  { id: "solver", label: "PYQ Solver Lab", icon: FlaskConical, key: "v" },
  { id: "compare", label: "Topic Comparison", icon: GitCompareArrows, key: "x" },
  // ARCHIVE + SYS
  { id: "archive", label: "Archive", icon: Archive, key: "x" },
  { id: "settings", label: "Settings", icon: Settings, key: "g" },
  // fallback labels for archived views (so header still shows a name)
  { id: "roadmap", label: "15-Day Roadmap", icon: Map, key: "" },
  { id: "foundation", label: "Foundation Plan", icon: Eye, key: "" },
  { id: "playlists", label: "Playlist Compare", icon: Youtube, key: "" },
  { id: "month1", label: "Month 1 Water Plan", icon: Droplets, key: "" },
  { id: "scorecov", label: "Score Projection", icon: Target, key: "" },
  { id: "triage", label: "22+/25 Cut List", icon: Scissors, key: "" },
  { id: "eznumerical", label: "EZNumerical", icon: Sigma, key: "" },
  { id: "numerical", label: "Numericals", icon: PencilRuler, key: "" },
  { id: "lectures", label: "Lectures", icon: MonitorPlay, key: "" },
  { id: "quiz", label: "Topic Quiz", icon: CircleHelp, key: "" },
  { id: "customquiz", label: "Custom Quiz", icon: ListChecks, key: "" },
  { id: "review", label: "Review Session", icon: RotateCw, key: "" },
  { id: "flowcharts", label: "Flowcharts", icon: GitBranch, key: "" },
  { id: "session_detail", label: "Session Detail", icon: CalendarCheck, key: "" },
  { id: "wqpday", label: "WQP Day", icon: Droplets, key: "" },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, key: "" },
  { id: "about", label: "About", icon: BookOpen, key: "" },
];

// GATE ES 2027 is typically held in February 2027 (first/second weekend)
// GATE ES 2027 exam date — single source of truth lives in
// src/lib/analytics/exam-deep-analytics.ts (first Sunday of Feb 2027 = Feb 7).
// 09:00 IST is the typical session start; only the day matters for the countdown.
const GATE_EXAM_DATE = new Date(
  GATE_ES_2027_DATE.getFullYear(),
  GATE_ES_2027_DATE.getMonth(),
  GATE_ES_2027_DATE.getDate(),
  9,
  0,
  0
);

function useExamCountdown() {
  const [days, setDays] = React.useState<number | null>(null);
  React.useEffect(() => {
    const calc = () => {
      const now = new Date();
      const diff = GATE_EXAM_DATE.getTime() - now.getTime();
      setDays(Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24))));
    };
    calc();
    const id = setInterval(calc, 1000 * 60 * 60);
    return () => clearInterval(id);
  }, []);
  return days;
}

export function Header({
  onToggleSidebar,
  onOpenRatta,
}: {
  onToggleSidebar: () => void;
  /** open the standalone SMART STUDY app (separate page) */
  onOpenRatta?: () => void;
}) {
  const view = useNotesStore((s) => s.view);
  const setView = useNotesStore((s) => s.setView);
  const focusMode = useNotesStore((s) => s.focusMode);
  const setFocusMode = useNotesStore((s) => s.setFocusMode);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const daysLeft = useExamCountdown();
  React.useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/85 px-3 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 no-print">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
          <BookOpen className="h-4 w-4" />
        </div>
        <div className="hidden md:block">
          <div className="text-sm font-bold leading-tight tracking-tight">
            GATE&nbsp;ES&nbsp;2027
          </div>
          <div className="-mt-0.5 text-[9px] font-medium text-muted-foreground">
            cluster › block › topic
          </div>
        </div>
      </div>

      {/* Global syllabus switcher — change cluster / block / topic / subtopic from ANY view */}
      <div className="mx-1 hidden h-5 w-px shrink-0 bg-border md:block" />
      <SyllabusSwitcher className="ml-1 min-w-0" />

      {/* Exam countdown badge */}
      {daysLeft !== null ? (
        <span
          title={`${daysLeft} days left to GATE ES 2027 (first Sunday of February)`}
          aria-label={`${daysLeft} days left to GATE ES 2027 exam`}
          className="hidden items-center gap-1.5 rounded-full border border-rose-300/60 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:border-rose-800/50 dark:bg-rose-950/30 dark:text-rose-300 lg:flex"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose-500" />
          </span>
          {daysLeft}d
        </span>
      ) : null}

      {/* Current view label — nav lives in the sidebar now (kept on wide screens only, the switcher takes priority) */}
      <div className="ml-2 hidden min-w-0 items-center gap-2 2xl:flex">
        <span className="shrink-0 truncate text-[12px] font-bold text-foreground">
          {navItems.find((n) => n.id === view)?.label ?? "Dashboard"}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <TooltipProvider delayDuration={200}>
          {onOpenRatta ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={onOpenRatta}
                  aria-label="Open the Smart Study standalone app"
                  className="mr-1 hidden items-center gap-1.5 rounded-full border border-emerald-300/70 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70 sm:flex"
                >
                  <Brain className="h-3.5 w-3.5" />
                  SMART STUDY
                  <span className="hidden font-medium text-emerald-600/80 dark:text-emerald-400/80 lg:inline">· minimum-topic route</span>
                </button>
              </TooltipTrigger>
              <TooltipContent>Smart Study app (plan · syllabus · D×I matrix · smart notes)</TooltipContent>
            </Tooltip>
          ) : null}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => {
                  window.dispatchEvent(
                    new KeyboardEvent("keydown", { key: "k", metaKey: true })
                  );
                }}
                className="hidden items-center gap-1.5 rounded-md border border-border bg-muted/50 px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:flex"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search</span>
                <kbd className="rounded border border-border bg-background px-1 text-[9px] font-mono">
                  ⌘K
                </kbd>
              </button>
            </TooltipTrigger>
            <TooltipContent>Command palette (⌘K)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  const next = !focusMode;
                  setFocusMode(next);
                  toast.success(next ? "Focus mode on" : "Focus mode off", {
                    description: next
                      ? "Sidebar, footer & nav hidden. Press F to exit."
                      : "Full interface restored.",
                    duration: 1800,
                  });
                }}
                aria-label="Toggle focus mode"
                className={cn(
                  "hidden h-9 w-9 sm:flex",
                  focusMode &&
                    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                )}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Focus mode (F)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  toast.info("Keyboard Shortcuts", {
                    description:
                      "d=Dashboard · n=Notes · p=PYQ · e=EZNumerical · f=Flashcards · s=Formulas · y=Playlists · m=Month 1 Plan · c=Score Projection · x=Cut List · g=Settings · F=Focus · /=Search · ?=Help",
                    duration: 7000,
                  })
                }
                aria-label="Keyboard shortcuts"
                className="hidden h-9 w-9 sm:flex"
              >
                <Keyboard className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Shortcuts (?)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  setTheme(theme === "dark" ? "light" : "dark")
                }
                aria-label="Toggle theme"
                className="h-9 w-9"
              >
                {mounted ? (
                  theme === "dark" ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )
                ) : (
                  <div className="h-4 w-4" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              Toggle {theme === "dark" ? "light" : "dark"} (t)
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </header>
  );
}

// Mobile bottom nav bar for view switching (hidden on desktop)
export function MobileNav() {
  const view = useNotesStore((s) => s.view);
  const setView = useNotesStore((s) => s.setView);
  // Show 5 primary items on mobile bottom bar
  const mobileItems = navItems.slice(0, 5);
  return (
    <nav className="no-print sticky bottom-0 z-30 flex items-center justify-around border-t border-border bg-background/95 px-1 py-1 backdrop-blur-md lg:hidden">
      {mobileItems.map((item) => {
        const Icon = item.icon;
        const active = view === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={cn(
              "flex flex-1 flex-col items-center gap-0.5 rounded-md px-1 py-1.5 text-[10px] font-medium transition-colors",
              active
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className={cn("h-4 w-4", active && "scale-110")} />
            <span className="leading-none">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
