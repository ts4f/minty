// Small color helpers shared by the build and the contrast check.

export const toRgb = (hex) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

export const toHex = (rgb) =>
  "#" +
  rgb
    .map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();

/** Linear mix of two hex colors. t = 0 gives a, t = 1 gives b. */
export const mix = (a, b, t) => {
  const A = toRgb(a);
  const B = toRgb(b);
  return toHex(A.map((v, i) => v + (B[i] - v) * t));
};

/** Append an alpha channel (0..1) to a #RRGGBB color. */
export const alpha = (hex, a) =>
  hex.slice(0, 7) + Math.round(a * 255).toString(16).padStart(2, "0").toUpperCase();

const luminance = (hex) => {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG 2 contrast ratio between two opaque colors. */
export const contrast = (a, b) => {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/**
 * Flatten a #RRGGBBAA color over an opaque background, the way VS Code's
 * `makeOpaque` does: alpha rounded to 3 decimals, each channel truncated.
 */
export const opaque = (hex, bg) => {
  const a = Math.round((parseInt(hex.slice(7, 9), 16) / 255) * 1000) / 1000;
  const C = toRgb(hex.slice(0, 7));
  return toHex(toRgb(bg).map((v, i) => Math.trunc(v - a * (v - C[i]))));
};
