"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  getTopic,
  getTopicMeta,
  getModule,
  subjects,
  getTopicsByModule,
} from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bookmark,
  BookmarkX,
  Trash2,
  ArrowRight,
  Clock,
  CheckCircle2,
  Circle,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export function BookmarksView() {
  const subject = useNotesStore((s) => s.subject);
  const setSubject = useNotesStore((s) => s.setSubject);
  const bookmarks = useNotesStore((s) => s.bookmarks);
  const toggleBookmark = useNotesStore((s) => s.toggleBookmark);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const readTopics = useNotesStore((s) => s.readTopics);
  const [filter, setFilter] = React.useState<"all" | "read" | "unread">("all");

  // Build bookmarked topics list (across both subjects so user sees everything saved)
  const allBookmarked = bookmarks
    .map((id) => {
      const topic = getTopic(id);
      const meta = getTopicMeta(id);
      if (!topic || !meta) return null;
      const mod = getModule(topic.moduleId);
      const subj = subjects.find((s) => s.id === meta.subjectId)!;
      return { topic, meta, mod, subj };
    })
    .filter(Boolean) as {
    topic: NonNullable<ReturnType<typeof getTopic>>;
    meta: NonNullable<ReturnType<typeof getTopicMeta>>;
    mod: NonNullable<ReturnType<typeof getModule>>;
    subj: (typeof subjects)[number];
  }[];

  const filtered = allBookmarked.filter((item) => {
    const isRead = readTopics.includes(item.topic.id);
    if (filter === "read") return isRead;
    if (filter === "unread") return !isRead;
    return true;
  });

  // Group by subject
  const bySubject = filtered.reduce<
    Record<string, typeof filtered>
  >((acc, item) => {
    (acc[item.subj.id] ||= []).push(item);
    return acc;
  }, {});

  const clearAll = () => {
    bookmarks.forEach((id) => toggleBookmark(id));
    toast.success("All bookmarks cleared");
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <Bookmark className="h-5 w-5 fill-amber-400 text-amber-500" />
          <h1 className="text-2xl font-extrabold tracking-tight">
            Saved Bookmarks
          </h1>
          <Badge variant="secondary" className="text-[10px]">
            {allBookmarked.length} saved
          </Badge>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Topics you bookmarked for revision. Available across both subjects —
          switch course anytime.
        </p>
      </div>

      {/* Filters */}
      <div className="sticky top-14 z-10 -mx-2 mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-background/85 px-3 py-2 backdrop-blur-md">
        <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
          <Filter className="h-3.5 w-3.5" /> Filter:
        </span>
        <Select value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
          <SelectTrigger className="h-8 w-[130px] text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All ({allBookmarked.length})</SelectItem>
            <SelectItem value="read">
              Read ({allBookmarked.filter((b) => readTopics.includes(b.topic.id)).length})
            </SelectItem>
            <SelectItem value="unread">
              Unread ({allBookmarked.filter((b) => !readTopics.includes(b.topic.id)).length})
            </SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto flex items-center gap-1">
          <Select
            value={subject}
            onValueChange={(v) => setSubject(v as "chemistry" | "microbiology")}
          >
            <SelectTrigger className="h-8 w-[160px] text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {allBookmarked.length > 0 ? (
            <Button
              variant="outline"
              size="sm"
              onClick={clearAll}
              className="h-8 gap-1.5 text-xs text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/40"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear all
            </Button>
          ) : null}
        </div>
      </div>

      {/* Empty state */}
      {allBookmarked.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-border bg-muted/30 p-10 text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/40">
            <BookmarkX className="h-7 w-7 text-amber-500" />
          </div>
          <p className="text-sm font-semibold">No bookmarks yet</p>
          <p className="mt-1 max-w-sm text-xs text-muted-foreground">
            Bookmark topics while reading to build your personal revision list.
            Click the bookmark icon on any topic page.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => useNotesStore.getState().setView("notes")}
            className="mt-3 h-8 gap-1.5 text-xs"
          >
            Browse notes <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
          No bookmarks match the current filter.
        </div>
      ) : (
        <div className="mt-4 space-y-6">
          {Object.entries(bySubject).map(([subjId, items]) => {
            const subj = subjects.find((s) => s.id === subjId)!;
            return (
              <section key={subjId}>
                <div className="mb-2 flex items-center gap-2">
                  <Badge className="gap-1 bg-primary/15 text-primary">
                    {subj.gateSection}
                  </Badge>
                  <h2 className="text-base font-bold">{subj.name}</h2>
                  <span className="text-[11px] tabular-nums text-muted-foreground">
                    {items.length} saved
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {items.map(({ topic, meta, mod }) => {
                    const isRead = readTopics.includes(topic.id);
                    return (
                      <div
                        key={topic.id}
                        className="group flex items-start gap-2.5 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/40 hover:bg-accent/40"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
                          <Bookmark className="h-4 w-4 fill-amber-400" />
                        </span>
                        <button
                          onClick={() => setActiveTopic(topic.id, mod.id)}
                          className="min-w-0 flex-1 text-left"
                        >
                          <div className="truncate text-[13px] font-semibold">
                            {topic.title}
                          </div>
                          <div className="truncate text-[10.5px] text-muted-foreground">
                            {mod.title}
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-[10px]">
                            <span className="flex items-center gap-0.5 text-muted-foreground">
                              <Clock className="h-2.5 w-2.5" />
                              {meta.readingTime}m
                            </span>
                            {isRead ? (
                              <span className="flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="h-2.5 w-2.5" /> Read
                              </span>
                            ) : (
                              <span className="flex items-center gap-0.5 text-muted-foreground">
                                <Circle className="h-2.5 w-2.5" /> Unread
                              </span>
                            )}
                          </div>
                        </button>
                        <button
                          onClick={() => {
                            toggleBookmark(topic.id);
                            toast.success("Bookmark removed");
                          }}
                          className="shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-rose-500 group-hover:opacity-100"
                          aria-label="Remove bookmark"
                        >
                          <BookmarkX className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
