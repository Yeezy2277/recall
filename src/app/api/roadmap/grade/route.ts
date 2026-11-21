import { NextResponse } from "next/server";
import { GradeRequest, gradeBody, GradingError, parseGrade } from "@/core/grading";
import { passed } from "@/core/roadmap";
import { apiError } from "@/lib/api";
import { serverEnv } from "@/lib/env";
import { sameOrigin } from "@/lib/origin";
import { roadmap } from "@/lib/roadmap";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Grades a roadmap skip test with Claude (fetch, no SDK). Without a key the
 * answer is `{ mode: "self" }` and the page shows the reference answers so you
 * grade yourself. The page saves the result; this route only judges.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Tests can only be graded from Recall itself.");
  const parsed = GradeRequest.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError(400, "invalid_body", "Send { node, answers } with five answers.");
  const content = roadmap.content.get(parsed.data.node);
  if (!content) return apiError(404, "unknown_node", "That roadmap node has no test yet.");

  const key = serverEnv().anthropicKey;
  if (!key) return NextResponse.json({ mode: "self" as const });

  let res: Response;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2026-10-21",
        "anthropic-beta": "server-side-fallback-2026-07-01",
      },
      body: JSON.stringify(gradeBody(content, parsed.data.answers)),
      signal: AbortSignal.timeout(55_000),
    });
  } catch {
    return apiError(504, "grader_unreachable", "Couldn't reach Claude to grade the test. Try again, or check your answers against the reference.");
  }
  if (res.status === 429) return apiError(429, "grader_busy", "Claude is rate-limiting right now. Try again in a minute.");
  if (!res.ok) return apiError(502, "grader_failed", `Claude answered ${res.status}. Try again, or check your answers against the reference.`);

  try {
    const results = parseGrade(await res.json());
    return NextResponse.json({ mode: "graded" as const, results, passed: passed(results.map((r) => r.correct)) });
  } catch (e) {
    if (e instanceof GradingError) return apiError(502, "grader_output", e.message);
    throw e;
  }
}
