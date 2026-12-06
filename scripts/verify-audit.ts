import { SYLLABUS_AUDIT, AUDIT_STATS } from "../src/lib/data/water-syllabus-audit";
const counts: Record<string, number> = {};
let total = 0;
for (const u of SYLLABUS_AUDIT) for (const t of u.topics) { counts[t.status] = (counts[t.status] ?? 0) + 1; total++; }
console.log("counts:", counts, "total:", total);
console.log("AUDIT_STATS:", { covered: AUDIT_STATS.covered, patched: AUDIT_STATS.patched, partial: AUDIT_STATS.partial, skipped: AUDIT_STATS.skipped, fullDepth: AUDIT_STATS.fullDepth, fullDepthPct: AUDIT_STATS.fullDepthPct, touched: AUDIT_STATS.touched, touchedPct: AUDIT_STATS.touchedPct });
