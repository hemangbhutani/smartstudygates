// ANOMALY AUDIT — SmartStudy (ratta) app data integrity
// Run: bun audit-anomalies.ts
import {
  SMART_PLAN_DAYS,
  SMART_TEST_LADDER,
  SMART_PLAN_PHASES,
  SMART_PLAN_WEEKS,
  SMART_PLAN_META,
  SMART_DRILL_ROTATION,
  SMART_STAGE_FLOW,
  drillForDay,
  effectiveDaySessions,
  dayComplete,
} from "@/lib/data/smart-study-plan";
import { SMART_DAY_CONTENTS, dayContent } from "@/lib/data/smart-day-contents";
import {
  SMART_QUESTIONS,
  subjectQuestionsFor,
  drillQuestionsFor,
} from "@/lib/data/smart-questions";
import { FM_DAYS } from "@/lib/data/staged/water-days-fm";
import { HYDRO_DAYS } from "@/lib/data/staged/water-days-hydro";
import { WS_DAYS } from "@/lib/data/staged/water-days-ws";
import { WW_DAYS } from "@/lib/data/staged/water-days-ww";
import { LANE_CONTENT, LANE_NOTES } from "@/lib/data/staged/maths-lanes";
import { GA_KIND_CONTENT } from "@/lib/data/staged/ga-kinds";
import { BITE_CONTENT_A } from "@/lib/data/staged/addon-bites-a";
import { BITE_CONTENT_B } from "@/lib/data/staged/addon-bites-b";
import { MAINT_CONTENT } from "@/lib/data/staged/maint-notes";
import { ADDON_BITES, waterDayFor } from "@/lib/data/super-tracks";
import type { StagedQuestion, StagedExample } from "@/lib/data/staged/types";

const problems: string[] = [];
const warns: string[] = [];
const info: string[] = [];
function P(msg: string) { problems.push(msg); }
function W(msg: string) { warns.push(msg); }

// ============ 1. THE 40-DAY BOARD STRUCTURE ============
const dayNums = SMART_PLAN_DAYS.map((d) => d.day);
for (let i = 1; i <= 40; i++) {
  if (!dayNums.includes(i)) P(`[PLAN] Day ${i} MISSING from SMART_PLAN_DAYS`);
}
if (dayNums.length !== 40) P(`[PLAN] SMART_PLAN_DAYS has ${dayNums.length} days, expected 40`);
const dupDays = dayNums.filter((d, i) => dayNums.indexOf(d) !== i);
if (dupDays.length) P(`[PLAN] duplicate day numbers: ${dupDays.join(",")}`);

// week coverage
const weekCover = new Set<string>();
for (const w of SMART_PLAN_WEEKS) {
  for (let d = w.days[0]; d <= w.days[1]; d++) weekCover.add(String(d));
}
for (let i = 1; i <= 40; i++) {
  if (!weekCover.has(String(i))) P(`[PLAN] Day ${i} not covered by any SMART_PLAN_WEEK`);
}

// phase coverage
const phaseRanges = SMART_PLAN_PHASES.map((p) => p.days);
for (let i = 1; i <= 40; i++) {
  if (!phaseRanges.some(([a, b]) => i >= a && i <= b)) P(`[PLAN] Day ${i} not in any phase`);
}

// meta consistency
if (SMART_PLAN_META.days !== 40) P(`[META] SMART_PLAN_META.days = ${SMART_PLAN_META.days}, expected 40`);

// sessions per day
for (const d of SMART_PLAN_DAYS) {
  if (!d.sessions || d.sessions.length < 2) P(`[PLAN] D${d.day} has ${d.sessions?.length ?? 0} sessions`);
  for (const s of d.sessions) {
    if (!s.id || !s.label || !s.track) P(`[PLAN] D${d.day} session missing id/label/track`);
    if (!s.minutes || s.minutes <= 0) P(`[PLAN] D${d.day} session ${s.id} has invalid minutes ${s.minutes}`);
    if (!s.stages || s.stages.length === 0) P(`[PLAN] D${d.day} session ${s.id} has no stages`);
  }
  if (d.sessions && !d.sessions.some((s) => s.track === "drill")) P(`[PLAN] D${d.day} has no drill session (never-skipped T1)`);
}

