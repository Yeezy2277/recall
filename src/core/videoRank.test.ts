import { describe, expect, it } from "vitest";
import { fold, parseDuration, pickCandidates, queryTerms, scoreVideo } from "../../scripts/lib/video-rank.mjs";

const video = (over: Partial<Parameters<typeof scoreVideo>[0]> = {}) => ({
  id: "aaaaaaaaaaa",
  title: "Les verbes pronominaux – niveau A1",
  channel: "Teacher",
  description: "",
  durationSec: 8 * 60,
  ...over,
});

describe("queryTerms", () => {
  it("keeps topic words, drops filler, adds the French equivalents", () => {
    const terms = queryTerms("My day: pronominal verbs (se lever, s'appeler), the time of a routine");
    expect(terms).toEqual(expect.arrayContaining(["pronominal", "lever", "appeler", "routine", "journee", "verbes"]));
    expect(terms).not.toContain("the");
    expect(terms).not.toContain("my");
  });

  it("folds accents so épeler matches epeler", () => {
    expect(fold("Épeler : comment ça s'écrit ?")).toBe("epeler comment ca s ecrit");
  });
});

describe("parseDuration", () => {
  it("reads ISO 8601 durations", () => {
    expect(parseDuration("PT8M12S")).toBe(492);
    expect(parseDuration("PT1H")).toBe(3600);
  });
  it("returns null for live streams and anything unexpected", () => {
    expect(parseDuration("P0D")).toBeNull();
    expect(parseDuration(undefined)).toBeNull();
  });
});

describe("scoreVideo", () => {
  const terms = queryTerms("pronominal verbs (se lever)");

  it("matches inflected forms in the title", () => {
    expect(scoreVideo(video(), terms, "A1")).toBeGreaterThan(0);
  });

  it("refuses Shorts, whole courses, unembeddable videos and off-topic titles", () => {
    expect(scoreVideo(video({ durationSec: 50 }), terms, "A1")).toBeNull();
    expect(scoreVideo(video({ durationSec: 3 * 3600 }), terms, "A1")).toBeNull();
    expect(scoreVideo(video({ embeddable: false }), terms, "A1")).toBeNull();
    expect(scoreVideo(video({ title: "Ma recette de crêpes" }), terms, "A1")).toBeNull();
  });

  it("doesn't stretch a stem into another word (quantités is not quand)", () => {
    expect(scoreVideo(video({ title: "Quand même : comment l'utiliser" }), queryTerms("quantities"), "A1")).toBeNull();
  });

  it("prefers the module's level over another one", () => {
    const a1 = scoreVideo(video(), terms, "A1")!;
    const b2 = scoreVideo(video({ title: "Les verbes pronominaux – niveau B2" }), terms, "A1")!;
    expect(a1).toBeGreaterThan(b2);
  });
});

describe("pickCandidates", () => {
  const terms = queryTerms("pronominal verbs (se lever)");
  const pool = [
    video({ id: "a0000000001", channel: "One" }),
    video({ id: "a0000000002", channel: "One" }),
    video({ id: "a0000000003", channel: "One" }),
    video({ id: "b0000000001", channel: "Two", title: "Les verbes pronominaux" }),
  ];

  it("keeps at most three, at most two per channel", () => {
    const ids = pickCandidates(pool, terms, "A1").map((r) => r.v.id);
    expect(ids).toHaveLength(3);
    expect(ids.filter((id) => id.startsWith("a"))).toHaveLength(2);
    expect(ids).toContain("b0000000001");
  });

  it("skips videos already used by another lesson", () => {
    const ids = pickCandidates(pool, terms, "A1", { exclude: new Set(["b0000000001"]) }).map((r) => r.v.id);
    expect(ids).not.toContain("b0000000001");
  });
});
