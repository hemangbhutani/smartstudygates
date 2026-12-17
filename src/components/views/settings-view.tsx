"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Settings as SettingsIcon,
  Download,
  Upload,
  Trash2,
  Target,
  Database,
  CheckCircle2,
  AlertTriangle,
  Info,
  Sliders,
  FileText,
  FileSpreadsheet,
  CalendarClock,
  PenLine,
  Layers3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { allTopics } from "@/lib/data";
import { flashcards } from "@/lib/data/flashcards";
import { downloadExcalidraw } from "@/lib/excalidraw-export";
import {
  exportQuizHistoryCsv,
  exportStudySessionsCsv,
  exportRevisionHistoryCsv,
  exportBookmarksCsv,
} from "@/lib/csv-export";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface ExportData {
  version: 2;
  exportedAt: string;
  bookmarks: string[];
  readTopics: string[];
  quizHistory: unknown[];
  studyDays: string[];
  topicNotes: Record<string, string>;
  weeklyGoal: number;
  weeklyHoursGoal: number;
  subject: string;
}

export function SettingsView() {
  const bookmarks = useNotesStore((s) => s.bookmarks);
  const readTopics = useNotesStore((s) => s.readTopics);
  const quizHistory = useNotesStore((s) => s.quizHistory);
  const studyDays = useNotesStore((s) => s.studyDays);
  const topicNotes = useNotesStore((s) => s.topicNotes);
  const weeklyGoal = useNotesStore((s) => s.weeklyGoal);
  const weeklyHoursGoal = useNotesStore((s) => s.weeklyHoursGoal);
  const subject = useNotesStore((s) => s.subject);
  const setWeeklyGoal = useNotesStore((s) => s.setWeeklyGoal);
  const setWeeklyHoursGoal = useNotesStore((s) => s.setWeeklyHoursGoal);
  const resetProgress = useNotesStore((s) => s.resetProgress);
  const clearQuizHistory = useNotesStore((s) => s.clearQuizHistory);
  const studySessions = useNotesStore((s) => s.studySessions);
  const clearStudySessions = useNotesStore((s) => s.clearStudySessions);
  const watchedLectures = useNotesStore((s) => s.watchedLectures);
  const topicReadDates = useNotesStore((s) => s.topicReadDates);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const data: ExportData = {
      version: 2,
      exportedAt: new Date().toISOString(),
      bookmarks,
      readTopics,
      quizHistory,
      studyDays,
      topicNotes,
      weeklyGoal,
      weeklyHoursGoal,
      subject,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gate-es-notes-backup-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Data exported", {
      description: `${bookmarks.length} bookmarks, ${readTopics.length} read, ${quizHistory.length} quiz results`,
    });
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string) as ExportData;
        if (!data || typeof data !== "object" || !("version" in data)) {
          throw new Error("Invalid backup file format");
        }
        // Restore into store via localStorage + reload
        const existing = localStorage.getItem("gate-es-notes-v2");
        const parsed = existing ? JSON.parse(existing) : {};
        const merged = {
          ...parsed,
          state: {
            ...(parsed.state || {}),
            bookmarks: Array.isArray(data.bookmarks)
              ? data.bookmarks
              : parsed?.state?.bookmarks || [],
            readTopics: Array.isArray(data.readTopics)
              ? data.readTopics
              : parsed?.state?.readTopics || [],
            quizHistory: Array.isArray(data.quizHistory)
              ? data.quizHistory
              : parsed?.state?.quizHistory || [],
            studyDays: Array.isArray(data.studyDays)
              ? data.studyDays
              : parsed?.state?.studyDays || [],
            topicNotes:
              data.topicNotes && typeof data.topicNotes === "object"
                ? data.topicNotes
                : parsed?.state?.topicNotes || {},
            weeklyGoal:
              typeof data.weeklyGoal === "number"
                ? data.weeklyGoal
                : parsed?.state?.weeklyGoal || 10,
            weeklyHoursGoal:
              typeof data.weeklyHoursGoal === "number"
                ? data.weeklyHoursGoal
                : parsed?.state?.weeklyHoursGoal || 5,
            subject: data.subject || parsed?.state?.subject || "chemistry",
          },
        };
        localStorage.setItem("gate-es-notes-v2", JSON.stringify(merged));
        toast.success("Data imported", {
          description: "Reloading to apply your backup…",
        });
        setTimeout(() => window.location.reload(), 1200);
      } catch (err) {
        toast.error("Import failed", {
          description:
            err instanceof Error ? err.message : "Could not parse backup file",
        });
      }
    };
    reader.readAsText(file);
    // reset input so same file can be re-selected
    e.target.value = "";
  };

  const handleResetAll = () => {
    resetProgress();
    toast.success("All progress reset", {
      description: "Bookmarks, notes, quiz history & streaks cleared",
    });
  };

  const handleClearQuiz = () => {
    clearQuizHistory();
    toast.success("Quiz history cleared");
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <SettingsIcon className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-extrabold tracking-tight">Settings</h1>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Manage your study data, set goals, and backup/restore your progress.
        </p>
      </div>

      {/* Weekly goal */}
      <Card className="mt-5 p-4">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-none">Weekly Study Goal</h2>
            <p className="text-[11px] text-muted-foreground">
              Target study days per week
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[3, 4, 5, 6, 7].map((n) => (
            <button
              key={n}
              onClick={() => setWeeklyGoal(n)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                weeklyGoal === n
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary/40 hover:bg-accent"
              )}
            >
              {n} days
            </button>
          ))}
          <div className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs">
            <span className="text-muted-foreground">Custom:</span>
            <input
              type="number"
              min={1}
              max={7}
              value={weeklyGoal}
              onChange={(e) =>
                setWeeklyGoal(Number(e.target.value) || 1)
              }
              className="w-12 border-0 bg-transparent p-0 text-center text-xs font-semibold focus:outline-none focus:ring-0"
            />
            days / week (1–7)
          </div>
        </div>
        <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-muted/40 p-2 text-[11px] text-muted-foreground">
          <Info className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            Your goal is tracked on the dashboard. Aim for consistency — even
            short daily sessions build long-term retention for GATE 2027.
          </span>
        </div>

        {/* Weekly hours goal */}
        <div className="mt-4 border-t border-border pt-3">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold">
                Weekly focus-time goal
              </div>
              <div className="text-[10px] text-muted-foreground">
                Target hours of focused study per week
              </div>
            </div>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
              {weeklyHoursGoal}h / week
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[2, 5, 10, 15, 20].map((n) => (
              <button
                key={n}
                onClick={() => setWeeklyHoursGoal(n)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  weeklyHoursGoal === n
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary/40 hover:bg-accent"
                )}
              >
                {n}h
              </button>
            ))}
            <div className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs">
              <span className="text-muted-foreground">Custom:</span>
              <input
                type="number"
                min={0}
                max={84}
                step={0.5}
                value={weeklyHoursGoal}
                onChange={(e) =>
                  setWeeklyHoursGoal(Number(e.target.value) || 0)
                }
                className="w-12 border-0 bg-transparent p-0 text-center text-xs font-semibold focus:outline-none focus:ring-0"
              />
              <span className="text-muted-foreground">h</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Data stats */}
      <Card className="mt-4 p-4">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-teal-600 text-white">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-none">Your Data</h2>
            <p className="text-[11px] text-muted-foreground">
              Stored locally in your browser — committed records only. A quiz
              you are taking right now counts the moment you submit it.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <DataStat label="Bookmarks" value={bookmarks.length} />
          <DataStat label="Topics read" value={readTopics.length} />
          <DataStat label="Quiz results" value={quizHistory.length} />
          <DataStat label="Study days" value={studyDays.length} />
          <DataStat label="Study sessions" value={studySessions.length} />
          <DataStat label="Lectures watched" value={watchedLectures.length} />
          <DataStat
            label="Personal notes"
            value={Object.keys(topicNotes).length}
          />
          <DataStat label="Total topics" value={63} muted />
        </div>
      </Card>

      {/* Export / Import */}
      <Card className="mt-4 p-4">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white">
            <Sliders className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-none">Backup &amp; Restore</h2>
            <p className="text-[11px] text-muted-foreground">
              Export to JSON or import from a backup file
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={handleExport}
            className="h-9 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <Download className="h-4 w-4" /> Export JSON
          </Button>
          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="h-9 gap-1.5"
          >
            <Upload className="h-4 w-4" /> Import JSON
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImport}
            className="hidden"
          />
        </div>
        <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-muted/40 p-2 text-[11px] text-muted-foreground">
          <Info className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            Backups include all bookmarks, read topics, quiz history, study
            days, personal notes, and your weekly goal. Useful for transferring
            between devices or recovering after clearing browser data.
          </span>
        </div>
      </Card>

      {/* CSV exports */}
      <Card className="mt-4 p-4">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-teal-600 text-white">
            <FileSpreadsheet className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-none">
              Export as CSV
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Download analytics data as spreadsheets for sharing or analysis
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <CsvButton
            label="Quiz History"
            desc={`${quizHistory.length} results`}
            icon={<FileText className="h-4 w-4" />}
            disabled={quizHistory.length === 0}
            onClick={() => {
              exportQuizHistoryCsv(quizHistory);
              toast.success("Quiz history exported as CSV");
            }}
          />
          <CsvButton
            label="Study Sessions"
            desc={`${studySessions.length} sessions`}
            icon={<CalendarClock className="h-4 w-4" />}
            disabled={studySessions.length === 0}
            onClick={() => {
              exportStudySessionsCsv(studySessions);
              toast.success("Study sessions exported as CSV");
            }}
          />
          <CsvButton
            label="Revision History"
            desc={`${readTopics.length} topics read`}
            icon={<FileText className="h-4 w-4" />}
            disabled={readTopics.length === 0}
            onClick={() => {
              exportRevisionHistoryCsv(readTopics, topicReadDates);
              toast.success("Revision history exported as CSV");
            }}
          />
          <CsvButton
            label="Bookmarks"
            desc={`${bookmarks.length} saved`}
            icon={<FileText className="h-4 w-4" />}
            disabled={bookmarks.length === 0}
            onClick={() => {
              exportBookmarksCsv(bookmarks);
              toast.success("Bookmarks exported as CSV");
            }}
          />
        </div>
        <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-muted/40 p-2 text-[11px] text-muted-foreground">
          <Info className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            CSV files open directly in Excel, Google Sheets, or any spreadsheet
            app. Useful for tracking progress over time or sharing with mentors.
          </span>
        </div>
      </Card>

      {/* Excalidraw exports */}
      <Card className="mt-4 p-4">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white">
            <PenLine className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-none">
              Export as Excalidraw
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Download notes as hand-drawn diagrams (.excalidraw files)
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <ExcalidrawButton
            label="Current Subject"
            desc={`${subject === "chemistry" ? 24 : 39} topics`}
            onClick={() => {
              const topics = allTopics.filter((t) => t.subjectId === subject);
              let count = 0;
              topics.forEach((t, i) => {
                setTimeout(() => {
                  downloadExcalidraw(t);
                  count++;
                  if (count === topics.length) {
                    toast.success(`Exported ${count} Excalidraw files`, {
                      description: "Import them at excalidraw.com",
                    });
                  }
                }, i * 300);
              });
            }}
          />
          <ExcalidrawButton
            label="Both Subjects"
            desc="63 topics (all)"
            onClick={() => {
              allTopics.forEach((t, i) => {
                setTimeout(() => downloadExcalidraw(t), i * 300);
              });
              toast.success(`Exporting 63 Excalidraw files`, {
                description: "Check your downloads folder",
              });
            }}
          />
        </div>
        <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-violet-50/50 p-2 text-[11px] text-violet-700 dark:bg-violet-950/20 dark:text-violet-300">
          <Info className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            Excalidraw is a free hand-drawn whiteboard tool at{" "}
            <strong>excalidraw.com</strong>. Open the downloaded{" "}
            <code>.excalidraw</code> files there to view/edit your notes as
            visual diagrams. You can also export individual topics from the
            notes page (look for the &ldquo;Excalidraw&rdquo; button).
          </span>
        </div>
      </Card>

      {/* Anki / Flashcard export */}
      <Card className="mt-4 p-4">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white">
            <Layers3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-none">
              Export Flashcards (Anki)
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Download flashcards as Anki-importable TSV file
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <CsvButton
            label="Chemistry Flashcards"
            desc={`${flashcards.filter((f) => f.subjectId === "chemistry").length} cards`}
            icon={<Layers3 className="h-4 w-4" />}
            disabled={flashcards.filter((f) => f.subjectId === "chemistry").length === 0}
            onClick={() => {
              const cards = flashcards.filter((f) => f.subjectId === "chemistry");
              const tsv = cards.map((c) => `${c.front}\t${c.back}`).join("\n");
              const blob = new Blob([tsv], { type: "text/tab-separated-values" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = `gate-es-chemistry-flashcards.txt`;
              a.click();
              URL.revokeObjectURL(url);
              toast.success(`Exported ${cards.length} flashcards (Anki TSV)`);
            }}
          />
          <CsvButton
            label="Microbiology Flashcards"
            desc={`${flashcards.filter((f) => f.subjectId === "microbiology").length} cards`}
            icon={<Layers3 className="h-4 w-4" />}
            disabled={flashcards.filter((f) => f.subjectId === "microbiology").length === 0}
            onClick={() => {
              const cards = flashcards.filter((f) => f.subjectId === "microbiology");
              const tsv = cards.map((c) => `${c.front}\t${c.back}`).join("\n");
              const blob = new Blob([tsv], { type: "text/tab-separated-values" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = `gate-es-microbiology-flashcards.txt`;
              a.click();
              URL.revokeObjectURL(url);
              toast.success(`Exported ${cards.length} flashcards (Anki TSV)`);
            }}
          />
        </div>
        <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-muted/40 p-2 text-[11px] text-muted-foreground">
          <Info className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            Import into Anki: File → Import → select the .txt file → set field
            separator to Tab. Front/Back fields will auto-map.
          </span>
        </div>
      </Card>

      {/* Danger zone */}
      <Card className="mt-4 border-rose-300/60 p-4 dark:border-rose-800/40">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-rose-700 text-white">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-none text-rose-700 dark:text-rose-400">
              Danger Zone
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Irreversible actions — export a backup first
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-2.5">
            <div>
              <div className="text-[13px] font-semibold">Clear quiz history</div>
              <div className="text-[11px] text-muted-foreground">
                Removes all {quizHistory.length} quiz result
                {quizHistory.length !== 1 ? "s" : ""}. Keeps bookmarks &amp;
                notes.
              </div>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 gap-1.5 border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-950/40"
                  disabled={quizHistory.length === 0}
                >
                  <Trash2 className="h-3.5 w-3.5" /> Clear
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear quiz history?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all {quizHistory.length} quiz
                    results and reset your performance analytics. This action
                    cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleClearQuiz}
                    className="bg-rose-600 text-white hover:bg-rose-700"
                  >
                    Yes, clear quiz history
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-300/60 p-2.5 dark:border-rose-800/40">
            <div>
              <div className="text-[13px] font-semibold text-rose-700 dark:text-rose-400">
                Reset all progress
              </div>
              <div className="text-[11px] text-muted-foreground">
                Deletes everything: bookmarks, read topics, quiz history, study
                streaks, and personal notes.
              </div>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="destructive"
                  size="sm"
                  className="h-8 gap-1.5"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Reset all
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset ALL progress?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete ALL your data:{" "}
                    {bookmarks.length} bookmarks, {readTopics.length} read
                    topics, {quizHistory.length} quiz results,{" "}
                    {studyDays.length} study days, and{" "}
                    {Object.keys(topicNotes).length} personal notes. Consider
                    exporting a backup first. This cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleResetAll}
                    className="bg-rose-600 text-white hover:bg-rose-700"
                  >
                    Yes, delete everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </Card>

      <div className="mt-4 flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <CheckCircle2 className="h-3 w-3 text-emerald-500" />
        <span>
          All data is stored locally in your browser (localStorage). Nothing is
          sent to any server.
        </span>
      </div>
    </div>
  );
}

