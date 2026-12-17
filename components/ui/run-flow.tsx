"use client";

import { useEffect, useState } from "react";

const STEP_MS = 1400;
const HOLD_MS = 2800;

// One run, in Tessar's event order; each step names a real hook and what a plugin there can do.
const STAGES = [
  { name: "Request", does: "A message starts a run.", hook: "stream.before", plugin: "Rate limit", effect: "stop" },
  { name: "Model", does: "Pick the model for this turn.", hook: "model.select", plugin: "Router", effect: "select" },
  { name: "Context", does: "Build what the model sees, then call it.", hook: "context.prepare", plugin: "Workspace info", effect: "add context" },
  { name: "Tool", does: "The model asks to run a tool.", hook: "tool.before", plugin: "Human approval", effect: "suspend" },
  { name: "Turn", does: "Loop back to the model, or finish.", hook: "turn.decision", plugin: "Turn budget", effect: "stop" },
  { name: "Answer", does: "The answer streams back.", hook: "stream.end", plugin: "Logs and traces", effect: "observe" },
] as const;

const DONE = STAGES.length;
const PIXEL_STEP = "transition-[transform,opacity,background-color,border-color] duration-300 ease-[steps(3)]";

export default function RunFlow() {
  // Server and first client render show the finished run; the effect starts the animation.
  const [step, setStep] = useState<number>(DONE);
  const [playing, setPlaying] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCanAnimate(true);
    setPlaying(true);
    setStep(0);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((s) => (s >= DONE ? 0 : s + 1)), step >= DONE ? HOLD_MS : STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, step]);

  return (
    <div>
      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {STAGES.map((stage, i) => {
          const reached = i <= step;
          const current = i === step;
          return (
            <li key={stage.name} className="flex flex-col">
              <div
                className={`pixel-corners flex min-h-40 flex-col border-2 p-4 ${PIXEL_STEP} ${
                  current ? "border-accent bg-accent/10" : reached ? "border-transparent bg-bg" : "border-transparent bg-bg/50"
                }`}
              >
                <span className={`text-[12px] tracking-[0.2em] ${reached ? "text-accent" : "text-fg/40"}`}>0{i + 1}</span>
                <h3 className={`mt-2 font-display text-[28px] leading-none font-medium uppercase ${reached ? "text-fg" : "text-fg/40"}`}>
                  {stage.name}
                </h3>
                <p className={`mt-3 text-[12px] leading-relaxed ${reached ? "text-fg/70" : "text-fg/40"}`}>{stage.does}</p>
              </div>
              {/* The plug: a pixel stem and the plugin that hooks in at this step. */}
              <div aria-hidden className="flex flex-col items-center gap-1 py-1">
                {[0, 1].map((k) => (
                  <span key={k} className={`size-2 ${PIXEL_STEP} ${reached ? "bg-accent" : "bg-fg/15"}`} />
                ))}
              </div>
              <div
                className={`pixel-corners border-2 border-dashed p-3 text-[12px] ${PIXEL_STEP} ${
                  reached ? "translate-y-0 border-accent opacity-100" : "translate-y-2 border-fg/20 opacity-50"
                }`}
              >
                <p className="text-fg/60">{stage.hook}</p>
                <p className="mt-1 text-fg">{stage.plugin}</p>
                <p className="text-accent">→ {stage.effect}</p>
              </div>
            </li>
          );
        })}
      </ol>
      {canAnimate && (
        <button
          type="button"
          aria-pressed={!playing}
          onClick={() => setPlaying((p) => !p)}
          className="glow-border mt-6 cursor-pointer border border-fg/30 px-5 py-2 text-[12px] uppercase tracking-[0.12em] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {playing ? "Pause" : "Play"}
        </button>
      )}
    </div>
  );
}
