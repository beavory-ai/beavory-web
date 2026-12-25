import Link from "next/link";
import { GITHUB } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { PLUGINS } from "@/lib/plugins";
import Architecture from "./architecture";
import TraceFlow from "./run-flow";
import { Wordmark } from "./logo";

const FEATURED = PLUGINS.filter(({ id }) => ["workspace", "code-mode", "postgresql"].includes(id));

const RESOURCES = [
  ["Quick start", "Run your first agent with a weather tool.", "/docs/quick-start"],
  ["API reference", "Look up classes, options and return types.", "/docs/reference/agent"],
  ["CLI guide", "Create a project or generate a new tool.", "/docs/cli"],
  ["GitHub", "Browse the source and report an issue.", GITHUB],
];

export function Capabilities() {
  return (
    <>
      <section id="build" aria-labelledby="build-title">
        <div className="bv-inner split">
          <h2 id="build-title">What you can build with it</h2>
          <nav aria-label="Building blocks">
            <Link href="/docs/agents">One agent with tools <span aria-hidden>→</span></Link>
            <Link href="/docs/sessions">Conversations that are saved <span aria-hidden>→</span></Link>
            <Link href="/docs/graph">Workflows with fixed steps <span aria-hidden>→</span></Link>
            <Link href="/docs/server">An HTTP API for your app <span aria-hidden>→</span></Link>
          </nav>
        </div>
      </section>

      <section id="architecture" aria-labelledby="architecture-title">
        <div className="bv-inner split">
          <Architecture />
          <div>
            <h2 id="architecture-title">What belongs in the core?</h2>
            <p className="lead">
              An Agent can run in a script with just a model and your tools.
              The core checks tool inputs, runs your functions and passes the results back to the model.
            </p>
            <p>
              For a support inbox, create a Session per ticket. A storage plugin
              lets another process pick up a refund request after a manager approves it.
            </p>
            <div className="actions">
              <Link className="guide" href="/docs/controller">Explore the Controller →</Link>
              <Link className="guide" href="/docs/storage">Save and resume →</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="observability" aria-labelledby="trace-title">
        <div className="bv-inner split">
          <div>
            <h2 id="trace-title">Where did that answer come from?</h2>
            <p className="lead">
              Order 4821 is due Friday. Did the carrier confirm that date,
              or did the model guess?
            </p>
            <p>
              Compare the carrier’s response with the final reply.
              OpenTelemetry groups tool and model calls by turn.
            </p>
            <Link className="guide" href="/docs/integrations/opentelemetry">Set up tracing →</Link>
          </div>
          <TraceFlow />
        </div>
      </section>

      <section id="plugins" aria-labelledby="plugins-title">
        <div className="bv-inner">
          <h2 id="plugins-title">Extend the agent you already have.</h2>
          <p className="lead">Register plugins on your Controller to add tools or connect a database.</p>
          <div className="featured">
            {FEATURED.map(({ id, title, description, icon, category }) => (
              <Link key={id} href={`/plugins#${id}`}>
                <div className="plugin-graphic dotted" aria-hidden>
                  <svg viewBox="0 0 160 100" fill="none">
                    <g stroke="var(--bv-border-strong)" strokeLinejoin="round">
                      <path d="M80 34 145 62 80 90 15 62Z" fill="var(--bv-raised)" />
                      <path d="M80 22 145 50 80 78 15 50Z" fill="var(--bv-surface)" />
                      <path d="M80 10 145 38 80 66 15 38Z" fill="var(--bv-slate-900)" />
                    </g>
                    <path d={icon} fillRule="evenodd" fill="var(--bv-code-value)" transform="matrix(1.9 .85 -1.9 .85 80 24)" />
                  </svg>
                </div>
                <div className="plugin-copy">
                  <small>{category}</small>
                  <h3>{title} <span aria-hidden>↗</span></h3>
                  <p>{description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="actions">
            <Link className="primary" href="/plugins">View all plugins →</Link>
            <Link className="guide" href="/docs/plugins/authoring">Write a plugin →</Link>
          </div>
        </div>
      </section>

      <section id="resources" aria-labelledby="resources-title">
        <div className="bv-inner split">
          <div>
            <h2 id="resources-title">Start a project</h2>
            <p className="lead">
              The quick start uses Node.js 24.22.1 or later and an OpenAI API key.
              Beavory is an early 0.x SDK, so APIs can change between releases.
            </p>
            <Link className="guide" href="/docs/installation">Add to an existing app →</Link>
          </div>
          <nav aria-label="Resources">
            {RESOURCES.map(([label, detail, href]) => (
              <Link key={href} href={href}>
                <strong>{label}</strong>
                <span>{detail}</span>
                <span aria-hidden>{href === GITHUB ? "↗" : "→"}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}

const FOOTER_LINKS = {
  Product: PRODUCTS.map(({ name, href }) => [name, href]),
  Framework: [
    ["Agents", "/docs/agents"],
    ["Tools", "/docs/agents/tools"],
    ["Sessions and threads", "/docs/sessions"],
    ["Graphs", "/docs/graph"],
  ],
  Plugins: [
    ["Marketplace", "/plugins"],
    ["Workspace", "/docs/plugins/workspace-tools"],
    ["Code Mode", "/docs/plugins/code-mode"],
    ["Build a plugin", "/docs/plugins/authoring"],
  ],
  Resources: [
    ["Docs", "/docs"],
    ["Quick start", "/docs/quick-start"],
    ["API reference", "/docs/reference/agent"],
    ["CLI guide", "/docs/cli"],
  ],
  Project: [
    ["GitHub", GITHUB],
    ["Releases", `${GITHUB}/releases`],
    ["Issues", `${GITHUB}/issues`],
    ["Contributing", `${GITHUB}/blob/main/CONTRIBUTING.md`],
  ],
};

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="bv-inner">
        <Link className="footer-brand" href="/" aria-label="Beavory home">
          <Wordmark />
        </Link>
        <div className="footer-newsletter">
          <label htmlFor="footer-email">Release notes by email <small>Coming soon</small></label>
          <input id="footer-email" type="email" placeholder="you@example.com" />
          <button type="button" disabled>Subscribe</button>
        </div>
        <nav aria-label="Footer">
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h2>{group}</h2>
              {links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}{href.startsWith("https:") && <span aria-hidden> ↗</span>}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="footer-meta">
          <span>© Beavory</span>
          <a href={`${GITHUB}/blob/main/LICENSE`}>Apache 2.0</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
