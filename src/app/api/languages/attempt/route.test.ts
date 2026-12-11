import { afterEach, describe, expect, it, vi } from "vitest";
import { AUDIT_PAPER, EXAM_PAPER } from "@/core/assess.fixture";

afterEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const claudeSays = (json: unknown) => ({ ok: true, status: 200, json: async () => ({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(json) }] }) });
const mark = (score: number, criteria: { name: string; score: number; max: number; note: string }[] = []) => ({ score, feedback: "why", criteria });

async function route(key: string | null) {
  vi.stubEnv("ANTHROPIC_API_KEY", key ?? "");
  vi.doMock("@/db/client", async (orig) => {
    const mod = await orig<typeof import("@/db/client")>();
    const db = mod.openPglite();
    return { ...mod, getDb: () => db, databaseAvailable: () => true };
  });
  return import("./route");
}

const post = (body: unknown, origin = "http://localhost") =>
  new Request("http://localhost/api/languages/attempt", { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });

async function stored(module: string) {
  const { getDb } = await import("@/db/client");
  const { readCurrentAttempt } = await import("@/db/assess");
  const { readLanguages } = await import("@/db/languages");
  const db = await getDb();
  return { attempt: await readCurrentAttempt(db, module), progress: (await readLanguages(db))[module] };
}

