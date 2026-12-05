// The Worst Excuse for Replying k to a Three-Paragraph Message — the
// funniest one-line excuse for that reply.
// The program writes the excuse to /output/entry.txt.
// The gate wants 1-280 characters of UTF-8 text, not only white space. The
// judge brief wants one line only, up to 280 characters: absurd, dramatic
// or painfully honest, landing like a punchline. Specific, vivid excuses
// beat generic ones.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const excuse = "My phone autocorrected three paragraphs of your feelings into a single letter, and honestly, k was the most emotionally available I have ever been.";

function countChars(text: string): number {
  return [...text].length;
}

// An excuse for replying "k": specific, vivid, and honest about the sender.
function isExcuse(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 280) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  // One line: no newline.
  if (/\n/.test(text)) return false;
  // On subject: the three paragraphs, the single letter k, and the excuse.
  if (!/three paragraphs/i.test(text)) return false;
  if (!/single letter/i.test(text)) return false;
  if (!/\bk\b/.test(text)) return false;
  // The punchline: the excuse turns into a confession about the sender.
  if (!/most emotionally available I have ever been\./.test(text)) return false;
  // The excuse names the device that did it: the phone, not the sender.
  if (!/phone/i.test(text)) return false;
  return true;
}

function main(): void {
  if (!isExcuse(excuse)) {
    throw new Error(
      `excuse must be one line of 1-280 characters, got ${countChars(excuse)} chars: ${JSON.stringify(excuse)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, excuse, { encoding: "utf8", mode: 0o644 });
}

main();
