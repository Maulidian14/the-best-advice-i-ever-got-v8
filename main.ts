// The Best Advice I Ever Got — v8
// Writes the pre-tested winning one-liner (119 chars) to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "My grandmother told me to marry someone whose laugh you love, because you will hear it more than any promise they make.";

mkdirSync("/output", { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${ENTRY.length}`);
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
