// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";

async function fresh() {
  localStorage.clear();
  vi.resetModules();
  const learning = await import("./learning");
  const progress = await import("./progress");
  progress.setTransport(null);
  return { learning, progress };
}

describe("learning store", () => {
  it("learning a lesson records it and starts its cards in review, once", async () => {
    const { learning, progress } = await fresh();
    learning.setLearningTransport(null);
    learning.learnLesson("two-pointers/opposite-ends", ["rm-a-1", "rm-a-2"], 1000);
    expect(learning.readLearningState().lessons).toEqual({ "two-pointers/opposite-ends": 1000 });
    expect(progress.readProgress()["rm-a-1"]).toMatchObject({ box: 0 });
    // A second click keeps the first time and doesn't reset the cards.
    progress.record("rm-a-1", "good", 2000);
    learning.learnLesson("two-pointers/opposite-ends", ["rm-a-1", "rm-a-2"], 3000);
    expect(learning.readLearningState().lessons["two-pointers/opposite-ends"]).toBe(1000);
    expect(progress.readProgress()["rm-a-1"]).toMatchObject({ box: 1 });
  });

  it("testing out sends unstudied cards to box 2 and leaves studied ones alone", async () => {
    const { learning, progress } = await fresh();
    learning.setLearningTransport(null);
    progress.record("seen", "again", 500);
    learning.testOutNode("two-pointers", 4, ["seen", "unseen"], 1000);
    expect(learning.readLearningState().nodes["two-pointers"]).toEqual({ at: 1000, score: 4 });
    expect(progress.readProgress().seen).toMatchObject({ box: 0 });
    expect(progress.readProgress().unseen).toMatchObject({ box: 2 });
  });

  it("sends changes to the server and adopts its merged copy", async () => {
    const { learning } = await fresh();
    const t = vi.fn(async () => ({ enabled: true as const, lessons: { "a/x": 5, "b/y": 9 }, nodes: {} }));
    learning.setLearningTransport(t);
    learning.learnLesson("a/x", [], 7);
    await vi.waitFor(() => expect(learning.readLearningState().lessons).toEqual({ "a/x": 5, "b/y": 9 }));
    expect(t).toHaveBeenCalledWith({ lessons: { "a/x": 7 }, nodes: {} });
  });
});
