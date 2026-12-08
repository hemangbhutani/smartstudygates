import type { Topic, NoteBlock, FormulaEntry, PYQ } from "@/lib/types";
import { getPYQsByTopic } from "@/lib/data/extras";
import { getModule } from "@/lib/data";

// Excalidraw element types (simplified subset)
interface ExcalidrawElement {
  type: string;
  version: number;
  versionNonce: number;
  isDeleted: boolean;
  id: string;
  fillStyle: string;
  strokeWidth: number;
  strokeStyle: string;
  roughness: number;
  opacity: number;
  angle: number;
  x: number;
  y: number;
  strokeColor: string;
  backgroundColor: string;
  width: number;
  height: number;
  seed: number;
  groupIds: string[];
  frameId: null;
  roundness: { type: number } | null;
  boundElements: unknown[];
  updated: number;
  link: null;
  locked: boolean;
  // Text-specific
  text?: string;
  fontSize?: number;
  fontFamily?: number;
  textAlign?: string;
  verticalAlign?: string;
  baseline?: number;
  containerId?: null;
  originalText?: string;
  lineHeight?: number;
  // Arrow-specific
  points?: { x: number; y: number }[];
  lastCommittedPoint?: null;
  startBinding?: null;
  endBinding?: null;
  startArrowhead?: null;
  endArrowhead?: string | null;
}

interface ExcalidrawFile {
  type: "excalidraw";
  version: number;
  source: string;
  elements: ExcalidrawElement[];
  appState: {
    gridSize: null;
    viewBackgroundColor: string;
  };
  files: Record<string, unknown>;
}

// Color palette (Excalidraw default colors)
const COLORS = {
  ink: "#1e1e1e",
  emerald: "#19b984",
  emeraldBg: "#d3f3e6",
  amber: "#ffc107",
  amberBg: "#fff4cc",
  rose: "#e03131",
  roseBg: "#ffe3e3",
  violet: "#7048e8",
  violetBg: "#ebe5ff",
  sky: "#1c7ed6",
  skyBg: "#d0ebff",
  teal: "#0ca678",
  tealBg: "#c3fae8",
  white: "#ffffff",
  gray: "#868e96",
  grayBg: "#f1f3f5",
};

let idCounter = 0;
function genId(): string {
  idCounter++;
  return `el-${idCounter}-${Math.random().toString(36).slice(2, 8)}`;
}

function genSeed(): number {
  return Math.floor(Math.random() * 2000000000);
}

// Text width estimation (rough: ~0.6 * fontSize per char for Helvetica)
function estTextWidth(text: string, fontSize: number): number {
  return Math.ceil(text.length * fontSize * 0.55);
}

function estTextHeight(text: string, fontSize: number, maxWidth: number): number {
  const charsPerLine = Math.floor(maxWidth / (fontSize * 0.55));
  const lines = Math.ceil(text.length / Math.max(1, charsPerLine));
  return lines * fontSize * 1.35;
}

// Create a text element
function textEl(
  text: string,
  x: number,
  y: number,
  opts: {
    fontSize?: number;
    color?: string;
    bg?: string;
    width?: number;
    align?: string;
    fontFamily?: number;
  } = {}
): ExcalidrawElement {
  const fontSize = opts.fontSize || 20;
  const width = opts.width || estTextWidth(text, fontSize) + 20;
  const height = estTextHeight(text, fontSize, width - 20) + 10;
  return {
    type: "text",
    version: 1,
    versionNonce: genSeed(),
    isDeleted: false,
    id: genId(),
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness: 0,
    opacity: 100,
    angle: 0,
    x,
    y,
    strokeColor: opts.color || COLORS.ink,
    backgroundColor: "transparent",
    width,
    height,
    seed: genSeed(),
    groupIds: [],
    frameId: null,
    roundness: null,
    boundElements: [],
    updated: 1,
    link: null,
    locked: false,
    text,
    fontSize,
    fontFamily: opts.fontFamily || 1, // 1 = Virgil (hand-drawn), 2 = Helvetica, 3 = Cascadia
    textAlign: opts.align || "left",
    verticalAlign: "top",
    baseline: fontSize,
    containerId: null,
    originalText: text,
    lineHeight: 1.35,
  };
}

