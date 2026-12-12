import { afterEach, describe, expect, it, vi } from "vitest";
import { LISTENING_RAW } from "@/core/listening.fixture";

afterEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const claudeSays = (json: unknown) => ({ ok: true, status: 200, json: async () => ({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(json) }] }) });

async function routes(key: string | null) {
  vi.stubEnv("ANTHROPIC_API_KEY", key ?? "");
  vi.doMock("@/db/client", async (orig) => {
    const mod = await orig<typeof import("@/db/client")>();
    const db = mod.openPglite();
    return { ...mod, getDb: () => db, databaseAvailable: () => true };
  });
  const listening = await import("../route");
  const grade = await import("./route");
  return { listening, grade };
}

const post = (path: "listening" | "listening/grade", body: unknown) => new Request(`http://localhost/api/languages/${path}`, { method: "POST", headers: { "content-type": "application/json", origin: "http://localhost" }, body: JSON.stringify(body) });

describe("/api/languages/listening/grade", () => {
  it("marks the open item with Claude, scores the choice item itself, and keeps nothing afterwards", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays(LISTENING_RAW));
    vi.stubGlobal("fetch", fetch);
    const { listening, grade } = await routes("sk-test");
    await listening.POST(post("listening", { module: "FR-A1-02" }));

    fetch.mockResolvedValueOnce(claudeSays({ items: [{ score: 1, feedback: "Bien.", criteria: [] }] }));
    const graded = (await (await grade.POST(post("listening/grade", { module: "FR-A1-02", answers: ["0", "s'il vous plaît"] }))).json()) as { result: { score: number; max: number; items: { score: number }[] } };
    expect(graded.result).toMatchObject({ score: 2, max: 2 });
    expect(graded.result.items[0]).toMatchObject({ score: 1 }); // choice, scored locally
    expect(graded.result.items[1]).toMatchObject({ score: 1 }); // short, scored by Claude
  });

  it("reveals the real key on request, without grading", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays(LISTENING_RAW));
    vi.stubGlobal("fetch", fetch);
    const { listening, grade } = await routes("sk-test");
    await listening.POST(post("listening", { module: "FR-A1-02" }));

    const revealed = (await (await grade.POST(post("listening/grade", { module: "FR-A1-02", reveal: true }))).json()) as { section: { items: { key: string }[] } };
    expect(revealed.section.items[0]!.key).toBe("Du pain");
    expect(fetch).toHaveBeenCalledTimes(1); // the generation call only — no marking call for a reveal
  });

  it("accepts the learner's own marks after a reveal, without asking Claude", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays(LISTENING_RAW));
    vi.stubGlobal("fetch", fetch);
    const { listening, grade } = await routes("sk-test");
    await listening.POST(post("listening", { module: "FR-A1-02" }));

    const graded = (await (await grade.POST(post("listening/grade", { module: "FR-A1-02", answers: ["0", "almost"], marks: [0.5] }))).json()) as { result: { score: number; graded: string } };
    expect(graded.result).toMatchObject({ score: 1.5, graded: "self" });
    expect(fetch).toHaveBeenCalledTimes(1); // no marking call
  });

  it("404s on an ungenerated module", async () => {
    const { grade } = await routes("sk-test");
    expect((await grade.POST(post("listening/grade", { module: "FR-A1-02", answers: ["0"] }))).status).toBe(404);
  });
});
