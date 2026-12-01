import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm sorry your coffee ended up on the keyboard, but it was sitting in my sunbeam, the mug was clearly asking for it, and the keys honestly type better caffeinated.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check: 1-200 chars, a single sentence, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 gate`);
}
if (ENTRY.trim().length === 0 || (ENTRY.match(/\./g) || []).length !== 1) {
  throw new Error("entry must be one single sentence");
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
