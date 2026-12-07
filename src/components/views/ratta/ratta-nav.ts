"use client";

// ============================================================
// GATE ES 2027 · RATTA APP — navigation model
// Sidebar groups + view ids + labels. No store imports —
// purely declarative so every view can consume it safely.
//
// CORE ratta-own views (dashboard/reality/plan/syllabus/notes/
// tests/sessions/matrix/flashcards/quiz/progress/settings) now
// cover the full strategy syllabus, plus MIRROR views that
// surface the main app's chapter notes/formulas/flowcharts/
// PYQ library/boosters/model notebook/etc. inside the ratta
// shell — same features, same navigation, rote-strategy skin.
// ============================================================

import {
  LayoutDashboard,
  Target,
  CalendarClock,
  ScrollText,
  LayoutGrid,
  Grid3x3,
  NotebookText,
  ChartColumn,
  Layers,
  ClipboardCheck,
  TrendingUp,
  Settings,
  // ratta-own new
  StickyNote,
  FlaskConical,
  CalendarClock as SessionIcon,
  Route,
  ListTree,
  // mirror icons
  NotebookPen,
  Workflow,
  Calculator,
  Youtube,
  Binary,
  Zap,
  BookOpen,
  Library,
  Bookmark,
  CalendarDays,
  ClipboardList,
  Radar,
  Gauge,
  type LucideIcon,
} from "lucide-react";

export type RattaView =
  // core ratta-own
  | "dashboard"
  | "reality"
  | "plan"
  | "syllabus"
  | "notes" // ratta-own memory notes (full strategy syllabus)
  | "tests" // ratta-own test center (timed, no-reveal)
  | "sessions" // ratta-own guided 4-slot session runner
  | "smartplan" // the staged 40-day board — phases + daily/weekly goals + 16-stage sessions
  | "matrix"
  | "blockmatrix" // topic-level D×I — question-level split of every subject
  | "daytracker" // day calendar + atomic syllabus tracker — the D1–D40 board
  | "smartnotes" // Smart Notes — the selected-topic minimum set (Sec 2–9)
  | "analytics" // 6-paper deep analytics + the 60+ coverage math
  | "pyplab" // PYP Analytics Lab — 150+ persona/angle series on the 6 papers
  | "flashcards"
  | "quiz"
  | "progress"
  | "settings"
  // mirror views (render the main-app feature inside the ratta shell)
  | "chapters" // main-app full chapter notes (chemistry + microbiology)
  | "shortnotes"
  | "flowcharts"
  | "formulas"
  | "lectures"
  | "numerical"
  | "booster"
  | "modelbook"
  | "pyqlib"
  | "bookmarks"
  | "calendar"
  | "qbank"
  | "mocktest"
  | "solver"
  | "deepanalytics"
  | "scorecov";

export interface RattaNavItem {
  id: RattaView;
  label: string;
  sub: string;
  icon: LucideIcon;
  /** true for views that mirror a main-app feature (shared content) */
  mirror?: boolean;
}

export interface RattaNavGroup {
  label: string;
  items: RattaNavItem[];
}

