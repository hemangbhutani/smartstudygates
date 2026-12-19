"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface DiagramProps {
  diagramType: string;
  caption?: string;
}

export function Diagram({ diagramType, caption }: DiagramProps) {
  return (
    <figure className="my-4">
      <div className="overflow-x-auto scroll-pretty rounded-xl border border-border bg-card p-4">
        <DiagramRenderer type={diagramType} />
      </div>
      {caption ? (
        <figcaption className="mt-2 text-center text-xs text-muted-foreground italic">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function DiagramRenderer({ type }: { type: string }) {
  switch (type) {
    case "carbonate-system":
      return <CarbonateSystemDiagram />;
    case "bod-curve":
      return <BODCurveDiagram />;
    case "growth-curve":
      return <GrowthCurveDiagram />;
    case "nitrogen-cycle":
      return <NitrogenCycleDiagram />;
    case "carbon-cycle":
      return <CarbonCycleDiagram />;
    case "cell-structure":
      return <CellStructureDiagram />;
    case "atmosphere-layers":
      return <AtmosphereLayersDiagram />;
    case "monod-curve":
      return <MonodCurveDiagram />;
    case "titration-curve":
      return <TitrationCurveDiagram />;
    case "equilibrium-shift":
      return <EquilibriumShiftDiagram />;
    case "electron-transport":
      return <ElectronTransportDiagram />;
    case "glycolysis":
      return <GlycolysisDiagram />;
    case "tca-cycle":
      return <TCACycleDiagram />;
    case "ozone-cycle":
      return <OzoneCycleDiagram />;
    case "water-treatment-flow":
      return <WaterTreatmentFlowDiagram />;
    default:
      return null;
  }
}

// ===== Helper: SVG wrapper =====
function SvgWrap({ children, width = 600, height = 300 }: { children: React.ReactNode; width?: number; height?: number }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mx-auto max-w-full" style={{ maxHeight: "400px" }}>
      {children}
    </svg>
  );
}

// ===== Colors =====
const C = {
  emerald: "#10b981",
  teal: "#0d9488",
  amber: "#f59e0b",
  rose: "#e11d48",
  sky: "#0284c7",
  violet: "#7c3aed",
  gray: "#6b7280",
  light: "#f1f5f9",
  dark: "#1e293b",
  white: "#ffffff",
};

// ===== 1. Carbonate System =====
function CarbonateSystemDiagram() {
  return (
    <SvgWrap width={580} height={280}>
      {/* Title */}
      <text x={290} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Carbonate System — Species Distribution vs pH
      </text>
      {/* Axes */}
      <line x1={60} y1={240} x2={540} y2={240} stroke={C.gray} strokeWidth="1.5" />
      <line x1={60} y1={40} x2={60} y2={240} stroke={C.gray} strokeWidth="1.5" />
      {/* Y axis label */}
      <text x={20} y={140} textAnchor="middle" fontSize="11" fill={C.gray} transform="rotate(-90, 20, 140)">Fraction (α)</text>
      {/* X axis label */}
      <text x={300} y={265} textAnchor="middle" fontSize="11" fill={C.gray}>pH</text>
      {/* H2CO3 curve (decreasing from left) */}
      <path d="M 60,50 Q 180,50 260,140 T 540,235" fill="none" stroke={C.sky} strokeWidth="2.5" />
      <text x={100} y={55} fontSize="11" fill={C.sky} fontWeight="bold">H₂CO₃*</text>
      {/* HCO3- curve (bell shape) */}
      <path d="M 60,235 Q 180,235 260,50 Q 340,235 540,235" fill="none" stroke={C.emerald} strokeWidth="2.5" />
      <text x={260} y={40} fontSize="11" fill={C.emerald} fontWeight="bold">HCO₃⁻</text>
      {/* CO3 2- curve (increasing to right) */}
      <path d="M 60,235 Q 260,235 340,140 T 540,50" fill="none" stroke={C.rose} strokeWidth="2.5" />
      <text x={480} y={55} fontSize="11" fill={C.rose} fontWeight="bold">CO₃²⁻</text>
      {/* pKa markers */}
      <line x1={200} y1={40} x2={200} y2={240} stroke={C.gray} strokeDasharray="3,3" strokeWidth="1" />
      <text x={200} y={255} fontSize="9" fill={C.gray}>pKa₁=6.35</text>
      <line x1={400} y1={40} x2={400} y2={240} stroke={C.gray} strokeDasharray="3,3" strokeWidth="1" />
      <text x={400} y={255} fontSize="9" fill={C.gray}>pKa₂=10.33</text>
      {/* 0.5 line */}
      <line x1={60} y1={145} x2={540} y2={145} stroke={C.light} strokeDasharray="2,4" strokeWidth="1" />
      <text x={45} y={148} fontSize="9" fill={C.gray}>0.5</text>
    </SvgWrap>
  );
}

// ===== 2. BOD Curve =====
function BODCurveDiagram() {
  return (
    <SvgWrap width={520} height={260}>
      <text x={260} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        BOD Exertion Curve (First-Order Kinetics)
      </text>
      <line x1={60} y1={220} x2={480} y2={220} stroke={C.gray} strokeWidth="1.5" />
      <line x1={60} y1={40} x2={60} y2={220} stroke={C.gray} strokeWidth="1.5" />
      <text x={270} y={245} textAnchor="middle" fontSize="11" fill={C.gray}>Time (days)</text>
      <text x={20} y={130} textAnchor="middle" fontSize="11" fill={C.gray} transform="rotate(-90, 20, 130)">BOD (mg/L)</text>
      {/* BOD exerted curve */}
      <path d="M 60,220 Q 120,80 200,55 T 480,45" fill="none" stroke={C.emerald} strokeWidth="2.5" />
      <text x={420} y={40} fontSize="11" fill={C.emerald} fontWeight="bold">BOD(t) = L₀(1−e⁻ᵏᵗ)</text>
      {/* BOD remaining curve */}
      <path d="M 60,45 Q 120,185 200,210 T 480,220" fill="none" stroke={C.rose} strokeWidth="2.5" strokeDasharray="5,3" />
      <text x={400} y={215} fontSize="11" fill={C.rose} fontWeight="bold">L(t) = L₀·e⁻ᵏᵗ</text>
      {/* L0 line */}
      <line x1={60} y1={45} x2={480} y2={45} stroke={C.gray} strokeDasharray="2,4" strokeWidth="1" />
      <text x={490} y={48} fontSize="10" fill={C.gray}>L₀</text>
      {/* BOD5 marker */}
      <line x1={180} y1={40} x2={180} y2={220} stroke={C.amber} strokeDasharray="3,3" strokeWidth="1.5" />
      <circle cx={180} cy={60} r={4} fill={C.amber} />
      <text x={155} y={235} fontSize="10" fill={C.amber} fontWeight="bold">t=5d</text>
      <text x={195} y={65} fontSize="9" fill={C.amber}>BOD₅≈0.68L₀</text>
    </SvgWrap>
  );
}

// ===== 3. Growth Curve (Batch Culture) =====
function GrowthCurveDiagram() {
  return (
    <SvgWrap width={520} height={280}>
      <text x={260} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Bacterial Growth Curve (Batch Culture)
      </text>
      <line x1={60} y1={240} x2={480} y2={240} stroke={C.gray} strokeWidth="1.5" />
      <line x1={60} y1={40} x2={60} y2={240} stroke={C.gray} strokeWidth="1.5" />
      <text x={270} y={265} textAnchor="middle" fontSize="11" fill={C.gray}>Time</text>
      <text x={20} y={140} textAnchor="middle" fontSize="11" fill={C.gray} transform="rotate(-90, 20, 140)">log(N)</text>
      {/* S-curve */}
      <path d="M 60,230 L 120,230 Q 140,230 160,215 Q 200,180 240,120 Q 280,60 320,55 L 380,55 Q 420,70 460,150 L 480,230" fill="none" stroke={C.teal} strokeWidth="2.5" />
      {/* Phase labels */}
      <text x={90} y={225} fontSize="10" fill={C.amber} fontWeight="bold">Lag</text>
      <line x1={120} y1={40} x2={120} y2={240} stroke={C.light} strokeDasharray="2,3" />
      <text x={190} y={225} fontSize="10" fill={C.emerald} fontWeight="bold">Log (Exponential)</text>
      <line x1={280} y1={40} x2={280} y2={240} stroke={C.light} strokeDasharray="2,3" />
      <text x={330} y={225} fontSize="10" fill={C.sky} fontWeight="bold">Stationary</text>
      <line x1={390} y1={40} x2={390} y2={240} stroke={C.light} strokeDasharray="2,3" />
      <text x={430} y={225} fontSize="10" fill={C.rose} fontWeight="bold">Death</text>
      {/* μ = constant in log phase */}
      <text x={200} y={145} fontSize="9" fill={C.emerald}>μ = constant</text>
      <text x={200} y={155} fontSize="9" fill={C.emerald}>N = N₀·e^(μt)</text>
    </SvgWrap>
  );
}

// ===== 4. Nitrogen Cycle =====
function NitrogenCycleDiagram() {
  return (
    <SvgWrap width={560} height={320}>
      <text x={280} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Nitrogen Cycle
      </text>
      {/* N2 (atmosphere) */}
      <rect x={230} y={35} width={100} height={30} rx={6} fill={C.sky} opacity={0.2} stroke={C.sky} />
      <text x={280} y={55} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.sky}>N₂ (atmosphere)</text>
      {/* Fixation arrow down */}
      <line x1={280} y1={65} x2={280} y2={100} stroke={C.sky} strokeWidth="1.5" markerEnd="url(#arrowSky)" />
      <text x={295} y={85} fontSize="9" fill={C.sky}>Fixation</text>
      {/* NH3/NH4+ */}
      <rect x={220} y={100} width={120} height={30} rx={6} fill={C.emerald} opacity={0.2} stroke={C.emerald} />
      <text x={280} y={120} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.emerald}>NH₃ / NH₄⁺</text>
      {/* Nitrification arrows */}
      <line x1={280} y1={130} x2={280} y2={165} stroke={C.emerald} strokeWidth="1.5" markerEnd="url(#arrowEmerald)" />
      <text x={295} y={150} fontSize="9" fill={C.emerald}>Nitrification</text>
      <text x={295} y={160} fontSize="8" fill={C.gray}>(Nitrosomonas)</text>
      {/* NO2- */}
      <rect x={230} y={165} width={100} height={28} rx={6} fill={C.amber} opacity={0.2} stroke={C.amber} />
      <text x={280} y={183} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.amber}>NO₂⁻</text>
      <line x1={280} y1={193} x2={280} y2={225} stroke={C.amber} strokeWidth="1.5" markerEnd="url(#arrowAmber)" />
      <text x={295} y={212} fontSize="9" fill={C.amber}>(Nitrobacter)</text>
      {/* NO3- */}
      <rect x={220} y={225} width={120} height={30} rx={6} fill={C.rose} opacity={0.2} stroke={C.rose} />
      <text x={280} y={245} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.rose}>NO₃⁻ (nitrate)</text>
      {/* Denitrification arrow up-left */}
      <path d="M 220,240 Q 140,240 100,180 Q 80,120 100,50" fill="none" stroke={C.violet} strokeWidth="1.5" markerEnd="url(#arrowViolet)" strokeDasharray="5,3" />
      <text x={70} y={130} fontSize="9" fill={C.violet} fontWeight="bold">Denitrification</text>
      <text x={70} y={140} fontSize="8" fill={C.gray}>(→ N₂)</text>
      {/* Assimilation */}
      <path d="M 340,240 Q 420,200 460,120" fill="none" stroke={C.teal} strokeWidth="1.5" markerEnd="url(#arrowTeal)" />
      <text x={420} y={180} fontSize="9" fill={C.teal} fontWeight="bold">Assimilation</text>
      <text x={420} y={190} fontSize="8" fill={C.gray}>(Biomass)</text>
      {/* Arrow markers */}
      <defs>
        <marker id="arrowSky" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.sky} /></marker>
        <marker id="arrowEmerald" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.emerald} /></marker>
        <marker id="arrowAmber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.amber} /></marker>
        <marker id="arrowViolet" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.violet} /></marker>
        <marker id="arrowTeal" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.teal} /></marker>
      </defs>
    </SvgWrap>
  );
}

