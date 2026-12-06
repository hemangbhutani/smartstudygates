import { buildTodayPlan } from "../src/lib/data/super-tracks";
import { buildStagedSession } from "../src/lib/data/staged/engine";
for (const day of [2, 7, 9, 17, 18, 19]) {
  const plan = buildTodayPlan(day, [day]);
  const env = plan.sessions.find((s) => s.subjectId === "environment" && s.kind === "full");
  if (!env) { console.log(`D${day}: no env full session`); continue; }
  const built = buildStagedSession(env, plan);
  const t = built.stages[0];
  const notes = t.items.filter((i) => i.kind === "read").length;
  const drills = t.items.filter((i) => i.kind === "drill").length;
  console.log(`D${day}: "${t.hierarchy?.cluster} >> ${t.hierarchy?.block}" topics=${t.hierarchy?.topics} subtopics=${t.hierarchy?.subtopics} | items: ${notes} theory + ${drills} drills | lectures: ${(t.lectures ?? []).map((l) => l.id + (l.plan === "notes" ? "(N)" : l.plan === "watch" ? "(W)" : l.plan === "skip" ? "(S)" : l.plan === "ondemand" ? "(OD)" : "(A)")).join(" ")}`);
}
