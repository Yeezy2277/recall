import { eq } from "drizzle-orm";
import { PaperSection } from "@/core/assess";
import type { Db } from "./client";
import { languageListening } from "./schema";

export type StoredListening = { moduleId: string; section: PaperSection; model: string; createdAt: number };

/** A stored listening check, or null; a row that no longer parses (an older shape) counts as missing and is rewritten. */
export async function readListening(db: Db, moduleId: string): Promise<StoredListening | null> {
  const [row] = await db.select().from(languageListening).where(eq(languageListening.moduleId, moduleId));
  if (!row) return null;
  const section = PaperSection.safeParse(row.section);
  return section.success ? { moduleId, section: section.data, model: row.model, createdAt: row.createdAt } : null;
}

/** Keeps the first check written when two requests race, so both readers see the same one. */
export async function saveListening(db: Db, s: StoredListening): Promise<StoredListening> {
  await db
    .insert(languageListening)
    .values({ moduleId: s.moduleId, section: s.section, model: s.model, createdAt: s.createdAt })
    .onConflictDoNothing({ target: languageListening.moduleId });
  return (await readListening(db, s.moduleId)) ?? s;
}

/** Drops a check so the next request writes a fresh one. */
export async function deleteListening(db: Db, moduleId: string): Promise<void> {
  await db.delete(languageListening).where(eq(languageListening.moduleId, moduleId));
}