// ===== 5. Carbon Cycle =====
function CarbonCycleDiagram() {
  return (
    <SvgWrap width={560} height={300}>
      <text x={280} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>Carbon Cycle</text>
      {/* Atmosphere CO2 */}
      <rect x={210} y={35} width={140} height={30} rx={6} fill={C.sky} opacity={0.15} stroke={C.sky} />
      <text x={280} y={55} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.sky}>CO₂ (atmosphere)</text>
      {/* Photosynthesis down */}
      <line x1={200} y1={65} x2={140} y2={120} stroke={C.emerald} strokeWidth="1.5" markerEnd="url(#arrowC1)" />
      <text x={120} y={95} fontSize="9" fill={C.emerald}>Photosynthesis</text>
      {/* Respiration up */}
      <line x1={140} y1={120} x2={200} y2={65} stroke={C.amber} strokeWidth="1.5" markerEnd="url(#arrowC2)" />
      <text x={145} y={95} fontSize="9" fill={C.amber}>Respiration</text>
      {/* Plants/Biomass */}
      <rect x={80} y={120} width={120} height={28} rx={6} fill={C.emerald} opacity={0.15} stroke={C.emerald} />
      <text x={140} y={138} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.emerald}>Biomass (C₆H₁₂O₆)</text>
      {/* Fossil fuel combustion */}
      <path d="M 140,148 L 140,200" stroke={C.rose} strokeWidth="1.5" markerEnd="url(#arrowC3)" />
      <text x={150} y={180} fontSize="9" fill={C.rose}>Burial →</text>
      {/* Fossil fuels */}
      <rect x={80} y={200} width={120} height={28} rx={6} fill={C.gray} opacity={0.2} stroke={C.gray} />
      <text x={140} y={218} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.gray}>Fossil Fuels</text>
      {/* Combustion arrow up to atmosphere */}
      <path d="M 200,214 Q 340,214 340,65" fill="none" stroke={C.rose} strokeWidth="1.5" markerEnd="url(#arrowC4)" strokeDasharray="5,3" />
      <text x={300} y={145} fontSize="9" fill={C.rose} fontWeight="bold">Combustion</text>
      {/* Ocean dissolution */}
      <line x1={350} y1={65} x2={420} y2={120} stroke={C.teal} strokeWidth="1.5" markerEnd="url(#arrowC5)" />
      <text x={390} y={95} fontSize="9" fill={C.teal}>Dissolution</text>
      {/* Ocean */}
      <rect x={360} y={120} width={160} height={50} rx={6} fill={C.teal} opacity={0.15} stroke={C.teal} />
      <text x={440} y={140} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.teal}>Ocean</text>
      <text x={440} y={155} textAnchor="middle" fontSize="9" fill={C.teal}>HCO₃⁻ / CO₃²⁻</text>
      {/* Defs */}
      <defs>
        <marker id="arrowC1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.emerald} /></marker>
        <marker id="arrowC2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.amber} /></marker>
        <marker id="arrowC3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.rose} /></marker>
        <marker id="arrowC4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.rose} /></marker>
        <marker id="arrowC5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.teal} /></marker>
      </defs>
    </SvgWrap>
  );
}

