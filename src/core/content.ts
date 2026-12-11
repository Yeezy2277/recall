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

/**
 * Which part of Recall a card belongs to. Interview prep is the default, so
 * every card written before the languages module keeps its meaning without a
 * field; language cards carry their track and the metadata below.
 */
export const DOMAINS = ["interview", "en", "fr", "de", "es", "pt"] as const;
export type Domain = (typeof DOMAINS)[number];
export type LangDomain = Exclude<Domain, "interview">;
export const LANG_DOMAINS = ["en", "fr", "de", "es", "pt"] as const satisfies readonly LangDomain[];
export const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
export type CefrLevel = (typeof CEFR_LEVELS)[number];
export const CARD_TYPES = ["etymology", "grammar", "false-friend", "en-upgrade", "dialogue", "pronunciation"] as const;
export type CardType = (typeof CARD_TYPES)[number];

export const EtymologyBridge = z
  .object({
    root: z.string().min(1),
    ru: z.string().min(1),
    en: z.string().min(1),
    es_pt: z.string().min(1),
    phoneticRule: z.string().min(1),
  })
  .partial()
  .refine((b) => Object.values(b).some(Boolean), "an etymology bridge needs at least one row");
export type EtymologyBridge = z.infer<typeof EtymologyBridge>;

/** English C1+ cards: the plain version, the upgrade, and where it lands. */
export const Upgrade = z.object({ b2: z.string().min(1), c1: z.string().min(1), context: z.string().min(1) });
export type Upgrade = z.infer<typeof Upgrade>;

export const MODULE_ID = /^(EN|FR|DE|ES|PT)-(A1|A2|B1|B2|C1)-\d{2,3}$/;

export type LangFields = {
  cefrLevel: CefrLevel;
  /** The syllabus module it was made in: FR-A1-02. */
  moduleId: string;
  cardType: CardType;
  etymologyBridge: EtymologyBridge | null;
  phoneticsHint: string | null;
  upgrade: Upgrade | null;
  /** Target-language text the card's speak button reads aloud. */
  say: string | null;
};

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
  /** Absent means interview prep. */
  domain?: Domain;
  /** Present on language cards only. */
  lang?: LangFields;
};

export function domainOf(q: Pick<Question, "domain">): Domain {
  return q.domain ?? "interview";
}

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
  drills: "DR",
  roadmap: "RM",
  "lang-en": "EN",
  "lang-fr": "FR",
  "lang-de": "DE",
  "lang-es": "ES",
  "lang-pt": "PT",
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
  domain: z.enum(DOMAINS).optional(),
  cefrLevel: z.enum(CEFR_LEVELS).optional(),
  moduleId: z.string().regex(MODULE_ID, "moduleId looks like FR-A1-02").optional(),
  cardType: z.enum(CARD_TYPES).optional(),
  etymologyBridge: EtymologyBridge.nullish(),
  phoneticsHint: z.string().min(1).nullish(),
  upgrade: Upgrade.nullish(),
  say: z.string().min(1).nullish(),
};

type LangInput = {
  domain?: Domain;
  cefrLevel?: CefrLevel;
  moduleId?: string;
  cardType?: CardType;
  etymologyBridge?: EtymologyBridge | null;
  phoneticsHint?: string | null;
  upgrade?: Upgrade | null;
  say?: string | null;
};

/**
 * The domain and language metadata of a parsed entry, or why it can't be
 * used: a language card needs its level, module and type, and its module must
 * be on its own track.
 */
export function readLang(f: LangInput): { domain?: Domain; lang?: LangFields } | { error: string } {
  const domain = f.domain ?? "interview";
  if (domain === "interview") return f.domain ? { domain } : {};
  if (!f.cefrLevel || !f.moduleId || !f.cardType) return { error: `a ${domain} card needs cefrLevel, moduleId and cardType` };
  if (!f.moduleId.startsWith(`${domain.toUpperCase()}-`)) return { error: `moduleId ${f.moduleId} is not on the ${domain} track` };
  return {
    domain,
    lang: {
      cefrLevel: f.cefrLevel,
      moduleId: f.moduleId,
      cardType: f.cardType,
      etymologyBridge: f.etymologyBridge ?? null,
      phoneticsHint: f.phoneticsHint ?? null,
      upgrade: f.upgrade ?? null,
      say: f.say ?? null,
    },
  };
}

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

  const questions: Question[] = [];
  for (const { id, f } of parsedQuestions) {
    const lang = readLang(f);
    if ("error" in lang) {
      skipped.push(`question ${id}: ${lang.error}`);
      continue;
    }
    questions.push({
      slug: f.slug,
      prompt: f.prompt,
      kind: f.kind,
      difficulty: f.difficulty,
      shortAnswer: cleanMarkdown(f.shortAnswer),
      answer: cleanMarkdown(f.answer),
      tags: f.tags,
      topic: (f.topic && topicById.get(f.topic.sys.id)?.slug) ?? null,
      related: f.related.map((l) => slugById.get(l.sys.id)).filter((s): s is string => Boolean(s)),
      ...lang,
    });
  }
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
    const lang = readLang(f);
    if ("error" in lang) {
      skipped.push(`question ${f.slug}: ${lang.error}`);
      continue;
    }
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
      ...lang,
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

