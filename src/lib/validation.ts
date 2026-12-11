const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HEX_COLOR_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const DOMAIN_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export const isValidEmail = (raw: string): boolean => EMAIL_RE.test(raw.trim());

export const isValidHexColor = (raw: string): boolean => HEX_COLOR_RE.test(raw.trim());

export const isValidDomain = (raw: string): boolean => DOMAIN_RE.test(raw.trim());

export function normaliseUrl(raw: string): string | null {
  const v = raw.trim();
  if (!v || /\s/.test(v)) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    const parts = u.hostname.split('.');
    if (parts.length < 2 || parts.some((p) => !p) || parts[parts.length - 1].length < 2) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export function parseEmailList(raw: string): { emails: string[]; invalid: string[] } {
  const items = raw.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean);
  const emails: string[] = [];
  const invalid: string[] = [];
  for (const item of items) {
    if (isValidEmail(item)) emails.push(item);
    else invalid.push(item);
  }
  return { emails, invalid };
}
