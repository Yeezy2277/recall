import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const claudeSays = (json: unknown) => ({ ok: true, status: 200, json: async () => ({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(json) }] }) });

async function route(key: string | null) {
  vi.stubEnv("ANTHROPIC_API_KEY", key ?? "");
  return import("./route");
}

const post = (body: unknown, origin = "http://localhost") => new Request("http://localhost/api/languages/roleplay", { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });

describe("/api/languages/roleplay", () => {
  it("opens the conversation for a real module and reports turns left", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays({ reply: "Bonjour ! Comment tu t'appelles ?", debrief: null }));
    vi.stubGlobal("fetch", fetch);
    const { POST } = await route("sk-test");

    const res = await POST(post({ action: "start", module: "FR-A1-01" }));
    expect(await res.json()).toEqual({ reply: "Bonjour ! Comment tu t'appelles ?", done: false, debrief: null, turnsLeft: 5 });
    expect(JSON.parse(fetch.mock.calls[0]![1].body).messages[0].content).toContain("Open the conversation");
  });

  it("carries the transcript forward and ends with a debrief on the last turn", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays({ reply: "Au revoir !", debrief: "Good use of present tense; work on word order next." }));
    vi.stubGlobal("fetch", fetch);
    const { POST } = await route("sk-test");

    const turns = Array.from({ length: 10 }, (_, i) => ({ speaker: i % 2 === 0 ? ("partner" as const) : ("learner" as const), text: `turn ${i}` }));
    const res = await POST(post({ action: "reply", module: "FR-A1-01", turns, text: "Je m'appelle Ana." }));
    expect(await res.json()).toEqual({ reply: "Au revoir !", done: true, debrief: "Good use of present tense; work on word order next.", turnsLeft: 0 });
    expect(JSON.parse(fetch.mock.calls[0]![1].body).messages[0].content).toContain("write the debrief now");
  });

  it("refuses other origins, bad bodies, unknown modules and non-speaking modules", async () => {
    const { POST } = await route("sk-test");
    expect((await POST(post({ action: "start", module: "FR-A1-01" }, "https://evil.example"))).status).toBe(403);
    expect((await POST(post({ action: "start" }))).status).toBe(400);
    expect((await POST(post({ action: "start", module: "FR-NOPE-01" }))).status).toBe(404);
    expect((await POST(post({ action: "start", module: "FR-AUDIT-1" }))).status).toBe(404);
  });

  it("says Claude is off without a key, and maps Claude failures to a clear error", async () => {
    const { POST } = await route(null);
    expect((await POST(post({ action: "start", module: "FR-A1-01" }))).status).toBe(503);

    vi.resetModules();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce({ ok: false, status: 429 }));
    const { POST: withKey } = await route("sk-test");
    expect((await withKey(post({ action: "start", module: "FR-A1-01" }))).status).toBe(429);
  });
});
