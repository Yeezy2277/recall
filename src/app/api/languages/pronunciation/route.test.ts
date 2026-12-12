import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const azureSays = (json: unknown) => Promise.resolve({ ok: true, status: 200, json: async () => json });

async function route(key: string | null, region: string | null = "eastus") {
  vi.stubEnv("AZURE_SPEECH_KEY", key ?? "");
  vi.stubEnv("AZURE_SPEECH_REGION", key ? (region ?? "") : "");
  return import("./route");
}

function post(fields: { audio?: Blob; lang?: string; module?: string; task?: string }, origin = "http://localhost") {
  const form = new FormData();
  if (fields.audio) form.set("audio", fields.audio, "answer.webm");
  if (fields.lang !== undefined) form.set("lang", fields.lang);
  if (fields.module !== undefined) form.set("module", fields.module);
  if (fields.task !== undefined) form.set("task", fields.task);
  return new Request("http://localhost/api/languages/pronunciation", { method: "POST", headers: { origin }, body: form });
}

const audio = () => new Blob([new Uint8Array([1, 2, 3])], { type: "audio/webm" });
const azureResult = { RecognitionStatus: "Success", NBest: [{ Display: "bonjour merci", PronunciationAssessment: { AccuracyScore: 92, FluencyScore: 88, CompletenessScore: 100, PronScore: 90 }, Words: [] }] };

// PT-A1-01's pre-written course lesson has a speak task (index 4) with one fixed sentence to read aloud.
describe("/api/languages/pronunciation", () => {
  it("scores a read-aloud task's recording against its own reference, looked up server-side", async () => {
    const fetch = vi.fn().mockReturnValueOnce(azureSays(azureResult));
    vi.stubGlobal("fetch", fetch);
    const { POST } = await route("azure-key");

    const res = await POST(post({ audio: audio(), lang: "pt", module: "PT-A1-01", task: "4" }));
    expect(await res.json()).toEqual({ text: "bonjour merci", accuracy: 92, fluency: 88, completeness: 100, overall: 90, words: [] });
    const [url, init] = fetch.mock.calls[0]!;
    expect(url).toContain("eastus.stt.speech.microsoft.com");
    expect(init.headers["Ocp-Apim-Subscription-Key"]).toBe("azure-key");
    const config = JSON.parse(Buffer.from(init.headers["Pronunciation-Assessment"], "base64").toString());
    expect(config.ReferenceText).toBe("A mulher não tem pão, mas tem um carro na rua.");
  });

  it("refuses a non-speak task and a speak task with no fixed sentence", async () => {
    const { POST } = await route("azure-key");
    expect((await POST(post({ audio: audio(), lang: "pt", module: "PT-A1-01", task: "0" }))).status).toBe(404);
    // FR-A1-04's speak task quotes the examiner's question, an open production task, not read-aloud.
    expect((await POST(post({ audio: audio(), lang: "fr", module: "FR-A1-04", task: "4" }))).status).toBe(404);
  });

  it("refuses other origins, bad bodies and unknown modules", async () => {
    const { POST } = await route("azure-key");
    expect((await POST(post({ audio: audio(), lang: "pt", module: "PT-A1-01", task: "4" }, "https://evil.example"))).status).toBe(403);
    expect((await POST(post({ lang: "pt", module: "PT-A1-01", task: "4" }))).status).toBe(400);
    expect((await POST(post({ audio: audio(), lang: "xx", module: "PT-A1-01", task: "4" }))).status).toBe(400);
    expect((await POST(post({ audio: audio(), lang: "pt", module: "PT-A1-01", task: "nope" }))).status).toBe(400);
    expect((await POST(post({ audio: new Blob([]), lang: "pt", module: "PT-A1-01", task: "4" }))).status).toBe(400);
    expect((await POST(post({ audio: audio(), lang: "pt", module: "PT-NOPE-01", task: "4" }))).status).toBe(404);
  });

  it("says pronunciation scoring is off without a key, and maps Azure failures to a clear error", async () => {
    const { POST } = await route(null);
    expect((await POST(post({ audio: audio(), lang: "pt", module: "PT-A1-01", task: "4" }))).status).toBe(503);

    vi.resetModules();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce({ ok: false, status: 429 }));
    const { POST: withKey } = await route("azure-key");
    expect((await withKey(post({ audio: audio(), lang: "pt", module: "PT-A1-01", task: "4" }))).status).toBe(429);
  });
});
