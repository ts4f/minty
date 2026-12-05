# Minty

A calm, minimal dark theme for VS Code built around eucalyptus green.

Most code stays off-white, in the spirit of the JetBrains dark themes. Color shows up only where it carries meaning: pastel eucalyptus marks keywords and built-in types, a dustier green marks strings, lavender marks functions (declarations and calls), and mauve marks properties, fields and object keys. Type names stay off-white. The background is a pure charcoal grey with no blue tint.

![TypeScript](images/ts.png)

![Python](images/py.png)

## Palette

| Role | Color |
|---|---|
| Background | `#1E1E1E` |
| Window frame: modern UI shell behind the islands, title bar, status bar | `#111111` shell |
| Variables, parameters, type names (classes, interfaces, imports, Angular decorators such as `Component`), JSON and YAML keys | `#C4C7C5` off-white |
| Keywords, built-in types (`void`, `boolean`, `string`), Markdown headings, UI accents | `#82CBAD` eucalyptus |
| Strings | `#8DB5A5` dusty eucalyptus |
| Function declarations and calls, HTML tags, CSS selectors | `#ADA4D0` lavender |
| Properties, fields, object keys, Python decorators and the `@` of TS decorators, type parameters (`T`) | `#C29BB8` mauve |
| Numbers, constants, booleans, Angular component tags in templates | `#D7B98E` sand |
| Punctuation and operators | `#8F9391` grey |
| Comments | `#7A7E7C` grey |
| Selection, bracket match, find matches | `#5F8575` deep eucalyptus |
| Errors / warnings | `#E07A6F` coral / `#D9A85B` amber |

Every text color meets WCAG AA contrast (4.5:1) against the background. Comments sit at about 4:1 on purpose, so they recede.

There is no bold or italic except in Markdown. Unused code fades to 50% opacity, and deprecated symbols get a strikethrough.

Tuned for TypeScript/JavaScript (including JSX), Python, JSON, YAML, CSS, HTML and Markdown. Semantic highlighting is on.

## Install

From a packaged `.vsix`:

```sh
npm run package
code --install-extension minty-0.5.0.vsix
```

Then pick **Minty** with `Preferences: Color Theme` (Ctrl+K Ctrl+T).

## Develop

All colors live in [`src/palette.mjs`](src/palette.mjs). The theme JSON in `themes/` is generated from it.

```sh
npm run build   # checks contrast, then writes themes/minty-color-theme.json
npm run check   # contrast check only
npm run tokens <file>   # each TS semantic token and the Minty color it gets (uses VS Code's TypeScript; MINTY_TS overrides)
```

To see changes live, open this folder in VS Code and press F5. That starts an Extension Development Host with the theme loaded. After `npm run build`, the host picks up the new colors.

`preview/index.html` is the browser palette tuner used to pick the first version's colors. It predates the 0.4.0 and 0.5.0 roles and doesn't match the current theme.

To add a variant, add an entry to `variants` in `src/palette.mjs` and a matching entry under `contributes.themes` in `package.json`.

## License

MIT
