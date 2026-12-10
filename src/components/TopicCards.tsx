"use client";

import Link from "next/link";
import { statusOf, type Status } from "@/core/schedule";
import type { CardIndexItem } from "@/core/content";
import { useNow, useProgress } from "@/lib/progress";
import { setUrlParam, useUrlParam } from "@/lib/url";
import { statusText } from "./status";
import { useLocale, useT } from "@/i18n/client";

const FILTERS: (Status | "all")[] = ["all", "due", "new", "learning", "learned"];

export function TopicCards({ cards }: { cards: CardIndexItem[] }) {
  const progress = useProgress();
  const now = useNow();
  const t = useT();
  const locale = useLocale();
  const raw = useUrlParam("status");
  const filter = FILTERS.some((f) => f === raw) ? (raw as Status | "all") : "all";
  const ready = now > 0;

  const withStatus = cards.map((c) => ({ c, s: ready ? statusOf(progress[c.slug], now) : ("new" as Status) }));
  const shown = filter === "all" ? withStatus : withStatus.filter((x) => x.s === filter);
  const count = (v: Status | "all") => (v === "all" ? cards.length : withStatus.filter((x) => x.s === v).length);

  function choose(v: Status | "all") {
    setUrlParam("status", v === "all" ? null : v);
  }

  return (
    <>
      <div className="chips" role="group" aria-label={t.topic.filterLabel}>
        {FILTERS.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => choose(f)}>
            {t.filters[f]}
            <span>{ready || f === "all" ? count(f) : "–"}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <div className="empty">
          <h2>{t.topic.noneTitle(t.filters[filter])}</h2>
          <p>{t.topic.noneBody}</p>
        </div>
      ) : (
        <ol className="rows">
          {shown.map(({ c }) => {
            const st = statusText(ready ? progress[c.slug] : undefined, now, t, locale);
            return (
              <li key={c.slug} className="rows__item">
                <span className={`status status--${st.status}`}>{ready ? st.text : t.status.new}</span>
                <Link className="rows__link" href={`/q/${c.slug}`}>
                  {c.prompt}
                </Link>
                <span className="rows__meta">
                  {c.kind}, {c.difficulty}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
