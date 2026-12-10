import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cheatsheet, syllabus, trackById } from "@/lib/languages";
import { Markdown } from "@/components/Markdown";
import { i18n } from "@/i18n";

type Params = { params: Promise<{ locale: string; track: string }> };

export function generateStaticParams() {
  return syllabus.tracks.map((t) => ({ track: t.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const tr = trackById((await params).track);
  const { t } = await i18n(params);
  return { title: tr ? t.lang.cheatsheet.title(tr.title) : t.meta.notFound };
}

export default async function CheatsheetPage({ params }: Params) {
  const track = trackById((await params).track);
  if (!track) notFound();
  const { t } = await i18n(params);
  const sections = cheatsheet.filter((s) => s.tracks.includes(track.id));

  return (
    <div className="page page--narrow">
      <div className="crumbs">
        <Link href={`/lang/${track.id}`}>{track.title}</Link>
      </div>
      <h1 className="mtitle" style={{ marginTop: 14 }}>
        {t.lang.cheatsheet.heading}
      </h1>
      <p className="lede">{t.lang.cheatsheet.lede(track.title)}</p>
      <nav aria-label={t.lang.cheatsheet.sections} className="toc">
        <ol>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ol>
      </nav>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="section sheet" aria-labelledby={`${s.id}-h`}>
          <p className="eyebrow">{s.group}</p>
          <h2 id={`${s.id}-h`}>{s.title}</h2>
          <Markdown>{s.body}</Markdown>
        </section>
      ))}
    </div>
  );
}
