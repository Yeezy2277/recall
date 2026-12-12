import { apiError } from "@/lib/api";
import { sameOrigin } from "@/lib/origin";
import { synthesizeSpeech, TTS_VOICES, type TtsVoice } from "@/lib/tts";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

/** Reads one line of listening or card material aloud. The browser's own speech synthesis is the fallback when this isn't configured or fails. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Text can only be read aloud from Recall itself.");
  const body = await req.json().catch(() => null);
  const text = body?.text;
  const voice = body?.voice;
  const speed = body?.speed;
  if (typeof text !== "string" || typeof speed !== "number" || !TTS_VOICES.includes(voice)) {
    return apiError(400, "invalid_body", `Send { text, voice: one of ${TTS_VOICES.join(", ")}, speed }.`);
  }
  const res = await synthesizeSpeech(text, voice as TtsVoice, speed);
  if (!res.ok) return res.response;
  return new Response(res.audio, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
}