// Create a rectangle (with optional fill + rounded corners)
function rectEl(
  x: number,
  y: number,
  width: number,
  height: number,
  opts: {
    stroke?: string;
    fill?: string;
    fillStyle?: string;
    roughness?: number;
    strokeWidth?: number;
    dashed?: boolean;
  } = {}
): ExcalidrawElement {
  return {
    type: "rectangle",
    version: 1,
    versionNonce: genSeed(),
    isDeleted: false,
    id: genId(),
    fillStyle: opts.fillStyle || "hachure",
    strokeWidth: opts.strokeWidth || 2,
    strokeStyle: opts.dashed ? "dashed" : "solid",
    roughness: opts.roughness !== undefined ? opts.roughness : 1,
    opacity: 100,
    angle: 0,
    x,
    y,
    strokeColor: opts.stroke || COLORS.ink,
    backgroundColor: opts.fill || "transparent",
    width,
    height,
    seed: genSeed(),
    groupIds: [],
    frameId: null,
    roundness: { type: 3 }, // rounded
    boundElements: [],
    updated: 1,
    link: null,
    locked: false,
  };
}

// Create an arrow/line
function arrowEl(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = COLORS.gray
): ExcalidrawElement {
  return {
    type: "arrow",
    version: 1,
    versionNonce: genSeed(),
    isDeleted: false,
    id: genId(),
    fillStyle: "hachure",
    strokeWidth: 2,
    strokeStyle: "solid",
    roughness: 1,
    opacity: 100,
    angle: 0,
    x: x1,
    y: y1,
    strokeColor: color,
    backgroundColor: "transparent",
    width: Math.abs(x2 - x1),
    height: Math.abs(y2 - y1),
    seed: genSeed(),
    groupIds: [],
    frameId: null,
    roundness: { type: 2 },
    boundElements: [],
    updated: 1,
    link: null,
    locked: false,
    points: [
      { x: 0, y: 0 },
      { x: x2 - x1, y: y2 - y1 },
    ],
    lastCommittedPoint: null,
    startBinding: null,
    endBinding: null,
    startArrowhead: null,
    endArrowhead: "arrow",
  };
}

// Create an ellipse
function ellipseEl(
  x: number,
  y: number,
  width: number,
  height: number,
  opts: { stroke?: string; fill?: string } = {}
): ExcalidrawElement {
  return {
    type: "ellipse",
    version: 1,
    versionNonce: genSeed(),
    isDeleted: false,
    id: genId(),
    fillStyle: "hachure",
    strokeWidth: 2,
    strokeStyle: "solid",
    roughness: 1,
    opacity: 100,
    angle: 0,
    x,
    y,
    strokeColor: opts.stroke || COLORS.ink,
    backgroundColor: opts.fill || "transparent",
    width,
    height,
    seed: genSeed(),
    groupIds: [],
    frameId: null,
    roundness: null,
    boundElements: [],
    updated: 1,
    link: null,
    locked: false,
  };
}

