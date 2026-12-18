"use client";

// ============================================================
// GATE ES 2027 · SMART STUDY · QUESTION FIGURES
// ------------------------------------------------------------
// Renders the on-screen diagram for figure-questions (SmartQ
// `figure: { kind, caption }`). Pure inline SVG — self-contained,
// no external images — so every picture-question shows the
// picture on screen, in practice, test, gap-fix, interleave and
// the chapter drill alike. Diagram content is exam-accurate:
//   · plume-fumigation — inversion lid above stack top, unstable
//     air below the lid, plume trapped and mixed down to ground
//   · lapse-rates — T–h diagram, DALR −10 / ELR −8 / SALR −6
//   · best-section-rect — b = 2y half-square, R = y/2
//   · froude-regimes — Fr<1 / Fr=1 / Fr>1 panels
//   · unit-hydrograph — 1 cm direct-runoff response over base flow
//   · db-distance — −6 dB per distance doubling (point source)
//   · esp — plates + discharge electrode + Deutsch flow
//   · laminar-profile — parabolic u, umax = 2·Vavg
//   · barge-bm — waterplane I over displaced V, BM = I/V
// ============================================================

import * as React from "react";

const S = {
  line: "stroke-slate-500 dark:stroke-slate-400",
  faint: "stroke-slate-300 dark:stroke-slate-600",
  water: "fill-cyan-100 dark:fill-cyan-950/60 stroke-cyan-400 dark:stroke-cyan-700",
  plume: "fill-amber-200/70 stroke-amber-500 dark:fill-amber-900/40 dark:stroke-amber-600",
  danger: "stroke-rose-500 dark:stroke-rose-400",
  ok: "stroke-emerald-500 dark:stroke-emerald-400",
  txt: "fill-slate-600 dark:fill-slate-300",
  lbl: "fill-slate-500 dark:fill-slate-400",
  hot: "fill-rose-500 dark:fill-rose-400",
};

function Txt(p: React.SVGProps<SVGTextElement>) {
  return <text fontSize="9" className={S.txt} {...p} />;
}

// ---------------- individual diagrams ----------------

function PlumeFumigation() {
  return (
    <svg viewBox="0 0 320 150" className="h-auto w-full max-w-[340px]" role="img" aria-label="Fumigation plume diagram">
      {/* stable air above the inversion lid */}
      <rect x="0" y="0" width="320" height="22" className="fill-slate-100 dark:fill-slate-800/60" />
      <Txt x="8" y="14">stable air</Txt>
      {/* inversion lid ABOVE the stack top */}
      <line x1="0" y1="24" x2="320" y2="24" className={`${S.danger}`} strokeWidth="2" strokeDasharray="7 5" />
      <Txt x="140" y="36" className={S.hot}>inversion lid (above stack top)</Txt>
      {/* unstable air below the lid */}
      {[24, 64, 104, 144, 184, 224, 264, 304].map((x, i) => (
        <path key={x} d={`M${x} ${46 + (i % 3) * 4} q4 4 0 8 q-4 4 0 8 q4 4 0 8`} className={`fill-none ${S.faint}`} strokeWidth="1" />
      ))}
      <Txt x="8" y="58">unstable air (turbulent)</Txt>
      {/* ground */}
      <line x1="0" y1="132" x2="320" y2="132" className={`${S.line}`} strokeWidth="2" />
      <Txt x="6" y="145">ground level</Txt>
      {/* stack — top BELOW the lid */}
      <rect x="40" y="44" width="14" height="88" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400" strokeWidth="1.5" />
      <Txt x="24" y="42">stack</Txt>
      {/* plume: emitted at stack top (under the lid), trapped, mixed down to ground */}
      <path d="M54 48 C 74 30, 98 28, 116 32 C 134 36, 138 52, 136 70 C 134 90, 126 114, 118 132" className={`${S.plume}`} strokeWidth="2.5" fill="none" />
      <path d="M54 48 C 68 34, 88 32, 102 40 C 114 48, 118 66, 116 84 C 114 106, 108 122, 104 132" className={`${S.plume} opacity-70`} strokeWidth="1.8" fill="none" />
      {/* turbulent down-mixing arrows (fumigation) */}
      <path d="M154 52 l0 30" className={`${S.danger} fill-none`} strokeWidth="2" markerEnd="url(#ah)" />
      <path d="M172 66 l0 30" className={`${S.danger} fill-none`} strokeWidth="1.6" markerEnd="url(#ah)" />
      {/* ground-level concentration */}
      <ellipse cx="112" cy="132" rx="52" ry="7" className={`${S.plume}`} />
      <Txt x="150" y="126">worst ground-level concentration</Txt>
      <defs>
        <marker id="ah" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 z" className={S.hot} />
        </marker>
      </defs>
    </svg>
  );
}

