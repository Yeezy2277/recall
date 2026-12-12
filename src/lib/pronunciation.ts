import type { NextResponse } from "next/server";
import type { LangDomain } from "@/core/content";
import { parseAzureResponse, PronunciationParseError, type PronunciationResult } from "@/core/pronunciation";
import { apiError } from "./api";
import { serverEnv } from "./env";

const LOCALE: Record<LangDomain, string> = { en: "en-US", fr: "fr-FR", de: "de-DE", es: "es-MX", pt: "pt-BR" };

/**
 * One Azure Pronunciation Assessment call (fetch, no SDK): forced-aligns the
 * recording against `referenceText` and scores accuracy/fluency/completeness
 * per word and phoneme.
 */
export async function assessPronunciation(audio: Blob, lang: LangDomain, referenceText: string): Promise<{ ok: true; result: PronunciationResult } | { ok: false; response: NextResponse }> {
  const azure = serverEnv().pronunciation;
  if (!azure) return { ok: false, response: apiError(503, "pronunciation_off", "Pronunciation scoring isn't connected: set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION on the server.") };
  const config = Buffer.from(JSON.stringify({ ReferenceText: referenceText, GradingSystem: "HundredMark", Granularity: "Phoneme", Dimension: "Comprehensive", EnableMiscue: true })).toString("base64");
  let res: Response;
  try {
    res = await fetch(`https://${azure.region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=${LOCALE[lang]}&format=detailed`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": azure.key,
        "Content-Type": audio.type || "audio/webm; codecs=opus",
        "Pronunciation-Assessment": config,
        accept: "application/json",
      },
      body: audio,
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    return { ok: false, response: apiError(504, "pronunciation_unreachable", "Couldn't reach the pronunciation service, or it took too long. Try again.") };
  }
  if (res.status === 429) return { ok: false, response: apiError(429, "pronunciation_busy", "The pronunciation service is rate-limiting right now. Try again in a minute.") };
  if (!res.ok) return { ok: false, response: apiError(502, "pronunciation_failed", `The pronunciation service answered ${res.status}. Try again.`) };
  try {
    return { ok: true, result: parseAzureResponse(await res.json()) };
  } catch (e) {
    if (e instanceof PronunciationParseError) return { ok: false, response: apiError(422, "pronunciation_unclear", e.message) };
    throw e;
  }
}
