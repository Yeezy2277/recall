import type { LangDomain } from "@/core/content";
import { apiError } from "./api";
import { serverEnv } from "./env";
import type { NextResponse } from "next/server";

/**
 * One Whisper call to Groq (fetch, no SDK): far more accurate than the
 * browser's own speech recognition, and works regardless of which browser
 * recorded the audio. `lang` is a CEFR track code, which is also a Whisper
 * ISO-639-1 language hint.
 */
export async function transcribeAudio(audio: Blob, lang: LangDomain): Promise<{ ok: true; text: string } | { ok: false; response: NextResponse }> {
  const key = serverEnv().groqKey;
  if (!key) return { ok: false, response: apiError(503, "transcription_off", "Transcription isn't connected: set GROQ_API_KEY on the server.") };
  const form = new FormData();
  form.set("model", "whisper-large-v3-turbo");
  form.set("language", lang);
  form.set("response_format", "text");
  form.set("file", audio, "answer.webm");
  let res: Response;
  try {
    res = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
      method: "POST",
      headers: { authorization: `Bearer ${key}` },
      body: form,
      signal: AbortSignal.timeout(60_000),
    });
  } catch {
    return { ok: false, response: apiError(504, "transcription_unreachable", "Couldn't reach the transcription service, or it took too long. Try again or type instead.") };
  }
  if (res.status === 429) return { ok: false, response: apiError(429, "transcription_busy", "The transcription service is rate-limiting right now. Try again in a minute, or type instead.") };
  if (!res.ok) return { ok: false, response: apiError(502, "transcription_failed", `The transcription service answered ${res.status}. Try again or type instead.`) };
  return { ok: true, text: (await res.text()).trim() };
}