// test ladder: every entry maps to a real day + a real test-kind session
for (const t of SMART_TEST_LADDER) {
  if (t.day < 1 || t.day > 40) P(`[LADDER] ${t.id} day ${t.day} out of 1-40`);
  const d = SMART_PLAN_DAYS.find((x) => x.day === t.day);
  if (!d) { P(`[LADDER] ${t.id} day ${t.day} not in plan`); continue; }
  const hasTest = d.sessions.some((s) => s.track === "test" || s.track === "sweep" || s.track === "mock" || (t.kind === "sectional" && s.track === "test"));
  if (!hasTest) P(`[LADDER] ${t.id} (D${t.day}, kind=${t.kind}) — day has NO test/sweep/mock session`);
  const chapterIds: string[] = (t as unknown as { chapterIds?: string[] }).chapterIds ?? [];
  for (const c of chapterIds) {
    const found = SMART_QUESTIONS.some((q) => q.chapter === c);
    if (!found) P(`[LADDER] ${t.id} references chapter "${c}" with ZERO questions in SMART_QUESTIONS`);
  }
}

// ============ 2. ALL-DAYS CONTENTS ============
const contentDays = SMART_DAY_CONTENTS.map((c) => c.day);
for (let i = 1; i <= 40; i++) {
  if (!contentDays.includes(i)) P(`[CONTENTS] Day ${i} MISSING from SMART_DAY_CONTENTS`);
}
const dupContent = contentDays.filter((d, i) => contentDays.indexOf(d) !== i);
if (dupContent.length) P(`[CONTENTS] duplicate days: ${dupContent.join(",")}`);
for (const c of SMART_DAY_CONTENTS) {
  if (c.dayMap && c.dayMap.length === 0) P(`[CONTENTS] D${c.day} dayMap empty`);
  for (const f of ["mission", "marksCheckpoint", "drillLine", "subjectLine", "boostLine", "trajectory", "nextUp", "examTip"] as const) {
    if (!c[f] || c[f].trim().length < 5) P(`[CONTENTS] D${c.day} field ${f} empty/too short`);
  }
  if (!c.briefing || c.briefing.length < 2) P(`[CONTENTS] D${c.day} briefing < 2 lines`);
  const placeholderHit = [c.mission, ...c.briefing, c.subjectLine, c.boostLine, c.examTip].join(" ").match(/\b(TODO|TBD|FIXME|placeholder|coming soon|lorem)\b/i);
  if (placeholderHit) P(`[CONTENTS] D${c.day} contains placeholder text "${placeholderHit[0]}"`);
  // weekId consistency
  if (c.weekId !== (c.day <= 7 ? "W1" : c.day <= 14 ? "W2" : c.day <= 21 ? "W3" : c.day <= 28 ? "W4" : c.day <= 35 ? "W5" : "W6")) {
    P(`[CONTENTS] D${c.day} weekId ${c.weekId} inconsistent with 40-day week split`);
  }
}
// dayContent fallback behavior
for (let i = 1; i <= 40; i++) {
  const dc = dayContent(i);
  if (!dc) P(`[CONTENTS] dayContent(${i}) returned null`);
}

