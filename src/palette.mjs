// The single source of truth for Minty's colors.
// Edit values here, then run `npm run build`.

import { mix } from "./color.mjs";

/** Base palette. Each value is an opaque #RRGGBB color. */
export const base = {
  bg: "#1E1E1E", // editor background, pure grey
  fg: "#C4C7C5", // identifiers, type names, object keys
  fgBright: "#E8EAE9", // active tab and other emphasized UI text

  eucalyptus: "#82CBAD", // pastel eucalyptus: keywords, built-in types, Markdown headings, UI accents
  dusty: "#8DB5A5", // strings: the quieter green
  deep: "#5F8575", // selection, bracket match, find matches, focus

  lavender: "#ADA4D0", // function declarations and calls, HTML tags, CSS selectors
  sand: "#D7B98E", // numbers, constants, booleans, Angular component tags
  mauve: "#C29BB8", // properties, fields, decorators, type parameters
  punct: "#8F9391", // punctuation and operators
  comment: "#7A7E7C", // comments

  error: "#E07A6F", // errors, deletions
  warning: "#D9A85B", // warnings, modifications

  onAccent: "#0F1A15", // text drawn on eucalyptus (buttons, badges)
};

/**
 * Minty's surfaces, UI greys and UI colors, derived from its base palette.
 * Each variant has its own derive recipe; all of them return the same keys.
 */
export function deriveDark(p) {
  const widget = mix(p.bg, "#FFFFFF", 0.03);
  return {
    ...p,
    shell: mix(p.bg, "#000000", 0.43), // modern UI shell behind the islands, title bar, status bar
    chrome: mix(p.bg, "#000000", 0.18), // sidebar, activity bar, inactive tabs
    lineHighlight: mix(p.bg, "#FFFFFF", 0.035),
    widget, // hover, suggest, find widget, menus
    input: mix(p.bg, "#FFFFFF", 0.05),
    border: mix(p.bg, "#FFFFFF", 0.07),
    guide: mix(p.bg, "#FFFFFF", 0.09), // indent guides, rulers
    lineNumber: mix(p.bg, p.fg, 0.3),
    lineNumberActive: mix(p.bg, p.fg, 0.78),
    dim: mix(p.bg, p.fg, 0.58), // inactive tabs, status bar text, descriptions
    // Popups (menus, quick pick, code actions) need a stronger, solid selection to stand out.
    popupSelection: mix(widget, p.deep, 0.6),
    popupSelectionFg: p.fgBright,
    // List hover is also the focused-row color in the code-action (lightbulb) popup,
    // so it must stand out against the popup background, not just the editor.
    listHover: mix(p.bg, "#FFFFFF", 0.1),
    widgetShadow: "#00000066",
    scrollShadow: "#00000055", // sticky scroll and scrollbar shadows
    buttonHover: mix(p.eucalyptus, "#FFFFFF", 0.12),
    unnecessaryOpacity: 0.5, // opacity of unused code
  };
}

/** Minty's terminal ANSI colors, built from the same palette. */
export function ansiDark(p) {
  return {
    black: mix(p.bg, "#FFFFFF", 0.12),
    red: p.error,
    green: p.eucalyptus,
    yellow: p.sand,
    blue: p.lavender,
    magenta: p.mauve,
    cyan: p.dusty,
    white: p.fg,
    brightBlack: p.comment,
    brightRed: mix(p.error, "#FFFFFF", 0.22),
    brightGreen: mix(p.eucalyptus, "#FFFFFF", 0.22),
    brightYellow: mix(p.sand, "#FFFFFF", 0.22),
    brightBlue: mix(p.lavender, "#FFFFFF", 0.22),
    brightMagenta: mix(p.mauve, "#FFFFFF", 0.22),
    brightCyan: mix(p.dusty, "#FFFFFF", 0.22),
    brightWhite: "#F2F3F2",
  };
}

/**
 * Theme variants. Each one names its derive and ANSI recipes, its theme `type`
 * ("dark" or "light"), and `deepAlpha`, a multiplier on every translucent `deep`
 * overlay in the theme. Each one also maps syntax roles to palette colors:
 *   keyword    language words: const, if, return, def, import
 *   string     string literals
 *   func       function and method declarations
 *   call       function and method calls
 *   type       type names: classes, interfaces, enums, aliases, JSX components
 *   builtin    built-in types written as words: void, boolean, string, number
 *   tag        HTML tags, CSS selectors, Markdown links
 *   component  component tags in HTML templates: any hyphenated tag (app-pony, mat-icon)
 *   value      numbers, booleans, null, escapes, CSS keyword values
 *   decorator  decorators, annotations, type parameters
 *   prop       property access after a dot, class and interface fields
 * Identifiers always use fg; punctuation uses punct; comments use comment.
 */
export const variants = [
  {
    file: "minty-color-theme.json",
    name: "Minty",
    type: "dark",
    palette: base,
    derive: deriveDark,
    ansi: ansiDark,
    deepAlpha: 1.0,
    roles: { keyword: "eucalyptus", string: "dusty", func: "lavender", call: "lavender", type: "fg", builtin: "eucalyptus", tag: "lavender", component: "sand", value: "sand", decorator: "mauve", prop: "mauve" },
  },
];

/** Contrast targets against the editor background (WCAG ratio). */
export const contrastTargets = {
  fg: 4.5,
  eucalyptus: 4.5,
  dusty: 4.5,
  lavender: 4.5,
  sand: 4.5,
  mauve: 4.5,
  error: 4.5,
  warning: 4.5,
  punct: 4.5,
  comment: 3.5,
  deep: 3.0,
};

/**
 * Contrast targets for text drawn on a color other than the editor background,
 * checked on each variant's derived colors: [text key, background key, target].
 */
export const contrastPairs = [
  ["onAccent", "eucalyptus", 4.5], // buttons, badges
  ["onAccent", "error", 4.5], // error status bar item
  ["onAccent", "warning", 4.5], // warning status bar item
  ["popupSelectionFg", "popupSelection", 4.5], // selected row in menus, quick pick, code actions
];
