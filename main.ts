// Pets Complain: One Line, One Laugh — a cat's complaint about its human.
// The program writes exactly one line of text to /output/entry.txt.
// The line is fixed and deterministic: no clock, no network, no randomness,
// so both graded runs produce the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You bought a robot to feed me at 6 a.m. It feeds me at 6 a.m. I still wake you at 4, out of respect.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
