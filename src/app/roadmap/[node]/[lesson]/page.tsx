import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lessonCardSlug } from "@/core/roadmap";
import { roadmap } from "@/lib/roadmap";
import { Markdown } from "@/components/Markdown";
import { LessonDone } from "@/components/LessonDone";

type Params = { params: Promise<{ node: string; lesson: string }> };

export function generateStaticParams() {
  return [...roadmap.content.values()].flatMap((c) => c.lessons.map((l) => ({ node: c.node, lesson: l.id })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { node, lesson } = await params;
  return { title: roadmap.content.get(node)?.lessons.find((l) => l.id === lesson)?.title ?? "Lesson not found" };
}

export default async function LessonPage({ params }: Params) {
  const { node: nodeId, lesson: lessonId } = await params;
  const node = roadmap.nodes.find((n) => n.id === nodeId);
  const content = roadmap.content.get(nodeId);
  const index = content?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  const lesson = content?.lessons[index];
  if (!node || !content || !lesson) notFound();
  const after = content.lessons[index + 1];
  const next = after
    ? { href: `/roadmap/${nodeId}/${after.id}`, label: `Next: ${after.title}` }
    : { href: `/roadmap/${nodeId}`, label: "Back to the chapter" };

  return (
    <div className="page page--narrow">
      <div className="crumbs">
        <Link href="/roadmap">Roadmap</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/roadmap/${nodeId}`}>{node.title}</Link>
      </div>
      <p className="eyebrow" style={{ marginTop: 14 }}>
        Lesson {index + 1} of {content.lessons.length} · {lesson.minutes} min
      </p>
      <h1>{lesson.title}</h1>
      <article className="prose lesson">
        <Markdown>{lesson.body}</Markdown>
      </article>

      <section className="section" aria-labelledby="checks-title">
        <h2 id="checks-title">Check yourself</h2>
        <p className="lede">Answer out loud or on paper, then open the answer.</p>
        <ol className="checks">
          {lesson.checks.map((c) => (
            <li key={c.q}>
              <p className="checks__q">{c.q}</p>
              <details>
                <summary>Show the answer</summary>
                <div className="prose">
                  <Markdown>{c.a}</Markdown>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <LessonDone lessonId={`${nodeId}/${lesson.id}`} cardSlugs={lesson.cards.map((_, i) => lessonCardSlug(nodeId, lesson.id, i))} next={next} />
    </div>
  );
}
