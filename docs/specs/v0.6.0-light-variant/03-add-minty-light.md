# 03: Add Minty Light

**What to build:** the second Variant, **Minty Light**, in the same extension. A user picks it in `Preferences: Color Theme` and gets Minty's roles and hues on warm paper `#F4F1E8`: the editor, classic and modern UI, and the integrated terminal. In modern UI the islands stand off a shell one step darker than the chrome. In the terminal, black and white swap roles and bright accents mix toward black.

Spec rules: "One extension, two variants", "Minty Light base palette", "`deriveLight`", "`ansiLight`", "`deepAlpha`" (Minty Light 0.50), "`type` per variant" (the new `package.json` entry).

**Blocked by:** 01 (Split the generator into per-Variant recipes, Minty unchanged).

**Status:** implemented

- [x] `variants` has a second entry after Minty: name `Minty Light`, file `minty-light-color-theme.json`, the same `roles` as Minty, `type: "light"`, `deepAlpha: 0.50`, recipes `deriveLight` and `ansiLight`.
- [x] The Minty Light base palette has the hex values in the spec's table, with no hex changed.
- [x] `deriveLight` and `ansiLight` use the recipes in the spec's tables, written as `mix()` on the Variant's palette, and produce the hex values listed there.
- [x] `package.json` `contributes.themes` has a `Minty Light` entry with `uiTheme: "vs"` and path `./themes/minty-light-color-theme.json`. Minty's entry is unchanged.
- [x] `themes/minty-light-color-theme.json` is generated and committed. A throwaway script or a manual check confirms: the base palette, `deriveLight` on the same theme keys as in Minty, `ansiLight` in `terminal.ansi*`, the `deep` overlays scaled by 0.50 (selection 0.19, faint tint 0.11, find match 0.275), and `type: "light"`. No permanent test is added.
- [x] `themes/minty-color-theme.json` is still byte-identical.
- [x] If 02 has landed, Minty Light passes the `onAccent` (5.86 / 4.98 / 4.98) and `popupSelectionFg` (10.26) checks and the `uiTheme` pairing check. (02 had not landed on the integration branch when this was built.)
- [x] If 05 has landed: the Minty Light swatches are regenerated and committed, and `npm run check` passes. (05 had not landed on the integration branch when this was built.)
- [x] `npm run build` and `npm run check` pass.
