import { describe, expect, it } from "vitest";
import * as data from "../../scripts/data/roadmap/index.mjs";
import { buildRoadmap } from "./roadmap";
import { GRADER_MODEL, gradeBody, GradingError, parseGrade } from "./grading";

const content = buildRoadmap({ tracks: [...data.tracks], nodes: [...data.nodes], content: [...data.content], personalTopics: data.personalTopics }).content.get("two-pointers")!;
const ok = (results: unknown) => ({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({ results }) }] });
const five = Array.from({ length: 5 }, (_, i) => ({ correct: i < 4, feedback: `f${i}` }));

describe("gradeBody", () => {
  it("asks the grading model for schema-shaped JSON and puts each answer next to its reference", () => {
    const body = gradeBody(content, ["a1", "", "a3", "a4", "a5"]);
    expect(body.model).toBe(GRADER_MODEL);
    expect(body.output_config.format.type).toBe("json_schema");
    // Haiku has no server-side fallback: the parameter must not be sent.
    expect(body).not.toHaveProperty("fallbacks");
    const text = body.messages[0]!.content;
    expect(text).toContain("<learner_answer>a1</learner_answer>");
    expect(text).toContain("<learner_answer>(no answer)</learner_answer>");
    expect(text).toContain(content.quiz[0]!.reference);
  });
});

describe("parseGrade", () => {
  it("reads five verdicts", () => {
    expect(parseGrade(ok(five))).toEqual(five);
  });

  it("explains refusals, truncation and malformed answers", () => {
    expect(() => parseGrade({ stop_reason: "refusal", content: [] })).toThrow(/declined/);
    expect(() => parseGrade({ stop_reason: "max_tokens", content: [] })).toThrow(/cut off/);
    expect(() => parseGrade(ok(five.slice(0, 3)))).toThrow(GradingError);
    expect(() => parseGrade({ stop_reason: "end_turn", content: [{ type: "text", text: "not json" }] })).toThrow(/format/);
  });
});
