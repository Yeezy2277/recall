import { sql } from "drizzle-orm";
import { mergeProgress, type Progress } from "@/core/schedule";
import type { LogEntry } from "@/core/sync";
import type { Db } from "./client";
import { cardProgress, reviewLog } from "./schema";
import { resetLearning } from "./learning";

export async function readAll(db: Db): Promise<Progress> {
  const rows = await db.select().from(cardProgress);
  const out: Progress = {};
  for (const r of rows) out[r.slug] = { box: r.box, due: r.due, last: r.last, added: r.added, reps: r.reps, lapses: r.lapses };
  return out;
}

/**
 * Merges a device's cards into the stored progress (newer rating wins per
 * card), appends its log, and returns the merged whole for the device to adopt.
 * Only cards that actually change are written, so a routine sync of a large
 * cache costs one read and a few upserts.
 */
export async function syncProgress(db: Db, cards: Progress, log: readonly LogEntry[]): Promise<Progress> {
  const stored = await readAll(db);
  const merged = mergeProgress(stored, cards);
  const changed = Object.entries(merged).filter(([slug, st]) => stored[slug] !== st);
  for (const [slug, st] of changed) {
    await db
      .insert(cardProgress)
      .values({ slug, ...st, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: cardProgress.slug,
        set: { ...st, updatedAt: new Date() },
        // A concurrent sync from another device may have written something newer meanwhile.
        setWhere: sql`${cardProgress.last} < ${st.last}`,
      });
  }
  if (log.length) await db.insert(reviewLog).values(log.map((l) => ({ slug: l.slug, action: l.action, at: l.at })));
  return changed.length ? readAll(db) : merged;
}

/** Resets review progress and the roadmap with it: lessons learned without their cards would be a lie. */
export async function resetProgress(db: Db): Promise<void> {
  await db.delete(cardProgress);
  await resetLearning(db);
}
