import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { neighbours } from "@/core/content";
import { getLibrary } from "@/lib/library";
import { CardAnswer, CardHead } from "@/components/CardParts";
import { RateBar } from "@/components/RateBar";
import { i18n } from "@/i18n";

// Must be a literal for Next; keep in step with REVALIDATE in lib/library.
export const revalidate = 300;

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return (await getLibrary()).questions.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { t } = await i18n(params);
  const q = (await getLibrary()).questions.find((x) => x.slug === slug);
  return { title: q?.prompt ?? t.meta.notFound };
}

export default async function QuestionPage({ params }: Params) {
  const { slug } = await params;
  const { t } = await i18n(params);
  const lib = await getLibrary();
  const q = lib.questions.find((x) => x.slug === slug);
  if (!q) notFound();
  const topic = lib.topics.find((t) => t.slug === q.topic);
  const bySlug = new Map(lib.questions.map((x) => [x.slug, x]));
  const related = q.related.map((s) => bySlug.get(s)).filter((x) => x !== undefined);
  const { prev, next } = neighbours(lib, slug);

  return (
    <div className="page page--narrow">
      <article>
        <CardHead q={q} topic={topic} t={t} />
        <CardAnswer q={q} t={t} />
      </article>
      <RateBar slug={q.slug} />

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-title">
          <div className="section__head">
            <h2 id="related-title">{t.card.related}</h2>
          </div>
          <ul className="rows">
            {related.map((r) => (
              <li key={r.slug} className="rows__item" style={{ gridTemplateColumns: "minmax(0, 1fr) auto" }}>
                <Link className="rows__link" href={`/q/${r.slug}`}>
                  {r.prompt}
                </Link>
                <span className="rows__meta">{r.kind}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(prev || next) && (
        <nav className="pager" aria-label={topic ? t.card.moreIn(topic.title) : t.card.moreCards}>
          {prev && (
            <Link href={`/q/${prev.slug}`}>
              <span className="eyebrow">{t.card.previous}</span>
              <span>{prev.prompt}</span>
            </Link>
          )}
          {next && (
            <Link href={`/q/${next.slug}`} className="pager__next">
              <span className="eyebrow">{t.card.next}</span>
              <span>{next.prompt}</span>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
