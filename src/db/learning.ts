import { mergeLearning, type LearningBody } from "@/core/sync";
import type { Db } from "./client";
import { lessonProgress, nodeTests } from "./schema";

export async function readLearning(db: Db): Promise<LearningBody> {
  const [lessons, nodes] = await Promise.all([db.select().from(lessonProgress), db.select().from(nodeTests)]);
  return {
    lessons: Object.fromEntries(lessons.map((l) => [l.lessonId, l.at])),
    nodes: Object.fromEntries(nodes.map((n) => [n.nodeId, { at: n.at, score: n.score }])),
  };
}

/** Merges a device's learning state into the stored one and returns the result; writes only what changed. */
export async function syncLearning(db: Db, incoming: LearningBody): Promise<LearningBody> {
  const stored = await readLearning(db);
  const merged = mergeLearning(stored, incoming);
  for (const [lessonId, at] of Object.entries(merged.lessons)) {
    if (stored.lessons[lessonId] === at) continue;
    await db.insert(lessonProgress).values({ lessonId, at }).onConflictDoUpdate({ target: lessonProgress.lessonId, set: { at } });
  }
  for (const [nodeId, t] of Object.entries(merged.nodes)) {
    const cur = stored.nodes[nodeId];
    if (cur && cur.at === t.at && cur.score === t.score) continue;
    await db.insert(nodeTests).values({ nodeId, ...t }).onConflictDoUpdate({ target: nodeTests.nodeId, set: t });
  }
  return merged;
}

export async function resetLearning(db: Db): Promise<void> {
  await db.delete(lessonProgress);
  await db.delete(nodeTests);
}
