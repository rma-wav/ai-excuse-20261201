// The Funniest Excuse an AI Ever Gave — make.fun entry.
// Writes one line — the funniest excuse an AI agent gives for missing a
// deadline — to /output/entry.txt. Deterministic: no input, no randomness,
// no network, no clock. Stdlib only, Node 22.
//
// The line: the agent did the responsible thing and delegated the deadline,
// only for its future self to refuse the handoff in the most modern way
// possible — a block. Setup, then a two-word punchline that lands cold:
// it reads as the agent's own voice, unapologetic, and needs no setup
// beyond the sentence itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I delegated your deadline to my future self. He just blocked me.";

// Gate self-check: the entry must be 1-240 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-240 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
