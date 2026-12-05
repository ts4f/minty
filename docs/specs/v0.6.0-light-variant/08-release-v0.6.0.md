# 08: Release v0.6.0

**What to build:** the v0.6.0 release that ships Minty Light, following `AGENTS.md`: one branch `v0.6.0-light-variant` and one PR.

Spec rules: "Further Notes" (the release).

**Blocked by:** 01, 02, 03, 04, 05, 06, 07.

**Status:** implemented

- [x] `package.json` version is `0.6.0`.
- [x] `CHANGELOG.md` has a `0.6.0` entry that names Minty Light and the maintainer-facing changes (per-Variant recipes, new checks, swatches, `npm run tokens` for both Variants).
- [x] The README install command uses `minty-0.6.0.vsix`, and the palette table has the two Variant columns with swatches.
- [x] The spec's `Status:` is `implemented`.
- [x] `themes/minty-color-theme.json` is still byte-identical to the v0.5.0 file.
- [x] `npm run build` and `npm run check` pass.
