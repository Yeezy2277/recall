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
  return import("./route");
}

const post = (body: unknown, origin = "http://localhost") => new Request("http://localhost/api/languages/listening", { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });

async function stored(module: string) {
  const { getDb } = await import("@/db/client");
  const { readListening } = await import("@/db/listening");
  return readListening(await getDb(), module);
}

describe("/api/languages/listening", () => {
  it("writes a check once, stores it, and withholds the key until it's graded", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays(LISTENING_RAW));
    vi.stubGlobal("fetch", fetch);
    const { POST } = await routes("sk-test");

    expect(await stored("FR-A1-02")).toBeNull();
    const written = (await (await POST(post({ module: "FR-A1-02" }))).json()) as { section: { items: { key: string | null; answer: number | null }[] } };
    expect(written.section.items[0]!.key).toBeNull();
    expect(written.section.items[0]!.answer).toBeNull();
    expect(JSON.parse(fetch.mock.calls[0]![1].body).messages[0].content).toContain("FR-A1-02");

    // The real key is kept server-side.
    const full = await stored("FR-A1-02");
    expect(full?.section.items[0]!.key).toBe("Du pain");

    // A second request reuses the stored check without asking Claude again.
    await POST(post({ module: "FR-A1-02" }));
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("says Claude is off, and refuses an unknown module or a cross-origin request", async () => {
    const { POST } = await routes(null);
    expect((await POST(post({ module: "FR-A1-02" }))).status).toBe(503);
    expect((await POST(post({ module: "FR-NOPE-01" }))).status).toBe(404);
    expect((await POST(post({ module: "FR-A1-02" }, "http://evil.example"))).status).toBe(403);
  });
});
