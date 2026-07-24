/**
 * Review state (confidence + last-seen) lives in localStorage, not Contentful —
 * so the app stays read-only against the CMS (no management token at runtime)
 * and there's no write path to secure. Per-device; fine for a personal tool.
 */
const CONF = (slug: string) => `recall:conf:${slug}`;
const SEEN = (slug: string) => `recall:seen:${slug}`;

export function getConfidence(slug: string): number {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem(CONF(slug)) || 0);
}

export function getSeen(slug: string): number {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem(SEEN(slug)) || 0);
}

export function setConfidence(slug: string, n: number): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONF(slug), String(n));
  localStorage.setItem(SEEN(slug), String(Date.now()));
}

/** Sort key: never-seen and low-confidence surface first; ties break on oldest review. */
export function reviewOrder<T extends { slug: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const ca = getConfidence(a.slug);
    const cb = getConfidence(b.slug);
    if (ca !== cb) return ca - cb;
    return getSeen(a.slug) - getSeen(b.slug);
  });
}
