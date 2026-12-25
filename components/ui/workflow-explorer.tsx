"use client";

import { Handle, Position, ReactFlow, type Node, type NodeProps } from "@xyflow/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { WORKFLOWS, type Workflow } from "@/lib/workflows";
import "@xyflow/react/base.css";
import "./workflows.css";

// Each step stays long enough to read its sentence.
const STEP_MS = 1800;
const READ_MS_PER_CHARACTER = 28;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function onMotionChange(notify: () => void) {
  const query = matchMedia(REDUCED_MOTION);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

const ACTOR = {
  event: "Your system", system: "Your system", result: "Your system",
  agent: "The agent", person: "A person",
  outage: "Server down", recovery: "Back online",
};

const ICON = {
  event: "M3 5h18v14H3z M3 6l9 7 9-7",
  agent: "M12 2v4 M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2 M8 11v3 M16 11v3",
  system: "M3 4h18v6H3z M3 14h18v6H3z M7 7h1 M7 17h1",
  person: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2",
  result: "M21 12a9 9 0 1 1-9-9 M8 11l4 4 9-10",
};

type JobNode = Node<{
  kind: keyof typeof ICON;
  label: string;
  state: "Waiting" | "Active" | "Saved" | "Paused";
}, "job">;

function WorkflowNode({ data: { kind, label, state }, targetPosition, sourcePosition }: NodeProps<JobNode>) {
  return (
    <div className="job-node" data-state={state}>
      {kind !== "event" && <Handle type="target" position={targetPosition!} />}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={ICON[kind]} />
      </svg>
      <span>{state === "Waiting" ? kind : state}</span>
      <strong>{label}</strong>
      {kind !== "result" && <Handle type="source" position={sourcePosition!} />}
    </div>
  );
}

const nodeTypes = { job: WorkflowNode };

function Diagram({ job, index }: { job: Workflow; index: number }) {
  const canvas = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0, vertical: false });
  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => {
      setSize({ width, height, vertical: matchMedia("(width < 768px)").matches });
    });
    observer.observe(canvas.current!);
    return () => observer.disconnect();
  }, []);

  const { width, height, vertical } = size;
  const current = job.steps[index];
  const gap = Math.min(36, width / 40);
  const stride = (width - gap) / job.columns;
  const nodes: JobNode[] = job.nodes.map(({ id, kind, label, column, branch, parallel }) => {
    const lane = parallel ? branch - 0.5 : 0;
    const saved = column < current.column || current.kind === "result";
    return {
      id,
      type: "job",
      className: parallel ? "parallel" : undefined,
      position: vertical
        ? { x: width / 2 + lane * width / 2, y: 40 + column * (height - 92) / (job.columns - 1) }
        : { x: gap / 2 + (column + 0.5) * stride, y: height / 2 + lane * 112 },
      width: vertical ? (parallel ? width / 2 - 18 : Math.min(width - 32, 320)) : stride - gap,
      height: vertical ? (parallel ? 64 : 48) : 92,
      targetPosition: vertical ? Position.Top : Position.Left,
      sourcePosition: vertical ? Position.Bottom : Position.Right,
      data: { kind, label, state: saved ? "Saved" : column !== current.column ? "Waiting" : current.kind === "outage" ? "Paused" : "Active" },
    };
  });

  return (
    <div className="workflow-chart" ref={canvas} aria-hidden inert>
      {width > 0 && (
        <ReactFlow
          nodes={nodes} edges={job.edges} nodeTypes={nodeTypes} nodeOrigin={[0.5, 0.5]}
          nodesDraggable={false} nodesConnectable={false} elementsSelectable={false} edgesReconnectable={false}
          nodesFocusable={false} edgesFocusable={false} disableKeyboardA11y deleteKeyCode={null}
          panOnDrag={false} panOnScroll={false} panActivationKeyCode={null} preventScrolling={false}
          zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} zoomActivationKeyCode={null}
        />
      )}
    </div>
  );
}

function Job({ job, running, paused, onPause, onEnd }: {
  job: Workflow;
  running: boolean;
  paused: boolean;
  onPause: () => void;
  onEnd: () => void;
}) {
  const [index, setIndex] = useState(0);
  const step = job.steps[index];
  const complete = index === job.steps.length - 1;
  const status = step.kind === "outage" || step.kind === "recovery" ? ACTOR[step.kind]
    : complete ? "Complete" : "In progress";

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      setIndex(complete ? 0 : index + 1);
      if (complete) onEnd();
    }, STEP_MS + step.text.length * READ_MS_PER_CHARACTER);
    return () => clearTimeout(timer);
  });

  return (
    <div className="workflow-panel" data-step={step.kind}>
      <div className="workflow-header">
        <h3>{job.title}</h3>
        <span>{status}</span>
      </div>
      <Diagram job={job} index={index} />
      <div className="workflow-controls">
        <div className="workflow-status">
          <strong>Step {index + 1} of {job.steps.length} · {ACTOR[step.kind]}</strong>
          <p>{step.text}</p>
        </div>
        <button type="button" className="workflow-pause" onClick={onPause} aria-label={paused ? "Play the example" : "Pause the example"}>
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d={paused ? "M4 2l10 6-10 6z" : "M3 2h4v12H3z M9 2h4v12H9z"} />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function WorkflowExplorer() {
  const [selected, setSelected] = useState(0);
  // Once the reader picks an industry, the example repeats it instead of moving on.
  const [picked, setPicked] = useState(false);
  const [choice, setChoice] = useState<boolean>();
  const [visible, setVisible] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(onMotionChange, () => matchMedia(REDUCED_MOTION).matches, () => false);
  const paused = choice ?? reducedMotion;
  const job = WORKFLOWS[selected];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(panel.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="workflows" aria-labelledby="workflows-title">
      <div className="bv-inner">
        <div className="workflow-picker">
          <h2 id="workflows-title">Follow one job from start to finish.</h2>
          <div role="tablist" aria-label="Industry" onFocus={() => setPicked(true)}>
            {WORKFLOWS.map(({ industry }, index) => (
              <button key={industry} id={`industry-${index}`} type="button" role="tab"
                aria-selected={index === selected} aria-controls="job" tabIndex={index === selected ? 0 : -1}
                onClick={() => {
                  setSelected(index);
                  setPicked(true);
                }}
                onKeyDown={event => {
                  const count = WORKFLOWS.length;
                  const keys: Record<string, number> = {
                    ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1,
                  };
                  if (keys[event.key] === undefined) return;
                  event.preventDefault();
                  setSelected(keys[event.key]);
                  document.getElementById(`industry-${keys[event.key]}`)?.focus();
                }}>
                {industry}
              </button>
            ))}
          </div>
        </div>
        <div role="tabpanel" id="job" ref={panel} aria-labelledby={`industry-${selected}`}>
          <Job key={job.industry} job={job} running={visible && !paused} paused={paused}
            onPause={() => setChoice(!paused)}
            onEnd={() => {
              if (!picked) setSelected((selected + 1) % WORKFLOWS.length);
            }} />
        </div>
        <p className="workflow-note">Example workflow. You connect your own systems and set your own rules.</p>
        <div className="sr-only">
          {WORKFLOWS.map(({ industry, title, steps }) => (
            <ol key={industry} aria-label={`${industry}. ${title}`}>
              {steps.map(({ nodes, kind, text }) => (
                <li key={kind + nodes[0]}>{ACTOR[kind]}. {text}</li>
              ))}
            </ol>
          ))}
        </div>
      </div>
    </section>
  );
}
