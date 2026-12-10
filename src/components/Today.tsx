"use client";

import Link from "next/link";
import { buildQueue, formatInterval, nextDue, stats } from "@/core/schedule";
import type { CardIndexItem, Topic } from "@/core/content";
import { localDayStart, NEW_PER_DAY, useNow, useProgress } from "@/lib/progress";
import { useLocale, useT } from "@/i18n/client";

export function Today({ index, topics, children }: { index: CardIndexItem[]; topics: Topic[]; children?: React.ReactNode }) {
  const progress = useProgress();
  const now = useNow();
  const t = useT();
  const locale = useLocale();
  const T = t.today;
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
          <p className="eyebrow">{T.eyebrow}</p>
          <div className="today__count">
            <span className="today__num" aria-hidden="true">
              {ready ? queue.length : "–"}
            </span>
            <div className="today__label">
              <h1 id="today-title" style={{ fontSize: "1.35rem" }}>
                {T.cardsForToday(queue.length)}
                <span className="sr-only">: {ready ? queue.length : ""}</span>
              </h1>
              <span className="eyebrow">
                {ready ? T.split(dueCount, newCount) : T.loading}
              </span>
            </div>
          </div>
          <div className="today__actions">
            {!ready ? (
              // Same size as the real button, so nothing jumps when progress loads.
              <span className="btn btn--primary" aria-disabled="true">
                {T.start}
              </span>
            ) : queue.length > 0 ? (
              <Link href="/review" className="btn btn--primary">
                {T.start}
              </Link>
            ) : (
              (
                <p className="lede" style={{ margin: 0 }}>
                  {T.caughtUp}{soonest ? T.nextIn(formatInterval(soonest - now, locale)) : ""}
                </p>
              )
            )}
            {ready && queue.length === 0 && all.new > 0 && (
              <Link href="/review?more=1" className="btn">
                {T.studyMore(Math.min(NEW_PER_DAY, all.new))}
              </Link>
            )}
          </div>
        </div>

        <div>
          <dl className="stats">
            {[
              [T.stats.cards, all.total],
              [T.stats.learned, all.learned],
              [T.stats.learning, all.learning + all.due],
              [T.stats.new, all.new],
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
            <Bar learned={all.learned} learning={all.learning + all.due} total={all.total} label={T.overall} />
          </div>
        </div>
      </section>

      {children}

      <section className="section" aria-labelledby="catalog-title">
        <div className="section__head">
          <h2 id="catalog-title">{T.catalogue}</h2>
          <span className="eyebrow">{T.topics(topics.length)}</span>
        </div>
        <ul className="catalog">
          {topics.map((tp) => {
            const s = byTopic.get(tp.slug) ?? [];
            const st = stats(s, progress, now);
            return (
              <li key={tp.slug}>
                <Link href={`/topic/${tp.slug}`} className="drawer">
                  <span className="code" aria-hidden="true">
                    {tp.code}
                  </span>
                  <span>
                    <span className="drawer__title">{tp.title}</span>
                    <span className="drawer__desc" style={{ display: "block" }}>
                      {tp.description}
                    </span>
                  </span>
                  <Bar learned={st.learned} learning={st.learning + st.due} total={st.total} label={T.topicProgress(tp.title)} />
                  <span className="drawer__nums">
                    {ready && st.due > 0 ? <b>{T.due(st.due)}</b> : <span>{ready ? T.learnedN(st.learned) : " "}</span>}
                    <br />
                    {T.cards(st.total)}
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
  const t = useT();
  const pct = (n: number) => (total ? `${(n / total) * 100}%` : "0%");
  return (
    <div
      className="bar"
      role="img"
      aria-label={t.today.bar(label, learned, total, learning)}
    >
      <span className="bar__learned" style={{ width: pct(learned) }} />
      <span className="bar__learning" style={{ width: pct(learning) }} />
    </div>
  );
}
