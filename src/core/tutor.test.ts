import { describe, expect, it } from "vitest";
import { explainIn, lessonBody, LessonVideo, pickVideo, RepoLesson, parseLesson, parsePractice, practiceBody, score, selfResults, TUTOR_MODEL, type LessonContext } from "./tutor";
import { LESSON } from "./tutor.fixture";
import { GRADER_MODEL } from "./grading";
import { markStep } from "./languages";

const ok = (json: unknown) => ({ stop_reason: "end_turn", content: [{ type: "thinking" }, { type: "text", text: JSON.stringify(json) }] });

const ctx = (track: "en" | "fr" | "de", level: "A1" | "B1" | "B2"): LessonContext => ({
  track: { id: track, title: "Français", family: "DELF / DALF" },
  module: { id: `${track.toUpperCase()}-${level}-01`, track, level, title: "Se présenter", bridge: "ES ser/estar", group: "A1", align: { level, skills: ["PO"], standards: [], canDo: "Can introduce themselves." } },
  skills: ["PO (Production orale)"],
  studied: [],
  cheatsheet: ["latin-to-french: Latin to French"],
});

describe("explainIn", () => {
  it("explains EN in English and FR/DE in Russian through B1, then in the target language", () => {
    expect(explainIn({ track: "en", level: "B1" })).toBe("English");
    expect(explainIn({ track: "fr", level: "A1" })).toBe("Russian");
    expect(explainIn({ track: "de", level: "B1" })).toBe("Russian");
    expect(explainIn({ track: "fr", level: "B2" })).toBe("French");
    expect(explainIn({ track: "de", level: "C1" })).toBe("German");
  });
});

describe("lessonBody", () => {
  it("asks the default model for schema-shaped JSON with the module's context", () => {
    const body = lessonBody(ctx("fr", "A1"));
    expect(body.model).toBe(TUTOR_MODEL);
    expect(body.output_config.format.type).toBe("json_schema");
    expect(body.fallbacks).toBe("default");
    const text = body.messages[0]!.content;
    expect(text).toContain("FR-A1-01 · Se présenter");
    expect(text).toContain("Explanation language: Russian");
    expect(text).toContain("Traps are mandatory");
    expect(text).toContain("latin-to-french");
    expect(text).toContain("Can introduce themselves.");
  });

  it("tells Claude what the learner already knows, or that they start from zero", () => {
    expect(lessonBody(ctx("fr", "A1")).messages[0]!.content).toContain("the learner knows no French at all");
    expect(lessonBody(ctx("en", "B1")).messages[0]!.content).toContain("the learner's English is B1+");
    const later = lessonBody({ ...ctx("de", "A1"), studied: ["DE-A1-01 · Sounds", "DE-A1-02 · sein"] }).messages[0]!.content;
    expect(later).toContain("- DE-A1-02 · sein");
    expect(later).not.toContain("knows no German");
    expect(lessonBody(ctx("fr", "A1")).system).toContain("Build only on what has been taught");
  });

  it("doesn't put array length limits in the JSON schema (structured outputs reject them); Zod checks them", () => {
    expect(JSON.stringify(lessonBody(ctx("de", "B2")).output_config.format.schema)).not.toMatch(/minItems|maxItems/);
  });
});

describe("parseLesson", () => {
  it("reads a lesson and skips thinking blocks", () => {
    expect(parseLesson(ok(LESSON))).toEqual(LESSON);
  });

  it("refuses a lesson without five tasks or with too few cards", () => {
    expect(() => parseLesson(ok({ ...LESSON, tasks: LESSON.tasks.slice(0, 4) }))).toThrow(/tasks/);
    expect(() => parseLesson(ok({ ...LESSON, cards: LESSON.cards.slice(0, 2) }))).toThrow(/cards/);
  });

  it("explains refusals, truncation and non-JSON", () => {
    expect(() => parseLesson({ stop_reason: "refusal", content: [] })).toThrow(/declined/);
    expect(() => parseLesson({ stop_reason: "max_tokens", content: [] })).toThrow(/cut off/);
    expect(() => parseLesson({ stop_reason: "end_turn", content: [{ type: "text", text: "{" }] })).toThrow(/valid JSON/);
    expect(() => parseLesson({ nope: 1 })).toThrow(/unexpected shape/);
  });
});

describe("practice", () => {
  it("puts each answer next to its task, reference and points", () => {
    const body = practiceBody({ id: "FR-A1-01", track: "fr", level: "A1", title: "Se présenter" }, LESSON, ["a1", "", "a3", "a4", "a5"]);
    expect(body.model).toBe(GRADER_MODEL);
    expect(body).not.toHaveProperty("fallbacks");
    const text = body.messages[0]!.content;
    expect(text).toContain('<item n="5" kind="speak">');
    expect(text).toContain("<learner_answer>a1</learner_answer>");
    expect(text).toContain("<learner_answer>(no answer)</learner_answer>");
    expect(text).toContain("<reference>r-translate</reference>");
    expect(text).toContain("Explanation language: Russian");
  });

  it("grades B2 and C1 answers on Sonnet, with its server-side fallback", () => {
    const body = practiceBody({ id: "EN-B2-01", track: "en", level: "B2", title: "…" }, LESSON, ["a1", "a2", "a3", "a4", "a5"]);
    expect(body.model).toBe("claude-sonnet-5-5");
    expect(body.fallbacks).toBe("default");
  });

  it("reads five verdicts and counts the right ones", () => {
    const five = [true, true, false, true, false].map((correct) => ({ correct, feedback: "f" }));
    expect(parsePractice(ok({ results: five }))).toEqual(five);
    expect(score(five)).toBe(3);
    expect(() => parsePractice(ok({ results: five.slice(1) }))).toThrow(/expected format/);
  });

  it("turns self-marks into verdicts", () => {
    expect(selfResults([true, false])).toEqual([
      { correct: true, feedback: "" },
      { correct: false, feedback: "" },
    ]);
  });
});

describe("markStep", () => {
  it("ticks a step once and leaves a ticked one alone", () => {
    const ticked = markStep(undefined, "practice", 5)!;
    expect(ticked.steps).toBe(2);
    expect(markStep(ticked, "practice", 9)).toBe(ticked);
  });
});

describe("lesson videos", () => {
  const v = (id: string) => ({ id, title: id, channel: "c" });
  const videos = [v("aaaaaaaaaaa"), v("bbbbbbbbbbb")];

  it("plays the first candidate not marked unfit, and none when all are", () => {
    expect(pickVideo(videos, [])?.id).toBe("aaaaaaaaaaa");
    expect(pickVideo(videos, ["aaaaaaaaaaa"])?.id).toBe("bbbbbbbbbbb");
    expect(pickVideo(videos, ["aaaaaaaaaaa", "bbbbbbbbbbb"])).toBeNull();
  });

  it("accepts only YouTube ids, at most three per lesson, and 3-digit module numbers", () => {
    expect(LessonVideo.safeParse(v("not-an-id")).success).toBe(false);
    const base = { ...LESSON, moduleId: "FR-A1-101" };
    expect(RepoLesson.safeParse(base).success).toBe(true);
    expect(RepoLesson.safeParse({ ...base, videos: [v("a1"), ...videos] }).success).toBe(false);
    expect(RepoLesson.safeParse({ ...base, videos: [...videos, v("ccccccccccc"), v("ddddddddddd")] }).success).toBe(false);
  });
});
