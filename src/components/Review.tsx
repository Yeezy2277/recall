"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatInterval, nextDue } from "@/core/schedule";
import type { Topic } from "@/core/content";
import { readProgress, useNow, useProgress } from "@/lib/progress";
import { bumpSession, domainHome, parseDomain, reviewQueue, scopeQuery, sessionCount, type DeckItem, type ReviewScope } from "@/lib/review";
import { useUrlParam } from "@/lib/url";
import { RateBar } from "./RateBar";
import { StudyBar } from "./StudyBar";
import { useLocale, useT } from "@/i18n/client";

function useScope(): ReviewScope {
  return { topic: useUrlParam("topic"), more: useUrlParam("more") === "1", domain: parseDomain(useUrlParam("domain")) };
}

/** `/review`: sends you to the first card of today's queue, or says you're done. */
export function ReviewStart({ deck, topics }: { deck: DeckItem[]; topics: Topic[] }) {
  const router = useRouter();
  const progress = useProgress();
  const now = useNow();
  const scope = useScope();
  const t = useT();
  const locale = useLocale();
  const R = t.review;
  const queue = now ? reviewQueue(deck, progress, now, scope) : null;
  const first = queue?.[0];
  const topic = topics.find((t) => t.slug === scope.topic);

  useEffect(() => {
    if (first) router.replace(`/review/${first}${scopeQuery(scope)}`);
  }, [first, router, scope.topic, scope.more, scope.domain]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!queue || first) {
    return (
      <div className="empty" aria-busy="true">
        <p className="eyebrow">{R.eyebrow}</p>
        <h1 style={{ fontSize: "1.4rem", marginTop: 6 }}>{R.pulling}</h1>
      </div>
    );
  }

  const scoped = scope.topic ? deck.filter((d) => d.topic === scope.topic) : deck.filter((d) => d.domain === scope.domain);
  const soonest = nextDue(scoped.map((d) => d.slug), progress, now);
  const done = sessionCount();
  const home = domainHome(scope.domain);
  const inDomain = new Set(deck.filter((d) => d.domain === scope.domain).map((d) => d.topic));
  const drillTopics = topics.filter((t) => inDomain.has(t.slug));
  const more = scopeQuery({ ...scope, topic: null, more: true });

  return (
    <div className="empty">
      <p className="eyebrow">{topic ? R.drill(topic.title) : R.eyebrow}</p>
      <h1 style={{ fontSize: "1.6rem", marginTop: 6 }}>{R.caughtUp}</h1>
      <p>
        {done > 0 ? R.reviewed(done) : ""}
        {soonest ? R.nextIn(formatInterval(soonest - now, locale)) : R.nothing}
      </p>
      <div className="today__actions">
        {!scope.topic && (
          <Link href={`/review${more}`} className="btn btn--primary">
            {R.studyMore}
          </Link>
        )}
        <Link href={home} className="btn">
          {scope.domain === "interview" ? R.backToday : R.backPath}
        </Link>
      </div>
      <h2 style={{ marginTop: 28 }}>{R.drillTitle}</h2>
      <p>{R.drillBody}</p>
      <div className="chips">
        {drillTopics.map((t) => (
          <Link key={t.slug} href={`/review${scopeQuery({ ...scope, more: false, topic: t.slug })}`} className="chip" style={{ textDecoration: "none" }}>
            {t.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

/** `/review/[slug]`: the prompt is visible, the answer (server-rendered `children`) waits for a reveal. */
type CardProps = { slug: string; deck: DeckItem[]; topics: Topic[]; head: ReactNode; children: ReactNode };

export function ReviewCard({ slug, deck, topics, head, children }: CardProps) {
  const router = useRouter();
  const progress = useProgress();
  const now = useNow();
  const scope = useScope();
  const t = useT();
  const R = t.review;
  const qs = scopeQuery(scope);
  const [revealed, setRevealed] = useState(false);
  const answer = useRef<HTMLDivElement>(null);
  // A card never seen before is studied with the answer open, not tested.
  const studying = now > 0 && progress[slug] === undefined;
  const left = now ? reviewQueue(deck, progress, now, scope).filter((s) => s !== slug).length + 1 : null;
  const topic = topics.find((t) => t.slug === scope.topic);

  function reveal() {
    setRevealed(true);
    // Warm the likely next card so the step after rating is instant.
    const next = reviewQueue(deck, readProgress(), Date.now(), scope).find((s) => s !== slug);
    if (next) router.prefetch(`/review/${next}${qs}`);
  }

  useEffect(() => {
    if (revealed) answer.current?.focus();
  }, [revealed]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") router.push(domainHome(scope.domain));
      else if (!studying && !revealed && (e.key === " " || e.key === "Enter") && (e.target as HTMLElement).tagName !== "BUTTON") {
        e.preventDefault();
        reveal();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function rated() {
    bumpSession();
    const next = reviewQueue(deck, readProgress(), Date.now(), scope).find((s) => s !== slug);
    router.push(next ? `/review/${next}${qs}` : `/review${qs}`);
  }

  return (
    <>
      <div className="review__top">
        <Link href={domainHome(scope.domain)} className="btn" style={{ minHeight: 34 }}>
          {R.exit} <kbd aria-hidden="true">Esc</kbd>
        </Link>
        <span className="eyebrow">
          {topic ? `${R.drill(topic.title)}, ` : ""}
          {left === null ? "" : R.left(left)}
        </span>
      </div>
      {head}
      {studying ? (
        <div className="answer-in" aria-label={t.card.answer} role="region">
          {children}
          <StudyBar slug={slug} shortcuts onDone={rated} />
        </div>
      ) : !revealed ? (
        <div className="reveal">
          <button type="button" className="btn btn--primary" onClick={reveal} autoFocus>
            {R.show} <kbd aria-hidden="true">Space</kbd>
          </button>
          <p>{R.sayFirst}</p>
        </div>
      ) : (
        <div className="answer-in" ref={answer} tabIndex={-1} aria-label={t.card.answer} role="region">
          {children}
          <RateBar slug={slug} shortcuts onRated={rated} />
        </div>
      )}
    </>
  );
}
