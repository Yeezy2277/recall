import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { domainOf } from "@/core/content";
import { getLibrary } from "@/lib/library";
import { CardAnswer, CardHead } from "@/components/CardParts";
import { ReviewCard } from "@/components/Review";
import { i18n } from "@/i18n";

// Must be a literal for Next; keep in step with REVALIDATE in lib/library.
export const revalidate = 300;
type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: (await i18n(params)).t.nav.review };
}

export async function generateStaticParams() {
  return (await getLibrary()).questions.map((q) => ({ slug: q.slug }));
}

export default async function ReviewCardPage({ params }: Params) {
  const { slug } = await params;
  const { t } = await i18n(params);
  const lib = await getLibrary();
  const q = lib.questions.find((x) => x.slug === slug);
  if (!q) notFound();
  const topic = lib.topics.find((t) => t.slug === q.topic);
  const deck = lib.questions.map((x) => ({ slug: x.slug, topic: x.topic, domain: domainOf(x) }));

  return (
    <div className="page page--narrow">
      <ReviewCard key={slug} slug={slug} deck={deck} topics={lib.topics} head={<CardHead q={q} topic={topic} t={t} />}>
        <CardAnswer q={q} t={t} />
      </ReviewCard>
    </div>
  );
}
