"use client";

// ============================================================
// PERSONA LAB — multi-entity multi-persona QA system view
// ------------------------------------------------------------
// Tab 1 "Persona Matrix": 10 entities x 26 personas, each with
//   profile, mission, rubric dimension chips, and a copyable
//   first-person voice block (the system prompt an external AI
//   plays during audit runs).
// Tab 2 "Findings Board": renders whatever lives in the ledger
//   (src/lib/data/audit/findings.ts). Empty by design — the
//   external VLM visual audit process populates it later.
// ============================================================

import * as React from "react";
import {
  FlaskConical,
  Users,
  ClipboardList,
  ClipboardCheck,
  ChevronDown,
  Copy,
  Check,
  Monitor,
  Smartphone,
  RotateCcw,
  ShieldCheck,
  Inbox,
  Image as ImageIcon,
  CheckCircle2,
  ListFilter,
  Layers,
  Clock,
  GraduationCap,
  Code2,
  Palette,
  BarChart3,
  HeartHandshake,
  Presentation,
  Swords,
  Sprout,
  Bot,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ENTITIES,
  PERSONAS,
  DIMENSIONS,
  dimensionLabel,
  personasByEntity,
  personaShortName,
  type AuditEntity,
  type AuditPersona,
} from "@/lib/data/audit/persona-matrix";
import {
  AUDIT_SERIES,
  FINDINGS,
  SEVERITY_ORDER,
  type AuditFinding,
  type AuditSeverity,
  type AuditStatus,
  type AuditViewport,
} from "@/lib/data/audit/findings";

// ---------- static maps ----------

const ENTITY_ICONS: Record<string, LucideIcon> = {
  aspirant: GraduationCap,
  instructor: Users,
  teacher: Presentation,
  examiner: ClipboardCheck,
  developer: Code2,
  designer: Palette,
  analyst: BarChart3,
  parent: HeartHandshake,
  rival: Swords,
  novice: Sprout,
  bot: Bot,
};

const entityIconCmp = (e: AuditEntity): LucideIcon =>
  ENTITY_ICONS[e.icon] ?? Users;

const SEVERITY_META: Record<
  AuditSeverity,
  { label: string; badge: string; dot: string; bar: string }
> = {
  critical: {
    label: "Critical",
    badge:
      "border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-400",
    dot: "bg-rose-500",
    bar: "bg-rose-500",
  },
  major: {
    label: "Major",
    badge:
      "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
    bar: "bg-amber-500",
  },
  minor: {
    label: "Minor",
    badge: "border-border bg-muted text-muted-foreground",
    dot: "bg-muted-foreground/40",
    bar: "bg-muted-foreground/40",
  },
  polish: {
    label: "Polish",
    badge:
      "border-violet-500/40 bg-violet-500/15 text-violet-700 dark:text-violet-400",
    dot: "bg-violet-500",
    bar: "bg-violet-500",
  },
  idea: {
    label: "Idea",
    badge:
      "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
    bar: "bg-emerald-500",
  },
};

