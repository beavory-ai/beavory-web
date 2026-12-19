"use client";

import { useEffect, useRef } from "react";

const REQUESTS = [["Support", "Track order"], ["Operations", "Find delays"], ["Sales", "Edit order"]];
const RESULTS = [["Reply", "Delivery date"], ["Report", "Late orders"], ["Review", "Ask manager"]];
const STRANDS = 18;
const DOTS = 46;
const FRAME_MS = 1000 / 30;
const FLOW_SECONDS = 5;
const TAU = Math.PI * 2;

function ParticleFlow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let vertical = false;
    let length = 0, breadth = 0, frame = 0, last = 0;
    let visible = false;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let lane = -1; lane <= 1; lane++) {
        for (let strand = 0; strand < STRANDS; strand++) {
          const phase = strand * 2.4 + time * 0.75 + lane;
          const offset = strand * 0.137 + time / FLOW_SECONDS;
          for (let dot = 0; dot < DOTS; dot++) {
            const u = ((dot + offset * DOTS) % DOTS) / DOTS;
            const distance = Math.abs(u * 2 - 1);
            const twist = phase + u * 8;
            const depth = Math.sin(twist);
            // Loose streams at the edges curl into a single rotating waist.
            const spread = distance * (0.09 + 0.15 * Math.sin(distance * Math.PI));
            const center = lane * Math.sin(distance * Math.PI / 2) / 3;
            const wave = Math.sin(u * TAU + time + lane) * Math.sin(distance * Math.PI) * 0.045;
            const along = u * length;
            const across = breadth * (0.5 + center + wave + Math.cos(twist) * spread * (0.5 + strand % 5 / 8));
            const size = (depth > 0.6 ? 4 : 2) * (vertical ? 0.82 : 1) + Math.floor(distance ** 3 * 4);
            ctx.globalAlpha = (0.58 + 0.38 * depth) * Math.min(1, (1 - distance) * 6);
            const color = strand % 5 === 0 ? "#ffcfac" : u < 0.5 ? "#ff773e" : "#ff9459";
            ctx.fillStyle = distance > 0.42 + strand * 0.024 ? "#c2c2c2" : color;
            ctx.fillRect(Math.round(vertical ? across : along), Math.round(vertical ? along : across), size, size);
          }
        }
      }
    };

    function tick(now: number) {
      if (now - last >= FRAME_MS) {
        draw(now / 1000);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches) frame = requestAnimationFrame(tick);
      else draw(0);
    }

    const resize = new ResizeObserver(() => {
      const { width, height } = canvas.getBoundingClientRect();
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      vertical = matchMedia("(width < 48rem)").matches;
      length = vertical ? height : width;
      breadth = vertical ? width : height;
      draw(0);
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />;
}

function Labels({ items }: { items: string[][] }) {
  return (
    <div className="grid grid-cols-3 md:grid-cols-1 md:grid-rows-3">
      {items.map(([label, text]) => (
        <div key={label} className="self-center text-center">
          <div className="mb-2 text-[10px] tracking-wider text-[#ff9968] uppercase sm:text-xs">{label}</div>
          <div className="font-display text-xl leading-none text-balance uppercase sm:text-2xl md:text-xl lg:text-3xl">{text}</div>
        </div>
      ))}
    </div>
  );
}

export default function WorkflowMap() {
  return (
    <figure className="grid grid-rows-[auto_540px_auto] py-5 md:h-[396px] md:grid-cols-[17%_1fr_17%] md:grid-rows-1 md:py-0"
      aria-label="Requests pass through Tessar Core to produce a reply, a report or an approval request">
      <Labels items={REQUESTS} />
      <div className="relative grid place-items-center">
        <ParticleFlow />
        <div className="relative grid size-48 place-items-center text-center lg:size-56">
          <svg aria-hidden viewBox="0 0 48 48" shapeRendering="crispEdges" className="absolute inset-0 size-full">
            <defs>
              <pattern id="contacts" width="4" height="4" patternUnits="userSpaceOnUse">
                <path fill="#888" d="M1 1h2v2H1z" />
              </pattern>
            </defs>
            <path fill="url(#contacts)" d="M8 0h32v8H8zM8 40h32v8H8zM0 8h8v32H0zM40 8h8v32h-8z" />
            <path fill="#101010" stroke="#474747" d="M7 4h34v3h3v34h-3v3H7v-3H4V7h3Z" />
            <path fill="black" stroke="#873a1e" d="M9 7h30v2h2v30h-2v2H9v-2H7V9h2Z" />
            <path fill="none" stroke="#ff743d" strokeWidth="1.5" pathLength="200" strokeDasharray="14 3 2 31"
              className="core-pulse" d="M9 7h30v2h2v30h-2v2H9v-2H7V9h2Z" />
          </svg>
          <div className="relative">
            <div className="text-accent" aria-hidden>✦</div>
            <div className="my-1 font-display text-2xl uppercase lg:text-3xl">Tessar Core</div>
            <div className="text-[11px] leading-5 text-fg/75 lg:text-xs">Context · Model<br />Tools · Policies<br />Checkpoints</div>
          </div>
        </div>
      </div>
      <Labels items={RESULTS} />
    </figure>
  );
}
