// The Friday Afternoon Alibi: writes the winning machine-voice excuse
// recorded in PREP_NOTES.md verbatim to /output/entry.txt in a single
// line, with robust path handling and length safety.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Friday 4:47pm: I rotated the credentials to celebrate the weekend. Every service is now locked out, and so am I. See you Monday.";

if (line.length > 160) {
  throw new Error(`Line exceeds 160 characters: ${line.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
