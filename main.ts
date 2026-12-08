// The GPS Has No Idea Where You Are — make.fun one-liner entry.
// The program writes exactly one joke line, spoken by a GPS unit to a
// driver who is completely lost, to /output/entry.txt and validates it
// against the competition gate before writing anything.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Congratulations \u2014 you have now driven past your destination four times. In 100 metres, turn left and let's call this the scenic route.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateGate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Gate failed: entry is ${line.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}.`
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Gate failed: entry is only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Gate failed: entry must be a single line.");
  }
}

function main(): void {
  validateGate(ENTRY_LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // The file on disk is the line plus one trailing newline, so validate
  // the exact bytes that will be judged, not just the bare line.
  const fileContent = ENTRY_LINE + "\n";
  validateGate(fileContent.trimEnd());
  if (fileContent.length > MAX_CHARS) {
    throw new Error(
      `Gate failed: file content is ${fileContent.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}.`
    );
  }
  writeFileSync(outPath, fileContent, "utf8");
  chmodSync(outPath, 0o644);
  console.log(`Wrote ${ENTRY_LINE.length} characters to ${outPath}`);
}

main();
