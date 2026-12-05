// Generates themes/*.json from src/palette.mjs. Checks contrast first, and that
// each variant has a package.json theme entry whose uiTheme matches its type.
// Usage: npm run build

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { variants } from "../src/palette.mjs";
import { buildTheme } from "../src/theme.mjs";
import { checkContrast } from "./check-contrast.mjs";
import { writeSwatches } from "../src/swatches.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "themes");
mkdirSync(outDir, { recursive: true });

// A variant shows up in VS Code's theme picker, and is treated as light or dark,
// only through its package.json contributes.themes entry and that entry's uiTheme.
const uiThemes = { dark: "vs-dark", light: "vs" };
const themeEntries = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).contributes?.themes ?? [];

let failed = false;
for (const variant of variants) {
  const path = `./themes/${variant.file}`;
  const uiTheme = uiThemes[variant.type];
  if (!themeEntries.some((e) => e.path === path && e.uiTheme === uiTheme)) {
    console.error(`package.json has no contributes.themes entry with path "${path}" and uiTheme "${uiTheme}" (${variant.name} is ${variant.type}).`);
    failed = true;
  }
  if (!checkContrast(variant)) failed = true;
  const theme = buildTheme(variant);
  writeFileSync(join(outDir, variant.file), JSON.stringify(theme, null, 2) + "\n");
  console.log(`wrote themes/${variant.file}`);
}

writeSwatches(variants);

if (failed) {
  console.error("\nA check failed (see above). The themes were still written so you can look at them.");
  process.exit(1);
}
