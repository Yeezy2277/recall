import { coverageDigest, type Attempt, type CoveredModule, type PaperContext } from "@/core/assess";
import { findModule, type LangModule } from "@/core/languages";
import { databaseAvailable, getDb, type Db } from "@/db/client";
import { readCurrentAttempt } from "@/db/assess";
import { readLesson } from "@/db/tutor";
import { courseLessons, syllabus, trackById } from "./languages";
import { getLibrary } from "./library";

/** A checkpoint or mock exam of the syllabus, or undefined. */
export function assessModule(id: string): LangModule | undefined {
  const m = findModule(syllabus, id);
  return m && m.kind !== "module" ? m : undefined;
}

/** What the paper's writer gets: each covered module's aim, its lesson (course or Claude's), its cards. */
export async function paperContext(m: LangModule, db: Db | null): Promise<PaperContext> {
  const track = trackById(m.track)!;
  const lib = await getLibrary();
  const covered: CoveredModule[] = await Promise.all(
    m.covers.map(async (id) => {
      const x = track.modules.find((y) => y.id === id);
      const lesson = courseLessons.get(id) ?? (db ? (await readLesson(db, id))?.lesson : undefined);
      return {
        id,
        title: x?.title ?? id,
        canDo: x?.align?.canDo ?? "",
        skills: x?.align?.skills ?? [],
        lesson: lesson ? { goal: lesson.goal, body: lesson.body } : null,
        cards: lib.questions.filter((q) => q.lang?.moduleId === id).map((q) => ({ prompt: q.prompt, shortAnswer: q.shortAnswer })),
      };
    }),
  );
  return { module: m, family: track.family, covered: coverageDigest(covered) };
}

export type AssessState = { database: boolean; attempt: Attempt | null; error: string | null };

/** The attempt the page shows; a database failure is reported, not thrown. */
export async function assessState(moduleId: string): Promise<AssessState> {
  if (!databaseAvailable()) return { database: false, attempt: null, error: null };
  try {
    return { database: true, attempt: await readCurrentAttempt(await getDb(), moduleId), error: null };
  } catch (e) {
    console.error(`[recall] attempt ${moduleId}: ${e instanceof Error ? e.message : "read failed"}`);
    return { database: true, attempt: null, error: "read_failed" };
  }
}
