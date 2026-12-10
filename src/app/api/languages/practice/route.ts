import { NextResponse } from "next/server";
import { PracticeRequest, TutorError, parsePractice, practiceBody, score, selfResults, type PracticeResult } from "@/core/tutor";
import { apiError } from "@/lib/api";
import { askClaude } from "@/lib/claude";
import { sameOrigin } from "@/lib/origin";
import { findLesson, lessonModule } from "@/lib/tutor";
import { databaseAvailable, getDb } from "@/db/client";
import { deleteLesson, savePractice } from "@/db/tutor";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

/**
 * Grades the five practice answers of a stored lesson with Claude, or saves
 * the learner's own marks (`marks`) when Claude isn't connected, and keeps the
 * attempt. The page ticks the practice step.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Practice can only be graded from Recall itself.");
  const parsed = PracticeRequest.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError(400, "invalid_body", "Send { module, answers } with five answers.");
  const m = lessonModule(parsed.data.module);
  if (!m) return apiError(404, "unknown_module", "No such lesson module.");
  if (!databaseAvailable()) return apiError(503, "no_database", "No database is configured, so there's no stored lesson to practise.");
  const db = await getDb();
  const stored = await findLesson(db, m.id);
  if (!stored) return apiError(404, "no_lesson", "This module has no lesson yet. Write it first.");

  const { answers, marks } = parsed.data;
  let result: PracticeResult;
  if (marks) {
    const results = selfResults(marks);
    result = { answers, results, score: score(results), graded: "self", at: Date.now() };
  } else {
    const res = await askClaude(practiceBody(m, stored.lesson, answers), 110_000, "grading");
    if (!res.ok) return res.response;
    try {
      const results = parsePractice(res.json);
      result = { answers, results, score: score(results), graded: "claude", at: Date.now() };
    } catch (e) {
      if (e instanceof TutorError) return apiError(502, "grading_output", e.message);
      throw e;
    }
  }
  // The course lesson replaces one Claude wrote earlier; drop that and its old practice.
  if (stored.source === "course") await deleteLesson(db, m.id);
  await savePractice(db, m.id, result);
  return NextResponse.json({ practice: result }, { headers: { "Cache-Control": "no-store" } });
}
