import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The washing machine kept one argyle sock as rent for Sunday overloads.
// Revision: hammer moved to the final word, no explanation tail.
const entry =
  "I kept the left argyle sock because you overload me with jeans every Sunday and call my shuddering a personality; it lives behind my drum now. Rent-free.";

if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}
const words = entry.replace(/\./g, "").split(/\s+/);
if (words[words.length - 1] !== "Rent-free") {
  console.error("punch check failed: hammer is not the final word");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
