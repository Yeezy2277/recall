import type { NextResponse } from "next/server";
import { apiError } from "./api";
import { serverEnv } from "./env";

/** Enough voices to tell two or three speakers apart in a dialogue. */
export const TTS_VOICES = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"] as const;
export type TtsVoice = (typeof TTS_VOICES)[number];

const MAX_CHARS = 2000;

/**
 * One OpenAI TTS call (fetch, no SDK): far more natural than the browser's
 * own speech synthesis, especially for French and German. `speed` mirrors
 * the app's own playback rates (0.95 normal, 0.6 "slowly"); the model infers
 * the language from the text itself, so none is sent.
 */
export async function synthesizeSpeech(text: string, voice: TtsVoice, speed: number): Promise<{ ok: true; audio: ArrayBuffer } | { ok: false; response: NextResponse }> {
  const key = serverEnv().ttsKey;
  if (!key) return { ok: false, response: apiError(503, "tts_off", "Text-to-speech isn't connected: set OPENAI_API_KEY on the server.") };
  if (!text.trim()) return { ok: false, response: apiError(400, "empty_text", "Nothing to read aloud.") };
  if (text.length > MAX_CHARS) return { ok: false, response: apiError(413, "text_too_long", "That text is too long to read aloud in one go.") };
  let res: Response;
  try {
    res = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ model: "tts-1", voice, input: text, speed: Math.min(4, Math.max(0.25, speed)), response_format: "mp3" }),
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    return { ok: false, response: apiError(504, "tts_unreachable", "Couldn't reach the text-to-speech service, or it took too long. Try again.") };
  }
  if (res.status === 429) return { ok: false, response: apiError(429, "tts_busy", "The text-to-speech service is rate-limiting right now. Try again in a minute.") };
  if (!res.ok) return { ok: false, response: apiError(502, "tts_failed", `The text-to-speech service answered ${res.status}. Try again.`) };
  return { ok: true, audio: await res.arrayBuffer() };
}
