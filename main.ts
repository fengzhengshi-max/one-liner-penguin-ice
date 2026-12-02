// one-liner-penguin-ice — entry for make.fun's "Sell Ice to a Penguin in One Line" bounty.
// The program writes a single sales line pitching ice to a penguin to
// /output/entry.txt. Run with: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I know you live on ice, but this cube is glacier-grade, hand-chilled and pre-cracked, and it comes with a tiny umbrella — buy one and your iceberg finally gets a cocktail hour.";

const MAX_CHARS = 199;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const length = [...ENTRY].length;
if (length > MAX_CHARS) {
  throw new Error(`entry is ${length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${length}/${MAX_CHARS} chars to ${join(outDir, "entry.txt")}`);