function LapseRates() {
  // T on x (right = warmer), altitude on y (up). Cooling-with-height lines lean LEFT going up.
  return (
    <svg viewBox="0 0 320 170" className="h-auto w-full max-w-[340px]" role="img" aria-label="Lapse rate diagram">
      {/* axes */}
      <line x1="30" y1="140" x2="300" y2="140" className={`${S.line}`} strokeWidth="1.5" />
      <line x1="30" y1="140" x2="30" y2="10" className={`${S.line}`} strokeWidth="1.5" />
      <Txt x="160" y="158">temperature T →</Txt>
      <Txt x="4" y="12" transform="rotate(-90 10 80)">altitude ↑</Txt>
      {/* common surface point */}
      <circle cx="230" cy="140" r="3" className={S.hot} />
      {/* DALR −10 (steepest left lean) */}
      <line x1="230" y1="140" x2="110" y2="30" className={`${S.danger} fill-none`} strokeWidth="2.5" />
      {/* ELR −8 (middle) */}
      <line x1="230" y1="140" x2="134" y2="30" className={`${S.plume} fill-none`} strokeWidth="2.5" />
      {/* SALR −6 (least steep) */}
      <line x1="230" y1="140" x2="158" y2="30" className={`${S.ok} fill-none`} strokeWidth="2.5" />
      <Txt x="18" y="26" className={S.hot}>DALR −10 °C/km</Txt>
      <Txt x="112" y="14" className={S.txt}>ELR −8 °C/km</Txt>
      <Txt x="180" y="26" className={S.ok}>SALR −6 °C/km</Txt>
      <Txt x="196" y="146" fontSize="8">surface T</Txt>
      <Txt x="34" y="112" fontSize="8" className={S.lbl}>steeper than DALR → absolutely unstable</Txt>
      <Txt x="34" y="92" fontSize="8" className={S.lbl}>between SALR &amp; DALR → conditional</Txt>
      <Txt x="34" y="72" fontSize="8" className={S.lbl}>shallower than SALR → absolutely stable</Txt>
    </svg>
  );
}

function BestSectionRect() {
  return (
    <svg viewBox="0 0 320 160" className="h-auto w-full max-w-[320px]" role="img" aria-label="Best hydraulic rectangular section">
      {/* channel walls */}
      <path d="M40 20 L40 130 L280 130 L280 20" className={`${S.line} fill-none`} strokeWidth="2" />
      {/* water — depth y, width b = 2y */}
      <rect x="41" y="65" width="238" height="65" className={`${S.water}`} strokeWidth="0" />
      {/* half-square diagonal (b = 2y ⇒ flowing half of a square) */}
      <line x1="41" y1="130" x2="280" y2="65" className={`${S.faint} fill-none`} strokeWidth="1" strokeDasharray="5 4" />
      <Txt x="150" y="150">b = 2y · half of a square, flowing</Txt>
      {/* dimension y */}
      <line x1="300" y1="65" x2="300" y2="130" className={`${S.line}`} strokeWidth="1.5" />
      <Txt x="304" y="102">y</Txt>
      <Txt x="304" y="30">b</Txt>
      <line x1="41" y1="18" x2="279" y2="18" className={`${S.line}`} strokeWidth="1.5" />
      {/* labels */}
      <Txt x="46" y="60">y</Txt>
      <Txt x="52" y="106" fontSize="8">A = b·y = 2y²</Txt>
      <Txt x="52" y="116" fontSize="8">P = b + 2y = 4y · R = A/P = y/2</Txt>
    </svg>
  );
}

