import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

async function route(key: string | null) {
  vi.stubEnv("OPENAI_API_KEY", key ?? "");
  return import("./route");
}

function post(body: Record<string, unknown>, origin = "http://localhost") {
  return new Request("http://localhost/api/languages/tts", { method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify(body) });
}

describe("/api/languages/tts", () => {
  it("sends the text to OpenAI and returns the audio", async () => {
    const audio = new Uint8Array([1, 2, 3]).buffer;
    const fetch = vi.fn().mockResolvedValueOnce({ ok: true, status: 200, arrayBuffer: async () => audio });
    vi.stubGlobal("fetch", fetch);
    const { POST } = await route("sk-test");

    const res = await POST(post({ text: "Bonjour", voice: "alloy", speed: 0.95 }));
    expect(res.headers.get("content-type")).toBe("audio/mpeg");
    expect(new Uint8Array(await res.arrayBuffer())).toEqual(new Uint8Array(audio));
    const [url, init] = fetch.mock.calls[0]!;
    expect(url).toBe("https://api.openai.com/v1/audio/speech");
    expect(init.headers.authorization).toBe("Bearer sk-test");
    const sent = JSON.parse(init.body as string);
    expect(sent).toMatchObject({ model: "tts-1", voice: "alloy", input: "Bonjour", speed: 0.95 });
  });

  it("refuses other origins and bad bodies", async () => {
    const { POST } = await route("sk-test");
    expect((await POST(post({ text: "Bonjour", voice: "alloy", speed: 0.95 }, "https://evil.example"))).status).toBe(403);
    expect((await POST(post({ voice: "alloy", speed: 0.95 }))).status).toBe(400);
    expect((await POST(post({ text: "Bonjour", voice: "nope", speed: 0.95 }))).status).toBe(400);
    expect((await POST(post({ text: "Bonjour", voice: "alloy" }))).status).toBe(400);
  });

  it("says text-to-speech is off without a key, and maps OpenAI failures to a clear error", async () => {
    const { POST } = await route(null);
    expect((await POST(post({ text: "Bonjour", voice: "alloy", speed: 0.95 }))).status).toBe(503);

    vi.resetModules();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce({ ok: false, status: 429 }));
    const { POST: withKey } = await route("sk-test");
    expect((await withKey(post({ text: "Bonjour", voice: "alloy", speed: 0.95 }))).status).toBe(429);
  });
});
