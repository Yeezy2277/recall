"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Domain } from "@/core/content";
import { buildQueue } from "@/core/schedule";
import { localDayStart, NEW_PER_DAY, useNow, useProgress } from "@/lib/progress";
import { parseDomain } from "@/lib/review";
import { useUrlParam } from "@/lib/url";

export type Decks = Record<Domain, string[]>;
type Area = Domain | "plan";

const AREAS: { id: Area; href: string; label: string; short: string }[] = [
  { id: "interview", href: "/", label: "Interview Prep", short: "Interview" },
  { id: "en", href: "/lang/en", label: "English C1+", short: "EN" },
  { id: "fr", href: "/lang/fr", label: "Français", short: "FR" },
  { id: "de", href: "/lang/de", label: "Deutsch", short: "DE" },
  { id: "plan", href: "/lang", label: "Roadmap & Schedule", short: "Plan" },
];

function areaOf(pathname: string, domainParam: string | null, decks: Decks): Area {
  if (pathname === "/lang") return "plan";
  const m = /^\/lang\/(en|fr|de)(\/|$)/.exec(pathname);
  if (m) return m[1] as Domain;
  // A card page belongs to its card's domain, whichever way you arrived.
  const card = /^\/(?:q|review)\/([^/]+)$/.exec(pathname)?.[1];
  if (card) for (const d of ["en", "fr", "de"] as const) if (decks[d].includes(card)) return d;
  if (pathname.startsWith("/review")) return parseDomain(domainParam);
  return "interview";
}

/** Today's queue size for one domain, the same count Today and Review use. */
function useDue(slugs: string[]): number {
  const progress = useProgress();
  const now = useNow();
  return now ? buildQueue(slugs, progress, { now, dayStart: localDayStart(now), newPerDay: NEW_PER_DAY }).length : 0;
}

function ReviewLink({ href, active, slugs }: { href: string; active: boolean; slugs: string[] }) {
  const due = useDue(slugs);
  return (
    <Link href={href} aria-current={active ? "page" : undefined}>
      Review
      {due > 0 && (
        <span className="badge">
          {due}
          <span className="sr-only"> cards for today</span>
        </span>
      )}
    </Link>
  );
}

/**
 * Two levels: the area (interview prep, one of the languages, the plan), then
 * that area's own pages. Areas never share a review queue.
 */
export function Nav({ decks }: { decks: Decks }) {
  const pathname = usePathname();
  const domainParam = useUrlParam("domain");
  if (pathname === "/login") return null;
  const area = areaOf(pathname, domainParam, decks);
  const reviewing = pathname.startsWith("/review");

  return (
    <>
      <nav className="areas" aria-label="Areas">
        {AREAS.map((a) => (
          <Link key={a.id} href={a.href} aria-current={area === a.id ? "true" : undefined} aria-label={a.label} className={`areas__tab areas__tab--${a.id}`}>
            <span className="areas__long" aria-hidden="true">
              {a.label}
            </span>
            <span className="areas__short" aria-hidden="true">
              {a.short}
            </span>
          </Link>
        ))}
      </nav>
      {area !== "plan" && (
        <nav className="nav" aria-label={area === "interview" ? "Interview prep" : AREAS.find((a) => a.id === area)?.label}>
          {area === "interview" ? (
            <>
              <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
                Today
              </Link>
              <Link href="/roadmap" aria-current={pathname.startsWith("/roadmap") ? "page" : undefined}>
                Roadmap
              </Link>
              <ReviewLink href="/review" active={reviewing} slugs={decks.interview} />
            </>
          ) : (
            <>
              <Link href={`/lang/${area}`} aria-current={pathname === `/lang/${area}` || /^\/lang\/\w\w\/\w\w-/.test(pathname) ? "page" : undefined}>
                Path
              </Link>
              <ReviewLink href={`/review?domain=${area}`} active={reviewing} slugs={decks[area]} />
              <Link href={`/lang/${area}/cheatsheet`} aria-current={pathname === `/lang/${area}/cheatsheet` ? "page" : undefined}>
                Cheatsheet
              </Link>
            </>
          )}
        </nav>
      )}
    </>
  );
}
