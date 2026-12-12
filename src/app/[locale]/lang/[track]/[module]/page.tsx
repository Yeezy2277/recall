import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { domainOf } from "@/core/content";
import { commandFor, fromSlug, mediaFor, moduleCode, siblings, skillLabel, toSlug } from "@/core/languages";
import { extractReadAloudText } from "@/core/pronunciation";
import { getLibrary } from "@/lib/library";
import { cheatsheet, media, mediaProtocol, trackById } from "@/lib/languages";
import { ModulePanel } from "@/components/lang/ModulePanel";
import { CopyCommand } from "@/components/lang/CopyCommand";
import { LessonPanel, type LessonView } from "@/components/lang/LessonPanel";
import { RolePlay } from "@/components/lang/RolePlay";
import { Listening } from "@/components/lang/Listening";
import { AssessPanel, type AttemptView } from "@/components/lang/AssessPanel";
import { publicAttempt, type Attempt } from "@/core/assess";
import { assessState } from "@/lib/assess";
import { listeningState } from "@/lib/listening";
import { Markdown } from "@/components/Markdown";
import { serverEnv } from "@/lib/env";
import { lessonState, type ShownLesson } from "@/lib/tutor";
import { i18n } from "@/i18n";

// The lesson and the last practice live in the database and change as you study.
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ locale: string; track: string; module: string }> };

async function resolve(params: Params["params"]) {
  const p = await params;
  const track = trackById(p.track);
  const m = track?.modules.find((x) => x.id === fromSlug(p.module));
  return track && m ? { track, m } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const r = await resolve(params);
  return { title: r ? `${r.m.id} · ${r.m.title}` : (await i18n(params)).t.meta.notFound };
}

/** Claude's markdown rendered here, on the server; react-markdown escapes any HTML in it. */
function lessonView(s: ShownLesson): LessonView {
  const l = s.lesson;
  return {
    source: s.source,
    createdAt: s.createdAt,
    goal: <Markdown>{l.goal}</Markdown>,
    body: <Markdown>{l.body}</Markdown>,
    traps: <Markdown>{l.traps}</Markdown>,
    tasks: l.tasks.map((t) => ({ kind: t.kind, prompt: <Markdown>{t.prompt}</Markdown>, reference: <Markdown>{t.reference}</Markdown>, canScorePronunciation: t.kind === "speak" && extractReadAloudText(t.prompt) !== null })),
    cards: l.cards.map((c) => ({ prompt: c.prompt, shortAnswer: <Markdown>{c.shortAnswer}</Markdown> })),
  };
}

/** The paper with keys stripped from unmarked parts, markdown rendered here. */
function attemptView(a: Attempt): AttemptView {
  const { paper, ...rest } = publicAttempt(a);
  return {
    ...rest,
    title: paper.title,
    sections: paper.sections.map((s) => ({
      part: s.part,
      title: s.title,
      minutes: s.minutes,
      instructions: <Markdown>{s.instructions}</Markdown>,
      texts: s.texts.map((x) => ({ label: x.label, body: <Markdown>{x.body}</Markdown> })),
      recordings: s.recordings,
      items: s.items.map((it) => ({
        kind: it.kind,
        points: it.points,
        options: it.options,
        minWords: it.minWords,
        maxWords: it.maxWords,
        criteria: it.criteria,
        prompt: <Markdown>{it.prompt}</Markdown>,
        key: it.key === null ? null : <Markdown>{it.key}</Markdown>,
        answer: it.answer,
      })),
    })),
  };
}

