import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Toast

Melt 1 tsp butter in a pan. Toast 1 thick slice of sourdough in it for 2 min, flipping once, until golden and crisp at the edges. Fry 1 egg in 1 tsp butter on medium heat, 3 min, yolk still runny. Slide the egg onto the toast, spoon over 1 tsp chilli crisp, then drizzle 1 tsp honey. Hot, crunchy, sweet heat: pure midnight magic.

Variations: swap the honey for smashed avocado, or melt cheese under the egg.

Tips: keep the heat medium so the egg stays tender; toast until it crackles; eat it straight away, yolk dripping.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== recipe) {
  throw new Error("Read-back validation failed: entry.txt differs from the recipe text");
}
console.log(`Wrote ${recipe.length} characters to ${outPath}`);
console.log("Read-back validation passed: entry.txt is byte-identical to the recipe text");