// ===== 6. Cell Structure =====
function CellStructureDiagram() {
  return (
    <SvgWrap width={520} height={300}>
      <text x={260} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Prokaryotic vs Eukaryotic Cell Structure
      </text>
      {/* Prokaryotic cell */}
      <text x={130} y={45} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.emerald}>Prokaryotic (Bacteria)</text>
      <circle cx={130} cy={150} r={70} fill={C.emerald} opacity={0.1} stroke={C.emerald} strokeWidth="2" />
      <circle cx={130} cy={150} r={50} fill="none" stroke={C.emerald} strokeWidth="1" strokeDasharray="3,3" />
      <circle cx={130} cy={150} r={25} fill={C.sky} opacity={0.2} stroke={C.sky} strokeWidth="1" />
      <text x={130} y={153} textAnchor="middle" fontSize="9" fill={C.dark}>Nucleoid</text>
      <text x={130} y={90} textAnchor="middle" fontSize="8" fill={C.emerald}>Cell wall</text>
      <text x={130} y={100} textAnchor="middle" fontSize="8" fill={C.emerald}>Membrane</text>
      <circle cx={100} cy={120} r={4} fill={C.amber} /><text x={95} y={135} fontSize="7" fill={C.amber}>Ribosome</text>
      <circle cx={160} cy={130} r={4} fill={C.amber} />
      <circle cx={110} cy={180} r={4} fill={C.amber} />

      {/* Eukaryotic cell */}
      <text x={390} y={45} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.violet}>Eukaryotic</text>
      <ellipse cx={390} cy={150} rx={90} ry={70} fill={C.violet} opacity={0.08} stroke={C.violet} strokeWidth="2" />
      {/* Nucleus */}
      <circle cx={420} cy={140} r={30} fill={C.rose} opacity={0.15} stroke={C.rose} strokeWidth="1.5" />
      <text x={420} y={143} textAnchor="middle" fontSize="9" fill={C.rose}>Nucleus</text>
      {/* Mitochondria */}
      <ellipse cx={360} cy={170} rx={15} ry={8} fill={C.amber} opacity={0.2} stroke={C.amber} />
      <text x={335} y={173} fontSize="7" fill={C.amber}>Mito</text>
      {/* ER */}
      <path d="M 345,120 Q 365,110 375,125 Q 385,140 370,150" fill="none" stroke={C.teal} strokeWidth="1.5" />
      <text x={340} y={115} fontSize="7" fill={C.teal}>ER</text>
      {/* Ribosomes */}
      <circle cx={350} cy={135} r={3} fill={C.amber} />
      <circle cx={380} cy={165} r={3} fill={C.amber} />
      {/* Labels */}
      <text x={130} y={245} textAnchor="middle" fontSize="9" fill={C.gray}>No true nucleus · No membrane-bound organelles · ~1 μm</text>
      <text x={390} y={245} textAnchor="middle" fontSize="9" fill={C.gray}>True nucleus · Membrane-bound organelles · 10-100 μm</text>
    </SvgWrap>
  );
}

