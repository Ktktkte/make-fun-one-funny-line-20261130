import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Output contract: exactly one line of UTF-8 text, 1-200 chars, no
// trailing newline tricks — written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The entry never writes into the script's own directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// The one funny line: setup (printer finally works) + payoff twist
// (it prints its own resignation letter, then jams on the way out).
const FUNNY_LINE =
  "My printer finally worked today — it printed its resignation letter and jammed on the way out.";

function writeEntry(outputDir: string, line: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

writeEntry(outputDir, FUNNY_LINE);
