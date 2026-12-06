import { waterContentForDay } from "../src/lib/data/staged/content-index";
for (let d = 1; d <= 20; d++) {
  const c = waterContentForDay(d);
  if (!c) { console.log(`D${d}: NO CONTENT`); continue; }
  const withBlocks = c.notes.filter((n) => n.blocks && n.blocks.length > 0).length;
  const h3s = c.notes.reduce((s, n) => s + (n.blocks?.filter((b) => b.type === "h3").length ?? 0), 0);
  const exLinked = c.examples.filter((e) => e.sectionId).length;
  console.log(`D${d}: ${String(c.notes.length).padStart(2)} topics | ${withBlocks} deep | ${String(h3s).padStart(2)} subtopics | ex:${c.examples.length}(${exLinked}linked) pyq:${c.pyqs.length} nyq:${c.nyqs.length}`);
}
