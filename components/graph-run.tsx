"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { highlight } from "@/lib/graph-run.mjs";
import "./graph-run.css";

interface Frame { kind: string; nodes: string[]; state: string[]; note: string }
export interface Run { name: string; frames: Frame[] }

const BUTTON = "rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-fd-accent disabled:pointer-events-none disabled:opacity-40";

const LIST = new Intl.ListFormat("en-GB", { type: "conjunction" });

function titleOf(frames: Frame[], index: number): string {
  const { kind, nodes } = frames[index];
  if (kind === "end") return "The run ends";
  // A paused step goes on with the same number once it is answered.
  const step = frames.slice(0, index).filter((frame) => frame.kind === "step" || frame.kind === "answer").length;
  if (kind === "pause") return `Step ${step}: ${nodes.join(", ")} waits for an answer`;
  if (kind === "answer") return `Step ${step}: the answer continues ${nodes.join(", ")}`;
  return `Step ${step}: ${LIST.format(nodes)} ${nodes.length > 1 ? "run together" : "runs"}`;
}

/** Walks through example runs of a graph: what runs in each step, which arrows it follows and the state after it. */
export function GraphRun({ svg, caption, runs }: { svg: string; caption: string; runs: Run[] }) {
  const graph = useRef<HTMLDivElement>(null);
  const [{ run, index }, setPosition] = useState({ run: 0, index: 0 });
  const { frames } = runs[run];

  useLayoutEffect(() => {
    const all = <T extends Element>(selector: string) => [...graph.current!.querySelectorAll<T>(selector)];
    const arrows = all<SVGElement>("[data-from]");
    const state = highlight(frames, index, arrows.map(({ dataset }) => [dataset.from, dataset.to]));
    const mark = (element: SVGElement, value: string | undefined) => {
      if (value) element.dataset.state = value;
      else delete element.dataset.state;
    };
    for (const element of arrows) mark(element, state.arrows[`${element.dataset.from}>${element.dataset.to}`]);
    for (const element of all<SVGElement>("[data-id]")) mark(element, state.nodes[element.dataset.id!]);
    // On a narrow screen the graph scrolls sideways; keep the running node in view.
    const box = graph.current!;
    const node = box.querySelector('.node:is([data-state="active"], [data-state="paused"])')!.getBoundingClientRect();
    box.scrollLeft += node.x + node.width / 2 - box.getBoundingClientRect().x - box.clientWidth / 2;
  }, [frames, index]);

  return (
    <figure className="not-prose my-6 rounded-xl border bg-fd-card/40">
      {runs.length > 1 && (
        <div role="group" aria-label="Example run" className="flex flex-wrap gap-2 border-b p-3">
          {runs.map(({ name }, position) => (
            <button key={name} type="button" aria-pressed={position === run} onClick={() => setPosition({ run: position, index: 0 })} className={`${BUTTON} aria-pressed:border-fd-primary aria-pressed:text-fd-primary`}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div ref={graph} role="img" aria-label={caption} className="graph-run graph-run-steps overflow-x-auto p-4" dangerouslySetInnerHTML={{ __html: svg }} />
      <figcaption className="border-t p-4">
        <div className="mb-3 flex items-center gap-2">
          <button type="button" className={BUTTON} disabled={index === 0} onClick={() => setPosition({ run, index: index - 1 })}>Back</button>
          <button type="button" className={BUTTON} disabled={index === frames.length - 1} onClick={() => setPosition({ run, index: index + 1 })}>Next step</button>
          <span className="ms-auto text-sm text-fd-muted-foreground">{index + 1} / {frames.length}</span>
        </div>
        {/* Every frame takes the same place, so the page below does not move between steps. */}
        <div aria-live="polite" className="grid text-sm">
          {runs.flatMap((example, position) => example.frames.map((frame, at) => (
            <div key={`${position}-${at}`} className={`col-start-1 row-start-1 ${position === run && at === index ? "" : "invisible"}`}>
              <p className="font-medium">{titleOf(example.frames, at)}</p>
              <p className="mt-1 text-fd-muted-foreground">{frame.note}</p>
              <p className="mt-3 text-xs text-fd-muted-foreground">{frame.kind === "end" ? "Final state" : "State after this step"}</p>
              <ul className="mt-1 font-mono text-xs leading-6">
                {frame.state.map((field) => (
                  <li key={field} className={at > 0 && example.frames[at - 1].state.includes(field) ? "break-words text-fd-muted-foreground" : "break-words text-fd-primary"}>{field}</li>
                ))}
              </ul>
            </div>
          )))}
        </div>
      </figcaption>
    </figure>
  );
}
