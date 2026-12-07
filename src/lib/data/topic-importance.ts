// ============================================================
// Topic Importance Map — calculated from PYQ frequency + foundational value
// ============================================================
// Tier 1 CRITICAL (≥3 PYQs): Highest sprint weight, must master
// Tier 2 HIGH (1-2 PYQs): Regular sprint weight
// Tier 3 FOUNDATIONAL (0 PYQs but needed for Sections 4-9): Regular weight
// Tier 4 LOW (0 PYQs, not foundational): Minimum weight — still in syllabus
// ============================================================

export type TopicTier = 1 | 2 | 3 | 4;

export interface TopicImportance {
  topicId: string;
  tier: TopicTier;
  pyqCount: number;
  weight: number; // Sprint selection weight (0-100)
  reason: string;
  feedsInto: string; // Which later sections this topic supports
}

export const topicImportanceMap: Record<string, TopicImportance> = {
  // ===== TIER 1 — CRITICAL (≥3 PYQs, weight 100) =====
  "chem-m2-t1": { topicId: "chem-m2-t1", tier: 1, pyqCount: 5, weight: 100, reason: "5 PYQs — BOD/COD/Beer-Lambert/hardness", feedsInto: "S4 Water Resources, S5 Water/Wastewater Treatment" },
  "mb-m4-t1": { topicId: "mb-m4-t1", tier: 1, pyqCount: 5, weight: 100, reason: "5 PYQs — growth kinetics, yield coefficient", feedsInto: "S5 Activated Sludge, Bioreactor Design" },
  "chem-m2-t4": { topicId: "chem-m2-t4", tier: 1, pyqCount: 4, weight: 95, reason: "4 PYQs — carbonate speciation, alkalinity", feedsInto: "S5 Water Treatment (coagulation, softening)" },
  "chem-m2-t5": { topicId: "chem-m2-t5", tier: 1, pyqCount: 4, weight: 95, reason: "4 PYQs — Henry's Law, gas solubility", feedsInto: "S5 Aeration, gas stripping; S6 Air Pollution" },
  "chem-m2-t6": { topicId: "chem-m2-t6", tier: 1, pyqCount: 4, weight: 95, reason: "4 PYQs — redox, Ksp, Nernst", feedsInto: "S5 Coagulation, precipitation; S7 Hazardous waste" },
  "chem-m4-t1": { topicId: "chem-m4-t1", tier: 1, pyqCount: 4, weight: 95, reason: "4 PYQs — ppmv conversions, atmospheric", feedsInto: "S6 Air Pollution (emission calculations)" },
  "mb-m3-t7": { topicId: "mb-m3-t7", tier: 1, pyqCount: 4, weight: 95, reason: "4 PYQs — anaerobic respiration, redox tower", feedsInto: "S5 Anaerobic digesters, denitrification" },
  "chem-m1-t3": { topicId: "chem-m1-t3", tier: 1, pyqCount: 3, weight: 90, reason: "3 PYQs — molarity, ionic strength, activity", feedsInto: "All water/air numericals across S2-S7" },
  "mb-m4-t9": { topicId: "mb-m4-t9", tier: 1, pyqCount: 3, weight: 90, reason: "3 PYQs — D-value, CT, chlorine", feedsInto: "S5 Disinfection design" },

  // ===== TIER 2 — HIGH (1-2 PYQs, weight 60-80) =====
  "chem-m1-t7": { topicId: "chem-m1-t7", tier: 2, pyqCount: 2, weight: 80, reason: "2 PYQs — Arrhenius, nuclear decay", feedsInto: "S5 Treatment kinetics; S6 Atmospheric chemistry" },
  "chem-m2-t2": { topicId: "chem-m2-t2", tier: 2, pyqCount: 2, weight: 75, reason: "2 PYQs — pH calculation, weak acid", feedsInto: "S5 Water treatment pH control" },
  "mb-m3-t9": { topicId: "mb-m3-t9", tier: 2, pyqCount: 2, weight: 80, reason: "2 PYQs — Michaelis-Menten, Km/Vmax", feedsInto: "S5 BOD kinetics, enzyme treatment" },
  "mb-m4-t2": { topicId: "mb-m4-t2", tier: 2, pyqCount: 2, weight: 80, reason: "2 PYQs — μ, td, binary fission", feedsInto: "S5 Activated sludge design" },
  "mb-m3-t3": { topicId: "mb-m3-t3", tier: 2, pyqCount: 2, weight: 75, reason: "2 PYQs — glycolysis, EMP pathway", feedsInto: "S5 Biological treatment fundamentals" },
  "mb-m5-t1": { topicId: "mb-m5-t1", tier: 2, pyqCount: 2, weight: 70, reason: "2 PYQs — pathogens, waterborne diseases", feedsInto: "S5 Water quality, public health" },
  "chem-m4-t3": { topicId: "chem-m4-t3", tier: 2, pyqCount: 2, weight: 70, reason: "2 PYQs — ozone chemistry", feedsInto: "S6 Air Pollution (photochemical smog)" },
  "mb-m2-t2": { topicId: "mb-m2-t2", tier: 2, pyqCount: 2, weight: 65, reason: "2 PYQs — DNA/RNA, base pairing", feedsInto: "S5 Microbial identification" },
  "chem-m4-t2": { topicId: "chem-m4-t2", tier: 2, pyqCount: 2, weight: 65, reason: "2 PYQs — primary pollutants, reactivity", feedsInto: "S6 Air Pollution" },
  "mb-m4-t6": { topicId: "mb-m4-t6", tier: 2, pyqCount: 1, weight: 70, reason: "1 PYQ — chemostat, μ=D", feedsInto: "S5 Bioreactor design" },
  "mb-m4-t3": { topicId: "mb-m4-t3", tier: 2, pyqCount: 1, weight: 70, reason: "1 PYQ — Monod model", feedsInto: "S5 Activated sludge kinetics" },
  "mb-m4-t5": { topicId: "mb-m4-t5", tier: 2, pyqCount: 1, weight: 65, reason: "1 PYQ — batch culture", feedsInto: "S5 Biological treatment" },
  "mb-m3-t8": { topicId: "mb-m3-t8", tier: 2, pyqCount: 1, weight: 65, reason: "1 PYQ — ATP yield, RQ", feedsInto: "S5 Biological treatment energy" },
  "mb-m3-t5": { topicId: "mb-m3-t5", tier: 2, pyqCount: 1, weight: 60, reason: "1 PYQ — ETC, terminal e⁻ acceptor", feedsInto: "S5 Aerobic treatment" },
  "mb-m5-t3": { topicId: "mb-m5-t3", tier: 2, pyqCount: 1, weight: 65, reason: "1 PYQ — MPN, Poisson", feedsInto: "S5 Water quality monitoring" },
  "mb-m5-t4": { topicId: "mb-m5-t4", tier: 2, pyqCount: 1, weight: 65, reason: "1 PYQ — membrane filtration, CFU", feedsInto: "S5 Water quality monitoring" },
  "mb-m3-t2": { topicId: "mb-m3-t2", tier: 2, pyqCount: 1, weight: 60, reason: "1 PYQ — phosphorylation", feedsInto: "S5 Biological treatment" },
  "chem-m2-t3": { topicId: "chem-m2-t3", tier: 2, pyqCount: 1, weight: 60, reason: "1 PYQ — buffer solutions", feedsInto: "S5 Water treatment pH control" },
  "chem-m3-t6": { topicId: "chem-m3-t6", tier: 2, pyqCount: 1, weight: 60, reason: "1 PYQ — SAR", feedsInto: "S4 Irrigation water quality" },
  "chem-m1-t5": { topicId: "chem-m1-t5", tier: 2, pyqCount: 1, weight: 55, reason: "1 PYQ — Le Chatelier, Q vs K", feedsInto: "S5 Chemical treatment" },
  "chem-m1-t6": { topicId: "chem-m1-t6", tier: 2, pyqCount: 1, weight: 55, reason: "1 PYQ — ΔG°, spontaneity", feedsInto: "S5 Treatment feasibility" },
  "chem-m2-t7": { topicId: "chem-m2-t7", tier: 2, pyqCount: 1, weight: 55, reason: "1 PYQ — heavy metals", feedsInto: "S7 Hazardous waste" },
  "mb-m1-t1": { topicId: "mb-m1-t1", tier: 2, pyqCount: 1, weight: 50, reason: "1 PYQ — microbial groups", feedsInto: "S5 Wastewater microbiology" },
  "mb-m1-t4": { topicId: "mb-m1-t4", tier: 2, pyqCount: 1, weight: 55, reason: "1 PYQ — wastewater treatment", feedsInto: "S5 Direct application" },
  "mb-m1-t6": { topicId: "mb-m1-t6", tier: 2, pyqCount: 1, weight: 55, reason: "1 PYQ — biogeochemical cycling", feedsInto: "S4 Nutrient cycles, S5 Nutrient removal" },

  // ===== TIER 3 — FOUNDATIONAL (0 PYQs but needed, weight 40) =====
  "chem-m1-t2": { topicId: "chem-m1-t2", tier: 3, pyqCount: 0, weight: 40, reason: "Foundational — stoichiometry for treatment", feedsInto: "S5 All treatment calculations" },
  "mb-m2-t5": { topicId: "mb-m2-t5", tier: 3, pyqCount: 0, weight: 40, reason: "Foundational — cell structure for microbiology", feedsInto: "S5 Microbial treatment" },
  "mb-m2-t7": { topicId: "mb-m2-t7", tier: 3, pyqCount: 0, weight: 40, reason: "Foundational — Gram+ vs Gram-, antibiotics", feedsInto: "S5 Disinfection, S7 AMR" },
  "mb-m3-t4": { topicId: "mb-m3-t4", tier: 3, pyqCount: 0, weight: 40, reason: "Foundational — TCA cycle for bio treatment", feedsInto: "S5 Aerobic treatment" },

  // ===== TIER 4 — LOW (0 PYQs, not foundational, weight 15) =====
  "chem-m1-t1": { topicId: "chem-m1-t1", tier: 4, pyqCount: 0, weight: 15, reason: "Bonding — general, no direct PYQ", feedsInto: "Background only" },
  "chem-m1-t4": { topicId: "chem-m1-t4", tier: 4, pyqCount: 0, weight: 15, reason: "Organic molecules — general", feedsInto: "Background only" },
  "chem-m2-t8": { topicId: "chem-m2-t8", tier: 4, pyqCount: 0, weight: 15, reason: "Organic contaminants — no PYQ", feedsInto: "S7 Hazardous waste (minor)" },
  "chem-m3-t1": { topicId: "chem-m3-t1", tier: 4, pyqCount: 0, weight: 15, reason: "Soil organic matter — no PYQ", feedsInto: "S4 Soil (minor)" },
  "chem-m3-t2": { topicId: "chem-m3-t2", tier: 4, pyqCount: 0, weight: 15, reason: "Nitrogen in soil — no PYQ", feedsInto: "S4 Agriculture (minor)" },
  "chem-m3-t3": { topicId: "chem-m3-t3", tier: 4, pyqCount: 0, weight: 15, reason: "Phosphorus in soil — no PYQ", feedsInto: "S4 Agriculture (minor)" },
  "chem-m3-t4": { topicId: "chem-m3-t4", tier: 4, pyqCount: 0, weight: 15, reason: "Potassium in soil — no PYQ", feedsInto: "S4 Agriculture (minor)" },
  "chem-m3-t5": { topicId: "chem-m3-t5", tier: 4, pyqCount: 0, weight: 15, reason: "CEC — no PYQ", feedsInto: "S4 Soil (minor)" },
  "mb-m1-t2": { topicId: "mb-m1-t2", tier: 4, pyqCount: 0, weight: 15, reason: "Classification — no PYQ", feedsInto: "Background only" },
  "mb-m1-t3": { topicId: "mb-m1-t3", tier: 4, pyqCount: 0, weight: 15, reason: "Diversity — no PYQ", feedsInto: "Background only" },
  "mb-m1-t5": { topicId: "mb-m1-t5", tier: 4, pyqCount: 0, weight: 15, reason: "Bioremediation — no PYQ", feedsInto: "S7 Bioremediation (minor)" },
  "mb-m2-t1": { topicId: "mb-m2-t1", tier: 4, pyqCount: 0, weight: 15, reason: "Proteins — no PYQ", feedsInto: "Background only" },
  "mb-m2-t3": { topicId: "mb-m2-t3", tier: 4, pyqCount: 0, weight: 15, reason: "Lipids — no PYQ", feedsInto: "Background only" },
  "mb-m2-t4": { topicId: "mb-m2-t4", tier: 4, pyqCount: 0, weight: 15, reason: "Polysaccharides — no PYQ", feedsInto: "Background only" },
  "mb-m2-t6": { topicId: "mb-m2-t6", tier: 4, pyqCount: 0, weight: 15, reason: "Cytoplasmic membrane — no PYQ", feedsInto: "Background only" },
  "mb-m2-t8": { topicId: "mb-m2-t8", tier: 4, pyqCount: 0, weight: 15, reason: "Outer membrane — no PYQ", feedsInto: "Background only" },
  "mb-m2-t9": { topicId: "mb-m2-t9", tier: 4, pyqCount: 0, weight: 15, reason: "Glycocalyx — no PYQ", feedsInto: "Background only" },
  "mb-m2-t10": { topicId: "mb-m2-t10", tier: 4, pyqCount: 0, weight: 15, reason: "AMR — no PYQ", feedsInto: "S7 (minor)" },
  "mb-m2-t11": { topicId: "mb-m2-t11", tier: 4, pyqCount: 0, weight: 15, reason: "Quorum sensing — no PYQ", feedsInto: "Background only" },
  "mb-m3-t6": { topicId: "mb-m3-t6", tier: 4, pyqCount: 0, weight: 15, reason: "Fermentation — no PYQ", feedsInto: "S5 Anaerobic (minor)" },
  "mb-m4-t4": { topicId: "mb-m4-t4", tier: 4, pyqCount: 0, weight: 15, reason: "Culture media — no PYQ", feedsInto: "S5 Water quality (minor)" },
  "mb-m4-t7": { topicId: "mb-m4-t7", tier: 4, pyqCount: 0, weight: 15, reason: "Environmental factors — no PYQ", feedsInto: "Background only" },
  "mb-m4-t8": { topicId: "mb-m4-t8", tier: 4, pyqCount: 0, weight: 15, reason: "Physical control — no PYQ", feedsInto: "S5 Sterilization (minor)" },
  "mb-m5-t2": { topicId: "mb-m5-t2", tier: 4, pyqCount: 0, weight: 15, reason: "Indicator organisms — no PYQ", feedsInto: "S5 Water quality (minor)" },
};

export function getTopicTier(topicId: string): TopicTier {
  return topicImportanceMap[topicId]?.tier || 4;
}

export function getTopicWeight(topicId: string): number {
  return topicImportanceMap[topicId]?.weight || 15;
}

export const tierStats = {
  tier1: Object.values(topicImportanceMap).filter(t => t.tier === 1).length,
  tier2: Object.values(topicImportanceMap).filter(t => t.tier === 2).length,
  tier3: Object.values(topicImportanceMap).filter(t => t.tier === 3).length,
  tier4: Object.values(topicImportanceMap).filter(t => t.tier === 4).length,
};