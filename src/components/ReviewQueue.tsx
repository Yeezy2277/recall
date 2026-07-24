"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { reviewOrder, getConfidence } from "@/lib/progress";

type Item = { slug: string; prompt: string; kind: string };

export function ReviewQueue({ items }: { items: Item[] }) {
  const [queue, setQueue] = useState<Item[]>([]);

  useEffect(() => {
    setQueue(reviewOrder(items).slice(0, 6));
  }, [items]);

  if (queue.length === 0) return null;

  return (
    <section style={{ marginBottom: 34 }}>
      <div className="topbar">
        <h2 style={{ fontSize: "1.1rem", margin: 0 }}>Review next</h2>
        <Link href="/review">Start review session →</Link>
      </div>
      <ul className="q-list">
        {queue.map((q) => (
          <li key={q.slug} className="q-item">
            <Link href={`/q/${q.slug}`} style={{ flex: 1 }}>
              {q.prompt}
            </Link>
            <span className={`pill pill--${q.kind}`}>{q.kind}</span>
            <Conf slug={q.slug} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Conf({ slug }: { slug: string }) {
  const [c, setC] = useState<number | null>(null);
  useEffect(() => setC(getConfidence(slug)), [slug]);
  return <span className="tag">{c ? `${c}/5` : "new"}</span>;
}
