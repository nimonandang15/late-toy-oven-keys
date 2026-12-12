// The Funniest One-Line Excuse for Being Late
// Writes exactly one line (1-120 chars, no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "My toddler baked my keys in her toy oven, and I waited for the ding: \"They're not done yet, Daddy, they're still raw.\"";

// Loud guard: fail fast and noisily rather than write anything the gate would reject.
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be exactly one line, no line breaks allowed");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be empty or only whitespace");
}
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry length ${entry.length} is outside the 1-120 character gate`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
