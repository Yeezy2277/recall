import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { ATTEMPT_STATUSES, Paper, SectionResult, blankAttempt, fitDraft, type Attempt } from "@/core/assess";
import type { Db } from "./client";
import { languageAttempts } from "./schema";

type Row = typeof languageAttempts.$inferSelect;

const Stored = z.object({
  paper: Paper,
  answers: z.array(z.array(z.string())),
  plays: z.array(z.array(z.number())),
  revealed: z.array(z.boolean()),
  results: z.array(SectionResult.nullable()),
  status: z.enum(ATTEMPT_STATUSES),
});

/** A row as an Attempt; one that no longer parses (an older shape) is skipped like a missing one. */
function toAttempt(r: Row): Attempt | null {
  const p = Stored.safeParse(r);
  if (!p.success) return null;
  const { answers, plays } = fitDraft(p.data.paper, p.data.answers, p.data.plays);
  const n = p.data.paper.sections.length;
  return {
    id: r.id,
    moduleId: r.moduleId,
    paper: p.data.paper,
    answers,
    plays,
    revealed: Array.from({ length: n }, (_, i) => p.data.revealed[i] ?? false),
    results: Array.from({ length: n }, (_, i) => p.data.results[i] ?? null),
    status: p.data.status,
    score: r.score,
    createdAt: r.createdAt,
    finishedAt: r.finishedAt,
  };
}

/** The attempt the module page shows: the open one, else the latest finished one. Abandoned ones don't show. */
export async function readCurrentAttempt(db: Db, moduleId: string): Promise<Attempt | null> {
  const rows = await db.select().from(languageAttempts).where(eq(languageAttempts.moduleId, moduleId)).orderBy(desc(languageAttempts.createdAt), desc(languageAttempts.id)).limit(10);
  const open = rows.find((r) => r.status === "open");
  if (open) return toAttempt(open);
  const done = rows.find((r) => r.status === "done");
  return done ? toAttempt(done) : null;
}

export async function readOpenAttempt(db: Db, moduleId: string): Promise<Attempt | null> {
  const [row] = await db
    .select()
    .from(languageAttempts)
    .where(and(eq(languageAttempts.moduleId, moduleId), eq(languageAttempts.status, "open")));
  return row ? toAttempt(row) : null;
}

export async function readAttempt(db: Db, id: number): Promise<Attempt | null> {
  const [row] = await db.select().from(languageAttempts).where(eq(languageAttempts.id, id));
  return row ? toAttempt(row) : null;
}

/**
 * Stores a new paper as the module's open attempt. When another request set
 * one first (the unique open index), that one wins and is returned, so both
 * tabs take the same paper.
 */
export async function createAttempt(db: Db, moduleId: string, paper: Paper, model: string, now: number): Promise<Attempt> {
  await db
    .insert(languageAttempts)
    .values({ moduleId, paper, ...blankAttempt(paper), status: "open", score: null, model, createdAt: now, updatedAt: now, finishedAt: null })
    .onConflictDoNothing();
  const open = await readOpenAttempt(db, moduleId);
  if (!open) throw new Error(`The attempt for ${moduleId} wasn't stored.`);
  return open;
}

/** Writes the parts of an attempt that changed. */
export async function updateAttempt(db: Db, a: Attempt, now: number): Promise<Attempt> {
  await db
    .update(languageAttempts)
    .set({ answers: a.answers, plays: a.plays, revealed: a.revealed, results: a.results, status: a.status, score: a.score, finishedAt: a.finishedAt, updatedAt: now })
    .where(eq(languageAttempts.id, a.id));
  return a;
}
