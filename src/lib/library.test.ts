import { afterEach, describe, expect, it, vi } from "vitest";
import { fromRepo } from "@/core/content";

const base = fromRepo([{ title: "React", slug: "react" }], [{ slug: "hooks", prompt: "Hooks?", topic: "react" }]);
const feed = {
  version: 1,
  cards: [{ slug: "drill-4-1", prompt: "Pitch it", shortAnswer: "s", answer: "a", difficulty: "easy", opportunity: { title: "JSNation", kind: "cfp", deadline: "2027-03-01", url: "https://x.dev" } }],
};

async function load(env: Record<string, string>) {
  vi.resetModules();
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
  return import("./library");
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const docket = { DOCKET_URL: "https://docket.example.dev", DOCKET_DRILLS_TOKEN: "d".repeat(40) };

describe("addDrills", () => {
  it("does nothing without the Docket pair", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const { addDrills } = await load({ DOCKET_URL: "", DOCKET_DRILLS_TOKEN: "" });
    expect(await addDrills(base)).toBe(base);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("calls Docket with the bearer token and adds the Drills topic", async () => {
    const fetchSpy = vi.fn(async () => Response.json(feed));
    vi.stubGlobal("fetch", fetchSpy);
    const { addDrills } = await load(docket);
    const lib = await addDrills(base);
    expect(lib.topics.map((t) => t.slug)).toEqual(["drills", "react"]);
    expect(fetchSpy).toHaveBeenCalledWith("https://docket.example.dev/api/drills", expect.objectContaining({ headers: { Authorization: `Bearer ${"d".repeat(40)}` } }));
  });

  it("serves the library without drills when Docket is down or refuses", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("fetch failed"); }));
    let { addDrills } = await load(docket);
    expect(await addDrills(base)).toBe(base);
    vi.stubGlobal("fetch", vi.fn(async () => new Response("no", { status: 401 })));
    ({ addDrills } = await load(docket));
    expect(await addDrills(base)).toBe(base);
  });
});