const STATUS_META: Record<AuditStatus, { label: string; badge: string }> = {
  open: { label: "Open", badge: "border-border bg-background text-foreground" },
  fixed: {
    label: "Fixed",
    badge:
      "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  },
  wontfix: {
    label: "Wont fix",
    badge: "border-border bg-muted/60 text-muted-foreground",
  },
};

const VIEWPORT_META: Record<AuditViewport, { label: string; icon: LucideIcon }> = {
  desktop: { label: "Desktop", icon: Monitor },
  mobile: { label: "Mobile", icon: Smartphone },
};

// ---------- root view ----------

export function PersonaLabView() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
            <FlaskConical className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight">
              Persona Audit Lab
            </h1>
            <p className="text-[13px] text-muted-foreground">
              Multi-entity, multi-persona QA system — the personas that hunt
              this app, and the ledger of findings they file
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="matrix" className="mt-4">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="matrix" className="gap-1.5">
            <Users className="h-3.5 w-3.5" />
            Persona Matrix
          </TabsTrigger>
          <TabsTrigger value="board" className="gap-1.5">
            <ClipboardList className="h-3.5 w-3.5" />
            Findings Board
            <Badge variant="secondary" className="ml-1 h-4 px-1.5 text-[9px] tabular-nums">
              {FINDINGS.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="matrix" className="mt-3">
          <PersonaMatrixTab />
        </TabsContent>
        <TabsContent value="board" className="mt-3">
          <FindingsBoardTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ============================================================
// TAB 1 — PERSONA MATRIX
// ============================================================

function PersonaMatrixTab() {
  const [openEntities, setOpenEntities] = React.useState<Set<string>>(
    () => new Set([ENTITIES[0]?.id ?? ""])
  );

  const toggleEntity = (id: string) =>
    setOpenEntities((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const allOpen = openEntities.size >= ENTITIES.length;

  return (
    <div className="space-y-3">
      {/* summary strip */}
      <Card className="gap-0 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[12.5px] font-bold">
              {ENTITIES.length} entities
            </span>
            <span className="text-[12.5px] text-muted-foreground">·</span>
            <span className="text-[12.5px] font-bold">
              {PERSONAS.length} personas
            </span>
            <span className="text-[12.5px] text-muted-foreground">·</span>
            <span className="text-[12.5px] font-bold">
              {DIMENSIONS.length} dimensions
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-7 px-2 text-[11px]"
            onClick={() =>
              setOpenEntities(
                allOpen
                  ? new Set()
                  : new Set(ENTITIES.map((e) => e.id))
              )
            }
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </Button>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {DIMENSIONS.map((d) => {
            const count = PERSONAS.filter((p) =>
              p.grades.includes(d.id)
            ).length;
            return (
              <span
                key={d.id}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/50 px-1.5 py-0.5 text-[10px] text-muted-foreground"
              >
                {d.label}
                <span className="font-mono text-[9px] font-bold text-foreground/70">
                  {count}
                </span>
              </span>
            );
          })}
        </div>
      </Card>

      {/* entity cards */}
      {ENTITIES.map((entity) => (
        <EntityCard
          key={entity.id}
          entity={entity}
          open={openEntities.has(entity.id)}
          onToggle={() => toggleEntity(entity.id)}
        />
      ))}
    </div>
  );
}

function EntityCard({
  entity,
  open,
  onToggle,
}: {
  entity: AuditEntity;
  open: boolean;
  onToggle: () => void;
}) {
  const personas = personasByEntity(entity.id);

  return (
    <Collapsible open={open} onOpenChange={onToggle}>
      <Card className="gap-0 overflow-hidden py-0">
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-accent/60 focus-visible:bg-accent focus-visible:outline-none"
            aria-expanded={open}
            aria-label={`Toggle ${entity.label} personas`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
              {React.createElement(entityIconCmp(entity), { className: "h-4 w-4" })}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-1.5">
                <span className="text-[14px] font-bold leading-tight">
                  {entity.label}
                </span>
                <Badge variant="secondary" className="h-4.5 px-1.5 text-[9px] font-bold">
                  {personas.length} {personas.length === 1 ? "persona" : "personas"}
                </Badge>
              </span>
              <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">
                {entity.blurb}
              </span>
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                open && "rotate-180"
              )}
            />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-3 border-t border-border p-4">
            {personas.map((p) => (
              <PersonaCard key={p.id} persona={p} />
            ))}
          </div>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}

function PersonaCard({ persona: p }: { persona: AuditPersona }) {
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copyVoice = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(p.voice);
      setCopied(true);
      toast.success("Persona voice copied", {
        description: `${p.name} — ${p.voice.length} chars ready to paste as a system prompt`,
      });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Clipboard unavailable", {
        description: "Select the voice text below and copy it manually.",
      });
    }
  };

  return (
    <article className="rounded-xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[13.5px] font-bold">{p.name}</span>
        <span className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[9.5px] text-muted-foreground">
          {p.id}
        </span>
        <span className="flex-1" />
        {p.grades.map((g) => (
          <Badge key={g} variant="secondary" className="text-[9px] font-semibold">
            {dimensionLabel(g)}
          </Badge>
        ))}
      </div>

      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
        {p.profile}
      </p>

      <div className="mt-2.5">
        <span className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground/70">
          Mission
        </span>
        <p className="mt-0.5 text-[12.5px] leading-relaxed">{p.mission}</p>
      </div>

      <div className="relative mt-3 rounded-lg border-l-2 border-primary/40 bg-muted/40 py-2.5 pl-3.5 pr-3">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-[9.5px] font-black uppercase tracking-widest text-muted-foreground/70">
            Voice — first-person system prompt
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-6 shrink-0 gap-1 px-2 text-[10px]"
            onClick={copyVoice}
            aria-label={`Copy the ${p.name} voice to clipboard`}
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                Copy
              </>
            )}
          </Button>
        </div>
        <p className="select-text text-[12.5px] leading-relaxed text-muted-foreground">
          {p.voice}
        </p>
      </div>
    </article>
  );
}