// ============ 3. THE QUESTION BANK (120) ============
const seenIds = new Set<string>();
for (const q of SMART_QUESTIONS) {
  if (seenIds.has(q.id)) P(`[QBANK] duplicate question id "${q.id}"`);
  seenIds.add(q.id);
  if (!q.id || !q.question || !q.why) P(`[QBANK] ${q.id || "?"} missing question/why text`);
  if (q.format === "mcq") {
    if (!q.options || q.options.length !== 4) P(`[QBANK] ${q.id} MCQ has ${q.options?.length ?? 0} options (expected 4)`);
    else {
      const letters = q.options.map((o, i) => o.startsWith(`(${$"ABCD"[i]})`));
      if (letters.some((b) => !b)) P(`[QBANK] ${q.id} MCQ option lettering wrong: ${q.options.join(" | ").slice(0, 80)}`);
    }
    if (!/^\([A-D]\)$/.test(q.answer ?? "")) P(`[QBANK] ${q.id} MCQ answer "${q.answer}" not (A)-(D)`);
    else if (q.options) {
      const idx = "ABCD".indexOf(q.answer.slice(1, 2));
      if (!q.options[idx]) P(`[QBANK] ${q.id} answer letter has no option`);
    }
  } else if (q.format === "nat") {
    if (!q.options) { /* ok */ } else P(`[QBANK] ${q.id} NAT has options`);
    if (!/^-?\d+(\.\d+)?$/.test(q.answer ?? "")) P(`[QBANK] ${q.id} NAT answer "${q.answer}" not a clean number`);
  }
  if (q.marks !== 1 && q.marks !== 2) P(`[QBANK] ${q.id} marks = ${q.marks}`);
  if (q.kind === "nyq" && !q.trendBasis) P(`[QBANK] ${q.id} NYQ missing trendBasis`);
  if (q.figure && !q.figure.kind) P(`[QBANK] ${q.id} figure missing kind`);
  // length sanity
  if (q.question && q.question.trim().length < 15) W(`[QBANK] ${q.id} question suspiciously short`);
}
const pyqs = SMART_QUESTIONS.filter((q) => q.kind === "pyq");
const nyqs = SMART_QUESTIONS.filter((q) => q.kind === "nyq");
info.push(`bank: ${SMART_QUESTIONS.length} total · ${pyqs.length} PYQ · ${nyqs.length} NYQ`);
if (SMART_QUESTIONS.length !== 120) W(`[QBANK] bank has ${SMART_QUESTIONS.length} items (design says 120)`);
if (pyqs.length !== 60) W(`[QBANK] PYQs = ${pyqs.length} (design says 60)`);
if (nyqs.length !== 60) W(`[QBANK] NYQs = ${nyqs.length} (design says 60)`);

// chapter coverage of the bank
const CHAPTERS = ["wqp","hard-alk","pka","disease","micro-matrix","hydro-plugs","darcy","buoy-bern","manning","bod","cod","asp","disinf","sed-coag","naaqs","noise","meteo","devices","msw","compost","conventions","eco-pack","acts","eia","wqp-extra","pop-forecast","ga","maths"];
for (const ch of CHAPTERS) {
  const n = SMART_QUESTIONS.filter((q) => q.chapter === ch).length;
  if (n === 0) P(`[QBANK] chapter "${ch}" has ZERO questions`);
  const chPyq = SMART_QUESTIONS.filter((q) => q.chapter === ch && q.kind === "pyq").length;
  const chNyq = SMART_QUESTIONS.filter((q) => q.chapter === ch && q.kind === "nyq").length;
  if (ch !== "ga" && ch !== "maths" && (chPyq < 2 || chNyq < 2)) W(`[QBANK] chapter "${ch}" thin: ${chPyq} PYQ / ${chNyq} NYQ`);
}
// subjectQuestionsFor returns content for every subject chapter
for (const ch of CHAPTERS) {
  if (ch === "ga" || ch === "maths") continue;
  const r = subjectQuestionsFor(ch);
  if (r.pyqs.length === 0 || r.nyqs.length === 0) P(`[QBANK] subjectQuestionsFor("${ch}") returns ${r.pyqs.length} pyq / ${r.nyqs.length} nyq`);
}
// drillQuestionsFor all 40 days
for (let d = 1; d <= 40; d++) {
  const r = drillQuestionsFor(d);
  if ((r.pyqs.length + r.nyqs.length) === 0 && d <= 35) W(`[QBANK] drillQuestionsFor(${d}) empty`);
}

