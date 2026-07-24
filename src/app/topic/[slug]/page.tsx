import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopics, getQuestionsByTopic } from "@/lib/contentful";

export const revalidate = 60;

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [topics, questions] = await Promise.all([getTopics(), getQuestionsByTopic(slug)]);
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) notFound();

  return (
    <main className="wrap">
      <div className="topbar">
        <Link href="/">← Home</Link>
        <span className="muted">{questions.length} cards</span>
      </div>
      <h1>
        {topic.emoji} {topic.title}
      </h1>
      {topic.description && <p className="muted">{topic.description}</p>}

      <ul className="q-list" style={{ marginTop: 20 }}>
        {questions.map((q) => (
          <li key={q.slug} className="q-item">
            <Link href={`/q/${q.slug}`} style={{ flex: 1 }}>
              {q.prompt}
            </Link>
            <span className={`pill pill--${q.kind}`}>{q.kind}</span>
          </li>
        ))}
      </ul>
      {questions.length === 0 && <p className="muted">No cards here yet.</p>}
    </main>
  );
}
