import { z } from "zod";

/**
 * The card library and how it's built from either source: the Contentful
 * Delivery API (production) or the dataset in `scripts/data` (zero-config dev,
 * CI and tests). Both go through the same schemas, so a malformed entry is
 * skipped with a reason instead of breaking a page.
 */

export const KINDS = ["technical", "behavioral", "repo"] as const;
export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
export type Kind = (typeof KINDS)[number];
export type Difficulty = (typeof DIFFICULTIES)[number];

export type Topic = { slug: string; title: string; description: string; order: number; code: string };

export type Question = {
  slug: string;
  prompt: string;
  kind: Kind;
  difficulty: Difficulty;
  shortAnswer: string;
  answer: string;
  tags: string[];
  topic: string | null;
  related: string[];
};

export type Library = { topics: Topic[]; questions: Question[]; skipped: string[] };

/** The light projection sent to client components (no long answers). */
export type CardIndexItem = Pick<Question, "slug" | "prompt" | "kind" | "difficulty" | "shortAnswer" | "tags" | "topic">;

// Two-letter catalogue codes, used instead of emoji as each topic's mark.
const CODES: Record<string, string> = {
  "my-repos": "RP",
  "my-experience": "XP",
  behavioral: "BH",
  javascript: "JS",
  typescript: "TS",
  react: "RE",
  cicd: "CI",
  "system-design": "SD",
  "interview-meta": "IM",
  "web-performance": "WP",
  accessibility: "AX",
  security: "SC",
  contentful: "CF",
  nextjs: "NX",
};

export function topicCode(slug: string): string {
  return CODES[slug] ?? slug.replace(/[^a-z]/gi, "").slice(0, 2).toUpperCase();
}

/** Card bodies flag pitfalls with a warning emoji; render them as a text label. */
export function cleanMarkdown(md: string): string {
  return md.replace(/^(\s*>\s*)⚠️\s*/gm, "$1**Careful:** ").replace(/⚠️\s?/g, "");
}

const TopicFields = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().default(""),
  order: z.number().optional().default(100),
});

const BaseQuestion = {
  prompt: z.string().min(1),
  slug: z.string().min(1),
  kind: z.enum(KINDS).catch("technical"),
  difficulty: z.enum(DIFFICULTIES).catch("medium"),
  shortAnswer: z.string().optional().default(""),
  answer: z.string().optional().default(""),
  tags: z.array(z.string()).optional().default([]),
};

const Link = z.object({ sys: z.object({ id: z.string() }) });

const CdaQuestionFields = z.object({
  ...BaseQuestion,
  topic: Link.optional(),
  related: z.array(Link).optional().default([]),
});

const RepoQuestion = z.object({
  ...BaseQuestion,
  topic: z.string().optional(),
  related: z.array(z.string()).optional().default([]),
});

export const CdaCollection = z.object({
  items: z.array(z.object({ sys: z.object({ id: z.string() }), fields: z.record(z.unknown()) })),
  total: z.number(),
});
export type CdaCollection = z.infer<typeof CdaCollection>;

function toTopic(f: z.infer<typeof TopicFields>): Topic {
  return { slug: f.slug, title: f.title, description: f.description, order: f.order, code: topicCode(f.slug) };
}

function finish(topics: Topic[], questions: Question[], skipped: string[]): Library {
  topics.sort((a, b) => a.order - b.order);
  const rank = new Map(topics.map((t, i) => [t.slug, i]));
  const known = new Set(questions.map((q) => q.slug));
  const ordered = questions
    .map((q, i) => ({ q: { ...q, related: q.related.filter((r) => known.has(r) && r !== q.slug) }, i }))
    // Group by topic order, keep source order inside a topic.
    .sort((a, b) => (rank.get(a.q.topic ?? "") ?? 999) - (rank.get(b.q.topic ?? "") ?? 999) || a.i - b.i)
    .map((x) => x.q);
  return { topics, questions: ordered, skipped };
}

function issue(err: z.ZodError): string {
  return err.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
}

/** Builds the library from two CDA `entries` responses (include=0, links by id). */
export function fromCda(topicRes: CdaCollection, questionRes: CdaCollection): Library {
  const skipped: string[] = [];
  const topicById = new Map<string, Topic>();
  for (const item of topicRes.items) {
    const parsed = TopicFields.safeParse(item.fields);
    if (parsed.success) topicById.set(item.sys.id, toTopic(parsed.data));
    else skipped.push(`topic ${item.sys.id}: ${issue(parsed.error)}`);
  }

  const parsedQuestions: { id: string; f: z.infer<typeof CdaQuestionFields> }[] = [];
  for (const item of questionRes.items) {
    const parsed = CdaQuestionFields.safeParse(item.fields);
    if (parsed.success) parsedQuestions.push({ id: item.sys.id, f: parsed.data });
    else skipped.push(`question ${item.sys.id}: ${issue(parsed.error)}`);
  }
  const slugById = new Map(parsedQuestions.map((q) => [q.id, q.f.slug]));

  const questions = parsedQuestions.map(({ f }): Question => ({
    slug: f.slug,
    prompt: f.prompt,
    kind: f.kind,
    difficulty: f.difficulty,
    shortAnswer: cleanMarkdown(f.shortAnswer),
    answer: cleanMarkdown(f.answer),
    tags: f.tags,
    topic: (f.topic && topicById.get(f.topic.sys.id)?.slug) ?? null,
    related: f.related.map((l) => slugById.get(l.sys.id)).filter((s): s is string => Boolean(s)),
  }));
  return finish([...topicById.values()], questions, skipped);
}

/** Builds the library from the repo dataset (`scripts/data/index.mjs`). */
export function fromRepo(rawTopics: readonly unknown[], rawQuestions: readonly unknown[]): Library {
  const skipped: string[] = [];
  const topics: Topic[] = [];
  for (const t of rawTopics) {
    const parsed = TopicFields.safeParse(t);
    if (parsed.success) topics.push(toTopic(parsed.data));
    else skipped.push(`topic: ${issue(parsed.error)}`);
  }
  const topicSlugs = new Set(topics.map((t) => t.slug));
  const questions: Question[] = [];
  for (const q of rawQuestions) {
    const parsed = RepoQuestion.safeParse(q);
    if (!parsed.success) {
      skipped.push(`question: ${issue(parsed.error)}`);
      continue;
    }
    const f = parsed.data;
    questions.push({
      slug: f.slug,
      prompt: f.prompt,
      kind: f.kind,
      difficulty: f.difficulty,
      shortAnswer: cleanMarkdown(f.shortAnswer),
      answer: cleanMarkdown(f.answer),
      tags: f.tags,
      topic: f.topic && topicSlugs.has(f.topic) ? f.topic : null,
      related: f.related,
    });
  }
  return finish(topics, questions, skipped);
}

export function toIndex(lib: Library): CardIndexItem[] {
  return lib.questions.map(({ slug, prompt, kind, difficulty, shortAnswer, tags, topic }) => ({
    slug,
    prompt,
    kind,
    difficulty,
    shortAnswer,
    tags,
    topic,
  }));
}

/** Previous and next card inside the same topic, for card-to-card navigation. */
export function neighbours(lib: Library, slug: string): { prev: Question | null; next: Question | null } {
  const q = lib.questions.find((x) => x.slug === slug);
  if (!q) return { prev: null, next: null };
  const siblings = lib.questions.filter((x) => x.topic === q.topic);
  const i = siblings.findIndex((x) => x.slug === slug);
  return { prev: siblings[i - 1] ?? null, next: siblings[i + 1] ?? null };
}