export default async function ModulePage({ params }: Params) {
  const r = await resolve(params);
  if (!r) notFound();
  const { track, m } = r;
  const { t } = await i18n(params);
  const L = t.lang.module;
  const skill = (id: string) => t.lang.skillGloss[id] ?? skillLabel(track, id);
  const lib = await getLibrary();
  const cards = lib.questions.filter((q) => domainOf(q) === track.id && q.lang?.moduleId === m.id);
  const covered = m.kind !== "module" ? lib.questions.filter((q) => q.lang && m.covers.includes(q.lang.moduleId)) : [];
  const picks = m.kind === "module" ? mediaFor(m, media) : [];
  const sections = cheatsheet.filter((s) => s.tracks.includes(track.id));
  const { prev, next } = siblings(track, m.id);
  const cmd = commandFor(m);
  const [ls, as, lsn] = await Promise.all([
    m.kind === "module" ? lessonState(m.id) : null,
    m.kind !== "module" ? assessState(m.id) : null,
    m.kind === "module" ? listeningState(m.id) : null,
  ]);

  return (
    <div className={`page page--narrow band--${track.id}`}>
      <div className="crumbs">
        <Link href={`/lang/${track.id}`}>{track.title}</Link>
        <span aria-hidden="true">/</span>
        <span>{m.group}</span>
      </div>
      <p className="mcode mcode--lg" style={{ marginTop: 14 }}>
        {track.id.toUpperCase()} {moduleCode(m)}
      </p>
      <h1 className="mtitle">
        {m.kind === "exam" && <span className="sr-only">{t.lang.path.exam}</span>}
        {m.kind === "audit" ? t.lang.path.checkpoint(String(m.place)) : m.title}
      </h1>
      {m.bridge && (
        <p className="mbridge">
          <span className="eyebrow">{L.bridge}</span> {m.bridge}
        </p>
      )}

      {m.align && (
        <section className="align" aria-labelledby="align-title">
          <p className="align__head">
            <span id="align-title" className="eyebrow">
              {L.alignment(track.family)}
            </span>
            <span className="align__level">{m.align.level}</span>
            {m.align.standards.length > 0 && <span className="align__std">{m.align.standards.join(" · ")}</span>}
          </p>
          <ul className="align__skills" aria-label={L.skillsLabel}>
            {m.align.skills.map((s) => (
              <li key={s} className="align__skill">
                {skill(s).startsWith(s) ? skill(s) : (
                  <>
                    <abbr title={skill(s)}>{s}</abbr>
                    {skill(s)}
                  </>
                )}
              </li>
            ))}
          </ul>
          <p className="align__cando">{m.align.canDo}</p>
        </section>
      )}

      <ModulePanel module={m} track={track} />

      {m.kind === "module" ? (
        <LessonPanel
          moduleId={m.id}
          track={track}
          claude={Boolean(serverEnv().anthropicKey)}
          pronunciation={Boolean(serverEnv().pronunciation)}
          database={ls?.database ?? false}
          failed={Boolean(ls?.error)}
          lesson={ls?.lesson ? lessonView(ls.lesson) : null}
          practice={ls?.practice ?? null}
          videos={ls?.videos ?? []}
          skipped={ls?.skipped ?? []}
          videoTopic={`${m.title} ${m.level}`}
        />
      ) : null}

      {m.kind === "module" && <RolePlay moduleId={m.id} lang={track.id} claude={Boolean(serverEnv().anthropicKey)} />}

      {m.kind === "module" && (
        <Listening
          moduleId={m.id}
          module={m}
          claude={Boolean(serverEnv().anthropicKey)}
          database={lsn?.database ?? false}
          failed={Boolean(lsn?.error)}
          section={lsn?.section ?? null}
        />
      )}

      {m.kind !== "module" && (
        <>
          <AssessPanel
            module={m}
            track={track}
            claude={Boolean(serverEnv().anthropicKey)}
            database={as?.database ?? false}
            failed={Boolean(as?.error)}
            attempt={as?.attempt ? attemptView(as.attempt) : null}
          />
          <div className="section">
            <p className="eyebrow">{t.lang.assess.cli}</p>
            <CopyCommand command={cmd} label={m.kind === "exam" ? L.runExam : L.runCheckpoint} />
          </div>
        </>
      )}

      {m.kind === "module" && (
        <section className="section" aria-labelledby="cards-title">
          <div className="section__head">
            <h2 id="cards-title">{L.cardsTitle}</h2>
            {cards.length > 0 && (
              <Link href={`/review?domain=${track.id}`} className="eyebrow">
                {L.reviewTrack(track.title)}
              </Link>
            )}
          </div>
          {cards.length === 0 ? (
            <p className="empty-line">{L.noCards}</p>
          ) : (
            <ul className="rows">
              {cards.map((q) => (
                <li key={q.slug} className="rows__item" style={{ gridTemplateColumns: "minmax(0, 1fr) auto" }}>
                  <Link className="rows__link" href={`/q/${q.slug}`}>
                    {q.prompt}
                  </Link>
                  <span className="rows__meta">{q.lang ? t.lang.cardType[q.lang.cardType] : q.kind}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {m.kind !== "module" && (
        <section className="section" aria-labelledby="covers-title">
          <div className="section__head">
            <h2 id="covers-title">{L.covers}</h2>
            <span className="eyebrow">{L.cardsN(covered.length)}</span>
          </div>
          <ul className="rows">
            {m.covers.map((id) => {
              const x = track.modules.find((y) => y.id === id);
              return (
                <li key={id} className="rows__item" style={{ gridTemplateColumns: "auto minmax(0, 1fr)" }}>
                  <span className="mcode">{x ? moduleCode(x) : id}</span>
                  <Link className="rows__link" href={`/lang/${track.id}/${toSlug(id)}`}>
                    {x?.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {picks.length > 0 && (
        <section className="section" aria-labelledby="media-title">
          <div className="section__head">
            <h2 id="media-title">{L.ears}</h2>
          </div>
          <ul className="media">
            {picks.map((p) => (
              <li key={p.name} className="media__item">
                <a href={`https://www.google.com/search?q=${encodeURIComponent(p.name)}`} target="_blank" rel="noreferrer noopener">
                  {p.name}
                  <span className="sr-only">{L.search}</span>
                </a>
                <span className="media__meta">
                  {p.format} · {p.levels.join("–")}
                </span>
                <span className="media__use">{p.use}</span>
              </li>
            ))}
          </ul>
          <details className="protocol">
            <summary>{L.protocol}</summary>
            <ol>
              {mediaProtocol.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </details>
        </section>
      )}

      {sections.length > 0 && (
        <p className="node-links">
          <span className="eyebrow">{L.cheatsheet}</span>
          {sections.slice(0, 4).map((s, i) => (
            <span key={s.id}>
              {i > 0 && ", "}
              <Link href={`/lang/${track.id}/cheatsheet#${s.id}`}>{s.title}</Link>
            </span>
          ))}
        </p>
      )}

      {(prev || next) && (
        <nav className="pager" aria-label={L.pager}>
          {prev ? (
            <Link href={`/lang/${track.id}/${toSlug(prev.id)}`}>
              <span className="eyebrow">{L.previous(moduleCode(prev))}</span>
              <span>{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/lang/${track.id}/${toSlug(next.id)}`} style={{ textAlign: "right" }}>
              <span className="eyebrow">{L.next(moduleCode(next))}</span>
              <span>{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