// ===== 7. Atmosphere Layers =====
function AtmosphereLayersDiagram() {
  return (
    <SvgWrap width={400} height={350}>
      <text x={200} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>Atmospheric Layers</text>
      {/* Thermosphere */}
      <rect x={80} y={35} width={240} height={50} fill={C.rose} opacity={0.1} stroke={C.rose} />
      <text x={200} y={55} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.rose}>Thermosphere</text>
      <text x={200} y={70} textAnchor="middle" fontSize="9" fill={C.gray}>{"(above 85 km, ionized, satellites)"}</text>
      {/* Mesosphere */}
      <rect x={80} y={85} width={240} height={45} fill={C.violet} opacity={0.1} stroke={C.violet} />
      <text x={200} y={105} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.violet}>Mesosphere</text>
      <text x={200} y={120} textAnchor="middle" fontSize="9" fill={C.gray}>(50-85 km, meteors burn)</text>
      {/* Stratosphere */}
      <rect x={80} y={130} width={240} height={80} fill={C.amber} opacity={0.1} stroke={C.amber} />
      <text x={200} y={155} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.amber}>Stratosphere</text>
      <text x={200} y={170} textAnchor="middle" fontSize="9" fill={C.gray}>(12-50 km, ozone layer)</text>
      {/* Ozone layer */}
      <rect x={100} y={175} width={200} height={25} fill={C.amber} opacity={0.2} stroke={C.amber} strokeDasharray="3,2" />
      <text x={200} y={192} textAnchor="middle" fontSize="9" fill={C.amber} fontWeight="bold">O₃ ozone layer (15-30 km)</text>
      {/* Troposphere */}
      <rect x={80} y={210} width={240} height={55} fill={C.emerald} opacity={0.1} stroke={C.emerald} />
      <text x={200} y={230} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.emerald}>Troposphere</text>
      <text x={200} y={245} textAnchor="middle" fontSize="9" fill={C.gray}>(0-12 km, weather, 75% mass)</text>
      {/* Altitude axis */}
      <text x={45} y={60} fontSize="9" fill={C.gray}>~100 km</text>
      <text x={45} y={215} fontSize="9" fill={C.gray}>0 km</text>
      <text x={30} y={140} textAnchor="middle" fontSize="9" fill={C.gray} transform="rotate(-90, 30, 140)">Altitude</text>
    </SvgWrap>
  );
}

