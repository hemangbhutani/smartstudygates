"use client";

import * as React from "react";
import { extractHeadings, type HeadingItem } from "@/lib/headings";
import type { NoteBlock } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ListTree, ChevronRight } from "lucide-react";

/** Top-of-page reading progress bar (fills as you scroll through the article). */
export function ReadingProgressBar({
  containerSelector = "main",
}: {
  containerSelector?: string;
}) {
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const update = () => {
      const el = container as HTMLElement;
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (el.scrollTop / max) * 100)) : 0;
      setProgress(pct);
    };
    update();
    container.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      container.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [containerSelector]);
  return (
    <div className="fixed left-0 right-0 top-14 z-20 h-0.5 bg-transparent no-print">
      <div
        className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/** Sticky in-page table of contents that highlights the active heading. */
export function InPageTOC({ blocks }: { blocks: NoteBlock[] }) {
  const headings = React.useMemo(() => extractHeadings(blocks), [blocks]);
  const [activeId, setActiveId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (headings.length === 0) return;
    const container = document.querySelector("main");
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        root: container,
        rootMargin: "-100px 0px -60% 0px",
        threshold: [0, 1],
      }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, eadings]);

  if (headings.length < 2) return null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const container = document.querySelector("main");
    const containerEl = container as HTMLElement | null;
    if (containerEl) {
      const offset = el.offsetTop - 80;
      containerEl.scrollTo({ top: offset, behavior: "smooth" });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className="mb-2 flex items-center gap-1.5">
        <ListTree className="h-3.5 w-3.5 text-primary" />
        <h3 className="text-[11px] font-bold uppercase tracking-wide text-foreground">
          On This Page
        </h3>
      </div>
      <nav className="max-h-72 overflow-y-auto scroll-pretty pr-1">
        <ul className="space-y-0.5">
          {headings.map((h) => (
            <li key={h.id}>
              <button
                onClick={() => scrollTo(h.id)}
                className={cn(
                  "flex w-full items-center gap-1 rounded-md py-1 pr-1.5 text-left text-[11.5px] leading-snug transition-colors",
                  h.level === 3 ? "pl-4" : "pl-1 font-medium",
                  activeId === h.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent/40 hover:text-foreground"
                )}
              >
                {h.level === 2 ? (
                  <ChevronRight
                    className={cn(
                      "h-3 w-3 shrink-0 transition-transform",
                      activeId === h.id && "rotate-90 text-primary"
                    )}
                  />
                ) : (
                  <span className="h-1 w-1 shrink-0 rounded-full bg-muted-foreground/40" />
                )}
                <span className="line-clamp-2">{h.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
