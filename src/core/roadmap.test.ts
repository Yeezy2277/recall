import { describe, expect, it } from "vitest";
import * as data from "../../scripts/data/roadmap/index.mjs";
import { questions } from "../../scripts/data/index.mjs";
import { assignCards, buildRoadmap, layoutTrack, lessonCards, lessonCardSlug, nextLesson, nodeProgress, outline, passed } from "./roadmap";
import { buildQueue } from "./schedule";

const real = () => buildRoadmap({ tracks: [...data.tracks], nodes: [...data.nodes], content: [...data.content], personalTopics: data.personalTopics });
const node = (id: string, needs: string[] = [], track = "t") => ({ id, track, title: id, needs });
const tracks = [{ id: "t", title: "T", blurb: "b" }];

describe("the real roadmap", () => {
  it("validates: every reference resolves, no cycles, three written chapters", () => {
    const r = real();
    expect(r.nodes.length).toBeGreaterThanOrEqual(45);
    expect([...r.content.keys()]).toEqual(["arrays-hashing", "two-pointers", "sliding-window"]);
  });

  it("puts every general-skill topic on a node and leaves the personal ones out", () => {
    const r = real();
    const owned = new Set([...assignCards(r, questions as never).values()].flat());
    const personal = new Set(data.personalTopics);
    for (const q of questions as { slug: string; topic: string; domain?: string }[]) {
      // Language cards live on their own path under /lang, not on the skill map.
      if (q.domain) expect(owned.has(q.slug)).toBe(false);
      else if (personal.has(q.topic)) expect(owned.has(q.slug)).toBe(false);
      else expect(owned.has(q.slug), `${q.slug} (${q.topic}) has no node`).toBe(true);
    }
  });

  it("gives every lesson card a unique slug", () => {
    const slugs = lessonCards(real()).map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toContain(lessonCardSlug("two-pointers", "opposite-ends", 0));
  });
});

describe("buildRoadmap", () => {
  it("rejects unknown prerequisites, unknown tracks and cycles", () => {
    expect(() => buildRoadmap({ tracks, nodes: [node("a", ["missing"])], content: [] })).toThrow(/unknown node missing/);
    expect(() => buildRoadmap({ tracks, nodes: [node("a", [], "nope")], content: [] })).toThrow(/unknown track/);
    expect(() => buildRoadmap({ tracks, nodes: [node("a", ["b"]), node("b", ["a"])], content: [] })).toThrow(/cycle: a → b → a|cycle: b → a → b/);
  });
});

describe("assignCards", () => {
  it("prefers an explicit slug over a tag, and a tag over a topic", () => {
    const r = buildRoadmap({
      tracks,
      nodes: [
        { ...node("by-topic"), cards: { topics: ["js"] } },
        { ...node("by-tag"), cards: { tags: ["testing"] } },
        { ...node("by-slug"), cards: { slugs: ["c"] } },
      ],
      content: [],
    });
    const qs = [
      { slug: "a", topic: "js", tags: [] },
      { slug: "b", topic: "js", tags: ["testing"] },
      { slug: "c", topic: "js", tags: ["testing"] },
    ];
    const m = assignCards(r, qs);
    expect(m.get("by-topic")).toEqual(["a"]);
    expect(m.get("by-tag")).toEqual(["b"]);
    expect(m.get("by-slug")).toEqual(["c"]);
  });
});

describe("layoutTrack", () => {
  it("places a node one row below its deepest prerequisite on the same track", () => {
    const r = buildRoadmap({ tracks: [...tracks, { id: "u", title: "U", blurb: "b" }], nodes: [node("a"), node("b", ["a"]), node("c", ["a", "b"]), node("x", [], "u"), node("d", ["x"])], content: [] });
    const { placed, rows } = layoutTrack(r, "t");
    const row = (id: string) => placed.find((p) => p.node.id === id)!.row;
    expect([row("a"), row("b"), row("c"), row("d")]).toEqual([0, 1, 2, 0]);
    expect(rows).toBe(3);
  });
});

describe("progress", () => {
  const r = real();
  const nodes = outline(r);
  const arrays = nodes.find((n) => n.id === "arrays-hashing")!;
  const empty = { lessons: {}, nodes: {} };

  it("reads a node's status from lessons learned and tests passed", () => {
    expect(nodeProgress(arrays, empty).status).toBe("new");
    expect(nodeProgress(arrays, { lessons: { "arrays-hashing/array-costs": 1 }, nodes: {} })).toEqual({ status: "learning", lessonsDone: 1, lessonsTotal: 3 });
    expect(nodeProgress(arrays, { lessons: {}, nodes: { "arrays-hashing": { at: 1, score: 5 } } }).status).toBe("tested");
    expect(nodeProgress(nodes.find((n) => n.id === "graphs")!, empty).status).toBe("soon");
  });

  it("continues where you are, then moves to the next chapter whose prerequisites are covered or unwritten", () => {
    expect(nextLesson(nodes, empty)).toMatchObject({ node: { id: "arrays-hashing" }, lesson: { id: "array-costs" } });
    expect(nextLesson(nodes, { lessons: { "arrays-hashing/array-costs": 1 }, nodes: {} })).toMatchObject({ lesson: { id: "hash-maps" } });
    expect(nextLesson(nodes, { lessons: {}, nodes: { "arrays-hashing": { at: 1, score: 4 } } })).toMatchObject({ node: { id: "two-pointers" } });
  });

  it("passes a test at four of five", () => {
    expect(passed([true, true, true, true, false])).toBe(true);
    expect(passed([true, true, true, false, false])).toBe(false);
  });
});

describe("lesson cards in the queue (regression guard)", () => {
  it("never introduces a lesson card as a cold new card, even in a topic drill", () => {
    const slugs = ["rm-arrays-hashing-array-costs-1", "js-closures"];
    for (const drill of [false, true]) expect(buildQueue(slugs, {}, { now: 1, dayStart: 0, newPerDay: 10, drill })).toEqual(["js-closures"]);
  });
});
