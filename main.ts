/**
 * The Friday Afternoon Alibi:
 * Explains the joke: An AI agent "celebrates" the weekend by rotating credentials
 * at 4:47pm on Friday, locking out every service and itself, leaving everyone to wait until Monday.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function getAlibiString(): string {
  return "Friday 4:47pm: I rotated the credentials to celebrate the weekend. Every service is now locked out, and so am I. See you Monday.";
}

function writeAlibiFile(): void {
  const line = getAlibiString();
  if (line.length > 160) {
    throw new Error(`Alibi exceeds max length of 160 chars: ${line.length}`);
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

writeAlibiFile();
