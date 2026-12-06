import { ALL_TOPIC_CONTENT } from "/home/z/my-project/src/lib/data/gate-es/index";
let leaks: string[] = [];
for (const t of ALL_TOPIC_CONTENT) {
  const scan = (label: string, s: string) => {
    // LaTeX source patterns that would render as raw text on screen
    if (/\\[a-zA-Z]{2,}/.test(s)) leaks.push(`${t.id} ${label}: ${s.match(/.{0,30}\\[a-zA-Z]{2,}.{0,20}/)?.[0]}`);
    if (/[a-zA-Z0-9)]\^\{|_\{[a-zA-Z]/.test(s) && !/[²³⁴⁻⁶⁸]/.test(s)) leaks.push(`${t.id} ${label} caret: ${s.match(/.{0,25}[a-zA-Z0-9)]\^\{.{0,15}/)?.[0]}`);
  };
  t.objectives.forEach((o, i) => scan(`obj${i}`, o));
  t.pedagogy.forEach(p => scan("ped", p.title + " " + p.detail));
  t.notes.forEach(n => n.bullets.forEach((b, j) => scan(`note${j}`, b)));
  t.flowcharts.forEach(f => f.steps.forEach(s => scan("flow", s)));
  t.shortNotes.forEach(sn => sn.bullets.forEach(b => scan("short", b)));
  t.formulas.forEach(f => scan("formula", f.name + " " + f.expr + " " + (f.note ?? "")));
  t.takeaways.forEach(tk => scan("takeaway", tk));
  t.traps.forEach(tr => scan("trap", tr.text + " " + tr.fix));
  t.gateTips.forEach(g => scan("tip", g));
  t.questions.forEach(q => { scan("q", q.q); q.options.forEach((o, j) => scan(`opt${j}`, o)); q.solution.forEach(s => scan("sol", s)); });
}
console.log(leaks.length === 0 ? "NO LATEX LEAKS" : `LEAKS(${leaks.length}):\n` + leaks.slice(0, 30).join("\n"));