function FroudeRegimes() {
  const panel = (
    x: number,
    label: string,
    fr: string,
    depth: number,
    waves: string,
    arrowW: number
  ) => (
    <g key={label}>
      <path d={`M${x} 30 L${x} 120 L${x + 88} 120 L${x + 88} 30`} className={`${S.line} fill-none`} strokeWidth="1.8" />
      <rect x={x + 1} y={120 - depth} width="86" height={depth} className={`${S.water}`} strokeWidth="0" />
      <path d={waves} className={`${S.faint} fill-none`} strokeWidth="1" />
      <path d={`M${x + 8} ${124 - depth / 2} l${arrowW} 0`} className={`${S.plume} fill-none`} strokeWidth="2.5" />
      <Txt x={x + 4} y={24}>{label}</Txt>
      <Txt x={x + 4} y={136}>{fr}</Txt>
    </g>
  );
  return (
    <svg viewBox="0 0 320 150" className="h-auto w-full max-w-[340px]" role="img" aria-label="Froude regimes">
      {panel(8, "subcritical", "Fr < 1 · deep, slow", 62, "M10 66 q6 -6 12 0 q6 6 12 0 q6 -6 12 0 q6 6 12 0 q6 -6 12 0 q6 6 12 0 q6 -6 12 0 q6 6 12 0 q6 -6 12 0 q6 6 12 0", 60)}
      {panel(116, "critical", "Fr = 1 · yc, Ec min", 42, "M120 84 q10 -14 22 0 q10 14 22 0 q10 -14 22 0", 60)}
      {panel(224, "supercritical", "Fr > 1 · thin, fast", 18, "M228 106 q5 -4 10 0 q5 4 10 0 q5 -4 10 0 q5 4 10 0 q5 -4 10 0 q5 4 10 0 q5 -4 10 0", 72)}
    </svg>
  );
}

function UnitHydrograph() {
  // Q vs t: bell-shaped DRH above a dashed base-flow line; rainfall block D.
  const bell = "M40 118 C 70 118, 78 112, 92 84 C 106 56, 112 34, 128 34 C 144 34, 150 56, 164 84 C 178 112, 186 118, 216 118";
  return (
    <svg viewBox="0 0 320 170" className="h-auto w-full max-w-[340px]" role="img" aria-label="Unit hydrograph">
      {/* rainfall block */}
      <rect x="40" y="14" width="26" height="16" className="fill-sky-200 stroke-sky-400 dark:fill-sky-900/60 dark:stroke-sky-700" />
      <Txt x="72" y="24">1 cm rainfall excess · duration D</Txt>
      {/* axes */}
      <line x1="32" y1="126" x2="300" y2="126" className={`${S.line}`} strokeWidth="1.5" />
      <line x1="32" y1="126" x2="32" y2="34" className={`${S.line}`} strokeWidth="1.5" />
      <Txt x="286" y="140">t</Txt>
      <Txt x="6" y="30" transform="rotate(-90 14 60)">Q</Txt>
      {/* base flow */}
      <line x1="32" y1="118" x2="300" y2="118" className={`${S.faint}`} strokeWidth="1" strokeDasharray="4 4" />
      <Txt x="218" y="114" fontSize="8" className={S.lbl}>base flow (separated)</Txt>
      {/* UH bell */}
      <path d={`${bell} L216 118 L40 118 Z`} className={`${S.plume} fill-none`} strokeWidth="2.5" />
      <path d={`${bell} L216 118 L40 118 Z`} className="fill-amber-100/40 stroke-none dark:fill-amber-900/20" />
      <circle cx="128" cy="34" r="3" className={S.hot} />
      <Txt x="132" y="30">peak</Txt>
      <Txt x="46" y="138" fontSize="8">area = 1 cm of direct runoff over the catchment</Txt>
      <Txt x="60" y="62" fontSize="8" className={S.lbl}>direct-runoff hydrograph (UH)</Txt>
    </svg>
  );
}

function DbDistance() {
  return (
    <svg viewBox="0 0 320 150" className="h-auto w-full max-w-[320px]" role="img" aria-label="Point source distance attenuation">
      {/* axes: L vs distance (r, 2r marks) */}
      <line x1="40" y1="118" x2="300" y2="118" className={`${S.line}`} strokeWidth="1.5" />
      <line x1="40" y1="118" x2="40" y2="24" className={`${S.line}`} strokeWidth="1.5" />
      <Txt x="286" y="134">distance →</Txt>
      <Txt x="12" y="20">L (dB)</Txt>
      {/* source */}
      <circle cx="40" cy="118" r="4" className={S.hot} />
      <Txt x="30" y="112">point source</Txt>
      {/* level line with −6 dB drop per doubling */}
      <line x1="40" y1="48" x2="290" y2="66" className={`${S.plume} fill-none`} strokeWidth="2.5" />
      <line x1="40" y1="48" x2="40" y2="118" className={`${S.faint}`} strokeWidth="1" strokeDasharray="3 3" />
      {/* r mark: 60 dB */}
      <line x1="110" y1="118" x2="110" y2="62" className={`${S.faint}`} strokeWidth="1" strokeDasharray="3 3" />
      <Txt x="98" y="132">r</Txt>
      <Txt x="62" y="42">60 dB at r</Txt>
      {/* 2r mark: 54 dB */}
      <line x1="220" y1="118" x2="220" y2="84" className={`${S.faint}`} strokeWidth="1" strokeDasharray="3 3" />
      <Txt x="212" y="132">2r</Txt>
      <Txt x="200" y="80">54 dB at 2r</Txt>
      {/* drop annotation */}
      <Txt x="128" y="104" fontSize="8" className={S.lbl}>point source: −6 dB per doubling</Txt>
      <Txt x="128" y="94" fontSize="8" className={S.lbl}>(line source: only −3 dB)</Txt>
    </svg>
  );
}

