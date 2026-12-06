// Last Slice, One Line — make.fun entry.
// Writes one line, spoken by the abandoned last slice itself, to
// <MAKEFUN_OUTPUT_DIR>/entry.txt.
//
// The line: seven slices went in, one remains — the lid shut, a
// whispered "diet starts Monday", and it is already Thursday.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Seven went in; I alone got the lid shut and a whispered 'diet starts Monday' — it's Thursday, and even the fridge light looks away now.";

function charCount(text: string): number {
  return [...text].length;
}

// Gate from the kit RULES: UTF-8 text, 1-140 characters, a single line,
// not whitespace-only.
const MAX_CHARS = 140;

function checkGate(text: string): void {
  const chars = charCount(text);
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
}

function verifyEntry(file: string): void {
  const back = readFileSync(file, "utf8");
  if (back !== LINE) {
    throw new Error("entry.txt does not match the line after writing");
  }
  checkGate(back);
}

function main(): void {
  checkGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  verifyEntry(file);
  console.log(`wrote ${file}: ${charCount(LINE)} chars`);
}

main();
