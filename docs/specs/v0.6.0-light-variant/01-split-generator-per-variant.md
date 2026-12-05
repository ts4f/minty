# 01: Split the generator into per-Variant recipes, Minty unchanged

**What to build:** the prefactor that lets one theme module serve two Variants. Each `variants` entry names its own derive and ANSI recipes, its `type` and its `deepAlpha`. Minty gets `deriveDark` and `ansiDark`, which keep today's recipes. The literal colors in the theme module become derive keys that each recipe sets. Every `deep` overlay is scaled by the Variant's `deepAlpha`. The theme JSON writes the Variant's `type`. Minty looks exactly as it does today.

Spec rules: "Each variant owns its recipes", "Literals leave the theme module and become derive keys", "`deepAlpha`", "`type` per variant" (the JSON `type` part).

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] `derive()` and `ansi()` are replaced by `deriveDark` and `ansiDark`; the Minty `variants` entry names them, with `type: "dark"` and `deepAlpha: 1.0`.
- [ ] The theme module reads `popupSelection`, `popupSelectionFg`, `listHover`, `widgetShadow`, `scrollShadow`, `buttonHover` and `unnecessaryOpacity` from the derive recipe, on the theme keys the spec lists. `deriveDark` sets them to today's literals.
- [ ] Only `transparent` (`#00000000`) stays a literal in the theme module.
- [ ] Every `alpha(c.deep, x)` becomes `alpha(c.deep, x * deepAlpha)`, including the tint the modern UI opaque action color is computed from.
- [ ] The theme JSON's `type` comes from the Variant, not a hard-coded `"dark"`.
- [ ] After `npm run build`, `themes/minty-color-theme.json` is byte-identical to before: `git diff` shows no change.
- [ ] `npm run build` and `npm run check` pass.
