import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assignCards } from "@/core/roadmap";
import { getLibrary } from "@/lib/library";
import { roadmap } from "@/lib/roadmap";
import { SkipTest } from "@/components/SkipTest";
import { i18n } from "@/i18n";

export const revalidate = 300;

type Params = { params: Promise<{ locale: string; node: string }> };

export function generateStaticParams() {
  return [...roadmap.content.keys()].map((node) => ({ node }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { node } = await params;
  const { t } = await i18n(params);
  const title = roadmap.nodes.find((n) => n.id === node)?.title;
  return { title: title ? t.roadmap.test.title(title) : t.meta.notFound };
}

export default async function TestPage({ params }: Params) {
  const { node: id } = await params;
  const { t } = await i18n(params);
  const node = roadmap.nodes.find((n) => n.id === id);
  const content = roadmap.content.get(id);
  if (!node || !content) notFound();
  const lib = await getLibrary();
  const cardSlugs = assignCards(roadmap, lib.questions).get(id) ?? [];

  return (
    <div className="page page--narrow">
      <div className="crumbs">
        <Link href="/roadmap">{t.nav.roadmap}</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/roadmap/${id}`}>{node.title}</Link>
      </div>
      <h1 style={{ marginTop: 14 }}>{t.roadmap.test.heading(node.title)}</h1>
      <p className="lede">{t.roadmap.test.lede}</p>
      <SkipTest
        nodeId={id}
        nodeTitle={node.title}
        quiz={content.quiz}
        cardSlugs={cardSlugs}
        lessons={content.lessons.map((l) => ({ id: l.id, title: l.title }))}
      />
    </div>
  );
}
