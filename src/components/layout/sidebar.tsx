"use client";

// ============================================================
// SIDEBAR — whole-GATE-ES navigator
// ------------------------------------------------------------
// STUDY NOW     master dashboard · today's session
// SYLLABUS      full tree: cluster → block → topic
//               (every one of the 100+ topics, all 9 sections,
//                not just the water cluster — nothing fixed)
// TOOLS         flashcards · formulas · short notes · flowcharts
// PRACTICE      practice lab · PYQ library · qbank · mocks
// PROGRESS      calendar streak · analytics · bookmarks
// ============================================================

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { useGateStore } from "@/store/gate-store";
import {
  CLUSTERS,
  CLUSTER_BLOCKS,
  BLOCK_TOPICS,
} from "@/lib/data/gate-es";
import { cn } from "@/lib/utils";
import { topicContent } from "@/lib/data/gate-es";
import {
  ChevronDown, ChevronRight, Search, X, CheckCircle2, Circle, PlayCircle,
  Layers, GraduationCap, CalendarCheck, LayoutDashboard, Route, Layers3,
  Calculator, StickyNote, Workflow, Dumbbell, Library, ClipboardCheck, NotebookPen,
  CalendarDays, Activity, Bookmark, Settings, Archive, Sparkles, FlaskConical, Radar,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

// ---------- tiny primitives ----------

function SectionLabel({ label, icon: Icon }: { label: string; icon: typeof LayoutDashboard }) {
  return (
    <div className="mt-3 flex items-center gap-1.5 px-1.5 py-1 first:mt-0">
      <Icon className="h-3 w-3 text-muted-foreground/60" />
      <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">{label}</span>
    </div>
  );
}

function NavItem({
  active, onClick, icon: Icon, label, sub, badge,
}: {
  active: boolean; onClick: () => void; icon: typeof LayoutDashboard;
  label: string; sub: string; badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-all min-h-9",
        active
          ? "border-primary bg-primary/10 shadow-sm"
          : "border-transparent bg-transparent hover:bg-accent"
      )}
    >
      <Icon className={cn("h-3.5 w-3.5 shrink-0", active ? "text-primary" : "text-muted-foreground")} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[11.5px] font-bold leading-tight">{label}</span>
        <span className="block truncate text-[9px] leading-tight text-muted-foreground">{sub}</span>
      </span>
      {badge ? (
        <Badge className="shrink-0 bg-primary text-[7px] font-black text-primary-foreground hover:bg-primary">{badge}</Badge>
      ) : null}
    </button>
  );
}

// ---------- main sidebar ----------

