import { createClient, type Entry } from "contentful";

/**
 * Read-only Contentful access for Recall. Uses the delivery SDK so entry links
 * (a question's `topic` and `related` questions) resolve automatically.
 */

const space = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

export const REVALIDATE = 60;

export type Topic = {
  id: string;
  title: string;
  slug: string;
  emoji: string;
  description: string;
  order: number;
};

export type QuestionRef = { slug: string; prompt: string };

export type Question = {
  id: string;
  slug: string;
  prompt: string;
  kind: "technical" | "behavioral" | "repo";
  difficulty: "easy" | "medium" | "hard";
  shortAnswer: string;
  answer: string;
  tags: string[];
  topic: { slug: string; title: string; emoji: string } | null;
  related: QuestionRef[];
};

function client() {
  // Returns null when unconfigured so `next build` / CI succeed without creds.
  if (!space || !accessToken) return null;
  return createClient({ space, accessToken, environment });
}

function s(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}

function mapTopic(e: Entry<any>): Topic {
  const f = e.fields as any;
  return {
    id: e.sys.id,
    title: s(f.title),
    slug: s(f.slug),
    emoji: s(f.emoji),
    description: s(f.description),
    order: typeof f.order === "number" ? f.order : 100,
  };
}

function mapQuestion(e: Entry<any>): Question {
  const f = e.fields as any;
  const topicEntry = f.topic;
  return {
    id: e.sys.id,
    slug: s(f.slug),
    prompt: s(f.prompt),
    kind: (s(f.kind, "technical") as Question["kind"]),
    difficulty: (s(f.difficulty, "medium") as Question["difficulty"]),
    shortAnswer: s(f.shortAnswer),
    answer: s(f.answer),
    tags: Array.isArray(f.tags) ? (f.tags as string[]) : [],
    topic: topicEntry?.fields
      ? { slug: s(topicEntry.fields.slug), title: s(topicEntry.fields.title), emoji: s(topicEntry.fields.emoji) }
      : null,
    related: Array.isArray(f.related)
      ? (f.related as any[])
          .filter((r) => r?.fields)
          .map((r) => ({ slug: s(r.fields.slug), prompt: s(r.fields.prompt) }))
      : [],
  };
}

export async function getTopics(): Promise<Topic[]> {
  const c = client();
  if (!c) return [];
  try {
    const res = await c.getEntries({ content_type: "prepTopic", order: ["fields.order"], limit: 200 });
    return res.items.map(mapTopic);
  } catch {
    return [];
  }
}

export async function getQuestions(): Promise<Question[]> {
  const c = client();
  if (!c) return [];
  try {
    const res = await c.getEntries({ content_type: "prepQuestion", include: 2, limit: 500 });
    return res.items.map(mapQuestion);
  } catch {
    return [];
  }
}

export async function getQuestionsByTopic(topicSlug: string): Promise<Question[]> {
  const all = await getQuestions();
  return all.filter((q) => q.topic?.slug === topicSlug);
}

export async function getQuestion(slug: string): Promise<Question | null> {
  const c = client();
  if (!c) return null;
  try {
    const res = await c.getEntries({
      content_type: "prepQuestion",
      "fields.slug": slug,
      include: 2,
      limit: 1,
    });
    const item = res.items[0];
    return item ? mapQuestion(item) : null;
  } catch {
    return null;
  }
}
