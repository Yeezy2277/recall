import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lessonCardSlug } from "@/core/roadmap";
import { roadmap } from "@/lib/roadmap";
import { Markdown } from "@/components/Markdown";
import { LessonDone } from "@/components/LessonDone";
import { i18n } from "@/i18n";

type Params = { params: Promise<{ locale: string; node: string; lesson: string }> };

export function generateStaticParams() {
  return [...roadmap.content.values()].flatMap((c) => c.lessons.map((l) => ({ node: c.node, lesson: l.id })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { node, lesson } = await params;
  const { t } = await i18n(params);
  return { title: roadmap.content.get(node)?.lessons.find((l) => l.id === lesson)?.title ?? t.meta.notFound };
}

export default async function LessonPage({ params }: Params) {
  const { node: nodeId, lesson: lessonId } = await params;
  const { t } = await i18n(params);
  const node = roadmap.nodes.find((n) => n.id === nodeId);
  const content = roadmap.content.get(nodeId);
  const index = content?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  const lesson = content?.lessons[index];
  if (!node || !content || !lesson) notFound();
  const after = content.lessons[index + 1];
  const next = after
    ? { href: `/roadmap/${nodeId}/${after.id}`, label: t.roadmap.nextLesson(after.title) }
    : { href: `/roadmap/${nodeId}`, label: t.roadmap.backChapter };

  return (
    <div className="page page--narrow">
      <div className="crumbs">
        <Link href="/roadmap">{t.nav.roadmap}</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/roadmap/${nodeId}`}>{node.title}</Link>
      </div>
      <p className="eyebrow" style={{ marginTop: 14 }}>
        {t.roadmap.lessonOf(index + 1, content.lessons.length, lesson.minutes)}
      </p>
      <h1>{lesson.title}</h1>
      <article className="prose lesson">
        <Markdown>{lesson.body}</Markdown>
      </article>

      <section className="section" aria-labelledby="checks-title">
        <h2 id="checks-title">{t.roadmap.check}</h2>
        <p className="lede">{t.roadmap.checkLede}</p>
        <ol className="checks">
          {lesson.checks.map((c) => (
            <li key={c.q}>
              <p className="checks__q">{c.q}</p>
              <details>
                <summary>{t.roadmap.showAnswer}</summary>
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
