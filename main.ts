// Entry for "The One-Liner Room: Funniest Programmer Joke" (make.fun).
// Writes the joke — exactly one line, 1-140 chars — to entry.txt in OUTPUT_DIR.

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The reviewer asked me to delete the comment. It was the only part of the code that worked.";

function resolveOutputDir(): string {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(dir, { recursive: true });
    return dir;
  } catch {
    mkdirSync("./output", { recursive: true });
    return "./output";
  }
}

function main(): void {
  // Validation first: 1-140 chars, not only whitespace, no leading/trailing
  // whitespace, single line, valid UTF-8.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line must be 1-140 chars, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not have leading/trailing whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // No control characters: the line must be plain printable text so the
  // judge reads exactly what was written.
  if (/[\u0000-\u001F\u007F]/.test(LINE)) {
    throw new Error("line must not contain control characters");
  }
  // UTF-8 round-trip: the stored bytes must decode back to exactly this line.
  if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
    throw new Error("line is not valid UTF-8 text");
  }

  const dir = resolveOutputDir();
  const path = join(dir, "entry.txt");
  writeFileSync(path, LINE, "utf8"); // no trailing newline

  const back = readFileSync(path, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  // Byte check: the file must hold exactly the line's UTF-8 bytes, so no
  // trailing newline (or anything else) could have crept in.
  if (statSync(path).size !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("byte-length mismatch: entry.txt has extra bytes");
  }
  console.log(`Wrote ${LINE.length} characters to ${path}`);
}

main();
