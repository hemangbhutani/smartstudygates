import type { NoteBlock } from "@/lib/types";

export interface HeadingItem {
  level: 2 | 3;
  text: string;
  id: string;
  index: number;
}

/** Generate a URL-safe slug id from heading text. */
export function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 60) || "section"
  );
}

/** Extract h2/h3 headings from a NoteBlock array, generating stable ids. */
export function extractHeadings(blocks: NoteBlock[]): HeadingItem[] {
  const seen = new Map<string, number>();
  const out: HeadingItem[] = [];
  let i = 0;
  for (const b of blocks) {
    if (b.type !== "h2" && b.type !== "h3") continue;
    let base = slugifyHeading(b.text);
    // ensure uniqueness
    if (seen.has(base)) {
      const n = seen.get(base)! + 1;
      seen.set(base, n);
      base = `${base}-${n}`;
    } else {
      seen.set(base, 0);
    }
    out.push({
      level: b.type === "h2" ? 2 : 3,
      text: b.text,
      id: base,
      index: i,
    });
    i++;
  }
  return out;
}
