"use client";

import Link from "next/link";
import type { LangDomain } from "@/core/content";
import { moduleCode, toSlug, trackStatuses, trackSummary, type LangTrack, type ModuleStatus } from "@/core/languages";
import { buildQueue } from "@/core/schedule";
import { useLanguageProgress } from "@/lib/languageProgress";
import { localDayStart, NEW_PER_DAY, useNow, useProgress } from "@/lib/progress";
import { useT } from "@/i18n/client";

export function StatusTag({ status }: { status: ModuleStatus }) {
  const t = useT();
  return <span className={`mstatus mstatus--${status}`}>{t.lang.moduleStatus[status]}</span>;
}

function Bars({ bars }: { bars: { label: string; done: number; total: number }[] }) {
  const t = useT();
  return (
    <ul className="lbars" aria-label={t.lang.path.byLevel}>
      {bars.map((b) => (
        <li key={b.label} className="lbars__row">
          <span className="lbars__label">{b.label}</span>
          <span className="lbars__track" aria-hidden="true">
            <span className="lbars__fill" style={{ width: `${b.total ? (100 * b.done) / b.total : 0}%` }} />
          </span>
          <span className="lbars__num">
            {b.done}/{b.total}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** One language: where you are, today's cards, and the whole path as catalogue cards per band. */
export function TrackPath({ track, cardCounts, slugs }: { track: LangTrack; cardCounts: Record<string, number>; slugs: string[] }) {
  const lp = useLanguageProgress();
  const progress = useProgress();
  const now = useNow();
  const statuses = trackStatuses(track, lp);
  const sum = trackSummary(track, lp);
  const due = now ? buildQueue(slugs, progress, { now, dayStart: localDayStart(now), newPerDay: NEW_PER_DAY }).length : null;
  const domain: LangDomain = track.id;
  const cur = sum.current;
  const P = useT().lang.path;
  const title = (m: { kind: string; title: string; place: number }) => (m.kind === "audit" ? P.checkpoint(String(m.place)) : m.title);
  const codeOf = (id: string | undefined) => {
    const m = track.modules.find((x) => x.id === id);
    return m ? moduleCode(m) : "";
  };

  return (
    <>
      <section className="today lang-head" aria-labelledby="continue-title">
        <div>
          <p className="eyebrow">{P.continue}</p>
          {cur ? (
            <>
              <h2 id="continue-title" className="roadmap__next">
                <span className="mcode">{moduleCode(cur)}</span> {cur.kind === "audit" ? P.checkpointTests(title(cur), codeOf(cur.covers[0]), codeOf(cur.covers.at(-1))) : cur.kind === "exam" ? `[EXAM] ${cur.title}` : cur.title}
              </h2>
              <div className="today__actions">
                <Link href={`/lang/${domain}/${toSlug(cur.id)}`} className="btn btn--primary">
                  {cur.kind === "exam" ? P.openExam : cur.kind === "audit" ? P.openCheckpoint : P.openModule}
                </Link>
                {due !== null && due > 0 && (
                  <Link href={`/review?domain=${domain}`} className="btn">
                    {P.reviewN(due)}
                  </Link>
                )}
              </div>
            </>
          ) : (
            <h2 id="continue-title" className="roadmap__next">
              {P.allDone(track.title)}
            </h2>
          )}
        </div>
        <div>
          <dl className="stats">
            {[
              [P.stats.modules, `${sum.done}/${sum.total}`],
              [P.stats.confirmed, sum.reached ?? "—"],
              [P.stats.cards, String(slugs.length)],
              [P.stats.due, due === null ? "–" : String(due)],
            ].map(([label, n]) => (
              <div className="stat" key={label}>
                <dt className="eyebrow">{label}</dt>
                <dd style={{ margin: 0 }} className="stat__num">
                  {n}
                </dd>
              </div>
            ))}
          </dl>
          <Bars bars={sum.bars} />
        </div>
      </section>

      {track.groups.map((g) => {
        const items = track.modules.filter((m) => m.group === g);
        const gid = `g-${toSlug(g).replace(/[^a-z0-9]+/g, "-")}`;
        return (
          <section key={g} className={`section band band--${domain}`} aria-labelledby={gid}>
            <div className="section__head">
              <h2 id={gid} className="band__title">
                {g}
              </h2>
              <span className="eyebrow">
                {P.doneOf(items.filter((m) => statuses.get(m.id) === "completed").length, items.length)}
              </span>
            </div>
            <ol className="tiles">
              {items.map((m) => {
                const st = statuses.get(m.id)!;
                const n = cardCounts[m.id] ?? 0;
                return (
                  <li key={m.id}>
                    <Link href={`/lang/${domain}/${toSlug(m.id)}`} className={`tile tile--${st} tile--${m.kind}`}>
                      <span className="tile__code">{moduleCode(m)}</span>
                      <span className="tile__title">
                        {m.kind === "exam" && <span className="sr-only">{P.exam}</span>}
                        {title(m)}
                      </span>
                      <span className="tile__foot">
                        <StatusTag status={st} />
                        {m.kind === "module" && n > 0 && (
                          <span className="tile__cards">
                            {P.cardsN(n)}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </>
  );
}
