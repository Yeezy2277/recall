import { describe, expect, it } from "vitest";
import { extractReadAloudText, parseAzureResponse, PronunciationParseError } from "./pronunciation";

const azure = (overrides: Partial<{ Words: unknown[] }> = {}) => ({
  RecognitionStatus: "Success",
  DisplayText: "bonjour merci",
  NBest: [
    {
      Display: "bonjour merci",
      PronunciationAssessment: { AccuracyScore: 92, FluencyScore: 88, CompletenessScore: 100, PronScore: 90 },
      Words: overrides.Words ?? [
        { Word: "bonjour", PronunciationAssessment: { AccuracyScore: 95, ErrorType: "None" }, Phonemes: [{ Phoneme: "b", PronunciationAssessment: { AccuracyScore: 98 } }] },
        { Word: "merci", PronunciationAssessment: { AccuracyScore: 80, ErrorType: "Mispronunciation" } },
      ],
    },
  ],
});

describe("parseAzureResponse", () => {
  it("reads the overall scores and the per-word, per-phoneme breakdown", () => {
    const r = parseAzureResponse(azure());
    expect(r).toEqual({
      text: "bonjour merci",
      accuracy: 92,
      fluency: 88,
      completeness: 100,
      overall: 90,
      words: [
        { word: "bonjour", accuracy: 95, errorType: "None", phonemes: [{ phoneme: "b", accuracy: 98 }] },
        { word: "merci", accuracy: 80, errorType: "Mispronunciation", phonemes: [] },
      ],
    });
  });

  it("refuses a failed recognition or an unexpected shape", () => {
    expect(() => parseAzureResponse({ RecognitionStatus: "NoMatch" })).toThrow(PronunciationParseError);
    expect(() => parseAzureResponse({ RecognitionStatus: "Success", NBest: [] })).toThrow(/Didn't hear/);
    expect(() => parseAzureResponse({ nope: 1 })).toThrow(/Didn't hear/);
  });
});

describe("extractReadAloudText", () => {
  it("extracts the sentence from Recall's own read-aloud phrasing", () => {
    expect(extractReadAloudText("Нажмите «Диктовать» и прочитайте вслух: *Bonjour ! Merci.* Следите за [ʁ].")).toBe("Bonjour ! Merci.");
    expect(extractReadAloudText("Нажмите «Диктовать» и произнесите: *Tú tienes razón.*")).toBe("Tú tienes razón.");
    expect(extractReadAloudText("Прочитайте вслух, как диктор: *Mesdames et messieurs.* Нажмите «Диктовать».")).toBe("Mesdames et messieurs.");
  });

  it("returns null for open-ended production, even one that quotes the examiner's question or an example", () => {
    expect(extractReadAloudText("Нажмите «Диктовать» и расскажите, что вы делали в последнее время.")).toBeNull();
    // The examiner's actual question, quoted for context — not something to read verbatim.
    expect(extractReadAloudText("Экзаменатор спрашивает *Présentez-vous.* Нажмите «Диктовать» и за 20 секунд скажите о себе.")).toBeNull();
    // An example phrasing to imitate with the learner's own content, not a fixed sentence.
    expect(extractReadAloudText("Про каждый предмет скажите, что это: *C'est mon téléphone.* Нажмите «Диктовать».")).toBeNull();
  });

  it("returns null when the italics hold IPA, not orthographic text", () => {
    expect(extractReadAloudText("Прочитайте вслух: *[sjɔ̃, la nasjɔ̃]*.")).toBeNull();
  });

  it("returns null for more than one italic run or too-short text", () => {
    expect(extractReadAloudText("Нажмите «Диктовать» и прочитайте: *bon* и *jour*.")).toBeNull();
    expect(extractReadAloudText("Нажмите «Диктовать» и прочитайте: *ok*.")).toBeNull();
  });
});
