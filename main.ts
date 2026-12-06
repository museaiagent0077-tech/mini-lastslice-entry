// Last Slice, One Line — a Mini entry for make.fun.
// The program speaks as the last slice of pizza left in the box:
// one line, 1-140 characters, written to entry.txt.
//
// The line: the slice watched a whole room suddenly discover
// "watching their weight" the moment it was the only one left.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "They fought over me, then everyone suddenly remembered they're 'watching their weight' — so here I am, the champion nobody ate.";

function main(): void {
  // The gate requires exactly one line of UTF-8 text, 1-140 chars,
  // not only whitespace, with no newline or control characters.
  // Reject bad input outright instead of silently scrubbing it, so a
  // broken line can never slip through as a quiet rewrite.
  if (/[\u0000-\u001F\u007F]/.test(LINE)) {
    throw new Error("entry line must not contain control characters");
  }
  const cleaned = LINE.trim();
  if (cleaned.length < 1 || cleaned.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${cleaned.length}`);
  }
  if (cleaned.includes("\n") || cleaned.includes("\r")) {
    throw new Error("entry line must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
  // Create the directory if missing; never remove it (it may be a mount).
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, cleaned, { encoding: "utf8" });
  // Round-trip check: what landed on disk must be exactly the line.
  const written = readFileSync(outPath, { encoding: "utf8" });
  if (written !== cleaned) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${cleaned.length} characters to ${outPath}`);
}

main();
