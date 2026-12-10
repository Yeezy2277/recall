import { NextResponse } from "next/server";
import { LessonRequest, TUTOR_MODEL, TutorError, lessonBody, parseLesson, type StoredLesson } from "@/core/tutor";
import { apiError } from "@/lib/api";
import { askClaude } from "@/lib/claude";
import { sameOrigin } from "@/lib/origin";
import { courseLessons } from "@/lib/languages";
import { lessonContext, lessonModule } from "@/lib/tutor";
import { databaseAvailable, getDb } from "@/db/client";
import { deleteLesson, readLesson, saveLesson } from "@/db/tutor";

export const dynamic = "force-dynamic";
// Writing a lesson takes Claude a minute or two.
export const maxDuration = 300;

const NO_STORE = { "Cache-Control": "no-store" };

/**
 * Writes the module's lesson with Claude and stores it, or returns the stored
 * one. `fresh: true` drops the stored lesson (and its practice) first. The
 * module page reads the stored lesson itself and renders its markdown on the
 * server; this answer is for callers without a database.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Lessons can only be requested from Recall itself.");
  const body = (await req.json().catch(() => null)) as { fresh?: unknown } | null;
  const parsed = LessonRequest.safeParse(body);
  const m = parsed.success ? lessonModule(parsed.data.module) : undefined;
  if (!m) return apiError(404, "unknown_module", "No such lesson module.");
  const course = courseLessons.get(m.id);
  if (course) return NextResponse.json({ lesson: course, stored: true, source: "course" }, { headers: NO_STORE });
  const fresh = body?.fresh === true;
  const db = databaseAvailable() ? await getDb() : null;

  if (db) {
    if (fresh) await deleteLesson(db, m.id);
    else {
      const stored = await readLesson(db, m.id);
      if (stored) return NextResponse.json({ lesson: stored.lesson, stored: true }, { headers: NO_STORE });
    }
  }

  const res = await askClaude(lessonBody(lessonContext(m)), 290_000, "lesson");
  if (!res.ok) return res.response;
  let lesson;
  try {
    lesson = parseLesson(res.json);
  } catch (e) {
    if (e instanceof TutorError) return apiError(502, "lesson_output", e.message);
    throw e;
  }
  const s: StoredLesson = { moduleId: m.id, lesson, model: TUTOR_MODEL, createdAt: Date.now() };
  const saved = db ? await saveLesson(db, s) : s;
  return NextResponse.json({ lesson: saved.lesson, stored: Boolean(db) }, { headers: NO_STORE });
}
