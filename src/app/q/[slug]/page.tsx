import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuestion } from "@/lib/contentful";
import { Markdown } from "@/components/Markdown";
import { Confidence } from "@/components/Confidence";

export const revalidate = 60;

export default async function QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = await getQuestion(slug);
  if (!q) notFound();

  return (
    <main className="wrap">
      <div className="topbar">
        <Link href={q.topic ? `/topic/${q.topic.slug}` : "/"}>
          ← {q.topic ? q.topic.title : "Home"}
        </Link>
        <span className={`pill pill--${q.kind}`}>{q.kind}</span>
      </div>

      <h1 style={{ fontSize: "1.5rem" }}>{q.prompt}</h1>

      {q.shortAnswer && (
        <div className="short">
          <strong>TL;DR — </strong>
          {q.shortAnswer}
        </div>
      )}

      {q.answer && <Markdown>{q.answer}</Markdown>}

      {q.tags.length > 0 && (
        <div className="row" style={{ marginTop: 16 }}>
          {q.tags.map((t) => (
            <span key={t} className="tag">
              #{t}
            </span>
          ))}
        </div>
      )}

      <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "24px 0" }} />
      <Confidence slug={q.slug} />

      {q.related.length > 0 && (
        <section style={{ marginTop: 26 }}>
          <h2 style={{ fontSize: "1rem" }}>Related</h2>
          <ul className="q-list">
            {q.related.map((r) => (
              <li key={r.slug} className="q-item">
                <Link href={`/q/${r.slug}`} style={{ flex: 1 }}>
                  {r.prompt}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
