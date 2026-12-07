import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Somewhere in this repo a function named temp_fix_2019 is now load-bearing, and nobody dares rename it.";

// The gate only accepts 1–180 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