// ============ 4. STAGED CONTENT BUNDLES ============
function auditStagedQ(qs: StagedQuestion[], ctx: string) {
  for (const q of qs) {
    if (!q.id) P(`[STAGED:${ctx}] question missing id`);
    if (!q.question || q.question.trim().length < 10) P(`[STAGED:${ctx}] ${q.id} question too short`);
    if (!q.correctAnswer) P(`[STAGED:${ctx}] ${q.id} missing correctAnswer`);
    if (!q.badge) P(`[STAGED:${ctx}] ${q.id} missing badge`);
    if (q.format === "mcq" || q.format === "msq") {
      if (!q.options || q.options.length < 4) P(`[STAGED:${ctx}] ${q.id} ${q.format} has ${q.options?.length ?? 0} options`);
      if (q.format === "mcq" && !/^\([A-D]\)$/.test(q.correctAnswer ?? "")) P(`[STAGED:${ctx}] ${q.id} MCQ correctAnswer "${q.correctAnswer}" not (A)-(D)`);
      if (q.format === "msq" && !/^\([A-D]\)(, ?\([A-D]\))*$/.test(q.correctAnswer ?? "")) P(`[STAGED:${ctx}] ${q.id} MSQ correctAnswer "${q.correctAnswer}" malformed`);
      if (q.format === "mcq" && q.options) {
        const idx = "ABCD".indexOf((q.correctAnswer ?? "").slice(1, 2));
        if (idx < 0 || !q.options[idx]) P(`[STAGED:${ctx}] ${q.id} answer letter out of range`);
      }
    } else {
      // nat
      if (q.options) P(`[STAGED:${ctx}] ${q.id} NAT carries options`);
      if (!/^-?\d+(\.\d+)?$/.test(String(q.correctAnswer ?? "").trim())) P(`[STAGED:${ctx}] ${q.id} NAT answer "${q.correctAnswer}" not numeric`);
    }
    if (!q.explanation || q.explanation.trim().length < 10) P(`[STAGED:${ctx}] ${q.id} explanation missing/short`);
    if (q.badge?.toLowerCase().includes("predicted") && !q.trendBasis) P(`[STAGED:${ctx}] ${q.id} predicted/NYQ without trendBasis`);
    if (q.marks !== 1 && q.marks !== 2) P(`[STAGED:${ctx}] ${q.id} marks=${q.marks}`);
  }
}
function auditExample(exs: StagedExample[], ctx: string) {
  for (const e of exs) {
    if (!e.id) P(`[STAGED:${ctx}] example missing id`);
    if (!e.answer || String(e.answer).trim().length === 0) P(`[STAGED:${ctx}] example ${e.id} missing answer`);
    if (!e.steps || e.steps.length === 0) P(`[STAGED:${ctx}] example ${e.id} has no steps`);
  }
}

const WATER_BUNDLES: { name: string; arr: { day: number; notes: unknown[]; examples: StagedExample[]; pyqs: StagedQuestion[]; nyqs: StagedQuestion[] }[] }[] = [
  { name: "FM", arr: FM_DAYS as never },
  { name: "HYDRO", arr: HYDRO_DAYS as never },
  { name: "WS", arr: WS_DAYS as never },
  { name: "WW", arr: WW_DAYS as never },
];
const waterDaysSeen = new Set<number>();
for (const { name, arr } of WATER_BUNDLES) {
  for (const b of arr) {
    if (waterDaysSeen.has(b.day)) P(`[STAGED] water day ${b.day} appears in two blocks (${name})`);
    waterDaysSeen.add(b.day);
    auditStagedQ(b.pyqs, `water-${name}-d${b.day}`);
    auditStagedQ(b.nyqs, `water-${name}-d${b.day}`);
    auditExample(b.examples, `water-${name}-d${b.day}`);
    if (!b.notes || b.notes.length < 3) W(`[STAGED] water ${name} D${b.day} notes sections = ${b.notes?.length ?? 0} (design 5-6)`);
    if (!b.examples || b.examples.length < 3) W(`[STAGED] water ${name} D${b.day} examples = ${b.examples?.length ?? 0} (design 4)`);
    if (!b.pyqs || b.pyqs.length < 3) W(`[STAGED] water ${name} D${b.day} pyqs = ${b.pyqs?.length ?? 0} (design 4)`);
    if (!b.nyqs || b.nyqs.length < 2) W(`[STAGED] water ${name} D${b.day} nyqs = ${b.nyqs?.length ?? 0} (design 3)`);
  }
}
info.push(`water staged days present: ${[...waterDaysSeen].sort((a, b) => a - b).join(",")}`);

