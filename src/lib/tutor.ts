import { findModule, skillLabel, type LangModule } from "@/core/languages";
import type { LessonContext, PracticeResult, StoredLesson } from "@/core/tutor";
import { databaseAvailable, getDb } from "@/db/client";
import { readLesson, readPractice } from "@/db/tutor";
import { cheatsheet, syllabus, trackById } from "./languages";

/** A regular module of the syllabus (not a checkpoint or exam), or undefined. */
export function lessonModule(id: string): LangModule | undefined {
  const m = findModule(syllabus, id);
  return m?.kind === "module" ? m : undefined;
}

export function lessonContext(m: LangModule): LessonContext {
  const track = trackById(m.track)!;
  return {
    track,
    module: m,
    skills: (m.align?.skills ?? []).map((s) => `${s} (${skillLabel(track, s)})`),
    studied: track.modules.slice(0, track.modules.findIndex((x) => x.id === m.id)).filter((x) => x.kind === "module").map((x) => `${x.id} · ${x.title}`),
    cheatsheet: cheatsheet.filter((s) => s.tracks.includes(m.track)).map((s) => `${s.id}: ${s.title}`),
  };
}

export type LessonState = { database: boolean; lesson: StoredLesson | null; practice: PracticeResult | null; error: string | null };

/** What the module page shows: the stored lesson and last practice; a database failure is reported, not thrown. */
export async function lessonState(moduleId: string): Promise<LessonState> {
  if (!databaseAvailable()) return { database: false, lesson: null, practice: null, error: null };
  try {
    const db = await getDb();
    const [lesson, practice] = await Promise.all([readLesson(db, moduleId), readPractice(db, moduleId)]);
    return { database: true, lesson, practice, error: null };
  } catch (e) {
    console.error(`[recall] lesson ${moduleId}: ${e instanceof Error ? e.message : "read failed"}`);
    return { database: true, lesson: null, practice: null, error: "read_failed" };
  }
}
