import { NextResponse } from "next/server";
import {
  AttemptRequest,
  PaperError,
  attemptScore,
  fitDraft,
  gradeBody,
  openCount,
  paperBody,
  parseGrades,
  parsePaper,
  publicAttempt,
  sectionResult,
  selfGrades,
  specFor,
  type Attempt,
  type ItemGrade,
} from "@/core/assess";
import { recordAudit, recordExam, type LangModule, type ModuleState } from "@/core/languages";
import { TUTOR_MODEL, TutorError } from "@/core/tutor";
import { apiError } from "@/lib/api";
import { assessModule, paperContext } from "@/lib/assess";
import { askClaude } from "@/lib/claude";
import { sameOrigin } from "@/lib/origin";
import { databaseAvailable, getDb, type Db } from "@/db/client";
import { createAttempt, readAttempt, readOpenAttempt, updateAttempt } from "@/db/assess";
import { readLanguages, syncLanguages } from "@/db/languages";

export const dynamic = "force-dynamic";
// Setting a mock takes Claude a few minutes; 300 is the Hobby plan's ceiling.
export const maxDuration = 300;

const NO_STORE = { "Cache-Control": "no-store" };
const reply = (a: Attempt, progress?: ModuleState) => NextResponse.json({ attempt: publicAttempt(a), progress: progress ?? null }, { headers: NO_STORE });

function claudeError(e: unknown, code: string) {
  if (e instanceof TutorError || e instanceof PaperError) return apiError(502, code, e.message);
  throw e;
}

/** The finished attempt's score goes into language_modules like any other result, by the module's own rule. */
async function record(db: Db, m: LangModule, a: Attempt, now: number): Promise<ModuleState | undefined> {
  const s = attemptScore(m, a.results);
  if (!s) return undefined;
  const cur = (await readLanguages(db))[m.id];
  const next = s.verdict ? recordExam(cur, s.verdict, now) : recordAudit(cur, s.score, now);
  await syncLanguages(db, { [m.id]: next });
  return next;
}

/**
 * Checkpoints and mock exams taken in the app. `start` has Claude set the
 * paper (or returns the open one), `save` keeps the draft answers and how
 * often each recording was played, `submit` marks one part (Claude, or the
 * learner's own marks after `reveal`), and the last part records the score.
 * `abandon` drops an open paper so the next start sets a new one.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Papers can only be taken from Recall itself.");
  const parsed = AttemptRequest.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError(400, "invalid_body", parsed.error.issues[0]?.message ?? "Send { action, module }.");
  const body = parsed.data;
  const m = assessModule(body.module);
  if (!m) return apiError(404, "unknown_module", "No such checkpoint or exam.");
  if (!databaseAvailable()) return apiError(503, "no_database", "No database is configured, so a paper can't be kept between pages.");
  const db = await getDb();
  const now = Date.now();

  if (body.action === "start") {
    const open = await readOpenAttempt(db, m.id);
    if (open) return reply(open);
    const full = body.full === true;
    const res = await askClaude(paperBody(await paperContext(m, db), full), full ? 590_000 : 290_000, "paper");
    if (!res.ok) return res.response;
    let paper;
    try {
      paper = parsePaper(res.json, specFor(m));
    } catch (e) {
      return claudeError(e, "paper_output");
    }
    return reply(await createAttempt(db, m.id, paper, TUTOR_MODEL, now));
  }

  const a = await readAttempt(db, body.id);
  // Another module's attempt is as missing as no attempt.
  if (!a || a.moduleId !== m.id) return apiError(404, "unknown_attempt", "No such paper. Reload the page.");
  if (a.status !== "open") return apiError(409, "attempt_closed", "This paper is already finished or was dropped. Reload the page.");

  if (body.action === "abandon") return reply(await updateAttempt(db, { ...a, status: "abandoned", finishedAt: now }, now));

  if (body.action === "save") {
    const draft = fitDraft(a.paper, body.answers, body.plays);
    // Marked or revealed parts keep their answers; plays only go up, so a reload can't buy a third listen.
    const frozen = (i: number) => a.results[i] != null || a.revealed[i] === true;
    const answers = draft.answers.map((x, i) => (frozen(i) ? a.answers[i]! : x));
    const plays = draft.plays.map((x, i) => x.map((n, j) => Math.max(n, a.plays[i]?.[j] ?? 0)));
    return reply(await updateAttempt(db, { ...a, answers, plays }, now));
  }

  const s = body.section;
  const section = a.paper.sections[s];
  if (!section) return apiError(400, "unknown_section", "No such part in this paper.");
  if (a.results[s] != null) return apiError(409, "already_marked", "This part is already marked.");
  const answers = a.revealed[s]
    ? a.answers[s]!
    : fitDraft(
        a.paper,
        a.paper.sections.map((_, i) => (i === s ? body.answers : [])),
        [],
      ).answers[s]!;
  const withAnswers = (x: Attempt) => ({ ...x, answers: x.answers.map((v, i) => (i === s ? answers : v)) });

  if (body.action === "reveal") return reply(await updateAttempt(db, withAnswers({ ...a, revealed: a.revealed.map((v, i) => i === s || v) }), now));

  let open: ItemGrade[] = [];
  let graded: "claude" | "self" = "claude";
  const n = openCount(section);
  if (body.marks) {
    if (!a.revealed[s]) return apiError(409, "not_revealed", "Show the key before marking it yourself.");
    if (body.marks.length !== n) return apiError(400, "invalid_marks", `Send one mark per open answer (${n}).`);
    open = selfGrades(body.marks);
    graded = "self";
  } else if (n > 0) {
    const res = await askClaude(gradeBody(m, section, answers), 110_000, "marking");
    if (!res.ok) {
      // Keep what was typed, so nothing is lost when marking fails.
      await updateAttempt(db, withAnswers(a), now);
      return res.response;
    }
    try {
      open = parseGrades(res.json, n);
    } catch (e) {
      await updateAttempt(db, withAnswers(a), now);
      return claudeError(e, "marking_output");
    }
  }
  const results = a.results.map((r, i) => (i === s ? sectionResult(section, answers, open, graded, now) : r));
  let next: Attempt = withAnswers({ ...a, results });
  const total = attemptScore(m, results);
  if (total) next = { ...next, status: "done", score: total.score, finishedAt: now };
  await updateAttempt(db, next, now);
  return reply(next, total ? await record(db, m, next, now) : undefined);
}
