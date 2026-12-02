# Changelog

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
