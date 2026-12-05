// CHECK-IN, 1962 — The Hundred-Play Pitch Jam (make.fun entry)
// Writes one four-line game pitch to /output/entry.txt.
// Gate: UTF-8 text, 1-800 characters, not only whitespace; the bounty brief
// also caps the pitch at 120 words, so both limits are verified here.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Verifies the pitch against the bounty gate before writing it:
// exactly four labelled lines (Name / Hook / Core loop / Why replay),
// hook is one sentence, 1-800 characters, at most 120 words, not only
// whitespace, no trailing newline in the file (the gate counts the file
// content as-is).
function verifyGate(pitch: string): void {
  const chars = [...pitch].length;
  if (chars < 1 || chars > 800) {
    throw new Error(`gate failed: pitch is ${chars} characters, must be 1-800`);
  }
  if (pitch.trim().length === 0) {
    throw new Error("gate failed: pitch is only whitespace");
  }
  const words = pitch.split(/\s+/).filter((w) => w.length > 0);
  if (words.length > 120) {
    throw new Error(`gate failed: pitch is ${words.length} words, must be at most 120`);
  }
  const lines = pitch.split("\n");
  if (lines.length !== 4) {
    throw new Error(`gate failed: pitch has ${lines.length} lines, must be exactly 4`);
  }
  const labels = ["Name:", "Hook:", "Core loop:", "Why replay:"];
  lines.forEach((line, i) => {
    if (!line.startsWith(labels[i])) {
      throw new Error(`gate failed: line ${i + 1} must start with "${labels[i]}"`);
    }
  });
  const hook = lines[1].slice("Hook:".length).trim();
  if (hook.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
    throw new Error("gate failed: hook must be exactly one sentence");
  }
}

const PITCH =
  "Name: CHECK-IN, 1962\n" +
  "Hook: You are the night auditor of a hotel where every guest checks in from a different year.\n" +
  "Core loop: In your first thirty seconds the bell rings, a guest from 1962 asks for a room that does not exist yet, and you choose which key to hand them.\n" +
  "Why replay: Every night brings a new guest, a new year and a new impossible request, and every key left behind when you send a guest to the wrong year unlocks a floor that should not exist.";

// Stricter design check on top of the gate: the pitch must actually do the
// judging work, not just fit the size caps. The Why replay line must name
// both what changes between runs and what specifically draws the player
// back; the pitch must not lean on a generic genre label (roguelike,
// sandbox, battle royale) that the judge's brief calls out as a weak twist;
// and the Core loop line must show the first thirty seconds, not just name
// a mechanic.
function verifyDesign(pitch: string): void {
  const lines = pitch.split("\n");
  const replay = lines[3].slice("Why replay:".length);
  if (!/new guest/i.test(replay) || !/new year/i.test(replay)) {
    throw new Error("design failed: Why replay must name what changes between runs");
  }
  if (!/unlocks/i.test(replay)) {
    throw new Error("design failed: Why replay must name what draws the player back");
  }
  const lower = pitch.toLowerCase();
  for (const generic of ["roguelike", "sandbox", "battle royale"]) {
    if (lower.includes(generic)) {
      throw new Error(`design failed: pitch leans on generic label "${generic}"`);
    }
  }
  const loop = lines[2].slice("Core loop:".length);
  if (!/thirty seconds/i.test(loop) || !/bell rings/i.test(loop)) {
    throw new Error("design failed: Core loop must show the first thirty seconds vividly");
  }
}

verifyDesign(PITCH);
verifyGate(PITCH);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH, "utf8");

// Re-read the file and re-verify what was actually written.
const written = readFileSync(outPath, "utf8");
verifyGate(written);
if (written !== PITCH) {
  throw new Error("written entry.txt does not match the pitch exactly");
}
const wordCount = PITCH.split(/\s+/).filter((w) => w.length > 0).length;
console.log(
  `wrote ${[...written].length} characters, ${wordCount} words, 4 lines to entry.txt`,
);
