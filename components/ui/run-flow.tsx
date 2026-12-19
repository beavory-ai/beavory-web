"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type Row = [kind: string, detail: string];
type TraceEvent = [event: string, span: string, summary: string, row?: Row];

// Selected AgentHarness events. Only delivered events can add or update a span.
const EVENTS: TraceEvent[] = [
  ["stream.started", "agent", "Opened the agent trace", ["Agent", "Run started"]],
  ["input.received", "agent", "Received the customer’s question", ["Agent", "When will order 4821 arrive?"]],
  ["turn.start", "first", "Started the order lookup", ["Turn 1", "Find the shipment"]],
  ["model.start", "lookup", "Sent the question to the model", ["Model", "Reading the question…"]],
  ["model.end", "lookup", "Requested get_order for 4821", ["Model", "Request get_order"]],
  ["tool.start", "order", "Called get_order with 4821", ["Tool", "get_order · 4821"]],
  ["tool.end", "order", "Received tracking ID TN-64", ["Tool", "Order 4821 → tracking ID TN-64"]],
  ["turn.end", "first", "Added TN-64 to the conversation"],
  ["turn.start", "second", "Started the carrier check", ["Turn 2", "Check the carrier"]],
  ["model.start", "tracking", "Read the tracking ID", ["Model", "Reading the tracking ID…"]],
  ["model.end", "tracking", "Requested track_shipment", ["Model", "Request track_shipment"]],
  ["tool.start", "shipment", "Sent TN-64 to the carrier", ["Tool", "track_shipment · TN-64"]],
  ["tool.end", "shipment", "Received an estimated arrival of Friday", ["Tool", "TN-64 → in transit, due Friday"]],
  ["turn.end", "second", "Added the carrier update"],
  ["turn.start", "third", "Started the final reply", ["Turn 3", "Answer the customer"]],
  ["model.start", "reply", "Read both tool results", ["Model", "Writing the answer…"]],
  ["text.delta", "reply", "Received the first reply text"],
  ["model.end", "reply", "Finished the customer’s answer", ["Model", "Order 4821 is in transit and due Friday."]],
  ["turn.end", "third", "Closed the final turn"],
  ["stream.end", "agent", "Completed the trace"],
];

export default function TraceFlow({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [received, setReceived] = useState(0);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => setReceived(motion.matches ? EVENTS.length : 0);
    reset();
    motion.addEventListener("change", reset);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(panel.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", reset);
    };
  }, []);

  const next = EVENTS[received];
  const latest = EVENTS[received - 1];
  const rows = new Map<string, Row>();
  for (const [, id, , row] of EVENTS.slice(0, received)) {
    if (row) rows.set(id, row);
  }

  return (
    <div className="trace-flow grid items-center md:grid-cols-[46%_54%]">
      <div>
        {children}
        <div aria-hidden className="mt-7 grid items-center md:grid-cols-[48%_52%]">
          <div className="text-center">
            <svg className="mx-auto w-full max-w-40 md:max-w-48" viewBox="0 0 64 46" shapeRendering="crispEdges">
              <defs>
                <g id="signal-arcs" className="signal-arcs" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M26 10h-2v3h-1v6h1v3h2" />
                  <path opacity=".7" d="M22 6h-2v3h-2v4h-1v6h1v4h2v3h2" />
                  <path opacity=".35" d="M17 2h-2v2h-2v3h-2v5h-1v8h1v5h2v3h2v2h2" />
                </g>
              </defs>
              <g className="text-accent">
                <use href="#signal-arcs" />
                <use href="#signal-arcs" transform="translate(64) scale(-1 1)" />
              </g>
              <path fill="#bbb" d="M31 17h2v8h1v5h1v5h1v5h2v3H26v-3h2v-5h1v-5h1v-5h1z" />
              <path fill="#333" d="M31 28h2v4h-2zM30 34h4v2h-4zM30 38h4v3h-4zM21 41h5v2h12v-2h5v2h5v1H16v-1h5z" />
              <path fill="#f05a1e" d="M30 12h4v2h2v4h-2v2h-4v-2h-2v-4h2z" />
              <path fill="white" d="M31 15h2v2h-2z" />
            </svg>
            <div className="font-display text-2xl uppercase">Agent loop</div>
          </div>
          <div className="relative mt-3 grid h-24 place-items-center md:mt-0 md:h-36">
            <div className="absolute h-full w-1 bg-[#452819] md:h-1 md:w-full">
              <span className="event-packet motion-reduce:hidden absolute size-3 -translate-1/2 bg-[#ff905c]"
                style={{ animationPlayState: visible ? "running" : "paused", visibility: next ? "visible" : "hidden" }}
                onAnimationIteration={() => setReceived(count => count === EVENTS.length ? 0 : count + 1)} />
            </div>
            {next && <div className="relative py-1 text-center motion-reduce:hidden max-md:ml-36 md:-translate-y-9">
              <div className="mb-1 text-xs uppercase tracking-widest text-fg/60">Emitting</div>
              <span className="text-xs text-[#ff9159] lg:text-sm">{next[0]}</span>
            </div>}
          </div>
        </div>
      </div>

      <div ref={panel} aria-hidden className="trace-monitor min-w-0 pixel-corners bg-[#0c0c0c] pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-4 border-black bg-[#232323] px-4 py-4 text-xs uppercase tracking-wide sm:px-6">
          <span>OpenTelemetry trace</span>
          <span className="text-fg/65">{next ? "Sample replay" : "Completed sample"}</span>
        </div>
        <div className="mx-4 min-h-[90px] border-b border-dashed border-fg/20 py-4 text-xs sm:mx-6 lg:min-h-[80px]">
          {latest && (
            <>
              Received <span className="text-[#ff935c]">{latest[0]}</span>
              <div className="mt-2 leading-5 text-fg/80">{latest[2]}</div>
            </>
          )}
        </div>
        <ol className="my-3 min-h-[424px] max-[370px]:min-h-[484px] text-xs leading-5 sm:min-h-[324px] md:min-h-[364px] lg:min-h-[324px] lg:text-[13px]">
          {Array.from(rows, ([id, [kind, detail]]) => {
            const nested = kind === "Model" || kind === "Tool";
            return (
              <li key={id} data-span={id} data-active={id === latest?.[1]}
                className={`grid grid-cols-[4rem_1fr] items-baseline gap-x-1 border-l-2 border-transparent py-2 pr-3 data-[active=true]:border-accent data-[active=true]:bg-[#232323] data-[active=true]:text-white ${nested ? "pl-6 text-fg/75 sm:pl-10" : "pl-3.5 sm:pl-5"}`}>
                <span className={nested ? "text-fg/65 before:mr-1 before:content-['└']" : "text-[#ff9a69]"}>{kind}</span>
                <span>{detail}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="sr-only">
        Each event updates the trace as it arrives. A turn contains the model calls and tools used in that turn.
      </p>
    </div>
  );
}
