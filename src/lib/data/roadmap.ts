export interface RoadmapDay {
  day: number;
  title: string;
  focus: "mock" | "eng-math" | "env-chem" | "env-bio" | "practice" | "full-mock";
  tasks: {
    type: "watch" | "practice" | "mock" | "review";
    label: string;
    detail: string;
    duration: string;
  }[];
  goal: string;
}

export const roadmap15Days: RoadmapDay[] = [
  {
    day: 1,
    title: "Diagnostic: LA + NM Mock",
    focus: "mock",
    tasks: [
      { type: "mock", label: "Linear Algebra Mock", detail: "Attempt all LA PYQs — matrices, eigenvalues, linear equations", duration: "1 hr" },
      { type: "mock", label: "Numerical Methods Mock", detail: "Roots, interpolation, trapezoidal/Simpson, ODE numerical", duration: "1 hr" },
      { type: "review", label: "Review weak areas", detail: "Note topics where you scored <50%", duration: "30 min" },
    ],
    goal: "Identify your LA + NM baseline. Mark weak topics for revision later.",
  },
  {
    day: 2,
    title: "Env Chem: Acids & Bases + Eng Math: Calculus Start",
    focus: "env-chem",
    tasks: [
      { type: "watch", label: "Env Chem Lec 1-5: Acids, Bases & Salts", detail: "All 5 lectures (~2.5 hrs) — pH, pKa, buffer, acid-base equilibria", duration: "2.5 hrs" },
      { type: "watch", label: "Eng Math Lec 14: Limits", detail: "Calculus — play with LIMITS (1.5 hrs)", duration: "1.5 hrs" },
      { type: "practice", label: "Acids/Bases PYQ practice", detail: "Solve all Acids/Bases + Buffer PYQs in the app", duration: "45 min" },
    ],
    goal: "Complete Acids/Bases section + start Calculus. Do 5 PYQs.",
  },
  {
    day: 3,
    title: "Env Chem: Chemical Equilibrium + Eng Math: Continuity",
    focus: "env-chem",
    tasks: [
      { type: "watch", label: "Env Chem Lec 6-10: Chemical Equilibrium", detail: "All 5 lectures — Kc, Kp, Le Chatelier, Q, Gibbs relation", duration: "2.5 hrs" },
      { type: "watch", label: "Eng Math Lec 15: Continuity", detail: "Calculus — continuity of a function (1.5 hrs)", duration: "1.5 hrs" },
      { type: "practice", label: "Equilibrium PYQ practice", detail: "Solve all Equilibrium PYQs + K=kf/kr type questions", duration: "45 min" },
    ],
    goal: "Master equilibrium + Le Chatelier. Do 3 PYQs. Continue Calculus.",
  },
  {
    day: 4,
    title: "Env Chem: Chemical Kinetics + Eng Math: Differentiability",
    focus: "env-chem",
    tasks: [
      { type: "watch", label: "Env Chem Lec 11-17: Kinetics + Reaction Mechanism", detail: "Lec 11-17 — rate laws, Arrhenius, half-life, mechanisms (3.5 hrs)", duration: "3.5 hrs" },
      { type: "watch", label: "Eng Math Lec 16: Continuity & Differentiability", detail: "Calculus — differentiability + maxima/minima (2.5 hrs)", duration: "2.5 hrs" },
      { type: "practice", label: "Kinetics PYQ practice", detail: "Solve all Kinetics + BOD first-order PYQs", duration: "45 min" },
    ],
    goal: "Complete Kinetics (big section — 7 lectures). Master rate laws + Arrhenius.",
  },
  {
    day: 5,
    title: "Env Chem: Kinetics (Catalysis) + Eng Math: Application of Derivatives",
    focus: "env-chem",
    tasks: [
      { type: "watch", label: "Env Chem Lec 18-20: Catalysis (Parts A-C)", detail: "Catalysis, enzyme catalysis, environmental catalysis (1.5 hrs)", duration: "1.5 hrs" },
      { type: "watch", label: "Eng Math Lec 17-18: Application of Derivatives", detail: "AOD Episodes 1-2 — maxima/minima, Taylor series (4.5 hrs)", duration: "4.5 hrs" },
      { type: "practice", label: "LONG PRACTICE: Env Chem (so far)", detail: "Full PYQ practice session: Acids/Bases + Equilibrium + Kinetics (all PYQs)", duration: "1.5 hrs" },
    ],
    goal: "Finish Env Chem Kinetics. Long practice session for all Chem PYQs so far.",
  },
  {
    day: 6,
    title: "Env Chem: N + Cl Chemistry + Eng Math: Integration",
    focus: "env-chem",
    tasks: [
      { type: "watch", label: "Env Chem Lec 21-25: Nitrogen + Chlorine Chemistry", detail: "N cycle, chlorination, disinfection chemistry (2.5 hrs)", duration: "2.5 hrs" },
      { type: "watch", label: "Eng Math Lec 19: Single Integration", detail: "Calculus — indefinite + definite integrals (2.5 hrs)", duration: "2.5 hrs" },
      { type: "practice", label: "Disinfection PYQ practice", detail: "Chlorine demand, CT value, breakpoint chlorination PYQs", duration: "45 min" },
    ],
    goal: "Complete N + Cl chemistry. Practice disinfection numericals.",
  },
  {
    day: 7,
    title: "Env Chem: Radioactivity + Eng Math: Multiple Integrals",
    focus: "env-chem",
    tasks: [
      { type: "watch", label: "Env Chem Lec 26-30: Radioactivity (Parts A-E)", detail: "α/β/γ decay, half-life, N=N₀e^(-λt), units (3 hrs)", duration: "3 hrs" },
      { type: "watch", label: "Eng Math Lec 20-22: Multiple Integrals", detail: "Double + triple integrals, applications (6.5 hrs)", duration: "6.5 hrs" },
      { type: "practice", label: "LONG PRACTICE: Env Chem COMPLETE", detail: "Full Chem PYQ set: all 36 chemistry PYQs in one session", duration: "2 hrs" },
    ],
    goal: "🎉 COMPLETE ENVIRONMENTAL CHEMISTRY (all 31 lectures). Long Chem PYQ session.",
  },
  {
    day: 8,
    title: "Env Bio: Introduction + Microbial Life + Eng Math: ODE",
    focus: "env-bio",
    tasks: [
      { type: "watch", label: "Env Bio Lec 31-35: Intro + Microbial Life Overview", detail: "Introduction, classification, microbial diversity (2.5 hrs)", duration: "2.5 hrs" },
      { type: "watch", label: "Eng Math Lec 28: Differential Equations Ep 1", detail: "First-order ODE — linear + nonlinear (3 hrs)", duration: "3 hrs" },
      { type: "practice", label: "Microbial Classification PYQs", detail: "Practice classification + diversity PYQs", duration: "45 min" },
    ],
    goal: "Start Environmental Microbiology. Master first-order ODE (only type in ES syllabus).",
  },
  {
    day: 9,
    title: "Env Bio: Cell Chemistry + Biology + Eng Math: ODE Ep 2-3",
    focus: "env-bio",
    tasks: [
      { type: "watch", label: "Env Bio Lec 36-41: Cell Chem + Cell Biology", detail: "Proteins, DNA/RNA, lipids, membrane, cell wall, glycocalyx (3.5 hrs)", duration: "3.5 hrs" },
      { type: "watch", label: "Eng Math Lec 29-30: ODE Episodes 2-3", detail: "ODE applications + first-order only (skip higher-order) (5.5 hrs)", duration: "5.5 hrs" },
      { type: "practice", label: "Cell Biology PYQs", detail: "Gram stain, AMR, quorum sensing PYQs", duration: "45 min" },
    ],
    goal: "Complete Cell Chemistry + Biology. Finish ODE (first-order only).",
  },
  {
    day: 10,
    title: "Env Bio: Microscopy + Metabolism + Eng Math: Probability Start",
    focus: "env-bio",
    tasks: [
      { type: "watch", label: "Env Bio Lec 42-46: Microscopy + Microbial Metabolism", detail: "Microscopy techniques, glycolysis, TCA, ETC (3 hrs)", duration: "3 hrs" },
      { type: "watch", label: "Eng Math Lec 31: Probability Ep 1", detail: "Probability basics, conditional probability, Bayes (2 hrs)", duration: "2 hrs" },
      { type: "practice", label: "Metabolism PYQs", detail: "Glycolysis ATP yield, TCA cycle, enzyme kinetics PYQs", duration: "45 min" },
    ],
    goal: "Master metabolism pathways + enzyme kinetics. Start Probability.",
  },
  {
    day: 11,
    title: "Env Bio: Xenobiotics + Growth + Eng Math: Probability Ep 2-3",
    focus: "env-bio",
    tasks: [
      { type: "watch", label: "Env Bio Lec 47-51: Xenobiotics + Microbial Growth", detail: "Biodegradation, Monod model, batch culture, doubling time (3 hrs)", duration: "3 hrs" },
      { type: "watch", label: "Eng Math Lec 32-33: Probability Ep 2-3", detail: "Bayes theorem, distributions, risk/reliability (4 hrs)", duration: "4 hrs" },
      { type: "practice", label: "Growth + Monod PYQs", detail: "Monod equation, doubling time, chemostat PYQs — heavily tested!", duration: "45 min" },
    ],
    goal: "Master Monod + growth kinetics (HIGH WEIGHTAGE). Continue Probability.",
  },
  {
    day: 12,
    title: "Env Bio: Growth Control + Pathogens + Eng Math: Probability Ep 4 + RV",
    focus: "env-bio",
    tasks: [
      { type: "watch", label: "Env Bio Lec 52-55: Growth Control + Pathogens", detail: "Physical/chemical control, pathogens, disease transmission (2.5 hrs)", duration: "2.5 hrs" },
      { type: "watch", label: "Eng Math Lec 34-35: Probability Ep 4 + Random Variables", detail: "Distributions, expected value, variance (3.5 hrs)", duration: "3.5 hrs" },
      { type: "practice", label: "Control + Pathogens PYQs", detail: "D-value, CT concept, MPN, indicator organisms PYQs", duration: "45 min" },
    ],
    goal: "Complete growth control + health. Master probability distributions.",
  },
  {
    day: 13,
    title: "Env Bio: Metabolic Diversity + Biogeochemical Cycles + Eng Math: Statistics",
    focus: "env-bio",
    tasks: [
      { type: "watch", label: "Env Bio Lec 56-63: Metabolic Diversity + Biogeochemical Cycles", detail: "C/N/S/P cycles, metabolic diversity (all 8 lectures) (5 hrs)", duration: "5 hrs" },
      { type: "watch", label: "Eng Math Lec 36-37: Random Variables Ep 2 + Statistics", detail: "Regression, correlation, hypothesis testing, t/F/χ² test (3 hrs)", duration: "3 hrs" },
      { type: "practice", label: "LONG PRACTICE: Env Bio COMPLETE", detail: "Full Bio PYQ set: all 34 microbiology PYQs in one session", duration: "1.5 hrs" },
    ],
    goal: "🎉 COMPLETE ENVIRONMENTAL MICROBIOLOGY (all 33 lectures). Finish Eng Math. Long Bio PYQ session.",
  },
  {
    day: 14,
    title: "Full Revision + Weak Areas + Formula Mastery",
    focus: "practice",
    tasks: [
      { type: "review", label: "Review ALL formulas", detail: "Go through the Formula Sheet (360 formulas) — memorize key ones", duration: "2 hrs" },
      { type: "practice", label: "Weak areas practice", detail: "Revisit topics from Day 1-13 where you scored <50% in PYQs", duration: "2 hrs" },
      { type: "practice", label: "Flashcard revision", detail: "Go through all 85 flashcards — mark known/review", duration: "1 hr" },
      { type: "review", label: "Pareto Strategy review", detail: "Focus on the top 5 vital-few topics (80:20) from Analysis view", duration: "1 hr" },
    ],
    goal: "Consolidate everything. Fix weak areas. Memorize formulas + key facts.",
  },
  {
    day: 15,
    title: "🎯 FULL MOCK TEST + Final Review",
    focus: "full-mock",
    tasks: [
      { type: "mock", label: "FULL MOCK: 30 questions (mixed)", detail: "Quiz with 30 random PYQs covering both subjects + math", duration: "1.5 hrs" },
      { type: "review", label: "Review mock results", detail: "Analyze every wrong answer — read the explanation + topic notes", duration: "1 hr" },
      { type: "practice", label: "Targeted re-practice", detail: "Re-attempt only the questions you got wrong in the mock", duration: "45 min" },
      { type: "review", label: "Final formula + quick points review", detail: "Skim all quick revision points for both subjects", duration: "45 min" },
    ],
    goal: "Simulate exam conditions. Identify final weak spots. You're GATE-ready! 🏆",
  },
];

export const roadmapFocusColors: Record<RoadmapDay["focus"], string> = {
  mock: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
  "eng-math": "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300",
  "env-chem": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  "env-bio": "bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300",
  practice: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  "full-mock": "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
};

export const roadmapFocusLabels: Record<RoadmapDay["focus"], string> = {
  mock: "Mock Test",
  "eng-math": "Eng Mathematics",
  "env-chem": "Env Chemistry",
  "env-bio": "Env Microbiology",
  practice: "Practice & Revision",
  "full-mock": "Full Mock Test",
};

export const taskIcons: Record<string, string> = {
  watch: "📺",
  practice: "✏️",
  mock: "📝",
  review: "📖",
};