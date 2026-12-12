import { NextResponse } from "next/server";
import { gradeBody, openCount, parseGrades, PaperError, sectionResult, selfGrades, type ItemGrade, type SectionResult } from "@/core/assess";
import { TutorError } from "@/core/tutor";
import { apiError } from "@/lib/api";
import { askClaude } from "@/lib/claude";
import { listeningModule } from "@/lib/listening";
import { sameOrigin } from "@/lib/origin";
import { databaseAvailable, getDb } from "@/db/client";
import { readListening } from "@/db/listening";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

const NO_STORE = { "Cache-Control": "no-store" };

/**
 * Grades a module's listening check against the stored section: Claude
 * marks it, or the learner's own marks (`marks`) after seeing the key.
 * Nothing is kept — like role-play, retaking it is the practice.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Listening checks can only be graded from Recall itself.");
  const body = (await req.json().catch(() => null)) as { module?: unknown; answers?: unknown; marks?: unknown; reveal?: unknown } | null;
  const m = typeof body?.module === "string" ? listeningModule(body.module) : undefined;
  if (!m) return apiError(404, "unknown_module", "No such module.");
  if (!databaseAvailable()) return apiError(503, "no_database", "No database is configured, so there's no stored check to grade.");
  const db = await getDb();
  const stored = await readListening(db, m.id);
  if (!stored) return apiError(404, "no_listening", "This module has no listening check yet. Generate it first.");
  const section = stored.section;

  // The key is withheld from the browser until now, so revealing it is its own round-trip, not a client-side flag.
  if (body?.reveal === true) return NextResponse.json({ section }, { headers: NO_STORE });

  const answers = Array.isArray(body?.answers) && body.answers.every((a) => typeof a === "string") ? (body.answers as string[]) : null;
  if (!answers) return apiError(400, "invalid_body", "Send { module, answers }.");

  const marks = Array.isArray(body?.marks) && body.marks.every((x) => typeof x === "number") ? (body.marks as number[]) : null;
  const n = openCount(section);

  let open: ItemGrade[] = [];
  let graded: "claude" | "self" = "claude";
  if (marks) {
    if (marks.length !== n) return apiError(400, "invalid_marks", `Send one mark per open answer (${n}).`);
    open = selfGrades(marks);
    graded = "self";
  } else if (n > 0) {
    const res = await askClaude(gradeBody(m, section, answers), 110_000, "marking");
    if (!res.ok) return res.response;
    try {
      open = parseGrades(res.json, n);
    } catch (e) {
      if (e instanceof TutorError || e instanceof PaperError) return apiError(502, "marking_output", e.message);
      throw e;
    }
  }
  const result: SectionResult = sectionResult(section, answers, open, graded, Date.now());
  return NextResponse.json({ result }, { headers: NO_STORE });
}
