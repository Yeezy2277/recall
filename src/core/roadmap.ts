import { z } from "zod";
import { DIFFICULTIES, type Question } from "./content";
import { LESSON_CARD_PREFIX } from "./schedule";

/**
 * The learning roadmap: a graph of skills from fundamentals to senior, each
 * node with lessons (read first), practice, a short test to skip it, and the
 * cards that keep it fresh. Pure: the data comes from scripts/data/roadmap,
 * progress is passed in.
 */

const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "ids are lowercase words joined by hyphens");

export const Track = z.object({ id, title: z.string().min(1), blurb: z.string().min(1) });
export type Track = z.infer<typeof Track>;

export const RoadmapNode = z.object({
  id,
  track: id,
  title: z.string().min(1),
  needs: z.array(id),
  cards: z
    .object({ topics: z.array(z.string()).optional(), tags: z.array(z.string()).optional(), slugs: z.array(z.string()).optional() })
    .optional(),
});
export type RoadmapNode = z.infer<typeof RoadmapNode>;

export const Lesson = z.object({
  id,
  title: z.string().min(1),
  minutes: z.number().int().min(1).max(60),
  body: z.string().min(50),
  /** Questions on understanding, answered right after reading. */
  checks: z.array(z.object({ q: z.string().min(5), a: z.string().min(5) })).min(1).max(4),
  /** What goes into spaced repetition once the lesson is learned. */
  cards: z
    .array(z.object({ prompt: z.string().min(5), shortAnswer: z.string().min(5), answer: z.string().min(5), difficulty: z.enum(DIFFICULTIES) }))
    .min(1)
    .max(6),
});
export type Lesson = z.infer<typeof Lesson>;

export const NodeContent = z.object({
  node: id,
  summary: z.string().min(20),
  lessons: z.array(Lesson).min(1),
  practice: z
    .array(z.object({ title: z.string().min(1), url: z.string().url(), difficulty: z.enum(DIFFICULTIES), why: z.string().min(5) }))
    .min(1),
  /** The skip test: answered in your own words, graded against `reference` and its key `points`. */
  quiz: z.array(z.object({ q: z.string().min(5), reference: z.string().min(10), points: z.array(z.string().min(3)).min(1) })).length(5),
});
export type NodeContent = z.infer<typeof NodeContent>;

/** `personalTopics`: your own story (projects, experience); never pulled onto skill nodes, not even by a tag. */
export type Roadmap = { tracks: Track[]; nodes: RoadmapNode[]; content: Map<string, NodeContent>; personalTopics: string[] };

/** Validates the whole roadmap: unknown references and cycles fail loudly, in the validator and the tests. */
export function buildRoadmap(raw: { tracks: unknown[]; nodes: unknown[]; content: unknown[]; personalTopics?: readonly string[] }): Roadmap {
  const tracks = z.array(Track).parse(raw.tracks);
  const nodes = z.array(RoadmapNode).parse(raw.nodes);
  const contents = z.array(NodeContent).parse(raw.content);
  const problems: string[] = [];

  const trackIds = new Set(tracks.map((t) => t.id));
  const nodeIds = new Set<string>();
  for (const n of nodes) {
    if (nodeIds.has(n.id)) problems.push(`node ${n.id} is defined twice`);
    nodeIds.add(n.id);
    if (!trackIds.has(n.track)) problems.push(`node ${n.id} is on unknown track ${n.track}`);
  }
  for (const n of nodes) for (const p of n.needs) if (!nodeIds.has(p)) problems.push(`node ${n.id} needs unknown node ${p}`);

  const content = new Map<string, NodeContent>();
  const lessonIds = new Set<string>();
  for (const c of contents) {
    if (!nodeIds.has(c.node)) problems.push(`content for unknown node ${c.node}`);
    if (content.has(c.node)) problems.push(`content for ${c.node} is defined twice`);
    for (const l of c.lessons) {
      if (l.id === "test") problems.push(`lesson ${c.node}/test: "test" is the skip-test page`);
      if (lessonIds.has(`${c.node}/${l.id}`)) problems.push(`lesson ${c.node}/${l.id} is defined twice`);
      lessonIds.add(`${c.node}/${l.id}`);
    }
    content.set(c.node, c);
  }

  const cycle = findCycle(nodes);
  if (cycle) problems.push(`prerequisites form a cycle: ${cycle.join(" → ")}`);
  if (problems.length) throw new Error(`Invalid roadmap:\n  - ${problems.join("\n  - ")}`);
  return { tracks, nodes, content, personalTopics: [...(raw.personalTopics ?? [])] };
}

