import { afterEach, describe, expect, it, vi } from "vitest";
import { DAY } from "@/core/schedule";

afterEach(() => {
  vi.unstubAllEnvs();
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

const st = { box: 1, due: 10 + DAY, last: 10, added: 1, reps: 1, lapses: 0 };
const post = (body: unknown, origin = "http://localhost") =>
  new Request("http://localhost/api/progress", { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });

describe("/api/progress", () => {
  it("saves and returns the merged progress", async () => {
    const { POST, GET } = await route();
    const res = await POST(post({ cards: { hooks: st }, log: [{ slug: "hooks", action: "good", at: 10 }] }));
    expect(await res.json()).toEqual({ enabled: true, cards: { hooks: st } });
    expect(await (await GET()).json()).toEqual({ enabled: true, cards: { hooks: st } });
  });

  it("refuses another site's request and a malformed body", async () => {
    const { POST, DELETE } = await route();
    expect((await POST(post({ cards: {} }, "https://evil.example"))).status).toBe(403);
    expect((await DELETE(new Request("http://localhost/api/progress", { method: "DELETE", headers: { origin: "https://evil.example" } }))).status).toBe(403);
    expect((await POST(post({ cards: { "Bad Slug": st } }))).status).toBe(400);
  });

  it("says when there is no database, so the browser keeps working on its own", async () => {
    vi.doMock("@/db/client", () => ({ databaseAvailable: () => false, getDb: () => Promise.reject(new Error("no")) }));
    const { GET } = await import("./route");
    expect(await (await GET()).json()).toMatchObject({ enabled: false });
  });
});