// WATER_DAY_PLAN from super-tracks — the D1-D20 track-2 arc; days 2-20 need staged content
for (let d = 2; d <= 20; d++) {
  if (!waterDaysSeen.has(d)) P(`[STAGED] water track day ${d} has NO staged content bundle`);
}

// lanes
for (const lane of LANE_CONTENT) {
  auditStagedQ(lane.pyqs, `lane-${lane.laneId}`);
  auditStagedQ(lane.nyqs, `lane-${lane.laneId}`);
  auditExample(lane.examples, `lane-${lane.laneId}`);
}
const laneIds = new Set(LANE_CONTENT.map((l) => l.laneId));
for (const l of ["la", "de", "ps", "nm", "cal"]) {
  if (!laneIds.has(l as never)) P(`[STAGED] maths lane "${l}" missing content`);
  if (!LANE_NOTES[l as never] || LANE_NOTES[l as never].length === 0) P(`[STAGED] maths lane "${l}" missing LANE_NOTES`);
}

// ga kinds
for (const g of GA_KIND_CONTENT) {
  auditStagedQ(g.pyqs, `ga-${g.kind}`);
  auditStagedQ(g.nyqs, `ga-${g.kind}`);
  auditExample(g.examples, `ga-${g.kind}`);
}
if (GA_KIND_CONTENT.length !== 3) P(`[STAGED] GA_KIND_CONTENT has ${GA_KIND_CONTENT.length} kinds (expected 3)`);

// bites — every ADDON_BITES id needs content
const biteIds = new Set([...BITE_CONTENT_A, ...BITE_CONTENT_B].map((b) => b.biteId));
for (const bite of ADDON_BITES) {
  if (!biteIds.has(bite.id)) P(`[STAGED] add-on bite "${bite.id}" (${bite.title ?? ""}) has NO content bundle`);
  else {
    const bundle = [...BITE_CONTENT_A, ...BITE_CONTENT_B].find((b) => b.biteId === bite.id)!;
    auditStagedQ(bundle.pyqs, `bite-${bite.id}`);
    auditStagedQ(bundle.nyqs, `bite-${bite.id}`);
    auditExample(bundle.examples, `bite-${bite.id}`);
    if (!bundle.sections || bundle.sections.length < 3) W(`[STAGED] bite ${bite.id} sections=${bundle.sections?.length ?? 0}`);
  }
}
info.push(`bites with content: ${biteIds.size}/${ADDON_BITES.length}`);

// maint
for (const m of MAINT_CONTENT) {
  if (!m.sections || m.sections.length === 0) P(`[STAGED] maint ${m.id} has no sections`);
}
if (MAINT_CONTENT.length < 2) P(`[STAGED] MAINT_CONTENT only ${MAINT_CONTENT.length} entries (s2+s3)`);

// waterDayFor sanity — every WATER_DAY_PLAN day maps to a block
for (const entry of (await import("@/lib/data/super-tracks")).WATER_DAY_PLAN as { day: number; blockId: string }[]) {
  const b = waterDayFor(entry.day);
  if (!b) P(`[TRACK] WATER_DAY_PLAN D${entry.day} → waterDayFor returns null`);
}

// drill rotation
for (let d = 1; d <= 40; d++) {
  try { const dr = drillForDay(d); if (!dr) P(`[DRILL] drillForDay(${d}) null`); } catch (e) { P(`[DRILL] drillForDay(${d}) threw: ${e}`); }
}

// 16-stage flow
if (SMART_STAGE_FLOW.length !== 16) P(`[STAGES] SMART_STAGE_FLOW has ${SMART_STAGE_FLOW.length} stages (expected 16)`);

// ============ REPORT ============
console.log("======== SMART STUDY ANOMALY AUDIT ========");
console.log(`\nINFO:\n${info.map((s) => "  · " + s).join("\n")}`);
console.log(`\nPROBLEMS (${problems.length}):\n${problems.map((s) => "  ✗ " + s).join("\n") || "  (none)"}`);
console.log(`\nWARNINGS (${warns.length}):\n${warns.map((s) => "  ⚠ " + s).join("\n") || "  (none)"}`);
