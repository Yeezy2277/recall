import { z } from "zod";

/**
 * Phoneme-level pronunciation scoring (Azure Pronunciation Assessment), for
 * speak tasks that have one fixed sentence to read aloud. Forced alignment
 * needs a known reference text; most speak tasks are open-ended production
 * ("say a sentence using X"), which this can't score, so extraction returns
 * null for those rather than guessing.
 */

export const PhonemeScore = z.object({ phoneme: z.string(), accuracy: z.number() });
export type PhonemeScore = z.infer<typeof PhonemeScore>;

export const WordScore = z.object({ word: z.string(), accuracy: z.number(), errorType: z.string(), phonemes: z.array(PhonemeScore) });
export type WordScore = z.infer<typeof WordScore>;

export const PronunciationResult = z.object({
  /** What the recording was recognized as (the learner's own speech, never the reference). */
  text: z.string(),
  accuracy: z.number(),
  fluency: z.number(),
  completeness: z.number(),
  overall: z.number(),
  words: z.array(WordScore),
});
export type PronunciationResult = z.infer<typeof PronunciationResult>;

export class PronunciationParseError extends Error {}

const azureResponseSchema = z.object({
  RecognitionStatus: z.string(),
  DisplayText: z.string().optional(),
  NBest: z
    .array(
      z.object({
        Display: z.string().optional(),
        PronunciationAssessment: z.object({
          AccuracyScore: z.number(),
          FluencyScore: z.number(),
          CompletenessScore: z.number(),
          PronScore: z.number(),
        }),
        Words: z.array(
          z.object({
            Word: z.string(),
            PronunciationAssessment: z.object({ AccuracyScore: z.number(), ErrorType: z.string() }).optional(),
            Phonemes: z.array(z.object({ Phoneme: z.string(), PronunciationAssessment: z.object({ AccuracyScore: z.number() }).optional() })).optional(),
          }),
        ),
      }),
    )
    .optional(),
});

/** Pulls Recall's clean shape out of Azure's verbose NBest response. */
export function parseAzureResponse(json: unknown): PronunciationResult {
  const r = azureResponseSchema.safeParse(json);
  const best = r.success ? r.data.NBest?.[0] : undefined;
  if (!r.success || r.data.RecognitionStatus !== "Success" || !best) {
    throw new PronunciationParseError("Didn't hear enough to score pronunciation. Try recording again, closer to the mic.");
  }
  const pa = best.PronunciationAssessment;
  return {
    text: best.Display ?? r.data.DisplayText ?? "",
    accuracy: pa.AccuracyScore,
    fluency: pa.FluencyScore,
    completeness: pa.CompletenessScore,
    overall: pa.PronScore,
    words: best.Words.map((w) => ({
      word: w.Word,
      accuracy: w.PronunciationAssessment?.AccuracyScore ?? 0,
      errorType: w.PronunciationAssessment?.ErrorType ?? "None",
      phonemes: (w.Phonemes ?? []).map((p) => ({ phoneme: p.Phoneme, accuracy: p.PronunciationAssessment?.AccuracyScore ?? 0 })),
    })),
  };
}

/**
 * "Нажмите «Диктовать» и {прочитайте|скажите|продиктуйте|произнесите}", or a
 * prompt starting with one of those verbs: Recall's own phrasing for "read
 * this exact sentence aloud", distinct from a DELF/Goethe-style open
 * production task that merely quotes the examiner's question or an example
 * in italics (no `\b` here — Cyrillic letters aren't `\w`, so `\b` fails
 * right after one). Most speak tasks are the latter; this must not guess.
 */
const READ_ALOUD_CUE = /(нажмите\s*«диктовать»\s*и\s+(?:прочитайте|скажите|продиктуйте|произнесите))|(^\s*(?:прочитайте|скажите|произнесите))/iu;

/**
 * The fixed sentence to read aloud, when a speak task's prompt marks one:
 * exactly one italicized run, with real letters, no IPA brackets, and the
 * read-aloud cue above. Anything else — two or zero italic runs, IPA inside
 * them, or no cue — is open-ended production, which forced alignment can't
 * score; this returns null rather than guessing.
 */
export function extractReadAloudText(prompt: string): string | null {
  const italics = [...prompt.matchAll(/\*([^*]+)\*/g)].map((m) => m[1]!.trim());
  if (italics.length !== 1) return null;
  const text = italics[0]!;
  if (/[[\]]/.test(text)) return null;
  if (text.replace(/[^\p{L}]/gu, "").length < 4) return null;
  if (!READ_ALOUD_CUE.test(prompt)) return null;
  return text;
}