// ============================================================
// TAB 2 — FINDINGS BOARD
// ============================================================

type StatusFilter = "all" | AuditStatus;
type ViewportFilter = "all" | AuditViewport;

function FindingsBoardTab() {
  const [seriesFilter, setSeriesFilter] = React.useState<string>("all");
  const [dimensionFilter, setDimensionFilter] = React.useState<string>("all");
  const [severityFilter, setSeverityFilter] = React.useState<Set<AuditSeverity>>(
    () => new Set()
  );
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");
  const [viewportFilter, setViewportFilter] =
    React.useState<ViewportFilter>("all");

  const hasFindings = FINDINGS.length > 0;

  const filtered = React.useMemo(() => {
    return FINDINGS.filter((f) => {
      if (seriesFilter !== "all" && f.seriesId !== seriesFilter) return false;
      if (dimensionFilter !== "all" && f.dimension !== dimensionFilter)
        return false;
      if (severityFilter.size > 0 && !severityFilter.has(f.severity))
        return false;
      if (statusFilter !== "all" && f.status !== statusFilter) return false;
      if (viewportFilter !== "all" && f.viewport !== viewportFilter)
        return false;
      return true;
    });
  }, [seriesFilter, dimensionFilter, severityFilter, statusFilter, viewportFilter]);

  const filterActive =
    seriesFilter !== "all" ||
    dimensionFilter !== "all" ||
    severityFilter.size > 0 ||
    statusFilter !== "all" ||
    viewportFilter !== "all";

  const resetFilters = () => {
    setSeriesFilter("all");
    setDimensionFilter("all");
    setSeverityFilter(new Set());
    setStatusFilter("all");
    setViewportFilter("all");
  };

  const toggleSeverity = (sev: AuditSeverity) =>
    setSeverityFilter((s) => {
      const n = new Set(s);
      if (n.has(sev)) n.delete(sev);
      else n.add(sev);
      return n;
    });

  // stats from the filtered set
  const severityCounts = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const f of filtered) counts.set(f.severity, (counts.get(f.severity) ?? 0) + 1);
    return counts;
  }, [filtered]);

  const dimensionCounts = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const f of filtered) counts.set(f.dimension, (counts.get(f.dimension) ?? 0) + 1);
    return counts;
  }, [filtered]);

  const seriesCounts = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const f of FINDINGS) counts.set(f.seriesId, (counts.get(f.seriesId) ?? 0) + 1);
    return counts;
  }, []);

  return (
    <div className="space-y-3">
      {/* series chips row */}
      <Card className="gap-0 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1 text-[9.5px] font-black uppercase tracking-widest text-muted-foreground/70">
            <Layers className="h-3 w-3" />
            Series
          </span>
          <SeriesChip
            active={seriesFilter === "all"}
            label="All"
            count={FINDINGS.length}
            queued={false}
            onClick={() => setSeriesFilter("all")}
          />
          {AUDIT_SERIES.map((s) => (
            <SeriesChip
              key={s.id}
              active={seriesFilter === s.id}
              label={s.label}
              count={seriesCounts.get(s.id) ?? 0}
              queued={s.ranAt === null}
              onClick={() => setSeriesFilter(s.id)}
            />
          ))}
        </div>

        {hasFindings ? (
          <>
            {/* filter row */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
              <span className="flex items-center gap-1 text-[9.5px] font-black uppercase tracking-widest text-muted-foreground/70">
                <ListFilter className="h-3 w-3" />
                Filters
              </span>
              <Select
                value={dimensionFilter}
                onValueChange={setDimensionFilter}
              >
                <SelectTrigger className="h-7 w-[150px] text-[11px]">
                  <SelectValue placeholder="Dimension" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All dimensions</SelectItem>
                  {DIMENSIONS.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <span className="flex flex-wrap items-center gap-1">
                {SEVERITY_ORDER.map((sev) => {
                  const meta = SEVERITY_META[sev];
                  const active = severityFilter.has(sev);
                  return (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => toggleSeverity(sev)}
                      aria-pressed={active}
                      aria-label={`Toggle ${meta.label} severity filter`}
                      className={cn(
                        "inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[10.5px] font-semibold transition-colors",
                        active
                          ? meta.badge
                          : "border-border bg-background text-muted-foreground hover:bg-accent"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
                      {meta.label}
                    </button>
                  );
                })}
              </span>

              <span className="flex items-center gap-1">
                {(["all", "open", "fixed", "wontfix"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    aria-pressed={statusFilter === st}
                    className={cn(
                      "h-7 rounded-md border px-2 text-[10.5px] font-semibold transition-colors",
                      statusFilter === st
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:bg-accent"
                    )}
                  >
                    {st === "all" ? "Any status" : STATUS_META[st].label}
                  </button>
                ))}
              </span>

              <span className="flex items-center gap-1">
                {(["all", "desktop", "mobile"] as const).map((vp) => {
                  const active = viewportFilter === vp;
                  const VpIcon =
                    vp === "all" ? Monitor : VIEWPORT_META[vp].icon;
                  return (
                    <button
                      key={vp}
                      type="button"
                      onClick={() => setViewportFilter(vp)}
                      aria-pressed={active}
                      aria-label={`Viewport filter: ${vp}`}
                      className={cn(
                        "inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[10.5px] font-semibold transition-colors",
                        active
                          ? "border-primary/40 bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-accent"
                      )}
                    >
                      {vp !== "all" ? <VpIcon className="h-3 w-3" /> : null}
                      {vp === "all" ? "Both viewports" : VIEWPORT_META[vp].label}
                    </button>
                  );
                })}
              </span>

              {filterActive ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1 px-2 text-[10.5px] text-muted-foreground"
                  onClick={resetFilters}
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </Button>
              ) : null}
            </div>

            {/* stats header */}
            <div className="mt-3 border-t border-border pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="outline" className="tabular-nums text-[10px]">
                  {filtered.length} of {FINDINGS.length} findings
                </Badge>
                {SEVERITY_ORDER.map((sev) => {
                  const meta = SEVERITY_META[sev];
                  const count = severityCounts.get(sev) ?? 0;
                  return (
                    <span
                      key={sev}
                      className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/50 px-1.5 py-0.5 text-[10px] text-muted-foreground"
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
                      {meta.label}
                      <span className="font-mono text-[9.5px] font-bold text-foreground/80">
                        {count}
                      </span>
                    </span>
                  );
                })}
              </div>
              {filtered.length > 0 ? (
                <div
                  className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-muted"
                  role="img"
                  aria-label="Findings severity distribution bar"
                >
                  {SEVERITY_ORDER.map((sev) => {
                    const count = severityCounts.get(sev) ?? 0;
                    if (count === 0) return null;
                    return (
                      <span
                        key={sev}
                        className={cn("h-full", SEVERITY_META[sev].bar)}
                        style={{ width: `${(count / filtered.length) * 100}%` }}
                        title={`${SEVERITY_META[sev].label}: ${count}`}
                      />
                    );
                  })}
                </div>
              ) : null}
              <div className="mt-2 flex flex-wrap items-center gap-1">
                {DIMENSIONS.filter((d) => (dimensionCounts.get(d.id) ?? 0) > 0).map(
                  (d) => (
                    <span
                      key={d.id}
                      className="rounded border border-border px-1.5 py-0.5 font-mono text-[9.5px] text-muted-foreground"
                    >
                      {d.label} {dimensionCounts.get(d.id)}
                    </span>
                  )
                )}
              </div>
            </div>
          </>
        ) : null}
      </Card>

      {/* findings list / empty states */}
      {!hasFindings ? (
        <ArmedEmptyState />
      ) : filtered.length === 0 ? (
        <Card className="gap-0 p-6">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted/60 text-muted-foreground">
              <Inbox className="h-5 w-5" />
            </span>
            <h3 className="mt-2.5 text-[15px] font-bold">
              No findings match the current filters
            </h3>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              Widen the series, dimension, severity, status or viewport filters
              to see the ledger again.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 gap-1.5"
              onClick={resetFilters}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear filters
            </Button>
          </div>
        </Card>
      ) : (
        <div className="max-h-[32rem] space-y-4 overflow-y-auto pr-1 scroll-pretty">
          {SEVERITY_ORDER.map((sev) => {
            const items = filtered.filter((f) => f.severity === sev);
            if (items.length === 0) return null;
            return (
              <section key={sev} aria-label={`${SEVERITY_META[sev].label} findings`}>
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                      SEVERITY_META[sev].badge
                    )}
                  >
                    <span
                      className={cn("h-1.5 w-1.5 rounded-full", SEVERITY_META[sev].dot)}
                    />
                    {SEVERITY_META[sev].label}
                  </span>
                  <span className="text-[11px] tabular-nums text-muted-foreground">
                    {items.length} {items.length === 1 ? "finding" : "findings"}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <div className="space-y-2.5">
                  {items.map((f) => (
                    <FindingCard key={f.id} finding={f} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SeriesChip({
  active,
  label,
  count,
  queued,
  onClick,
}: {
  active: boolean;
  label: string;
  count: number;
  queued: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-md border px-2 text-[10.5px] font-semibold transition-colors",
        active
          ? "border-primary/40 bg-primary/10 text-primary"
          : "border-border bg-background text-muted-foreground hover:bg-accent"
      )}
    >
      {queued ? (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500/60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500/70" />
        </span>
      ) : (
        <Clock className="h-3 w-3 text-muted-foreground/60" />
      )}
      {label}
      <span className="font-mono text-[9.5px] tabular-nums opacity-70">{count}</span>
    </button>
  );
}

function FindingCard({ finding: f }: { finding: AuditFinding }) {
  const sev = SEVERITY_META[f.severity as AuditSeverity] ?? SEVERITY_META.minor;
  const status = STATUS_META[f.status] ?? STATUS_META.open;
  const ViewportIcon = VIEWPORT_META[f.viewport]?.icon ?? Monitor;

  return (
    <Card className="gap-0 p-4">
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide",
            sev.badge
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", sev.dot)} />
          {sev.label}
        </span>
        <Badge variant="secondary" className="text-[9px] font-semibold">
          {dimensionLabel(f.dimension)}
        </Badge>
        <span className="text-[11.5px] font-semibold">
          {personaShortName(f.personaId)}
        </span>
        <span className="inline-flex items-center gap-1 rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[9.5px] text-muted-foreground">
          <ViewportIcon className="h-2.5 w-2.5" />
          {f.screen} · {f.viewport}
        </span>
        <span className="flex-1" />
        <span className="font-mono text-[9px] text-muted-foreground/60">{f.id}</span>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[9.5px] font-bold",
            status.badge
          )}
        >
          {f.status === "fixed" ? (
            <CheckCircle2 className="h-2.5 w-2.5" />
          ) : null}
          {status.label}
        </span>
      </div>

      <p className="mt-1.5 text-[13.5px] font-bold leading-snug">{f.title}</p>
      <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted-foreground">
        {f.detail}
      </p>

      {f.evidence ? (
        <span className="mt-1.5 inline-flex w-fit items-center gap-1 rounded border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[9.5px] text-muted-foreground">
          <ImageIcon className="h-2.5 w-2.5" />
          {f.evidence}
        </span>
      ) : null}

      {f.status === "fixed" && f.fixNote ? (
        <p className="mt-1.5 flex items-start gap-1.5 text-[12px] leading-relaxed text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0" />
          <span>{f.fixNote}</span>
        </p>
      ) : null}
    </Card>
  );
}

function ArmedEmptyState() {
  const queuedSeries = AUDIT_SERIES.find((s) => s.ranAt === null);
  return (
    <Card className="gap-0 p-6 sm:p-8">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <h3 className="text-lg font-extrabold tracking-tight">
            No findings yet — the lab is armed
          </h3>
          <Badge className="border-emerald-600/30 bg-emerald-600 text-[10px] font-bold text-white hover:bg-emerald-600">
            Matrix ready
          </Badge>
        </div>
        <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">
          {PERSONAS.length} personas across {ENTITIES.length} entities stand
          ready, each hunting along its own subset of the {DIMENSIONS.length}
          -dimension rubric (technical, logical, UI, analytical, format,
          anomaly, upgrade). An external visual audit process — VLM-driven,
          one persona at a time, screen by screen, desktop and mobile — will
          write its findings into the ledger file, and this board renders
          whatever lands there. Run the visual audit series to populate
          findings.
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          <Badge variant="outline" className="text-[10.5px]">
            {ENTITIES.length} entities
          </Badge>
          <Badge variant="outline" className="text-[10.5px]">
            {PERSONAS.length} personas
          </Badge>
          <Badge variant="outline" className="text-[10.5px]">
            {DIMENSIONS.length} dimensions
          </Badge>
          <Badge variant="outline" className="text-[10.5px]">
            {FINDINGS.length} findings logged
          </Badge>
        </div>

        {queuedSeries ? (
          <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">
            Next up: {" "}
            <span className="font-semibold text-foreground/80">
              {queuedSeries.label}
            </span>{" "}
            — {queuedSeries.personas.length} personas in scope, baseline visual
            sweep, not yet run. {queuedSeries.summary}
          </p>
        ) : null}
      </div>
    </Card>
  );
}
