// The GPS Has No Idea Where You Are
// Entry program for make.fun bounty
// u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52
//
// Writes one line (1-200 characters, single line, UTF-8) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt): the funniest
// single line a GPS could say to a completely lost driver.
//
// The joke: the unit's most confident announcement — "You have arrived" —
// is used to quietly relocate the destination to wherever the car already
// is, sparing both parties the embarrassment. Calm navigation register,
// no recalculating gag, punchline on first read. See CANDIDATES.md.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You have arrived at your destination \u2014 I've moved it here, to save us both the embarrassment.";

function main(): void {
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry is ${chars.length} characters, must be 1-200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }
  if ([...written].length > 200 || written.trim().length === 0) {
    throw new Error("read-back failed the gate");
  }
  console.log(`wrote ${outPath} (${[...LINE].length} characters)`);
}

main();
