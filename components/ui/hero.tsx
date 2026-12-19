import Link from "next/link";

const btn =
  "glow-border px-3 py-4 min-[480px]:px-8 text-[11px] sm:text-[13px] uppercase tracking-[0.12em] transition-colors";

const Hero = () => (
  <section className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 text-center">
    <p className="mb-6 flex items-center gap-3 text-base font-medium uppercase tracking-[0.32em] text-fg">
      <span aria-hidden className="text-accent">✦</span>Tessar
    </p>

    <h1 className="font-display text-[clamp(52px,6vw,92px)] font-medium uppercase leading-[0.94] tracking-tight">
      AI agents.{" "}
      <br />
      <span className="text-accent">Your rules.</span>
    </h1>

    <p className="mt-5 max-w-[min(78vw,39rem)] text-balance text-[14px] leading-relaxed text-fg/65 sm:text-[15px]">
      Bring AI agents into your product with Tessar. Set access rules,
      decide when people step in and trace each run.
    </p>

    <div className="mt-7 flex flex-wrap justify-center items-center gap-3">
      <a
        href="#workflows"
        className={`${btn} bg-accent font-medium text-black hover:bg-[#ff8957]`}
      >
        Explore Tessar
      </a>
      <Link
        href="/docs/quick-start"
        className={`${btn} border border-fg/30 hover:text-accent`}
      >
        Get started
      </Link>
    </div>
    <svg aria-hidden viewBox="0 0 28 20" className="absolute -bottom-16 w-6 fill-fg/55 motion-safe:animate-pulse">
      <path d="M0 0h4v4h4v4h4v4h4V8h4V4h4V0h4v4h-4v4h-4v4h-4v4h-4v-4H8V8H4V4H0Z" />
    </svg>
  </section>
);

export default Hero;
