"use client";

import Link from "next/link";
import { isDeload, moduleCode, nextDeload, toSlug, trackStatuses, trackSummary, weekOf, WEEK_TEMPLATE, type LangTrack } from "@/core/languages";
import { useLanguageProgress } from "@/lib/languageProgress";
import { useNow } from "@/lib/progress";
import { StatusTag } from "./TrackPath";
import { useT } from "@/i18n/client";

/** Which slots of the fixed week apply on a local weekday (0 = Sunday). */
function slotsFor(day: number) {
  if (day === 0) return WEEK_TEMPLATE.filter((s) => s.id === "sunday");
  return WEEK_TEMPLATE.filter((s) => s.id === "morning" || s.id === "evening" || (s.id === "workday" && day <= 5));
}

/** All three tracks side by side, the week's shape, and what today asks for. */
export function PlanBoard({ tracks, started }: { tracks: LangTrack[]; started: string }) {
  const lp = useLanguageProgress();
  const now = useNow();
  const week = now ? weekOf(started, now) : null;
  const byId = new Map(tracks.map((t) => [t.id, t]));
  const current = (id: string) => {
    const t = byId.get(id as LangTrack["id"]);
    return t ? trackSummary(t, lp).current : null;
  };
  const today = now ? new Date(now).getDay() : null;
  const P = useT().lang.plan;
  const when = (s: (typeof WEEK_TEMPLATE)[number]) => P.slots[s.id]?.when ?? s.when;
  const what = (s: (typeof WEEK_TEMPLATE)[number]) => P.slots[s.id]?.what ?? s.what;
  const mins = (s: (typeof WEEK_TEMPLATE)[number]) => P.minutes[s.minutes] ?? s.minutes;
  const label = (m: { kind: string; title: string }) => (m.kind === "audit" ? P.checkpoint : m.kind === "exam" ? `[EXAM] ${m.title}` : m.title);

  return (
    <>
      <section className="today lang-head" aria-labelledby="week-title">
        <div>
          <p className="eyebrow">{P.thisWeek}</p>
          <h2 id="week-title" className="roadmap__next">
            {week === null ? P.loading : week === 0 ? P.startsOn(started) : P.week(week, isDeload(week))}
          </h2>
          <p className="lede" style={{ marginTop: 6 }}>
            {week === null
              ? ""
              : week > 0 && isDeload(week)
                ? P.deloadBody
                : P.nextDeload(nextDeload(Math.max(week, 1)))}
          </p>
        </div>
        {today !== null && (
          <div className="panel">
            <p className="eyebrow">{P.days[today]}</p>
            <ul className="todo">
              {slotsFor(today).map((s) => {
                const m = s.track === "all" ? null : current(s.track);
                return (
                  <li key={s.id} className="todo__item">
                    <span className={`todo__track todo__track--${s.track}`}>{s.track === "all" ? P.all : s.track.toUpperCase()}</span>
                    <span>
                      <strong>{mins(s)}</strong> · {m ? <Link href={`/lang/${m.track}/${toSlug(m.id)}`}>{moduleCode(m)}</Link> : what(s)}
                      {m && <span className="todo__what">{label(m)}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      <section className="section" aria-labelledby="tracks-title">
        <div className="section__head">
          <h2 id="tracks-title">{P.tracks}</h2>
        </div>
        <ul className="trackcards">
          {tracks.map((t) => {
            const sum = trackSummary(t, lp);
            const st = sum.current ? trackStatuses(t, lp).get(sum.current.id) : undefined;
            const pct = sum.total ? Math.round((100 * sum.done) / sum.total) : 0;
            return (
              <li key={t.id} className={`trackcard trackcard--${t.id}`}>
                <div className="trackcard__head">
                  <span className="trackcard__code" aria-hidden="true">
                    {t.id.toUpperCase()}
                  </span>
                  <div>
                    <h3 className="trackcard__title">
                      <Link href={`/lang/${t.id}`}>{t.title}</Link>
                    </h3>
                    <p className="trackcard__sub">
                      {t.span} · {t.family}
                    </p>
                  </div>
                </div>
                <p className="trackcard__pct">
                  <span className="stat__num">{pct}%</span> {P.modulesOf(sum.done, sum.total, sum.reached ?? "—")}
                </p>
                <span className="lbars__track" aria-hidden="true">
                  <span className="lbars__fill" style={{ width: `${pct}%` }} />
                </span>
                {sum.current && st && (
                  <p className="trackcard__next">
                    <StatusTag status={st} /> <Link href={`/lang/${t.id}/${toSlug(sum.current.id)}`}>{moduleCode(sum.current)}</Link>{" "}
                    {label(sum.current)}
                  </p>
                )}
                {sum.lastScore && (
                  <p className="trackcard__audit">
                    {P.lastScored(sum.lastScore.id, sum.lastScore.score, sum.lastScore.passed)}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section" aria-labelledby="template-title">
        <div className="section__head">
          <h2 id="template-title">{P.fixedWeek}</h2>
          <span className="eyebrow">{P.fixedWeekNote}</span>
        </div>
        <div className="table-wrap" tabIndex={0} role="region" aria-label={P.weekTable}>
          <table className="week">
            <thead>
              <tr>
                <th scope="col">{P.cols.when}</th>
                <th scope="col">{P.cols.track}</th>
                <th scope="col">{P.cols.time}</th>
                <th scope="col">{P.cols.what}</th>
                <th scope="col">{P.cols.now}</th>
              </tr>
            </thead>
            <tbody>
              {WEEK_TEMPLATE.map((s) => {
                const m = s.track === "all" ? null : current(s.track);
                return (
                  <tr key={s.id}>
                    <th scope="row">{when(s)}</th>
                    <td>
                      <span className={`todo__track todo__track--${s.track}`}>{s.track === "all" ? P.all : s.track.toUpperCase()}</span>
                    </td>
                    <td>{mins(s)}</td>
                    <td>{what(s)}</td>
                    <td>{m ? <Link href={`/lang/${m.track}/${toSlug(m.id)}`}>{moduleCode(m)}</Link> : P.sundayNow}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
