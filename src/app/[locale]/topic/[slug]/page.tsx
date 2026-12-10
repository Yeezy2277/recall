import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toIndex } from "@/core/content";
import { getLibrary } from "@/lib/library";
import { TopicCards } from "@/components/TopicCards";
import { i18n } from "@/i18n";

// Must be a literal for Next; keep in step with REVALIDATE in lib/library.
export const revalidate = 300;

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return (await getLibrary()).topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { t } = await i18n(params);
  const topic = (await getLibrary()).topics.find((x) => x.slug === slug);
  return { title: topic?.title ?? t.meta.notFound };
}

export default async function TopicPage({ params }: Params) {
  const { slug } = await params;
  const { t } = await i18n(params);
  const lib = await getLibrary();
  const topic = lib.topics.find((x) => x.slug === slug);
  if (!topic) notFound();
  const cards = toIndex(lib).filter((c) => c.topic === slug);

  return (
    <div className="page page--narrow">
      <div className="crumbs">
        <Link href="/">{t.nav.today}</Link>
        <span aria-hidden="true">/</span>
        <span>{t.topic.catalogue}</span>
      </div>
      <div className="topic-head" style={{ marginTop: 14 }}>
        <div className="topic-head__title">
          <span className="code" aria-hidden="true">
            {topic.code}
          </span>
          <div>
            <h1>{topic.title}</h1>
            {topic.description && <p className="lede" style={{ marginTop: 4 }}>{topic.description}</p>}
          </div>
        </div>
        {cards.length > 0 && (
          <Link href={`/review?topic=${topic.slug}`} className="btn btn--primary">
            {t.topic.drill}
          </Link>
        )}
      </div>
      {cards.length === 0 ? (
        <div className="empty" style={{ marginTop: 24 }}>
          <h2>{t.topic.emptyTitle}</h2>
          <p>{t.topic.emptyBody}</p>
        </div>
      ) : (
        <TopicCards cards={cards} />
      )}
    </div>
  );
}
