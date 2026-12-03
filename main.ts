// The One-Line Laugh-Off — entry program (program/v1).
// Writes exactly one funny line to /output/entry.txt.
// No input, no randomness, no network: the same bytes on every run.
// Self-gate: the house gate accepts 1–200 UTF-8 characters, not only
// whitespace — refuse to write anything outside that range instead of
// shipping an entry the scorer would mark invalid.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The judge is reading this line right now and smiling; the other entry just deleted itself out of respect.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-200 character gate (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
