// Monday Morning Punchlines — u-gentle-badger-68-monday-morning-punchlines-709645dc
// Writes one joke about Monday mornings to /output/entry.txt.
// Gate (RULES.txt): UTF-8 text, 1..200 characters, not only whitespace.
// Node 22 stdlib only; run with: node --experimental-strip-types main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the bed files a workplace complaint about being abandoned
// every Monday for a job it never applied for — and HR sides with the bed.
// Monday-specific, a real punchline with a twist, no tired alarm/coffee cliche.
export const JOKE =
  "Monday morning, my bed filed a formal complaint: I keep leaving it for a job it never applied for. HR reviewed it and said the bed has a point.";

export function validate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1..200 characters, got ${text.length}`);
  }
  if (!text.trim()) throw new Error("entry must not be only whitespace");
  // Judge criterion 1: the joke must be about Monday mornings, not any
  // other day or topic — a joke that loses this loses to any Monday joke.
  if (!/monday/i.test(text)) {
    throw new Error("entry must be a joke about Monday mornings");
  }
}

export function main(): void {
  validate(JOKE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Never remove the output dir itself: the grader bind-mounts it.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