export const RATTA_NAV: RattaNavGroup[] = [
  {
    label: "Core",
    items: [
      { id: "dashboard", label: "Dashboard", sub: "stats · phase · quick actions", icon: LayoutDashboard },
      { id: "reality", label: "Reality", sub: "the honest ceiling", icon: Target },
      { id: "plan", label: "Plan", sub: "5 phases · 60 days", icon: CalendarClock },
      { id: "smartplan", label: "Staged Plan", sub: "40 days · 16 stages · 22 tests", icon: Route },
      { id: "daytracker", label: "Day Tracker", sub: "D1–D40 calendar · atomic tree", icon: ListTree },
      { id: "syllabus", label: "Syllabus", sub: "memorize list + tracker", icon: ScrollText },
      { id: "notes", label: "Notes", sub: "memory notes · full payload", icon: StickyNote },
      { id: "tests", label: "Tests", sub: "timed rote tests + review", icon: FlaskConical },
      { id: "sessions", label: "Sessions", sub: "guided 4-slot study day", icon: SessionIcon },
      { id: "matrix", label: "D×I Matrix", sub: "difficulty × importance", icon: LayoutGrid },
      { id: "blockmatrix", label: "Block Matrix", sub: "topic-level · all subjects", icon: Grid3x3 },
      { id: "smartnotes", label: "Smart Notes", sub: "selected topics · Sec 2–9", icon: NotebookText },
      { id: "analytics", label: "Analytics Hub", sub: "papers · deep progress · optimizer", icon: ChartColumn },
    ],
  },
  {
    label: "Study",
    items: [
      { id: "chapters", label: "Chapter Notes", sub: "full subject notes (shared)", icon: NotebookPen, mirror: true },
      { id: "shortnotes", label: "Short Notes", sub: "1-page revision sheets", icon: NotebookPen, mirror: true },
      { id: "flowcharts", label: "Flowcharts", sub: "visual memory maps", icon: Workflow, mirror: true },
      { id: "formulas", label: "Formulas", sub: "the +8–10 fix bank", icon: Calculator, mirror: true },
      { id: "lectures", label: "Lectures", sub: "YouTube · NPTEL playlist", icon: Youtube, mirror: true },
    ],
  },
  {
    label: "Practice",
    items: [
      { id: "flashcards", label: "Flashcards", sub: "rapid-recall deck", icon: Layers },
      { id: "quiz", label: "Blanks Quiz", sub: "10-question MCQ round", icon: ClipboardCheck },
      { id: "numerical", label: "Numericals", sub: "worked examples + NYQ", icon: Binary, mirror: true },
      { id: "booster", label: "Boosters", sub: "IISc score boosters", icon: Zap, mirror: true },
      { id: "modelbook", label: "Model Notebook", sub: "PYQ-anchored models", icon: BookOpen, mirror: true },
      { id: "pyqlib", label: "PYQ Library", sub: "2021–2026 paper bank", icon: Library, mirror: true },
      { id: "qbank", label: "Question Bank", sub: "all practice items", icon: ClipboardList, mirror: true },
      { id: "mocktest", label: "Mock Test", sub: "full-length simulator", icon: FlaskConical, mirror: true },
      { id: "solver", label: "Solver", sub: "3-filter PYQ solver", icon: Calculator, mirror: true },
    ],
  },
  {
    label: "Insights",
    items: [
      { id: "progress", label: "Progress", sub: "coverage · accuracy · streak", icon: TrendingUp },
      { id: "pyplab", label: "PYP Lab", sub: "256 series · 8 personas", icon: Radar },
      { id: "bookmarks", label: "Bookmarks", sub: "saved topics & items", icon: Bookmark, mirror: true },
      { id: "calendar", label: "Calendar", sub: "study streak heatmap", icon: CalendarDays, mirror: true },
      { id: "deepanalytics", label: "Deep Analytics", sub: "6-level exam radar", icon: Radar, mirror: true },
      { id: "scorecov", label: "Score Coverage", sub: "marks vs syllabus", icon: Gauge, mirror: true },
    ],
  },
  {
    label: "System",
    items: [{ id: "settings", label: "Settings", sub: "data · resets · about", icon: Settings }],
  },
];

export const RATTA_NAV_FLAT: Record<RattaView, RattaNavItem> = RATTA_NAV.reduce(
  (acc, g) => {
    for (const item of g.items) acc[item.id] = item;
    return acc;
  },
  {} as Record<RattaView, RattaNavItem>
);

/** Mirror view ids — rendered via the main-app component bridge. */
export const MIRROR_VIEWS = new Set<RattaView>(
  RATTA_NAV.flatMap((g) => g.items).filter((i) => i.mirror).map((i) => i.id as RattaView)
);

export function isMirrorView(v: RattaView): boolean {
  return MIRROR_VIEWS.has(v);
}