// ===== 8. Monod Curve =====
function MonodCurveDiagram() {
  return (
    <SvgWrap width={500} height={260}>
      <text x={250} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Monod Growth Kinetics: μ vs S
      </text>
      <line x1={60} y1={220} x2={460} y2={220} stroke={C.gray} strokeWidth="1.5" />
      <line x1={60} y1={40} x2={60} y2={220} stroke={C.gray} strokeWidth="1.5" />
      <text x={260} y={245} textAnchor="middle" fontSize="11" fill={C.gray}>Substrate concentration, S (mg/L)</text>
      <text x={20} y={130} textAnchor="middle" fontSize="11" fill={C.gray} transform="rotate(-90, 20, 130)">Specific growth rate, μ</text>
      {/* Monod curve */}
      <path d="M 60,220 Q 120,220 180,120 Q 240,60 460,48" fill="none" stroke={C.emerald} strokeWidth="2.5" />
      {/* μmax line */}
      <line x1={60} y1={48} x2={460} y2={48} stroke={C.gray} strokeDasharray="3,3" strokeWidth="1" />
      <text x={470} y={50} fontSize="10" fill={C.gray}>μmax</text>
      {/* Ks marker */}
      <line x1={180} y1={48} x2={180} y2={220} stroke={C.amber} strokeDasharray="3,3" strokeWidth="1" />
      <circle cx={180} cy={134} r={4} fill={C.amber} />
      <text x={150} y={235} fontSize="10" fill={C.amber} fontWeight="bold">Ks</text>
      <text x={140} y={130} fontSize="9" fill={C.amber}>μ = μmax/2</text>
      {/* Formula */}
      <text x={200} y={80} fontSize="11" fill={C.emerald} fontWeight="bold">μ = μmax · S / (Ks + S)</text>
    </SvgWrap>
  );
}

// ===== 9. Titration Curve =====
function TitrationCurveDiagram() {
  return (
    <SvgWrap width={500} height={260}>
      <text x={250} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Acid-Base Titration Curve (Strong Acid + Strong Base)
      </text>
      <line x1={60} y1={220} x2={460} y2={220} stroke={C.gray} strokeWidth="1.5" />
      <line x1={60} y1={40} x2={60} y2={220} stroke={C.gray} strokeWidth="1.5" />
      <text x={260} y={245} textAnchor="middle" fontSize="11" fill={C.gray}>Volume of NaOH added (mL)</text>
      <text x={20} y={130} textAnchor="middle" fontSize="11" fill={C.gray} transform="rotate(-90, 20, 130)">pH</text>
      {/* S-curve */}
      <path d="M 60,210 L 120,205 Q 180,200 220,150 Q 260,50 300,45 L 460,42" fill="none" stroke={C.violet} strokeWidth="2.5" />
      {/* Equivalence point */}
      <circle cx={240} cy={130} r={5} fill={C.rose} />
      <text x={250} y={128} fontSize="10" fill={C.rose} fontWeight="bold">Equivalence point</text>
      <text x={250} y={140} fontSize="9" fill={C.rose}>pH = 7 (strong + strong)</text>
      {/* pH markers */}
      <text x={45} y={48} fontSize="8" fill={C.gray}>14</text>
      <text x={45} y={133} fontSize="8" fill={C.gray}>7</text>
      <text x={45} y={213} fontSize="8" fill={C.gray}>1</text>
    </SvgWrap>
  );
}