// Wrap text to a max width
function wrapText(text: string, maxWidth: number, fontSize: number): string {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (estTextWidth(test, fontSize) > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.join("\n");
}

interface LayoutState {
  x: number;
  y: number;
  maxWidth: number;
  elements: ExcalidrawElement[];
}

const PAGE_MARGIN = 50;
const CONTENT_WIDTH = 700;

/**
 * Convert a topic's notes into Excalidraw JSON format.
 * Creates a visual mind-map / hand-drawn note layout.
 */
export function topicToExcalidraw(topic: Topic): ExcalidrawFile {
  idCounter = 0;
  const elements: ExcalidrawElement[] = [];
  const state: LayoutState = {
    x: PAGE_MARGIN,
    y: PAGE_MARGIN,
    maxWidth: CONTENT_WIDTH,
    elements,
  };

  const mod = getModule(topic.moduleId);

  // === TITLE BLOCK ===
  const titleText = topic.title;
  const titleW = Math.min(state.maxWidth, estTextWidth(titleText, 36) + 40);
  elements.push(rectEl(state.x, state.y, titleW, 60, {
    stroke: COLORS.emerald,
    fill: COLORS.emeraldBg,
    fillStyle: "solid",
    roughness: 1,
    strokeWidth: 3,
  }));
  elements.push(
    textEl(titleText, state.x + 15, state.y + 15, {
      fontSize: 28,
      color: COLORS.ink,
      width: titleW - 30,
      fontFamily: 1, // hand-drawn font
    })
  );
  state.y += 80;

  // Module/subject info
  const infoText = `${mod?.title || ""} · ${topic.readingTime} min read`;
  elements.push(
    textEl(infoText, state.x + 10, state.y, {
      fontSize: 14,
      color: COLORS.gray,
      width: state.maxWidth - 20,
    })
  );
  state.y += 30;

  // Summary
  if (topic.summary) {
    const summaryWrapped = wrapText(topic.summary, state.maxWidth - 30, 16);
    const summaryH = estTextHeight(summaryWrapped, 16, state.maxWidth - 30) + 20;
    elements.push(rectEl(state.x, state.y, state.maxWidth, summaryH, {
      stroke: COLORS.sky,
      fill: COLORS.skyBg,
      fillStyle: "solid",
      roughness: 0,
    }));
    elements.push(
      textEl(summaryWrapped, state.x + 15, state.y + 10, {
        fontSize: 16,
        color: COLORS.ink,
        width: state.maxWidth - 30,
        fontFamily: 2, // clean font for readability
      })
    );
    state.y += summaryH + 20;
  }

  // Gate tags
  if (topic.gateTags.length > 0) {
    const tagsText = topic.gateTags.map((t) => `#${t}`).join("  ");
    elements.push(
      textEl(tagsText, state.x + 10, state.y, {
        fontSize: 13,
        color: COLORS.violet,
        width: state.maxWidth - 20,
        fontFamily: 2,
      })
    );
    state.y += 25;
  }

  // Separator
  state.y += 15;

  // === NOTE BLOCKS ===
  for (const block of topic.content) {
    renderBlock(block, state);
  }

  // === FORMULAS SECTION ===
  if (topic.formulas && topic.formulas.length > 0) {
    state.y += 20;
    elements.push(rectEl(state.x, state.y, state.maxWidth, 40, {
      stroke: COLORS.amber,
      fill: COLORS.amberBg,
      fillStyle: "solid",
      roughness: 1,
      strokeWidth: 2,
    }));
    elements.push(
      textEl("📐 Key Formulas", state.x + 15, state.y + 8, {
        fontSize: 20,
        color: COLORS.ink,
        width: state.maxWidth - 30,
        fontFamily: 1,
      })
    );
    state.y += 55;

    for (const f of topic.formulas) {
      const formulaText = `${f.name}:\n  ${f.expression}${f.description ? `\n  (${f.description})` : ""}`;
      const wrapped = wrapText(formulaText, state.maxWidth - 30, 15);
      const fH = estTextHeight(wrapped, 15, state.maxWidth - 30) + 20;
      elements.push(rectEl(state.x, state.y, state.maxWidth, fH, {
        stroke: COLORS.amber,
        fill: "transparent",
        fillStyle: "hachure",
        roughness: 1,
        dashed: true,
      }));
      elements.push(
        textEl(wrapped, state.x + 15, state.y + 10, {
          fontSize: 15,
          color: COLORS.ink,
          width: state.maxWidth - 30,
          fontFamily: 3, // monospace for formulas
        })
      );
      state.y += fH + 8;
    }
  }

  // === QUICK REVISION POINTS ===
  if (topic.quickPoints && topic.quickPoints.length > 0) {
    state.y += 20;
    elements.push(rectEl(state.x, state.y, state.maxWidth, 40, {
      stroke: COLORS.teal,
      fill: COLORS.tealBg,
      fillStyle: "solid",
      roughness: 1,
      strokeWidth: 2,
    }));
    elements.push(
      textEl("✅ Quick Revision", state.x + 15, state.y + 8, {
        fontSize: 20,
        color: COLORS.ink,
        width: state.maxWidth - 30,
        fontFamily: 1,
      })
    );
    state.y += 55;

    for (let i = 0; i < topic.quickPoints.length; i++) {
      const point = topic.quickPoints[i];
      const bulletText = `▸ ${point}`;
      const wrapped = wrapText(bulletText, state.maxWidth - 30, 15);
      const pH = estTextHeight(wrapped, 15, state.maxWidth - 30) + 12;
      elements.push(
        textEl(wrapped, state.x + 10, state.y, {
          fontSize: 15,
          color: COLORS.ink,
          width: state.maxWidth - 20,
          fontFamily: 2,
        })
      );
      state.y += pH + 5;
    }
  }

  // === EMBEDDED PYQs ===
  const pyqs = getPYQsByTopic(topic.id);
  if (pyqs.length > 0) {
    state.y += 25;
    elements.push(rectEl(state.x, state.y, state.maxWidth, 40, {
      stroke: COLORS.rose,
      fill: COLORS.roseBg,
      fillStyle: "solid",
      roughness: 1,
      strokeWidth: 2,
    }));
    elements.push(
      textEl(`📝 GATE PYQs (${pyqs.length})`, state.x + 15, state.y + 8, {
        fontSize: 20,
        color: COLORS.ink,
        width: state.maxWidth - 30,
        fontFamily: 1,
      })
    );
    state.y += 55;

    for (let i = 0; i < pyqs.length; i++) {
      const p = pyqs[i];
      const qText = `Q${i + 1} [${p.year} · ${p.marks}m · ${p.type.toUpperCase()}]:\n${p.question}\n\nAns: ${p.correctAnswer}\n${p.explanation}`;
      const wrapped = wrapText(qText, state.maxWidth - 30, 14);
      const qH = estTextHeight(wrapped, 14, state.maxWidth - 30) + 20;
      elements.push(rectEl(state.x, state.y, state.maxWidth, qH, {
        stroke: COLORS.rose,
        fill: "transparent",
        fillStyle: "hachure",
        roughness: 1,
      }));
      elements.push(
        textEl(wrapped, state.x + 15, state.y + 10, {
          fontSize: 14,
          color: COLORS.ink,
          width: state.maxWidth - 30,
          fontFamily: 2,
        })
      );
      state.y += qH + 10;
    }
  }

  return {
    type: "excalidraw",
    version: 2,
    source: "GATE ES 2027 Notes App",
    elements,
    appState: {
      gridSize: null,
      viewBackgroundColor: COLORS.white,
    },
    files: {},
  };
}

function renderBlock(block: NoteBlock, state: LayoutState) {
  const { x, maxWidth } = state;

  switch (block.type) {
    case "h2": {
      const h2W = Math.min(maxWidth, estTextWidth(block.text, 24) + 30);
      elements_push(state, rectEl(x, state.y, h2W, 40, {
        stroke: COLORS.violet,
        fill: COLORS.violetBg,
        fillStyle: "solid",
        roughness: 1,
        strokeWidth: 2,
      }));
      elements_push(state, textEl(block.text, x + 12, state.y + 8, {
        fontSize: 22,
        color: COLORS.ink,
        width: h2W - 20,
        fontFamily: 1,
      }));
      state.y += 55;
      break;
    }
    case "h3": {
      elements_push(state, textEl(block.text, x + 5, state.y, {
        fontSize: 18,
        color: COLORS.violet,
        width: maxWidth - 10,
        fontFamily: 1,
      }));
      state.y += 30;
      break;
    }
    case "h4": {
      elements_push(state, textEl(block.text, x + 5, state.y, {
        fontSize: 16,
        color: COLORS.teal,
        width: maxWidth - 10,
        fontFamily: 2,
      }));
      state.y += 25;
      break;
    }
    case "p": {
      const wrapped = wrapText(block.text, maxWidth - 20, 15);
      const pH = estTextHeight(wrapped, 15, maxWidth - 20) + 10;
      elements_push(state, textEl(wrapped, x + 5, state.y, {
        fontSize: 15,
        color: COLORS.ink,
        width: maxWidth - 10,
        fontFamily: 2,
      }));
      state.y += pH + 8;
      break;
    }
    case "ul": {
      for (const item of block.items) {
        const text = `• ${item}`;
        const wrapped = wrapText(text, maxWidth - 30, 15);
        const iH = estTextHeight(wrapped, 15, maxWidth - 30) + 8;
        elements_push(state, textEl(wrapped, x + 15, state.y, {
          fontSize: 15,
          color: COLORS.ink,
          width: maxWidth - 30,
          fontFamily: 2,
        }));
        state.y += iH;
      }
      state.y += 8;
      break;
    }
    case "ol": {
      for (let i = 0; i < block.items.length; i++) {
        const text = `${i + 1}. ${block.items[i]}`;
        const wrapped = wrapText(text, maxWidth - 30, 15);
        const iH = estTextHeight(wrapped, 15, maxWidth - 30) + 8;
        elements_push(state, textEl(wrapped, x + 15, state.y, {
          fontSize: 15,
          color: COLORS.ink,
          width: maxWidth - 30,
          fontFamily: 2,
        }));
        state.y += iH;
      }
      state.y += 8;
      break;
    }
    case "formula": {
      const fText = block.caption
        ? `${block.text}\n(${block.caption})`
        : block.text;
      const wrapped = wrapText(fText, maxWidth - 30, 15);
      const fH = estTextHeight(wrapped, 15, maxWidth - 30) + 20;
      elements_push(state, rectEl(x, state.y, maxWidth, fH, {
        stroke: COLORS.amber,
        fill: COLORS.amberBg,
        fillStyle: "cross-hatch",
        roughness: 1,
        dashed: false,
      }));
      elements_push(state, textEl(wrapped, x + 15, state.y + 10, {
        fontSize: 15,
        color: COLORS.ink,
        width: maxWidth - 30,
        fontFamily: 3, // monospace
      }));
      state.y += fH + 10;
      break;
    }
    case "table": {
      const cols = block.headers.length;
      const colW = Math.floor(maxWidth / cols);
      let rowY = state.y;
      // Header row
      for (let c = 0; c < cols; c++) {
        elements_push(state, rectEl(x + c * colW, rowY, colW, 35, {
          stroke: COLORS.sky,
          fill: COLORS.skyBg,
          fillStyle: "solid",
          roughness: 0,
          strokeWidth: 2,
        }));
        const hWrapped = wrapText(block.headers[c], colW - 10, 13);
        elements_push(state, textEl(hWrapped, x + c * colW + 5, rowY + 8, {
          fontSize: 13,
          color: COLORS.ink,
          width: colW - 10,
          align: "center",
          fontFamily: 2,
        }));
      }
      rowY += 35;
      // Data rows
      for (const row of block.rows) {
        let maxCellH = 35;
        for (let c = 0; c < cols; c++) {
          const cellText = row[c] || "";
          const cWrapped = wrapText(cellText, colW - 10, 13);
          const cH = estTextHeight(cWrapped, 13, colW - 10) + 16;
          if (cH > maxCellH) maxCellH = cH;
        }
        for (let c = 0; c < cols; c++) {
          const cellText = row[c] || "";
          const cWrapped = wrapText(cellText, colW - 10, 13);
          elements_push(state, rectEl(x + c * colW, rowY, colW, maxCellH, {
            stroke: COLORS.gray,
            fill: "transparent",
            fillStyle: "hachure",
            roughness: 1,
            strokeWidth: 1,
          }));
          elements_push(state, textEl(cWrapped, x + c * colW + 5, rowY + 8, {
            fontSize: 13,
            color: COLORS.ink,
            width: colW - 10,
            fontFamily: 2,
          }));
        }
        rowY += maxCellH;
      }
      state.y = rowY + 15;
      break;
    }
    case "callout": {
      const colorMap: Record<string, { stroke: string; fill: string; emoji: string }> = {
        info: { stroke: COLORS.sky, fill: COLORS.skyBg, emoji: "ℹ️" },
        warning: { stroke: COLORS.amber, fill: COLORS.amberBg, emoji: "⚠️" },
        tip: { stroke: COLORS.emerald, fill: COLORS.emeraldBg, emoji: "💡" },
        exam: { stroke: COLORS.rose, fill: COLORS.roseBg, emoji: "🎯" },
      };
      const cfg = colorMap[block.variant] || colorMap.info;
      const fullText = `${cfg.emoji} ${block.text}`;
      const wrapped = wrapText(fullText, maxWidth - 30, 15);
      const cH = estTextHeight(wrapped, 15, maxWidth - 30) + 20;
      elements_push(state, rectEl(x, state.y, maxWidth, cH, {
        stroke: cfg.stroke,
        fill: cfg.fill,
        fillStyle: "solid",
        roughness: 1,
        strokeWidth: 2,
      }));
      elements_push(state, textEl(wrapped, x + 15, state.y + 10, {
        fontSize: 15,
        color: COLORS.ink,
        width: maxWidth - 30,
        fontFamily: 2,
      }));
      state.y += cH + 12;
      break;
    }
    case "definition": {
      const fullText = `📖 ${block.term}\n${block.text}`;
      const wrapped = wrapText(fullText, maxWidth - 30, 15);
      const dH = estTextHeight(wrapped, 15, maxWidth - 30) + 20;
      elements_push(state, rectEl(x, state.y, maxWidth, dH, {
        stroke: COLORS.violet,
        fill: COLORS.violetBg,
        fillStyle: "solid",
        roughness: 0,
        strokeWidth: 2,
        dashed: true,
      }));
      elements_push(state, textEl(wrapped, x + 15, state.y + 10, {
        fontSize: 15,
        color: COLORS.ink,
        width: maxWidth - 30,
        fontFamily: 2,
      }));
      state.y += dH + 12;
      break;
    }
    case "steps": {
      if (block.title) {
        elements_push(state, textEl(block.title, x + 5, state.y, {
          fontSize: 16,
          color: COLORS.teal,
          width: maxWidth - 10,
          fontFamily: 1,
        }));
        state.y += 25;
      }
      for (let i = 0; i < block.steps.length; i++) {
        const s = block.steps[i];
        const fullText = `${i + 1}. ${s.label}\n   ${s.detail}`;
        const wrapped = wrapText(fullText, maxWidth - 40, 14);
        const sH = estTextHeight(wrapped, 14, maxWidth - 40) + 15;
        // Circle with step number
        elements_push(state, ellipseEl(x + 5, state.y + 5, 24, 24, {
          stroke: COLORS.teal,
          fill: COLORS.tealBg,
        }));
        elements_push(state, textEl(String(i + 1), x + 10, state.y + 8, {
          fontSize: 14,
          color: COLORS.ink,
          width: 20,
          align: "center",
          fontFamily: 2,
        }));
        elements_push(state, textEl(wrapped, x + 40, state.y, {
          fontSize: 14,
          color: COLORS.ink,
          width: maxWidth - 50,
          fontFamily: 2,
        }));
        state.y += sH;
      }
      state.y += 10;
      break;
    }
    case "example": {
      const fullText = `${block.title || "Example"}:\n${block.text}`;
      const wrapped = wrapText(fullText, maxWidth - 30, 14);
      const eH = estTextHeight(wrapped, 14, maxWidth - 30) + 20;
      elements_push(state, rectEl(x, state.y, maxWidth, eH, {
        stroke: COLORS.emerald,
        fill: COLORS.emeraldBg,
        fillStyle: "hachure",
        roughness: 1,
        strokeWidth: 2,
        dashed: true,
      }));
      elements_push(state, textEl(wrapped, x + 15, state.y + 10, {
        fontSize: 14,
        color: COLORS.ink,
        width: maxWidth - 30,
        fontFamily: 2,
      }));
      state.y += eH + 12;
      break;
    }
    case "hr": {
      state.y += 10;
      elements_push(state, arrowEl(x, state.y, x + maxWidth, state.y, COLORS.gray));
      state.y += 20;
      break;
    }
    default:
      break;
  }
}

// Helper to push to state.elements
function elements_push(state: LayoutState, el: ExcalidrawElement) {
  state.elements.push(el);
}

/** Download an Excalidraw JSON file. */
export function downloadExcalidraw(topic: Topic) {
  const exc = topicToExcalidraw(topic);
  const json = JSON.stringify(exc, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${topic.slug}.excalidraw`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