function findCycle(nodes: readonly RoadmapNode[]): string[] | null {
  const needs = new Map(nodes.map((n) => [n.id, n.needs]));
  const state = new Map<string, "visiting" | "done">();
  const path: string[] = [];
  function visit(n: string): string[] | null {
    if (state.get(n) === "done") return null;
    if (state.get(n) === "visiting") return [...path.slice(path.indexOf(n)), n];
    state.set(n, "visiting");
    path.push(n);
    for (const p of needs.get(n) ?? []) {
      const c = visit(p);
      if (c) return c;
    }
    path.pop();
    state.set(n, "done");
    return null;
  }
  for (const n of nodes) {
    const c = visit(n.id);
    if (c) return c;
  }
  return null;
}

// ---------------------------------------------------------------- cards

export const ROADMAP_TOPIC = "roadmap";

/** Slug of a lesson's n-th card: stable while the lesson keeps its id and card order. */
export function lessonCardSlug(node: string, lesson: string, n: number): string {
  return `${LESSON_CARD_PREFIX}${node}-${lesson}-${n + 1}`;
}

/** Every lesson card as a library question, under one "Roadmap" topic. */
export function lessonCards(roadmap: Roadmap): Question[] {
  const out: Question[] = [];
  for (const node of roadmap.nodes) {
    const c = roadmap.content.get(node.id);
    if (!c) continue;
    for (const l of c.lessons) {
      l.cards.forEach((card, i) =>
        out.push({
          slug: lessonCardSlug(node.id, l.id, i),
          prompt: card.prompt,
          kind: "technical",
          difficulty: card.difficulty,
          shortAnswer: card.shortAnswer,
          answer: `${card.answer}\n\n> From the lesson **${l.title}** in *${node.title}*.`,
          tags: ["roadmap", node.id],
          topic: ROADMAP_TOPIC,
          related: [],
        }),
      );
    }
  }
  return out;
}

/**
 * Which existing cards belong to which node. Each card goes to one node at
 * most: an explicit slug wins over a tag, a tag over a topic, and inside a
 * rule the first node in roadmap order wins.
 */
export function assignCards(roadmap: Roadmap, questions: readonly Pick<Question, "slug" | "topic" | "tags">[]): Map<string, string[]> {
  const out = new Map<string, string[]>(roadmap.nodes.map((n) => [n.id, []]));
  const owner = new Map<string, string>();
  const claim = (slug: string, node: string) => {
    if (!owner.has(slug)) owner.set(slug, node);
  };
  for (const n of roadmap.nodes) for (const s of n.cards?.slugs ?? []) claim(s, n.id);
  const personal = new Set(roadmap.personalTopics);
  const general = questions.filter((q) => !q.topic || !personal.has(q.topic));
  for (const q of general) for (const n of roadmap.nodes) if (n.cards?.tags?.some((t) => q.tags.includes(t))) claim(q.slug, n.id);
  for (const q of general) for (const n of roadmap.nodes) if (q.topic && n.cards?.topics?.includes(q.topic)) claim(q.slug, n.id);
  for (const q of questions) {
    const n = owner.get(q.slug);
    if (n) out.get(n)!.push(q.slug);
  }
  // Lesson cards belong to their own node.
  for (const n of roadmap.nodes) {
    const c = roadmap.content.get(n.id);
    if (!c) continue;
    for (const l of c.lessons) l.cards.forEach((_, i) => out.get(n.id)!.push(lessonCardSlug(n.id, l.id, i)));
  }
  return out;
}

// ---------------------------------------------------------------- layout

export type Placed = { node: RoadmapNode; row: number; col: number };

/**
 * Rows inside a track: a node sits one row below its deepest prerequisite on
 * the same track (prerequisites elsewhere don't push it down), so each track
 * reads top to bottom as its own small tree.
 */
