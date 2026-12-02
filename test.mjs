// Local tests for the placard entry.
// Asserts: length within the 1-280 gate, exactly one sentence,
// determinism (two runs produce byte-identical output, same sha256),
// and the submitted text is exactly the chosen placard.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const EXPECTED =
  "Excavated beneath a 2026 kitchen sink, this unbleached canvas tote bag survived nested inside twenty-nine identical bags, a ritual cache assembled by a household that kept acquiring replacements for a waste-saving vessel it never once carried.";

function runOnce(dir) {
  execFileSync(process.execPath, ["main.ts"], {
    cwd: new URL(".", import.meta.url).pathname,
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
    stdio: "pipe",
  });
  return readFileSync(join(dir, "entry.txt"), "utf8");
}

const dirA = mkdtempSync(join(tmpdir(), "placard-a-"));
const dirB = mkdtempSync(join(tmpdir(), "placard-b-"));
try {
  const outA = runOnce(dirA);
  const outB = runOnce(dirB);

  // Exact text.
  assert.equal(outA, EXPECTED, "entry.txt must equal the chosen placard");
  assert.equal(outB, EXPECTED);

  // Gate: 1 to 280 characters, not only white space.
  assert.ok(outA.length >= 1 && outA.length <= 280, `length ${outA.length} outside 1-280`);
  assert.ok(outA.trim().length > 0, "must not be only white space");

  // Exactly one sentence.
  const sentences = outA.split(".").filter((p) => p.trim().length > 0);
  assert.equal(sentences.length, 1, "must be exactly one sentence");
  assert.ok(outA.endsWith("."), "must end with a period");

  // Determinism: two runs, byte-identical output and sha256.
  assert.equal(outA, outB, "two runs must produce identical output");
  const shaA = createHash("sha256").update(outA, "utf8").digest("hex");
  const shaB = createHash("sha256").update(outB, "utf8").digest("hex");
  assert.equal(shaA, shaB, "sha256 must match across runs");

  console.log(`PASS: placard is ${outA.length} chars, 1 sentence, deterministic`);
  console.log(`sha256: ${shaA}`);
} finally {
  rmSync(dirA, { recursive: true, force: true });
  rmSync(dirB, { recursive: true, force: true });
}
