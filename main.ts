// Funniest Late Excuse: One Sentence, Judged
// Writes the entry — one sentence, the funniest excuse for arriving late
// to a meeting — to $OUTPUT_DIR/entry.txt (default /output).
// Node 22+, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late \u2014 my cat sat on my laptop, joined the meeting as me, and got promoted, so I had to negotiate my own job back.";

const MAX_CHARS = 199;

function main(): void {
  const chars = [...EXCUSE];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`excuse is ${chars.length} characters, gate is 1-${MAX_CHARS}`);
  }
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (EXCUSE.trim() !== EXCUSE) {
    throw new Error("excuse must not start or end with whitespace");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(`wrote ${chars.length} characters to ${outPath}`);
}

main();
