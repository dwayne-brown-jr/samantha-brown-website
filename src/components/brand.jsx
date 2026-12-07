import { Icon, iconForEmoji } from "../icons";

/* ══════════════════════════════════════════════════════════════
   BRAND KIT SHAPES — the scalloped sticker from Sam's brand kit,
   holding one line icon. Decorative: screen readers skip it.
   Scalloped text boxes are CSS (.sb-scallop in home.css).
   ══════════════════════════════════════════════════════════════ */

/* A scalloped circle in a 100×100 box: n bumps around a circle of radius r */
function scallopPath(n = 16, r = 44) {
  const pt = (i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    return [50 + r * Math.cos(a), 50 + r * Math.sin(a)].map((v) => v.toFixed(2));
  };
  const bump = (2 * r * Math.sin(Math.PI / n) * 0.55).toFixed(2);
  let d = `M${pt(0).join(" ")}`;
  for (let i = 1; i <= n; i++) d += ` A${bump} ${bump} 0 0 1 ${pt(i).join(" ")}`;
  return `${d} Z`;
}
const SCALLOP = scallopPath();

const FILLS = { yellow: "var(--yellow)", azure: "var(--azure)", green: "var(--green)", lace: "var(--lace)" };

/* Pick a sticker colour that stands out from the card it sits on */
// eslint-disable-next-line react-refresh/only-export-components
export const stickerFor = (bg) => {
  const b = (bg || "").toUpperCase();
  if (b === "#FFF295" || b.includes("YELLOW")) return "azure";
  return "yellow";
};

/* Which icon an offer card gets, from the words in its title */
const OFFER_ICONS = [
  [/audit/i, "search"], [/implement|build/i, "layers"], [/fractional|consult/i, "compass"],
  [/leader|executive/i, "users"], [/corporate|professional|team/i, "building"],
  [/speak|keynote/i, "mic"], [/collab|partner/i, "handshake"], [/ugc|content|video/i, "video"],
];
// eslint-disable-next-line react-refresh/only-export-components
export const iconForTitle = (title, fallback = "sparkles") =>
  OFFER_ICONS.find(([re]) => re.test(String(title || "")))?.[1] || fallback;

export function IconSticker({ name, emoji, color = "yellow", size = 56, className = "", style, children }) {
  const icon = name || iconForEmoji(emoji) || "sparkles";
  const ink = color === "green" ? "var(--lace)" : "var(--espresso)";
  return (
    <span className={`sb-sticker ${className}`} style={{ width: size, height: size, ...style }} aria-hidden="true">
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <path d={SCALLOP} fill={FILLS[color] || color} stroke="var(--espresso)" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      {children || <Icon name={icon} size={Math.round(size * 0.42)} color={ink} strokeWidth={1.9} />}
    </span>
  );
}
