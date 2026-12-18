"use client";

// ============================================================
// GATE ES 2027 · RATTA APP — the shell
// ------------------------------------------------------------
// A full standalone application shell INSIDE the ratta app:
// own header (logo · countdown · theme · exit), own collapsible
// desktop sidebar + mobile drawer, own footer, own view router.
// No main-app shell/store is imported anywhere here.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Progress } from "@/components/ui/progress";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  ArrowLeft,
  Menu,
  Sun,
  Moon,
  PanelLeft,
  Flame,
  X,
} from "lucide-react";
import { daysToExam } from "@/lib/analytics/exam-deep-analytics";
import {
  RATTA_TOTALS,
  RATTA_CARD_TOTALS,
} from "@/lib/data/ratta-strategy";
import { RATTA_NAV, RATTA_NAV_FLAT, type RattaView, isMirrorView } from "./ratta-nav";
import { useRatta, computeStreak } from "./ratta-store";
import { masteryStats } from "./ratta-utils";
import { useNotesStore } from "@/store/notes-store";

import { RattaDashboard } from "./ratta-dashboard";
import { RattaReality } from "./ratta-reality";
import { RattaPlan } from "./ratta-plan";
import { RattaSyllabus } from "./ratta-syllabus";
import { RattaNotes } from "./ratta-notes";
import { RattaTests } from "./ratta-tests";
import { RattaSessions } from "./ratta-sessions";
import { SmartPlan } from "./smart-plan";
import { SmartDayTracker } from "./smart-day-tracker";
import { RattaMatrix } from "./ratta-matrix";
import { RattaBlockMatrix } from "./ratta-block-matrix";
import { SmartNotes } from "./smart-notes";
import { SmartAnalytics } from "./smart-analytics";
import { SmartPypLab } from "./smart-pyp-lab";
import { RattaFlashcards } from "./ratta-flashcards";
import { RattaQuiz } from "./ratta-quiz";
import { RattaProgress } from "./ratta-progress";
import { RattaSettings } from "./ratta-settings";
import { RattaMirror } from "./ratta-mirror";

// ------------------------------------------------------------
// Navigation bridge: main-app view id → ratta view id.
// When a main-app component (e.g. NotesView's "Practice these
// PYQs" button) calls notesStore.setView("quiz"), the ratta shell
// catches it and switches to the matching ratta view. This lets
// every mirrored feature's internal navigation work seamlessly
// inside the ratta shell.
// ------------------------------------------------------------
const NOTES_VIEW_TO_RATTA: Record<string, RattaView> = {
  notes: "chapters", // main-app "notes" → chapter-notes mirror
  shortnotes: "shortnotes",
  flowcharts: "flowcharts",
  formulas: "formulas",
  lectures: "lectures",
  numerical: "numerical",
  boosters: "booster",
  modelbook: "modelbook",
  pyqlib: "pyqlib",
  bookmarks: "bookmarks",
  calendar: "calendar",
  qbank: "qbank",
  mocktest: "mocktest",
  solver: "solver",
  deepanalytics: "deepanalytics",
  scorecov: "scorecov",
  quiz: "quiz",
  pyq: "pyqlib",
};

