import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { domainOf } from "@/core/content";
import { commandFor, fromSlug, mediaFor, siblings, skillLabel, toSlug } from "@/core/languages";
import { getLibrary } from "@/lib/library";
import { cheatsheet, media, mediaProtocol, syllabus, trackById } from "@/lib/languages";
import { ModulePanel } from "@/components/lang/ModulePanel";
import { CopyCommand } from "@/components/lang/CopyCommand";
import { CARD_TYPE_LABEL } from "@/components/lang/LangCard";

export const revalidate = 300;

type Params = { params: Promise<{ track: string; module: string }> };

export function generateStaticParams() {
  return syllabus.tracks.flatMap((t) => t.modules.map((m) => ({ track: t.id, module: toSlug(m.id) })));
}

async function resolve(params: Params["params"]) {
  const p = await params;
  const track = trackById(p.track);
  const m = track?.modules.find((x) => x.id === fromSlug(p.module));
  return track && m ? { track, m } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const r = await resolve(params);
  return { title: r ? `${r.m.id} · ${r.m.title}` : "Module not found" };
}

export default async function ModulePage({ params }: Params) {
  const r = await resolve(params);
  if (!r) notFound();
  const { track, m } = r;
  const lib = await getLibrary();
  const cards = lib.questions.filter((q) => domainOf(q) === track.id && q.lang?.moduleId === m.id);
  const covered = m.kind !== "module" ? lib.questions.filter((q) => q.lang && m.covers.includes(q.lang.moduleId)) : [];
  const picks = m.kind === "module" ? mediaFor(m, media, track) : [];
  const sections = cheatsheet.filter((s) => s.tracks.includes(track.id));
  const { prev, next } = siblings(track, m.id);
  const cmd = commandFor(m);

  return (
    <div className={`page page--narrow band--${track.id}`}>
      <div className="crumbs">
        <Link href={`/lang/${track.id}`}>{track.title}</Link>
        <span aria-hidden="true">/</span>
        <span>{m.group}</span>
      </div>
      <p className="mcode mcode--lg" style={{ marginTop: 14 }}>
        {m.id}
      </p>
      <h1 className="mtitle">
        {m.kind === "exam" && <span className="sr-only">Exam: </span>}
        {m.title}
      </h1>
      {m.bridge && (
        <p className="mbridge">
          <span className="eyebrow">Bridge</span> {m.bridge}
        </p>
      )}

      {m.align && (
        <section className="align" aria-labelledby="align-title">
          <p className="align__head">
            <span id="align-title" className="eyebrow">
              {track.family} alignment
            </span>
            <span className="align__level">{m.align.level}</span>
            {m.align.standards.length > 0 && <span className="align__std">{m.align.standards.join(" · ")}</span>}
          </p>
          <ul className="align__skills" aria-label="Skills this module trains">
            {m.align.skills.map((s) => (
              <li key={s} className="align__skill">
                {skillLabel(track, s).startsWith(s) ? skillLabel(track, s) : (
                  <>
                    <abbr title={skillLabel(track, s)}>{s}</abbr>
                    {skillLabel(track, s)}
                  </>
                )}
              </li>
            ))}
          </ul>
          <p className="align__cando">{m.align.canDo}</p>
        </section>
      )}

      <ModulePanel module={m} track={track} />

      <div className="section">
        <CopyCommand command={cmd} label={m.kind === "exam" ? "Run the mock exam in Claude Code" : m.kind === "audit" ? "Run the checkpoint in Claude Code" : "Run the lesson in Claude Code"} />
      </div>

      {m.kind === "module" && (
        <section className="section" aria-labelledby="cards-title">
          <div className="section__head">
            <h2 id="cards-title">Cards from this module</h2>
            {cards.length > 0 && (
              <Link href={`/review?domain=${track.id}`} className="eyebrow">
                Review {track.title}
              </Link>
            )}
          </div>
          {cards.length === 0 ? (
            <p className="empty-line">No cards yet. The lesson in Claude Code writes them into Recall as you go, and they show up here.</p>
          ) : (
            <ul className="rows">
              {cards.map((q) => (
                <li key={q.slug} className="rows__item" style={{ gridTemplateColumns: "minmax(0, 1fr) auto" }}>
                  <Link className="rows__link" href={`/q/${q.slug}`}>
                    {q.prompt}
                  </Link>
                  <span className="rows__meta">{q.lang ? CARD_TYPE_LABEL[q.lang.cardType] : q.kind}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {m.kind !== "module" && (
        <section className="section" aria-labelledby="covers-title">
          <div className="section__head">
            <h2 id="covers-title">What it covers</h2>
            <span className="eyebrow">{covered.length} cards</span>
          </div>
          <ul className="rows">
            {m.covers.map((id) => {
              const x = track.modules.find((y) => y.id === id);
              return (
                <li key={id} className="rows__item" style={{ gridTemplateColumns: "auto minmax(0, 1fr)" }}>
                  <span className="mcode">{id}</span>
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
            <h2 id="media-title">Ears: one of these</h2>
          </div>
          <ul className="media">
            {picks.map((p) => (
              <li key={p.name} className="media__item">
                <a href={`https://www.google.com/search?q=${encodeURIComponent(p.name)}`} target="_blank" rel="noreferrer noopener">
                  {p.name}
                  <span className="sr-only"> (search, opens in a new tab)</span>
                </a>
                <span className="media__meta">
                  {p.format} · {p.levels.join("–")}
                </span>
                <span className="media__use">{p.use}</span>
              </li>
            ))}
          </ul>
          <details className="protocol">
            <summary>The six-step protocol</summary>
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
          <span className="eyebrow">Cheatsheet </span>
          {sections.slice(0, 4).map((s, i) => (
            <span key={s.id}>
              {i > 0 && ", "}
              <Link href={`/lang/${track.id}/cheatsheet#${s.id}`}>{s.title}</Link>
            </span>
          ))}
        </p>
      )}

      {(prev || next) && (
        <nav className="pager" aria-label="Previous and next module">
          {prev ? (
            <Link href={`/lang/${track.id}/${toSlug(prev.id)}`}>
              <span className="eyebrow">Previous · {prev.id}</span>
              <span>{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/lang/${track.id}/${toSlug(next.id)}`} style={{ textAlign: "right" }}>
              <span className="eyebrow">Next · {next.id}</span>
              <span>{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
