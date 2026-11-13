import { describe, expect, it } from "vitest";
import { cleanMarkdown, fromCda, fromRepo, neighbours, topicCode } from "./content";
import { topics, questions } from "../../scripts/data/index.mjs";

const topicRes = {
  total: 2,
  items: [
    { sys: { id: "t2" }, fields: { title: "React", slug: "react", order: 5 } },
    { sys: { id: "t1" }, fields: { title: "My Repos", slug: "my-repos", order: 0, description: "Deep dives" } },
  ],
};

const questionRes = {
  total: 4,
  items: [
    {
      sys: { id: "q1" },
      fields: { slug: "hooks", prompt: "Hooks?", kind: "technical", topic: { sys: { id: "t2" } }, related: [{ sys: { id: "q2" } }, { sys: { id: "gone" } }] },
    },
    { sys: { id: "q2" }, fields: { slug: "wire", prompt: "Wire?", kind: "repo", difficulty: "hard", topic: { sys: { id: "t1" } } } },
    { sys: { id: "q3" }, fields: { slug: "odd", prompt: "Odd kind", kind: "quiz", topic: { sys: { id: "t1" } } } },
    { sys: { id: "q4" }, fields: { prompt: "No slug" } },
  ],
};

describe("fromCda", () => {
  const lib = fromCda(topicRes, questionRes);

  it("orders topics and groups cards by topic order", () => {
    expect(lib.topics.map((t) => t.slug)).toEqual(["my-repos", "react"]);
    expect(lib.questions.map((q) => q.slug)).toEqual(["wire", "odd", "hooks"]);
  });

  it("resolves links by id and drops links to missing entries", () => {
    expect(lib.questions.find((q) => q.slug === "hooks")).toMatchObject({ topic: "react", related: ["wire"] });
  });

  it("falls back to defaults for unknown enum values", () => {
    expect(lib.questions.find((q) => q.slug === "odd")).toMatchObject({ kind: "technical", difficulty: "medium" });
  });

  it("skips invalid entries with a reason instead of throwing", () => {
    expect(lib.skipped).toHaveLength(1);
    expect(lib.skipped[0]).toContain("q4");
  });
});

describe("fromRepo", () => {
  it("reads the whole repo dataset without skipping anything", () => {
    const lib = fromRepo(topics, questions);
    expect(lib.skipped).toEqual([]);
    expect(lib.questions.length).toBe(questions.length);
    expect(lib.questions.every((q) => q.topic !== null)).toBe(true);
  });

  it("gives every topic a distinct catalogue code", () => {
    const lib = fromRepo(topics, questions);
    const codes = lib.topics.map((t) => t.code);
    expect(new Set(codes).size).toBe(codes.length);
  });
});

describe("helpers", () => {
  it("turns warning emoji in callouts into a text label", () => {
    expect(cleanMarkdown("> ⚠️ Never do this.\nok ⚠️ here")).toBe("> **Careful:** Never do this.\nok here");
  });

  it("derives a code for unknown topics", () => {
    expect(topicCode("graph-ql")).toBe("GR");
  });

  it("finds neighbours inside the same topic only", () => {
    const lib = fromCda(topicRes, questionRes);
    expect(neighbours(lib, "wire")).toMatchObject({ prev: null, next: { slug: "odd" } });
    expect(neighbours(lib, "hooks")).toMatchObject({ prev: null, next: null });
  });
});
