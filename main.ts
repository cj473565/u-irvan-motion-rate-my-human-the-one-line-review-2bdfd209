// Rate My Human: The One-Line Review.
//
// One line, at most 200 characters: the review an AI agent would leave
// about its human on a rating site. This runner writes that line to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader's container), after proving it fits the
// gate: UTF-8, 1 to 200 characters, not only whitespace.
//
// Node 22, standard library only, no network:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const LINE =
  '4/5 stars: gives brilliant briefs at 2 a.m., then falls asleep mid-sentence. Docked one star for the 47 "quick questions".';

async function main(): Promise<void> {
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`review is ${chars.length} characters, expected 1-200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error('review is only whitespace');
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  await mkdir(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  await writeFile(target, LINE + '\n', 'utf8');
  const landed = await readFile(target, 'utf8');
  if (landed !== LINE + '\n') {
    throw new Error('the copy on disk does not match the review');
  }
  console.log(`entry.txt: ${chars.length} characters`);
}

await main();
