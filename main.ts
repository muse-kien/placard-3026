// Placard from 3026 — museum wall card for a 2026 household object.
// Entry for make.fun competition
// u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
//
// The program writes exactly one sentence of museum copy to
// <output-dir>/entry.txt. The gate requires UTF-8 text of 1 to 280
// characters, not only white space. The text below is a fixed,
// hand-written constant: no randomness, no wall-clock, no network —
// two runs always produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The placard: one sentence, 205 characters, about the reusable
// canvas tote bag — the 2026 household object whose defining habit
// was being hoarded by the dozen to curb waste, then forgotten in
// car trunks while its owner bought one more at checkout.
export const PLACARD =
  "This unbleached canvas tote bag, circa 2026, was hoarded in household clusters of thirty to curb waste, yet spent its active life forgotten in car trunks while its owners bought a thirty-first at checkout.";

export const MAX_CHARS = 280;

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `placard must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("placard must not be only white space");
  }
  // Exactly one sentence: a single terminal period, no other
  // sentence-ending punctuation inside the text.
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1 || !text.endsWith(".")) {
    throw new Error("placard must be exactly one sentence");
  }
}

function main(): void {
  validate(PLACARD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
  console.log(`placard (${PLACARD.length} chars):`);
  console.log(PLACARD);
}

main();
