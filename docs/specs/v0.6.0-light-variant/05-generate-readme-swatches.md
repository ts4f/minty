# 05: Generate README swatches for each Variant

**What to build:** the build writes a small SVG color square for every color the README palette table shows, for every Variant, so the README can show each color next to its hex. The swatches are generated from the palette module and committed, like the theme JSON. `npm run check` fails when a swatch is missing or stale, so the README never shows an old color.

Spec rules: "Swatches".

**Blocked by:** 01 (Split the generator into per-Variant recipes, Minty unchanged).

**Status:** ready-for-agent

- [ ] `npm run build` writes `images/swatches/<variant>-<palette key>.svg` for each Variant, with `<variant>` being `minty` or `minty-light` (for example `images/swatches/minty-eucalyptus.svg`).
- [ ] Every color the README palette table shows gets a swatch, `bg` and `shell` included.
- [ ] The swatches are committed.
- [ ] `npm run check` fails when a swatch file is missing or differs from what the build would write. Shown once by deleting and by editing one swatch, then restored.
- [ ] If 03 has landed, Minty Light swatches are written too; if not, 03 adds them.
- [ ] `npm run build` and `npm run check` pass.
