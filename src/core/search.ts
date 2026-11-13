/**
 * Search over the card index. Every term must match somewhere; matches in the
 * prompt rank above matches in the summary, topic or tags.
 */

export type SearchDoc = {
  slug: string;
  prompt: string;
  shortAnswer: string;
  topic: string;
  tags: readonly string[];
};

export function tokenize(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

export function search<T extends SearchDoc>(docs: readonly T[], query: string, limit = 30): T[] {
  const terms = tokenize(query);
  if (terms.length === 0) return [];
  const scored: { doc: T; score: number; i: number }[] = [];
  docs.forEach((doc, i) => {
    const prompt = doc.prompt.toLowerCase();
    const body = `${doc.shortAnswer} ${doc.topic} ${doc.tags.join(" ")}`.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (prompt.includes(t)) score += 3;
      else if (body.includes(t)) score += 1;
      else return;
    }
    if (doc.tags.some((tag) => terms.includes(tag.toLowerCase()))) score += 1;
    scored.push({ doc, score, i });
  });
  return scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map((s) => s.doc);
}
