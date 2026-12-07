
/* ══════════════════════════════════════════════════════════════
   DESIGN SYSTEM — Beachy palette from color swatch
   Mirroring prettylittlemarketer.com layout patterns:
   ▸ Grid paper background texture
   ▸ Infinite marquee/ticker
   ▸ Handwritten script labels
   ▸ Horizontal scroll card carousels
   ▸ Photo-forward cards
   ▸ Bold typographic hero
   ▸ Full-width alternating color blocks
   ══════════════════════════════════════════════════════════════ */

/* Brand kit (Dec 2026): old lace, espresso, earth green, pastel yellow, light azure.
   The older names stay so inline styles across the app pick up the kit. */
export const C = {
  charcoal:     "#4A2817",   // espresso — dark backgrounds, outlines
  cream:        "#F6F3EE",   // old lace — page background
  sand:         "#E2D7C9",   // lace line — borders, dividers
  sandLight:    "#ECE5DA",   // deeper lace for placeholders
  olive:        "#837E3E",   // earth green — primary action
  oliveHover:   "#6B6732",   // earth green hover state
  motherEarth:  "#4A2817",   // espresso
  somethingBlue:"#C3DBE7",   // light azure — backgrounds
  butter:       "#FFF295",   // pastel yellow
  coral:        "#FFF295",   // remapped → pastel yellow
  warmTan:      "#6B4A38",   // muted espresso — secondary text, labels
  body:         "#4A2817",   // espresso — primary body copy
  white:        "#FFFFFF",
  // Legacy aliases kept for compatibility with remaining references
  oceanBlue:    "#837E3E",   // remapped → earth green (primary action)
  oceanLight:   "#C3DBE7",   // remapped → light azure
  lavender:     "#C3DBE7",   // remapped → light azure
  lavenderLight:"#E3EEF3",   // light azure tint
  yellow:       "#FFF295",   // remapped → pastel yellow
  pinkSoft:     "#FFF295",   // remapped → pastel yellow
  muted:        "#6B4A38",   // remapped → warmTan
  warmWhite:    "#F6F3EE",   // remapped → old lace
};

/* Colours saved in the editor before the brand kit (card and bubble backgrounds)
   show as their brand-kit match; anything else shows as saved. */
const KIT_MATCH = {
  "#FDFAF4": "#F6F3EE", "#F2E84B": "#FFF295", "#F5E6DC": "#FFF295",
  "#D8EBF9": "#C3DBE7", "#D6E8EC": "#C3DBE7", "#EDE8F4": "#F6F3EE",
  "#E2DDD4": "#F6F3EE", "#E8DDD4": "#F6F3EE", "#EEE9E2": "#F6F3EE",
  "#555407": "#837E3E", "#7A5C4E": "#4A2817", "#2C2C28": "#4A2817", "#E8A87C": "#FFF295",
};
export const brandColor = (hex) => (hex && KIT_MATCH[hex.toUpperCase()]) || hex;
export const isDarkColor = (hex) => ["#837E3E", "#4A2817"].includes(brandColor(hex)?.toUpperCase());

/* ── Grid paper SVG pattern — brand warm-white base ── */
export const gridBgWhite    = `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='%23FDFAF4'/%3E%3Cpath d='M40 0v40M0 40h40' stroke='%23E2DDD4' stroke-width='0.7' fill='none' opacity='0.8'/%3E%3C/svg%3E")`;
export const gridBgSand     = `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='%23EEE9E2'/%3E%3Cpath d='M40 0v40M0 40h40' stroke='%23C8C2B8' stroke-width='0.7' fill='none' opacity='0.85'/%3E%3C/svg%3E")`;
export const gridBgOcean    = `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='%23D8EBF9'/%3E%3Cpath d='M40 0v40M0 40h40' stroke='%23555407' stroke-width='0.7' fill='none' opacity='0.22'/%3E%3C/svg%3E")`;