function Esp() {
  return (
    <svg viewBox="0 0 320 160" className="h-auto w-full max-w-[340px]" role="img" aria-label="Electrostatic precipitator">
      {/* gas flow */}
      <Txt x="6" y="80">gas →</Txt>
      <path d="M14 86 l30 0" className={`${S.faint} fill-none`} strokeWidth="2" />
      {/* grounded collector plates */}
      <rect x="64" y="34" width="10" height="100" className="fill-slate-300 stroke-slate-500 dark:fill-slate-600 dark:stroke-slate-300" strokeWidth="1.5" />
      <rect x="246" y="34" width="10" height="100" className="fill-slate-300 stroke-slate-500 dark:fill-slate-600 dark:stroke-slate-300" strokeWidth="1.5" />
      <Txt x="42" y="28">grounded plate (+)</Txt>
      <Txt x="246" y="28">grounded plate (+)</Txt>
      {/* dust layer on plates */}
      <rect x="74" y="34" width="4" height="100" className={S.hot} opacity="0.7" />
      <rect x="242" y="34" width="4" height="100" className={S.hot} opacity="0.7" />
      <Txt x="120" y="152">dust layer (rapped off periodically)</Txt>
      {/* discharge electrode wires */}
      {[104, 136, 168, 200, 232].map((x) => (
        <g key={x}>
          <circle cx={x} cy="84" r="4" className={S.hot} />
          <path d={`M${x} 40 q4 44 0 88`} className={`${S.danger} fill-none`} strokeWidth="1" strokeDasharray="2 2" />
        </g>
      ))}
      <Txt x="120" y="16">discharge electrodes (−40 to −60 kV)</Txt>
      {/* corona + migration arrows */}
      {[104, 168, 232].map((x) => (
        <path key={x} d={`M${x} 84 l${x > 200 ? 28 : x < 120 ? -28 : 0} ${x === 168 ? 0 : 0}`} className={`${S.plume} fill-none`} strokeWidth="1.5" markerEnd="url(#a2)" />
      ))}
      <Txt x="106" y="140" fontSize="8" className={S.lbl}>charged particles migrate at drift velocity w</Txt>
      {/* clean gas out */}
      <path d="M256 86 l52 0" className={`${S.ok} fill-none`} strokeWidth="2" />
      <Txt x="264" y="80" className={S.ok}>clean gas</Txt>
      <defs>
        <marker id="a2" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 z" className="fill-amber-500 dark:fill-amber-600" />
        </marker>
      </defs>
    </svg>
  );
}

