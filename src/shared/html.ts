export const html = String.raw;

/**
 * Escape text for safe HTML text-node or quoted-attribute interpolation.
 * Keep using context-specific escaping for URLs, JS, and CSS.
 */
export function escapeHtml(value: unknown): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export const h = escapeHtml;
