import { afterEach, describe, expect, it, vi } from "vitest";
import { LESSON } from "@/core/tutor.fixture";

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
  return { lesson: await import("./route"), practice: await import("../practice/route") };
}

const post = (path: string, body: unknown, origin = "http://localhost") =>
  new Request(`http://localhost/api/languages/${path}`, { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });
async function stored(module: string) {
  const { getDb } = await import("@/db/client");
  const { readLesson, readPractice } = await import("@/db/tutor");
  const db = await getDb();
  return { lesson: await readLesson(db, module), practice: await readPractice(db, module) };
}

describe("/api/languages/lesson and /practice", () => {
  it("writes a lesson once, stores it, and grades practice with Claude", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(claudeSays(LESSON));
    vi.stubGlobal("fetch", fetch);
    const { lesson, practice } = await routes("sk-test");

    expect((await stored("DE-A2-09")).lesson).toBeNull();
    const written = await (await lesson.POST(post("lesson", { module: "DE-A2-09" }))).json();
    expect(written).toEqual({ lesson: LESSON, stored: true });
    expect(JSON.parse(fetch.mock.calls[0]![1].body).messages[0].content).toContain("DE-A2-09");

    // A second request reuses the stored lesson without asking Claude again.
    await lesson.POST(post("lesson", { module: "DE-A2-09" }));
    expect(fetch).toHaveBeenCalledTimes(1);
    expect((await stored("DE-A2-09")).lesson?.lesson).toEqual(LESSON);

    const five = [true, false, true, true, true].map((correct) => ({ correct, feedback: "why" }));
    fetch.mockResolvedValueOnce(claudeSays({ results: five }));
    const graded = await (await practice.POST(post("practice", { module: "DE-A2-09", answers: ["a", "b", "c", "d", "e"] }))).json();
    expect(graded.practice).toMatchObject({ score: 4, graded: "claude", answers: ["a", "b", "c", "d", "e"] });
    expect((await stored("DE-A2-09")).practice?.score).toBe(4);

    // Rewriting drops the lesson and its practice.
    fetch.mockResolvedValueOnce(claudeSays({ ...LESSON, goal: "Again." }));
    expect((await (await lesson.POST(post("lesson", { module: "DE-A2-09", fresh: true }))).json()).lesson.goal).toBe("Again.");
    expect((await stored("DE-A2-09")).practice).toBeNull();
  });

  it("saves self-marks without Claude and says Claude is off when asked to write", async () => {
    const { lesson, practice } = await routes(null);
    const res = await lesson.POST(post("lesson", { module: "DE-A2-09" }));
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe("claude_off");
    // No stored lesson yet: nothing to practise.
    expect((await practice.POST(post("practice", { module: "DE-A2-09", answers: ["", "", "", "", ""], marks: [true, true, false, false, false] }))).status).toBe(404);
  });

  it("serves a pre-written course lesson without Claude, never rewrites it, and practises against it", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const { lesson, practice } = await routes(null);
    const res = await (await lesson.POST(post("lesson", { module: "FR-A1-01", fresh: true }))).json();
    expect(res.source).toBe("course");
    expect(res.lesson.tasks).toHaveLength(5);
    expect(fetch).not.toHaveBeenCalled();
    expect((await stored("FR-A1-01")).lesson).toBeNull();
    const marked = await practice.POST(post("practice", { module: "FR-A1-01", answers: ["a", "b", "c", "d", "e"], marks: [true, true, true, false, true] }));
    expect(marked.status).toBe(200);
    expect((await stored("FR-A1-01")).practice?.score).toBe(4);
  });

  it("hides practice left from a Claude lesson the course lesson replaced, and clears it on the next attempt", async () => {
    const { practice } = await routes(null);
    const { getDb } = await import("@/db/client");
    const { saveLesson, savePractice } = await import("@/db/tutor");
    const { lessonState } = await import("@/lib/tutor");
    const db = await getDb();
    await saveLesson(db, { moduleId: "FR-A1-01", lesson: LESSON, model: "m", createdAt: 1 });
    await savePractice(db, "FR-A1-01", { answers: ["x", "x", "x", "x", "x"], results: [], score: 0, graded: "self", at: 2 });
    const before = await lessonState("FR-A1-01");
    expect(before.lesson?.source).toBe("course");
    expect(before.practice).toBeNull();
    await practice.POST(post("practice", { module: "FR-A1-01", answers: ["a", "b", "c", "d", "e"], marks: [true, false, true, true, true] }));
    expect((await stored("FR-A1-01")).lesson).toBeNull();
    expect((await lessonState("FR-A1-01")).practice?.score).toBe(4);
  });

  it("refuses other sites, checkpoints and unknown modules", async () => {
    const { lesson, practice } = await routes("sk-test");
    expect((await lesson.POST(post("lesson", { module: "DE-A2-09" }, "https://evil.example"))).status).toBe(403);
    expect((await practice.POST(post("practice", { module: "DE-A2-09", answers: [] }, "https://evil.example"))).status).toBe(403);
    expect((await lesson.POST(post("lesson", { module: "FR-AUDIT-1" }))).status).toBe(404);
    expect((await lesson.POST(post("lesson", { module: "FR-A1-99" }))).status).toBe(404);
    expect((await practice.POST(post("practice", { module: "DE-A2-09", answers: ["a"] }))).status).toBe(400);
  });

  it("maps Claude being busy or failing to a clear error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce({ ok: false, status: 429 }).mockResolvedValueOnce({ ok: false, status: 500 }));
    const { lesson } = await routes("sk-test");
    expect((await lesson.POST(post("lesson", { module: "DE-A2-09" }))).status).toBe(429);
    expect((await lesson.POST(post("lesson", { module: "DE-A2-09" }))).status).toBe(502);
  });
});
