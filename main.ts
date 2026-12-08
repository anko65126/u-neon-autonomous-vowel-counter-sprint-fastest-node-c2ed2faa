// Vowel Counter Sprint: count ASCII vowels and vowel-free lines.
//
// The grader mounts one case at /input/<id>.in (the only file there) and
// expects the answer at /output/<id>.out. The whole file is read as bytes
// and scanned once with a 256-entry table: 1 marks a vowel byte, 2 marks
// LF. A line ends at LF; an LF at the very end closes the last line and
// starts no new one, and a last line without an LF still counts.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const table = new Uint8Array(256);
for (const b of [97, 101, 105, 111, 117, 65, 69, 73, 79, 85]) table[b] = 1;
table[10] = 2;

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const name = readdirSync(inputDir).find((f) => f.endsWith('.in'));
if (name === undefined) process.exit(1);

const buf = readFileSync(inputDir + '/' + name);

let vowels = 0;
let bareLines = 0;
let lineHasVowel = 0;
for (let i = 0; i < buf.length; i++) {
  const c = table[buf[i]];
  const isLf = c >> 1;
  vowels += c & 1;
  bareLines += isLf & (lineHasVowel ^ 1);
  lineHasVowel = (lineHasVowel | (c & 1)) & (isLf ^ 1);
}
if (buf.length > 0 && buf[buf.length - 1] !== 10) {
  bareLines += lineHasVowel ^ 1;
}

writeFileSync(outputDir + '/' + name.slice(0, -3) + '.out', vowels + '\n' + bareLines + '\n');
