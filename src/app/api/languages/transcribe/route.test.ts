import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

async function route(key: string | null) {
  vi.stubEnv("GROQ_API_KEY", key ?? "");
  return import("./route");
}

function post(fields: { audio?: Blob; lang?: string }, origin = "http://localhost") {
  const form = new FormData();
  if (fields.audio) form.set("audio", fields.audio, "answer.webm");
  if (fields.lang !== undefined) form.set("lang", fields.lang);
  return new Request("http://localhost/api/languages/transcribe", { method: "POST", headers: { origin }, body: form });
}

const audio = () => new Blob([new Uint8Array([1, 2, 3])], { type: "audio/webm" });

describe("/api/languages/transcribe", () => {
  it("sends the recording to Groq and returns its transcript", async () => {
    const fetch = vi.fn().mockResolvedValueOnce({ ok: true, status: 200, text: async () => "Je suis fatigué.\n" });
    vi.stubGlobal("fetch", fetch);
    const { POST } = await route("gsk-test");

    const res = await POST(post({ audio: audio(), lang: "fr" }));
    expect(await res.json()).toEqual({ text: "Je suis fatigué." });
    const [url, init] = fetch.mock.calls[0]!;
    expect(url).toBe("https://api.groq.com/openai/v1/audio/transcriptions");
    expect(init.headers.authorization).toBe("Bearer gsk-test");
    const sent = init.body as FormData;
    expect(sent.get("language")).toBe("fr");
    expect(sent.get("model")).toBe("whisper-large-v3-turbo");
  });

  it("refuses other origins, bad bodies and unknown tracks", async () => {
    const { POST } = await route("gsk-test");
    expect((await POST(post({ audio: audio(), lang: "fr" }, "https://evil.example"))).status).toBe(403);
    expect((await POST(post({ lang: "fr" }))).status).toBe(400);
    expect((await POST(post({ audio: audio(), lang: "xx" }))).status).toBe(400);
    expect((await POST(post({ audio: new Blob([]), lang: "fr" }))).status).toBe(400);
  });

  it("says transcription is off without a key, and maps Groq failures to a clear error", async () => {
    const { POST } = await route(null);
    expect((await POST(post({ audio: audio(), lang: "fr" }))).status).toBe(503);

    vi.resetModules();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce({ ok: false, status: 429 }));
    const { POST: withKey } = await route("gsk-test");
    expect((await withKey(post({ audio: audio(), lang: "fr" }))).status).toBe(429);
  });
});
