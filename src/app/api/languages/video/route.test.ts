import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.resetModules();
  vi.unstubAllEnvs();
});

async function route() {
  vi.doMock("@/db/client", async (orig) => {
    const mod = await orig<typeof import("@/db/client")>();
    const db = mod.openPglite();
    return { ...mod, getDb: () => db, databaseAvailable: () => true };
  });
  return import("./route");
}

const post = (body: unknown, origin = "http://localhost") =>
  new Request("http://localhost/api/languages/video", { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });

describe("/api/languages/video", () => {
  it("remembers unfit videos per module and starts over on reset", async () => {
    const { POST } = await route();
    const { courseVideos } = await import("@/lib/languages");
    const [first, second] = courseVideos.get("FR-A1-01")!;

    expect(await (await POST(post({ module: "FR-A1-01", skip: first!.id }))).json()).toEqual({ skipped: [first!.id] });
    // Skipping twice keeps one entry.
    await POST(post({ module: "FR-A1-01", skip: first!.id }));
    expect(await (await POST(post({ module: "FR-A1-01", skip: second!.id }))).json()).toEqual({ skipped: [first!.id, second!.id] });

    const { readSkippedVideos } = await import("@/db/tutor");
    const { getDb } = await import("@/db/client");
    expect(await readSkippedVideos(await getDb(), "FR-A1-01")).toEqual([first!.id, second!.id]);

    expect(await (await POST(post({ module: "FR-A1-01", reset: true }))).json()).toEqual({ skipped: [] });
  });

  it("refuses other origins, foreign videos and modules without videos", async () => {
    const { POST } = await route();
    expect((await POST(post({ module: "FR-A1-01", skip: "aaaaaaaaaaa" }, "https://evil.example"))).status).toBe(403);
    expect((await POST(post({ module: "FR-A1-01", skip: "aaaaaaaaaaa" }))).status).toBe(404);
    expect((await POST(post({ module: "FR-B2-102", reset: true }))).status).toBe(404);
    expect((await POST(post({ module: "FR-A1-01" }))).status).toBe(400);
  });
});
