"use client";

import * as React from "react";
import type { NoteBlock } from "@/lib/types";
import { slugifyHeading } from "@/lib/headings";
import { getVisual } from "@/lib/data/visuals";
import {
  Info,
  AlertTriangle,
  Lightbulb,
  GraduationCap,
  ChevronRight,
  ImageIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NotesContentProps {
  blocks: NoteBlock[];
  className?: string;
}

const calloutConfig = {
  info: {
    icon: Info,
    wrapper: "border-l-sky-500 bg-sky-50 dark:bg-sky-950/30",
    iconClass: "text-sky-600 dark:text-sky-400",
    title: "Info",
  },
  warning: {
    icon: AlertTriangle,
    wrapper: "border-l-amber-500 bg-amber-50 dark:bg-amber-950/30",
    iconClass: "text-amber-600 dark:text-amber-400",
    title: "Warning",
  },
  tip: {
    icon: Lightbulb,
    wrapper: "border-l-emerald-500 bg-emerald-50 dark:bg-emerald-950/30",
    iconClass: "text-emerald-600 dark:text-emerald-400",
    title: "Tip",
  },
  exam: {
    icon: GraduationCap,
    wrapper:
      "border-l-rose-500 bg-rose-50 dark:bg-rose-950/30 ring-1 ring-rose-200/50 dark:ring-rose-800/30",
    iconClass: "text-rose-600 dark:text-rose-400",
    title: "GATE Exam Tip",
  },
} as const;

export function NotesContent({ blocks, className }: NotesContentProps) {
  return (
    <div className={cn("notes-prose", className)}>
      {blocks.map((block, i) => (
        <BlockRenderer key={i} block={block} />
      ))}
    </div>
  );
}

function BlockRenderer({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={block.id ?? slugifyHeading(block.text)}
          className="group flex items-center gap-2 scroll-mt-20"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          id={block.id ?? slugifyHeading(block.text)}
          className="scroll-mt-20"
        >
          {block.text}
        </h3>
      );
    case "h4":
      return <h4 className="scroll-mt-20">{block.text}</h4>;
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
    case "formula":
      return (
        <div className="formula-box">
          <div className="text-base font-semibold leading-relaxed">
            {block.text}
          </div>
          {block.caption ? (
            <div className="mt-1.5 text-xs text-muted-foreground">
              {block.caption}
            </div>
          ) : null}
        </div>
      );
    case "table":
      return (
        <figure className="my-4">
          <div className="overflow-x-auto scroll-pretty rounded-lg border border-border">
            <table>
              <thead>
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption ? (
            <figcaption className="mt-1.5 text-center text-xs text-muted-foreground italic">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "callout": {
      const cfg = calloutConfig[block.variant];
      const Icon = cfg.icon;
      return (
        <div
          className={cn(
            "my-3 flex gap-3 rounded-lg border-l-4 p-3.5",
            cfg.wrapper
          )}
        >
          <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", cfg.iconClass)} />
          <div className="flex-1 text-sm leading-relaxed">
            <div className={cn("mb-0.5 font-semibold", cfg.iconClass)}>
              {cfg.title}
            </div>
            <div className="text-foreground/90">{block.text}</div>
          </div>
        </div>
      );
    }
    case "definition":
      return (
        <div className="my-3 rounded-lg border border-primary/20 bg-primary/5 p-3.5">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="rounded bg-primary/15 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-primary">
              Definition
            </span>
            <span className="font-semibold text-foreground">{block.term}</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
            {block.text}
          </p>
        </div>
      );
    case "hr":
      return <hr />;
    case "steps":
      return (
        <div className="my-4 rounded-lg border border-border bg-muted/30 p-4">
          {block.title ? (
            <div className="mb-3 font-semibold text-foreground">
              {block.title}
            </div>
          ) : null}
          <ol className="relative space-y-3 pl-6">
            <span className="absolute left-[10px] top-1.5 bottom-1.5 w-px bg-border" />
            {block.steps.map((s, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[18px] flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-4 ring-background">
                  {i + 1}
                </span>
                <div className="font-medium text-foreground">{s.label}</div>
                <div className="text-sm text-muted-foreground">{s.detail}</div>
              </li>
            ))}
          </ol>
        </div>
      );
    case "example":
      return (
        <div className="my-3 rounded-lg border border-emerald-500/30 bg-emerald-50/50 p-3.5 dark:bg-emerald-950/20">
          <div className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <ChevronRight className="h-4 w-4" />
            {block.title || "Worked Example"}
          </div>
          <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
            {block.text}
          </p>
        </div>
      );
    case "svg":
      return (
        <figure className="my-4 overflow-hidden rounded-xl border border-violet-300/50 bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4 dark:border-violet-800/40 dark:from-violet-950/20 dark:to-fuchsia-950/20">
          <div
            className="svg-container [&_svg]:max-w-full [&_svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: block.markup }}
          />
          {block.caption ? (
            <figcaption className="mt-2 border-t border-violet-300/40 pt-2 text-center text-[11px] font-medium text-violet-700 dark:text-violet-300">
              <ImageIcon className="mr-1 inline h-3 w-3" />
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "diagram": {
      const visual = getVisual(block.visualId);
      if (!visual) return null;
      const caption = block.caption || visual.caption;
      return (
        <figure className="my-4 overflow-hidden rounded-xl border border-violet-300/50 bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4 dark:border-violet-800/40 dark:from-violet-950/20 dark:to-fuchsia-950/20">
          <div className="mb-2 flex items-center gap-1.5">
            <ImageIcon className="h-3.5 w-3.5 text-violet-600" />
            <h4 className="text-[12px] font-bold tracking-tight text-violet-700 dark:text-violet-300">
              {visual.title}
            </h4>
          </div>
          <div
            className="svg-container [&_svg]:max-w-full [&_svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: visual.svg }}
          />
          {caption ? (
            <figcaption className="mt-2 border-t border-violet-300/40 pt-2 text-center text-[11px] leading-relaxed text-muted-foreground">
              {caption}
            </figcaption>
          ) : null}
        </figure>
      );
    }
    case "chart":
      return <ChartBlock block={block} />;
    case "image":
      return (
        <figure className="my-4">
          <img
            src={block.src}
            alt={block.alt}
            width={block.width}
            className="mx-auto rounded-lg border border-border shadow-sm"
            loading="lazy"
          />
          {block.caption ? (
            <figcaption className="mt-1.5 text-center text-[11px] text-muted-foreground">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    default:
      return null;
  }
}

// ----------------------------------------------------------------
// Simple inline chart renderer (bar / line) — no external chart lib
// ----------------------------------------------------------------

function ChartBlock({
  block,
}: {
  block: Extract<NoteBlock, { type: "chart" }>;
}) {
  const { chartType, title, labels, series, xLabel, yLabel, caption } = block;

  // Compute layout
  const W = 560;
  const H = 280;
  const PAD_L = 50;
  const PAD_B = 40;
  const PAD_T = 20;
  const PAD_R = 20;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;
  const maxVal = Math.max(...series.flatMap((s) => s.values), 1);
  const barWidth = plotW / labels.length / (series.length + 1);

  const colors = ["#8b5cf6", "#f59e0b", "#10b981", "#ef4444", "#3b82f6"];

  return (
    <figure className="my-4 overflow-hidden rounded-xl border border-violet-300/50 bg-gradient-to-br from-violet-50 to-fuchsia-50 p-3 dark:border-violet-800/40 dark:from-violet-950/20 dark:to-fuchsia-950/20">
      <div className="mb-1 text-center text-[12px] font-bold text-violet-700 dark:text-violet-300">
        {title}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxHeight: 320 }}
      >
        {/* Axes */}
        <line
          x1={PAD_L}
          y1={H - PAD_B}
          x2={W - PAD_R}
          y2={H - PAD_B}
          stroke="#334155"
          strokeWidth="1.5"
        />
        <line
          x1={PAD_L}
          y1={PAD_T}
          x2={PAD_L}
          y2={H - PAD_B}
          stroke="#334155"
          strokeWidth="1.5"
        />
        {/* Y axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
          <g key={i}>
            <line
              x1={PAD_L - 4}
              y1={H - PAD_B - t * plotH}
              x2={PAD_L}
              y2={H - PAD_B - t * plotH}
              stroke="#334155"
            />
            <text
              x={PAD_L - 8}
              y={H - PAD_B - t * plotH + 3}
              textAnchor="end"
              fontSize="9"
              fill="#64748b"
            >
              {(t * maxVal).toFixed(0)}
            </text>
          </g>
        ))}
        {/* X axis labels */}
        {labels.map((lab, i) => (
          <text
            key={i}
            x={PAD_L + (i + 0.5) * (plotW / labels.length)}
            y={H - PAD_B + 14}
            textAnchor="middle"
            fontSize="9"
            fill="#64748b"
          >
            {lab}
          </text>
        ))}
        {/* Bars / lines */}
        {chartType === "bar"
          ? series.map((s, si) => {
              const color = s.color || colors[si % colors.length];
              return s.values.map((v, i) => {
                const x =
                  PAD_L +
                  i * (plotW / labels.length) +
                  (si + 0.5) * barWidth +
                  4;
                const h = (v / maxVal) * plotH;
                const y = H - PAD_B - h;
                return (
                  <rect
                    key={`${si}-${i}`}
                    x={x}
                    y={y}
                    width={barWidth - 4}
                    height={h}
                    fill={color}
                    rx="2"
                  />
                );
              });
            })
          : chartType === "line"
          ? series.map((s, si) => {
              const color = s.color || colors[si % colors.length];
              const pts = s.values
                .map((v, i) => {
                  const x = PAD_L + (i + 0.5) * (plotW / labels.length);
                  const y = H - PAD_B - (v / maxVal) * plotH;
                  return `${x},${y}`;
                })
                .join(" ");
              return (
                <g key={si}>
                  <polyline
                    points={pts}
                    fill="none"
                    stroke={color}
                    strokeWidth="2.5"
                  />
                  {s.values.map((v, i) => {
                    const x = PAD_L + (i + 0.5) * (plotW / labels.length);
                    const y = H - PAD_B - (v / maxVal) * plotH;
                    return <circle key={i} cx={x} cy={y} r="3" fill={color} />;
                  })}
                </g>
              );
            })
          : null}
        {/* X/Y labels */}
        {xLabel ? (
          <text
            x={W / 2}
            y={H - 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#0f172a"
          >
            {xLabel}
          </text>
        ) : null}
        {yLabel ? (
          <text
            x={10}
            y={H / 2}
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#0f172a"
            transform={`rotate(-90, 10, ${H / 2})`}
          >
            {yLabel}
          </text>
        ) : null}
        {/* Legend */}
        {series.length > 1 ? (
          <g transform={`translate(${PAD_L + 4}, ${PAD_T + 4})`}>
            {series.map((s, si) => {
              const color = s.color || colors[si % colors.length];
              return (
                <g key={si} transform={`translate(${si * 90}, 0)`}>
                  <rect width="10" height="10" fill={color} />
                  <text
                    x="14"
                    y="9"
                    fontSize="9"
                    fill="#475569"
                  >
                    {s.name.slice(0, 12)}
                  </text>
                </g>
              );
            })}
          </g>
        ) : null}
      </svg>
      {caption ? (
        <figcaption className="mt-1 text-center text-[11px] text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
