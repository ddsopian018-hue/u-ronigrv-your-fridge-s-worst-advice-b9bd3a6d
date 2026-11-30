// Your Fridge's Worst Advice — one line of terrible advice from a smart home
// device to its owner. Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No dependencies, no network, no hard-coded paths.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your smart mirror says leave the spinach in your teeth — a little green makes a smile look expensive.";

// The gate accepts 1–280 characters; stay well inside it and fail loudly
// rather than ever shipping an invalid entry. The single-line check matters
// most: a stray newline would split the entry into two lines and fail the
// one-liner gate even though the character count looks fine.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error(`entry line is ${LINE.length} chars, outside 1–140`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
