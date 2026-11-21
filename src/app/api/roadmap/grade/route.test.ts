import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

const post = (body: unknown, origin = "http://localhost") =>
  new Request("http://localhost/api/roadmap/grade", { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });
const answers = ["a", "b", "c", "d", "e"];

async function route(key: string) {
  vi.stubEnv("ANTHROPIC_API_KEY", key);
  return import("./route");
}

describe("POST /api/roadmap/grade", () => {
  it("asks you to grade yourself when Claude isn't configured", async () => {
    const { POST } = await route("");
    expect(await (await POST(post({ node: "two-pointers", answers }))).json()).toEqual({ mode: "self" });
  });

  it("refuses other origins, unknown nodes and a wrong number of answers", async () => {
    const { POST } = await route("");
    expect((await POST(post({ node: "two-pointers", answers }, "https://evil.example"))).status).toBe(403);
    expect((await POST(post({ node: "graphs", answers }))).status).toBe(404);
    expect((await POST(post({ node: "two-pointers", answers: ["a"] }))).status).toBe(400);
  });

  it("calls the Messages API with the key, version and fallback beta, and returns the verdict", async () => {
    const results = answers.map((_, i) => ({ correct: i !== 0, feedback: "ok" }));
    const f = vi.fn(async () => Response.json({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({ results }) }] }));
    vi.stubGlobal("fetch", f);
    const { POST } = await route("sk-test");
    const res = await POST(post({ node: "two-pointers", answers }));
    expect(await res.json()).toEqual({ mode: "graded", results, passed: true });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.anthropic.com/v1/messages");
    expect(init.headers).toMatchObject({ "x-api-key": "sk-test", "anthropic-version": "2026-10-21", "anthropic-beta": "server-side-fallback-2026-07-01" });
  });

  it("explains a refusal or an API error instead of failing silently", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ stop_reason: "refusal", content: [] })));
    let { POST } = await route("sk-test");
    let res = await POST(post({ node: "two-pointers", answers }));
    expect(res.status).toBe(502);
    expect((await res.json()).message).toMatch(/declined/);
    vi.stubGlobal("fetch", vi.fn(async () => new Response("busy", { status: 429 })));
    vi.resetModules();
    ({ POST } = await route("sk-test"));
    res = await POST(post({ node: "two-pointers", answers }));
    expect(res.status).toBe(429);
  });
});
