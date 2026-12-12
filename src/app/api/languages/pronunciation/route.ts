import { NextResponse } from "next/server";
import { LANG_DOMAINS, type LangDomain } from "@/core/content";
import { extractReadAloudText } from "@/core/pronunciation";
import { apiError } from "@/lib/api";
import { databaseAvailable, getDb } from "@/db/client";
import { assessPronunciation } from "@/lib/pronunciation";
import { sameOrigin } from "@/lib/origin";
import { findLesson, lessonModule } from "@/lib/tutor";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_BYTES = 10 * 1024 * 1024;

/**
 * Scores one "speak" task's recording against the lesson's own reference
 * sentence, looked up here server-side — the client never sees it, so a
 * learner can't peek at the answer by reading the request.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Pronunciation can only be scored from Recall itself.");
  const form = await req.formData().catch(() => null);
  const file = form?.get("audio");
  const lang = form?.get("lang");
  const moduleId = form?.get("module");
  const taskIndex = form?.get("task");
  if (!(file instanceof Blob) || typeof lang !== "string" || !LANG_DOMAINS.includes(lang as LangDomain) || typeof moduleId !== "string" || typeof taskIndex !== "string" || !/^\d+$/.test(taskIndex)) {
    return apiError(400, "invalid_body", "Send multipart form data with an `audio` file, a `lang` track code, a `module` id and a `task` index.");
  }
  if (file.size === 0) return apiError(400, "empty_audio", "The recording is empty.");
  if (file.size > MAX_BYTES) return apiError(413, "audio_too_large", "That recording is too long to score in one go.");
  const m = lessonModule(moduleId);
  if (!m) return apiError(404, "unknown_module", "No such lesson module.");
  const db = databaseAvailable() ? await getDb() : null;
  const shown = await findLesson(db, m.id);
  const task = shown?.lesson.tasks[Number(taskIndex)];
  if (!task || task.kind !== "speak") return apiError(404, "unknown_task", "No speaking task at that index for this module.");
  const text = extractReadAloudText(task.prompt);
  if (!text) return apiError(404, "no_reference", "This task has no single fixed sentence to score pronunciation against.");
  const res = await assessPronunciation(file, lang as LangDomain, text);
  if (!res.ok) return res.response;
  return NextResponse.json(res.result, { headers: { "Cache-Control": "no-store" } });
}
