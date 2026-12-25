"use client";

import { useEffect, useState } from "react";

const COPY_FEEDBACK_MS = 1500;

export default function CopyExample({ code }: { code: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), COPY_FEEDBACK_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button type="button" onClick={copy} aria-live="polite" data-checked={status === "copied" || undefined}>
      <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {status === "idle" ? (
          <>
            <rect x="8" y="2" width="8" height="4" rx="1" />
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          </>
        ) : <path d={status === "copied" ? "M20 6 9 17l-5-5" : "M6 6l12 12M18 6 6 18"} />}
      </svg>
      <span className="sr-only">
        {status === "copied" ? "Copied Text" : status === "failed" ? "Copy failed. Select the code to copy it manually." : "Copy Text"}
      </span>
    </button>
  );
}
