import { findModule, skillLabel, type LangModule } from "@/core/languages";
import type { Lesson, LessonContext, LessonSource, LessonVideo, PracticeResult, StoredLesson } from "@/core/tutor";
import { databaseAvailable, getDb } from "@/db/client";
import { readLesson, readPractice, readSkippedVideos } from "@/db/tutor";
import type { Db } from "@/db/client";
import { cheatsheet, courseLessons, courseVideos, syllabus, trackById } from "./languages";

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

export type ShownLesson = { lesson: Lesson; source: LessonSource; createdAt: number | null };

const course = (moduleId: string): ShownLesson | null => {
  const lesson = courseLessons.get(moduleId);
  return lesson ? { lesson, source: "course", createdAt: null } : null;
};
const fromDb = (s: StoredLesson | null): ShownLesson | null => (s ? { lesson: s.lesson, source: "claude", createdAt: s.createdAt } : null);

/** The lesson for a module: the pre-written one, else one Claude wrote and the database kept. */
export async function findLesson(db: Db | null, moduleId: string): Promise<ShownLesson | null> {
  return course(moduleId) ?? (db ? fromDb(await readLesson(db, moduleId)) : null);
}

export type LessonState = {
  database: boolean;
  lesson: ShownLesson | null;
  practice: PracticeResult | null;
  /** Video candidates for the lesson, and the ones marked unfit. */
  videos: readonly LessonVideo[];
  skipped: string[];
  error: string | null;
};

/** What the module page shows: the lesson and the last practice; a database failure is reported, not thrown. */
export async function lessonState(moduleId: string): Promise<LessonState> {
  const videos = courseVideos.get(moduleId) ?? [];
  if (!databaseAvailable()) return { database: false, lesson: course(moduleId), practice: null, videos, skipped: [], error: null };
  try {
    const db = await getDb();
    const [stored, practice, skipped] = await Promise.all([readLesson(db, moduleId), readPractice(db, moduleId), readSkippedVideos(db, moduleId)]);
    const shown = course(moduleId) ?? fromDb(stored);
    // A Claude lesson left over from before the course one: its practice answered other tasks.
    const stale = shown?.source === "course" && stored !== null;
    return { database: true, lesson: shown, practice: stale ? null : practice, videos, skipped, error: null };
  } catch (e) {
    console.error(`[recall] lesson ${moduleId}: ${e instanceof Error ? e.message : "read failed"}`);
    return { database: true, lesson: course(moduleId), practice: null, videos, skipped: [], error: course(moduleId) ? null : "read_failed" };
  }
}
