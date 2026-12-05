# 08: Release v0.6.0

**What to build:** the v0.6.0 release that ships Minty Light, following `AGENTS.md`: one branch `v0.6.0-light-variant` and one PR.

Spec rules: "Further Notes" (the release).

**Blocked by:** 01, 02, 03, 04, 05, 06, 07.

**Status:** ready-for-agent

- [ ] `package.json` version is `0.6.0`.
- [ ] `CHANGELOG.md` has a `0.6.0` entry that names Minty Light and the maintainer-facing changes (per-Variant recipes, new checks, swatches, `npm run tokens` for both Variants).
- [ ] The README install command uses `minty-0.6.0.vsix`, and the palette table has the two Variant columns with swatches.
- [ ] The spec's `Status:` is `implemented`.
- [ ] `themes/minty-color-theme.json` is still byte-identical to the v0.5.0 file.
- [ ] `npm run build` and `npm run check` pass.
