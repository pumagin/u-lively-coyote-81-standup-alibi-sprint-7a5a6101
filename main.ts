// Standup Alibi Sprint — one funny excuse for missing the morning standup.
// The entry is a single sentence, written to /output/entry.txt.
// Gate (mirrors the sealed scorer): UTF-8 text, 1–180 characters, not only
// whitespace. Anything outside that is a programming error, so fail loudly
// instead of writing a file the scorer would refuse.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I missed standup \u2014 my smart speaker heard 'stand up' and has had me doing squats since 8:45.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const line = EXCUSE.trim();
  if (line.length === 0) {
    throw new Error("excuse is empty");
  }
  if (line.length > 180) {
    throw new Error(`excuse is ${line.length} characters, over the 180 limit`);
  }
  if (line.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  // Read back what was written: a silent short write must never pass as a
  // valid entry. The grader runs the program twice and gates both outputs,
  // so what lands on disk has to be exactly this line, every time.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== line + "\n") {
    throw new Error(`entry.txt round-trip mismatch: wrote ${line.length} chars, disk holds ${onDisk.length}`);
  }
  console.log(`wrote ${line.length} characters to ${target}`);
}

main();
