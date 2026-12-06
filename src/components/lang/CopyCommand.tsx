"use client";

import { useState } from "react";

/** A Claude Code command to paste; the copy result is announced, not just shown. */
export function CopyCommand({ command, label }: { command: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setState("copied");
    } catch {
      setState("failed");
    }
  }
  return (
    <div className="cmd">
      <span className="eyebrow">{label}</span>
      <div className="cmd__row">
        <code className="cmd__text">{command}</code>
        <button type="button" className="btn cmd__btn" onClick={copy}>
          Copy
        </button>
      </div>
      <span className="cmd__status" aria-live="polite">
        {state === "copied" ? "Copied. Paste it into Claude Code in this repo." : state === "failed" ? "Couldn't copy; select the command instead." : ""}
      </span>
    </div>
  );
}
