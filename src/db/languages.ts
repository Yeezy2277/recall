import { mergeLanguages, type LanguageProgress } from "@/core/languages";
import type { Db } from "./client";
import { languageModules } from "./schema";

export async function readLanguages(db: Db): Promise<LanguageProgress> {
  const rows = await db.select().from(languageModules);
  return Object.fromEntries(rows.map((r) => [r.moduleId, { steps: r.steps, doneAt: r.doneAt, score: r.score, at: r.at }]));
}

/** Merges a device's (or the CLI's) module states into the stored ones; writes only rows that changed. */
export async function syncLanguages(db: Db, incoming: LanguageProgress): Promise<LanguageProgress> {
  const stored = await readLanguages(db);
  const merged = mergeLanguages(stored, incoming);
  for (const [moduleId, st] of Object.entries(merged)) {
    if (stored[moduleId] === st || stored[moduleId]?.at === st.at) continue;
    await db.insert(languageModules).values({ moduleId, ...st }).onConflictDoUpdate({ target: languageModules.moduleId, set: st });
  }
  return merged;
}
