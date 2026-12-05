// Prints each TypeScript semantic token in a file and the color it gets in each Variant,
// side by side. A token whose palette key differs between the Variants is flagged.
// Usage: npm run tokens <file>
//
// Uses VS Code's bundled TypeScript so the tokens match the editor. Set MINTY_TS to a
// typescript package folder to use another copy. Imports resolve through the nearest
// tsconfig.json.

import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { variants } from "../src/palette.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// npm runs scripts from the package root; INIT_CWD is where the command was typed.
const cwd = process.env.INIT_CWD ?? process.cwd();
const tsPath = resolve(cwd, process.env.MINTY_TS || "/usr/share/code/resources/app/extensions/node_modules/typescript");

const arg = process.argv[2];
if (!arg) {
  console.error("Usage: npm run tokens <file>");
  process.exit(1);
}
const file = resolve(cwd, arg);
if (!existsSync(file)) {
  console.error(`No such file: ${file}`);
  process.exit(1);
}

if (!existsSync(join(tsPath, "package.json"))) {
  console.error(`TypeScript not found at ${tsPath}.`);
  console.error("Set MINTY_TS to a typescript package folder, e.g. <VS Code>/resources/app/extensions/node_modules/typescript.");
  process.exit(1);
}
const ts = createRequire(import.meta.url)(tsPath);

// Compiler options and root files from the nearest tsconfig.json (its "extends" is followed,
// "references" are not). The roots bring in declarations no import reaches, such as a global
// .d.ts. allowJs stays on so a .js file is inspected even when the tsconfig leaves JS out.
const configPath = ts.findConfigFile(dirname(file), ts.sys.fileExists);
let options = { experimentalDecorators: true };
let roots = [file];
if (configPath) {
  const { config, error } = ts.readConfigFile(configPath, ts.sys.readFile);
  if (error) {
    console.error(ts.flattenDiagnosticMessageText(error.messageText, "\n"));
    process.exit(1);
  }
  const parsed = ts.parseJsonConfigFileContent(config, ts.sys, dirname(configPath));
  for (const d of parsed.errors) console.error(`${configPath}: ${ts.flattenDiagnosticMessageText(d.messageText, "\n")}`);
  options = parsed.options;
  roots = parsed.fileNames.map((f) => resolve(f));
  if (!roots.includes(file)) roots.push(file);
}
options = { ...options, allowJs: true };

// Read through ts.sys like the language service does: it drops a BOM, so span offsets line up.
const src = ts.sys.readFile(file);
const service = ts.createLanguageService({
  getScriptFileNames: () => roots,
  getScriptVersion: () => "1",
  getScriptSnapshot: (f) => (ts.sys.fileExists(f) ? ts.ScriptSnapshot.fromString(ts.sys.readFile(f)) : undefined),
  getCurrentDirectory: () => dirname(file),
  getCompilationSettings: () => options,
  getDefaultLibFileName: (o) => ts.getDefaultLibFilePath(o),
  fileExists: ts.sys.fileExists,
  readFile: ts.sys.readFile,
  directoryExists: ts.sys.directoryExists,
  getDirectories: ts.sys.getDirectories,
  realpath: ts.sys.realpath,
});

// The "2020" format encodes (typeIndex + 1) << 8 | modifierBits, in the order VS Code's
// TypeScript extension decodes them.
const types = ["class", "enum", "interface", "namespace", "typeParameter", "type", "parameter", "variable", "enumMember", "property", "function", "method"];
const modifiers = ["declaration", "static", "async", "readonly", "defaultLibrary", "local"];

// VS Code's selector score (tokenClassificationRegistry.ts parseTokenSelector): the type must
// match (100; "*" gives 0), every selector modifier must be on the token (+100 each). The
// highest score wins and a tie goes to the later rule (colorThemeData.ts getTokenStyle).
// None of TypeScript's token types has a super type, so the type hierarchy is just the type.
// Minty has no ":language" selectors, so those are not handled.
// Each Variant's semanticTokenColors, read from its generated theme (run npm run build first).
const themes = variants.map((variant) => {
  const theme = JSON.parse(readFileSync(join(root, "themes", variant.file), "utf8"));
  const rules = Object.entries(theme.semanticTokenColors).map(([selector, style]) => {
    const [type, ...mods] = selector.split(".");
    return { selector, type, mods, foreground: typeof style === "string" ? style : style.foreground };
  });
  return { variant, rules };
});

function resolveColor(rules, type, mods) {
  let best;
  let bestScore = -1;
  for (const rule of rules) {
    if (!rule.foreground) continue;
    if (rule.type !== "*" && rule.type !== type) continue;
    if (!rule.mods.every((m) => mods.includes(m))) continue;
    const score = (rule.type === "*" ? 0 : 100) + rule.mods.length * 100;
    if (score >= bestScore) [best, bestScore] = [rule, score];
  }
  return best;
}

const paletteKey = (palette, hex) =>
  Object.keys(palette).find((k) => palette[k].toUpperCase() === hex.toUpperCase()) ?? "?";

const { spans } = service.getEncodedSemanticClassifications(file, { start: 0, length: src.length }, "2020");
const rows = [];
for (let i = 0; i < spans.length; i += 3) {
  const [start, length, code] = spans.slice(i, i + 3);
  const type = types[(code >> 8) - 1] ?? `unknown(${code >> 8})`;
  const mods = modifiers.filter((_, bit) => code & (1 << bit));
  const resolved = types.includes(type)
    ? themes.map(({ variant, rules }) => {
        const rule = resolveColor(rules, type, mods);
        return rule && { selector: rule.selector, key: paletteKey(variant.palette, rule.foreground), hex: rule.foreground };
      })
    : [];
  const cells = [`line ${src.slice(0, start).split("\n").length}`, src.substr(start, length), [type, ...mods].join(".")];
  if (resolved.length && resolved.every(Boolean)) {
    const keys = [...new Set(resolved.map((r) => r.key))];
    const selectors = [...new Set(resolved.map((r) => r.selector))];
    cells.push(selectors.join(" | "), keys.join(" | "), ...resolved.map((r) => r.hex));
    if (keys.length > 1) cells.push("<- palette key differs");
  } else {
    // Without a semanticTokenColors rule, VS Code colors the token from tokenColors via its
    // default semantic-token-to-scope map, which this script does not resolve.
    cells.push("(no semantic rule: scope fallback)");
  }
  rows.push(cells);
}

console.log(`TypeScript ${ts.version} (${tsPath}), tsconfig: ${configPath ?? "none"}`);
console.log(`Columns: line, text, token, selector, palette key, then the hex in ${variants.map((v) => `${v.name} (themes/${v.file})`).join(", ")}`);
const header = ["", "", "", "selector", "key", ...variants.map((v) => v.name)];
const widths = [header, ...rows].reduce((w, row) => row.map((cell, i) => Math.max(w[i] ?? 0, cell.length)), []);
for (const row of [header, ...rows]) console.log(row.map((cell, i) => cell.padEnd(widths[i] ?? 0)).join("  ").trimEnd());
