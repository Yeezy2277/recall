// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RolePlay } from "./RolePlay";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const reply = (body: unknown, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }));
const bodyOf = (fetch: ReturnType<typeof vi.fn>, call: number) => JSON.parse(fetch.mock.calls[call]![1].body);

describe("RolePlay", () => {
  it("says Claude is off, with no start button, when Claude isn't connected", () => {
    render(<RolePlay moduleId="FR-A1-01" lang="fr" claude={false} />);
    expect(screen.getByText(/Claude isn't connected/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Start the conversation" })).toBeNull();
  });

  it("opens the conversation, lets the learner reply, and shows a debrief once Claude ends it", async () => {
    const fetch = vi
      .fn()
      .mockReturnValueOnce(reply({ reply: "Bonjour ! Comment tu t'appelles ?", done: false, debrief: null, turnsLeft: 5 }))
      .mockReturnValueOnce(reply({ reply: "Au revoir !", done: true, debrief: "Good use of present tense; work on word order next.", turnsLeft: 0 }));
    vi.stubGlobal("fetch", fetch);
    render(<RolePlay moduleId="FR-A1-01" lang="fr" claude={true} />);

    await userEvent.click(screen.getByRole("button", { name: "Start the conversation" }));
    expect(await screen.findByText("Bonjour ! Comment tu t'appelles ?")).toBeTruthy();
    expect(bodyOf(fetch, 0)).toEqual({ module: "FR-A1-01", action: "start" });

    await userEvent.type(screen.getByLabelText("Say it with the mic, or type your reply"), "Je m'appelle Ana.");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByText("Au revoir !")).toBeTruthy();
    expect(screen.getByText("Good use of present tense; work on word order next.")).toBeTruthy();
    expect(bodyOf(fetch, 1)).toEqual({ module: "FR-A1-01", action: "reply", turns: [{ speaker: "partner", text: "Bonjour ! Comment tu t'appelles ?" }], text: "Je m'appelle Ana." });
    expect(screen.getByRole("button", { name: "Start over" })).toBeTruthy();
  });

  it("shows a retry message when a turn fails", async () => {
    const fetch = vi.fn().mockReturnValueOnce(Promise.resolve(new Response("", { status: 502 })));
    vi.stubGlobal("fetch", fetch);
    render(<RolePlay moduleId="FR-A1-01" lang="fr" claude={true} />);
    await userEvent.click(screen.getByRole("button", { name: "Start the conversation" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.getByText(/Couldn't reach Claude/)).toBeTruthy();
  });

  it("reads the partner's line aloud, but never the learner's own", async () => {
    const speak = vi.fn((u: { onend?: () => void }) => u.onend?.());
    vi.stubGlobal("speechSynthesis", { speak, cancel: vi.fn(), getVoices: () => [] });
    vi.stubGlobal(
      "SpeechSynthesisUtterance",
      class {
        onend?: () => void;
        constructor(public text: string) {}
      },
    );
    const fetch = vi.fn().mockImplementation((url: string) =>
      String(url).includes("/tts")
        ? Promise.resolve(new Response("", { status: 404 }))
        : reply({ reply: "Bonjour ! Comment tu t'appelles ?", done: false, debrief: null, turnsLeft: 5 }),
    );
    vi.stubGlobal("fetch", fetch);
    render(<RolePlay moduleId="FR-A1-01" lang="fr" claude={true} />);

    await userEvent.click(screen.getByRole("button", { name: "Start the conversation" }));
    expect(await screen.findByText("Bonjour ! Comment tu t'appelles ?")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Listen" })).toBeTruthy();

    await userEvent.click(screen.getByRole("button", { name: "Listen" }));
    await waitFor(() => expect(speak).toHaveBeenCalledTimes(1));
    expect((speak.mock.calls[0]![0] as { text: string }).text).toBe("Bonjour ! Comment tu t'appelles ?");
  });
});