// ===== 10. Equilibrium Shift =====
function EquilibriumShiftDiagram() {
  return (
    <SvgWrap width={480} height={200}>
      <text x={240} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Le Chatelier's Principle — Equilibrium Shift
      </text>
      {/* Reactants */}
      <rect x={40} y={70} width={100} height={40} rx={8} fill={C.sky} opacity={0.2} stroke={C.sky} strokeWidth="2" />
      <text x={90} y={95} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.sky}>Reactants</text>
      {/* Double arrow */}
      <text x={170} y={80} fontSize="14" fill={C.gray}>⇌</text>
      <text x={170} y={105} fontSize="14" fill={C.gray}>⇌</text>
      {/* Products */}
      <rect x={220} y={70} width={100} height={40} rx={8} fill={C.emerald} opacity={0.2} stroke={C.emerald} strokeWidth="2" />
      <text x={270} y={95} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.emerald}>Products</text>
      {/* Stress arrows */}
      <text x={370} y={75} fontSize="10" fill={C.rose} fontWeight="bold">↑ Add reactant</text>
      <text x={370} y={90} fontSize="9" fill={C.gray}>→ Shift RIGHT</text>
      <text x={370} y={110} fontSize="10" fill={C.amber} fontWeight="bold">↑ Add product</text>
      <text x={370} y={125} fontSize="9" fill={C.gray}>→ Shift LEFT</text>
      <text x={370} y={145} fontSize="10" fill={C.violet} fontWeight="bold">↑ Temperature</text>
      <text x={370} y={160} fontSize="9" fill={C.gray}>→ Depends on ΔH</text>
      <text x={90} y={140} fontSize="9" fill={C.gray}>Catalyst: no shift</text>
      <text x={90} y={155} fontSize="9" fill={C.gray}>(only faster)</text>
    </SvgWrap>
  );
}

// ===== 11. Electron Transport Chain =====
function ElectronTransportDiagram() {
  return (
    <SvgWrap width={520} height={280}>
      <text x={260} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Electron Transport Chain & Oxidative Phosphorylation
      </text>
      {/* Membrane */}
      <rect x={40} y={100} width={440} height={80} fill={C.amber} opacity={0.1} stroke={C.amber} strokeWidth="1" strokeDasharray="4,2" />
      <text x={470} y={145} fontSize="9" fill={C.amber}>Membrane</text>
      {/* Complex I */}
      <rect x={70} y={110} width={60} height={60} rx={6} fill={C.sky} opacity={0.3} stroke={C.sky} strokeWidth="2" />
      <text x={100} y={145} textAnchor="middle" fontSize="10" fontWeight="bold" fill={C.sky}>I</text>
      <text x={100} y={175} fontSize="8" fill={C.gray}>NADH→</text>
      {/* Complex II */}
      <rect x={170} y={110} width={60} height={60} rx={6} fill={C.emerald} opacity={0.3} stroke={C.emerald} strokeWidth="2" />
      <text x={200} y={145} textAnchor="middle" fontSize="10" fontWeight="bold" fill={C.emerald}>II</text>
      <text x={200} y={175} fontSize="8" fill={C.gray}>FADH₂→</text>
      {/* Complex III */}
      <rect x={270} y={110} width={60} height={60} rx={6} fill={C.violet} opacity={0.3} stroke={C.violet} strokeWidth="2" />
      <text x={300} y={145} textAnchor="middle" fontSize="10" fontWeight="bold" fill={C.violet}>III</text>
      {/* Complex IV */}
      <rect x={370} y={110} width={60} height={60} rx={6} fill={C.rose} opacity={0.3} stroke={C.rose} strokeWidth="2" />
      <text x={400} y={145} textAnchor="middle" fontSize="10" fontWeight="bold" fill={C.rose}>IV</text>
      {/* Arrows between complexes */}
      <line x1={130} y1={140} x2={170} y2={140} stroke={C.gray} strokeWidth="1" markerEnd="url(#arrowEtc)" />
      <line x1={230} y1={140} x2={270} y2={140} stroke={C.gray} strokeWidth="1" markerEnd="url(#arrowEtc)" />
      <line x1={330} y1={140} x2={370} y2={140} stroke={C.gray} strokeWidth="1" markerEnd="url(#arrowEtc)" />
      {/* H+ pumped out */}
      <text x={100} y={105} fontSize="8" fill={C.rose}>4H⁺↑</text>
      <text x={300} y={105} fontSize="8" fill={C.rose}>4H⁺↑</text>
      <text x={400} y={105} fontSize="8" fill={C.rose}>2H⁺↑</text>
      {/* O2 → H2O */}
      <text x={440} y={175} fontSize="8" fill={C.gray}>½O₂→H₂O</text>
      {/* ATP synthase */}
      <rect x={460} y={110} width={20} height={60} rx={4} fill={C.amber} opacity={0.3} stroke={C.amber} strokeWidth="2" />
      <text x={470} y={175} fontSize="7" fill={C.amber}>ATP</text>
      {/* H+ return */}
      <path d="M 470,100 Q 470,70 260,70 Q 100,70 100,100" fill="none" stroke={C.rose} strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#arrowEtc2)" />
      <text x={260} y={65} textAnchor="middle" fontSize="9" fill={C.rose}>H⁺ flows back → ATP</text>
      <defs>
        <marker id="arrowEtc" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.gray} /></marker>
        <marker id="arrowEtc2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.rose} /></marker>
      </defs>
    </SvgWrap>
  );
}

