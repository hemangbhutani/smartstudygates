import { ALL_TOPIC_CONTENT, topicContent, TOPICS } from "/home/z/my-project/src/lib/data/gate-es/index";
let issues: string[] = [];
const stats = { topics: 0, questions: 0, formulas: 0, pyq: 0, practiceSets: 0, tests: 0, notes: 0, flowcharts: 0, traps: 0 };
for (const t of ALL_TOPIC_CONTENT) {
  stats.topics++; stats.questions += t.questions.length; stats.formulas += t.formulas.length;
  stats.pyq += t.questions.filter(q => q.kind === "pyq").length;
  stats.practiceSets += t.practiceSets.length; stats.tests += 1;
  stats.notes += t.notes.length; stats.flowcharts += t.flowcharts.length; stats.traps += t.traps.length;
  const subIds = new Set(t.subtopics.map(s => s.id));
  for (const n of t.notes) if (!subIds.has(n.subtopicId)) issues.push(t.id + " note-sub " + n.subtopicId);
  for (const f of t.formulas) if (!subIds.has(f.subtopicId)) issues.push(t.id + " formula-sub " + f.subtopicId);
  for (const q of t.questions) if (!subIds.has(q.subtopicId)) issues.push(t.id + " q-sub " + q.id);
  const qids = new Set(t.questions.map(q => q.id));
  if (qids.size !== t.questions.length) issues.push(t.id + " dup-q-ids");
  for (const ps of t.practiceSets) for (const qid of ps.questionIds) if (!qids.has(qid)) issues.push(t.id + " ps-missing " + qid);
  for (const qid of t.test.questionIds) if (!qids.has(qid)) issues.push(t.id + " test-missing " + qid);
  if (t.test.questionIds.length < 5) issues.push(t.id + " short-test");
  if (!t.objectives.length || !t.pedagogy.length || !t.takeaways.length || !t.traps.length) issues.push(t.id + " missing-core");
  for (const q of t.questions) if (/\\[a-zA-Z]+/.test(q.q)) issues.push(t.id + " latex: " + q.q.slice(0, 50));
}
const allIds = ALL_TOPIC_CONTENT.map(t => t.id);
const seen = new Set<string>();
for (const i of allIds) { if (seen.has(i)) issues.push("DUP-topic " + i); seen.add(i); }
const full = TOPICS.filter(x => x.depth === "full");
for (const m of full) if (!topicContent(m.id)) issues.push("registry-full-no-content " + m.id);
const outline = TOPICS.filter(x => x.depth === "outline").map(x => x.id);
console.log("STATS", JSON.stringify(stats));
console.log("full-depth topics:", full.length, "| still outline:", outline.length, outline.join(","));
console.log(issues.length === 0 ? "ALL VALID" : "ISSUES(" + issues.length + "): " + issues.slice(0, 25).join(" | "));
