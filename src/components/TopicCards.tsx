"use client";

import Link from "next/link";
import { statusOf, type Status } from "@/core/schedule";
import type { CardIndexItem } from "@/core/content";
import { useNow, useProgress } from "@/lib/progress";
import { setUrlParam, useUrlParam } from "@/lib/url";
import { statusText } from "./status";

const FILTERS: { value: Status | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "due", label: "Due" },
  { value: "new", label: "New" },
  { value: "learning", label: "Learning" },
  { value: "learned", label: "Learned" },
];

export function TopicCards({ cards }: { cards: CardIndexItem[] }) {
  const progress = useProgress();
  const now = useNow();
  const raw = useUrlParam("status");
  const filter = FILTERS.some((f) => f.value === raw) ? (raw as Status | "all") : "all";
  const ready = now > 0;

  const withStatus = cards.map((c) => ({ c, s: ready ? statusOf(progress[c.slug], now) : ("new" as Status) }));
  const shown = filter === "all" ? withStatus : withStatus.filter((x) => x.s === filter);
  const count = (v: Status | "all") => (v === "all" ? cards.length : withStatus.filter((x) => x.s === v).length);

  function choose(v: Status | "all") {
    setUrlParam("status", v === "all" ? null : v);
  }

  return (
    <>
      <div className="chips" role="group" aria-label="Filter cards by status">
        {FILTERS.map((f) => (
          <button key={f.value} type="button" className="chip" aria-pressed={filter === f.value} onClick={() => choose(f.value)}>
            {f.label}
            <span>{ready || f.value === "all" ? count(f.value) : "–"}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <div className="empty">
          <h2>No {filter} cards here</h2>
          <p>Pick another filter, or start a drill to move cards along.</p>
        </div>
      ) : (
        <ol className="rows">
          {shown.map(({ c }) => {
            const st = statusText(ready ? progress[c.slug] : undefined, now);
            return (
              <li key={c.slug} className="rows__item">
                <span className={`status status--${st.status}`}>{ready ? st.text : "New"}</span>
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
