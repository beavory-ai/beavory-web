"use client";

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

export default function TraceFlow() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [received, setReceived] = useState(EVENTS.length);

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
    <>
      <div className="trace-monitor" ref={panel}>
        <div className="trace-header">
          <strong>Order support · Sample trace</strong>
          <button type="button" onClick={() => setReceived(next ? EVENTS.length : 0)}>
            {next ? "Show full trace" : "Replay"}
          </button>
        </div>
        <div className="emission" aria-hidden>
          <span>Agent loop</span>
          <span className="channel">
            <span className="event-packet"
              style={{ animationPlayState: visible && next ? "running" : "paused", visibility: next ? "visible" : "hidden" }}
              onAnimationIteration={() => setReceived(count => Math.min(count + 1, EVENTS.length))} />
          </span>
          <span>{next?.[0] ?? "Complete"}</span>
        </div>
        <div className="received" aria-hidden>
          {latest ? <>Received <b>{latest[0]}</b> · {latest[2]}</> : "Waiting for the first event…"}
        </div>
        <ol aria-hidden>
          {Array.from(rows, ([id, [kind, detail]]) => (
            <li key={id} data-active={id === latest?.[1]}
              className={kind === "Model" || kind === "Tool" ? "nested" : undefined}>
              <span>{kind}</span>
              <span>{detail}</span>
            </li>
          ))}
        </ol>
      </div>
      <ol className="sr-only" aria-label="Sample agent events">
        {EVENTS.map(([name, span, summary]) => (
          <li key={`${span}-${name}`}>{name} · {summary}</li>
        ))}
      </ol>
    </>
  );
}
