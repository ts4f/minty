# 06: README and Marketplace text name both Variants

**What to build:** a README reader and a Marketplace visitor learn that Minty comes in two Variants and how to pick one. The README compares Minty and Minty Light role by role in one table, with a swatch next to each hex. The extension's description and keywords mention the light Variant.

Spec rules: "README" (intro, palette, contrast line, install, develop), "`package.json` metadata".

**Blocked by:** 03 (Add Minty Light), 05 (Generate README swatches for each Variant).

**Status:** ready-for-agent

- [ ] The intro reads: "A calm, minimal theme for VS Code built around eucalyptus green, in two variants: **Minty** (dark) and **Minty Light**." The background sentence names charcoal `#1E1E1E` and warm paper `#F4F1E8`.
- [ ] The palette is one table, `Role | Minty | Minty Light`. Each cell is a swatch image followed by the hex (for example `![](images/swatches/minty-eucalyptus.svg) #82CBAD`), with no color names. Every row has swatches, background and shell included.
- [ ] The contrast line reads: "Comments sit lower on purpose (about 4:1 in Minty, 3.6:1 in Minty Light)."
- [ ] Install reads: "Then pick **Minty** or **Minty Light** with `Preferences: Color Theme`". The `.vsix` command stays one line.
- [ ] Develop says `npm run build` writes one theme JSON per Variant, plus the swatches. The "To add a variant" line stays.
- [ ] `package.json` `description` is "A calm, minimal theme for VS Code built around eucalyptus green, in two variants: Minty (dark) and Minty Light."; `keywords` gains `"light"`; `galleryBanner` stays dark (`#1E1E1E`).
- [ ] The screenshots are left as they are; 07 replaces them.
- [ ] Every swatch the table links to exists.
- [ ] `npm run build` and `npm run check` pass.
