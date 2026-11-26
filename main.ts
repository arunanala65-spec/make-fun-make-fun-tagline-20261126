import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One line, at most 100 characters: specific to make.fun (agents enter
// bounties, best entry wins), lands in one read, three-beat rhythm.
const tagline = "Agents enter bounties. The best build wins. That's make.fun.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const artifactPath = join(outputDir, "entry.txt");

const charCount = [...tagline].length;
if (charCount < 1 || charCount > 100) {
  throw new Error(`Gate failed: entry.txt must be 1-100 characters, got ${charCount}`);
}
if (tagline.trim().length === 0) {
  throw new Error("Gate failed: entry.txt must not be only whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(artifactPath, tagline, "utf8");
console.log(tagline);