// ===== 12. Glycolysis =====
function GlycolysisDiagram() {
  return (
    <SvgWrap width={480} height={320}>
      <text x={240} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Glycolysis (EMP Pathway) — Net: 2 ATP + 2 NADH
      </text>
      {/* Glucose */}
      <rect x={170} y={35} width={140} height={28} rx={6} fill={C.emerald} opacity={0.2} stroke={C.emerald} />
      <text x={240} y={53} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.emerald}>Glucose (C₆H₁₂O₆)</text>
      <line x1={240} y1={63} x2={240} y2={80} stroke={C.gray} strokeWidth="1" markerEnd="url(#arrowG)" />
      <text x={255} y={75} fontSize="8" fill={C.rose}>-2 ATP (invest)</text>
      {/* G6P → F6P */}
      <rect x={170} y={80} width={140} height={24} rx={4} fill={C.sky} opacity={0.15} stroke={C.sky} />
      <text x={240} y={96} textAnchor="middle" fontSize="10" fill={C.sky}>G6P → F1,6BP</text>
      <line x1={240} y1={104} x2={240} y2={120} stroke={C.gray} strokeWidth="1" markerEnd="url(#arrowG)" />
      {/* Split */}
      <text x={280} y={115} fontSize="9" fill={C.gray}>↓ Aldolase</text>
      {/* G3P x2 */}
      <rect x={100} y={120} width={120} height={24} rx={4} fill={C.amber} opacity={0.15} stroke={C.amber} />
      <text x={160} y={136} textAnchor="middle" fontSize="10" fill={C.amber}>G3P × 2</text>
      <line x1={160} y1={144} x2={160} y2={160} stroke={C.gray} strokeWidth="1" markerEnd="url(#arrowG)" />
      <text x={175} y={155} fontSize="8" fill={C.emerald}>+2 NADH</text>
      {/* 3-PG → PEP */}
      <rect x={100} y={160} width={120} height={24} rx={4} fill={C.violet} opacity={0.15} stroke={C.violet} />
      <text x={160} y={176} textAnchor="middle" fontSize="10" fill={C.violet}>3-PG → PEP</text>
      <line x1={160} y1={184} x2={160} y2={200} stroke={C.gray} strokeWidth="1" markerEnd="url(#arrowG)" />
      <text x={175} y={195} fontSize="8" fill={C.emerald}>+4 ATP (gain)</text>
      {/* Pyruvate */}
      <rect x={80} y={200} width={160} height={28} rx={6} fill={C.rose} opacity={0.2} stroke={C.rose} />
      <text x={160} y={218} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.rose}>2 × Pyruvate</text>
      {/* Net yield */}
      <rect x={300} y={190} width={160} height={50} rx={6} fill={C.emerald} opacity={0.1} stroke={C.emerald} />
      <text x={380} y={208} textAnchor="middle" fontSize="10" fontWeight="bold" fill={C.emerald}>Net Yield:</text>
      <text x={380} y={222} textAnchor="middle" fontSize="9" fill={C.emerald}>+2 ATP</text>
      <text x={380} y={234} textAnchor="middle" fontSize="9" fill={C.emerald}>+2 NADH</text>
      <defs>
        <marker id="arrowG" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.gray} /></marker>
      </defs>
    </SvgWrap>
  );
}

// ===== 13. TCA Cycle =====
function TCACycleDiagram() {
  return (
    <SvgWrap width={400} height={400}>
      <text x={200} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        TCA Cycle (Krebs Cycle)
      </text>
      {/* Circle of reactions */}
      {[
        { x: 200, y: 50, label: "Acetyl-CoA", color: C.emerald },
        { x: 300, y: 100, label: "Citrate", color: C.sky },
        { x: 330, y: 200, label: "α-KG", color: C.amber },
        { x: 300, y: 300, label: "Succinyl-CoA", color: C.violet },
        { x: 200, y: 330, label: "Succinate", color: C.rose },
        { x: 100, y: 300, label: "Fumarate", color: C.teal },
        { x: 70, y: 200, label: "Malate", color: C.sky },
        { x: 100, y: 100, label: "OAA", color: C.emerald },
      ].map((node, i) => (
        <g key={i}>
          <rect x={node.x - 45} y={node.y - 12} width={90} height={24} rx={6} fill={node.color} opacity={0.15} stroke={node.color} strokeWidth="1.5" />
          <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize="9" fontWeight="bold" fill={node.color}>{node.label}</text>
        </g>
      ))}
      {/* Arrows (simplified - circular) */}
      <text x={280} y={75} fontSize="8" fill={C.gray}>→ Citrate synthase</text>
      <text x={350} y={150} fontSize="8" fill={C.amber}>NADH+CO₂</text>
      <text x={350} y={250} fontSize="8" fill={C.amber}>NADH+CO₂</text>
      <text x={250} y={360} fontSize="8" fill={C.emerald}>FADH₂</text>
      <text x={100} y={360} fontSize="8" fill={C.emerald}>→ H₂O</text>
      <text x={30} y={250} fontSize="8" fill={C.emerald}>NADH</text>
      <text x={30} y={150} fontSize="8" fill={C.gray}>→ OAA</text>
      {/* Center label */}
      <text x={200} y={190} textAnchor="middle" fontSize="11" fontWeight="bold" fill={C.gray}>Per acetyl-CoA:</text>
      <text x={200} y={205} textAnchor="middle" fontSize="10" fill={C.gray}>3 NADH + 1 FADH₂</text>
      <text x={200} y={220} textAnchor="middle" fontSize="10" fill={C.gray}>+ 1 GTP + 2 CO₂</text>
    </SvgWrap>
  );
}

