// The Secret Life of Leftover Pizza — one sentence in the voice of a
// leftover slice waiting to be eaten. Writes it to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets that).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've been in this box three days, and I've decided: if the door opens once more and it's just someone looking for the milk, I'm unionizing with the pickles.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Refuse to write anything that would fail it.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-160`);
}
if (LINE.trim() === "" || LINE.includes("\n") || LINE !== LINE.trim()) {
  throw new Error("entry must be a single line with no leading/trailing space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
