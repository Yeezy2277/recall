import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assignCards, outline } from "@/core/roadmap";
import { getLibrary } from "@/lib/library";
import { roadmap } from "@/lib/roadmap";
import { NodeProgressPanel } from "@/components/NodeProgressPanel";
import { Markdown } from "@/components/Markdown";

export const revalidate = 300;

type Params = { params: Promise<{ node: string }> };

export function generateStaticParams() {
  return roadmap.nodes.map((n) => ({ node: n.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { node } = await params;
  return { title: roadmap.nodes.find((n) => n.id === node)?.title ?? "Node not found" };
}

export default async function NodePage({ params }: Params) {
  const { node: id } = await params;
  const node = outline(roadmap).find((n) => n.id === id);
  if (!node) notFound();
  const content = roadmap.content.get(id);
  const track = roadmap.tracks.find((t) => t.id === node.track);
  const lib = await getLibrary();
  const slugs = assignCards(roadmap, lib.questions).get(id) ?? [];
  const cards = slugs.map((s) => lib.questions.find((q) => q.slug === s)).filter((q) => q !== undefined);
  const byId = new Map(roadmap.nodes.map((n) => [n.id, n]));
  const unlocks = roadmap.nodes.filter((n) => n.needs.includes(id));

  return (
    <div className="page page--narrow">
      <div className="crumbs">
        <Link href="/roadmap">Roadmap</Link>
        <span aria-hidden="true">/</span>
        <span>{track?.title}</span>
      </div>
      <h1 style={{ marginTop: 14 }}>{node.title}</h1>
      <NodeProgressPanel node={node} />
      {content ? <div className="prose" style={{ marginTop: 12 }}><Markdown>{content.summary}</Markdown></div> : (
        <div className="panel" style={{ marginTop: 16 }}>
          <h2 style={{ fontSize: "1rem" }}>Lessons coming</h2>
          <p>This chapter isn&apos;t written yet. Its cards below are already in Review, and nodes that need it aren&apos;t blocked.</p>
        </div>
      )}

      {(node.needs.length > 0 || unlocks.length > 0) && (
        <div className="node-links">
          {node.needs.length > 0 && (
            <p>
              <span className="eyebrow">Needs </span>
              {node.needs.map((n, i) => (
                <span key={n}>
                  {i > 0 && ", "}
                  <Link href={`/roadmap/${n}`}>{byId.get(n)?.title ?? n}</Link>
                </span>
              ))}
            </p>
          )}
          {unlocks.length > 0 && (
            <p>
              <span className="eyebrow">Leads to </span>
              {unlocks.map((n, i) => (
                <span key={n.id}>
                  {i > 0 && ", "}
                  <Link href={`/roadmap/${n.id}`}>{n.title}</Link>
                </span>
              ))}
            </p>
          )}
        </div>
      )}

      {content && (
        <div className="today__actions" style={{ marginTop: 18 }}>
          <Link href={`/roadmap/${id}/${content.lessons[0]!.id}`} className="btn btn--primary">
            Start with lesson 1
          </Link>
          <Link href={`/roadmap/${id}/test`} className="btn">
            I know this: take the test
          </Link>
        </div>
      )}

      {content && (
        <section className="section" aria-labelledby="practice-title">
          <div className="section__head">
            <h2 id="practice-title">Practice</h2>
            <span className="eyebrow">{content.practice.length} problems</span>
          </div>
          <ul className="plist">
            {content.practice.map((p) => (
              <li key={p.url} className="plist__item">
                <a href={p.url} target="_blank" rel="noreferrer" className="plist__link">
                  <span>
                    {p.title}
                    <span className="sr-only"> (opens LeetCode in a new tab)</span>
                  </span>
                  <span className="plist__meta">
                    <span className={`diff diff--${p.difficulty}`}>{p.difficulty}</span>
                    <span>{p.why}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section" aria-labelledby="cards-title">
        <div className="section__head">
          <h2 id="cards-title">Cards</h2>
          <span className="eyebrow">{cards.length} in this node</span>
        </div>
        {cards.length === 0 ? (
          <p className="lede">No cards yet: they come with the lessons.</p>
        ) : (
          <ul className="plist">
            {cards.map((q) => (
              <li key={q.slug} className="plist__item">
                <Link href={`/q/${q.slug}`} className="plist__link">
                  <span>{q.prompt}</span>
                  <span className="plist__meta">{q.difficulty}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
