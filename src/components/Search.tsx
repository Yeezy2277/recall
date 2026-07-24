"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type SearchItem = {
  slug: string;
  prompt: string;
  kind: string;
  topic: string;
  tags: string[];
  shortAnswer: string;
};

export function Search({ items }: { items: SearchItem[] }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const results = useMemo(() => {
    if (!query) return [];
    const terms = query.split(/\s+/);
    return items
      .map((it) => {
        const hay = `${it.prompt} ${it.shortAnswer} ${it.topic} ${it.tags.join(" ")}`.toLowerCase();
        const hits = terms.filter((t) => hay.includes(t)).length;
        // Rank: prompt matches beat body matches.
        const promptHits = terms.filter((t) => it.prompt.toLowerCase().includes(t)).length;
        return { it, score: hits === terms.length ? hits + promptHits : 0 };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 40)
      .map((r) => r.it);
  }, [query, items]);

  return (
    <div style={{ marginBottom: 28 }}>
      <input
        className="input"
        placeholder="Search all cards…  (e.g. closures, useEffect, CORS)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        autoComplete="off"
      />
      {query && (
        <ul className="q-list" style={{ marginTop: 12 }}>
          {results.length === 0 && <li className="muted">No matches for “{q}”.</li>}
          {results.map((r) => (
            <li key={r.slug} className="q-item">
              <Link href={`/q/${r.slug}`} style={{ flex: 1 }}>
                {r.prompt}
              </Link>
              <span className="tag">{r.topic}</span>
              <span className={`pill pill--${r.kind}`}>{r.kind}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
