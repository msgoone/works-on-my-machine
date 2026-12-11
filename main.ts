// It Works on My Machine: One Line Excuse
// Writes exactly one line to /output/entry.txt (or OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "It works on my machine because 2 years ago I put PLEASE_WORK=1 in my local .env, never committed it, and production has been failing without my magic spell.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate guard: the bounty allows 1-200 characters. Fail loudly rather
// than silently shipping an out-of-spec line if this text is ever edited.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
