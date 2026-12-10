import { eq } from "drizzle-orm";
import { Lesson, Verdict, type PracticeResult, type StoredLesson } from "@/core/tutor";
import { z } from "zod";
import type { Db } from "./client";
import { languageLessons, languagePractice, languageVideos } from "./schema";

/** A stored lesson, or null; a row that no longer parses (an older shape) counts as missing and is rewritten. */
export async function readLesson(db: Db, moduleId: string): Promise<StoredLesson | null> {
  const [row] = await db.select().from(languageLessons).where(eq(languageLessons.moduleId, moduleId));
  if (!row) return null;
  const lesson = Lesson.safeParse(row.lesson);
  return lesson.success ? { moduleId, lesson: lesson.data, model: row.model, createdAt: row.createdAt } : null;
}

/** Keeps the first lesson written when two requests race, so both readers see the same one. */
export async function saveLesson(db: Db, s: StoredLesson): Promise<StoredLesson> {
  await db
    .insert(languageLessons)
    .values({ moduleId: s.moduleId, lesson: s.lesson, model: s.model, createdAt: s.createdAt })
    .onConflictDoNothing({ target: languageLessons.moduleId });
  return (await readLesson(db, s.moduleId)) ?? s;
}

/** Drops a lesson so the next request writes a fresh one; its practice goes with it. */
export async function deleteLesson(db: Db, moduleId: string): Promise<void> {
  await db.delete(languagePractice).where(eq(languagePractice.moduleId, moduleId));
  await db.delete(languageLessons).where(eq(languageLessons.moduleId, moduleId));
}

const Stored = z.object({ answers: z.array(z.string()), results: z.array(Verdict) });

export async function readPractice(db: Db, moduleId: string): Promise<PracticeResult | null> {
  const [row] = await db.select().from(languagePractice).where(eq(languagePractice.moduleId, moduleId));
  if (!row) return null;
  const p = Stored.safeParse({ answers: row.answers, results: row.results });
  if (!p.success) return null;
  return { ...p.data, score: row.score, graded: row.graded === "claude" ? "claude" : "self", at: row.at };
}

export async function savePractice(db: Db, moduleId: string, p: PracticeResult): Promise<void> {
  const values = { answers: p.answers, results: p.results, score: p.score, graded: p.graded, at: p.at };
  await db.insert(languagePractice).values({ moduleId, ...values }).onConflictDoUpdate({ target: languagePractice.moduleId, set: values });
}

/** The lesson videos marked as unfit for a module. */
export async function readSkippedVideos(db: Db, moduleId: string): Promise<string[]> {
  const [row] = await db.select().from(languageVideos).where(eq(languageVideos.moduleId, moduleId));
  const ids = z.array(z.string()).safeParse(row?.skipped);
  return ids.success ? ids.data : [];
}

/** Marks one video unfit, or clears the list (`null`) to start over from the first candidate. */
export async function saveSkippedVideo(db: Db, moduleId: string, id: string | null): Promise<string[]> {
  const skipped = id === null ? [] : [...new Set([...(await readSkippedVideos(db, moduleId)), id])];
  const values = { skipped, at: Date.now() };
  await db.insert(languageVideos).values({ moduleId, ...values }).onConflictDoUpdate({ target: languageVideos.moduleId, set: values });
  return skipped;
}
