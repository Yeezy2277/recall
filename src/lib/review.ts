import { DOMAINS, type Domain } from "@/core/content";
import { buildQueue, type Progress } from "@/core/schedule";
import { localDayStart, NEW_PER_DAY } from "./progress";

export type DeckItem = { slug: string; topic: string | null; domain: Domain };
export type ReviewScope = { topic: string | null; more: boolean; domain: Domain };

export function parseDomain(v: string | null): Domain {
  return DOMAINS.find((d) => d === v) ?? "interview";
}

/** Where a domain's "back" and Escape lead. */
export function domainHome(domain: Domain): string {
  return domain === "interview" ? "/" : `/lang/${domain}`;
}

/**
 * Today's queue for a scope: one domain's cards (interview prep unless the URL
 * says otherwise), or one topic as a drill. Domains never mix in one session.
 */
export function reviewQueue(deck: readonly DeckItem[], progress: Progress, now: number, scope: ReviewScope): string[] {
  const slugs = (scope.topic ? deck.filter((d) => d.topic === scope.topic) : deck.filter((d) => d.domain === scope.domain)).map((d) => d.slug);
  return buildQueue(slugs, progress, {
    now,
    dayStart: localDayStart(now),
    newPerDay: NEW_PER_DAY * (scope.more ? 2 : 1),
    drill: Boolean(scope.topic),
  });
}

export function scopeQuery(scope: ReviewScope): string {
  const p = new URLSearchParams();
  if (scope.domain !== "interview") p.set("domain", scope.domain);
  if (scope.topic) p.set("topic", scope.topic);
  if (scope.more) p.set("more", "1");
  const s = p.toString();
  return s ? `?${s}` : "";
}

const SESSION = "recall:session";
export function sessionCount(): number {
  try {
    return Number(sessionStorage.getItem(SESSION) || 0);
  } catch {
    return 0;
  }
}
export function bumpSession(): void {
  try {
    sessionStorage.setItem(SESSION, String(sessionCount() + 1));
  } catch {
    // Counter is cosmetic.
  }
}
