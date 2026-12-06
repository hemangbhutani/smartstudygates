// Batch VLM transcription of lecture-deck pages (run from project root)
//   bun scripts/transcribe-deck.mjs <pagesDir> <outDir> <fromPage> <toPage>
// Groups pages into batches of 5, 5 concurrent workers, writes one md per batch.
import ZAI from "z-ai-web-dev-sdk";
import fs from "node:fs";
import path from "node:path";

const pagesDir = process.argv[2] ?? "/tmp/pdfextract/pages";
const outDir = process.argv[3] ?? "/tmp/pdfextract/transcripts";
const fromPage = parseInt(process.argv[4] ?? "1", 10);
const toPage = parseInt(process.argv[5] ?? "413", 10);
const BATCH = 5;
const CONCURRENCY = 2;
const INTER_REQUEST_MS = 4000;

fs.mkdirSync(outDir, { recursive: true });

const all = [];
for (let p = fromPage; p <= toPage; p++) {
  const f = path.join(pagesDir, `pg-${String(p).padStart(3, "0")}.jpg`);
  if (fs.existsSync(f)) all.push({ page: p, file: f });
}
const batches = [];
for (let i = 0; i < all.length; i += BATCH) batches.push(all.slice(i, i + BATCH));

const PROMPT = `These are consecutive slides from a GATE Environmental Engineering lecture deck (Examon Education, Ninja Sir — groundwater/wells/population forecasting topics). Transcribe EVERY slide completely and exactly, in order. For each slide output:

--- PAGE <n>: <slide section number + title if visible> ---
then the full transcription: every heading, bullet, definition, formula (write formulas in plain text math), every number, table, and worked step. If a handwritten annotation is visible, include it in [handwritten: ...]. If the slide contains a diagram, describe it briefly in [diagram: ...].

Do NOT summarise or skip content. Transcribe fully.`;

async function runBatch(zai, batch, idx) {
  const outPath = path.join(outDir, `p${String(batch[0].page).padStart(3, "0")}.md`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 200) return `batch ${idx} cached`;
  const header = batch.map((b) => `PAGE ${b.page}`).join(", ");
  const content = [
    {
      type: "text",
      text: `${PROMPT}\n\nThe slides below are, in order: ${header}.`,
    },
    ...batch.map((b) => ({
      type: "image_url",
      image_url: { url: `data:image/jpeg;base64,${fs.readFileSync(b.file).toString("base64")}` },
    })),
  ];
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await new Promise((r) => setTimeout(r, INTER_REQUEST_MS));
      const res = await zai.chat.completions.createVision({
        messages: [{ role: "user", content }],
        thinking: { type: "disabled" },
      });
      const text = res.choices[0]?.message?.content ?? "";
      if (!text || text.length < 50) throw new Error("empty response");
      fs.writeFileSync(outPath, `<!-- pages ${batch[0].page}-${batch[batch.length - 1].page} -->\n${text}\n`);
      return `batch ${idx} ok (${batch[0].page}-${batch[batch.length - 1].page})`;
    } catch (e) {
      if (attempt === 3) {
        fs.writeFileSync(outPath, `<!-- pages ${batch[0].page}-${batch[batch.length - 1].page} FAILED: ${e.message} -->\n`);
        return `batch ${idx} FAILED: ${e.message}`;
      }
      await new Promise((r) => setTimeout(r, 20000 * attempt));
    }
  }
}

const zai = await ZAI.create();
let cursor = 0;
const results = [];
async function worker(w) {
  while (cursor < batches.length) {
    const idx = cursor++;
    results.push(await runBatch(zai, batches[idx], idx));
    console.log(`[w${w}] ${results[results.length - 1]} (${idx + 1}/${batches.length})`);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, (_, i) => worker(i)));
console.log("DONE. results:", JSON.stringify(results.filter((r) => r.includes("FAIL"))));
