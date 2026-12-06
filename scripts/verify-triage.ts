import { LINEAR_DAYS, KIND_BUCKET, KIND_CLUSTER, TIME_ACCOUNTING, WEEKS, SCOPE_ROWS } from "../src/lib/data/linear-water-plan";

let ok = true;
let teach = 0, practice = 0;
const clus = { practicing: 0, testing: 0, revising: 0 } as Record<string, number>;
let pyqs = 0;

for (const day of LINEAR_DAYS) {
  const total = day.blocks.reduce((s, b) => s + b.minutes, 0);
  if (total !== 120) { console.log(`❌ D${day.d} = ${total}m (≠120)`); ok = false; }
  for (const b of day.blocks) {
    const bucket = KIND_BUCKET[b.kind];
    if (bucket === "teach") teach += b.minutes; else practice += b.minutes;
    if (bucket === "practice") {
      const c = KIND_CLUSTER[b.kind];
      if (c) clus[c] += b.minutes;
    }
    if (b.kind === "drill" || b.kind === "timed-test" || b.kind === "solve-along" || b.kind === "test-video") pyqs += b.pyqs ?? 0;
    if (b.pyqs && b.kind === "drill") pyqs += 0; // already counted
  }
}

// count drill pyqs separately (drills use pyqs field)
let drillPyqs = 0, timedQ = 0;
for (const day of LINEAR_DAYS) for (const b of day.blocks) {
  if (b.kind === "drill") drillPyqs += b.pyqs ?? 0;
  if (b.kind === "timed-test" || b.kind === "test-video") timedQ += b.test?.questions ?? b.pyqs ?? 0;
}

console.log(`Days: ${LINEAR_DAYS.length}`);
console.log(`teach=${teach} (declared ${TIME_ACCOUNTING.teachMinutes}) ${teach === TIME_ACCOUNTING.teachMinutes ? "✓" : "❌"}`);
console.log(`practice=${practice} (declared ${TIME_ACCOUNTING.practiceMinutes}) ${practice === TIME_ACCOUNTING.practiceMinutes ? "✓" : "❌"}`);
console.log(`practicing=${clus.practicing} (decl ${TIME_ACCOUNTING.clusters.practicing.minutes}) ${clus.practicing === TIME_ACCOUNTING.clusters.practicing.minutes ? "✓" : "❌"}`);
console.log(`testing=${clus.testing} (decl ${TIME_ACCOUNTING.clusters.testing.minutes}) ${clus.testing === TIME_ACCOUNTING.clusters.testing.minutes ? "✓" : "❌"}`);
console.log(`revising=${clus.revising} (decl ${TIME_ACCOUNTING.clusters.revising.minutes}) ${clus.revising === TIME_ACCOUNTING.clusters.revising.minutes ? "✓" : "❌"}`);
console.log(`drill PYQs=${drillPyqs}, timed Q=${timedQ}, drill+timed=${drillPyqs + timedQ} (target 397 includes solve-along unknown)`);
console.log(`teach+practice=${teach + practice} ${teach + practice === 3600 ? "✓" : "❌"}`);

// weeks check
for (const w of WEEKS) {
  const days = LINEAR_DAYS.filter((d) => d.week === w.week);
  let t = 0, p = 0;
  for (const d of days) for (const b of d.blocks) { if (KIND_BUCKET[b.kind] === "teach") t += b.minutes; else p += b.minutes; }
  const match = t === w.teachMin && p === w.practiceMin;
  console.log(`W${w.week}: ${t}/${p} (decl ${w.teachMin}/${w.practiceMin}) ${match ? "✓" : "❌"}`);
  if (!match) ok = false;
}

// scope rows check
let scopeT = 0, scopeP = 0;
for (const r of SCOPE_ROWS) { scopeT += r.teachMin; scopeP += r.practiceMin; }
console.log(`scope rows: teach ${scopeT} (vs ${TIME_ACCOUNTING.teachMinutes} + 225 convention), practice ${scopeP}`);
if (!ok) process.exit(1);
console.log("ALL DAY SUMS + WEEKS OK");
