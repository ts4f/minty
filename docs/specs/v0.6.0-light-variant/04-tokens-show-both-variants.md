# 04: `npm run tokens` shows both Variants

**What to build:** a maintainer runs `npm run tokens <file>` and sees, for each semantic token, its role, the Minty hex and the Minty Light hex side by side. Any token whose palette key differs between the Variants is flagged. Today the command shows only the first Variant.

Spec rules: "`npm run tokens`".

**Blocked by:** 03 (Add Minty Light).

**Status:** ready-for-agent

- [ ] `npm run tokens <file>` prints role, Minty hex and Minty Light hex for each token.
- [ ] A token whose palette key differs between the Variants is flagged. With the same `roles` in both, nothing is flagged; shown once by temporarily changing one role in one Variant, then restored.
- [ ] Shown on a sample TS file.
- [ ] `npm run build` and `npm run check` pass.
