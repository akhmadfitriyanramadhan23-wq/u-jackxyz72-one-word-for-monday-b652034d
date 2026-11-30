// One Word for Monday — entry program (Node 22, stdlib only).
// Writes the single replacement word for Monday to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Ignition";

// Gate (mirrors RULES.txt): 1-20 UTF-8 characters, not only whitespace,
// exactly one word with no spaces.
if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`entry word must be 1-20 characters, got ${WORD.length}`);
}
if (!WORD.trim() || /\s/.test(WORD)) {
  throw new Error("entry must be a single word with no whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

// Read back and verify: what the grader sees must be exactly the word,
// nothing more (no trailing newline, no extra bytes).
const written = readFileSync(outPath, "utf8");
if (written !== WORD) {
  throw new Error(`verification failed: entry.txt holds ${JSON.stringify(written)}`);
}
console.log(`wrote ${WORD.length}-character entry to ${outPath}`);