export function layoutTrack(roadmap: Roadmap, track: string): { placed: Placed[]; rows: number; cols: number } {
  const inTrack = roadmap.nodes.filter((n) => n.track === track);
  const ids = new Set(inTrack.map((n) => n.id));
  const depth = new Map<string, number>();
  const byId = new Map(inTrack.map((n) => [n.id, n]));
  const d = (n: RoadmapNode): number => {
    const known = depth.get(n.id);
    if (known !== undefined) return known;
    const local = n.needs.filter((p) => ids.has(p));
    const v = local.length ? 1 + Math.max(...local.map((p) => d(byId.get(p)!))) : 0;
    depth.set(n.id, v);
    return v;
  };
  const rows = new Map<number, RoadmapNode[]>();
  for (const n of inTrack) rows.set(d(n), [...(rows.get(d(n)) ?? []), n]);
  const placed: Placed[] = [];
  let cols = 0;
  for (const [row, list] of rows) {
    list.forEach((node, col) => placed.push({ node, row, col }));
    cols = Math.max(cols, list.length);
  }
  return { placed, rows: rows.size, cols };
}

// ---------------------------------------------------------------- progress

export type LearningState = {
  /** "node/lesson" → epoch ms when it was learned. */
  lessons: Record<string, number>;
  /** node → when its skip test was passed, and the score. */
  nodes: Record<string, { at: number; score: number }>;
};

export type NodeStatus = "soon" | "new" | "learning" | "done" | "tested";

export const NODE_STATUS_LABEL: Record<NodeStatus, string> = {
  soon: "Lessons coming",
  new: "Not started",
  learning: "In progress",
  done: "Learned",
  tested: "Tested out",
};

export type NodeProgress = { status: NodeStatus; lessonsDone: number; lessonsTotal: number };

/**
 * The light, serialisable shape client components get: structure plus lesson
 * ids and titles, no lesson bodies.
 */
export type OutlineNode = RoadmapNode & { lessons: { id: string; title: string }[] | null };

export function outline(roadmap: Roadmap): OutlineNode[] {
  return roadmap.nodes.map((n) => ({ ...n, lessons: roadmap.content.get(n.id)?.lessons.map((l) => ({ id: l.id, title: l.title })) ?? null }));
}

export function nodeProgress(node: OutlineNode, learning: LearningState): NodeProgress {
  const total = node.lessons?.length ?? 0;
  const done = node.lessons ? node.lessons.filter((l) => learning.lessons[`${node.id}/${l.id}`] !== undefined).length : 0;
  if (learning.nodes[node.id]) return { status: "tested", lessonsDone: done, lessonsTotal: total };
  if (!node.lessons) return { status: "soon", lessonsDone: 0, lessonsTotal: 0 };
  const status: NodeStatus = done === 0 ? "new" : done === total ? "done" : "learning";
  return { status, lessonsDone: done, lessonsTotal: total };
}

/** Whether a node counts as covered for the nodes that need it. */
export function isCovered(p: NodeProgress): boolean {
  return p.status === "done" || p.status === "tested";
}

/**
 * Where to continue: the first unlearned lesson in a node already started,
 * else in the first node (roadmap order) with lessons whose prerequisites are
 * covered or have no lessons yet (so a missing chapter never blocks the path).
 */
export function nextLesson(nodes: readonly OutlineNode[], learning: LearningState): { node: OutlineNode; lesson: { id: string; title: string } } | null {
  const progress = new Map(nodes.map((n) => [n.id, nodeProgress(n, learning)]));
  const firstOpen = (n: OutlineNode) => n.lessons?.find((l) => learning.lessons[`${n.id}/${l.id}`] === undefined);
  const started = nodes.find((n) => progress.get(n.id)?.status === "learning");
  if (started) {
    const lesson = firstOpen(started);
    if (lesson) return { node: started, lesson };
  }
  for (const n of nodes) {
    if (progress.get(n.id)?.status !== "new") continue;
    const ready = n.needs.every((need) => {
      const q = progress.get(need);
      return !q || isCovered(q) || q.status === "soon";
    });
    const lesson = firstOpen(n);
    if (ready && lesson) return { node: n, lesson };
  }
  return null;
}

/** Test result: passed with at least 4 of 5 right. */
export const PASS_MARK = 4;
export function passed(correct: readonly boolean[]): boolean {
  return correct.filter(Boolean).length >= PASS_MARK;
}
