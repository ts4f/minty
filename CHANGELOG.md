# Changelog

## 0.6.0

- New Variant: **Minty Light**, on warm paper (`#F4F1E8`). Pick **Minty** or **Minty Light** with `Preferences: Color Theme`. Each role keeps its hue from Minty, darkened to 4.5:1 or more on the paper; comments sit at 3.6:1.
- Minty Light's integrated terminal swaps black and white, so "white" text is dark and readable, and its bright ANSI colors are darker than the normal ones.
- Minty (dark) is unchanged: `themes/minty-color-theme.json` is byte-identical to 0.5.0.
- The README palette table has a column per Variant, with a color swatch next to each hex, and new full-window screenshots of both Variants in modern UI.
- For maintainers: each Variant owns its derive and ANSI recipes (`deriveDark` / `deriveLight`, `ansiDark` / `ansiLight`), and the colors that were literals in `theme.mjs` are now derive keys.
- For maintainers: `npm run check` also checks `onAccent` on the accents, the popup selection text, and that the README swatches are up to date; `npm run build` fails if a Variant has no `package.json` theme entry with a matching `uiTheme`.
- For maintainers: `npm run build` writes the README swatches to `images/swatches/`, and `npm run tokens` shows both Variants side by side.

## 0.5.0

- Modern UI (`workbench.experimental.modernUI`): a darker shell (`#111111`) behind the islands, so they stand apart from the window frame.
- The title bar and status bar use the shell color too, in classic and modern UI. The status bar's top border is gone.
- Modern UI colors are set from Minty's palette instead of VS Code's defaults: island outlines in `border`, active tabs and activity bar icons in `fgBright` on the faint deep tint, quiet `lineHighlight` hovers, and pill-style editor tabs to match.
- Modern UI no longer draws the eucalyptus active markers (activity bar border, panel tab underline, editor tab top line), and a theme can't bring them back.

## 0.4.0

- Function and method calls are lavender, the same as declarations.
- Type names are plain (annotations, imports, `class Bet`, `new`, `extends`, generic arguments).
- Built-in types in TS/JS (`void`, `boolean`, `string`, `number`) are eucalyptus, like keywords.
- Type parameters stay mauve.
- Component tags in templates (`<app-pony>`) are sand; HTML tags stay lavender. Any hyphenated tag counts, so `mat-icon` and `ng-container` turn sand too.
- The focused row in the code-action (lightbulb) popup is now visible: list hover is lighter, and menus and quick pick have a solid selection.

## 0.3.0

- Function and method calls are now plain; declarations stay lavender.
- Properties and fields are mauve (member access after a dot, class and interface fields).
- Identifiers inside decorator arguments are no longer mauve.
- Removed the "Minty Functions" variant.

## 0.1.0

- First version: Minty dark theme.
