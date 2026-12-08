"use client";

// ============================================================
// GATE ES 2027 · RATTA APP · SETTINGS view
// Data summary · JSON export · guarded resets (per-bucket or
// everything) · about. All data is localStorage-only, owned
// exclusively by the ratta app — the main app is untouched.
// ============================================================

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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
import {
  RATTA_TOTALS,
  RATTA_CARD_TOTALS,
} from "@/lib/data/ratta-strategy";
import {
  Database,
  Download,
  Eraser,
  Trash2,
  Brain,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { useRatta } from "./ratta-store";
import { masteryStats } from "./ratta-utils";

export function RattaSettings({ onExit }: { onExit: () => void }) {
  const { done, cardStats, quizLog, activity, resetSyllabus, resetCards, resetQuizLog, resetAll } = useRatta();

  const doneCount = Object.values(done).filter(Boolean).length;
  const mastery = masteryStats(cardStats);

  const exportData = () => {
    const payload = {
      app: "ratta-app-v1",
      exportedAt: new Date().toISOString(),
      syllabusDone: done,
      cardStats,
      quizLog,
      activity,
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ratta-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success("Progress exported", { description: "JSON downloaded — keep it as a backup." });
    } catch {
      toast.error("Export failed", { description: "The browser blocked the download." });
    }
  };

  return (
    <section aria-label="Smart Study settings" className="space-y-4">
      {/* data summary */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[15px]">
            <Database className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Data summary
          </CardTitle>
          <CardDescription>
            everything lives in this browser's localStorage — keys <code className="font-mono text-[10.5px]">ratta-syllabus-done-v1</code> and{" "}
            <code className="font-mono text-[10.5px]">ratta-app-progress-v1</code>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <DataStat label="Syllabus ticks" value={`${doneCount}/${RATTA_TOTALS.syllabusItems}`} />
            <DataStat label="Cards mastered" value={`${mastery.masteredCount}/${RATTA_CARD_TOTALS.cards}`} />
            <DataStat label="Quiz rounds" value={`${quizLog.length}`} />
            <DataStat
              label="Active days"
              value={`${Object.values(activity).filter((n) => n > 0).length}`}
            />
          </div>
        </CardContent>
      </Card>

      {/* export */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-bold">Export progress</div>
            <p className="text-[11.5px] leading-relaxed text-muted-foreground">
              download the full Smart Study state as JSON — useful as a backup or to inspect what got
              persisted locally.
            </p>
          </div>
          <Button variant="outline" className="shrink-0 gap-1.5" onClick={exportData}>
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </Button>
        </CardContent>
      </Card>

      {/* resets */}
      <Card className="border-rose-200/70 dark:border-rose-900/60">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[15px]">
            <Eraser className="h-4 w-4 text-rose-500" />
            Resets
          </CardTitle>
          <CardDescription>each reset asks for confirmation — nothing is silent</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2">
          <ResetRow
            title="Reset syllabus ticks"
            desc={`clears the ${doneCount} memorized-item ticks`}
            onConfirm={() => {
              resetSyllabus();
              toast.success("Syllabus tracker cleared");
            }}
          />
          <ResetRow
            title="Reset flashcard stats"
            desc={`clears ${mastery.seenCount} card records (got/forgot history)`}
            onConfirm={() => {
              resetCards();
              toast.success("Flashcard stats cleared");
            }}
          />
          <ResetRow
            title="Reset quiz log"
            desc={`clears ${quizLog.length} logged round${quizLog.length === 1 ? "" : "s"}`}
            onConfirm={() => {
              resetQuizLog();
              toast.success("Quiz log cleared");
            }}
          />
          <ResetRow
            title="Reset EVERYTHING"
            desc="all ticks, card stats, quiz log, activity & streak"
            onConfirm={() => {
              resetAll();
              toast.success("Smart Study state wiped clean");
            }}
            danger
          />
        </CardContent>
      </Card>

      {/* about */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[15px]">
            <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            About this app
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-[12px] leading-relaxed text-muted-foreground">
          <p>
            <span className="font-bold text-foreground">The Smart Study app</span> is a hidden, fully
            standalone application living inside your GATE ES 2027 prep app. It opens only via the{" "}
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">SMART STUDY</span>{" "}
            button in the main header (the URL key stays <code className="font-mono text-[10.5px]">/?app=ratta</code>) and it never
            touches the main app — separate shell, separate navigation, separate storage.
          </p>
          <p>
            It exists because the rote-only route caps at 40–46/100 —
            below the ES cutoff band. This app quantifies that ceiling, gives you the full
            memorize-list, the difficulty × importance matrix, and the drills (flashcards + blanks
            quiz) that push capture from 60% to 85% with the +8–10 formula-plug fix.
          </p>
          <Separator />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px]">
            <Badge variant="outline" className="gap-1 text-[9.5px]">
              <Brain className="h-3 w-3" /> v2 · full app
            </Badge>
            <span>{RATTA_TOTALS.syllabusItems} syllabus items</span>
            <span>{RATTA_TOTALS.matrixItems} matrix topics</span>
            <span>{RATTA_CARD_TOTALS.cards} recall cards</span>
            <span>5 phases · 60 days</span>
          </div>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={onExit}>
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to the main app
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}

function DataStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3 text-center">
      <div className="text-[9.5px] font-black uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-lg font-black leading-tight">{value}</div>
    </div>
  );
}

function ResetRow({
  title,
  desc,
  onConfirm,
  danger,
}: {
  title: string;
  desc: string;
  onConfirm: () => void;
  danger?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border/70 px-3 py-2.5">
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 text-[12.5px] font-semibold">
          {danger ? <Trash2 className="h-3.5 w-3.5 text-rose-500" /> : <Eraser className="h-3.5 w-3.5 text-muted-foreground" />}
          {title}
        </div>
        <div className="text-[10.5px] text-muted-foreground">{desc}</div>
      </div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            size="sm"
            variant={danger ? "destructive" : "outline"}
            className={cn("shrink-0", danger ? "gap-1.5" : "gap-1")}
          >
            Reset
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{danger ? "Wipe all Smart Study data?" : `${title}?`}</AlertDialogTitle>
            <AlertDialogDescription>
              {danger
                ? "Every tick, card stat, quiz round, activity day and the streak will be erased. This cannot be undone — export a backup first if you need one."
                : `${desc}. This cannot be undone.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className={danger ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : undefined}
              onClick={onConfirm}
            >
              {danger ? "Yes, wipe everything" : "Yes, reset"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
