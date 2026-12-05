// Checks every syntax color against the editor background, and text drawn on
// accents and popup selections against its own background.
// Usage: npm run check   (also runs as part of npm run build)
// npm run check also fails when a README swatch is missing or stale.

import { fileURLToPath } from "node:url";
import { contrast } from "../src/color.mjs";
import { colors, contrastPairs, contrastTargets, variants } from "../src/palette.mjs";
import { checkSwatches } from "../src/swatches.mjs";

export function checkContrast(variant) {
  const p = variant.palette;
  let ok = true;
  // Logs one contrast check and records a failure; label describes the pair.
  const check = (fg, bg, target, label) => {
    const ratio = contrast(fg, bg);
    const pass = ratio >= target;
    if (!pass) ok = false;
    console.log(`  ${pass ? "ok  " : "LOW "} ${label}  ${ratio.toFixed(2)}  (target ${target})`);
  };
  console.log(`\n${variant.name}  (background ${p.bg})`);
  for (const [key, target] of Object.entries(contrastTargets)) {
    check(p[key], p.bg, target, `${key.padEnd(11)} ${p[key]}`);
  }
  const c = colors(variant);
  for (const [fg, bg, target] of contrastPairs) {
    check(c[fg], c[bg], target, `${fg} on ${bg}  ${c[fg]} on ${c[bg]}`);
  }
  return ok;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const results = variants.map(checkContrast);
  if (!checkSwatches(variants)) results.push(false);
  if (results.includes(false)) process.exit(1);
}
