"use client";

import Link from "next/link";
import { buildQueue, formatInterval, nextDue, stats } from "@/core/schedule";
import type { CardIndexItem, Topic } from "@/core/content";
import { localDayStart, NEW_PER_DAY, useNow, useProgress } from "@/lib/progress";

export function Today({ index, topics, children }: { index: CardIndexItem[]; topics: Topic[]; children?: React.ReactNode }) {
  const progress = useProgress();
  const now = useNow();
  const ready = now > 0;
  const slugs = index.map((c) => c.slug);
  const all = stats(slugs, progress, now);
  const queue = ready ? buildQueue(slugs, progress, { now, dayStart: localDayStart(now), newPerDay: NEW_PER_DAY }) : [];
  const dueCount = queue.filter((s) => progress[s]).length;
  const newCount = queue.length - dueCount;
  const soonest = ready ? nextDue(slugs, progress, now) : null;

  const byTopic = new Map<string, string[]>();
  for (const c of index) {
    if (!c.topic) continue;
    byTopic.set(c.topic, [...(byTopic.get(c.topic) ?? []), c.slug]);
  }

  return (
    <>
      <section className="today" aria-labelledby="today-title">
        <div>
          <p className="eyebrow">Today</p>
          <div className="today__count">
            <span className="today__num" aria-hidden="true">
              {ready ? queue.length : "–"}
            </span>
            <div className="today__label">
              <h1 id="today-title" style={{ fontSize: "1.35rem" }}>
                {queue.length === 1 ? "card to review" : "cards to review"}
                <span className="sr-only">: {ready ? queue.length : ""}</span>
              </h1>
              <span className="eyebrow">
                {ready ? `${dueCount} due, ${newCount} new` : "stored in this browser"}
              </span>
            </div>
          </div>
          <div className="today__actions">
            {!ready ? (
              // Same size as the real button, so nothing jumps when progress loads.
              <span className="btn btn--primary" aria-disabled="true">
                Start review
              </span>
            ) : queue.length > 0 ? (
              <Link href="/review" className="btn btn--primary">
                Start review
              </Link>
            ) : (
              (
                <p className="lede" style={{ margin: 0 }}>
                  All caught up.{soonest ? ` The next card is due in ${formatInterval(soonest - now)}.` : ""}
                </p>
              )
            )}
            {ready && queue.length === 0 && all.new > 0 && (
              <Link href="/review?more=1" className="btn">
                Learn {Math.min(NEW_PER_DAY, all.new)} more new
              </Link>
            )}
          </div>
        </div>

        <div>
          <dl className="stats">
            {[
              ["Cards", all.total],
              ["Learned", all.learned],
              ["Learning", all.learning + all.due],
              ["New", all.new],
            ].map(([label, n]) => (
              <div className="stat" key={label}>
                <dt className="eyebrow">{label}</dt>
                <dd style={{ margin: 0 }} className="stat__num">
                  {ready ? n : "–"}
                </dd>
              </div>
            ))}
          </dl>
          <div className="meter">
            <Bar learned={all.learned} learning={all.learning + all.due} total={all.total} label="Overall progress" />
          </div>
        </div>
      </section>

      {children}

      <section className="section" aria-labelledby="catalog-title">
        <div className="section__head">
          <h2 id="catalog-title">Catalogue</h2>
          <span className="eyebrow">{topics.length} topics</span>
        </div>
        <ul className="catalog">
          {topics.map((t) => {
            const s = byTopic.get(t.slug) ?? [];
            const st = stats(s, progress, now);
            return (
              <li key={t.slug}>
                <Link href={`/topic/${t.slug}`} className="drawer">
                  <span className="code" aria-hidden="true">
                    {t.code}
                  </span>
                  <span>
                    <span className="drawer__title">{t.title}</span>
                    <span className="drawer__desc" style={{ display: "block" }}>
                      {t.description}
                    </span>
                  </span>
                  <Bar learned={st.learned} learning={st.learning + st.due} total={st.total} label={`${t.title} progress`} />
                  <span className="drawer__nums">
                    {ready && st.due > 0 ? <b>{st.due} due</b> : <span>{ready ? `${st.learned} learned` : " "}</span>}
                    <br />
                    {st.total} cards
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

export function Bar({ learned, learning, total, label }: { learned: number; learning: number; total: number; label: string }) {
  const pct = (n: number) => (total ? `${(n / total) * 100}%` : "0%");
  return (
    <div
      className="bar"
      role="img"
      aria-label={`${label}: ${learned} of ${total} learned, ${learning} in progress`}
    >
      <span className="bar__learned" style={{ width: pct(learned) }} />
      <span className="bar__learning" style={{ width: pct(learning) }} />
    </div>
  );
}
