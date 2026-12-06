import { LINEAR_DAYS, TIME_ACCOUNTING } from "../src/lib/data/linear-water-plan";

for (const day of LINEAR_DAYS) {
  const total = day.blocks.reduce((s, b) => s + b.minutes, 0);
  console.log(`\n=== D${day.d} (W${day.week}) ${day.title} [${day.chapter}] TOTAL=${total}m ===`);
  console.log(`  FOCUS: ${day.focus}`);
  for (const b of day.blocks) {
    console.log(`  [${b.kind}] ${b.minutes}m | ${b.title}${b.source ? ` | ${b.source}` : ""}${b.ref ? ` (${b.ref})` : ""}${b.pyqs ? ` PYQs:${b.pyqs}` : ""}`);
    if (b.detail) console.log(`      detail: ${b.detail}`);
    if (b.test) console.log(`      test: ${b.test.questions}Q/${b.test.minutes}m pass ${b.test.passPct}% — ${b.test.scope}`);
  }
}
console.log("\n\n===== TIME_ACCOUNTING =====");
console.log(JSON.stringify(TIME_ACCOUNTING, null, 1));
