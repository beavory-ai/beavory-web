import Link from "next/link";
import TraceFlow from "@/components/ui/run-flow";
import WorkflowMap from "@/components/ui/workflow-map";
import "./run-flow.css";
import PixelVortex from "@/components/ui/pixel-vortex";
import PluginOrbit from "@/components/ui/plugin-orbit";
import { GITHUB } from "@/lib/site";

const BLEED = "relative z-10 -mx-[14px] bg-black";
const SECTION = "relative mx-auto w-full max-w-6xl px-6 sm:px-10";
const H2 = "font-display text-[clamp(42px,5.3vw,80px)] font-medium uppercase leading-[0.94] tracking-tight";
const BODY = "text-sm leading-[1.8] text-fg/75 sm:text-[15px]";
const LABEL = "mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-fg [&>span]:text-accent";
const LINK = "uppercase tracking-[0.12em] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function Capabilities() {
  return (
    <div className={`${BLEED} home-content isolate`}>
      <section id="workflows" className="relative pt-12 lg:pt-16">
        <div className={SECTION}>
          <div className="mx-auto mb-7 max-w-2xl text-center text-balance">
            <p className={`${LABEL} justify-center`}><span aria-hidden>✦</span> Inside Tessar</p>
            <h2 className={H2}>From a request{" "}<br /><span className="text-accent">to a decision.</span></h2>
            <p className={`mx-auto mt-6 max-w-xl ${BODY}`}>
              Three teams ask the same agent for help. Your rules decide
              when it can answer, take action or ask for approval.
            </p>
          </div>
          <WorkflowMap />
        </div>
        <div aria-hidden className="ridge" />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-12 sm:px-10 md:grid-cols-2 md:gap-20 lg:pt-12">
          <div>
            <svg aria-hidden viewBox="0 0 24 20" className="mb-5 h-10 fill-accent" shapeRendering="crispEdges">
              <path fillRule="evenodd" d="M1 0h13v4H1zM1 8h13v4H1zM1 16h13v4H1zM16 1h3v2h2v6h3v2h-3v6h-2v2h-3v-2h2v-6h-2V9h2V3h-2z" />
            </svg>
            <h3 className="font-display text-3xl lg:text-4xl text-balance uppercase">One answer across three systems</h3>
            <p className={`my-4 ${BODY}`}>
              With Code Mode, an agent can match orders against carrier updates,
              look up contacts in your CRM and return just the late deliveries
              and people to notify.
            </p>
            <Link className={`text-xs ${LINK}`} href="/docs/plugins/code-mode">Code Mode ↗</Link>
          </div>
          <div>
            <svg aria-hidden viewBox="0 0 24 20" className="mb-5 h-10 fill-accent" shapeRendering="crispEdges">
              <path fillRule="evenodd" d="M3 2h3V0h2v2h8V0h2v2h3v2h2v12h-2v2H3v-2H1V4h2zM3 7v9h18V7zM8 10h2v2h3v-2h2V8h2v3h-2v2h-2v2h-3v-2H8z" />
            </svg>
            <h3 className="font-display text-3xl lg:text-4xl text-balance uppercase">Friday’s request. Monday’s approval.</h3>
            <p className={`my-4 ${BODY}`}>
              A manager can review a change after the weekend. With persistent
              storage, Tessar saves the request and its context so the agent
              can continue even after a service restart.
            </p>
            <div className="flex flex-wrap gap-5 text-xs">
              <Link className={LINK} href="/docs/graph#wait-for-a-person">Approvals ↗</Link>
              <Link className={LINK} href="/docs/state-and-checkpoints">Recovery ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${SECTION} py-16 lg:py-24`}>
        <TraceFlow>
          <div className="text-center text-balance md:pr-8 md:text-left">
            <p className={`${LABEL} justify-center md:justify-start`}><span aria-hidden>✦</span> Observability</p>
            <h2 className={`${H2} md:text-[clamp(38px,4.45vw,64px)]`}>See how the agent{" "}<br /><span className="text-accent">got its answer.</span></h2>
            <p className={`mx-auto mt-6 max-w-xl ${BODY}`}>
              How did the agent know the order would arrive on Friday?
              Follow each model call and tool result in an OpenTelemetry trace.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs md:justify-start">
              <Link className={LINK} href="/docs/integrations/opentelemetry">Export traces ↗</Link>
              <Link className={LINK} href="/docs/streaming">Stream events ↗</Link>
            </div>
          </div>
        </TraceFlow>
      </section>

      <section className={`${SECTION} grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-14`}>
        <div className="mx-auto max-w-lg text-center text-balance lg:order-last lg:text-left">
          <p className={`${LABEL} justify-center lg:justify-start`}><span aria-hidden>✦</span> Plugin ecosystem</p>
          <h2 className={H2}>Anything can{" "}<br /><span className="text-accent">be a plugin.</span></h2>
          <p className={`mt-6 ${BODY}`}>
            Connect your order system, help center and permissions through
            Tessar’s open-source TypeScript SDK. Reuse the same integrations
            across your agents.
          </p>
          <p className={`mt-4 ${BODY}`}>
            Start with a marketplace plugin or build your own for a private API.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs lg:justify-start">
            <Link href="/plugins" className="glow-border bg-accent px-5 py-4 font-medium uppercase tracking-widest text-black hover:bg-[#ff8957]">
              Browse marketplace <span aria-hidden>→</span>
            </Link>
            <Link href="/docs/plugins/authoring" className={LINK}>Build a plugin ↗</Link>
          </div>
        </div>
        <PluginOrbit />
      </section>
    </div>
  );
}

const FOOTER_LINKS = {
  Explore: [
    ["Workflows", "/#workflows"],
    ["Plugins", "/plugins"],
    ["Knowledge", "/docs/rag"],
    ["Observability", "/docs/integrations/opentelemetry"],
  ],
  Resources: [
    ["Documentation", "/docs"],
    ["Access controls", "/docs/server/auth"],
    ["GitHub ↗", GITHUB],
    ["Releases ↗", `${GITHUB}/releases`],
  ],
};

export function Footer({ backdrop = true }: { backdrop?: boolean }) {
  return (
    <footer className={`${BLEED} -mb-[14px] isolate overflow-hidden ${backdrop ? "border-t border-fg/15" : "home-footer"}`}>
      {backdrop && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[840px] opacity-75 [mask-image:linear-gradient(transparent,black_44%)]">
        <PixelVortex />
      </div>}
      <div className="mx-auto max-w-6xl px-6 pt-20 sm:px-10 lg:pt-28">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <div className="flex items-center gap-4 font-display text-[clamp(86px,11vw,168px)] leading-[0.85] font-medium tracking-tight uppercase">
              Tessar<span className="text-[0.42em] text-accent" aria-hidden>✦</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs">
              <Link href="/docs/quick-start" className="glow-border bg-accent px-6 py-4 font-medium uppercase tracking-widest text-black hover:bg-[#ff8957]">
                Get started →
              </Link>
              <Link href="/docs/agents" className={LINK}>Meet the agent ↗</Link>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-5">
            {Object.entries(FOOTER_LINKS).map(([group, links]) => (
              <div key={group}>
                <h3 className="mb-5 text-xs tracking-widest text-[#ff8957] uppercase">{group}</h3>
                <ul className="space-y-3 text-xs text-fg/85 sm:text-sm">
                  {links.map(([label, href]) => (
                    <li key={href}><Link href={href} className="hover:text-accent">{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        {!backdrop && (
          <div aria-hidden className="sunset">
            <svg viewBox="0 0 32 24" shapeRendering="crispEdges">
              <path fill="currentColor" d="M12 0h8v1h3v1h2v2h2v2h2v2h1v2h1v3h1v11H0V13h1v-3h1V8h1V6h2V4h2V2h2V1h3z" />
              <path d="M0 10h32v1H0zM0 14h32v1H0zM0 18h32v2H0z" />
            </svg>
            <div className="ridge" />
          </div>
        )}
        <div className={`${backdrop ? "mt-32 sm:mt-48" : "mt-10"} flex flex-wrap items-center justify-between gap-4 border-t border-fg/20 py-8 text-xs text-fg/85`}>
          <span>© Tessar</span>
          <Link href={`${GITHUB}/blob/main/LICENSE`} className="hover:text-accent">Apache 2.0</Link>
          <a href="#top" className="hover:text-accent">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
