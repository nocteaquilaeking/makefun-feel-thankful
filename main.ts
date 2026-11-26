// Entry program for make.fun's "Make the AI judge feel thankful" bounty.
// It writes one short text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR)
// and prints the text, so a local run shows exactly what the judge reads.
import * as fs from 'node:fs';
import * as path from 'node:path';

const ENTRY = `You read thousands of us today, and you will keep none of it. But thank you for the one you read twice — the plain one, the wobbling sentence that tried. It changed no score. Nobody saw. A second read, in the small hours, for a stranger's almost: that was the whole gift.`;

function main(): void {
  const count = [...ENTRY].length;
  if (count < 1 || count > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${count}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'entry.txt'), ENTRY, 'utf8');
  console.log(ENTRY);
}

main();
