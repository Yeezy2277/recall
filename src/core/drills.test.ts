import { describe, expect, it } from "vitest";
import { fromRepo, withDrills } from "./content";

const base = fromRepo(
  [
    { title: "React", slug: "react", order: 5 },
    { title: "My Repos", slug: "my-repos", order: 0 },
  ],
  [
    { slug: "hooks", prompt: "Hooks?", topic: "react" },
    { slug: "drill-1-2", prompt: "A repo card that happens to use a drill slug", topic: "my-repos" },
  ],
);

const card = (n: number, extra: Record<string, unknown> = {}) => ({
  slug: `drill-1-${n}`,
  prompt: `Pitch it ${n}`,
  shortAnswer: "Problem, build, number",
  answer: "Long **answer**",
  difficulty: "easy",
  opportunity: { title: "JSNation", kind: "cfp", deadline: "2027-03-01", url: "https://gitnation.com/cfp" },
  ...extra,
});

describe("withDrills", () => {
  it("adds a Drills topic first, with the event named under each answer", () => {
    const lib = withDrills(base, { version: 1, cards: [card(1)] });
    expect(lib.topics.map((t) => t.slug)).toEqual(["drills", "my-repos", "react"]);
    expect(lib.topics[0]).toMatchObject({ title: "Drills", code: "DR" });
    const q = lib.questions[0]!;
    expect(q).toMatchObject({ slug: "drill-1-1", topic: "drills", kind: "behavioral", tags: ["drill", "cfp"] });
    expect(q.answer).toContain("For **JSNation**, talk (CFP), deadline 1 Mar 2027.");
  });

  it("skips malformed cards and slug collisions, keeping the existing card", () => {
    const lib = withDrills(base, { version: 1, cards: [card(1, { slug: "not-a-drill" }), card(2), card(3)] });
    expect(lib.questions.filter((q) => q.topic === "drills").map((q) => q.slug)).toEqual(["drill-1-3"]);
    expect(lib.questions.find((q) => q.slug === "drill-1-2")!.topic).toBe("my-repos");
    expect(lib.skipped).toHaveLength(2);
  });

  it("leaves the library as it was for an empty or unknown feed", () => {
    expect(withDrills(base, { version: 1, cards: [] }).topics).toHaveLength(2);
    const bad = withDrills(base, { cards: "nope" });
    expect(bad.questions).toEqual(base.questions);
    expect(bad.skipped.at(-1)).toMatch(/drills feed/);
  });
});
