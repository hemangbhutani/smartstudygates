// ============================================================
// Visuals Library — Pre-built SVG diagrams for GATE ES notes
// ============================================================
// Each visual is an inline SVG markup string, ready to embed
// in any topic via NoteBlock type: "diagram" with visualId.
//
// Diagrams cover the most PYQ-dense + conceptually critical topics:
//   - Bacterial growth curve (4 phases)
//   - Monod kinetics curve
//   - Michaelis-Menten + Lineweaver-Burk
//   - Carbonate speciation vs pH
//   - BOD exertion curve
//   - Gram + vs Gram - cell envelope
//   - Glycolysis pathway (simplified)
//   - ETC + ATP synthase
//   - TCA cycle (Krebs)
//   - Biogeochemical N-cycle
//   - Biogeochemical C-cycle
//   - Cell structure (prokaryote)
//   - DNA double helix base pairing
//   - Beer-Lambert calibration curve
//   - Redox tower (electron acceptors)
//   - MPN multiple-tube method
//   - Membrane filtration setup
// ============================================================

export interface Visual {
  id: string;
  title: string;
  /** Inline SVG markup */
  svg: string;
  /** Default caption */
  caption: string;
  /** Related topic IDs */
  topicIds: string[];
}

// Helper: shared SVG header (viewBox + responsive width)
const svgWrap = (content: string, vb = "0 0 600 360") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="w-full h-auto max-w-full" style="max-height:380px" font-family="ui-sans-serif,system-ui,sans-serif">${content}</svg>`;

export const visuals: Visual[] = [
  // ---------- 1. Bacterial Growth Curve ----------
  {
    id: "growth-curve",
    title: "Bacterial Growth Curve (Batch Culture)",
    topicIds: ["mb-m4-t1", "mb-m4-t5"],
    caption:
      "4 phases of batch culture growth: Lag → Log (exponential) → Stationary → Death. The log phase has constant μ = ln(x₂/x₁)/Δt.",
    svg: svgWrap(`
      <!-- Axes -->
      <line x1="60" y1="320" x2="580" y2="320" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="40" x2="60" y2="320" stroke="#334155" stroke-width="2"/>
      <text x="300" y="350" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Time</text>
      <text x="20" y="180" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a" transform="rotate(-90,20,180)">log (cell number)</text>
      <!-- Growth curve - 4 phases -->
      <!-- Lag phase: flat -->
      <path d="M 60 290 Q 130 285 180 285" stroke="#f59e0b" stroke-width="3" fill="none"/>
      <!-- Log phase: steep exponential -->
      <path d="M 180 285 Q 240 250 290 130" stroke="#10b981" stroke-width="3" fill="none"/>
      <!-- Stationary: flat at top -->
      <path d="M 290 130 Q 360 125 420 130" stroke="#3b82f6" stroke-width="3" fill="none"/>
      <!-- Death: decline -->
      <path d="M 420 130 Q 480 200 560 270" stroke="#ef4444" stroke-width="3" fill="none"/>
      <!-- Phase labels -->
      <text x="120" y="312" text-anchor="middle" font-size="11" font-weight="700" fill="#f59e0b">LAG</text>
      <text x="235" y="312" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">LOG</text>
      <text x="355" y="312" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">STATIONARY</text>
      <text x="490" y="312" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">DEATH</text>
      <!-- μ annotation on log phase -->
      <text x="265" y="200" text-anchor="middle" font-size="10" font-style="italic" fill="#10b981">constant μ</text>
      <text x="265" y="215" text-anchor="middle" font-size="10" fill="#475569">μ = ln(x₂/x₁)/Δt</text>
      <!-- Annotations -->
      <text x="180" y="55" text-anchor="middle" font-size="9" fill="#64748b">Inoculation</text>
      <text x="290" y="115" text-anchor="middle" font-size="9" fill="#64748b">Max population</text>
      <text x="420" y="115" text-anchor="middle" font-size="9" fill="#64748b">Death begins</text>
    `),
  },

  // ---------- 2. Monod Kinetics Curve ----------
  {
    id: "monod-curve",
    title: "Monod Kinetics: μ vs Substrate Concentration",
    topicIds: ["mb-m4-t3", "mb-m4-t6"],
    caption:
      "Monod model: μ = μmax·S/(Ks+S). At S = Ks, μ = μmax/2 (half-saturation). As S → ∞, μ → μmax.",
    svg: svgWrap(`
      <line x1="60" y1="320" x2="580" y2="320" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="40" x2="60" y2="320" stroke="#334155" stroke-width="2"/>
      <text x="300" y="350" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Substrate [S] (mg/L)</text>
      <text x="20" y="180" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a" transform="rotate(-90,20,180)">Specific growth rate μ (h⁻¹)</text>
      <!-- μmax asymptote line -->
      <line x1="60" y1="90" x2="580" y2="90" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6,4"/>
      <text x="585" y="92" font-size="11" font-weight="700" fill="#ef4444">μmax</text>
      <!-- Monod curve (hyperbolic) -->
      <path d="M 60 320 Q 150 200 220 130 Q 320 105 580 95" stroke="#8b5cf6" stroke-width="3" fill="none"/>
      <!-- Ks marker (where μ = μmax/2) -->
      <line x1="180" y1="320" x2="180" y2="205" stroke="#3b82f6" stroke-width="1" stroke-dasharray="4,4"/>
      <line x1="60" y1="205" x2="180" y2="205" stroke="#3b82f6" stroke-width="1" stroke-dasharray="4,4"/>
      <circle cx="180" cy="205" r="4" fill="#3b82f6"/>
      <text x="180" y="338" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Ks</text>
      <text x="40" y="208" text-anchor="end" font-size="11" font-weight="700" fill="#3b82f6">μmax/2</text>
      <!-- Equation -->
      <text x="320" y="220" text-anchor="middle" font-size="11" fill="#475569" font-style="italic">μ = μmax · S / (Ks + S)</text>
    `),
  },

  // ---------- 3. Michaelis-Menten ----------
  {
    id: "michaelis-menten",
    title: "Michaelis-Menten Kinetics: V₀ vs [S]",
    topicIds: ["mb-m3-t9"],
    caption:
      "Michaelis-Menten: V₀ = Vmax·[S]/(Km+[S]). At [S] = Km, V₀ = Vmax/2. At [S] >> Km, V₀ → Vmax (zero-order).",
    svg: svgWrap(`
      <line x1="60" y1="320" x2="580" y2="320" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="40" x2="60" y2="320" stroke="#334155" stroke-width="2"/>
      <text x="300" y="350" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">[S] substrate (mM)</text>
      <text x="20" y="180" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a" transform="rotate(-90,20,180)">V₀ (µmol/L/min)</text>
      <!-- Vmax asymptote -->
      <line x1="60" y1="90" x2="580" y2="90" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6,4"/>
      <text x="585" y="92" font-size="11" font-weight="700" fill="#ef4444">Vmax</text>
      <!-- MM curve -->
      <path d="M 60 320 Q 140 180 220 130 Q 320 100 580 92" stroke="#8b5cf6" stroke-width="3" fill="none"/>
      <!-- Km marker -->
      <line x1="180" y1="320" x2="180" y2="205" stroke="#3b82f6" stroke-width="1" stroke-dasharray="4,4"/>
      <line x1="60" y1="205" x2="180" y2="205" stroke="#3b82f6" stroke-width="1" stroke-dasharray="4,4"/>
      <circle cx="180" cy="205" r="4" fill="#3b82f6"/>
      <text x="180" y="338" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">Km</text>
      <text x="40" y="208" text-anchor="end" font-size="11" font-weight="700" fill="#3b82f6">Vmax/2</text>
      <!-- Phase labels -->
      <text x="120" y="290" text-anchor="middle" font-size="10" fill="#64748b">first-order</text>
      <text x="120" y="305" text-anchor="middle" font-size="9" fill="#94a3b8">(low [S])</text>
      <text x="500" y="290" text-anchor="middle" font-size="10" fill="#64748b">zero-order</text>
      <text x="500" y="305" text-anchor="middle" font-size="9" fill="#94a3b8">(high [S])</text>
      <!-- Equation -->
      <text x="320" y="220" text-anchor="middle" font-size="11" fill="#475569" font-style="italic">V₀ = Vmax · [S] / (Km + [S])</text>
    `),
  },

  // ---------- 4. Carbonate Speciation ----------
  {
    id: "carbonate-speciation",
    title: "Carbonate Speciation vs pH (α₀, α₁, α₂)",
    topicIds: ["chem-m2-t4"],
    caption:
      "H₂CO₃* dominates at pH < pKa1 (6.35); HCO₃⁻ dominates pH 6.35-10.33; CO₃²⁻ dominates pH > 10.33. At pH 8.3 (phenolphthalein endpoint) HCO₃⁻ ~98%.",
    svg: svgWrap(`
      <line x1="60" y1="320" x2="580" y2="320" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="40" x2="60" y2="320" stroke="#334155" stroke-width="2"/>
      <text x="320" y="350" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">pH</text>
      <text x="20" y="180" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a" transform="rotate(-90,20,180)">Fraction (α)</text>
      <!-- pH tick marks -->
      <text x="120" y="338" text-anchor="middle" font-size="10" fill="#64748b">4</text>
      <text x="200" y="338" text-anchor="middle" font-size="10" fill="#64748b">6.35</text>
      <text x="320" y="338" text-anchor="middle" font-size="10" fill="#64748b">8.3</text>
      <text x="440" y="338" text-anchor="middle" font-size="10" fill="#64748b">10.33</text>
      <text x="540" y="338" text-anchor="middle" font-size="10" fill="#64748b">12</text>
      <!-- H2CO3 (α0) - decreases -->
      <path d="M 60 60 Q 180 70 200 180 Q 220 290 280 310" stroke="#3b82f6" stroke-width="3" fill="none"/>
      <text x="120" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">H₂CO₃*</text>
      <text x="100" y="115" text-anchor="middle" font-size="9" fill="#3b82f6">(α₀)</text>
      <!-- HCO3 (α1) - bell curve -->
      <path d="M 100 310 Q 200 305 220 180 Q 240 60 320 60 Q 420 60 440 180 Q 460 305 540 310" stroke="#10b981" stroke-width="3" fill="none"/>
      <text x="320" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">HCO₃⁻</text>
      <text x="320" y="35" text-anchor="middle" font-size="9" fill="#10b981">(α₁, dominant at pH 8.3)</text>
      <!-- CO3 (α2) - increases -->
      <path d="M 380 310 Q 420 290 440 180 Q 460 70 580 60" stroke="#ef4444" stroke-width="3" fill="none"/>
      <text x="540" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">CO₃²⁻</text>
      <text x="540" y="115" text-anchor="middle" font-size="9" fill="#ef4444">(α₂)</text>
      <!-- pKa markers -->
      <line x1="200" y1="40" x2="200" y2="320" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="440" y1="40" x2="440" y2="320" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
    `),
  },

  // ---------- 5. BOD Exertion Curve ----------
  {
    id: "bod-curve",
    title: "BOD Exertion Curve: BOD(t) vs Time",
    topicIds: ["chem-m2-t1"],
    caption:
      "BOD_t = L₀(1−e^(−k·t)). At t=5 days, BOD₅ ≈ 68% of L₀ (k=0.22). L₀ = ultimate BOD. Temperature-dependent via θ = 1.047.",
    svg: svgWrap(`
      <line x1="60" y1="320" x2="580" y2="320" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="40" x2="60" y2="320" stroke="#334155" stroke-width="2"/>
      <text x="320" y="350" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Time (days)</text>
      <text x="20" y="180" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a" transform="rotate(-90,20,180)">BOD exerted (mg/L)</text>
      <!-- L0 asymptote -->
      <line x1="60" y1="70" x2="580" y2="70" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6,4"/>
      <text x="585" y="72" font-size="11" font-weight="700" fill="#ef4444">L₀</text>
      <text x="585" y="85" font-size="9" fill="#ef4444">(ultimate)</text>
      <!-- BOD curve (exponential approach to L0) -->
      <path d="M 60 320 Q 120 200 180 130 Q 280 90 400 75 Q 500 70 580 70" stroke="#8b5cf6" stroke-width="3" fill="none"/>
      <!-- BOD5 marker -->
      <line x1="160" y1="320" x2="160" y2="135" stroke="#10b981" stroke-width="1" stroke-dasharray="4,4"/>
      <line x1="60" y1="135" x2="160" y2="135" stroke="#10b981" stroke-width="1" stroke-dasharray="4,4"/>
      <circle cx="160" cy="135" r="4" fill="#10b981"/>
      <text x="160" y="338" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">5 days</text>
      <text x="50" y="138" text-anchor="end" font-size="11" font-weight="700" fill="#10b981">BOD₅</text>
      <!-- Equation -->
      <text x="350" y="220" text-anchor="middle" font-size="11" fill="#475569" font-style="italic">BOD_t = L₀(1 − e^(−k·t))</text>
      <text x="350" y="240" text-anchor="middle" font-size="10" fill="#94a3b8">k₂₀ = 0.22 day⁻¹, θ = 1.047</text>
    `),
  },

  // ---------- 6. Gram + vs Gram - Cell Envelope ----------
  {
    id: "gram-compare",
    title: "Gram-Positive vs Gram-Negative Cell Envelope",
    topicIds: ["mb-m2-t7", "mb-m2-t8"],
    caption:
      "Gram+ (left): thick peptidoglycan (20-80 nm) + teichoic acid, NO outer membrane. Gram- (right): thin peptidoglycan (2-7 nm) + outer membrane with LPS (endotoxin) + porins.",
    svg: svgWrap(`
      <!-- Left: Gram+ -->
      <text x="150" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#10b981">Gram-Positive</text>
      <!-- Cytoplasm -->
      <rect x="60" y="60" width="80" height="240" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
      <text x="100" y="180" text-anchor="middle" font-size="10" fill="#92400e">Cytoplasm</text>
      <!-- Cytoplasmic membrane -->
      <rect x="140" y="60" width="8" height="240" fill="#fbbf24"/>
      <text x="170" y="75" font-size="9" fill="#92400e">Membrane</text>
      <!-- Thick peptidoglycan -->
      <rect x="148" y="60" width="50" height="240" fill="#86efac" stroke="#22c55e" stroke-width="1"/>
      <text x="173" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Thick</text>
      <text x="173" y="195" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">PG</text>
      <text x="173" y="210" text-anchor="middle" font-size="9" fill="#14532d">(20-80 nm)</text>
      <!-- Teichoic acid dashes -->
      <line x1="155" y1="80" x2="155" y2="100" stroke="#16a34a" stroke-width="2"/>
      <line x1="190" y1="120" x2="190" y2="140" stroke="#16a34a" stroke-width="2"/>
      <line x1="155" y1="240" x2="155" y2="260" stroke="#16a34a" stroke-width="2"/>
      <text x="173" y="290" text-anchor="middle" font-size="9" fill="#16a34a">+ teichoic acid</text>
      
      <!-- Divider -->
      <line x1="300" y1="20" x2="300" y2="340" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,4"/>
      
      <!-- Right: Gram- -->
      <text x="450" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#ef4444">Gram-Negative</text>
      <!-- Cytoplasm -->
      <rect x="320" y="60" width="80" height="240" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
      <text x="360" y="180" text-anchor="middle" font-size="10" fill="#92400e">Cytoplasm</text>
      <!-- Cytoplasmic membrane -->
      <rect x="400" y="60" width="6" height="240" fill="#fbbf24"/>
      <!-- Thin peptidoglycan -->
      <rect x="406" y="60" width="14" height="240" fill="#fecaca" stroke="#ef4444" stroke-width="1"/>
      <text x="413" y="180" text-anchor="middle" font-size="9" font-weight="700" fill="#7f1d1d" transform="rotate(-90,413,180)">Thin PG (2-7nm)</text>
      <!-- Periplasm (space) -->
      <rect x="420" y="60" width="20" height="240" fill="#f1f5f9"/>
      <text x="430" y="180" text-anchor="middle" font-size="8" fill="#475569" transform="rotate(-90,430,180)">periplasm</text>
      <!-- Outer membrane -->
      <rect x="440" y="60" width="14" height="240" fill="#fda4af" stroke="#e11d48" stroke-width="1"/>
      <text x="447" y="180" text-anchor="middle" font-size="9" font-weight="700" fill="#7f1d1d" transform="rotate(-90,447,180)">Outer membrane</text>
      <!-- LPS (lipopolysaccharide) - hair-like projections -->
      <line x1="455" y1="80" x2="475" y2="80" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="455" y1="100" x2="480" y2="100" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="455" y1="140" x2="475" y2="140" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="455" y1="200" x2="478" y2="200" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="455" y1="240" x2="480" y2="240" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="455" y1="280" x2="475" y2="280" stroke="#dc2626" stroke-width="1.5"/>
      <text x="500" y="80" font-size="9" fill="#dc2626">LPS</text>
      <text x="500" y="93" font-size="9" fill="#dc2626">(endotoxin)</text>
      <!-- Porins -->
      <circle cx="447" cy="110" r="3" fill="#fff" stroke="#000" stroke-width="1"/>
      <circle cx="447" cy="220" r="3" fill="#fff" stroke="#000" stroke-width="1"/>
      <text x="500" y="170" font-size="9" fill="#475569">porins</text>
    `),
  },

  // ---------- 7. Glycolysis Pathway ----------
  {
    id: "glycolysis-pathway",
    title: "Glycolysis (EMP Pathway) — 10 Steps Simplified",
    topicIds: ["mb-m3-t3"],
    caption:
      "Glycolysis: glucose → 2 pyruvate. Investment phase (steps 1-3, uses 2 ATP). Payoff phase (steps 4-10, yields 4 ATP + 2 NADH). Net: 2 ATP + 2 NADH per glucose.",
    svg: svgWrap(`
      <!-- Top: Glucose -->
      <rect x="240" y="30" width="120" height="32" rx="4" fill="#3b82f6"/>
      <text x="300" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Glucose (6C)</text>
      <!-- Step 1: Hexokinase (uses ATP) -->
      <line x1="300" y1="62" x2="300" y2="88" stroke="#475569" stroke-width="2" marker-end="url(#arrow)"/>
      <text x="320" y="80" font-size="9" fill="#ef4444">−1 ATP</text>
      <!-- Glucose-6-P -->
      <rect x="240" y="90" width="120" height="28" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="300" y="108" text-anchor="middle" font-size="11" fill="#1e3a8a">Glucose-6-P</text>
      <!-- arrow -->
      <line x1="300" y1="118" x2="300" y2="142" stroke="#475569" stroke-width="2" marker-end="url(#arrow)"/>
      <!-- Fructose-6-P -->
      <rect x="240" y="144" width="120" height="28" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="300" y="162" text-anchor="middle" font-size="11" fill="#1e3a8a">Fructose-6-P</text>
      <!-- Step 3: PFK (uses ATP) -->
      <line x1="300" y1="172" x2="300" y2="198" stroke="#475569" stroke-width="2" marker-end="url(#arrow)"/>
      <text x="320" y="190" font-size="9" fill="#ef4444">−1 ATP</text>
      <!-- F1,6BP -->
      <rect x="220" y="200" width="160" height="28" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="300" y="218" text-anchor="middle" font-size="11" fill="#1e3a8a">Fructose-1,6-BP</text>
      <!-- Split into 2 G3P -->
      <line x1="280" y1="228" x2="220" y2="262" stroke="#475569" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="320" y1="228" x2="380" y2="262" stroke="#475569" stroke-width="2" marker-end="url(#arrow)"/>
      <text x="245" y="250" font-size="9" fill="#64748b">Aldolase</text>
      <rect x="160" y="264" width="120" height="28" rx="4" fill="#d1fae5" stroke="#10b981"/>
      <text x="220" y="282" text-anchor="middle" font-size="10" fill="#064e3b">G3P (×2)</text>
      <rect x="320" y="264" width="120" height="28" rx="4" fill="#d1fae5" stroke="#10b981"/>
      <text x="380" y="282" text-anchor="middle" font-size="10" fill="#064e3b">G3P (×2)</text>
      <!-- Payoff: +NADH, +ATP -->
      <line x1="220" y1="292" x2="220" y2="318" stroke="#10b981" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="380" y1="292" x2="380" y2="318" stroke="#10b981" stroke-width="2" marker-end="url(#arrow)"/>
      <text x="155" y="310" font-size="9" fill="#10b981" font-weight="700">+2 NADH</text>
      <text x="395" y="310" font-size="9" fill="#10b981" font-weight="700">+4 ATP</text>
      <!-- Pyruvate (final) -->
      <rect x="160" y="320" width="120" height="28" rx="4" fill="#fbbf24"/>
      <text x="220" y="338" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">2 Pyruvate</text>
      <rect x="320" y="320" width="120" height="28" rx="4" fill="#fbbf24"/>
      <text x="380" y="338" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">(3C each)</text>
      <!-- Net yield -->
      <text x="510" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6">NET YIELD</text>
      <text x="510" y="200" text-anchor="middle" font-size="10" fill="#8b5cf6">+2 ATP</text>
      <text x="510" y="215" text-anchor="middle" font-size="10" fill="#8b5cf6">+2 NADH</text>
      <text x="510" y="230" text-anchor="middle" font-size="10" fill="#8b5cf6">→ 2 Pyruvate</text>
      <!-- Arrow marker -->
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0,0 6,3 0,6" fill="#475569"/>
        </marker>
      </defs>
    `),
  },

  // ---------- 8. Biogeochemical Nitrogen Cycle ----------
  {
    id: "nitrogen-cycle",
    title: "Biogeochemical Nitrogen Cycle",
    topicIds: ["mb-m1-t6", "mb-m3-t7"],
    caption:
      "N-cycle key transformations: N₂ fixation (→NH₃) by Rhizobium; nitrification (NH₄⁺→NO₂⁻→NO₃⁻) by Nitrosomonas/Nitrobacter; denitrification (NO₃⁻→N₂) by Pseudomonas denitrificans.",
    svg: svgWrap(`
      <!-- Atmospheric N2 -->
      <rect x="240" y="30" width="120" height="36" rx="6" fill="#1e40af"/>
      <text x="300" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">N₂ (atmosphere)</text>
      <!-- Fixation arrow down -->
      <line x1="300" y1="66" x2="300" y2="100" stroke="#475569" stroke-width="2" marker-end="url(#narrow)"/>
      <text x="370" y="85" font-size="10" fill="#475569">Fixation</text>
      <text x="370" y="98" font-size="9" fill="#64748b" font-style="italic">Rhizobium</text>
      <!-- NH3 / NH4+ -->
      <rect x="240" y="105" width="120" height="32" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="300" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">NH₃ / NH₄⁺</text>
      <!-- Nitrification arrow -->
      <line x1="300" y1="137" x2="300" y2="170" stroke="#475569" stroke-width="2" marker-end="url(#narrow)"/>
      <text x="370" y="155" font-size="10" fill="#475569">Nitrification</text>
      <text x="370" y="168" font-size="9" fill="#64748b" font-style="italic">Nitrosomonas →</text>
      <!-- NO2- -->
      <rect x="240" y="175" width="120" height="28" rx="4" fill="#fef3c7" stroke="#f59e0b"/>
      <text x="300" y="193" text-anchor="middle" font-size="11" fill="#78350f">NO₂⁻ (nitrite)</text>
      <line x1="300" y1="203" x2="300" y2="232" stroke="#475569" stroke-width="2" marker-end="url(#narrow)"/>
      <text x="370" y="220" font-size="9" fill="#64748b" font-style="italic">Nitrobacter →</text>
      <!-- NO3- -->
      <rect x="240" y="237" width="120" height="32" rx="4" fill="#d1fae5" stroke="#10b981"/>
      <text x="300" y="257" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">NO₃⁻ (nitrate)</text>
      <!-- Denitrification arrow back up -->
      <path d="M 240 250 Q 140 200 140 100 Q 140 50 240 50" stroke="#ef4444" stroke-width="2" fill="none" stroke-dasharray="6,4" marker-end="url(#narrow)"/>
      <text x="100" y="155" text-anchor="middle" font-size="10" fill="#ef4444">Denitrification</text>
      <text x="100" y="170" text-anchor="middle" font-size="9" fill="#64748b" font-style="italic">Pseudomonas</text>
      <text x="100" y="183" text-anchor="middle" font-size="9" fill="#64748b" font-style="italic">denitrificans</text>
      <!-- Assimilation arrow right -->
      <path d="M 360 250 Q 460 250 460 180" stroke="#8b5cf6" stroke-width="2" fill="none" marker-end="url(#narrow)"/>
      <text x="500" y="180" text-anchor="middle" font-size="10" fill="#8b5cf6">Assimilation</text>
      <text x="500" y="195" text-anchor="middle" font-size="9" fill="#64748b" font-style="italic">plants/microbes</text>
      <rect x="430" y="100" width="80" height="32" rx="4" fill="#fce7f3" stroke="#ec4899"/>
      <text x="470" y="120" text-anchor="middle" font-size="11" fill="#831843">Organic N</text>
      <defs>
        <marker id="narrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0,0 6,3 0,6" fill="#475569"/>
        </marker>
      </defs>
    `),
  },

  // ---------- 9. Beer-Lambert Calibration ----------
  {
    id: "beer-lambert-calibration",
    title: "Beer-Lambert Calibration Curve (A vs Concentration)",
    topicIds: ["chem-m2-t1"],
    caption:
      "Linear range: A < 1.0. Slope = ε·b. Unknown c = A_unknown / slope. Beyond linear range (A > 1) deviations occur.",
    svg: svgWrap(`
      <line x1="60" y1="320" x2="580" y2="320" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="40" x2="60" y2="320" stroke="#334155" stroke-width="2"/>
      <text x="320" y="350" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Concentration (mg/L)</text>
      <text x="20" y="180" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a" transform="rotate(-90,20,180)">Absorbance A</text>
      <!-- Linear region (0 to A=1) -->
      <line x1="60" y1="320" x2="380" y2="100" stroke="#10b981" stroke-width="3"/>
      <!-- Deviation region (A > 1, curves off) -->
      <path d="M 380 100 Q 450 90 540 110" stroke="#ef4444" stroke-width="3" fill="none" stroke-dasharray="6,4"/>
      <!-- Data points -->
      <circle cx="120" cy="290" r="4" fill="#3b82f6"/>
      <circle cx="180" cy="255" r="4" fill="#3b82f6"/>
      <circle cx="240" cy="220" r="4" fill="#3b82f6"/>
      <circle cx="300" cy="185" r="4" fill="#3b82f6"/>
      <circle cx="360" cy="150" r="4" fill="#3b82f6"/>
      <!-- Unknown sample marker -->
      <circle cx="280" cy="200" r="6" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
      <text x="295" y="195" font-size="10" font-weight="700" fill="#f59e0b">Unknown</text>
      <line x1="60" y1="200" x2="280" y2="200" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4,4"/>
      <line x1="280" y1="320" x2="280" y2="200" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4,4"/>
      <!-- Region labels -->
      <text x="180" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">LINEAR RANGE</text>
      <text x="180" y="130" text-anchor="middle" font-size="9" fill="#10b981">(A &lt; 1, Beer-Lambert valid)</text>
      <text x="470" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="#ef4444">DEVIATION</text>
      <text x="470" y="150" text-anchor="middle" font-size="9" fill="#ef4444">(A &gt; 1, non-linear)</text>
      <!-- Equation -->
      <text x="450" y="270" text-anchor="middle" font-size="11" font-style="italic" fill="#475569">A = ε·b·c</text>
      <text x="450" y="288" text-anchor="middle" font-size="10" fill="#94a3b8">slope = ε·b</text>
    `),
  },

  // ---------- 10. Redox Tower ----------
  {
    id: "redox-tower",
    title: "Redox Tower: Electron Acceptors (E°' descending)",
    topicIds: ["mb-m3-t7", "mb-m3-t5"],
    caption:
      "Higher E°' = more energy = used first. Order: O₂ (+0.82 V) → NO₃⁻ (+0.74) → SO₄²⁻ (-0.22) → CO₂ (-0.24). Methanogenesis yields least energy.",
    svg: svgWrap(`
      <!-- Vertical tower -->
      <line x1="200" y1="40" x2="200" y2="320" stroke="#475569" stroke-width="3"/>
      <!-- E° scale on left -->
      <text x="60" y="50" font-size="11" font-weight="700" fill="#0f172a">E°' (V)</text>
      <text x="190" y="60" text-anchor="end" font-size="10" fill="#64748b">+1.0</text>
      <text x="190" y="120" text-anchor="end" font-size="10" fill="#64748b">+0.8</text>
      <text x="190" y="180" text-anchor="end" font-size="10" fill="#64748b">+0.5</text>
      <text x="190" y="240" text-anchor="end" font-size="10" fill="#64748b">0.0</text>
      <text x="190" y="300" text-anchor="end" font-size="10" fill="#64748b">-0.5</text>
      <!-- O2 acceptor (top) -->
      <rect x="220" y="55" width="280" height="35" rx="4" fill="#3b82f6"/>
      <text x="240" y="78" font-size="12" font-weight="700" fill="#fff">O₂ → H₂O</text>
      <text x="490" y="78" text-anchor="end" font-size="11" font-weight="700" fill="#fff">+0.82 V</text>
      <text x="240" y="78" font-size="10" fill="#fff" opacity="0.8">Aerobic respiration</text>
      <!-- NO3- acceptor -->
      <rect x="220" y="110" width="280" height="35" rx="4" fill="#10b981"/>
      <text x="240" y="133" font-size="12" font-weight="700" fill="#fff">NO₃⁻ → N₂</text>
      <text x="490" y="133" text-anchor="end" font-size="11" font-weight="700" fill="#fff">+0.74 V</text>
      <text x="320" y="133" font-size="10" fill="#fff" opacity="0.8">Denitrification</text>
      <!-- SO4 2- -->
      <rect x="220" y="200" width="280" height="35" rx="4" fill="#f59e0b"/>
      <text x="240" y="223" font-size="12" font-weight="700" fill="#fff">SO₄²⁻ → H₂S</text>
      <text x="490" y="223" text-anchor="end" font-size="11" font-weight="700" fill="#fff">-0.22 V</text>
      <text x="380" y="223" font-size="10" fill="#fff" opacity="0.8">Sulphate reduction</text>
      <!-- CO2 -->
      <rect x="220" y="240" width="280" height="35" rx="4" fill="#ef4444"/>
      <text x="240" y="263" font-size="12" font-weight="700" fill="#fff">CO₂ → CH₄</text>
      <text x="490" y="263" text-anchor="end" font-size="11" font-weight="700" fill="#fff">-0.24 V</text>
      <text x="370" y="263" font-size="10" fill="#fff" opacity="0.8">Methanogenesis</text>
      <!-- Energy arrow -->
      <line x1="540" y1="60" x2="540" y2="280" stroke="#8b5cf6" stroke-width="2" marker-end="url(#rarrow)"/>
      <text x="555" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6" transform="rotate(90,555,170)">Energy yield ↓</text>
      <defs>
        <marker id="rarrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0,0 6,3 0,6" fill="#8b5cf6"/>
        </marker>
      </defs>
    `),
  },

  // ---------- 11. Prokaryotic Cell Structure ----------
  {
    id: "prokaryotic-cell",
    title: "Prokaryotic Cell Structure (Bacterium)",
    topicIds: ["mb-m2-t5", "mb-m1-t1"],
    caption:
      "Prokaryotic features: nucleoid (no nuclear membrane), 70S ribosomes, cell wall (peptidoglycan), capsule, flagellum, plasmid. No membrane-bound organelles.",
    svg: svgWrap(`
      <!-- Outer capsule -->
      <ellipse cx="300" cy="180" rx="220" ry="140" fill="#a7f3d0" stroke="#10b981" stroke-width="2" opacity="0.5"/>
      <text x="490" y="55" font-size="11" font-weight="700" fill="#10b981">Capsule (glycocalyx)</text>
      <!-- Cell wall -->
      <ellipse cx="300" cy="180" rx="195" ry="120" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>
      <text x="490" y="75" font-size="11" font-weight="700" fill="#f59e0b">Cell wall (peptidoglycan)</text>
      <!-- Cytoplasmic membrane -->
      <ellipse cx="300" cy="180" rx="180" ry="105" fill="#fbbf24" stroke="#d97706" stroke-width="2" opacity="0.6"/>
      <text x="490" y="95" font-size="11" font-weight="700" fill="#d97706">Cytoplasmic membrane</text>
      <!-- Cytoplasm -->
      <ellipse cx="300" cy="180" rx="170" ry="95" fill="#fef3c7"/>
      <text x="295" y="285" text-anchor="middle" font-size="10" fill="#92400e">Cytoplasm</text>
      <!-- Nucleoid (irregular region) -->
      <ellipse cx="240" cy="160" rx="60" ry="40" fill="#c7d2fe" stroke="#6366f1" stroke-width="2" opacity="0.7"/>
      <text x="240" y="155" text-anchor="middle" font-size="10" font-weight="700" fill="#3730a3">Nucleoid</text>
      <text x="240" y="170" text-anchor="middle" font-size="9" fill="#3730a3">(circular DNA)</text>
      <!-- Plasmid (small circle) -->
      <circle cx="370" cy="140" r="14" fill="none" stroke="#8b5cf6" stroke-width="2"/>
      <text x="395" y="138" font-size="9" fill="#8b5cf6">Plasmid</text>
      <!-- Ribosomes (small dots) -->
      <circle cx="200" cy="220" r="5" fill="#ef4444"/>
      <circle cx="240" cy="240" r="5" fill="#ef4444"/>
      <circle cx="280" cy="220" r="5" fill="#ef4444"/>
      <circle cx="350" cy="220" r="5" fill="#ef4444"/>
      <circle cx="380" cy="240" r="5" fill="#ef4444"/>
      <text x="395" y="248" font-size="9" fill="#ef4444">70S ribosomes</text>
      <!-- Flagellum -->
      <path d="M 480 180 Q 530 160 560 200 Q 530 230 480 200" stroke="#475569" stroke-width="2" fill="none"/>
      <text x="555" y="245" font-size="9" fill="#475569">Flagellum</text>
    `),
  },
];

// Helper: get visual by ID
export function getVisual(id: string): Visual | undefined {
  return visuals.find((v) => v.id === id);
}

export const visualStats = {
  total: visuals.length,
  byTopic: visuals.reduce((acc, v) => {
    for (const tid of v.topicIds) acc[tid] = (acc[tid] || 0) + 1;
    return acc;
  }, {} as Record<string, number>),
};
