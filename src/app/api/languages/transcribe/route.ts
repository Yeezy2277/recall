import { NextResponse } from "next/server";
import { LANG_DOMAINS, type LangDomain } from "@/core/content";
import { apiError } from "@/lib/api";
import { sameOrigin } from "@/lib/origin";
import { transcribeAudio } from "@/lib/transcribe";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_BYTES = 10 * 1024 * 1024;

/** Transcribes a "speak" task recording. The browser's own recognizer is the fallback when this isn't configured or fails. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Audio can only be transcribed from Recall itself.");
  const form = await req.formData().catch(() => null);
  const file = form?.get("audio");
  const lang = form?.get("lang");
  if (!(file instanceof Blob) || typeof lang !== "string" || !LANG_DOMAINS.includes(lang as LangDomain)) {
    return apiError(400, "invalid_body", "Send multipart form data with an `audio` file and a `lang` track code.");
  }
  if (file.size === 0) return apiError(400, "empty_audio", "The recording is empty.");
  if (file.size > MAX_BYTES) return apiError(413, "audio_too_large", "That recording is too long to transcribe in one go.");
  const res = await transcribeAudio(file, lang as LangDomain);
  if (!res.ok) return res.response;
  return NextResponse.json({ text: res.text }, { headers: { "Cache-Control": "no-store" } });
}
