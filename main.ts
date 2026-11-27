// The Funniest Sick-Day Excuse — make.fun entry.
// Writes exactly one line (under 200 characters) to entry.txt in the
// output directory: the excuse itself, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Morning — calling in sick. I sneezed so hard I saw my own search history flash before my eyes, and I need the day to recover from what I found in there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars to ${join(outDir, "entry.txt")}`);
