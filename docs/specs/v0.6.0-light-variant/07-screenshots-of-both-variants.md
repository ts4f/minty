# 07: Screenshots of both Variants

**What to build:** a README reader sees a full-window screenshot of each Variant in modern UI, with the same layout in both, before installing. This ticket needs a human: the user captures the two screenshots, then an agent swaps the files and the README lines.

Spec rules: "README" (screenshots).

**Blocked by:** 03 (Add Minty Light), 06 (README and Marketplace text name both Variants).

**Status:** implemented

## User: capture checklist

Take both shots in one sitting, changing only the color theme between them.

At the user's request, the two shots were generated from the theme files (`themes/*.json`) instead of captured, so this checklist was not used.

- [ ] Install the built extension (or run the Extension Development Host) so both **Minty** and **Minty Light** are in the theme picker.
- [ ] Turn on modern UI (`workbench.experimental.modernUI`).
- [ ] Open the same TS file in the editor for both shots.
- [ ] Show the Explorer sidebar.
- [ ] Open the integrated terminal and show ANSI colors in it (for example `git diff`, a test run or `ls --color`).
- [ ] Keep the same window size and layout for both shots; capture the whole VS Code window.
- [ ] Pick **Minty** and save the shot as `minty.png`.
- [ ] Pick **Minty Light** and save the shot as `minty-light.png`.
- [ ] Hand both files to the agent.

## Agent: swap the files

- [x] Add `images/minty.png` and `images/minty-light.png` from the user's captures (generated instead; see above).
- [x] Delete `images/ts.png` and `images/py.png`.
- [x] In the README, the two new images replace the old ones; there is no Python shot.
- [x] No README image link points to a missing file.
- [x] `npm run build` and `npm run check` pass.
