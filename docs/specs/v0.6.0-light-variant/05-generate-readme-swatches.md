# 05: Generate README swatches for each Variant

**What to build:** the build writes a small SVG color square for every color the README palette table shows, for every Variant, so the README can show each color next to its hex. The swatches are generated from the palette module and committed, like the theme JSON. `npm run check` fails when a swatch is missing or stale, so the README never shows an old color.

Spec rules: "Swatches".

**Blocked by:** 01 (Split the generator into per-Variant recipes, Minty unchanged).

**Status:** implemented

- [x] `npm run build` writes `images/swatches/<variant>-<palette key>.svg` for each Variant, with `<variant>` being `minty` or `minty-light` (for example `images/swatches/minty-eucalyptus.svg`).
- [x] Every color the README palette table shows gets a swatch, `bg` and `shell` included.
- [x] The swatches are committed.
- [x] `npm run check` fails when a swatch file is missing or differs from what the build would write. Shown once by deleting and by editing one swatch, then restored.
- [x] If 03 has landed, Minty Light swatches are written too; if not, 03 adds them. (03 had not landed: only Minty swatches are written; the build writes Minty Light swatches once its Variant exists.)
- [x] `npm run build` and `npm run check` pass.
