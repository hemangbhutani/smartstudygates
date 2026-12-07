"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { subjects, getModulesBySubject, getTopicsByModule } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Calculator, Search, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface FormulaRow {
  topicId: string;
  topicTitle: string;
  moduleId: string;
  moduleTitle: string;
  name: string;
  expression: string;
  description?: string;
}

export function FormulasView() {
  const subject = useNotesStore((s) => s.subject);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const [query, setQuery] = React.useState("");

  const rows: FormulaRow[] = React.useMemo(() => {
    const mods = getModulesBySubject(subject);
    const out: FormulaRow[] = [];
    for (const mod of mods) {
      const topics = getTopicsByModule(mod.id);
      for (const t of topics) {
        if (!t.formulas) continue;
        for (const f of t.formulas) {
          out.push({
            topicId: t.id,
            topicTitle: t.title,
            moduleId: mod.id,
            moduleTitle: mod.title,
            name: f.name,
            expression: f.expression,
            description: f.description,
          });
        }
      }
    }
    return out;
  }, [subject]);

  const filtered = React.useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.expression.toLowerCase().includes(q) ||
        r.topicTitle.toLowerCase().includes(q) ||
        r.moduleTitle.toLowerCase().includes(q) ||
        (r.description?.toLowerCase().includes(q) ?? false)
    );
  }, [rows, query]);

  // Group by module
  const grouped = React.useMemo(() => {
    const m = new Map<string, FormulaRow[]>();
    for (const r of filtered) {
      const arr = m.get(r.moduleId) || [];
      arr.push(r);
      m.set(r.moduleId, arr);
    }
    return Array.from(m.entries());
  }, [filtered]);

  const copyFormula = (expr: string) => {
    navigator.clipboard?.writeText(expr);
    toast.success("Formula copied");
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-emerald-500" />
          <h1 className="text-2xl font-extrabold tracking-tight">
            Formula Sheet
          </h1>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Every key formula across{" "}
          <span className="font-semibold text-foreground">
            {subjects.find((s) => s.id === subject)?.name}
          </span>{" "}
          — searchable, copyable, and linked to the source topic.
        </p>
      </div>

      <div className="sticky top-14 z-10 -mx-2 mt-3 rounded-lg border border-border bg-background/85 px-3 py-2 backdrop-blur-md">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, expression, or topic..."
            className="h-9 pl-8"
          />
        </div>
      </div>

      <div className="mt-4 space-y-6">
        {grouped.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
            No formulas match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          grouped.map((oduleId, items]) => (
            <section key={moduleId}>
              <div className="mb-2 flex items-center gap-2">
                <Badge variant="secondary" className="text-[10px]">
                  {items.length} formulas
                </Badge>
                <h2 className="text-base font-bold">{items[0].moduleTitle}</h2>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {items.map((r, i) => (
                  <div
                    key={`${r.topicId}-${i}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveTopic(r.topicId, r.moduleId)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveTopic(r.topicId, r.moduleId);
                      }
                    }}
                    className="group flex cursor-pointer flex-col rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/40 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-mono text-[13px] font-semibold text-primary">
                        {r.expression}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          copyFormula(r.expression);
                        }}
                        className="shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-foreground group-hover:opacity-100"
                        aria-label="Copy formula"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-1 text-[12px] font-medium text-foreground">
                      {r.name}
                    </div>
                    {r.description ? (
                      <div className="mt-0.5 text-[11px] text-muted-foreground">
                        {r.description}
                      </div>
                    ) : null}
                    <div className="mt-2 truncate text-[10px] text-muted-foreground">
                      {r.topicTitle}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
