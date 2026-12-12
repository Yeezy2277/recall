// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { buildSyllabus } from "@/core/languages";
import { clearLanguageProgress, readLanguageProgress, setLanguagesTransport } from "@/lib/languageProgress";
import { LessonPanel, type LessonView } from "./LessonPanel";

const refresh = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

const skills = [
  { id: "CO", label: "Compréhension de l'oral" },
  { id: "PO", label: "Production orale" },
];
const syllabus = buildSyllabus({
  started: "2026-12-07",
  tracks: ["en", "de", "fr", "es", "pt"].map((id) => ({
    id,
    title: id,
    subtitle: "x",
    span: "x",
    exam: { family: "Test exam", skills },
    groups: [{ title: "g", items: [{ id: `${id.toUpperCase()}-A1-01`, title: "Sounds", skills: ["CO"], canDo: "I can do the thing." }] }],
  })),
});

const kinds = ["recognize", "transform", "produce", "translate", "speak"] as const;
const lesson: LessonView = {
  source: "claude",
  createdAt: Date.UTC(2026, 11, 10),
  goal: <p>Read French aloud.</p>,
  body: <h2>Why</h2>,
  traps: <p>librairie</p>,
  tasks: kinds.map((kind, i) => ({ kind, prompt: <p>Task {i + 1}</p>, reference: <p>Key {i + 1}</p>, canScorePronunciation: false })),
  cards: [{ prompt: "être?", shortAnswer: <p>to be</p> }],
};
const base = { moduleId: "FR-A1-01", track: syllabus.tracks.find((t) => t.id === "fr")!, claude: true, database: true, failed: false, lesson: null, practice: null };

const reply = (body: unknown, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }));

