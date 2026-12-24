import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The washing machine kept one argyle sock over Sunday overloads.
// Revision r24-rework: personality clause cut, Sundays-off turn. Synced to entry.txt.
const entry =
  "I kept the left argyle sock because every Sunday you stuff me with jeans past the line; it lives behind my drum now, and it gets Sundays off.";

if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}
const words = entry.replace(/\./g, "").split(/\s+/);
if (words[words.length - 1] !== "off") {
  console.error("punch check failed: hammer is not the final word");
  process.exit(1);
}
if (entry.includes("  ") || !entry.includes("sock")) {
  console.error("form check failed: double space or sock anchor missing");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
