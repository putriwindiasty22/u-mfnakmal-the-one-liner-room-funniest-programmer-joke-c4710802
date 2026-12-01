import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const destination = process.env.OUTPUT_DIR ?? "/output";
const target = join(destination, "entry.txt");

// One line about the smallest bug with the biggest ego: an off-by-one error
// that is late for standup yet insists it is early for the next one.
const quip =
  "My off-by-one error showed up a minute late to standup, and the meeting had ended an hour ago, so it claims it was early for the next one.";

function sanityCheck(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim() !== text) {
    throw new Error("line must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!/\S/.test(text)) {
    throw new Error("line must contain more than whitespace");
  }
}

async function main(): Promise<void> {
  sanityCheck(quip);
  await mkdir(destination, { recursive: true });
  await writeFile(target, quip, "utf8");
  const roundTrip = await readFile(target, "utf8");
  if (roundTrip !== quip) {
    throw new Error("written file does not match the line");
  }
  console.log(`wrote ${quip.length} characters to ${target}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