beforeEach(() => {
  localStorage.clear();
  setLanguagesTransport(null);
  clearLanguageProgress();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("LessonPanel", () => {
  it("asks for the lesson to be written and re-renders the page", async () => {
    const fetch = vi.fn().mockReturnValueOnce(reply({ lesson: {}, stored: true }));
    vi.stubGlobal("fetch", fetch);
    render(<LessonPanel {...base} />);
    await userEvent.click(screen.getByRole("button", { name: "Write the lesson" }));
    expect(JSON.parse(fetch.mock.calls[0]![1].body)).toEqual({ module: "FR-A1-01", fresh: false });
    expect(refresh).toHaveBeenCalled();
  });

  it("shows why it can't write one: Claude off, no database, a read failure, or Claude's own error", async () => {
    render(<LessonPanel {...base} claude={false} />);
    expect(screen.getByText(/ANTHROPIC_API_KEY/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Write the lesson" })).toBeNull();
    cleanup();
    render(<LessonPanel {...base} database={false} />);
    expect(screen.getByText(/No database/)).toBeTruthy();
    cleanup();
    render(<LessonPanel {...base} failed />);
    expect(screen.getByRole("alert").textContent).toContain("Couldn't load the lesson.");
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(refresh).toHaveBeenCalled();
    cleanup();
    vi.stubGlobal("fetch", vi.fn().mockReturnValueOnce(reply({ message: "Claude is rate-limiting right now." }, 429)));
    render(<LessonPanel {...base} />);
    await userEvent.click(screen.getByRole("button", { name: "Write the lesson" }));
    expect((await screen.findByRole("alert")).textContent).toContain("rate-limiting");
  });

  it("checks the practice with Claude, shows the key after, and ticks the steps", async () => {
    const fetch = vi.fn().mockReturnValueOnce(reply({ practice: { answers: ["a", "", "", "", ""], results: kinds.map((_, i) => ({ correct: i === 0, feedback: i === 0 ? "" : "Use être." })), score: 1, graded: "claude", at: 1 } }));
    vi.stubGlobal("fetch", fetch);
    render(<LessonPanel {...base} lesson={lesson} />);
    expect(screen.getByRole("heading", { name: "Why" })).toBeTruthy();

    // Practice starts without the key, and the check needs at least one answer.
    expect(screen.queryByText("Key 1")).toBeNull();
    const check = screen.getByRole("button", { name: "Check my answers" });
    expect(check.matches(":disabled")).toBe(true);
    await userEvent.type(screen.getByRole("textbox", { name: "Task 1" }), "a");
    await userEvent.click(check);

    expect(await screen.findByText(/1 of 5/)).toBeTruthy();
    expect(screen.getAllByText("Use être.")).toHaveLength(4);
    expect(screen.getByText("Key 1")).toBeTruthy();
    expect(readLanguageProgress()["FR-A1-01"]?.steps).toBe(2);

    await userEvent.click(screen.getByRole("button", { name: "I've worked through the lesson" }));
    expect(readLanguageProgress()["FR-A1-01"]?.steps).toBe(3);
    expect(screen.getByRole("status").textContent).toContain("Lesson step ticked");
  });

  it("shows a course lesson without the rewrite link or its own card list (its cards are in Review)", () => {
    render(<LessonPanel {...base} lesson={{ ...lesson, source: "course", createdAt: null }} />);
    expect(screen.getByText("Recall course lesson")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Rewrite the lesson" })).toBeNull();
    expect(screen.queryByText("Cards from this lesson")).toBeNull();
    cleanup();
    render(<LessonPanel {...base} lesson={lesson} />);
    expect(screen.getByRole("button", { name: "Rewrite the lesson" })).toBeTruthy();
    expect(screen.getByText("Cards from this lesson")).toBeTruthy();
  });

  it("without Claude shows the key for self-marking and saves the marks", async () => {
    const fetch = vi.fn().mockReturnValueOnce(reply({ practice: { answers: ["a", "", "", "", ""], results: kinds.map((_, i) => ({ correct: i === 0, feedback: "" })), score: 1, graded: "self", at: 1 } }));
    vi.stubGlobal("fetch", fetch);
    render(<LessonPanel {...base} claude={false} lesson={lesson} />);

    await userEvent.type(screen.getByRole("textbox", { name: "Task 1" }), "a");
    await userEvent.click(screen.getByRole("button", { name: "Show the key and mark them myself" }));
    expect(screen.getByText("Key 1")).toBeTruthy();
    await userEvent.click(screen.getAllByRole("checkbox", { name: "I got this one" })[0]!);
    await userEvent.click(screen.getByRole("button", { name: "Save my marks" }));

    expect(JSON.parse(fetch.mock.calls[0]![1].body).marks).toEqual([true, false, false, false, false]);
    expect(await screen.findByText(/Marked by you/)).toBeTruthy();
  });
});

describe("LessonPanel video", () => {
  const videos = [
    { id: "aaaaaaaaaaa", title: "Nasal vowels", channel: "Chan A" },
    { id: "bbbbbbbbbbb", title: "Liaison", channel: "Chan B" },
  ];
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("loads the player only on click and moves to the next video when one doesn't fit", async () => {
    const fetch = vi.fn().mockReturnValueOnce(reply({ skipped: ["aaaaaaaaaaa"] }));
    vi.stubGlobal("fetch", fetch);
    const { container } = render(<LessonPanel {...base} lesson={{ ...lesson, source: "course", createdAt: null }} videos={videos} skipped={[]} videoTopic="Sounds A1" />);

    expect(container.querySelector("iframe")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: /Nasal vowels/ }));
    const frame = container.querySelector("iframe")!;
    expect(frame.src).toContain("youtube-nocookie.com/embed/aaaaaaaaaaa");
    expect(frame.getAttribute("referrerpolicy")).toBe("strict-origin-when-cross-origin");

    await userEvent.click(screen.getByRole("button", { name: /Doesn't fit/ }));
    expect(JSON.parse(fetch.mock.calls[0]![1].body)).toEqual({ module: "FR-A1-01", skip: "aaaaaaaaaaa" });
    expect(await screen.findByText("Liaison")).toBeTruthy();
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("offers a YouTube search when every video was marked unfit", () => {
    render(<LessonPanel {...base} lesson={lesson} videos={videos} skipped={["aaaaaaaaaaa", "bbbbbbbbbbb"]} videoTopic="Sounds A1" />);
    expect(screen.getByRole("link", { name: "Search YouTube" }).getAttribute("href")).toContain("search_query=Sounds%20A1");
  });
});
