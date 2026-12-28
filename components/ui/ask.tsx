"use client";

import Image from "next/image";
import { lazy, Suspense, useRef, useState } from "react";

const AskPanel = lazy(() => import("./ask-panel"));

export default function Ask() {
  const [loaded, setLoaded] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button ref={launcher} type="button" className="ask-open" popoverTarget="ask" aria-haspopup="dialog">
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24"><path d="M3 4h18v13H9l-6 4z M8 9h8 M8 13h4" /></svg>
        Ask Beavory
      </button>
      <div id="ask" popover="auto" role="dialog" aria-labelledby="ask-title ask-status"
        onToggle={event => {
          if (event.newState === "open") {
            close.current?.focus();
            setLoaded(true);
          } else if (document.activeElement === document.body) {
            launcher.current?.focus();
          }
        }}>
        <header>
          <Image src="/logo/beavory-paddle-yellow.svg" alt="" width={28} height={28} />
          <h2 id="ask-title">Ask Beavory</h2>
          <small id="ask-status">{process.env.NODE_ENV === "development" ? "Sample data" : "Coming soon"}</small>
          <button ref={close} type="button" popoverTarget="ask" popoverTargetAction="hide" aria-label="Close">
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24"><path d="M6 6l12 12 M18 6 6 18" /></svg>
          </button>
        </header>
        <Suspense fallback={<p role="status">Loading…</p>}>
          {loaded && <AskPanel />}
        </Suspense>
      </div>
    </>
  );
}
