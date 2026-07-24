import Link from "next/link";
import { getTopics, getQuestions } from "@/lib/contentful";
import { ReviewQueue } from "@/components/ReviewQueue";
import { Search } from "@/components/Search";

export const revalidate = 60;

export default async function Home() {
  const [topics, questions] = await Promise.all([getTopics(), getQuestions()]);

  const countByTopic: Record<string, number> = {};
  for (const q of questions) {
    if (q.topic) countByTopic[q.topic.slug] = (countByTopic[q.topic.slug] ?? 0) + 1;
  }
  const items = questions.map((q) => ({ slug: q.slug, prompt: q.prompt, kind: q.kind }));
  // Lightweight projection for client-side search (no heavy `answer` field).
  const searchItems = questions.map((q) => ({
    slug: q.slug,
    prompt: q.prompt,
    kind: q.kind,
    topic: q.topic?.title ?? "",
    tags: q.tags,
    shortAnswer: q.shortAnswer,
  }));

  return (
    <main className="wrap">
      <div className="topbar">
        <h1>Recall</h1>
        <span className="muted">{questions.length} cards</span>
      </div>
      <p className="muted">
        Interview prep — repo deep-dives, behavioral STAR stories, and technical banks.
      </p>

      <Search items={searchItems} />
      <ReviewQueue items={items} />

      <h2 style={{ fontSize: "1.1rem" }}>Topics</h2>
      <div className="grid">
        {topics.map((t) => (
          <Link key={t.slug} href={`/topic/${t.slug}`} className="card">
            <h3>
              {t.emoji} {t.title}
            </h3>
            <p className="muted" style={{ margin: "4px 0 0", fontSize: "0.9rem" }}>
              {t.description}
            </p>
            <div className="tag" style={{ marginTop: 8 }}>
              {countByTopic[t.slug] ?? 0} cards
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
