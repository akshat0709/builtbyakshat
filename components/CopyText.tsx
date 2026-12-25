"use client";

import { useState } from "react";

/** Copy button. Shows the text itself when the browser blocks clipboard access. */
export function CopyText({ text, label = "Copy email" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("failed");
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button type="button" onClick={copy} className="btn-quiet min-w-[8.5rem]">
        {state === "copied" ? "Copied" : label}
      </button>
      <span role="status" className={state === "failed" ? "break-all text-sm text-muted" : "sr-only"}>
        {state === "copied" && "Copied"}
        {state === "failed" && `Copying is blocked here. Select this instead: ${text}`}
      </span>
    </span>
  );
}
