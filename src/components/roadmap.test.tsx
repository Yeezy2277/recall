// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes } from "react";
import { clearLearning, setLearningTransport, readLearningState } from "@/lib/learning";
import { readProgress, replaceProgress, setTransport } from "@/lib/progress";
import { SkipTest } from "./SkipTest";
import { LessonDone } from "./LessonDone";

vi.mock("next/link", () => ({
  default: ({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a href={href} {...rest} />,
}));

const quiz = Array.from({ length: 5 }, (_, i) => ({ q: `Question ${i + 1}?`, reference: `Reference ${i + 1}`, points: [`point ${i + 1}`] }));
const props = { nodeId: "two-pointers", nodeTitle: "Two pointers", quiz, cardSlugs: ["c1"], lessons: [{ id: "opposite-ends", title: "Ends" }] };

beforeEach(() => {
  localStorage.clear();
  setTransport(null);
  setLearningTransport(null);
  clearLearning();
  replaceProgress({});
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("SkipTest", () => {
  it("grades with Claude and records a pass", async () => {
    const results = quiz.map((_, i) => ({ correct: i < 4, feedback: `fb ${i + 1}` }));
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ mode: "graded", results, passed: true })));
    render(<SkipTest {...props} />);
    await userEvent.type(screen.getByLabelText("Question 1?"), "my answer");
    await userEvent.click(screen.getByRole("button", { name: "Check my answers" }));
    expect(await screen.findByRole("heading", { name: /4 of 5/ })).toBeTruthy();
    expect(screen.getByText("fb 5")).toBeTruthy();
    expect(readLearningState().nodes["two-pointers"]).toMatchObject({ score: 4 });
    expect(readProgress().c1).toMatchObject({ box: 2 });
  });

  it("falls back to grading yourself, and a fail records nothing", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ mode: "self" })));
    render(<SkipTest {...props} />);
    await userEvent.type(screen.getByLabelText("Question 2?"), "x");
    await userEvent.click(screen.getByRole("button", { name: "Check my answers" }));
    const boxes = await screen.findAllByRole("checkbox");
    await userEvent.click(boxes[0]!);
    await userEvent.click(screen.getByRole("button", { name: "Count my result" }));
    expect(await screen.findByRole("heading", { name: /1 of 5/ })).toBeTruthy();
    expect(readLearningState().nodes["two-pointers"]).toBeUndefined();
    expect(screen.getByRole("link", { name: "Start the lessons" }).getAttribute("href")).toBe("/roadmap/two-pointers/opposite-ends");
  });

  it("says what went wrong when grading fails, with a way forward", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ message: "Claude is rate-limiting right now." }, { status: 429 })));
    render(<SkipTest {...props} />);
    await userEvent.type(screen.getByLabelText("Question 1?"), "x");
    await userEvent.click(screen.getByRole("button", { name: "Check my answers" }));
    expect((await screen.findByRole("alert")).textContent).toContain("rate-limiting");
    expect(screen.getByRole("button", { name: "Grade it myself" })).toBeTruthy();
  });
});

describe("LessonDone", () => {
  it("marks the lesson learned and starts its cards", async () => {
    render(<LessonDone lessonId="two-pointers/opposite-ends" cardSlugs={["c1", "c2"]} next={{ href: "/roadmap/two-pointers", label: "Back" }} />);
    await userEvent.click(screen.getByRole("button", { name: "I've got it" }));
    expect(readLearningState().lessons["two-pointers/opposite-ends"]).toBeTypeOf("number");
    expect(Object.keys(readProgress())).toEqual(["c1", "c2"]);
    expect(screen.getByRole("status").textContent).toContain("2 cards");
  });
});
