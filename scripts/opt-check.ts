import { COMBO_CORE, COMBO_PLUG, COMBO_STRETCH, COMBO_MATH, OPTIMIZER_CHAPTERS, EFFICIENCY_FRONTIER, HIT_COVERAGE, SECTION_COVER } from "../src/lib/data/smart-optimizer";

console.log("chapters:", OPTIMIZER_CHAPTERS.length);
console.log("core:", COMBO_CORE.count, "chapters", COMBO_CORE.hours, "h", COMBO_CORE.marksLow, "-", COMBO_CORE.marksHigh, "marks");
console.log("plug:", COMBO_PLUG.count, "chapters", COMBO_PLUG.hours, "h", COMBO_PLUG.marksLow, "-", COMBO_PLUG.marksHigh, "marks");
console.log("stretch:", COMBO_STRETCH.count, "chapters", COMBO_STRETCH.hours, "h");
console.log("COMBO_MATH totals:", COMBO_MATH.totalLow, "-", COMBO_MATH.totalHigh, "| env", COMBO_MATH.envMarksLow, "-", COMBO_MATH.envMarksHigh, "| hours", COMBO_MATH.totalHours);
console.log("hit coverage:", HIT_COVERAGE.coveredCount, "/", HIT_COVERAGE.alwaysPaidCount, "gaps:", HIT_COVERAGE.gaps.join("; ") || "none");
console.log("frontier last:", EFFICIENCY_FRONTIER[EFFICIENCY_FRONTIER.length - 1]);
console.log("sections:", SECTION_COVER.map(s => `${s.section}:${s.chapters}ch/${s.marksLow}-${s.marksHigh}`).join(" "));
console.log("top5 mph:", OPTIMIZER_CHAPTERS.slice(0, 5).map(c => `${c.code} ${c.marksPerHour}m/h ${c.tier}`).join(" | "));
