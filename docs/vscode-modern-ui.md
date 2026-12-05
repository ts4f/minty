# VS Code modern UI: facts for theme authors

What a theme can and can't color in VS Code's modern UI (`workbench.experimental.modernUI`), read from the minified workbench bundle (`/usr/share/code/resources/app/out/vs/workbench/workbench.desktop.main.js` and `.css`).

- **Version:** the facts below were read from VS Code **1.148**. Modern UI is experimental, so check `code --version`. If it's newer, check each fact again before you rely on it.
- **Keys Minty sets:** the "modern UI" section of [`src/theme.mjs`](../src/theme.mjs). This doc doesn't repeat the values.
- **Searching the bundle:** use `grep -aoP '.{0,120}modernUI\.shellBackground.{0,120}'`. `ugrep` with complex regexes fails on these files.

## Default chains

A modern UI key that a theme leaves unset falls back to another color:

- **Shell:** `modernUI.shellBackground` defaults to `titleBar.activeBackground`, and `modernUI.inactiveShellBackground` defaults to `titleBar.inactiveBackground`. A theme that sets only the title bar also colors the shell.
- **Island outlines:** `surface.border` feeds the panel, activity bar (`modernActivityBar.border`) and editor (`editor.border`) island outlines.

## What a theme can't set

- **Activity bar active border:** modern UI drops `activityBar.activeBorder` and marks the active item with a pill (`modernActivityBarItem.active*`).
- **Panel tab underline:** hidden in both editor tab styles.
- **Editor tab top line:** `tab.activeBorderTop` is read only from the user's `workbench.colorCustomizations`, not from theme colors.
- **Connected-style editor tab backgrounds:** also read only from `workbench.colorCustomizations`. A theme's classic `tab.*` colors have no effect on connected-style tabs.

## Editor tab styles

`workbench.experimental.modernUIEditorTabStyle` picks one of two styles:

- **`connected`** (the default): tabs use `editor.background` and `editorGroupHeader.tabsBackground`, not `modernEditorTab.*`.
- **`pill`**: the `modernEditorTab.*` backgrounds apply.
  - The `*ActionBackground` keys sit behind the close button and must be opaque. See [`makeOpaque`](#makeopaque).

## Frosted glass

Settings: `workbench.modernUIFrostedGlass` (on by default) and `workbench.modernUIFrostedGlassOpacity` (50 to 100, default 80).

- **Covers only overlays** (menus, quick input), not islands. It blends what sits behind the overlay, which is mostly island content. The shell shows through only at overlay edges that hang over the gaps between islands.
- **Needs GPU compositing.**
- **Turned off** by `workbench.reduceTransparency` or a high-contrast theme.

## makeOpaque

VS Code flattens a translucent color over an opaque background with `makeOpaque`:

1. Round alpha to 3 decimals.
2. Per channel, compute `bg - a * (bg - c)`.
3. Truncate each channel (not round).

Minty does the same with `opaque` in [`src/color.mjs`](../src/color.mjs). Compute opaque values with it instead of hard-coding hex, so they follow the palette.

## Deprecated keys

- `modernActivityBar.active*` and `modernActivityBar.hover*` are deprecated aliases. Set `modernActivityBarItem.active*` and `modernActivityBarItem.hover*` instead.
