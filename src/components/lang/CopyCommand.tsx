"use client";

import { useState } from "react";
import { useT } from "@/i18n/client";

/** A Claude Code command to paste; the copy result is announced, not just shown. */
export function CopyCommand({ command, label }: { command: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const C = useT().lang.copy;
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
          {C.copy}
        </button>
      </div>
      <span className="cmd__status" aria-live="polite">
        {state === "copied" ? C.copied : state === "failed" ? C.failed : ""}
      </span>
    </div>
  );
}
