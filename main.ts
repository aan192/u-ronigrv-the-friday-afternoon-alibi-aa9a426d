import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function getAlibiLine(): string {
  return "Friday 4:47pm: I rotated the credentials to celebrate the weekend. Every service is now locked out, and so am I. See you Monday.";
}

const line = getAlibiLine();

if (line.length > 160) {
  throw new Error(`Line exceeds 160 characters: ${line.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
