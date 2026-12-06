import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.resetModules();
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
  new Request("http://localhost/api/languages", { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });

const st = { steps: 3, doneAt: null, score: null, at: 10 };

describe("/api/languages", () => {
  it("saves and returns module progress", async () => {
    const { POST, GET } = await route();
    expect(await (await POST(post({ modules: { "DE-A1-01": st } }))).json()).toEqual({ enabled: true, modules: { "DE-A1-01": st } });
    expect(await (await GET()).json()).toEqual({ enabled: true, modules: { "DE-A1-01": st } });
  });

  it("refuses another site, unknown module ids and impossible states", async () => {
    const { POST } = await route();
    expect((await POST(post({ modules: {} }, "https://evil.example"))).status).toBe(403);
    expect((await POST(post({ modules: { "XX-A1-01": st } }))).status).toBe(400);
    expect((await POST(post({ modules: { "DE-A1-01": { ...st, steps: 99 } } }))).status).toBe(400);
    expect((await POST(post({ modules: { "DE-AUDIT-1": { ...st, score: 101 } } }))).status).toBe(400);
  });

  it("says when there is no database", async () => {
    vi.doMock("@/db/client", () => ({ databaseAvailable: () => false, getDb: () => Promise.reject(new Error("no")) }));
    const { GET } = await import("./route");
    expect(await (await GET()).json()).toMatchObject({ enabled: false });
  });
});
