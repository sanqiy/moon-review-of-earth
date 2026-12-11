// One Line: The Moon's Review of Earth
// Writes a single original line, in the voice of the Moon reviewing Earth,
// to /output/entry.txt and prints it to stdout.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and one line only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Four billion years pulling your tides, and all I get is a flag, some footprints, and a species that photographs me but never says hello.";

const outPath = "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(LINE);
