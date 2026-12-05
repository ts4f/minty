# 02: Check onAccent, popup selection and the uiTheme pairing

**What to build:** guards that stop a palette change from making buttons, badges or menus unreadable, and stop a Variant from shipping without a theme picker entry. `npm run check` checks text on accent backgrounds and the popup selection for every Variant. `npm run build` fails when a Variant has no `package.json` theme entry whose `uiTheme` matches its `type`. With only Minty in place, every check passes.

Spec rules: "Contrast" (the two new pair checks), "`type` per variant" (the build check on `contributes.themes`).

**Blocked by:** 01 (Split the generator into per-Variant recipes, Minty unchanged).

**Status:** ready-for-agent

- [ ] `npm run check` checks `onAccent` on `eucalyptus`, `error` and `warning` at 4.5:1 for every Variant. Minty passes at 9.41 / 6.09 / 8.23.
- [ ] `npm run check` checks `popupSelectionFg` on `popupSelection` at 4.5:1 for every Variant. Minty passes at 5.71.
- [ ] The existing `contrastTargets` floors are unchanged.
- [ ] `npm run build` fails when a Variant has no `contributes.themes` entry for its file with the matching `uiTheme` (`dark` → `vs-dark`, `light` → `vs`). Shown once by temporarily removing or changing the Minty entry, then restored.
- [ ] `themes/minty-color-theme.json` is still byte-identical.
- [ ] `npm run build` and `npm run check` pass.
