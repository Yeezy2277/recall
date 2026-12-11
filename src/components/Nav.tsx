"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Domain } from "@/core/content";
import { buildQueue } from "@/core/schedule";
import { localDayStart, NEW_PER_DAY, useNow, useProgress } from "@/lib/progress";
import { parseDomain } from "@/lib/review";
import { useUrlParam } from "@/lib/url";
import { useT } from "@/i18n/client";

export type Decks = Record<Domain, string[]>;
type Area = Domain | "plan";

const AREAS: { id: Area; href: string }[] = [
  { id: "interview", href: "/" },
  { id: "en", href: "/lang/en" },
  { id: "fr", href: "/lang/fr" },
  { id: "de", href: "/lang/de" },
  { id: "es", href: "/lang/es" },
  { id: "pt", href: "/lang/pt" },
  { id: "plan", href: "/lang" },
];

function areaOf(pathname: string, domainParam: string | null, decks: Decks): Area {
  if (pathname === "/lang") return "plan";
  const m = /^\/lang\/(en|fr|de|es|pt)(\/|$)/.exec(pathname);
  if (m) return m[1] as Domain;
  // A card page belongs to its card's domain, whichever way you arrived.
  const card = /^\/(?:q|review)\/([^/]+)$/.exec(pathname)?.[1];
  if (card) for (const d of ["en", "fr", "de", "es", "pt"] as const) if (decks[d].includes(card)) return d;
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
  const t = useT();
  return (
    <Link href={href} aria-current={active ? "page" : undefined}>
      {t.nav.review}
      {due > 0 && (
        <span className="badge">
          {due}
          <span className="sr-only">{t.nav.dueSr(due)}</span>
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
  const t = useT();
  if (pathname === "/login") return null;
  const area = areaOf(pathname, domainParam, decks);
  const reviewing = pathname.startsWith("/review");

  return (
    <>
      <nav className="areas" aria-label={t.nav.areas}>
        {AREAS.map((a) => (
          <Link key={a.id} href={a.href} aria-current={area === a.id ? "true" : undefined} aria-label={t.nav.area[a.id].label} className={`areas__tab areas__tab--${a.id}`}>
            <span className="areas__long" aria-hidden="true">
              {t.nav.area[a.id].label}
            </span>
            <span className="areas__short" aria-hidden="true">
              {t.nav.area[a.id].short}
            </span>
          </Link>
        ))}
      </nav>
      {area !== "plan" && (
        <nav className="nav" aria-label={area === "interview" ? t.nav.interviewNav : t.nav.area[area].label}>
          {area === "interview" ? (
            <>
              <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
                {t.nav.today}
              </Link>
              <Link href="/roadmap" aria-current={pathname.startsWith("/roadmap") ? "page" : undefined}>
                {t.nav.roadmap}
              </Link>
              <ReviewLink href="/review" active={reviewing} slugs={decks.interview} />
            </>
          ) : (
            <>
              <Link href={`/lang/${area}`} aria-current={pathname === `/lang/${area}` || /^\/lang\/\w\w\/\w\w-/.test(pathname) ? "page" : undefined}>
                {t.nav.path}
              </Link>
              <ReviewLink href={`/review?domain=${area}`} active={reviewing} slugs={decks[area]} />
              <Link href={`/lang/${area}/cheatsheet`} aria-current={pathname === `/lang/${area}/cheatsheet` ? "page" : undefined}>
                {t.nav.cheatsheet}
              </Link>
            </>
          )}
        </nav>
      )}
    </>
  );
}