/** One domain's slice of the library: its cards and the topics they use. */
export function forDomain(lib: Library, domain: Domain): Library {
  const questions = lib.questions.filter((q) => domainOf(q) === domain);
  const used = new Set(questions.map((q) => q.topic));
  return { topics: lib.topics.filter((t) => used.has(t.slug)), questions, skipped: lib.skipped };
}

/** Previous and next card inside the same topic, for card-to-card navigation. */
export function neighbours(lib: Library, slug: string): { prev: Question | null; next: Question | null } {
  const q = lib.questions.find((x) => x.slug === slug);
  if (!q) return { prev: null, next: null };
  const siblings = lib.questions.filter((x) => x.topic === q.topic);
  const i = siblings.findIndex((x) => x.slug === slug);
  return { prev: siblings[i - 1] ?? null, next: siblings[i + 1] ?? null };
}

// ---------------------------------------------------------------- drill cards from Docket

export const DRILLS_TOPIC = "drills";

const DrillCard = z.object({
  slug: z.string().regex(/^drill-\d+-\d+$/),
  prompt: z.string().min(1),
  shortAnswer: z.string().default(""),
  answer: z.string().default(""),
  difficulty: z.enum(DIFFICULTIES).catch("medium"),
  opportunity: z.object({ title: z.string(), kind: z.enum(["cfp", "hackathon"]), deadline: z.string().nullable(), url: z.string() }),
});

export const DrillFeed = z.object({ version: z.literal(1), cards: z.array(z.unknown()) });

function dayLabel(iso: string | null): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "no deadline";
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/**
 * Adds a "Drills" topic with cards for upcoming judging stints and talks,
 * pulled from Docket. They sit first: they have a date attached. A card whose
 * slug the library already has is skipped rather than shadowing it.
 */
export function withDrills(lib: Library, feed: unknown): Library {
  const parsed = DrillFeed.safeParse(feed);
  if (!parsed.success) return { ...lib, skipped: [...lib.skipped, `drills feed: ${issue(parsed.error)}`] };
  const skipped = [...lib.skipped];
  const known = new Set(lib.questions.map((q) => q.slug));
  const cards: Question[] = [];
  for (const raw of parsed.data.cards) {
    const c = DrillCard.safeParse(raw);
    if (!c.success) {
      skipped.push(`drill card: ${issue(c.error)}`);
      continue;
    }
    if (known.has(c.data.slug)) {
      skipped.push(`drill card ${c.data.slug}: slug already in the library`);
      continue;
    }
    known.add(c.data.slug);
    const o = c.data.opportunity;
    const what = o.kind === "cfp" ? "talk (CFP)" : "hackathon judging";
    cards.push({
      slug: c.data.slug,
      prompt: c.data.prompt,
      kind: "behavioral",
      difficulty: c.data.difficulty,
      shortAnswer: cleanMarkdown(c.data.shortAnswer),
      answer: `${cleanMarkdown(c.data.answer)}\n\n> For **${o.title}**, ${what}, deadline ${dayLabel(o.deadline)}.`,
      tags: ["drill", o.kind],
      topic: DRILLS_TOPIC,
      related: [],
    });
  }
  if (cards.length === 0) return { ...lib, skipped };
  const topic: Topic = {
    slug: DRILLS_TOPIC,
    title: "Drills",
    description: "Practice for upcoming judging stints and talks, written from each event's prep plan in Docket.",
    order: -1,
    code: topicCode(DRILLS_TOPIC),
  };
  const topics = [...lib.topics.filter((t) => t.slug !== DRILLS_TOPIC), topic];
  return finish(topics, [...cards, ...lib.questions], skipped);
}
