"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import {
  youtubeLectures,
  getLecturesBySubject,
  totalLectures,
  chemistryLectures,
  microbiologyLectures,
  type YouTubeLecture,
} from "@/lib/data/youtube-lectures";
import { subjects, getModule, getTopicMeta, getTopic } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  PlayCircle,
  Youtube,
  ExternalLink,
  ChevronRight,
  BookOpen,
  GraduationCap,
  Video,
  Clock,
  FileText,
  Search,
  X,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function LecturesView() {
  const subject = useNotesStore((s) => s.subject);
  const setSubject = useNotesStore((s) => s.setSubject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const watchedLectures = useNotesStore((s) => s.watchedLectures);
  const toggleWatchedLecture = useNotesStore((s) => s.toggleWatchedLecture);
  const [filter, setFilter] = React.useState<"all" | "mapped" | "unmapped" | "watched" | "unwatched">(
    "all"
  );
  const [courseFilter, setCourseFilter] = React.useState<"all" | "primary" | "applied">("all");
  const [transcriptLecture, setTranscriptLecture] = React.useState<YouTubeLecture | null>(null);
  const [transcriptText, setTranscriptText] = React.useState<string>("");
  const [transcriptLoading, setTranscriptLoading] = React.useState(false);
  const [transcriptSearch, setTranscriptSearch] = React.useState("");

  const openTranscript = React.useCallback(async (lecture: YouTubeLecture) => {
    setTranscriptLecture(lecture);
    setTranscriptText("");
    setTranscriptLoading(true);
    setTranscriptSearch("");
    try {
      const res = await fetch(`/transcripts/${lecture.videoId}.txt`);
      if (res.ok) {
        const text = await res.text();
        setTranscriptText(text);
      } else {
        setTranscriptText("Transcript not available.");
      }
    } catch {
      setTranscriptText("Failed to load transcript.");
    } finally {
      setTranscriptLoading(false);
    }
  }, []);

  // Highlight search matches in transcript
  const highlightedTranscript = React.useMemo(() => {
    if (!transcriptSearch || !transcriptText) return transcriptText;
    const q = transcriptSearch.toLowerCase();
    const sentences = transcriptText.split(/(?<=[.!?])\s+/);
    return sentences
      .filter((s) => s.toLowerCase().includes(q))
      .join(" ");
  }, [transcriptText, transcriptSearch]);

  const lectures = React.useMemo(
    () => getLecturesBySubject(subject),
    [subject]
  );

  const filtered = React.useMemo(() => {
    let list = lectures;
    if (courseFilter === "primary") list = list.filter((l) => l.courseTag !== "applied");
    if (courseFilter === "applied") list = list.filter((l) => l.courseTag === "applied");
    if (filter === "mapped") list = list.filter((l) => l.topicId);
    if (filter === "unmapped") list = list.filter((l) => !l.topicId);
    if (filter === "watched") list = list.filter((l) => watchedLectures.includes(l.videoId));
    if (filter === "unwatched") list = list.filter((l) => !watchedLectures.includes(l.videoId));
    return list;
  }, [lectures, filter, courseFilter, watchedLectures]);

  // Group by topic area (based on lecture ranges) — uses NPTEL Week for Applied course
  const groups = React.useMemo(() => {
    const out: { label: string; lectures: YouTubeLecture[] }[] = [];
    let current: { label: string; lectures: YouTubeLecture[] } | null = null;
    for (const lec of filtered) {
      // Use NPTEL Week grouping for Applied course, fallback to getGroupLabel for primary
      const label = lec.courseTag === "applied" && lec.week
        ? `📅 Week ${lec.week}: ${lec.weekTitle || "Applied-MB"}`
        : getGroupLabel(lec.lectureNum, subject);
      if (!current || current.label !== label) {
        current = { label, lectures: [] };
        out.push(current);
      }
      current.lectures.push(lec);
    }
    return out;
  }, [filtered, subject]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-sm">
            <Youtube className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight">
              YouTube Lectures
            </h1>
            <p className="text-[13px] text-muted-foreground">
              {totalLectures} lectures mapped to your GATE ES 2027 syllabus —
              watch the video, then read the corresponding notes
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <LectureStat
          icon={<Video className="h-4 w-4" />}
          label="Total Lectures"
          value={totalLectures}
          accent="red"
        />
        <LectureStat
          icon={<CheckCircle2 className="h-4 w-4" />}
          label="Watched"
          value={lectures.filter((l) => watchedLectures.includes(l.videoId)).length}
          sub={`of ${lectures.length}`}
          accent="emerald"
        />
        <LectureStat
          icon={<GraduationCap className="h-4 w-4" />}
          label="Env Microbiology"
          value={microbiologyLectures}
          accent="teal"
        />
        <LectureStat
          icon={<ChevronRight className="h-4 w-4" />}
          label="Mapped to Topics"
          value={lectures.filter((l) => l.topicId).length}
          accent="violet"
        />
      </div>

      {/* Watched progress bar */}
      {lectures.length > 0 ? (
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-muted-foreground">
              Lecture Progress
            </span>
            <span className="tabular-nums font-bold text-foreground">
              {lectures.filter((l) => watchedLectures.includes(l.videoId)).length}/{lectures.length}{" "}
              ({Math.round(
                (lectures.filter((l) => watchedLectures.includes(l.videoId)).length /
                  lectures.length) *
                  100
              )}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
              style={{
                width: `${Math.round(
                  (lectures.filter((l) => watchedLectures.includes(l.videoId)).length /
                    lectures.length) *
                    100
                )}%`,
              }}
            />
          </div>
        </div>
      ) : null}

      {/* Subject switcher */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {subjects.map((s) => {
          const active = subject === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setSubject(s.id)}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-3 py-2 text-left transition-all",
                active
                  ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                  : "border-border hover:border-primary/40"
              )}
            >
              <span className="text-sm font-bold">{s.shortName}</span>
              <Badge variant="secondary" className="text-[10px]">
                {s.id === "chemistry"
                  ? chemistryLectures
                  : microbiologyLectures}{" "}
                lectures
              </Badge>
            </button>
          );
        })}
        <div className="ml-auto flex flex-wrap gap-1.5">
          <button
            onClick={() => setCourseFilter("all")}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
              courseFilter === "all"
                ? "border-violet-500 bg-violet-500 text-white"
                : "border-border hover:bg-accent"
            )}
          >
            Both courses
          </button>
          <button
            onClick={() => setCourseFilter("primary")}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
              courseFilter === "primary"
                ? "border-red-500 bg-red-500 text-white"
                : "border-border hover:bg-accent"
            )}
            title="Environmental Chemistry & Microbiology (original NPTEL course)"
          >
            🎓 Primary
          </button>
          <button
            onClick={() => setCourseFilter("applied")}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
              courseFilter === "applied"
                ? "border-violet-500 bg-violet-500 text-white"
                : "border-border hover:bg-accent"
            )}
            title="Applied Environmental Microbiology (new NPTEL course — IIT Roorkee)"
          >
            📘 Applied-MB
          </button>
          <span className="mx-1 hidden h-5 w-px bg-border sm:block" />
          {(["all", "unwatched", "watched", "mapped", "unmapped"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors capitalize",
                filter === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:bg-accent"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Lecture groups */}
      <div className="mt-4 space-y-4">
        {groups.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: gi * 0.05 }}
          >
            <div className="mb-2 flex items-center gap-2">
              <h2 className="text-sm font-bold">{group.label}</h2>
              <Badge variant="outline" className="text-[9px]">
                {group.lectures.length} lectures
              </Badge>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {group.lectures.map((lec) => (
                <LectureCard
                  key={lec.videoId}
                  lecture={lec}
                  onOpenNotes={() => {
                    if (lec.topicId) {
                      setActiveTopic(lec.topicId, lec.moduleId || undefined);
                    } else {
                      toast.info("This lecture covers content not mapped to a specific topic", {
                        description: "Browse the notes to find related content.",
                      });
                    }
                  }}
                  onOpenTranscript={() => openTranscript(lec)}
                  isWatched={watchedLectures.includes(lec.videoId)}
                  onToggleWatched={() => toggleWatchedLecture(lec.videoId)}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer note */}
      <div className="mt-6 rounded-xl border border-border bg-muted/30 p-3 text-[11px] text-muted-foreground">
        <p className="flex items-start gap-1.5">
          <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            <strong>{totalLectures} lectures</strong> across two NPTEL courses:
            <span className="font-semibold text-rose-700 dark:text-rose-400"> Environmental Chemistry &amp; Microbiology</span> ({lectures.filter((l) => l.courseTag !== "applied").length} videos) and
            <span className="font-semibold text-violet-700 dark:text-violet-400"> Applied Environmental Microbiology</span> ({lectures.filter((l) => l.courseTag === "applied").length} videos — IIT Roorkee).
            Use the course filter buttons above to focus on one. Click any lecture to watch on YouTube, or &ldquo;Open Notes&rdquo; for the corresponding topic.
          </span>
        </p>
      </div>

      {/* Transcript Viewer Dialog */}
      <Dialog open={!!transcriptLecture} onOpenChange={(open) => !open && setTranscriptLecture(null)}>
        <DialogContent className="max-h-[85vh] max-w-3xl overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-violet-500 shrink-0" />
              <span className="truncate">
                {transcriptLecture?.title}
              </span>
            </DialogTitle>
          </DialogHeader>
          {/* Search bar */}
          <div className="relative shrink-0">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={transcriptSearch}
              onChange={(e) => setTranscriptSearch(e.target.value)}
              placeholder="Search within transcript..."
              className="h-9 pl-8 pr-8"
            />
            {transcriptSearch ? (
              <button
                onClick={() => setTranscriptSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
          {/* Transcript content */}
          <div className="flex-1 overflow-y-auto scroll-pretty rounded-lg border border-border bg-muted/30 p-4">
            {transcriptLoading ? (
              <div className="flex items-center justify-center gap-2 py-12 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="text-sm">Loading transcript...</span>
              </div>
            ) : transcriptSearch ? (
              <div>
                <p className="mb-2 text-[11px] font-semibold text-muted-foreground">
                  Showing sentences matching &ldquo;{transcriptSearch}&rdquo;:
                </p>
                <p className="text-[13px] leading-relaxed text-foreground/90">
                  {highlightedTranscript || "No matches found."}
                </p>
              </div>
            ) : (
              <p className="text-[13px] leading-relaxed text-foreground/90 whitespace-pre-wrap">
                {transcriptText}
              </p>
            )}
          </div>
          {/* Footer */}
          <div className="flex items-center justify-between shrink-0 border-t border-border pt-2">
            <span className="text-[11px] text-muted-foreground">
              {transcriptText ? `${transcriptText.length.toLocaleString()} characters` : ""}
            </span>
            {transcriptLecture ? (
              <a
                href={transcriptLecture.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-md bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-red-700"
              >
                <Youtube className="h-3 w-3" /> Watch on YouTube
              </a>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function getGroupLabel(lectNum: number, subject: string): string {
  // NPTEL Course 2: Applied Environmental Microbiology (lectNum 101-160)
  if (lectNum >= 100) {
    const n = lectNum - 100;
    if (n <= 4) return "📚 Applied-MB · Intro & Microscopy";
    if (n <= 7) return "🧬 Applied-MB · Central Dogma & Growth Models";
    if (n <= 12) return "⚡ Applied-MB · Bioenergetics & Metabolism";
    if (n <= 17) return "🌍 Applied-MB · Microbial Diversity & Ecology";
    if (n <= 20) return "💧 Applied-MB · Water-Borne Diseases & Cycles";
    if (n <= 27) return "🧫 Applied-MB · Genomics, Genetics & Symbiosis";
    if (n <= 32) return "🦠 Applied-MB · Viruses & Microbial Methods";
    if (n <= 35) return "♻️ Applied-MB · Bioremediation";
    if (n <= 40) return "🏗️ Applied-MB · Wastewater & Exposomes";
    if (n <= 45) return "🚰 Applied-MB · Drinking Water Microbiology";
    if (n <= 48) return "🗑️ Applied-MB · Solid Waste & Landfills";
    if (n <= 52) return "💊 Applied-MB · AMR & Epidemiology";
    if (n <= 55) return "🔬 Applied-MB · Biosensors";
    if (n <= 60) return "💻 Applied-MB · Bioinformatics & Data Analysis";
    return "Applied-MB · Other";
  }
  if (subject === "chemistry") {
    if (lectNum === 0) return "Introduction";
    if (lectNum <= 5) return "Acids, Bases & Salts";
    if (lectNum <= 10) return "Chemical Equilibrium";
    if (lectNum <= 20) return "Chemical Kinetics";
    if (lectNum <= 22) return "Nitrogen Chemistry";
    if (lectNum <= 25) return "Chlorine Chemistry & Disinfection";
    if (lectNum <= 30) return "Radioactivity";
    return "Other";
  } else {
    if (lectNum <= 32) return "Introduction to Microorganisms";
    if (lectNum <= 35) return "Overview of Microbial Life";
    if (lectNum <= 37) return "Cell Chemistry";
    if (lectNum <= 41) return "Cell Biology";
    if (lectNum <= 43) return "Microscopy";
    if (lectNum <= 46) return "Microbial Metabolism";
    if (lectNum <= 48) return "Xenobiotics";
    if (lectNum <= 51) return "Microbial Growth";
    if (lectNum <= 53) return "Microbial Growth & Control";
    if (lectNum <= 55) return "Pathogens & Diseases";
    if (lectNum <= 63) return "Metabolic Diversity & Biogeochemical Cycles";
    return "Other";
  }
}

function LectureCard({
  lecture,
  onOpenNotes,
  onOpenTranscript,
  isWatched,
  onToggleWatched,
}: {
  lecture: YouTubeLecture;
  onOpenNotes: () => void;
  onOpenTranscript: () => void;
  isWatched: boolean;
  onToggleWatched: () => void;
}) {
  const topicMeta = lecture.topicId ? getTopicMeta(lecture.topicId) : null;
  const topic = lecture.topicId ? getTopic(lecture.topicId) : null;
  const mod = lecture.moduleId ? getModule(lecture.moduleId) : null;

  return (
    <Card className={cn("group relative overflow-hidden p-0 transition-opacity", isWatched && "opacity-60")}>
      {/* Watched badge overlay */}
      {isWatched ? (
        <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-bold text-white shadow-sm">
          <CheckCircle2 className="h-3 w-3" /> Done
        </div>
      ) : null}
      {/* Thumbnail / play button */}
      <a
        href={lecture.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-video overflow-hidden bg-muted"
      >
        <img
          src={`https://i.ytimg.com/vi/${lecture.videoId}/mqdefault.jpg`}
          alt={lecture.title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
          <PlayCircle className="h-12 w-12 text-white drop-shadow-lg" />
        </div>
        <div className="absolute left-2 top-2 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-bold text-white">
          {lecture.lectureNum === 0
            ? "INTRO"
            : lecture.lectureNum >= 100
            ? `APPLIED L${lecture.lectureNum - 100}`
            : `LECT ${lecture.lectureNum}`}
        </div>
        {lecture.courseTag === "applied" ? (
          <div className="absolute right-2 top-2 rounded bg-violet-600/95 px-1.5 py-0.5 text-[8px] font-bold text-white shadow-sm">
            APPLIED-MB{lecture.week ? ` · W${lecture.week}` : ''}
          </div>
        ) : null}
      </a>

      {/* Content */}
      <div className="p-2.5">
        <h3 className="text-[12.5px] font-semibold leading-tight">
          {lecture.courseTag === "applied"
            ? lecture.description || lecture.title
            : lecture.title.replace(/^(Lecture|lecture)\s*\d+\s*:\s*/, "")}
        </h3>
        {lecture.courseTag === "applied" ? (
          <div className="mt-1 flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide text-violet-700 dark:text-violet-400">
            <Video className="h-2.5 w-2.5" />
            NPTEL · Applied Environmental Microbiology
            {lecture.week ? (
              <span className="ml-1 rounded bg-violet-100 px-1 py-0.5 text-[8px] font-bold text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
                WEEK {lecture.week}
              </span>
            ) : null}
          </div>
        ) : null}
        {topicMeta ? (
          <button
            onClick={onOpenNotes}
            className="mt-1.5 flex items-center gap-1 text-[10px] text-primary hover:underline"
          >
            <BookOpen className="h-3 w-3" />
            {topicMeta.title}
          </button>
        ) : mod ? (
          <span className="mt-1.5 flex items-center gap-1 text-[10px] text-muted-foreground">
            <BookOpen className="h-3 w-3" />
            {mod.title} (general)
          </span>
        ) : null}

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <a
            href={lecture.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 rounded-md bg-red-600 px-2 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-red-700"
          >
            <Youtube className="h-3 w-3" /> Watch
          </a>
          <button
            onClick={onOpenTranscript}
            className="flex items-center gap-1 rounded-md border border-violet-300 bg-violet-50 px-2 py-1 text-[10px] font-medium text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-800/40 dark:bg-violet-950/30 dark:text-violet-300"
          >
            <FileText className="h-3 w-3" /> Transcript
          </button>
          {lecture.topicId ? (
            <button
              onClick={onOpenNotes}
              className="flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] font-medium transition-colors hover:bg-accent"
            >
              <BookOpen className="h-3 w-3" /> Notes
            </button>
          ) : null}
          {/* Done button */}
          <button
            onClick={onToggleWatched}
            className={cn(
              "ml-auto flex items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-semibold transition-colors",
              isWatched
                ? "border-emerald-500 bg-emerald-500 text-white hover:bg-emerald-600"
                : "border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800/40 dark:text-emerald-300 dark:hover:bg-emerald-950/30"
            )}
            title={isWatched ? "Mark as not watched" : "Mark as watched/done"}
          >
            <CheckCircle2 className="h-3 w-3" />
            {isWatched ? "Done" : "Done"}
          </button>
        </div>
      </div>
    </Card>
  );
}

function LectureStat({
  icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  sub?: string;
  accent: "red" | "emerald" | "teal" | "violet";
}) {
  const accentMap = {
    red: "from-red-500 to-rose-600",
    emerald: "from-emerald-500 to-teal-600",
    teal: "from-teal-500 to-cyan-600",
    violet: "from-violet-500 to-fuchsia-600",
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div
        className={cn(
          "mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white",
          accentMap[accent]
        )}
      >
        {icon}
      </div>
      <div className="text-xl font-extrabold tabular-nums leading-none">
        {value}
      </div>
      <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      {sub ? (
        <div className="mt-0.5 text-[9px] text-muted-foreground">{sub}</div>
      ) : null}
    </div>
  );
}