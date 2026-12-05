// Checks every syntax color against the editor background, and text drawn on
// accents and popup selections against its own background.
// Usage: npm run check   (also runs as part of npm run build)
// npm run check also fails when a README swatch is missing or stale.

import { fileURLToPath } from "node:url";
import { contrast } from "../src/color.mjs";
import { contrastPairs, contrastTargets, variants } from "../src/palette.mjs";
import { checkSwatches } from "../src/swatches.mjs";

export function checkContrast(variant) {
  const p = variant.palette;
  let ok = true;
  console.log(`\n${variant.name}  (background ${p.bg})`);
  for (const [key, target] of Object.entries(contrastTargets)) {
    const ratio = contrast(p[key], p.bg);
    const pass = ratio >= target;
    if (!pass) ok = false;
    console.log(`  ${pass ? "ok  " : "LOW "} ${key.padEnd(11)} ${p[key]}  ${ratio.toFixed(2)}  (target ${target})`);
  }
  const c = variant.derive(p);
  for (const [fg, bg, target] of contrastPairs) {
    const ratio = contrast(c[fg], c[bg]);
    const pass = ratio >= target;
    if (!pass) ok = false;
    console.log(`  ${pass ? "ok  " : "LOW "} ${fg} on ${bg}  ${c[fg]} on ${c[bg]}  ${ratio.toFixed(2)}  (target ${target})`);
  }
  return ok;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const results = variants.map(checkContrast);
  if (!checkSwatches(variants)) results.push(false);
  if (results.includes(false)) process.exit(1);
}
