import { tracks, nodes, content, personalTopics } from "../../scripts/data/roadmap/index.mjs";
import { buildRoadmap, lessonCards, ROADMAP_TOPIC } from "@/core/roadmap";
import type { Library, Topic } from "@/core/content";

/** The roadmap, validated once per server process; a broken data file fails the build, not a page. */
export const roadmap = buildRoadmap({ tracks: [...tracks], nodes: [...nodes], content: [...content], personalTopics });
export { personalTopics };

/** Adds the lesson cards to the library under one topic, so review and search see them like any card. */
export function withRoadmap(lib: Library): Library {
  const cards = lessonCards(roadmap);
  if (cards.length === 0) return lib;
  const known = new Set(lib.questions.map((q) => q.slug));
  const fresh = cards.filter((c) => !known.has(c.slug));
  const topic: Topic = {
    slug: ROADMAP_TOPIC,
    title: "Roadmap lessons",
    description: "Cards from the lessons you've learned on the roadmap.",
    order: 50,
    code: "RM",
  };
  return {
    topics: [...lib.topics.filter((t) => t.slug !== ROADMAP_TOPIC), topic].sort((a, b) => a.order - b.order),
    questions: [...lib.questions, ...fresh],
    skipped: [...lib.skipped, ...cards.filter((c) => known.has(c.slug)).map((c) => `lesson card ${c.slug}: slug already in the library`)],
  };
}
