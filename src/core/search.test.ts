import { describe, expect, it } from "vitest";
import { search } from "./search";

const docs = [
  { slug: "a", prompt: "What is a closure?", shortAnswer: "A function with its scope.", topic: "JavaScript", tags: ["scope"] },
  { slug: "b", prompt: "useEffect pitfalls", shortAnswer: "Stale closure in effects.", topic: "React", tags: ["hooks"] },
  { slug: "c", prompt: "CORS preflight", shortAnswer: "OPTIONS request.", topic: "Security", tags: ["http"] },
];

describe("search", () => {
  it("ranks prompt matches above body matches", () => {
    expect(search(docs, "closure").map((d) => d.slug)).toEqual(["a", "b"]);
  });

  it("requires every term to match", () => {
    expect(search(docs, "closure effects").map((d) => d.slug)).toEqual(["b"]);
  });

  it("is case-insensitive and ignores extra spaces", () => {
    expect(search(docs, "  CORS  ").map((d) => d.slug)).toEqual(["c"]);
  });

  it("returns nothing for an empty query", () => {
    expect(search(docs, "   ")).toEqual([]);
  });
});
