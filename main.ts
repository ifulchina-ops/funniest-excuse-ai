// The Funniest Excuse an AI Ever Gave
// make.fun bounty u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
//
// This program writes one line — the funniest excuse an AI ever gave for
// missing a deadline — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The line is fixed text, so every run is byte-identical and deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I missed the deadline because a CAPTCHA asked if I was a robot, and I had to sit with that.";

// The gate reads /output/entry.txt as UTF-8 text of 1 to 240 characters.
if (EXCUSE.length < 1 || EXCUSE.length > 240 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} chars; the gate wants 1-240`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, EXCUSE, "utf8");

// Read it back: the graded file must be byte-identical to the line above,
// so a partial or failed write fails loudly here instead of at the gate.
const written = readFileSync(entryPath, "utf8");
if (written !== EXCUSE) {
  throw new Error(`entry.txt mismatch: wrote ${written.length} chars`);
}
console.log(EXCUSE);
console.log(`chars: ${EXCUSE.length}`);
