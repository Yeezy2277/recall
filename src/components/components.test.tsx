// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes } from "react";
import { readProgress, replaceProgress, setTransport } from "@/lib/progress";
import { StudyBar } from "./StudyBar";
import { DAY } from "@/core/schedule";
import type { CardIndexItem } from "@/core/content";
import { RateBar } from "./RateBar";
import { TopicCards } from "./TopicCards";
import { Search } from "./Search";
import { ProgressTools } from "./ProgressTools";

vi.mock("next/link", () => ({
  default: ({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a href={href} {...rest} />,
}));

const stored = () => JSON.parse(localStorage.getItem("recall:v2") ?? "{}").cards ?? {};

beforeEach(() => {
  localStorage.clear();
  // Browser-only mode: component tests never touch the network.
  setTransport(null);
  replaceProgress({});
  window.history.replaceState(null, "", "/");
});
afterEach(cleanup);

describe("RateBar", () => {
  it("saves a rating and says when the card comes back", async () => {
    render(<RateBar slug="closures" />);
    await userEvent.click(screen.getByRole("button", { name: /good/i }));
    expect(screen.getByRole("status").textContent).toBe("Saved as Good. Next review in 1d.");
    expect(stored().closures).toMatchObject({ box: 1, reps: 1 });
  });

  it("rates with number keys only in review mode", async () => {
    const onRated = vi.fn();
    const { unmount } = render(<RateBar slug="a" onRated={onRated} />);
    await userEvent.keyboard("4");
    expect(onRated).not.toHaveBeenCalled();
    unmount();
    render(<RateBar slug="a" shortcuts onRated={onRated} />);
    await userEvent.keyboard("4");
    expect(onRated).toHaveBeenCalledWith("easy");
    expect(stored().a.box).toBe(2);
  });
});

describe("TopicCards", () => {
  const cards: CardIndexItem[] = [
    { slug: "a", prompt: "Alpha?", kind: "technical", difficulty: "easy", shortAnswer: "", tags: [], topic: "react" },
    { slug: "b", prompt: "Beta?", kind: "repo", difficulty: "hard", shortAnswer: "", tags: [], topic: "react" },
  ];

  it("filters by status and keeps the filter in the URL", async () => {
    replaceProgress({ a: { box: 1, due: Date.now() - DAY, last: 0, added: 0, reps: 1, lapses: 0 } });
    render(<TopicCards cards={cards} />);
    await userEvent.click(screen.getByRole("button", { name: /^due/i }));
    expect(screen.getByRole("button", { name: /^due/i }).getAttribute("aria-pressed")).toBe("true");
    const list = screen.getByRole("list");
    expect(within(list).getByText("Alpha?")).toBeTruthy();
    expect(within(list).queryByText("Beta?")).toBeNull();
    expect(window.location.search).toBe("?status=due");
  });
});

describe("Search", () => {
  const items = [
    { slug: "a", prompt: "What is a closure?", shortAnswer: "", tags: [], topic: "JavaScript", code: "JS" },
    { slug: "b", prompt: "CORS preflight", shortAnswer: "", tags: [], topic: "Security", code: "SC" },
  ];

  it("shows matches as you type and announces the count", async () => {
    render(<Search items={items} />);
    await userEvent.type(screen.getByRole("searchbox", { name: /search all cards/i }), "closure");
    expect(screen.getByRole("link", { name: "What is a closure?" }).getAttribute("href")).toBe("/q/a");
    expect(screen.getByText("1 matching card")).toBeTruthy();
  });

  it("explains an empty result", async () => {
    render(<Search items={items} />);
    await userEvent.type(screen.getByRole("searchbox"), "graphql");
    expect(screen.getByText(/No cards match “graphql”/)).toBeTruthy();
  });

  it("focuses on / from the page", async () => {
    render(<Search items={items} />);
    await userEvent.keyboard("/");
    expect(document.activeElement).toBe(screen.getByRole("searchbox"));
  });
});

describe("StudyBar", () => {
  it("studies a new card: it comes back as a question in ten minutes", async () => {
    const before = Date.now();
    const done = vi.fn();
    render(<StudyBar slug="closures" onDone={done} />);
    await userEvent.click(screen.getByRole("button", { name: /Got it, quiz me later/ }));
    const st = readProgress().closures!;
    expect(st.box).toBe(0);
    expect(st.due - before).toBeGreaterThanOrEqual(10 * 60 * 1000);
    expect(st.due - before).toBeLessThan(11 * 60 * 1000);
    expect(done).toHaveBeenCalledWith("studied");
  });

  it("skips ahead for a card you already knew", async () => {
    render(<StudyBar slug="hoisting" />);
    await userEvent.click(screen.getByRole("button", { name: /I already knew this/ }));
    expect(readProgress().hoisting!.box).toBe(2);
  });
});

describe("ProgressTools", () => {
  it("rejects a file that isn't Recall progress", async () => {
    render(<ProgressTools />);
    const file = new File(["{\"hello\":1}"], "x.json", { type: "application/json" });
    await userEvent.upload(screen.getByLabelText("Progress file to import"), file);
    expect((await screen.findByRole("alert")).textContent).toMatch(/no Recall progress/);
  });

  it("imports exported progress", async () => {
    render(<ProgressTools />);
    const cards = { a: { box: 2, due: 1, last: 1, added: 1, reps: 2, lapses: 0 }, bad: { box: "x" } };
    const file = new File([JSON.stringify({ v: 2, cards })], "p.json", { type: "application/json" });
    await userEvent.upload(screen.getByLabelText("Progress file to import"), file);
    expect(await screen.findByText(/Imported 1 cards/)).toBeTruthy();
    expect(Object.keys(stored())).toEqual(["a"]);
  });
});
