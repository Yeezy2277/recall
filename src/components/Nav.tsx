"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buildQueue } from "@/core/schedule";
import { localDayStart, NEW_PER_DAY, useNow, useProgress } from "@/lib/progress";

export function Nav({ slugs }: { slugs: string[] }) {
  const pathname = usePathname();
  const progress = useProgress();
  const now = useNow();
  const today = now ? buildQueue(slugs, progress, { now, dayStart: localDayStart(now), newPerDay: NEW_PER_DAY }).length : 0;
  const reviewActive = pathname.startsWith("/review");
  if (pathname === "/login") return null;

  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
        Today
      </Link>
      <Link href="/roadmap" aria-current={pathname.startsWith("/roadmap") ? "page" : undefined}>
        Roadmap
      </Link>
      <Link href="/review" aria-current={reviewActive ? "page" : undefined}>
        Review
        {today > 0 && (
          <span className="badge">
            {today}
            <span className="sr-only"> cards for today</span>
          </span>
        )}
      </Link>
    </nav>
  );
}
