import { describe, expect, it } from "vitest";
import { lessonCards, lessons } from "../../scripts/data/languages/index.mjs";
import { courseLessons, syllabus } from "./languages";

describe("pre-written course lessons", () => {
  it("all parse, each for a regular module that exists", () => {
    expect(courseLessons.size).toBe(lessons.length);
    const modules = new Set(syllabus.tracks.flatMap((t) => t.modules.filter((m) => m.kind === "module").map((m) => m.id)));
    for (const id of courseLessons.keys()) expect(modules.has(id)).toBe(true);
  });

  it("cover French A1 in full", () => {
    for (let i = 1; i <= 8; i++) expect(courseLessons.has(`FR-A1-0${i}`)).toBe(true);
  });

  it("turn their cards into language cards with the module's metadata", () => {
    const [card] = lessonCards([{ moduleId: "DE-B2-03", cards: [{ slug: "de-b2-03-x", cardType: "grammar", prompt: "p", shortAnswer: "s", answer: "a" }] }]) as Record<string, unknown>[];
    expect(card).toMatchObject({ topic: "lang-de", domain: "de", cefrLevel: "B2", moduleId: "DE-B2-03", difficulty: "medium", kind: "technical", slug: "de-b2-03-x" });
  });
});
