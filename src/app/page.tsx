"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { Footer } from "@/components/layout/footer";
import { SuperDashboardView } from "@/components/views/super-dashboard-view";
import { DaySessionView } from "@/components/views/day-session-view";
import { SubjectTrackView } from "@/components/views/subject-track-view";
import { SessionDetailView } from "@/components/views/session-detail-view";
import { PerformanceHistoryView } from "@/components/views/performance-history-view";
import { WaterPlannerView } from "@/components/views/water-planner-view";
import { ClusterDashboardView } from "@/components/views/cluster-dashboard-view";
import { BlockDashboardView } from "@/components/views/block-dashboard-view";
import { TopicDashboardView } from "@/components/views/topic-dashboard-view";
import { PracticeLabView } from "@/components/views/practice-lab-view";
import { AnalysisView } from "@/components/views/analysis-view";
import { DeepAnalyticsView } from "@/components/views/deep-analytics-view";
import { BookmarksView } from "@/components/views/bookmarks-view";
import { CalendarView } from "@/components/views/calendar-view";
import { CompareView } from "@/components/views/compare-view";
import { CustomQuizView } from "@/components/views/custom-quiz-view";
import { FoundationPlanView } from "@/components/views/foundation-plan-view";
import { JourneyView } from "@/components/views/journey-view";
import { MockTestView } from "@/components/views/mock-test-view";
import { NumericalView } from "@/components/views/numerical-view";
import { PracticeView } from "@/components/views/practice-view";
import { ReviewSessionView } from "@/components/views/review-session-view";
import { RoadmapView } from "@/components/views/roadmap-view";
import { SyllabusView } from "@/components/views/syllabus-view";
import { LecturesView } from "@/components/views/lectures-view";
import { QuizView } from "@/components/views/quiz-view";
import { WQPDayView } from "@/components/views/wqp-day-view";
import { SprintView } from "@/components/views/sprint-view";
import { NotesView } from "@/components/notes/notes-view";
import { PYQView } from "@/components/views/pyq-view";
import { SolverView } from "@/components/views/solver-view";
import { PyqLibraryView } from "@/components/views/pyq-library-view";
import { QuestionBankView } from "@/components/views/question-bank-view";
import { FlashcardsView } from "@/components/views/flashcards-view";
import { FormulasView } from "@/components/views/formulas-view";
import { ShortNotesView } from "@/components/views/shortnotes-view";
import { FlowchartsView } from "@/components/views/flowcharts-view";
import { SettingsView } from "@/components/views/settings-view";
import { PersonaLabView } from "@/components/views/persona-lab-view";
import { EZNumericalView } from "@/components/views/ez-numerical-view";
import { PlaylistsCompareView } from "@/components/views/playlists-compare-view";
import { Month1PlanView } from "@/components/views/month1-plan-view";
import { ScoreCoverageView } from "@/components/views/score-coverage-view";
import { TriageView } from "@/components/views/triage-view";
import { ModelNotebookView } from "@/components/views/model-notebook-view";
import { BoosterView } from "@/components/views/booster-view";
import { ArchiveView } from "@/components/views/archive-view";
import { RattaAppView } from "@/components/views/ratta-app-view";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { FocusModeBar } from "@/components/layout/focus-mode-bar";
import { CelebrationOverlay } from "@/components/celebration-overlay";
import { CommandPalette } from "@/components/command-palette";
import { PanelLeft, PanelRightClose } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const view = useNotesStore((s) => s.view);
  const mobileSidebarOpen = useNotesStore((s) => s.mobileSidebarOpen);
  const setMobileSidebar = useNotesStore((s) => s.setMobileSidebar);
  const focusMode = useNotesStore((s) => s.focusMode);
  const sidebarCollapsed = useNotesStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useNotesStore((s) => s.toggleSidebar);

  // Celebration trigger: fire when weekly study-time goal is newly achieved
  const studySessions = useNotesStore((s) => s.studySessions);
  const focusSessionStart = useNotesStore((s) => s.focusSessionStart);
  const weeklyHoursGoal = useNotesStore((s) => s.weeklyHoursGoal);
  const [celebrationTrigger, setCelebrationTrigger] = React.useState(0);
  const goalAchievedRef = React.useRef<boolean | null>(null);

  React.useEffect(() => {
    const weekSec = studySessions
      .filter((s) => {
        const now = new Date();
        const day = now.getDay();
        const offsetToMonday = day === 0 ? -6 : 1 - day;
        const monday = new Date(now);
        monday.setHours(0, 0, 0, 0);
        monday.setDate(monday.getDate() + offsetToMonday);
        return new Date(s.startedAt).getTime() >= monday.getTime();
      })
      .reduce((sum, s) => sum + s.durationSec, 0);
    const liveSec = focusSessionStart
      ? Math.floor((Date.now() - new Date(focusSessionStart).getTime()) / 1000)
      : 0;
    const totalSec = weekSec + liveSec;
    const goalSec = weeklyHoursGoal * 3600;
    const isMet = goalSec > 0 && totalSec >= goalSec;
    if (goalAchievedRef.current === null) {
      goalAchievedRef.current = isMet;
      return;
    }
    if (isMet && !goalAchievedRef.current) {
      goalAchievedRef.current = true;
      setCelebrationTrigger((t) => t + 1);
    } else if (!isMet) {
      goalAchievedRef.current = false;
    }
  }, [studySessions, focusSessionStart, weeklyHoursGoal]);

  useKeyboardShortcuts();

  // ---- RATTA STRATEGY standalone app (separate from the main shell) ----
  const [appMode, setAppMode] = React.useState<"main" | "ratta">("main");
  React.useEffect(() => {
    if (new URLSearchParams(window.location.search).get("app") === "ratta") {
      setAppMode("ratta");
    }
  }, []);
  const openRatta = React.useCallback(() => {
    setAppMode("ratta");
    window.history.replaceState(null, "", "/?app=ratta");
  }, []);
  const exitRatta = React.useCallback(() => {
    setAppMode("main");
    window.history.replaceState(null, "", "/");
  }, []);

  // the ratta app renders its OWN header/footer shell — nothing of the
  // main app is mounted in this mode (complete separation)
  if (appMode === "ratta") {
    return <RattaAppView onExit={exitRatta} />;
  }

  // Show sidebar toggle button
  const showSidebarToggle = !focusMode;

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <Header onToggleSidebar={() => setMobileSidebar(!mobileSidebarOpen)} onOpenRatta={openRatta} />

      <div className="relative flex flex-1 overflow-hidden">
        {/* Sidebar collapse/expand toggle button */}
        {showSidebarToggle ? (
          <button
            onClick={toggleSidebar}
            className={cn(
              "no-print absolute top-0 z-40 hidden h-8 w-6 items-center justify-center border-y border-r border-border bg-background text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-foreground lg:flex",
              sidebarCollapsed ? "left-0" : "left-[calc(22rem-6px)]"
            )}
            style={{ top: "0px" }}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <PanelLeft className="h-3.5 w-3.5" />
          </button>
        ) : null}

        {/* Desktop sidebar (collapsible, hidden in focus mode) */}
        <div className="hidden h-full min-h-0 lg:block">
          <AnimatePresence initial={false}>
            {!focusMode && !sidebarCollapsed ? (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "22rem", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="no-print h-full overflow-hidden border-r border-sidebar-border"
              >
                <div className="h-full w-88">
                  <Sidebar />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Mobile sidebar (drawer) */}
        {!focusMode ? (
          <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebar}>
            <SheetContent side="left" className="w-88 p-0">
              {/* accessible title (Radix requires for screen readers) */}
              <SheetTitle className="sr-only">Navigation sidebar</SheetTitle>
              <Sidebar />
            </SheetContent>
          </Sheet>
        ) : null}

        {/* Main scroll area — only this scrolls */}
        <main className="flex min-w-0 flex-1 flex-col">
          {focusMode ? <FocusModeBar /> : null}
          <div className="flex-1 overflow-y-auto scroll-pretty">
            {/* topic dashboard owns its layout incl. the right outline panel */}
            <div className={cn(
              "mx-auto w-full px-4 py-5 sm:px-6 sm:py-7",
              view === "topicdash" ? "max-w-[1500px]" : "max-w-6xl"
            )}>
              {view === "superdash" || view === "dashboard" || view === "about" ? (
                <SuperDashboardView />
              ) : view === "daysession" ? (
                <DaySessionView />
              ) : view === "subject_track" ? (
                <SubjectTrackView />
              ) : view === "session_detail" ? (
                <SessionDetailView />
              ) : view === "perf_history" ? (
                <PerformanceHistoryView />
              ) : view === "waterplan" ? (
                <WaterPlannerView />
              ) : view === "clusterdash" ? (
                <ClusterDashboardView />
              ) : view === "blockdash" ? (
                <BlockDashboardView />
              ) : view === "topicdash" ? (
                <TopicDashboardView />
              ) : view === "practicelab" ? (
                <PracticeLabView />
              ) : view === "analysis" ? (
                <AnalysisView />
              ) : view === "deepanalytics" ? (
                <DeepAnalyticsView />
              ) : view === "bookmarks" ? (
                <BookmarksView />
              ) : view === "calendar" ? (
                <CalendarView />
              ) : view === "compare" ? (
                <CompareView />
              ) : view === "customquiz" ? (
                <CustomQuizView />
              ) : view === "foundation" ? (
                <FoundationPlanView />
              ) : view === "journey" ? (
                <JourneyView />
              ) : view === "mocktest" ? (
                <MockTestView />
              ) : view === "numerical" ? (
                <NumericalView />
              ) : view === "practice" ? (
                <PracticeView />
              ) : view === "review" ? (
                <ReviewSessionView />
              ) : view === "roadmap" ? (
                <RoadmapView />
              ) : view === "syllabus" ? (
                <SyllabusView />
              ) : view === "lectures" ? (
                <LecturesView />
              ) : view === "quiz" ? (
                <QuizView />
              ) : view === "wqpday" ? (
                <WQPDayView />
              ) : view === "sprint" ? (
                <SprintView />
              ) : view === "notes" ? (
                <NotesView />
              ) : view === "pyq" ? (
                <PYQView />
              ) : view === "solver" ? (
                <SolverView />
              ) : view === "pyqlib" ? (
                <PyqLibraryView />
              ) : view === "qbank" ? (
                <QuestionBankView />
              ) : view === "flashcards" ? (
                <FlashcardsView />
              ) : view === "formulas" ? (
                <FormulasView />
              ) : view === "shortnotes" ? (
                <ShortNotesView />
              ) : view === "flowcharts" ? (
                <FlowchartsView />
              ) : view === "settings" ? (
                <SettingsView />
              ) : view === "eznumerical" ? (
                <EZNumericalView />
              ) : view === "playlists" ? (
                <PlaylistsCompareView />
              ) : view === "month1" ? (
                <Month1PlanView />
              ) : view === "scorecov" ? (
                <ScoreCoverageView />
              ) : view === "triage" ? (
                <TriageView />
              ) : view === "modelbook" ? (
                <ModelNotebookView />
              ) : view === "boosters" ? (
                <BoosterView />
              ) : view === "archive" ? (
                <ArchiveView />
              ) : view === "personalab" ? (
                <PersonaLabView />
              ) : null}
            </div>
          </div>
          {!focusMode ? <Footer /> : null}
        </main>
      </div>

      <CelebrationOverlay
        trigger={celebrationTrigger}
        title="Weekly Goal Achieved! 🎉"
        subtitle={`You've hit your ${weeklyHoursGoal}h weekly study-time goal. Keep it up!`}
      />

      <CommandPalette />
    </div>
  );
}