export function RattaShell({ onExit }: { onExit: () => void }) {
  const [view, setViewRaw] = React.useState<RattaView>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  const setView = React.useCallback((v: RattaView) => {
    setViewRaw(v);
    setMobileNavOpen(false);
  }, []);

  // ---- navigation bridge: catch main-app setView() calls ----
  // Main-app mirror components (Notes, Formulas, PYQ Lib, …) navigate
  // by calling notesStore.setView(id). While the ratta shell is mounted,
  // page.tsx's main router is NOT running — so those calls would be lost.
  // This bridge listens for notes-store view changes and translates them
  // into ratta-shell view switches, so every "Practice these PYQs" /
  // "Open bookmarks" / "Take quiz" button inside a mirror still works.
  const notesView = useNotesStore((s) => s.view);
  const lastNotesViewRef = React.useRef<string>(notesView);
  React.useEffect(() => {
    if (notesView === lastNotesViewRef.current) return;
    lastNotesViewRef.current = notesView;
    const target = NOTES_VIEW_TO_RATTA[notesView];
    if (target) {
      setViewRaw(target);
      setMobileNavOpen(false);
    }
  }, [notesView]);

  // scroll to top whenever the view changes
  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [view]);

  const nav = (v: RattaView) => <ViewRouter view={v} onNavigate={setView} onExit={onExit} />;

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      {/* ================= own header ================= */}
      <header className="no-print z-30 shrink-0 border-b border-border bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
        <div className="flex items-center gap-2 px-3 py-2 sm:px-4">
          {/* mobile menu */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 lg:hidden"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open smart-study navigation"
          >
            <Menu className="h-4 w-4" />
          </Button>
          {/* desktop sidebar toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden h-8 w-8 shrink-0 lg:flex"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <PanelLeft className="h-4 w-4" />
          </Button>

          {/* brand */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
            <Brain className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold leading-tight tracking-tight">
              SMART STUDY
              <span className="ml-1.5 hidden font-normal text-muted-foreground sm:inline">
                · GATE ES 2027
              </span>
            </div>
            <div className="-mt-0.5 hidden truncate text-[10px] font-medium text-muted-foreground sm:block">
              minimum-topic strategy · 60+ — opens from the main app’s SMART STUDY button
            </div>
          </div>

          {/* current view label (desktop) */}
          <span className="ml-3 hidden min-w-0 items-center gap-2 text-[12px] font-semibold text-muted-foreground md:flex">
            <span className="h-4 w-px bg-border" />
            {RATTA_NAV_FLAT[view].label}
          </span>

          <div className="ml-auto flex items-center gap-1.5">
            <ExamCountdownBadge />
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 border-border text-[11px] font-semibold"
              onClick={onExit}
              aria-label="Back to the main GATE ES app"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Back to Main App</span>
              <span className="sm:hidden">Exit</span>
            </Button>
          </div>
        </div>

        {/* mobile quick-tab strip */}
        <nav
          aria-label="Smart Study sections (mobile)"
          className="flex gap-1 overflow-x-auto border-t border-border/60 px-2 pb-1.5 pt-1.5 lg:hidden"
        >
          {RATTA_NAV.flatMap((g) => g.items).map((t) => {
            const Icon = t.icon;
            const active = view === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setView(t.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11.5px] font-semibold transition-colors",
                  active
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* ================= body: sidebar + content ================= */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* desktop sidebar (collapsible) */}
        <div className="hidden h-full min-h-0 lg:block">
          <AnimatePresence initial={false}>
            {!sidebarCollapsed ? (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "18rem", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeInOut" }}
                className="h-full overflow-hidden border-r border-sidebar-border"
              >
                <div className="h-full w-72">
                  <RattaSidebarContent view={view} onNavigate={setView} onExit={onExit} />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* mobile drawer */}
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetContent side="left" className="w-80 p-0">
            <SheetTitle className="sr-only">Smart Study navigation</SheetTitle>
            <RattaSidebarContent view={view} onNavigate={setView} onExit={onExit} />
          </SheetContent>
        </Sheet>

        {/* main scroll area — only this scrolls */}
        <main className="flex min-w-0 flex-1 flex-col">
          <div ref={scrollRef} className="flex-1 overflow-y-auto scroll-pretty">
            <div className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-7">{nav(view)}</div>
          </div>
          <RattaFooter onExit={onExit} />
        </main>
      </div>
    </div>
  );
}

// ---------------- view router ----------------

function ViewRouter({
  view,
  onNavigate,
  onExit,
}: {
  view: RattaView;
  onNavigate: (v: RattaView) => void;
  onExit: () => void;
}) {
  // core ratta-own views
  switch (view) {
    case "dashboard":
      return <RattaDashboard onNavigate={onNavigate} />;
    case "reality":
      return <RattaReality />;
    case "plan":
      return <RattaPlan onNavigate={onNavigate} />;
    case "smartplan":
      return <SmartPlan onNavigate={onNavigate} />;
    case "daytracker":
      return <SmartDayTracker onNavigate={onNavigate} />;
    case "syllabus":
      return <RattaSyllabus />;
    case "notes":
      return <RattaNotes />;
    case "tests":
      return <RattaTests />;
    case "sessions":
      return <RattaSessions onNavigate={onNavigate} />;
    case "matrix":
      return <RattaMatrix onNavigate={() => onNavigate("blockmatrix")} />;
    case "blockmatrix":
      return <RattaBlockMatrix />;
    case "smartnotes":
      return <SmartNotes />;
    case "analytics":
      return <SmartAnalytics onNavigate={onNavigate} />;
    case "pyplab":
      return <SmartPypLab />;
    case "flashcards":
      return <RattaFlashcards />;
    case "quiz":
      return <RattaQuiz />;
    case "progress":
      return <RattaProgress onNavigate={onNavigate} />;
    case "settings":
      return <RattaSettings onExit={onExit} />;
    default:
      break;
  }
  // mirror views — render the main-app feature inside the ratta bridge
  if (isMirrorView(view)) {
    return <RattaMirror view={view} onBack={() => onNavigate("dashboard")} />;
  }
  return null;
}

// ---------------- sidebar content ----------------

function RattaSidebarContent({
  view,
  onNavigate,
  onExit,
}: {
  view: RattaView;
  onNavigate: (v: RattaView) => void;
  onExit: () => void;
}) {
  const { done, cardStats, quizLog, activity } = useRatta();
  const mastered = masteryStats(cardStats).masteredCount;
  const doneCount = RATTA_TOTALS.syllabusItems > 0
    ? Object.values(done).filter(Boolean).length
    : 0;
  const rounds = quizLog.length;
  const streak = React.useMemo(
    () => computeStreak(activity),
    [activity]
  );

  return (
    <div className="flex h-full flex-col bg-sidebar">
      {/* brand block */}
      <div className="border-b border-sidebar-border p-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
            <Brain className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12.5px] font-black leading-tight tracking-tight">
              SMART STUDY
            </div>
            <div className="truncate text-[9.5px] leading-tight text-muted-foreground">
              minimum topics · max output
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[9px] font-black text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            <Flame className="h-3 w-3" />
            {streak}d
          </span>
        </div>
      </div>

      {/* nav */}
      <div className="min-h-0 flex-1 overflow-y-auto scroll-pretty p-2">
        {RATTA_NAV.map((group) => (
          <div key={group.label} className="mb-2">
            <div className="px-2 pb-1 pt-2 text-[9px] font-black uppercase tracking-widest text-muted-foreground/70">
              {group.label}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              const badge =
                item.id === "syllabus"
                  ? `${doneCount}/${RATTA_TOTALS.syllabusItems}`
                  : item.id === "flashcards"
                    ? `${mastered}/${RATTA_CARD_TOTALS.cards}`
                    : item.id === "quiz" && rounds > 0
                      ? `${rounds}`
                      : null;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors",
                    active
                      ? "bg-emerald-100/80 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
                      : "text-foreground/80 hover:bg-accent hover:text-foreground"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-bold leading-tight">{item.label}</span>
                    <span className="block truncate text-[9px] leading-tight text-muted-foreground">
                      {item.sub}
                    </span>
                  </span>
                  {badge ? (
                    <Badge
                      variant="outline"
                      className="shrink-0 border-border bg-background text-[8.5px] font-bold text-muted-foreground"
                    >
                      {badge}
                    </Badge>
                  ) : null}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* sidebar footer */}
      <div className="border-t border-sidebar-border p-3">
        <div className="mb-1.5 flex items-center justify-between text-[10px] font-semibold text-muted-foreground">
          <span>memorized</span>
          <span>
            {doneCount}/{RATTA_TOTALS.syllabusItems}
          </span>
        </div>
        <Progress
          value={(doneCount / Math.max(1, RATTA_TOTALS.syllabusItems)) * 100}
          className="h-1.5"
          aria-label="Syllabus memorization progress"
        />
        <button
          onClick={onExit}
          className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg border border-border bg-background px-2 py-1.5 text-[10.5px] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to Main App
        </button>
      </div>
    </div>
  );
}

// ---------------- header widgets ----------------

function ExamCountdownBadge() {
  const [days, setDays] = React.useState<number | null>(null);
  React.useEffect(() => {
    const calc = () => setDays(Math.max(0, daysToExam()));
    calc();
    const id = setInterval(calc, 1000 * 60 * 60);
    return () => clearInterval(id);
  }, []);
  if (days === null) return null;
  return (
    <Badge
      variant="outline"
      title={`${days} days left to GATE ES 2027 (first Sunday of February)`}
      className="hidden shrink-0 border-emerald-200 bg-emerald-50 text-[10.5px] font-bold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300 sm:inline-flex"
    >
      {days}d to exam
    </Badge>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8 shrink-0"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle dark mode"
    >
      {mounted ? (
        theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )
      ) : (
        <Moon className="h-4 w-4 opacity-0" />
      )}
    </Button>
  );
}

// ---------------- footer ----------------

function RattaFooter({ onExit }: { onExit: () => void }) {
  const { done, quizLog } = useRatta();
  const doneCount = Object.values(done).filter(Boolean).length;
  const mirrorCount = RATTA_NAV.flatMap((g) => g.items).filter((i) => i.mirror).length;
  return (
    <footer className="no-print mt-auto shrink-0 border-t border-border bg-muted/40">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-[11px] text-muted-foreground sm:px-6">
        <span className="font-semibold text-foreground">SMART STUDY</span>
        <span>
          · {RATTA_TOTALS.syllabusItems} syllabus items ({RATTA_TOTALS.p0Items} P0)
        </span>
        <span>· {RATTA_TOTALS.matrixItems} matrix topics</span>
        <span>· {RATTA_CARD_TOTALS.cards} recall cards</span>
        <span>· {mirrorCount} mirrored features (notes · formulas · PYQ · …)</span>
        <span>
          · memorized {doneCount}/{RATTA_TOTALS.syllabusItems} · {quizLog.length} quiz rounds
        </span>
        <button
          onClick={onExit}
          className="ml-auto hidden items-center gap-1 font-semibold text-muted-foreground underline-offset-2 hover:text-foreground hover:underline sm:inline-flex"
        >
          standalone · /?app=ratta · exit
          <X className="h-3 w-3" />
        </button>
      </div>
    </footer>
  );
}
