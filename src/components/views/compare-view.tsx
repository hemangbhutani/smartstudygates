"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { allTopics, subjects, getModule } from "@/lib/data";
import { getTopicAnalysis } from "@/lib/data/analysis";
import { getPYQsByTopic } from "@/lib/data/extras";
import { NotesContent } from "@/components/notes/notes-content";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Columns2, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function CompareView() {
  const subject = useNotesStore((s) => s.subject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);

  const subjectTopics = allTopics.filter((t) => t.subjectId === subject);
  const [leftId, setLeftId] = React.useState<string>(subjectTopics[0]?.id || "");
  const [rightId, setRightId] = React.useState<string>(
    subjectTopics[1]?.id || subjectTopics[0]?.id || ""
  );

  React.useEffect(() => {
    if (subjectTopics.length > 0 && !subjectTopics.find((t) => t.id === leftId)) {
      setLeftId(subjectTopics[0].id);
    }
    if (subjectTopics.length > 1 && !subjectTopics.find((t) => t.id === rightId)) {
      setRightId(subjectTopics[1].id);
    }
  }, [subject]);

  const leftTopic = allTopics.find((t) => t.id === leftId);
  const rightTopic = allTopics.find((t) => t.id === rightId);

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
            <Columns2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Topic Comparison</h1>
            <p className="text-[13px] text-muted-foreground">
              Compare two topics side-by-side — notes, formulas, PYQs, and priority
            </p>
          </div>
        </div>
      </div>

      {/* Selectors */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TopicSelector
          label="Topic A"
          topics={subjectTopics}
          value={leftId}
          onChange={setLeftId}
          accent="emerald"
        />
        <TopicSelector
          label="Topic B"
          topics={subjectTopics}
          value={rightId}
          onChange={setRightId}
          accent="teal"
        />
      </div>

      {/* Comparison grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {leftTopic ? (
          <CompareColumn
            topic={leftTopic}
            onOpen={() => setActiveTopic(leftTopic.id, leftTopic.moduleId)}
          />
        ) : null}
        {rightTopic ? (
          <CompareColumn
            topic={rightTopic}
            onOpen={() => setActiveTopic(rightTopic.id, rightTopic.moduleId)}
          />
        ) : null}
      </div>
    </div>
  );
}

function TopicSelector({
  label,
  topics,
  value,
  onChange,
  accent,
}: {
  label: string;
  topics: typeof allTopics;
  value: string;
  onChange: (v: string) => void;
  accent: "emerald" | "teal";
}) {
  const accentMap = {
    emerald: "text-emerald-600 dark:text-emerald-400",
    teal: "text-teal-600 dark:text-teal-400",
  };
  return (
    <div>
      <label className={cn("mb-1.5 block text-xs font-bold uppercase tracking-wide", accentMap[accent])}>
        {label}
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-10 w-full text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {topics.map((t) => {
            const mod = getModule(t.moduleId);
            return (
              <SelectItem key={t.id} value={t.id}>
                M{mod?.order}. {t.title}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}

function CompareColumn({
  topic,
  onOpen,
}: {
  topic: typeof allTopics[number];
  onOpen: () => void;
}) {
  const analysis = getTopicAnalysis(topic.id);
  const pyqs = getPYQsByTopic(topic.id);
  const mod = getModule(topic.moduleId);

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="border-b border-border bg-muted/30 p-3">
        <button
          onClick={onOpen}
          className="group flex w-full items-center gap-2 text-left"
        >
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-bold leading-tight">
              {topic.title}
            </h2>
            <p className="truncate text-[10px] text-muted-foreground">
              M{mod?.order}. {mod?.title} · {topic.readingTime} min
            </p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
        </button>
        <div className="mt-2 flex flex-wrap gap-1">
          {analysis ? (
            <>
              <Badge
                className={cn(
                  "h-5 text-[9px] font-bold",
                  analysis.weightage === "high"
                    ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                    : analysis.weightage === "medium"
                    ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                    : "bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300"
                )}
              >
                {analysis.weightage === "high" ? "🔥" : analysis.weightage === "medium" ? "⚡" : "📘"}{" "}
                {analysis.pyqCount} PYQs
              </Badge>
              {analysis.isFundamental ? (
                <Badge className="h-5 bg-emerald-100 text-[9px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                  FUNDAMENTAL
                </Badge>
              ) : null}
            </>
          ) : null}
        </div>
      </div>

      {/* Content */}
      <div className="max-h-[600px] overflow-y-auto scroll-pretty p-4">
        <NotesContent blocks={topic.content} />
      </div>

      {/* Footer: formulas + PYQs count */}
      <div className="border-t border-border bg-muted/20 p-3">
        {topic.formulas && topic.formulas.length > 0 ? (
          <div className="mb-2">
            <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              Key Formulas ({topic.formulas.length})
            </div>
            <div className="space-y-1">
              {topic.formulas.slice(0, 5).map((f, i) => (
                <div key={i} className="rounded-md border border-border bg-card p-1.5">
                  <span className="text-[11px] font-semibold text-foreground">{f.name}: </span>
                  <span className="font-mono text-[11px] text-primary">{f.expression}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>
            {pyqs.length} PYQ{pyqs.length !== 1 ? "s" : ""} · {topic.content.length} blocks
          </span>
          <button
            onClick={onOpen}
            className="font-medium text-primary hover:underline"
          >
            Open full →
          </button>
        </div>
      </div>
    </Card>
  );
}
