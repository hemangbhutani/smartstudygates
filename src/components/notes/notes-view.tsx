"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  getTopic,
  getTopicMeta,
  getTopicsByModule,
  getModule,
  subjects,
} from "@/lib/data";
import { NotesContent } from "@/components/notes/notes-content";
import { ReadingProgressBar, InPageTOC } from "@/components/notes/notes-toc";
import { ImportanceBadge } from "@/components/notes/importance-badge";
import { TopicNotesEditor } from "@/components/notes/topic-notes-editor";
import { EmbeddedPYQs } from "@/components/notes/embedded-pyqs";
import { LearningObjectivesBanner } from "@/components/notes/learning-objectives-banner";
import { ExamplesNYQBanner } from "@/components/notes/examples-nyq-banner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileQuestion,
  Lightbulb,
  Calculator,
  Printer,
  CheckCircle2,
  Circle,
  GraduationCap,
  PenLine,
  Youtube,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getPYQsByTopic } from "@/lib/data/extras";
import { getLecturesByTopic } from "@/lib/data/youtube-lectures";
import { downloadExcalidraw } from "@/lib/excalidraw-export";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function NotesView() {
  const subject = useNotesStore((s) => s.subject);
  const activeTopicId = useNotesStore((s) => s.activeTopicId);
  const activeModuleId = useNotesStore((s) => s.activeModuleId);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setActiveModule = useNotesStore((s) => s.setActiveModule);
  const toggleBookmark = useNotesStore((s) => s.toggleBookmark);
  const bookmarks = useNotesStore((s) => s.bookmarks);
  const readTopics = useNotesStore((s) => s.readTopics);
  const studiedTopics = useNotesStore((s) => s.studiedTopics);
  const toggleStudied = useNotesStore((s) => s.toggleStudied);
  const startTopicQuiz = useNotesStore((s) => s.startTopicQuiz);

  const currentSubject = subjects.find((s) => s.id === subject)!;

  // Module overview mode (no specific topic selected)
  if (!activeTopicId) {
    return (
      <ModuleOverview
        subjectId={subject}
        moduleId={activeModuleId}
        onPickTopic={(tid, mid) => setActiveTopic(tid, mid)}
        onPickModule={setActiveModule}
      />
    );
  }

  const topic = getTopic(activeTopicId);
  if (!topic) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-muted-foreground">
        Topic not found.
      </div>
    );
  }

  const meta = getTopicMeta(topic.id);
  const currentModule = getModule(topic.moduleId);
  const topicList = currentModule ? getTopicsByModule(currentModule.id) : [];
  const idx = topicList.findIndex((t) => t.id === topic.id);
  const prev = idx > 0 ? topicList[idx - 1] : null;
  const next = idx < topicList.length - 1 ? topicList[idx + 1] : null;
  const pyqs = getPYQsByTopic(topic.id);
  const bookmarked = bookmarks.includes(topic.id);
  const isRead = readTopics.includes(topic.id);
  const isStudied = studiedTopics.includes(topic.id);
  const relatedLectures = getLecturesByTopic(topic.id);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-0">
      <ReadingProgressBar containerSelector="main" />
      {/* Breadcrumb + actions */}
      <div className="flex flex-wrap items-center gap-2 px-1 pb-3">
        <Badge variant="outline" className="gap-1">
          <span className="font-semibold">{currentSubject.gateSection}</span>
          <span className="text-muted-foreground">{currentSubject.shortName}</span>
        </Badge>
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        {currentModule ? (
          <Badge variant="secondary" className="max-w-[260px] truncate">
            {currentModule.title}
          </Badge>
        ) : null}
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />

        <div className="ml-auto flex items-center gap-1">
          <Button
            variant={isStudied ? "default" : "outline"}
            size="sm"
            onClick={() => {
              toggleStudied(topic.id);
              toast.success(
                isStudied ? "Marked as not studied" : "Marked as studied ✓",
                {
                  description: isStudied
                    ? "Removed from studied list."
                    : "Added to studied topics (Done).",
                  duration: 1800,
                }
              );
            }}
            className={cn(
              "h-8 gap-1.5",
              isStudied && "bg-emerald-600 text-white hover:bg-emerald-700"
            )}
            title={isStudied ? "Mark as not studied" : "Mark as studied (Done)"}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span className="hidden sm:inline">
              {isStudied ? "Studied" : "Done"}
            </span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toggleBookmark(topic.id)}
            className={cn(
              "h-8 gap-1.5",
              bookmarked && "text-amber-600 hover:text-amber-700"
            )}
          >
            {bookmarked ? (
              <BookmarkCheck className="h-4 w-4" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">
              {bookmarked ? "Saved" : "Save"}
            </span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.print()}
            className="h-8 gap-1.5"
            title="Print or Save as PDF"
          >
            <Printer className="h-4 w-4" />
            <span className="hidden sm:inline">PDF</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              downloadExcalidraw(topic);
              toast.success("Excalidraw file downloaded", {
                description: `Import ${topic.slug}.excalidraw at excalidraw.com`,
                duration: 4000,
              });
            }}
            className="h-8 gap-1.5"
            title="Export as Excalidraw diagram"
          >
            <PenLine className="h-4 w-4" />
            <span className="hidden sm:inline">Excalidraw</span>
          </Button>
        </div>
      </div>

      {/* Title block */}
      <motion.div
        key={topic.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="border-b border-border pb-5"
      >
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {isRead ? (
            <Badge className="gap-1 bg-emerald-500 text-white hover:bg-emerald-600">
              <CheckCircle2 className="h-3 w-3" /> Read
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1">
              <Circle className="h-3 w-3" /> Unread
            </Badge>
          )}
          {meta ? (
            <Badge variant="outline" className="gap-1 font-normal">
              <Clock className="h-3 w-3" /> {meta.readingTime} min read
            </Badge>
          ) : null}
          <ImportanceBadge topicId={topic.id} variant="badge" />
        </div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
          {topic.title}
        </h1>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
          {topic.summary}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {topic.gateTags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-primary/8 text-[10.5px] font-medium text-primary"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </motion.div>

      {/* Main grid: content + sidebar */}
      <div className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="min-w-0">
          {/* Learning Objectives + PYQ Pattern banner (microbiology only) */}
          {topic.subjectId === "microbiology" ? (
            <LearningObjectivesBanner topicId={topic.id} />
          ) : null}

          {/* Worked Examples + Predicted NYQs (both subjects) */}
          <ExamplesNYQBanner topicId={topic.id} />

          <NotesContent blocks={topic.content} />

          {/* Embedded PYQs — full questions inline in the notes */}
          {pyqs.length > 0 ? (
            <EmbeddedPYQs pyqs={pyqs} />
          ) : (
            <div className="mt-8 rounded-lg border border-dashed border-border bg-muted/30 p-4 text-center">
              <FileQuestion className="mx-auto mb-1.5 h-6 w-6 text-muted-foreground/60" />
              <p className="text-[12px] font-semibold">No PYQs for this topic (2021-2026)</p>
              <p className="text-[11px] text-muted-foreground">
                This topic hasn&apos;t been directly asked in recent GATE ES papers.
                Focus on understanding the concepts — check related topics that may
                test this indirectly.
              </p>
            </div>
          )}

          {/* Prev / Next nav */}
          <div className="mt-8 flex items-stretch gap-3 border-t border-border pt-5">
            {prev ? (
              <button
                onClick={() => setActiveTopic(prev.id, prev.moduleId)}
                className="group flex flex-1 items-center gap-2 rounded-lg border border-border p-3 text-left transition-colors hover:border-primary/40 hover:bg-accent/50"
              >
                <ChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" />
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-wide text-muted-foreground">
                    Previous
                  </span>
                  <span className="block truncate text-[13px] font-semibold">
                    {prev.title}
                  </span>
                </span>
              </button>
            ) : (
              <div className="flex-1" />
            )}
            {next ? (
              <button
                onClick={() => setActiveTopic(next.id, next.moduleId)}
                className="group flex flex-1 items-center justify-end gap-2 rounded-lg border border-border p-3 text-right transition-colors hover:border-primary/40 hover:bg-accent/50"
              >
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-wide text-muted-foreground">
                    Next
                  </span>
                  <span className="block truncate text-[13px] font-semibold">
                    {next.title}
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" />
              </button>
            ) : (
              <div className="flex-1" />
            )}
          </div>

          {/* Mobile notes editor (right rail is hidden on mobile) */}
          <div className="mt-6 lg:hidden">
            <TopicNotesEditor topicId={topic.id} />
          </div>
        </article>

        {/* Right rail — sticky, non-scrollable with main, scrolls internally */}
        <aside className="hidden lg:block">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto scroll-pretty space-y-4 p-4">
            <TopicNotesEditor topicId={topic.id} />
            <InPageTOC blocks={topic.content} />
            {topic.formulas && topic.formulas.length > 0 ? (
              <RailCard
                title="Key Formulas"
                icon={<Calculator className="h-4 w-4" />}
                accent="emerald"
              >
                <ul className="space-y-2">
                  {topic.formulas.map((f, i) => (
                    <li
                      key={i}
                      className="rounded-md border border-border bg-muted/40 p-2"
                    >
                      <div className="text-[11px] font-semibold text-foreground">
                        {f.name}
                      </div>
                      <div className="font-mono text-[12px] text-primary">
                        {f.expression}
                      </div>
                      {f.description ? (
                        <div className="mt-0.5 text-[10px] text-muted-foreground">
                          {f.description}
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </RailCard>
            ) : null}

            {topic.quickPoints && topic.quickPoints.length > 0 ? (
              <RailCard
                title="Quick Revision"
                icon={<Lightbulb className="h-4 w-4" />}
                accent="amber"
              >
                <ul className="space-y-1.5 text-[12px] leading-relaxed text-foreground/85">
                  {topic.quickPoints.map((p, i) => (
                    <li key={i} className="flex gap-1.5">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </RailCard>
            ) : null}

            {pyqs.length > 0 ? (
              <RailCard
                title={`GATE PYQs (${pyqs.length})`}
                icon={<FileQuestion className="h-4 w-4" />}
                accent="rose"
              >
                <Accordion type="single" collapsible>
                  {pyqs.slice(0, 5).map((p) => (
                    <AccordionItem key={p.id} value={p.id} className="border-b-0">
                      <AccordionTrigger className="py-2 text-[12px] font-medium hover:no-underline">
                        <span className="flex items-center gap-1.5">
                          <Badge
                            variant="outline"
                            className="h-4 px-1 text-[9px] font-bold"
                          >
                            {p.year}
                          </Badge>
                          <span className="truncate">{p.questionNumber}</span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-[11.5px] leading-relaxed text-muted-foreground">
                        <div className="mb-1 line-clamp-3">{p.question}</div>
                        <div className="font-semibold text-emerald-600 dark:text-emerald-400">
                          Ans: {p.correctAnswer}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <button
                  onClick={() => startTopicQuiz(topic.id)}
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-md border border-rose-300/60 bg-rose-50 px-2 py-1.5 text-[11px] font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-800/40 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/50"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  Practice these {pyqs.length} PYQ
                  {pyqs.length !== 1 ? "s" : ""}
                </button>
              </RailCard>
            ) : null}

            {/* Related YouTube Lectures */}
            {relatedLectures.length > 0 ? (
              <RailCard
                title={`YouTube Lectures (${relatedLectures.length})`}
                icon={<Youtube className="h-4 w-4" />}
                accent="rose"
              >
                <ul className="space-y-1.5">
                  {relatedLectures.map((lec) => (
                    <li key={lec.videoId}>
                      <a
                        href={lec.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 rounded-md p-1.5 text-left transition-colors hover:bg-accent/40"
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${lec.videoId}/default.jpg`}
                          alt=""
                          className="h-8 w-12 shrink-0 rounded object-cover"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[11px] font-medium leading-tight">
                            {lec.title}
                          </div>
                          <div className="text-[9px] text-muted-foreground">
                            Lecture {lec.lectureNum} · click to watch
                          </div>
                        </div>
                        <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground group-hover:text-rose-500" />
                      </a>
                    </li>
                  ))}
                </ul>
              </RailCard>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}

function RailCard({
  title,
  icon,
  accent,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  accent: "emerald" | "amber" | "rose";
  children: React.ReactNode;
}) {
  const accentMap = {
    emerald: "border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20",
    amber: "border-amber-500/30 bg-amber-50/40 dark:bg-amber-950/20",
    rose: "border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20",
  } as const;
  const iconMap = {
    emerald: "text-emerald-600 dark:text-emerald-400",
    amber: "text-amber-600 dark:text-amber-400",
    rose: "text-rose-600 dark:text-rose-400",
  } as const;
  return (
    <div className={cn("rounded-xl border p-3.5", accentMap[accent])}>
      <div className="mb-2.5 flex items-center gap-1.5">
        <span className={iconMap[accent]}>{icon}</span>
        <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function ModuleOverview({
  subjectId,
  moduleId,
  onPickTopic,
  onPickModule,
}: {
  subjectId: "chemistry" | "microbiology";
  moduleId: string | null;
  onPickTopic: (topicId: string, moduleId: string) => void;
  onPickModule: (moduleId: string) => void;
}) {
  const currentSubject = subjects.find((s) => s.id === subjectId)!;
  // Get all modules for this subject
  const subjectModules = subjects
    .find((s) => s.id === subjectId)!
    .moduleIds.map((mid) => getModule(mid)!)
    .filter(Boolean);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="border-b border-border pb-5">
        <Badge variant="outline" className="mb-2 gap-1">
          <span className="font-semibold">{currentSubject.gateSection}</span>
          <span className="text-muted-foreground">
            {currentSubject.shortName}
          </span>
        </Badge>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {currentSubject.name}
        </h1>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
          {currentSubject.description}. Select a module to explore detailed
          chapter-wise notes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-2">
        {subjectModules.map((mod) => {
          const topics = getTopicsByModule(mod.id);
          const isFocused = moduleId === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => onPickModule(mod.id)}
              className={cn(
                "group flex flex-col rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5",
                isFocused
                  ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                  : "border-border bg-card hover:border-primary/40 hover:shadow-md"
              )}
            >
              <div className="mb-2 flex items-center justify-between">
                <Badge variant="secondary" className="text-[10px]">
                  Module {mod.order}
                </Badge>
                <span className="text-[10px] tabular-nums text-muted-foreground">
                  {topics.length} topics
                </span>
              </div>
              <h3 className="text-base font-bold leading-tight group-hover:text-primary">
                {mod.title}
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                {mod.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {topics.slice(0, 4).map((t) => (
                  <Badge
                    key={t.id}
                    variant="outline"
                    className="max-w-[140px] truncate text-[10px] font-normal"
                  >
                    {t.title}
                  </Badge>
                ))}
                {topics.length > 4 ? (
                  <Badge variant="outline" className="text-[10px]">
                    +{topics.length - 4} more
                  </Badge>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {moduleId ? (
        <TopicListForModule
          moduleId={moduleId}
          onPick={onPickTopic}
        />
      ) : null}
    </div>
  );
}

function TopicListForModule({
  moduleId,
  onPick,
}: {
  moduleId: string;
  onPick: (topicId: string, moduleId: string) => void;
}) {
  const mod = getModule(moduleId);
  if (!mod) return null;
  const topics = getTopicsByModule(moduleId);
  return (
    <div className="border-t border-border py-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold">
          {mod.title}{" "}
          <span className="text-sm font-normal text-muted-foreground">
            — {topics.length} topics
          </span>
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {topics.map((t, i) => (
          <button
            key={t.id}
            onClick={() => onPick(t.id, mod.id)}
            className="group flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-left transition-all hover:border-primary/40 hover:bg-accent/40"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[12px] font-bold text-primary">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">
                {t.title}
              </span>
              <span className="block truncate text-[11px] text-muted-foreground">
                {t.summary}
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
          </button>
        ))}
      </div>
    </div>
  );
}