// One Image Prompt That Always Works entry: writes a two-line text to
// /output/entry.txt — a reusable image prompt plus the concrete visual
// detail it forces. Whole text stays under the 140-character gate.
// Local run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const prompt =
  'Any subject, mid-use by a window, plain wall behind, one worn detail in sharp focus, no text';
const forcedDetail = 'a chipped enamel mug, still steaming';

const entry = prompt + '\n' + forcedDetail;
if (entry.length > 140) throw new Error(`entry is ${entry.length} characters, over the 140 gate`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n', 'utf8');
console.log(`wrote ${entry.length}-character entry to ${join(out, 'entry.txt')}`);
