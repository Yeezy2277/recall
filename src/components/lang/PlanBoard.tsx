"use client";

import Link from "next/link";
import { isDeload, nextDeload, toSlug, trackStatuses, trackSummary, weekOf, WEEK_TEMPLATE, type LangTrack } from "@/core/languages";
import { useLanguageProgress } from "@/lib/languageProgress";
import { useNow } from "@/lib/progress";
import { StatusTag } from "./TrackPath";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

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

  return (
    <>
      <section className="today lang-head" aria-labelledby="week-title">
        <div>
          <p className="eyebrow">This week</p>
          <h2 id="week-title" className="roadmap__next">
            {week === null ? "Loading…" : week === 0 ? `Starts on ${started}` : `Week ${week}${isDeload(week) ? ": deload" : ""}`}
          </h2>
          <p className="lede" style={{ marginTop: 6 }}>
            {week === null
              ? ""
              : week > 0 && isDeload(week)
                ? "Half the time, no new modules: review, media and conversation only."
                : `Next deload: week ${nextDeload(Math.max(week, 1))}. At most half of every session at a screen; the rest is ears and voice.`}
          </p>
        </div>
        {today !== null && (
          <div className="panel">
            <p className="eyebrow">{DAYS[today]}</p>
            <ul className="todo">
              {slotsFor(today).map((s) => {
                const m = s.track === "all" ? null : current(s.track);
                return (
                  <li key={s.id} className="todo__item">
                    <span className={`todo__track todo__track--${s.track}`}>{s.track === "all" ? "ALL" : s.track.toUpperCase()}</span>
                    <span>
                      <strong>{s.minutes}</strong> · {m ? <Link href={`/lang/${m.track}/${toSlug(m.id)}`}>{m.id}</Link> : s.what}
                      {m && <span className="todo__what">{m.kind === "audit" ? "Checkpoint" : m.kind === "exam" ? `[EXAM] ${m.title}` : m.title}</span>}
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
          <h2 id="tracks-title">Tracks</h2>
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
                  <span className="stat__num">{pct}%</span> {sum.done} of {sum.total} modules · level confirmed {sum.reached ?? "—"}
                </p>
                <span className="lbars__track" aria-hidden="true">
                  <span className="lbars__fill" style={{ width: `${pct}%` }} />
                </span>
                {sum.current && st && (
                  <p className="trackcard__next">
                    <StatusTag status={st} /> <Link href={`/lang/${t.id}/${toSlug(sum.current.id)}`}>{sum.current.id}</Link>{" "}
                    {sum.current.kind === "audit" ? "Checkpoint" : sum.current.kind === "exam" ? `[EXAM] ${sum.current.title}` : sum.current.title}
                  </p>
                )}
                {sum.lastScore && (
                  <p className="trackcard__audit">
                    Last scored {sum.lastScore.id}: {sum.lastScore.score}/100, {sum.lastScore.passed ? "passed" : "not passed"}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section" aria-labelledby="template-title">
        <div className="section__head">
          <h2 id="template-title">The fixed week</h2>
          <span className="eyebrow">10 h French · 10 h German · English in the workday</span>
        </div>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Weekly template">
          <table className="week">
            <thead>
              <tr>
                <th scope="col">When</th>
                <th scope="col">Track</th>
                <th scope="col">Time</th>
                <th scope="col">What</th>
                <th scope="col">Now on</th>
              </tr>
            </thead>
            <tbody>
              {WEEK_TEMPLATE.map((s) => {
                const m = s.track === "all" ? null : current(s.track);
                return (
                  <tr key={s.id}>
                    <th scope="row">{s.when}</th>
                    <td>
                      <span className={`todo__track todo__track--${s.track}`}>{s.track === "all" ? "ALL" : s.track.toUpperCase()}</span>
                    </td>
                    <td>{s.minutes}</td>
                    <td>{s.what}</td>
                    <td>{m ? <Link href={`/lang/${m.track}/${toSlug(m.id)}`}>{m.id}</Link> : "Checkpoints due, live practice"}</td>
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