// ===== 14. Ozone Cycle (Chapman) =====
function OzoneCycleDiagram() {
  return (
    <SvgWrap width={460} height={280}>
      <text x={230} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Chapman Cycle — Stratospheric Ozone
      </text>
      {/* O2 */}
      <rect x={160} y={45} width={80} height={30} rx={6} fill={C.sky} opacity={0.2} stroke={C.sky} />
      <text x={200} y={65} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.sky}>O₂</text>
      {/* Step 1: Photolysis */}
      <line x1={200} y1={75} x2={200} y2={110} stroke={C.amber} strokeWidth="1.5" markerEnd="url(#arrowOz1)" />
      <text x={215} y={95} fontSize="9" fill={C.amber}>hν (UV)</text>
      {/* 2 O */}
      <rect x={140} y={110} width={120} height={30} rx={6} fill={C.emerald} opacity={0.2} stroke={C.emerald} />
      <text x={200} y={130} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.emerald}>2 O (atomic)</text>
      {/* Step 2: O + O2 -> O3 */}
      <line x1={200} y1={140} x2={200} y2={175} stroke={C.emerald} strokeWidth="1.5" markerEnd="url(#arrowOz2)" />
      <text x={215} y={160} fontSize="9" fill={C.emerald}>+ O₂</text>
      {/* O3 */}
      <rect x={160} y={175} width={80} height={30} rx={6} fill={C.rose} opacity={0.2} stroke={C.rose} />
      <text x={200} y={195} textAnchor="middle" fontSize="12" fontWeight="bold" fill={C.rose}>O₃ (ozone)</text>
      {/* Step 3: O3 photolysis back */}
      <path d="M 280,190 Q 360,190 360,130 Q 360,60 280,60" fill="none" stroke={C.amber} strokeWidth="1.5" markerEnd="url(#arrowOz3)" strokeDasharray="5,3" />
      <text x={370} y={130} fontSize="9" fill={C.amber}>hν (UV)</text>
      <text x={370} y={142} fontSize="8" fill={C.gray}>O₃→O+O₂</text>
      {/* CFC destruction */}
      <path d="M 160,190 Q 80,190 80,250" fill="none" stroke={C.violet} strokeWidth="1.5" markerEnd="url(#arrowOz4)" />
      <text x={40} y={220} fontSize="9" fill={C.violet} fontWeight="bold">Cl (from CFC)</text>
      <text x={40} y={232} fontSize="8" fill={C.gray}>catalytic destruction</text>
      <text x={40} y={244} fontSize="8" fill={C.gray}>Cl + O₃ → ClO + O₂</text>
      <defs>
        <marker id="arrowOz1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.amber} /></marker>
        <marker id="arrowOz2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.emerald} /></marker>
        <marker id="arrowOz3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.amber} /></marker>
        <marker id="arrowOz4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.violet} /></marker>
      </defs>
    </SvgWrap>
  );
}

// ===== 15. Water Treatment Flow =====
function WaterTreatmentFlowDiagram() {
  return (
    <SvgWrap width={560} height={200}>
      <text x={280} y={20} textAnchor="middle" fontSize="14" fontWeight="bold" fill={C.dark}>
        Conventional Water Treatment Flow
      </text>
      {/* Stages */}
      {[
        { x: 30, label: "Raw Water", color: C.sky },
        { x: 130, label: "Screening", color: C.gray },
        { x: 230, label: "Coagulation\n(Alum/PAC)", color: C.amber },
        { x: 330, label: "Flocculation", color: C.amber },
        { x: 430, label: "Sedimentation", color: C.teal },
        { x: 530, label: "Filtration\n+ Disinfection", color: C.emerald },
      ].map((stage, i) => (
        <g key={i}>
          <rect x={stage.x} y={60} width={90} height={50} rx={6} fill={stage.color} opacity={0.15} stroke={stage.color} strokeWidth="2" />
          {stage.label.split("\n").map((line, j) => (
            <text key={j} x={stage.x + 45} y={80 + j * 14} textAnchor="middle" fontSize="9" fontWeight="bold" fill={stage.color}>
              {line}
            </text>
          ))}
          {i < 5 && (
            <line x1={stage.x + 90} y1={85} x2={stage.x + 130} y2={85} stroke={C.gray} strokeWidth="1.5" markerEnd="url(#arrowWtf)" />
          )}
        </g>
      ))}
      {/* Sludge removal */}
      <path d="M 475,110 L 475,140 L 200,140" fill="none" stroke={C.gray} strokeWidth="1" strokeDasharray="3,2" />
      <text x={300} y={155} textAnchor="middle" fontSize="9" fill={C.gray}>Sludge → disposal</text>
      <defs>
        <marker id="arrowWtf" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill={C.gray} /></marker>
      </defs>
    </SvgWrap>
  );
}
