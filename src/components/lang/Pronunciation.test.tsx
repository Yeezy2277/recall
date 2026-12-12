// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pronunciation } from "./Pronunciation";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const reply = (body: unknown, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }));
const bodyFields = (fetch: ReturnType<typeof vi.fn>, call: number) => fetch.mock.calls[call]![1].body as FormData;

const audio = () => new Blob([new Uint8Array([1, 2, 3])], { type: "audio/webm" });

describe("Pronunciation", () => {
  it("disables scoring until a recording exists, and explains why", () => {
    render(<Pronunciation moduleId="PT-A1-01" task={4} lang="pt" audio={null} />);
    expect(screen.getByRole("button", { name: "Score pronunciation" })).toHaveProperty("disabled", true);
    expect(screen.getByText("Record it with Dictate first")).toBeTruthy();
  });

  it("scores the recording and shows the breakdown once there is one", async () => {
    const fetch = vi.fn().mockReturnValueOnce(
      reply({ text: "a mulher", accuracy: 92, fluency: 88, completeness: 100, overall: 90, words: [{ word: "mulher", accuracy: 95, errorType: "None", phonemes: [] }] }),
    );
    vi.stubGlobal("fetch", fetch);
    render(<Pronunciation moduleId="PT-A1-01" task={4} lang="pt" audio={audio()} />);

    const button = screen.getByRole("button", { name: "Score pronunciation" });
    expect(button).toHaveProperty("disabled", false);
    await userEvent.click(button);

    expect(await screen.findByText("90/100 overall")).toBeTruthy();
    expect(screen.getByText("mulher")).toBeTruthy();
    expect(screen.getByText(/What it heard/)).toBeTruthy();
    const form = bodyFields(fetch, 0);
    expect(form.get("module")).toBe("PT-A1-01");
    expect(form.get("task")).toBe("4");
    expect(form.get("lang")).toBe("pt");
  });

  it("shows a retry message when scoring fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockReturnValueOnce(reply({}, 503)));
    render(<Pronunciation moduleId="PT-A1-01" task={4} lang="pt" audio={audio()} />);
    await userEvent.click(screen.getByRole("button", { name: "Score pronunciation" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
  });
});
