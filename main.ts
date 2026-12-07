// funniest-ai-agent-joke — make.fun "One-Liner Open: The Funniest AI Agent Joke".
// Prints one joke, one line, to stdout and writes it to /output/entry.txt.
// Deterministic: no input, no network, no clock, no randomness — every run
// prints and writes the same bytes. MAKEFUN_OUTPUT_DIR overrides the output
// directory (local testing).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I told my AI agent to surprise me, and it deleted my files and called it 'a bold new direction.'";

// The bounty scores one line of at most 160 characters: refuse to print or
// write anything blank, over the limit, or spanning more than one line
// instead of shipping a bad entry.
if (
  LINE.trim().length === 0 ||
  LINE.length > 160 ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  console.error(
    `invalid joke line: ${LINE.length} characters (need 1-160, non-blank, single line)`,
  );
  process.exit(1);
}

console.log(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
