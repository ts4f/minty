// README swatches: one small SVG color square per variant and palette color.
// Written by `npm run build` to images/swatches/, checked by `npm run check`.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** The palette keys the README palette table shows, in table order. */
export const swatchKeys = ["bg", "shell", "fg", "eucalyptus", "dusty", "lavender", "mauve", "sand", "punct", "comment", "deep", "error", "warning"];

/** Variant slug used in swatch file names: "minty", "minty-light". */
const slug = (variant) => variant.file.replace(/-color-theme\.json$/, "");

const svg = (hex) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14">` +
  `<rect width="14" height="14" rx="2" fill="${hex}" stroke="#808080" stroke-opacity="0.5"/></svg>\n`;

/** Every swatch for the given variants, as { path, content }, path relative to the repo root. */
export function swatches(variants) {
  return variants.flatMap((variant) => {
    const colors = variant.derive(variant.palette);
    return swatchKeys.map((key) => ({
      path: `images/swatches/${slug(variant)}-${key}.svg`,
      content: svg(colors[key]),
    }));
  });
}

export function writeSwatches(variants) {
  for (const { path, content } of swatches(variants)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  }
  console.log("wrote images/swatches/*.svg");
}

/** Returns false and logs each swatch file that is missing or differs from what the build would write. */
export function checkSwatches(variants) {
  let ok = true;
  for (const { path, content } of swatches(variants)) {
    const file = join(root, path);
    if (!existsSync(file)) {
      console.log(`  MISSING ${path}`);
      ok = false;
    } else if (readFileSync(file, "utf8") !== content) {
      console.log(`  STALE   ${path}`);
      ok = false;
    }
  }
  if (!ok) console.log("Run `npm run build` to regenerate the swatches.");
  return ok;
}
