import { checkSyllabus } from "../src/lib/data/staged/syllabus";
import { HYDRO_DAYS } from "../src/lib/data/staged/water-days-hydro";
import { WS_DAYS } from "../src/lib/data/staged/water-days-ws";
const d11 = HYDRO_DAYS.find(d => d.day === 11)!;
const d13 = WS_DAYS.find(d => d.day === 13)!;
for (const [day, d] of [["D11", d11], ["D13", d13]] as const) {
  for (const n of d.notes) {
    const r = checkSyllabus(`${n.label} ${n.desc} ${n.points.slice(0, 2).join(" ")}`);
    console.log(`${day} ${n.label} => ${r.inSyllabus ? r.verdict : "OFF-SYLLABUS"}`);
  }
  for (const e of d.examples) {
    const r = checkSyllabus(`${e.topicLabel} ${e.question.slice(0, 120)}`);
    if (!r.inSyllabus) console.log(`${day} EXAMPLE OFF: ${e.topicLabel}`);
  }
}
