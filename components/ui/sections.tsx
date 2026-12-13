import Link from "next/link";
import { Dither } from "@/components/ui/pixel";
import RunFlow from "@/components/ui/run-flow";
import { GITHUB } from "@/lib/site";

// Page background and the vortex's empty pixel; literals because the dither SVG fills need them.
const GREY = "#242424";
const VOID = "#000000";

// Bands run edge to edge, through the site shell's 14px padding.
const BLEED = "relative z-10 -mx-[14px]";
const SECTION = "mx-auto w-full max-w-6xl px-5 py-24 md:px-10";
const H2 = "font-display text-[clamp(40px,4.5vw,64px)] font-medium uppercase leading-[0.9] tracking-tight";
const BODY = "mt-5 max-w-xl text-[14px] leading-relaxed text-fg/70";
const BUTTON = "glow-border px-8 py-4 text-[13px] uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const LINK = "uppercase tracking-[0.12em] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function HowItRuns() {
  return (
    <section className={`${BLEED} bg-black`}>
      <Dither id="dither-hero" from={GREY} to={VOID} />
      <div className={SECTION}>
        <h2 className={H2}>
          A plugin can change
          <br />
          every step
        </h2>
        <p className={BODY}>
          Tessar runs the agent loop. A plugin hooks into any step of a run to watch it, change it, or stop it, without
          touching the loop itself.
        </p>
        <div className="mt-12">
          <RunFlow />
        </div>
      </div>
      <Dither id="dither-flow" from={VOID} to={GREY} />
    </section>
  );
}

export function CallToAction() {
  return (
    <section className={BLEED}>
      <div className={`${SECTION} text-center`}>
        <h2 className="font-display text-[clamp(48px,6vw,88px)] font-medium uppercase leading-[0.9] tracking-tight">
          Build your
          <br />
          first agent
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-fg/70">
          Start with an agent that calls a tool. Write your first plugin when you want to change how it runs.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/docs/getting-started/quick-start" className={`${BUTTON} bg-accent text-white`}>
            Quick start
          </Link>
          <Link href="/docs/concepts/plugins-and-hooks" className={`${BUTTON} border border-fg/30 hover:text-accent`}>
            Write a plugin
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={`${BLEED} -mb-[14px]`}>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 border-t border-fg/10 px-5 pt-8 pb-16 text-[12px] text-fg/60 md:px-10">
        <span className="uppercase tracking-[0.3em] text-fg">
          <span className="mr-2 text-accent">✦</span>Tessar
        </span>
        <Link href="/docs" className={LINK}>
          Docs
        </Link>
        <Link href={GITHUB} className={LINK}>
          GitHub
        </Link>
        <Link href={`${GITHUB}/blob/main/LICENSE`} className={LINK}>
          Apache 2.0
        </Link>
      </div>
    </footer>
  );
}
