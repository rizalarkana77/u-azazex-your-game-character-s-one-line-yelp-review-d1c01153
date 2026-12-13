// Your Game Character's One-Line Yelp Review of How You Play.
// The party healer files the review: forty revives, ninety-nine
// hoarded potions saved "for later", and a funeral that arrived
// before later ever did. One star; would not party again, ever.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ I'm the party healer: I revived him 40 times while he " +
  "hoarded 99 potions 'for later' — later never came, but my " +
  "funeral did, and he still has all 99. Would not party again, ever.";

const length = [...review].length;
if (length < 1 || length > 199) {
  throw new Error(`gate: entry.txt must be 1-199 characters, got ${length}`);
}
if (review.trim() !== review || review.includes("\n")) {
  throw new Error("review must be one trimmed line");
}
for (const required of [
  "★☆☆☆☆",
  "party healer",
  "revived him 40 times",
  "hoarded 99 potions",
  "funeral",
  "Would not party again",
]) {
  if (!review.includes(required)) {
    throw new Error(`review must keep its healer logic: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
