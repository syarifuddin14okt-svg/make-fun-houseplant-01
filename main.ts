// houseplant-01 — make.fun entry for
// "Your Houseplant's One-Line Review of You"
// (u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277).
//
// Writes the houseplant's one-line performance review of its
// caretaker to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No network, no model call, no randomness: the same line every run.
//
// Revision note: kept the plant's voice first — watering like a
// deadline, recovery photographed as proof of a nurturing era.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 199;

const LINE =
  "Performance review: waters me like a deadline, only when I am visibly dying, then photographs my recovery as proof of his nurturing era. Needs improvement.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function validate(text: string): void {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = LINE.trim();
  validate(text);
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
