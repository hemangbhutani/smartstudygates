"use client";

// ============================================================
// FIGURE RENDERER — parametrized SVG diagrams for GATE
// questions (manometers, E-y curves, jumps, Moody, HGL/TEL...)
// Every figure kind used by GQuestion.figure renders here.
// ============================================================

import type { GFigureKind } from "@/lib/data/gate-es/types";

const ink = "stroke-foreground";
const inkThin = "stroke-foreground/50";
const water = "fill-primary/10 stroke-primary";
const waterLine = "stroke-primary";
const accent = "stroke-amber-500";
const label = "fill-foreground text-[9px] font-mono";
const labelDim = "fill-foreground/60 text-[8px] font-mono";

function Frame({ children, caption }: { children: React.ReactNode; caption: string }) {
  return (
    <figure className="my-3 overflow-hidden rounded-lg border border-border bg-secondary/40">
      <svg viewBox="0 0 320 170" className="block w-full" role="img" aria-label={caption}>
        {children}
      </svg>
      <figcaption className="border-t border-border bg-background px-3 py-1.5 text-[10.5px] font-medium text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

function Arrow({ x1, y1, x2, y2, className = accent }: { x1: number; y1: number; x2: number; y2: number; className?: string }) {
  return (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      className={className}
      strokeWidth={1.4}
      markerEnd="url(#fig-arrow)"
    />
  );
}

export function FigureRenderer({ kind, caption }: { kind: GFigureKind; caption: string }) {
  return (
    <Frame caption={caption}>
      <defs>
        <marker id="fig-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 z" className="fill-amber-500" />
        </marker>
      </defs>
      {FIGURES[kind]?.()}
    </Frame>
  );
}

// ---------- individual figures ----------

const FIGURES: Record<GFigureKind, () => React.ReactElement> = {
  manometer: () => (
    <g>
      <rect x="40" y="30" width="150" height="14" className={ink} strokeWidth="1.5" fill="none" />
      <path d="M40 37 V120 H60 V95 H170 V120 H190 V37" className={ink} strokeWidth="1.5" fill="none" />
      <path d="M60 70 H170 V120 H60 Z" className={water} strokeWidth="1" />
      <path d="M60 70 H170 V78 H60 Z" className="fill-amber-500/25" stroke="none" />
      <text x="63" y="66" className={label}>A (light fluid)</text>
      <text x="98" y="108" className={label}>gauge liquid</text>
      <line x1="60" y1="70" x2="170" y2="70" className="stroke-amber-600" strokeDasharray="4 3" strokeWidth="1" />
      <text x="172" y="66" className={labelDim}>datum</text>
      <line x1="200" y1="120" x2="200" y2="95" className={accent} strokeWidth="1.3" />
      <text x="205" y="112" className={label}>dh</text>
      <text x="42" y="24" className={label}>p1</text>
      <text x="182" y="24" className={label}>p2</text>
    </g>
  ),
  "inclined-manometer": () => (
    <g>
      <path d="M30 45 H100 L170 105 V135 H30 Z" className={ink} strokeWidth="1.5" fill="none" />
      <path d="M30 60 H105 L178 118 V135 H30 Z" className={water} strokeWidth="1" />
      <line x1="100" y1="51" x2="175" y2="112" className="stroke-amber-600" strokeDasharray="4 3" strokeWidth="1" />
      <text x="34" y="40" className={label}>reservoir</text>
      <text x="180" y="126" className={label}>inclined leg</text>
      <text x="130" y="70" className={labelDim}>angle from horizontal</text>
      <path d="M150 62 A18 18 0 0 1 158 76" className={inkThin} strokeWidth="1" fill="none" />
      <Arrow x1={200} y1={135} x2={200} y2={108} />
      <text x="204" y="124" className={label}>l (read)</text>
    </g>
  ),
  "plane-surface": () => (
    <g>
      <path d="M40 20 L40 150 H210 L210 20 Z" className={water} strokeWidth="1" />
      <line x1="40" y1="20" x2="210" y2="20" className={waterLine} strokeWidth="1.5" />
      <text x="46" y="16" className={label}>free surface</text>
      <line x1="120" y1="20" x2="170" y2="150" className={ink} strokeWidth="2" />
      <text x="176" y="90" className={label}>gate</text>
      <line x1="120" y1="20" x2="120" y2="60" className={accent} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="92" y="44" className={label}>h1</text>
      <line x1="120" y1="130" x2="168" y2="130" className={accent} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="126" y="126" className={label}>h2</text>
      <circle cx="148" cy="85" r="3" className="fill-amber-600" />
      <text x="152" y="80" className={label}>C (centroid)</text>
      <circle cx="148" cy="102" r="3" className="fill-rose-600" />
      <text x="152" y="114" className={label}>P (centre of pressure)</text>
      <Arrow x1={168} y1={85} x2={120} y2={85} />
      <text x="122" y="162" className={labelDim}>F acts perpendicular to gate, at P</text>
    </g>
  ),
  "curved-surface": () => (
    <g>
      <path d="M40 20 H180 V60 Q140 100 180 140 H40 Z" className={water} strokeWidth="1" />
      <line x1="40" y1="20" x2="180" y2="20" className={waterLine} strokeWidth="1.5" />
      <path d="M180 60 Q140 100 180 140" className={ink} strokeWidth="2" fill="none" />
      <Arrow x1={130} y1={80} x2={80} y2={80} />
      <text x="70" y="74" className={label}>F_H</text>
      <Arrow x1={150} y1={95} x2={150} y2={130} />
      <text x="154" y="126" className={label}>F_V</text>
      <text x="44" y="16" className={label}>free surface</text>
      <text x="44" y="158" className={labelDim}>F_H on vertical projection, F_V = weight of water above</text>
    </g>
  ),
  buoyancy: () => (
    <g>
      <rect x="30" y="55" width="220" height="90" className={water} strokeWidth="1" />
      <line x1="30" y1="55" x2="250" y2="55" className={waterLine} strokeWidth="1.5" />
      <rect x="110" y="30" width="60" height="45" className="fill-background stroke-foreground" strokeWidth="1.6" />
      <circle cx="140" cy="52" r="2.4" className="fill-rose-600" />
      <text x="144" y="50" className={label}>G</text>
      <circle cx="140" cy="42" r="2.4" className="fill-amber-600" />
      <text x="144" y="38" className={label}>M</text>
      <circle cx="140" cy="66" r="2.4" className="fill-primary" />
      <text x="144" y="70" className={label}>B</text>
      <line x1="140" y1="36" x2="140" y2="70" className="stroke-foreground/60" strokeDasharray="2 2" strokeWidth="1" />
      <text x="34" y="50" className={label}>waterline</text>
      <text x="34" y="152" className={labelDim}>GM &gt; 0 stable, GM = 0 neutral, GM &lt; 0 unstable</text>
    </g>
  ),
  "velocity-triangle": () => (
    <g>
      <Arrow x1={60} y1={120} x2={230} y2={120} className="stroke-foreground" />
      <text x="228" y="136" className={label}>u (blade)</text>
      <Arrow x1={60} y1={120} x2={170} y2={40} />
      <text x="150" y="36" className={label}>V1 (jet)</text>
      <line x1="170" y1="40" x2="230" y2="120" className="stroke-rose-600" strokeWidth="1.4" />
      <path d="M230 120 l-11 -4 l3 10 z" className="fill-rose-600" />
      <text x="176" y="70" className={label}>Vr (relative)</text>
      <text x="60" y="150" className={labelDim}>vector triangle at inlet</text>
    </g>
  ),
  "flow-net": () => (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M40 ${40 + i * 28} Q 140 ${20 + i * 30}, 260 ${50 + i * 32}`} className={waterLine} strokeWidth="1" fill="none" opacity={0.8} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${60 + i * 44} 30 Q ${70 + i * 44} 90, ${46 + i * 44} 150`} className={inkThin} strokeWidth="0.9" fill="none" />
      ))}
      <text x="40" y="20" className={label}>streamlines</text>
      <text x="190" y="164" className={labelDim}>equipotentials perpendicular</text>
    </g>
  ),
  venturi: () => (
    <g>
      <path d="M30 55 H110 L140 75 H180 L210 55 H290 V115 H210 L180 95 H140 L110 115 H30 Z" className={ink} strokeWidth="1.6" fill="none" />
      <path d="M30 80 H110 L140 87 H180 L210 80 H290" className={waterLine} strokeWidth="1" strokeDasharray="4 3" fill="none" />
      <line x1="70" y1="55" x2="70" y2="30" className={ink} strokeWidth="1.2" />
      <line x1="160" y1="75" x2="160" y2="30" className={ink} strokeWidth="1.2" />
      <line x1="250" y1="55" x2="250" y2="30" className={ink} strokeWidth="1.2" />
      <path d="M70 30 H160 V40 H70 Z M70 40 H250 V48 H70 Z" className="fill-amber-500/25 stroke-amber-700/70" strokeWidth="1" />
      <text x="42" y="26" className={labelDim}>d1</text>
      <text x="146" y="26" className={labelDim}>d2 throat</text>
      <text x="238" y="26" className={labelDim}>d1</text>
      <Arrow x1={40} y1={100} x2={90} y2={100} />
      <text x="52" y="112" className={labelDim}>flow</text>
      <text x="30" y="140" className={labelDim}>Cd about 0.98</text>
    </g>
  ),
  pitot: () => (
    <g>
      <rect x="30" y="30" width="240" height="100" className={water} strokeWidth="1" />
      <path d="M130 30 V80 L120 92 M140 30 V80 L130 92" className={ink} strokeWidth="1.4" fill="none" />
      <path d="M130 130 H110 V92 H150 V130 Z" className="fill-background stroke-foreground" strokeWidth="1.2" />
      <circle cx="130" cy="50" r="2.6" className="fill-amber-600" />
      <text x="136" y="52" className={label}>stagnation point</text>
      <Arrow x1={40} y1={115} x2={85} y2={115} />
      <text x="44" y="128" className={labelDim}>V, flow</text>
      <text x="30" y="22" className={labelDim}>p_stag = p + rho V^2 / 2</text>
    </g>
  ),
  orifice: () => (
    <g>
      <rect x="40" y="20" width="160" height="130" className={water} strokeWidth="1" />
      <line x1="40" y1="20" x2="200" y2="20" className={waterLine} strokeWidth="1.5" />
      <rect x="200" y="75" width="7" height="22" className="fill-foreground" />
      <path d="M207 85 C 230 82, 245 78, 290 70 L290 100 C 245 94, 230 91, 207 90 Z" className={water} strokeWidth="1.2" />
      <text x="214" y="64" className={labelDim}>vena contracta</text>
      <text x="46" y="16" className={label}>H (head)</text>
      <line x1="30" y1="20" x2="30" y2="86" className={accent} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="30" y="112" className={labelDim}>V = Cv sqrt(2gH)</text>
      <text x="30" y="150" className={labelDim}>Cd = Cc * Cv</text>
    </g>
  ),
  "hgl-tel": () => (
    <g>
      <path d="M30 120 H90 L130 90 H210 L250 60 H290 V140 H30 Z" className={ink} strokeWidth="1.5" fill="none" />
      <line x1="30" y1="60" x2="60" y2="60" className="stroke-rose-600" strokeWidth="1.6" />
      <line x1="60" y1="60" x2="105" y2="70" className="stroke-rose-600" strokeWidth="1.6" />
      <line x1="105" y1="70" x2="230" y2="82" className="stroke-rose-600" strokeWidth="1.6" />
      <line x1="30" y1="80" x2="60" y2="80" className={waterLine} strokeWidth="1.6" strokeDasharray="5 3" />
      <line x1="60" y1="80" x2="230" y2="95" className={waterLine} strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="32" y="54" className={label}>TEL (total energy line)</text>
      <text x="32" y="104" className={label}>HGL (hydraulic gradient)</text>
      <text x="98" y="118" className={labelDim}>gap = V^2/2g</text>
      <Arrow x1={40} y1={132} x2={80} y2={132} />
      <text x="30" y="160" className={labelDim}>both slope down along the flow direction</text>
    </g>
  ),
  "pipe-system": () => (
    <g>
      <path d="M30 70 H100 V55 H170 V85 H240 V70 H290 M30 55 V85 M290 55 V85" className={ink} strokeWidth="1.6" fill="none" />
      <text x="44" y="48" className={labelDim}>D1, L1, f1</text>
      <text x="118" y="48" className={labelDim}>D2 &lt; D1</text>
      <text x="196" y="48" className={labelDim}>D3, L3</text>
      <text x="30" y="108" className={labelDim}>series: same Q, sum hf</text>
      <text x="30" y="126" className={labelDim}>parallel: same hf, sum Q</text>
      <Arrow x1={40} y1={78} x2={88} y2={78} />
    </g>
  ),
  moody: () => (
    <g>
      <line x1="50" y1="150" x2="290" y2="150" className={ink} strokeWidth="1.4" />
      <line x1="50" y1="150" x2="50" y2="20" className={ink} strokeWidth="1.4" />
      <path d="M60 40 C 110 95, 170 118, 230 126 C 250 128, 270 129, 290 129" className={waterLine} strokeWidth="1.8" fill="none" />
      <path d="M230 126 C 250 112, 272 104, 290 100 M230 126 C 250 119, 272 114, 290 112" className={accent} strokeWidth="1.2" fill="none" />
      <text x="54" y="30" className={label}>laminar 64/Re</text>
      <line x1="120" y1="150" x2="120" y2="96" className={inkThin} strokeDasharray="3 3" strokeWidth="1" />
      <text x="98" y="162" className={labelDim}>Re 2000</text>
      <text x="176" y="162" className={labelDim}>Re 4000</text>
      <line x1="196" y1="150" x2="196" y2="118" className={inkThin} strokeDasharray="3 3" strokeWidth="1" />
      <text x="56" y="144" className={label}>f</text>
      <text x="264" y="144" className={labelDim}>Re (log)</text>
      <text x="236" y="94" className={labelDim}>rough pipes</text>
      <text x="242" y="118" className={labelDim}>smooth</text>
    </g>
  ),
  "laminar-profile": () => (
    <g>
      <rect x="40" y="30" width="220" height="110" className={water} strokeWidth="1" />
      <path d="M40 30 C 100 52, 200 52, 260 30" className={ink} strokeWidth="1.8" fill="none" />
      <path d="M40 140 C 100 118, 200 118, 260 140" className={ink} strokeWidth="1.8" fill="none" />
      <Arrow x1={150} y1={85} x2={242} y2={85} />
      <text x="176" y="80" className={label}>u_max = 2 V_avg</text>
      <line x1="150" y1="52" x2="216" y2="52" className={accent} strokeWidth="1" strokeDasharray="3 2" />
      <text x="186" y="47" className={labelDim}>0.5 u_max = V_avg</text>
      <text x="46" y="24" className={labelDim}>parabolic (laminar)</text>
    </g>
  ),
  "channel-section": () => (
    <g>
      <path d="M50 30 H270 V55 L220 140 H100 L50 55 Z" className={water} strokeWidth="1" />
      <path d="M50 30 H270 M50 30 V55 L100 140 M270 30 V55 L220 140" className={ink} strokeWidth="1.7" fill="none" />
      <line x1="50" y1="55" x2="100" y2="55" className={inkThin} strokeDasharray="3 3" strokeWidth="1" />
      <line x1="160" y1="55" x2="160" y2="140" className={accent} strokeWidth="1.3" strokeDasharray="3 2" />
      <text x="164" y="100" className={label}>y</text>
      <line x1="120" y1="55" x2="200" y2="55" className={accent} strokeWidth="1.3" />
      <text x="150" y="50" className={label}>b</text>
      <text x="206" y="128" className={labelDim}>1 : m side slope</text>
      <text x="54" y="24" className={labelDim}>trapezoidal channel</text>
    </g>
  ),
  "specific-energy": () => (
    <g>
      <line x1="50" y1="150" x2="290" y2="150" className={ink} strokeWidth="1.4" />
      <line x1="50" y1="150" x2="50" y2="20" className={ink} strokeWidth="1.4" />
      <path d="M50 148 C 130 140, 150 90, 240 45 C 265 32, 280 26, 292 22" className={waterLine} strokeWidth="1.8" fill="none" />
      <line x1="50" y1="150" x2="292" y2="22" className={inkThin} strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="130" cy="116" r="3.4" className="fill-amber-600" />
      <line x1="130" y1="150" x2="130" y2="112" className={accent} strokeWidth="1.2" />
      <text x="134" y="126" className={label}>y_c, E_min</text>
      <text x="56" y="140" className={labelDim}>subcritical limb</text>
      <text x="210" y="66" className={labelDim}>supercritical</text>
      <text x="230" y="34" className={labelDim}>asymptote E = y</text>
      <text x="54" y="30" className={label}>E</text>
      <text x="260" y="162" className={labelDim}>y</text>
      <circle cx="196" cy="140" r="2.6" className="fill-primary" />
      <circle cx="90" cy="141" r="2.6" className="fill-primary" />
      <text x="150" y="152" className={labelDim}>alternate depths</text>
    </g>
  ),
  "hydraulic-jump": () => (
    <g>
      <path d="M30 30 H290 V140 H30 Z" className={water} strokeWidth="1" />
      <path d="M30 112 C 90 110, 120 108, 140 106 L 165 60 C 180 52, 210 52, 290 52" className={waterLine} strokeWidth="2" fill="none" />
      <text x="56" y="102" className={label}>y1 supercritical</text>
      <text x="206" y="44" className={label}>y2 sequent</text>
      <line x1="150" y1="106" x2="150" y2="58" className={accent} strokeWidth="1.3" strokeDasharray="3 2" />
      <text x="154" y="86" className={label}>jump</text>
      <text x="30" y="158" className={labelDim}>Fr1 &gt; 1 required</text>
      <Arrow x1={40} y1={90} x2={86} y2={90} />
    </g>
  ),
  "gvf-profile": () => (
    <g>
      <path d="M30 30 H290 V95 C 220 120, 120 130, 30 150 Z" className={water} strokeWidth="1" />
      <path d="M30 132 C 110 126, 210 116, 290 100" className={waterLine} strokeWidth="1.8" fill="none" />
      <path d="M30 138 C 110 132, 210 122, 290 106" className={inkThin} strokeWidth="1" strokeDasharray="4 3" fill="none" />
      <text x="36" y="24" className={labelDim}>mild slope channel</text>
      <text x="40" y="122" className={labelDim}>y_n</text>
      <text x="40" y="144" className={labelDim}>y_c</text>
      <text x="190" y="150" className={label}>M-curve: y approaches y_n</text>
      <Arrow x1={40} y1={160} x2={80} y2={160} />
      <text x="86" y="164" className={labelDim}>flow</text>
    </g>
  ),
  weir: () => (
    <g>
      <path d="M30 40 H110 V120 H210 V40 H290 V150 H30 Z" className={water} strokeWidth="1" />
      <path d="M30 40 H110 L150 100 L190 40 H290" className={ink} strokeWidth="1.8" fill="none" />
      <line x1="30" y1="40" x2="110" y2="40" className={waterLine} strokeWidth="1.4" />
      <line x1="190" y1="40" x2="290" y2="40" className={waterLine} strokeWidth="1.4" />
      <text x="34" y="34" className={label}>H</text>
      <text x="138" y="116" className={labelDim}>crest critical</text>
      <text x="214" y="34" className={labelDim}>broad-crested weir</text>
      <Arrow x1={40} y1={70} x2={86} y2={70} />
      <text x="30" y="162" className={labelDim}>Q = 1.705 b H^1.5 (SI)</text>
    </g>
  ),
  graph: () => (
    <g>
      <line x1="50" y1="150" x2="290" y2="150" className={ink} strokeWidth="1.4" />
      <line x1="50" y1="150" x2="50" y2="20" className={ink} strokeWidth="1.4" />
      <path d="M60 140 C 130 130, 180 70, 280 40" className={waterLine} strokeWidth="1.8" fill="none" />
      <circle cx="150" cy="102" r="3" className="fill-amber-600" />
      <text x="156" y="98" className={labelDim}>operating point</text>
      <text x="54" y="30" className={label}>y</text>
      <text x="268" y="164" className={label}>x</text>
    </g>
  ),

  // ---------- whole-syllabus MODEL notebook additions ----------

  hydrograph: () => (
    <g>
      <line x1="45" y1="130" x2="295" y2="130" className={ink} strokeWidth="1.4" />
      <line x1="45" y1="130" x2="45" y2="20" className={ink} strokeWidth="1.4" />
      <path d="M45 126 C 70 126, 80 40, 110 38 C 140 36, 160 90, 210 118 C 240 124, 265 126, 295 126" className={waterLine} strokeWidth="1.8" fill="none" />
      <path d="M45 122 H295" className="stroke-rose-600" strokeWidth="1.2" strokeDasharray="4 3" fill="none" />
      <text x="48" y="116" className={labelDim}>baseflow separation</text>
      <path d="M110 38 H150 V126 H110 Z M150 38 L210 118 V126 H150 Z" className="fill-primary/20" stroke="none" />
      <line x1="110" y1="38" x2="110" y2="130" className={inkThin} strokeDasharray="3 3" strokeWidth="1" />
      <line x1="210" y1="130" x2="210" y2="121" className={inkThin} strokeDasharray="3 3" strokeWidth="1" />
      <text x="128" y="34" className={label}>peak</text>
      <text x="130" y="142" className={labelDim}>direct runoff hydrograph</text>
      <text x="49" y="16" className={label}>Q</text>
      <text x="272" y="164" className={label}>t</text>
    </g>
  ),
  "well-drawdown": () => (
    <g>
      <line x1="30" y1="55" x2="290" y2="55" className={ink} strokeWidth="1.6" />
      <text x="34" y="50" className={labelDim}>ground surface</text>
      <line x1="40" y1="72" x2="280" y2="72" className="stroke-rose-600" strokeWidth="1.4" strokeDasharray="6 4" />
      <text x="44" y="68" className={labelDim}>original water table</text>
      <path d="M40 72 Q 130 74, 158 96 M172 96 Q 220 74, 280 72" className={waterLine} strokeWidth="1.6" fill="none" />
      <rect x="157" y="55" width="8" height="92" className="fill-background stroke-foreground" strokeWidth="1.5" />
      <line x1="157" y1="96" x2="157" y2="147" className={water} strokeWidth="0" />
      <path d="M40 72 Q 130 74, 158 96 L158 147 H40 Z" className="fill-primary/10" stroke="none" />
      <path d="M172 96 Q 220 74, 280 72 L280 147 H172 Z" className="fill-primary/10" stroke="none" />
      <line x1="30" y1="147" x2="290" y2="147" className={ink} strokeWidth="1.6" />
      <text x="196" y="160" className={labelDim}>impermeable base</text>
      <line x1="161" y1="72" x2="161" y2="96" className={accent} strokeWidth="1.2" />
      <text x="166" y="88" className={label}>s_w</text>
      <text x="204" y="112" className={labelDim}>R — radius of influence</text>
      <Arrow x1={70} y1={30} x2={130} y2={30} />
      <text x="74" y="26" className={labelDim}>Q (pumping)</text>
    </g>
  ),
  "bod-curve": () => (
    <g>
      <line x1="50" y1="140" x2="290" y2="140" className={ink} strokeWidth="1.4" />
      <line x1="50" y1="140" x2="50" y2="20" className={ink} strokeWidth="1.4" />
      <path d="M55 138 C 90 132, 110 70, 150 52 C 200 40, 250 36, 288 34" className={waterLine} strokeWidth="1.8" fill="none" />
      <line x1="55" y1="34" x2="288" y2="34" className="stroke-rose-600" strokeWidth="1.2" strokeDasharray="5 4" />
      <text x="200" y="28" className={labelDim}>L — ultimate BOD</text>
      <line x1="120" y1="140" x2="120" y2="72" className={accent} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="104" y="64" className={label}>BOD5</text>
      <text x="124" y="156" className={labelDim}>t = 5 d</text>
      <text x="54" y="30" className={label}>BOD(t)</text>
      <text x="270" y="156" className={label}>t</text>
      <text x="56" y="128" className={labelDim}>BOD(t) = L(1 − 10^(−kt))</text>
    </g>
  ),
  "do-sag": () => (
    <g>
      <line x1="50" y1="130" x2="290" y2="130" className={ink} strokeWidth="1.4" />
      <line x1="50" y1="130" x2="50" y2="20" className={ink} strokeWidth="1.4" />
      <line x1="55" y1="45" x2="285" y2="45" className={inkThin} strokeDasharray="5 4" strokeWidth="1" />
      <text x="232" y="40" className={labelDim}>DO sat</text>
      <path d="M55 45 C 100 48, 120 108, 160 112 C 200 116, 240 78, 288 62" className={waterLine} strokeWidth="1.8" fill="none" />
      <circle cx="160" cy="112" r="3" className="fill-rose-600" />
      <text x="140" y="126" className={label}>critical point</text>
      <line x1="160" y1="130" x2="160" y2="112" className={accent} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="164" y="104" className={label}>DO_c</text>
      <text x="60" y="24" className={label}>DO</text>
      <text x="262" y="146" className={labelDim}>t</text>
      <line x1="55" y1="118" x2="285" y2="118" className="stroke-rose-600/60" strokeWidth="0.9" strokeDasharray="2 3" />
      <text x="58" y="112" className={labelDim}>anaerobic below</text>
    </g>
  ),
  "reactor-curve": () => (
    <g>
      <line x1="50" y1="140" x2="290" y2="140" className={ink} strokeWidth="1.4" />
      <line x1="50" y1="140" x2="50" y2="20" className={ink} strokeWidth="1.4" />
      <path d="M55 138 C 90 40, 200 32, 288 30" className={waterLine} strokeWidth="1.8" fill="none" />
      <path d="M55 138 C 130 136, 190 100, 240 66 C 255 54, 270 44, 288 34" className="stroke-rose-600" strokeWidth="1.8" fill="none" />
      <text x="238" y="24" className={labelDim}>PFR: X = 1 − e^(−kt)</text>
      <text x="60" y="34" className={labelDim}>CMFR: X = kt/(1+kt)</text>
      <circle cx="160" cy="118" r="2.6" className="fill-primary" />
      <circle cx="160" cy="70" r="2.6" className="fill-rose-600" />
      <text x="164" y="124" className={labelDim}>same τ, PFR wins</text>
      <text x="54" y="30" className={label}>X</text>
      <text x="272" y="156" className={label}>τ</text>
    </g>
  ),
  "sed-tank": () => (
    <g>
      <path d="M40 40 H120 V130 H280 V40 H300" className={ink} strokeWidth="1.6" fill="none" />
      <rect x="120" y="40" width="160" height="90" className={water} strokeWidth="0.8" />
      <line x1="50" y1="55" x2="100" y2="55" className={waterLine} strokeWidth="1.4" />
      <Arrow x1={52} y1={60} x2={112} y2={60} />
      <text x="54" y="52" className={labelDim}>inflow Q</text>
      <path d="M70 55 V95 H120" className={inkThin} strokeWidth="1.2" fill="none" strokeDasharray="4 3" />
      <path d="M90 66 L100 128 L84 128 Z" className="fill-amber-600/40 stroke-amber-700/70" strokeWidth="1" />
      <text x="60" y="140" className={labelDim}>weir</text>
      <line x1="240" y1="40" x2="240" y2="26" className={ink} strokeWidth="1.2" />
      <text x="232" y="20" className={labelDim}>effluent</text>
      <line x1="140" y1="118" x2="140" y2="128" className={accent} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="146" y="126" className={label}>sludge</text>
      <path d="M170 60 C 180 68, 196 76, 212 84" className={inkThin} strokeWidth="0.9" fill="none" />
      <Arrow x1={212} y1={84} x2={216} y2={86} />
      <text x="176" y="58" className={labelDim}>particle track</text>
      <text x="126" y="155" className={labelDim}>v_s = Q/A — overflow (surface loading) rate</text>
    </g>
  ),
  "treatment-train": () => (
    <g>
      {[
        { x: 26, label: "Source" },
        { x: 82, label: "Aeration" },
        { x: 138, label: "Coag-" },
        { x: 194, label: "Clarify" },
        { x: 250, label: "Filter" },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={58} width={46} height={28} rx={4} className="fill-background stroke-foreground" strokeWidth="1.3" />
          <text x={b.x + 4} y={72} className={labelDim}>{b.label}</text>
          {i < 4 ? <Arrow x1={b.x + 47} y1={72} x2={b.x + 55} y2={72} /> : null}
        </g>
      ))}
      <rect x={26} y={110} width={270} height={26} rx={4} className="fill-rose-500/10 stroke-rose-600/60" strokeWidth="1.2" />
      <text x={34} y={126} className={labelDim}>chlorination → storage → distribution</text>
      <Arrow x1={250} y1={92} x2={200} y2={118} />
      <text x={30} y={44} className={labelDim}>conventional water treatment train</text>
    </g>
  ),
  plume: () => (
    <g>
      <rect x="60" y="100" width="16" height="60" className="fill-foreground/80" strokeWidth="0" />
      <text x="52" y="164" className={labelDim}>stack</text>
      <path d="M76 100 C 110 92, 170 78, 240 66 C 210 74, 150 84, 90 92 Z" className="fill-primary/10" stroke="none" />
      <path d="M76 100 C 110 92, 170 78, 240 66" className={waterLine} strokeWidth="1.8" fill="none" />
      <path d="M76 100 C 120 96, 190 88, 250 84" className={inkThin} strokeWidth="1.2" fill="none" strokeDasharray="4 3" />
      <circle cx="240" cy="66" r="2.6" className="fill-rose-600" />
      <text x="188" y="58" className={labelDim}>σ_y, σ_z grow downwind</text>
      <line x1="30" y1="130" x2="290" y2="130" className={inkThin} strokeWidth="1" strokeDasharray="2 2" />
      <text x="214" y="126" className={labelDim}>ambient lapse profile</text>
      <text x="86" y="110" className={labelDim}>buoyant plume rise Δh</text>
      <Arrow x1={150} y1={150} x2={210} y2={150} />
      <text x="154" y="144" className={labelDim}>wind u</text>
      <text x="30" y="24" className={labelDim}>C = Q / (π·u·σ_y·σ_z) — Gaussian plume</text>
    </g>
  ),
  "noise-scale": () => (
    <g>
      {[
        { y: 34, w: 70, t: "60 dB — conversation" },
        { y: 62, w: 120, t: "85 dB — 8h limit" },
        { y: 90, w: 180, t: "100 dB — 15 min" },
      ].map((b, i) => (
        <g key={i}>
          <rect x="54" y={b.y} width={b.w} height={18} rx={2} className={i === 2 ? "fill-rose-600/70" : i === 1 ? "fill-amber-500/70" : "fill-primary/40"} />
          <text x={b.w + 62} y={b.y + 12} className={labelDim}>{b.t}</text>
        </g>
      ))}
      <line x1="54" y1="30" x2="54" y2="112" className={ink} strokeWidth="1.2" />
      <text x="56" y="124" className={labelDim}>log scale — +3 dB = ×2 energy, +10 dB = ×10 power</text>
      <text x="28" y="118" className={labelDim}>dB(A)</text>
    </g>
  ),
  landfill: () => (
    <g>
      <path d="M30 40 L60 24 H210 L240 40 H30" className={ink} strokeWidth="1.6" fill="none" />
      <path d="M30 40 L60 24 H210 L240 40 V130 H30 Z" className="fill-primary/10" stroke="none" />
      <path d="M30 130 H240" className={ink} strokeWidth="1.8" />
      <rect x="30" y="134" width="210" height="10" className="fill-rose-600/30 stroke-rose-600/60" strokeWidth="1" />
      <text x="34" y="160" className={labelDim}>compacted clay liner + leachate collection</text>
      <path d="M100 30 L130 46 M180 26 L150 46" className={inkThin} strokeWidth="1" fill="none" />
      <text x="132" y="52" className={labelDim}>waste cells</text>
      <path d="M60 24 C 90 12, 170 12, 210 24" className="stroke-emerald-600/70" strokeWidth="1.2" fill="none" strokeDasharray="4 3" />
      <text x="96" y="14" className={labelDim}>cover / cap system</text>
      <Arrow x1={140} y1={74} x2={140} y2={44} />
      <text x="146" y="70" className={labelDim}>LFG</text>
      <text x="40" y="84" className={labelDim}>daily cover</text>
    </g>
  ),
};