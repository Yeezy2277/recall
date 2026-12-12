import { coverageDigest, publicSection, type CoveredModule, type PublicSection } from "@/core/assess";
import { findModule, type LangModule } from "@/core/languages";
import type { ListeningContext } from "@/core/listening";
import { databaseAvailable, getDb } from "@/db/client";
import { readLesson } from "@/db/tutor";
import { readListening } from "@/db/listening";
import { getLibrary } from "./library";
import { courseLessons, syllabus, trackById } from "./languages";

/** A regular module of the syllabus (not a checkpoint or exam), or undefined. */
export function listeningModule(id: string): LangModule | undefined {
  const m = findModule(syllabus, id);
  return m?.kind === "module" ? m : undefined;
}

/** This module alone, as listeningBody's covered material — never a wider level's vocabulary. */
export async function listeningContext(m: LangModule): Promise<ListeningContext> {
  const track = trackById(m.track)!;
  const lib = await getLibrary();
  const cards = lib.questions.filter((q) => q.lang?.moduleId === m.id).map((q) => ({ prompt: q.prompt, shortAnswer: q.shortAnswer }));
  const course = courseLessons.get(m.id);
  const stored = !course && databaseAvailable() ? await readLesson(await getDb(), m.id) : null;
  const lesson = course ?? stored?.lesson ?? null;
  const covered: CoveredModule = {
    id: m.id,
    title: m.title,
    canDo: m.align?.canDo ?? "",
    skills: m.align?.skills ?? [],
    lesson: lesson ? { goal: lesson.goal, body: lesson.body } : null,
    cards,
  };
  return { module: m, family: track.family, covered: coverageDigest([covered]) };
}

export type ListeningState = { database: boolean; section: PublicSection | null; error: string | null };

/** What the module page shows: the stored check, keys withheld — a database failure is reported, not thrown. */
export async function listeningState(moduleId: string): Promise<ListeningState> {
  if (!databaseAvailable()) return { database: false, section: null, error: null };
  try {
    const db = await getDb();
    const stored = await readListening(db, moduleId);
    return { database: true, section: stored ? publicSection(stored.section) : null, error: null };
  } catch (e) {
    console.error(`[recall] listening ${moduleId}: ${e instanceof Error ? e.message : "read failed"}`);
    return { database: true, section: null, error: "read_failed" };
  }
}