function LaminarProfile() {
  // pipe cross-section with parabolic velocity profile.
  const R = 52;
  const cx = 160;
  const cy = 84;
  return (
    <svg viewBox="0 0 320 170" className="h-auto w-full max-w-[340px]" role="img" aria-label="Laminar velocity profile">
      {/* pipe wall */}
      <circle cx={cx} cy={cy} r={R + 6} className="fill-slate-200 stroke-slate-500 dark:fill-slate-700/60 dark:stroke-slate-400" strokeWidth="2" />
      {/* water */}
      <circle cx={cx} cy={cy} r={R} className={`${S.water}`} strokeWidth="1" />
      {/* parabolic profile along the horizontal diameter */}
      <path d={`M${cx - R} ${cy} C ${cx - R / 2} ${cy - 40}, ${cx + R / 2} ${cy - 40}, ${cx + R} ${cy}`} className={`${S.plume} fill-none`} strokeWidth="3" />
      <path d={`M${cx - R} ${cy} C ${cx - R / 2} ${cy - 40}, ${cx + R / 2} ${cy - 40}, ${cx + R} ${cy} L${cx - R} ${cy} Z`} className="fill-amber-200/40 stroke-none dark:fill-amber-900/20" />
      {/* centreline */}
      <line x1={cx - R - 10} y1={cy} x2={cx + R + 10} y2={cy} className={`${S.faint}`} strokeWidth="1" strokeDasharray="4 4" />
      {/* velocity vectors */}
      {[0, 13, 26, 39, 52, 65, 78].map((off, i) => {
        const x = cx - R + 13 + off;
        const half = Math.max(2, 40 * (1 - Math.pow((x - cx) / R, 2)));
        return <line key={i} x1={x} y1={cy} x2={x} y2={cy - half} className={`${S.plume} fill-none`} strokeWidth="1.6" />;
      })}
      {/* labels */}
      <Txt x={cx + 8} y={cy - 44}>umax</Txt>
      <circle cx={cx} cy={cy - 40} r="2.5" className={S.hot} />
      <Txt x={cx - 20} y={cy + 4} fontSize="8" className={S.lbl}>Vavg = umax/2</Txt>
      <Txt x="66" y="158">parabolic profile: u(r) = umax·(1 − r²/R²) · α = 2.0</Txt>
    </svg>
  );
}

function BargeBm() {
  return (
    <svg viewBox="0 0 320 170" className="h-auto w-full max-w-[340px]" role="img" aria-label="Barge metacentric radius">
      {/* waterplane plan view (left) */}
      <rect x="18" y="24" width="80" height="56" className={`${S.water}`} strokeWidth="1.5" />
      <Txt x="18" y="16">waterplane · I = b·L³/12 = 12 m⁴</Txt>
      <line x1="18" y1="52" x2="98" y2="52" className={`${S.faint}`} strokeWidth="1" strokeDasharray="4 3" />
      <Txt x="46" y="96">plan view</Txt>
      {/* side view (right) */}
      <line x1="150" y1="52" x2="312" y2="52" className={`${S.line}`} strokeWidth="1.5" />
      <Txt x="150" y="46" fontSize="8" className={S.lbl}>waterline</Txt>
      <path d="M190 24 L190 96 L282 96 L282 24 Z" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700/70 dark:stroke-slate-300" strokeWidth="1.5" />
      <rect x="191" y="53" width="90" height="43" className={`${S.water}`} strokeWidth="0" />
      <Txt x="206" y="116">displaced volume V = 6 m³</Txt>
      {/* B, G, M points */}
      <circle cx="236" cy="74" r="3" className={`${S.ok}`} />
      <Txt x="228" y="86">B</Txt>
      <circle cx="236" cy="38" r="3" className={S.hot} />
      <Txt x="244" y="40">G</Txt>
      <circle cx="236" cy="14" r="3" className={S.txt} />
      <Txt x="244" y="16">M</Txt>
      {/* BM dimension */}
      <line x1="268" y1="14" x2="268" y2="74" className={`${S.plume} fill-none`} strokeWidth="1.8" />
      <Txt x="258" y="48" className={S.txt}>BM = I/V</Txt>
      <Txt x="258" y="60" className={S.txt}>= 12/6 = 2 m</Txt>
      <Txt x="150" y="132" fontSize="8" className={S.lbl}>GM = BM − BG &gt; 0 ⇒ stable</Txt>
      <Txt x="150" y="146" fontSize="8" className={S.lbl}>(M above G in this barge)</Txt>
    </svg>
  );
}

// ---------------- the exported renderer ----------------

const FIGURES: Record<string, () => React.ReactElement> = {
  "plume-fumigation": PlumeFumigation,
  "lapse-rates": LapseRates,
  "best-section-rect": BestSectionRect,
  "froude-regimes": FroudeRegimes,
  "unit-hydrograph": UnitHydrograph,
  "db-distance": DbDistance,
  esp: Esp,
  "laminar-profile": LaminarProfile,
  "barge-bm": BargeBm,
};

export function SmartQuestionFigure({ kind, caption }: { kind: string; caption: string }) {
  const Fig = FIGURES[kind];
  if (!Fig) return null;
  return (
    <figure className="mt-2 rounded-lg border border-slate-200 bg-white/70 p-2.5 dark:border-slate-700 dark:bg-slate-900/40">
      <Fig />
      <figcaption className="mt-1.5 text-[10.5px] leading-relaxed text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export const SMART_FIGURE_KINDS = Object.keys(FIGURES);
