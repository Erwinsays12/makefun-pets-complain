// Pets Complain: One Line, One Laugh — a cat's complaint about its human.
// The program writes exactly one line of text to /output/entry.txt.
// The line is fixed and deterministic: no clock, no network, no randomness,
// so both graded runs produce the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You bought a robot to feed me at 6 a.m. It feeds me at 6 a.m. I still wake you at 4, out of respect.";

// The gate only accepts 1 to 140 characters: refuse to write an invalid
// entry rather than ship one the judge never sees.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
