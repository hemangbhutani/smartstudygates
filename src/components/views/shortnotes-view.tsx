"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { shortNotes, shortNotesStats, type ShortNoteCard } from "@/lib/data/shortnotes";
import { subjects, getModule, getTopicMeta, getTopicsByModule } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StickyNote, Search, ChevronDown, ChevronRight, Copy, Check, Calculator, BookOpen, AlertTriangle, GitCompare, Hash, Lightbulb, Layers, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const categoryConfig: Record<ShortNoteCard["category"], { label: string; icon: typeof Calculator; color: string; border: string }> = {
  formula: { label: "Formula", icon: Calculator, color: "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400", border: "border-violet-300/50 dark:border-violet-800/40" },
  definition: { label: "Definition", icon: BookOpen, color: "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400", border: "border-sky-300/50 dark:border-sky-800/40" },
  fact: { label: "Key Fact", icon: Lightbulb, color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400", border: "border-emerald-300/50 dark:border-emerald-800/40" },
  pitfall: { label: "Pitfall", icon: AlertTriangle, color: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400", border: "border-rose-300/50 dark:border-rose-800/40" },
  comparison: { label: "Comparison", icon: GitCompare, color: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400", border: "border-amber-300/50 dark:border-amber-800/40" },
  numerical: { label: "Numerical", icon: Hash, color: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-950/40 dark:text-fuchsia-400", border: "border-fuchsia-300/50 dark:border-fuchsia-800/40" },
  diagram: { label: "Diagram", icon: Layers, color: "bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400", border: "border-teal-300/50 dark:border-teal-800/40" },
};

const ALL_CATEGORIES = Object.keys(categoryConfig) as ShortNoteCard["category"][];

export function ShortNotesView() {
  const subject = useNotesStore((s) => s.subject);
  const setSubject = useNotesStore((s) => s.setSubject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const setView = useNotesStore((s) => s.setView);
  const [search, setSearch] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState<ShortNoteCard["category"][]>([]);
  const [expandedTopics, setExpandedTopics] = React.useState<Set<string>>(new Set());
  const [copiedCardId, setCopiedCardId] = React.useState<string | null>(null);

  const allCards = React.useMemo(() => shortNotes.filter((tn) => tn.cards[0]?.subjectId === subject).flatMap((tn) => tn.cards), [subject]);
  const filteredCards = React.useMemo(() => allCards.filter((card) => {
    if (search) { const q = search.toLowerCase(); if (!card.title.toLowerCase().includes(q) && !card.content.toLowerCase().includes(q) && !(card.formula?.toLowerCase().includes(q))) return false; }
    if (categoryFilter.length > 0 && !categoryFilter.includes(card.category)) return false;
    return true;
  }), [allCards, search, categoryFilter]);

  const cardsByTopic = React.useMemo(() => {
    const map = new Map<string, ShortNoteCard[]>();
    for (const card of filteredCards) { if (!map.has(card.topicId)) map.set(card.topicId, []); map.get(card.topicId)!.push(card); }
    return Array.from(map.entries());
  }, [filteredCards]);

  const toggleTopic = (topicId: string) => { const s = new Set(expandedTopics); if (s.has(topicId)) s.delete(topicId); else s.add(topicId); setExpandedTopics(s); };
  const copyCard = async (card: ShortNoteCard) => { try { await navigator.clipboard.writeText(`${card.title}\n${card.content}${card.formula ? `\nFormula: ${card.formula}` : ""}`); setCopiedCardId(card.id); toast.success("Copied"); setTimeout(() => setCopiedCardId(null), 1500); } catch { toast.error("Failed"); } };
  const toggleCategory = (cat: ShortNoteCard["category"]) => setCategoryFilter((p) => p.includes(cat) ? p.filter((c) => c !== cat) : [...p, cat]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="border-b border-border pb-4"><div className="flex flex-wrap items-center gap-2"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white"><StickyNote className="h-5 w-5" /></div><div className="flex-1"><h1 className="text-2xl font-extrabold tracking-tight">Short Notes</h1><p className="text-[13px] text-muted-foreground">{shortNotesStats.totalCards} revision cards across {shortNotesStats.totalTopics} topics</p></div></div></div>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-7">{ALL_CATEGORIES.map((cat) => { const config = categoryConfig[cat]; const count = allCards.filter((c) => c.category === cat).length; const active = categoryFilter.includes(cat); return <button key={cat} onClick={() => toggleCategory(cat)} className={cn("flex flex-col items-center gap-0.5 rounded-lg border p-2 transition-all", active ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border hover:bg-accent/30")}><config.icon className={cn("h-3.5 w-3.5", config.color.split(" ")[1])} /><span className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{config.label}</span><span className="text-sm font-extrabold tabular-nums">{count}</span></button>; })}</div>
      <div className="sticky top-12 z-10 -mx-2 mt-3 rounded-lg border border-border bg-background/85 px-3 py-2.5 backdrop-blur-md"><div className="flex flex-wrap items-center gap-2"><div className="relative flex-1 min-w-[200px]"><Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input type="text" placeholder="Search short notes..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-8 pl-8 text-xs" />{search ? <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="h-3.5 w-3.5" /></button> : null}</div><Button variant="ghost" size="sm" onClick={() => setExpandedTopics(new Set(cardsByTopic.map(([t]) => t)))} className="h-8 gap-1 text-[11px]"><ChevronDown className="h-3.5 w-3.5" />Expand all</Button><Button variant="ghost" size="sm" onClick={() => setExpandedTopics(new Set())} className="h-8 gap-1 text-[11px]"><ChevronRight className="h-3.5 w-3.5" />Collapse</Button><span className="text-[11px] tabular-nums text-muted-foreground"><strong className="text-foreground">{filteredCards.length}</strong> cards</span></div></div>
      <div className="mt-3 flex flex-wrap items-center gap-2">{subjects.map((s) => { const active = subject === s.id; const count = shortNotesStats.bySubject[s.id]; return <button key={s.id} onClick={() => setSubject(s.id)} className={cn("flex items-center gap-2 rounded-lg border px-3 py-1.5 text-left transition-all", active ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border hover:border-primary/40")}><span className="text-xs font-bold">{s.shortName}</span><Badge variant="secondary" className="text-[9px]">{count} cards</Badge></button>; })}</div>
      <div className="mt-4 space-y-2">{cardsByTopic.length === 0 ? <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">No short notes match your filters.</div> : cardsByTopic.map(([topicId, cards]) => { const topicMeta = getTopicMeta(topicId); const isExpanded = expandedTopics.has(topicId) || cards.length <= 3 || !!search; return <Card key={topicId} className="overflow-hidden"><div role="button" tabIndex={0} onClick={() => toggleTopic(topicId)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleTopic(topicId); } }} className="flex w-full cursor-pointer items-center gap-2 border-b border-border bg-muted/30 px-3 py-2 text-left hover:bg-muted/50">{isExpanded ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}<span className="text-[13px] font-bold">{topicMeta?.title || topicId}</span><Badge variant="secondary" className="ml-auto h-5 text-[9px]">{cards.length} card{cards.length > 1 ? "s" : ""}</Badge><button onClick={(e) => { e.stopPropagation(); setActiveTopic(topicId, topicMeta?.moduleId); setView("notes"); }} className="ml-2 rounded-md border border-border px-1.5 py-0.5 text-[9px] font-medium hover:bg-accent">Open Notes →</button></div><AnimatePresence initial={false}>{isExpanded ? <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.15 }} className="overflow-hidden"><div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">{cards.map((card) => { const config = categoryConfig[card.category]; const Icon = config.icon; return <div key={card.id} className={cn("group relative rounded-lg border bg-card p-3 transition-shadow hover:shadow-sm", config.border)}><div className="mb-1.5 flex items-center gap-1.5"><span className={cn("flex h-5 w-5 items-center justify-center rounded", config.color)}><Icon className="h-3 w-3" /></span><span className="text-[11px] font-bold leading-tight">{card.title}</span>{card.pyqYears && card.pyqYears.length > 0 ? <Badge variant="outline" className="ml-auto h-4 px-1 text-[8px] font-bold text-rose-600">PYQ {card.pyqYears.join(",")}</Badge> : null}</div><p className="text-[11.5px] leading-relaxed text-foreground/85">{card.content}</p>{card.formula ? <div className="mt-1.5 rounded-md bg-violet-50/60 px-2 py-1 dark:bg-violet-950/20"><code className="font-mono text-[11px] text-violet-700 dark:text-violet-400">{card.formula}</code></div> : null}<button onClick={() => copyCard(card)} className="absolute right-1.5 top-1.5 rounded-md border border-border bg-background/80 p-1 opacity-0 transition-opacity group-hover:opacity-100" title="Copy">{copiedCardId === card.id ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3 text-muted-foreground" />}</button></div>; })}</div></motion.div> : null}</AnimatePresence></Card>; })}</div>
    </div>
  );
}