export function Sidebar() {
  const view = useNotesStore((s) => s.view);
  const setView = useNotesStore((s) => s.setView);
  const search = useNotesStore((s) => s.search);
  const setSearch = useNotesStore((s) => s.setSearch);
  const activeTopicId = useGateStore((s) => s.activeTopicId);
  const activeBlockId = useGateStore((s) => s.activeBlockId);
  const activeClusterId = useGateStore((s) => s.activeClusterId);
  const openTopic = useGateStore((s) => s.openTopic);
  const openBlock = useGateStore((s) => s.openBlock);
  const progressMap = useGateStore((s) => s.progress);

  // tree expand state
  const [openClusters, setOpenClusters] = React.useState<Set<string>>(new Set(["water"]));
  const [openBlocks, setOpenBlocks] = React.useState<Set<string>>(new Set(["s4-hyd"]));

  const activeTopicBlock = React.useMemo(() => {
    if (!activeTopicId) return null;
    for (const c of CLUSTERS) {
      for (const b of CLUSTER_BLOCKS(c.id)) {
        if (BLOCK_TOPICS(b.id).some((t) => t.id === activeTopicId)) return b;
      }
    }
    return null;
  }, [activeTopicId]);

  React.useEffect(() => {
    if (activeTopicBlock) {
      setOpenClusters((s) => new Set([...s, activeTopicBlock.cluster]));
      setOpenBlocks((s) => new Set([...s, activeTopicBlock.id]));
    }
  }, [activeTopicBlock]);

  const toggleCluster = (id: string) =>
    setOpenClusters((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
  const toggleBlock = (id: string) =>
    setOpenBlocks((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });

  const topicStatus = (id: string) => {
    const st = progressMap[id]?.stage ?? -1;
    return st >= 6 ? "done" : st >= 0 ? "active" : "todo";
  };

  return (
    <div className="flex h-full flex-col bg-sidebar">
      {/* ---- brand + search ---- */}
      <div className="border-b border-sidebar-border p-3">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12px] font-black leading-tight tracking-tight">GATE ES 2027</div>
            <div className="truncate text-[9.5px] leading-tight text-muted-foreground">whole-syllabus study system</div>
          </div>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search topics, blocks..."
            className="h-8 border-border bg-background pl-7 pr-7 text-[12px]"
          />
          {search ? (
            <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              <X className="h-3 w-3" />
            </button>
          ) : null}
        </div>
      </div>

      {/* ---- nav ---- */}
      <ScrollArea className="min-h-0 flex-1 overscroll-contain scroll-pretty [&_[data-slot=scroll-area-viewport]]:overscroll-contain">
        <div className="p-2">
          {search.trim() ? (
            <SearchResults
              query={search}
              onPick={(topicId) => { openTopic(topicId); setSearch(""); }}
              activeTopicId={activeTopicId}
            />
          ) : (
            <>
              {/* STUDY NOW */}
              <SectionLabel label="Study Now" icon={Sparkles} />
              <NavItem
                active={view === "superdash" || view === "dashboard"}
                onClick={() => setView("superdash")}
                icon={LayoutDashboard}
                label="Master Dashboard"
                sub="today's plan · all tracks"
              />
              <NavItem
                active={view === "daysession"}
                onClick={() => setView("daysession")}
                icon={CalendarCheck}
                label="Today's Session"
                sub="interactive staged session"
                badge="GO"
              />

              {/* SYLLABUS TREE */}
              <SectionLabel label="Whole Syllabus" icon={Route} />
              {CLUSTERS.map((c) => {
                const blocks = CLUSTER_BLOCKS(c.id);
                const topics = blocks.flatMap((b) => BLOCK_TOPICS(b.id));
                const done = topics.filter((t) => topicStatus(t.id) === "done").length;
                const open = openClusters.has(c.id);
                const isActiveCluster = activeClusterId === c.id;
                return (
                  <div key={c.id}>
                    <button
                      onClick={() => toggleCluster(c.id)}
                      className={cn(
                        "flex w-full items-center gap-1.5 rounded-lg border px-2 py-1.5 text-left transition-colors min-h-9",
                        isActiveCluster && !open ? "border-primary/50 bg-primary/5" : "border-transparent hover:bg-accent"
                      )}
                    >
                      {open ? <ChevronDown className="h-3 w-3 shrink-0 text-muted-foreground" /> : <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground" />}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11.5px] font-bold leading-tight">{c.label}</span>
                        <span className="block truncate text-[9px] leading-tight text-muted-foreground">
                          {done}/{topics.length} topics · {c.track}
                        </span>
                      </span>
                    </button>
                    {open ? (
                      <div className="ml-2 mt-0.5 border-l border-sidebar-border pl-1.5">
                        {blocks.map((b) => {
                          const bTopics = BLOCK_TOPICS(b.id);
                          const bDone = bTopics.filter((t) => topicStatus(t.id) === "done").length;
                          const bOpen = openBlocks.has(b.id);
                          const isActiveBlock = activeBlockId === b.id;
                          return (
                            <div key={b.id} className="mt-0.5">
                              <button
                                onClick={() => (bOpen ? toggleBlock(b.id) : (toggleBlock(b.id), openBlock(b.id)))}
                                className={cn(
                                  "flex w-full items-center gap-1.5 rounded-lg px-2 py-1 text-left transition-colors",
                                  isActiveBlock ? "bg-primary/10" : "hover:bg-accent"
                                )}
                              >
                                {bOpen ? <ChevronDown className="h-2.5 w-2.5 shrink-0 text-muted-foreground" /> : <ChevronRight className="h-2.5 w-2.5 shrink-0 text-muted-foreground" />}
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[10.5px] font-bold leading-tight">{b.label}</span>
                                  <span className="block truncate text-[8.5px] leading-tight text-muted-foreground">
                                    S{b.section || "GA"} · {bTopics.length} topics · {bDone} done · ~{b.pyqCount} PYQ
                                  </span>
                                </span>
                              </button>
                              {bOpen ? (
                                <div className="ml-2 border-l border-sidebar-border pl-1">
                                  {bTopics.map((t) => {
                                    const st = topicStatus(t.id);
                                    const isActive = activeTopicId === t.id;
                                    const tc = topicContent(t.id);
                                    return (
                                      <button
                                        key={t.id}
                                        onClick={() => openTopic(t.id)}
                                        className={cn(
                                          "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left transition-colors",
                                          isActive ? "bg-primary text-primary-foreground font-bold" : "hover:bg-accent"
                                        )}
                                      >
                                        {st === "done" ? (
                                          <CheckCircle2 className={cn("h-3 w-3 shrink-0", isActive ? "text-primary-foreground" : "text-emerald-600")} />
                                        ) : st === "active" ? (
                                          <PlayCircle className={cn("h-3 w-3 shrink-0", isActive ? "text-primary-foreground" : "text-primary")} />
                                        ) : (
                                          <Circle className="h-2.5 w-2.5 shrink-0 text-muted-foreground/50" />
                                        )}
                                        <span className={cn("min-w-0 flex-1 truncate text-[10.5px] leading-tight", !isActive && st === "todo" && !tc && "text-muted-foreground")}>
                                          {t.label}
                                        </span>
                                        {t.useByDay ? (
                                          <span className={cn("shrink-0 rounded px-1 text-[7.5px] font-black", isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-amber-500/15 text-amber-700 dark:text-amber-400")}>
                                            D{t.useByDay}
                                          </span>
                                        ) : null}
                                      </button>
                                    );
                                  })}
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
              <NavItem
                active={view === "journey" || view === "syllabus"}
                onClick={() => setView("journey")}
                icon={Route}
                label="Block Matrix View"
                sub="all 28 blocks · priority map"
              />

              {/* TOOLS */}
              <SectionLabel label="Study Tools" icon={Layers} />
              <NavItem active={view === "flashcards"} onClick={() => setView("flashcards")} icon={Layers3} label="Flashcards" sub="all clusters · filters" />
              <NavItem active={view === "formulas"} onClick={() => setView("formulas")} icon={Calculator} label="Formulas" sub="formula sheet" />
              <NavItem active={view === "shortnotes"} onClick={() => setView("shortnotes")} icon={StickyNote} label="Short Notes" sub="condensed revision" />
              <NavItem active={view === "flowcharts"} onClick={() => setView("flowcharts")} icon={Workflow} label="Flowcharts" sub="decision walkthroughs" />
              <NavItem active={view === "modelbook"} onClick={() => setView("modelbook")} icon={NotebookPen} label="MODEL Notebook" sub="numerical types · PYQ-answered" />

              {/* PRACTICE & TESTS */}
              <SectionLabel label="Practice & Tests" icon={Dumbbell} />
              <NavItem active={view === "boosters"} onClick={() => setView("boosters")} icon={Sparkles} label="IISc Score Boosters" sub="9 high-weightage packs · +8-10 marks" />
              <NavItem active={view === "practicelab"} onClick={() => setView("practicelab")} icon={Dumbbell} label="Practice Lab" sub="practice only · timed sets" />
              <NavItem active={view === "pyqlib"} onClick={() => setView("pyqlib")} icon={Library} label="PYQ Library" sub="PYQs with figures" />
              <NavItem active={view === "qbank"} onClick={() => setView("qbank")} icon={Layers} label="Question Bank" sub="every question" />
              <NavItem active={view === "mocktest"} onClick={() => setView("mocktest")} icon={ClipboardCheck} label="Mock Tests · GFLT" sub="sectional + full length" />

              {/* PROGRESS */}
              <SectionLabel label="Progress" icon={Activity} />
              <NavItem active={view === "calendar"} onClick={() => setView("calendar")} icon={CalendarDays} label="Consistency Calendar" sub="GitHub-style streak" />
              <NavItem active={view === "analysis"} onClick={() => setView("analysis")} icon={Activity} label="Analytics" sub="PYQ trends · insights" />
              <NavItem active={view === "deepanalytics"} onClick={() => setView("deepanalytics")} icon={Radar} label="Deep Analytics" sub="exam radar · 6 levels" />
              <NavItem active={view === "personalab"} onClick={() => setView("personalab")} icon={FlaskConical} label="Persona Lab" sub="AI persona audit matrix" />
              <NavItem active={view === "bookmarks"} onClick={() => setView("bookmarks")} icon={Bookmark} label="Bookmarks" sub="saved items" />

              {/* MORE */}
              <SectionLabel label="More" icon={Settings} />
              <NavItem active={view === "notes"} onClick={() => setView("notes")} icon={StickyNote} label="Legacy Notes" sub="old notes system" />
              <NavItem active={view === "archive"} onClick={() => setView("archive")} icon={Archive} label="Archive" sub="older views" />
              <NavItem active={view === "settings"} onClick={() => setView("settings")} icon={Settings} label="Settings" sub="preferences + data" />
            </>
          )}
        </div>
      </ScrollArea>

      {/* ---- footer progress ---- */}
      <ClusterProgressFooter />
    </div>
  );
}

function ClusterProgressFooter() {
  const progressMap = useGateStore((s) => s.progress);
  const { done, total } = React.useMemo(() => {
    let done = 0, total = 0;
    for (const c of CLUSTERS) {
      for (const b of CLUSTER_BLOCKS(c.id)) {
        for (const t of BLOCK_TOPICS(b.id)) {
          total += 1;
          if ((progressMap[t.id]?.stage ?? -1) >= 6) done += 1;
        }
      }
    }
    return { done, total };
  }, [progressMap]);
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="border-t border-sidebar-border p-3">
      <div className="mb-1 flex items-center justify-between text-[10.5px]">
        <span className="font-bold text-muted-foreground">GATE ES syllabus</span>
        <span className="tabular-nums font-mono text-foreground">{done}/{total} topics · {pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ---------- search ----------

function SearchResults({
  query, onPick, activeTopicId,
}: {
  query: string;
  onPick: (topicId: string) => void;
  activeTopicId: string | null;
}) {
  const q = query.toLowerCase().trim();
  const results = React.useMemo(() => {
    if (!q) return [];
    const out: { id: string; label: string; ctx: string }[] = [];
    for (const c of CLUSTERS) {
      for (const b of CLUSTER_BLOCKS(c.id)) {
        if (b.label.toLowerCase().includes(q)) {
          out.push({ id: `block:${b.id}`, label: b.label, ctx: `${c.label} · block` });
        }
        for (const t of BLOCK_TOPICS(b.id)) {
          if (t.label.toLowerCase().includes(q) || b.label.toLowerCase().includes(q)) {
            out.push({ id: t.id, label: t.label, ctx: `${b.label} · ${t.hours}h` });
          }
        }
      }
    }
    return out.slice(0, 30);
  }, [q]);

  const openBlock = useGateStore((s) => s.openBlock);

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between px-2 py-1.5">
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          <Search className="h-3 w-3" /> Results
        </span>
        <Badge variant="secondary" className="h-5 text-[10px]">{results.length}</Badge>
      </div>
      {results.length === 0 ? (
        <div className="px-3 py-6 text-center text-xs text-muted-foreground">
          No topics match &ldquo;{query}&rdquo;
        </div>
      ) : (
        results.map((r) =>
          r.id.startsWith("block:") ? (
            <button
              key={r.id}
              onClick={() => openBlock(r.id.slice(6))}
              className="block w-full rounded-md px-2.5 py-2 text-left transition-colors hover:bg-accent"
            >
              <div className="truncate text-[12px] font-bold">{r.label}</div>
              <div className="truncate text-[10px] text-muted-foreground">{r.ctx}</div>
            </button>
          ) : (
            <button
              key={r.id}
              onClick={() => onPick(r.id)}
              className={cn(
                "block w-full rounded-md px-2.5 py-2 text-left transition-colors hover:bg-accent",
                activeTopicId === r.id && "bg-primary/10"
              )}
            >
              <div className="truncate text-[12px] font-bold">{r.label}</div>
              <div className="truncate text-[10px] text-muted-foreground">{r.ctx}</div>
            </button>
          )
        )
      )}
    </div>
  );
}
