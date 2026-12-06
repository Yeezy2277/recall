import { describe, expect, it } from "vitest";
import { domainOf, forDomain, fromCda, fromRepo } from "./content";
import { buildQueue } from "./schedule";
import { reviewQueue, type DeckItem } from "@/lib/review";
import { topics, questions } from "../../scripts/data/index.mjs";

const lang = {
  domain: "fr",
  cefrLevel: "A1",
  moduleId: "FR-A1-02",
  cardType: "etymology",
  etymologyBridge: { root: "Latin natio", es_pt: "nación / nação" },
  say: "la nation",
};

describe("language fields on cards", () => {
  it("keeps every interview card exactly as it was: no domain, no language metadata", () => {
    const lib = fromRepo(topics, questions);
    const interview = forDomain(lib, "interview");
    expect(interview.questions).toHaveLength(271);
    for (const q of interview.questions) {
      expect(q.domain).toBeUndefined();
      expect(q.lang).toBeUndefined();
    }
    expect(interview.topics.some((t) => t.slug.startsWith("lang-"))).toBe(false);
    expect(lib.skipped).toEqual([]);
  });

  it("parses the language cards of the dataset into their own domains", () => {
    const lib = fromRepo(topics, questions);
    for (const d of ["en", "fr", "de"] as const) {
      const slice = forDomain(lib, d);
      expect(slice.questions.length).toBeGreaterThan(0);
      expect(slice.topics.map((t) => t.slug)).toEqual([`lang-${d}`]);
      for (const q of slice.questions) expect(q.lang?.moduleId.startsWith(d.toUpperCase())).toBe(true);
    }
  });

  it("reads the metadata from Contentful too", () => {
    const lib = fromCda(
      { total: 1, items: [{ sys: { id: "t" }, fields: { title: "Français", slug: "lang-fr" } }] },
      { total: 1, items: [{ sys: { id: "q" }, fields: { slug: "fr-a1-02-nation", prompt: "nation?", topic: { sys: { id: "t" } }, ...lang } }] },
    );
    expect(lib.questions[0]).toMatchObject({ domain: "fr", lang: { cefrLevel: "A1", moduleId: "FR-A1-02", cardType: "etymology", say: "la nation", upgrade: null } });
  });

  it("skips a language card with missing or mismatched metadata, with a reason", () => {
    const lib = fromRepo(
      [{ slug: "lang-fr", title: "Français" }],
      [
        { slug: "a", prompt: "A?", topic: "lang-fr", domain: "fr", cefrLevel: "A1", cardType: "grammar" },
        { slug: "b", prompt: "B?", topic: "lang-fr", ...lang, moduleId: "DE-A1-02" },
        { slug: "c", prompt: "C?", topic: "lang-fr", ...lang, etymologyBridge: {} },
      ],
    );
    expect(lib.questions).toEqual([]);
    expect(lib.skipped.join("\n")).toMatch(/a: a fr card needs cefrLevel, moduleId and cardType/);
    expect(lib.skipped.join("\n")).toMatch(/b: moduleId DE-A1-02 is not on the fr track/);
    expect(lib.skipped).toHaveLength(3);
  });
});

describe("separate queues per domain", () => {
  const deck: DeckItem[] = [
    ...Array.from({ length: 12 }, (_, i) => ({ slug: `i${i}`, topic: "react", domain: "interview" as const })),
    ...Array.from({ length: 12 }, (_, i) => ({ slug: `f${i}`, topic: "lang-fr", domain: "fr" as const })),
  ];
  const now = Date.UTC(2026, 11, 7, 12);
  const scope = { topic: null, more: false };

  it("never mixes interview and language cards in one session", () => {
    expect(reviewQueue(deck, {}, now, { ...scope, domain: "interview" }).every((s) => s.startsWith("i"))).toBe(true);
    expect(reviewQueue(deck, {}, now, { ...scope, domain: "fr" }).every((s) => s.startsWith("f"))).toBe(true);
  });

  it("gives each domain its own daily new-card budget", () => {
    // Ten French cards started today leave interview prep's ten untouched.
    const progress = Object.fromEntries(
      Array.from({ length: 10 }, (_, i) => [`f${i}`, { box: 0, due: now + 600_000, last: now, added: now, reps: 1, lapses: 0 }]),
    );
    const opts = { now, dayStart: now - 3_600_000, newPerDay: 10 };
    expect(buildQueue(deck.filter((d) => d.domain === "interview").map((d) => d.slug), progress, opts)).toHaveLength(10);
    expect(buildQueue(deck.filter((d) => d.domain === "fr").map((d) => d.slug), progress, opts)).toEqual([]);
    expect(domainOf({})).toBe("interview");
  });
});