function DataStat({
  label,
  value,
  muted,
}: {
  label: string;
  value: number;
  muted?: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-2.5 text-center">
      <div
        className={cn(
          "text-xl font-extrabold tabular-nums leading-none",
          muted ? "text-muted-foreground" : "text-foreground"
        )}
      >
        {value}
      </div>
      <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function CsvButton({
  label,
  desc,
  icon,
  disabled,
  onClick,
}: {
  label: string;
  desc: string;
  icon: React.ReactNode;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group flex items-center gap-2.5 rounded-lg border border-border bg-card p-2.5 text-left transition-all",
        disabled
          ? "cursor-not-allowed opacity-50"
          : "hover:border-primary/40 hover:bg-accent/40"
      )}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] font-semibold leading-tight">
          {label}
        </span>
        <span className="block text-[10.5px] text-muted-foreground">{desc}</span>
      </span>
      <Download className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-y-0.5 group-hover:text-primary" />
    </button>
  );
}

function ExcalidrawButton({
  label,
  desc,
  onClick,
}: {
  label: string;
  desc: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-2.5 rounded-lg border border-border bg-card p-2.5 text-left transition-all hover:border-violet-400 hover:bg-accent/40"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
        <PenLine className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] font-semibold leading-tight">
          {label}
        </span>
        <span className="block text-[10.5px] text-muted-foreground">{desc}</span>
      </span>
      <Download className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-y-0.5 group-hover:text-violet-500" />
    </button>
  );
}