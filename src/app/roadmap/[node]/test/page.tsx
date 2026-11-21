import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assignCards } from "@/core/roadmap";
import { getLibrary } from "@/lib/library";
import { roadmap } from "@/lib/roadmap";
import { SkipTest } from "@/components/SkipTest";

export const revalidate = 300;

type Params = { params: Promise<{ node: string }> };

export function generateStaticParams() {
  return [...roadmap.content.keys()].map((node) => ({ node }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { node } = await params;
  const title = roadmap.nodes.find((n) => n.id === node)?.title;
  return { title: title ? `Test: ${title}` : "Test not found" };
}

export default async function TestPage({ params }: Params) {
  const { node: id } = await params;
  const node = roadmap.nodes.find((n) => n.id === id);
  const content = roadmap.content.get(id);
  if (!node || !content) notFound();
  const lib = await getLibrary();
  const cardSlugs = assignCards(roadmap, lib.questions).get(id) ?? [];

  return (
    <div className="page page--narrow">
      <div className="crumbs">
        <Link href="/roadmap">Roadmap</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/roadmap/${id}`}>{node.title}</Link>
      </div>
      <h1 style={{ marginTop: 14 }}>Test out of {node.title}</h1>
      <p className="lede">
        Five questions, answered in your own words as you would in an interview. Get four right and the chapter counts as known: you skip the
        lessons and its cards go to light review.
      </p>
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