describe("/api/languages/attempt", () => {
  it("sets a checkpoint once, keeps the draft, marks it with Claude and records the %", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays(AUDIT_PAPER));
    vi.stubGlobal("fetch", fetch);
    const { POST } = await route("sk-test");

    const started = await (await POST(post({ action: "start", module: "FR-AUDIT-1" }))).json();
    expect(started.attempt.paper.sections[0].items[0].key).toBeNull();
    const prompt = JSON.parse(fetch.mock.calls[0]![1].body).messages[0].content as string;
    expect(prompt).toContain("FR-A1-01");
    expect(prompt).toContain("exactly 10 items");

    // A reload, or a second tab, gets the same paper without asking Claude again.
    const again = await (await POST(post({ action: "start", module: "FR-AUDIT-1" }))).json();
    expect(again.attempt.id).toBe(started.attempt.id);
    expect(fetch).toHaveBeenCalledTimes(1);

    const id = started.attempt.id;
    const answers = ["a", "b", "c", "d", "e", "f", "1", "h", "i", "j"];
    await POST(post({ action: "save", module: "FR-AUDIT-1", id, answers: [answers], plays: [[1]] }));
    // Plays never go down: a stale tab can't buy another listen.
    await POST(post({ action: "save", module: "FR-AUDIT-1", id, answers: [answers], plays: [[0]] }));
    expect((await stored("FR-AUDIT-1")).attempt).toMatchObject({ answers: [answers], plays: [[1]], status: "open" });

    // Nine open items (the choice is marked here): 1+1+0.5+1+1+0+…
    fetch.mockResolvedValueOnce(claudeSays({ items: [1, 1, 0.5, 1, 1, 0, 1, 1, 0].map((s) => mark(s)) }));
    const done = await (await POST(post({ action: "submit", module: "FR-AUDIT-1", id, section: 0, answers }))).json();
    expect(done.attempt.status).toBe("done");
    expect(done.attempt.score).toBe(75);
    expect(done.attempt.paper.sections[0].items[0].key).toBe("Key 1");
    expect(done.progress).toMatchObject({ score: 75 });
    expect(done.progress.doneAt).not.toBeNull();
    expect((await stored("FR-AUDIT-1")).progress).toMatchObject({ score: 75 });
    const graded = JSON.parse(fetch.mock.calls[1]![1].body).messages[0].content as string;
    expect(graded).toContain("Mark these 9 items");

    // A finished paper takes no more answers; the next start sets a new one.
    expect((await POST(post({ action: "submit", module: "FR-AUDIT-1", id, section: 0, answers }))).status).toBe(409);
    fetch.mockResolvedValueOnce(claudeSays(AUDIT_PAPER));
    const next = await (await POST(post({ action: "start", module: "FR-AUDIT-1" }))).json();
    expect(next.attempt.id).not.toBe(id);
  });

  it("marks a mock part by part and records it by the exam's rule", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays(EXAM_PAPER));
    vi.stubGlobal("fetch", fetch);
    const { POST } = await route("sk-test");
    const { attempt } = await (await POST(post({ action: "start", module: "FR-EXAM-A1" }))).json();
    const submit = (section: number, answers: string[]) => POST(post({ action: "submit", module: "FR-EXAM-A1", id: attempt.id, section, answers }));

    fetch.mockResolvedValueOnce(claudeSays({ items: [mark(1)] }));
    let r = await (await submit(0, ["0", "2", "neuf"])).json();
    expect(r.attempt.results[0]).toMatchObject({ score: 3, max: 3 });
    expect(r.attempt.status).toBe("open");
    expect(r.progress).toBeNull();
    // The listening transcript is graded alongside, and the next part's keys stay hidden.
    expect(JSON.parse(fetch.mock.calls[1]![1].body).messages[0].content).toContain("Le train part");
    expect(r.attempt.paper.sections[1].items[0].key).toBeNull();

    fetch.mockResolvedValueOnce(claudeSays({ items: [mark(1)] }));
    await submit(1, ["1", "midi"]);
    fetch.mockResolvedValueOnce(
      claudeSays({
        items: [
          mark(0, [
            { name: "Réalisation de la tâche", score: 4, max: 5, note: "" },
            { name: "Compétence lexicale", score: 4, max: 5, note: "" },
          ]),
        ],
      }),
    );
    await submit(2, ["Cher Paul, …"]);
    fetch.mockResolvedValueOnce(claudeSays({ items: [mark(1)] }));
    r = await (await submit(3, ["Je m'appelle Anna."])).json();
    // 25 + 25 + 20 + 2.5→3 = 73, but PO is under the 5/25 floor.
    expect(r.attempt.score).toBe(73);
    expect(r.progress).toMatchObject({ score: 73, doneAt: null });
  });

  it("falls back to the learner's own marks after the key is shown, and keeps answers when marking fails", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays(EXAM_PAPER));
    vi.stubGlobal("fetch", fetch);
    const { POST } = await route("sk-test");
    const { attempt } = await (await POST(post({ action: "start", module: "FR-EXAM-A1" }))).json();
    const id = attempt.id;

    fetch.mockResolvedValueOnce({ ok: false, status: 429, json: async () => ({}) });
    const busy = await POST(post({ action: "submit", module: "FR-EXAM-A1", id, section: 0, answers: ["0", "0", "neuf"] }));
    expect(busy.status).toBe(429);
    expect((await stored("FR-EXAM-A1")).attempt?.answers[0]).toEqual(["0", "0", "neuf"]);

    expect((await POST(post({ action: "submit", module: "FR-EXAM-A1", id, section: 0, answers: [], marks: [1] }))).status).toBe(409);
    const revealed = await (await POST(post({ action: "reveal", module: "FR-EXAM-A1", id, section: 0, answers: ["0", "0", "neuf"] }))).json();
    expect(revealed.attempt.paper.sections[0].items[2].key).toBe("Key 3");
    // Answers are frozen once the key is out.
    await POST(post({ action: "save", module: "FR-EXAM-A1", id, answers: [["1", "2", "changed"]], plays: [] }));
    expect((await POST(post({ action: "submit", module: "FR-EXAM-A1", id, section: 0, answers: [], marks: [1, 1] }))).status).toBe(400);
    const self = await (await POST(post({ action: "submit", module: "FR-EXAM-A1", id, section: 0, answers: ["1", "2", "x"], marks: [0.5] }))).json();
    expect(self.attempt.answers[0]).toEqual(["0", "0", "neuf"]);
    expect(self.attempt.results[0]).toMatchObject({ score: 1.5, graded: "self" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("refuses what it can't do: Claude off, another module's paper, other origins, regular modules", async () => {
    vi.stubGlobal("fetch", vi.fn());
    const { POST } = await route(null);
    const off = await POST(post({ action: "start", module: "FR-AUDIT-1" }));
    expect(off.status).toBe(503);
    expect((await off.json()).message).toContain("ANTHROPIC_API_KEY");
    expect((await POST(post({ action: "start", module: "FR-AUDIT-1" }, "https://evil.example"))).status).toBe(403);
    expect((await POST(post({ action: "start", module: "FR-A1-01" }))).status).toBe(400);
    expect((await POST(post({ action: "start", module: "FR-AUDIT-99" }))).status).toBe(404);

    const { getDb } = await import("@/db/client");
    const { createAttempt } = await import("@/db/assess");
    const a = await createAttempt(await getDb(), "FR-AUDIT-1", AUDIT_PAPER, "m", 1);
    expect((await POST(post({ action: "abandon", module: "FR-AUDIT-2", id: a.id }))).status).toBe(404);
    expect((await (await POST(post({ action: "abandon", module: "FR-AUDIT-1", id: a.id }))).json()).attempt.status).toBe("abandoned");
    expect((await stored("FR-AUDIT-1")).attempt).toBeNull();
  });
});
