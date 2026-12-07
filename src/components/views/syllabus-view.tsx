"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  subjects,
  getModulesBySubject,
  getTopicsByModule,
  getTopicMeta,
} from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, ListTree, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function SyllabusView() {
  const subject = useNotesStore((s) => s.subject);
  const readTopics = useNotesStore((s) => s.readTopics);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);

  const subj = subjects.find((s) => s.id === subject)!;
  const mods = getModulesBySubject(subject);
  const totalTopics = mods.reduce(
    (sum, m) => sum + getTopicsByModule(m.id).length,
    0
  );
  const totalRead = mods.reduce(
    (sum, m) =>
      sum +
      getTopicsByModule(m.id).filter((t) => readTopics.includes(t.id)).length,
    0
  );
  const pct = totalTopics ? Math.round((totalRead / totalTopics) * 100) : 0;

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <ListTree className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-extrabold tracking-tight">
            Syllabus Tracker
          </h1>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Official GATE ES 2027 syllabus — {subj.gateSection}: {subj.name}.
          Track your coverage topic-by-topic.
        </p>
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-muted-foreground">
              Overall coverage
            </span>
            <span className="tabular-nums font-bold text-foreground">
              {totalRead}/{totalTopics} ({pct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {mods.map((mod) => {
          const topics = getTopicsByModule(mod.id);
          const read = topics.filter((t) => readTopics.includes(t.id)).length;
          const mpct = topics.length
            ? Math.round((read / topics.length) * 100)
            : 0;
          return (
            <section
              key={mod.id}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="text-[10px]">
                  Module {mod.order}
                </Badge>
                <h2 className="flex-1 text-base font-bold">{mod.title}</h2>
                <span className="text-[11px] tabular-nums text-muted-foreground">
                  {read}/{topics.length} · {mpct}%
                </span>
              </div>
              <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                  style={{ width: `${mpct}%` }}
                />
              </div>
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {topics.map((t) => {
                  const isRead = readTopics.includes(t.id);
                  const meta = getTopicMeta(t.id);
                  return (
                    <li key={t.id}>
                      <button
                        onClick={() => setActiveTopic(t.id, mod.id)}
                        className={cn(
                          "flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left text-[12.5px] transition-colors hover:bg-accent/40",
                          isRead ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {isRead ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        ) : (
                          <Circle className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground/40" />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">
                            {t.title}
                          </span>
                          {meta ? (
                            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                              <Clock className="h-2.5 w-2.5" />
                              {meta.readingTime} min
                            </span>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-dashed border-border bg-muted/30 p-4 text-center text-[12px] text-muted-foreground">
        Syllabus mapped from the official GATE ES 2027 notification (IIT
        Madras). Topic order matches the syllabus document.
      </div>
    </div>
  );
}
