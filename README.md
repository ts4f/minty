# Minty

A calm, minimal theme for VS Code built around eucalyptus green, in two Variants: **Minty** (dark) and **Minty Light**.

Most code stays in the plain text color (off-white in Minty, dark ink in Minty Light), in the spirit of the JetBrains themes. Color shows up only where it carries meaning: eucalyptus green marks keywords and built-in types, a dustier green marks strings, lavender marks functions (declarations and calls), and mauve marks properties, fields and object keys. Type names stay in the plain text color. The background is charcoal `#1E1E1E` in Minty, a pure grey with no blue tint, and warm paper `#F4F1E8` in Minty Light.

![Minty](images/minty.png)

![Minty Light](images/minty-light.png)

## Palette

| Role | Minty | Minty Light |
|---|---|---|
| Background | ![](images/swatches/minty-bg.svg) #1E1E1E | ![](images/swatches/minty-light-bg.svg) #F4F1E8 |
| Shell: modern UI background around the islands, title bar, status bar | ![](images/swatches/minty-shell.svg) #111111 | ![](images/swatches/minty-light-shell.svg) #DDDAD2 |
| Variables, parameters, type names (classes, interfaces, imports, Angular decorators such as `Component`), JSON and YAML keys | ![](images/swatches/minty-fg.svg) #C4C7C5 | ![](images/swatches/minty-light-fg.svg) #353C38 |
| Keywords, built-in types (`void`, `boolean`, `string`), Markdown headings, UI accents | ![](images/swatches/minty-eucalyptus.svg) #82CBAD | ![](images/swatches/minty-light-eucalyptus.svg) #1A6F50 |
| Strings | ![](images/swatches/minty-dusty.svg) #8DB5A5 | ![](images/swatches/minty-light-dusty.svg) #567365 |
| Function declarations and calls, HTML tags, CSS selectors | ![](images/swatches/minty-lavender.svg) #ADA4D0 | ![](images/swatches/minty-light-lavender.svg) #6E5CB3 |
| Properties, fields, object keys, Python decorators and the `@` of TS decorators, type parameters (`T`) | ![](images/swatches/minty-mauve.svg) #C29BB8 | ![](images/swatches/minty-light-mauve.svg) #945484 |
| Numbers, constants, booleans, Angular component tags in templates | ![](images/swatches/minty-sand.svg) #D7B98E | ![](images/swatches/minty-light-sand.svg) #916324 |
| Punctuation and operators | ![](images/swatches/minty-punct.svg) #8F9391 | ![](images/swatches/minty-light-punct.svg) #666E6A |
| Comments | ![](images/swatches/minty-comment.svg) #7A7E7C | ![](images/swatches/minty-light-comment.svg) #77807C |
| Selection, bracket match, find matches | ![](images/swatches/minty-deep.svg) #5F8575 | ![](images/swatches/minty-light-deep.svg) #50957C |
| Errors | ![](images/swatches/minty-error.svg) #E07A6F | ![](images/swatches/minty-light-error.svg) #C63A2A |
| Warnings | ![](images/swatches/minty-warning.svg) #D9A85B | ![](images/swatches/minty-light-warning.svg) #936315 |

Every text color meets WCAG AA contrast (4.5:1) against the background. Comments sit lower on purpose (about 4:1 in Minty, 3.6:1 in Minty Light).

There is no bold or italic except in Markdown. Unused code fades to 50% opacity in Minty and 55% in Minty Light, and deprecated symbols get a strikethrough.

Tuned for TypeScript/JavaScript (including JSX), Python, JSON, YAML, CSS, HTML and Markdown. Semantic highlighting is on.

## Install

From a packaged `.vsix`:

```sh
npm run package
code --install-extension minty-0.6.0.vsix
```

Then pick **Minty** or **Minty Light** with `Preferences: Color Theme` (Ctrl+K Ctrl+T).

## Develop

All colors live in [`src/palette.mjs`](src/palette.mjs). The theme JSON in `themes/`, one file per Variant, and the README swatches in `images/swatches/` are generated from it.

```sh
npm run build   # checks contrast, then writes one theme JSON per Variant to themes/, plus the swatches
npm run check   # contrast check only
npm run tokens <file>   # each TS semantic token and its color in each Variant, side by side (uses VS Code's TypeScript; MINTY_TS overrides)
```

To see changes live, open this folder in VS Code and press F5. That starts an Extension Development Host with the theme loaded. After `npm run build`, the host picks up the new colors.

`preview/index.html` is the browser palette tuner used to pick the first version's colors. It predates the 0.4.0 and 0.5.0 roles and doesn't match the current theme.

To add a Variant, add an entry to `variants` in `src/palette.mjs` and a matching entry under `contributes.themes` in `package.json`.

## License

MIT
