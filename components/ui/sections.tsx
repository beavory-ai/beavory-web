import { Fragment } from "react";
import Link from "next/link";
import * as samples from "@/lib/framework-samples";
import { GITHUB } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { PLUGINS } from "@/lib/plugins";
import Architecture, { Plate } from "./architecture";
import { Example } from "./hero";
import TraceFlow from "./run-flow";
import { Wordmark } from "./logo";

const stages = [
  ["Agent", "Call the same agent from a script. Use its text only when the run completes.", samples.script, "draft.ts", "/docs/agents"],
  ["Session and storage", "Give the agent a Controller. Save each ticket’s conversation in libSQL.", samples.conversation, "tickets.ts", "/docs/sessions"],
  ["Graph", "Reuse the draft function. Write the reply, then save it. The graph fixes the order of those steps.", samples.graph, "reply.ts", "/docs/graph/state-and-nodes"],
  ["HTTP server", "Serve the Controller and Graph together. This example keeps graph runs in memory and saves chats to disk.", samples.server, "server.ts", "/docs/server"],
];

function Setup() {
  return (
    <section id="build" aria-labelledby="build-title">
      <div className="bv-inner">
        <h2 id="build-title">Keep the agent. Add what you need.</h2>
        <fieldset className="stages" aria-label="Choose a setup">
          {stages.map(([name, detail, code, file, href], i) => (
            <Fragment key={name}>
              <label>
                <input className="sr-only" type="radio" name="stage" defaultChecked={i === 0} />
                <strong>{name}</strong>
                <span>{detail}</span>
              </label>
              <div className="source-panel">
                <Example code={code} title={file} />
                <Link href={href}>{name} guide →</Link>
              </div>
            </Fragment>
          ))}
        </fieldset>
      </div>
    </section>
  );
}

const cases = [
  {
    label: "Late approval", title: "The manager replies next week.",
    code: samples.approval, file: "resume.ts", href: "/docs/sessions/suspend-and-resume",
    icon: "M3 5h18v16H3zM7 2v6m10-6v6M3 10h18M8 15l3 3 6-6",
    steps: [
      ["Friday", "The refund tool pauses. The database keeps the question and the original input."],
      ["Server restart", "Reopen the Session with the same database, Agent ID and fixed model connectionId."],
      ["Next Wednesday", "The manager approves. The tool’s resume handler gets the decision and original input. The execute handler doesn’t run again."],
    ],
  },
  {
    label: "Interrupted payment", title: "The server dies during a charge.",
    code: samples.payment, file: "charge.ts", href: "/docs/reference/create-tool#recovery",
    icon: "M2 5h20v14H2zM2 10h20M6 15h4",
    steps: [
      ["Restore and check", "Call session.recover on the saved run. Beavory asks recovery.reconcile to check the payment key before retrying."],
      ["Charge found", "Use the receipt ID as the result. The tool never sends a second charge."],
      ["Missing or uncertain", "Retry with the same key only on confirmed absence. An unknown outcome stops the answer with ToolOutcomeUnknown."],
    ],
  },
  {
    label: "Separate sandboxes", title: "Two users run the same command.",
    code: samples.sandbox, file: "workspace.ts", href: "/docs/plugins/workspace-tools",
    icon: "M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 5l10 5",
    steps: [
      ["Sam opens two chats", "Your app sets the user ID from sign-in. Both chats use Sam’s named Docker sandbox."],
      ["Lee opens a chat", "The same workspace tool gets a different container for Lee. The command sees Lee’s files."],
      ["No user ID", "The tool fails. It never falls back to a shared container."],
    ],
  },
];

function HardCases() {
  return (
    <section id="cases" aria-labelledby="cases-title">
      <div className="bv-inner">
        <h2 id="cases-title">When tools touch real systems</h2>
        <fieldset className="cases" aria-label="Choose an example">
          {cases.map(({ label, title, code, file, href, icon, steps }, i) => (
            <Fragment key={file}>
              <label>
                <input className="sr-only" type="radio" name="scenario" defaultChecked={i === 0} />
                {label}
              </label>
              <div className="case-study split">
                <Example code={code} title={file} />
                <div>
                  <div className="case-title">
                    <svg viewBox="-90 -46 180 106" aria-hidden><Plate icon={icon} /></svg>
                    <div><small>Example</small><h3>{title}</h3></div>
                  </div>
                  <dl>
                    {steps.map(([name, detail]) => (
                      <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
                    ))}
                  </dl>
                  <Link className="guide" href={href}>Read the guide →</Link>
                </div>
              </div>
            </Fragment>
          ))}
        </fieldset>
      </div>
    </section>
  );
}

function ToolMap() {
  return (
    <svg viewBox="0 0 250 360" aria-hidden>
      <defs>
        <g id="tool-tile" stroke="var(--bv-border-strong)" strokeLinejoin="round">
          <path d="M-16 0v8l16 8 16-8V0" fill="var(--bv-raised)" />
          <path d="M0-8 16 0 0 8-16 0Z" fill="var(--bv-surface)" />
        </g>
      </defs>
      {Array.from({ length: 40 }, (_, i) => (
        <use key={i} href="#tool-tile" x={98 + (i % 8 - Math.floor(i / 8)) * 18} y={18 + (i % 8 + Math.floor(i / 8)) * 9} />
      ))}
      <g stroke="var(--bv-link)" strokeWidth="2" fill="none" strokeDasharray="4 4">
        <path d="M62 72v104m126-95v95" />
        <path d="M62 200v40l63 32 63-32v-40" />
      </g>
      <path d="M62 64l16 8-16 8-16-8zM188 73l16 8-16 8-16-8z" fill="var(--bv-link)" />
      <g transform="translate(62 180) scale(.59)">
        <Plate icon="M3 5h18v16H3zM7 2v6m10-6v6M3 10h18M8 15l3 3 6-6" />
      </g>
      <g transform="translate(188 180) scale(.59)">
        <Plate icon="M2 5h20v14H2zM2 5l10 8 10-8" />
      </g>
      <g transform="translate(125 284)">
        <path d="M-88 0v30l88 44 88-44V0" fill="var(--bv-raised)" stroke="var(--bv-link)" />
        <Plate icon="M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18" />
      </g>
    </svg>
  );
}

function CodeMode() {
  return (
    <section id="code-mode" aria-labelledby="mode-title">
      <div className="bv-inner">
        <h2 id="mode-title">Forty tools. The model sees one.</h2>
        <div className="mode-task">
          <p className="lead">Example · “Email Ana the titles of my morning meetings.”</p>
          <Link className="guide" href="/docs/plugins/code-mode">Code Mode guide →</Link>
        </div>
        <div className="split">
          <div className="tool-comparison">
            <ToolMap />
            <div>
              <h3>40 tools on the Agent</h3>
              <p>Each request carries all 40 names, descriptions and schemas. The model reads the full calendar result, then calls mail and reads its full result. Each dependent call takes a model round trip.</p>
            </div>
            <div>
              <h3>1 tool with Code Mode</h3>
              <p>Each request carries <code>codemode</code> and the namespaces. The model finds the tools by search, then writes one script. It filters the calendar and sends the email in one round trip. Only the script’s return value and logs go back.</p>
            </div>
            <p>For a handful of tools, register them on the Agent and skip discovery.</p>
          </div>
          <div className="source-panel">
            <Example code={samples.codeMode} title="Your plugin setup" />
            <Example code={samples.modelScript} lang="js" title="The model’s script" />
            <div className="mode-result">Back to the model <code>{samples.mailResult}</code></div>
          </div>
        </div>
        <p className="mode-note">
          The script runs in a separate Node.js process, optionally in a sandbox, shared or one per user. Tools run in your process.
          Mail waits for <Link href="/docs/plugins/code-mode/suspend-and-resume">approval</Link>.
          On approval, the script replays the same calls with the same inputs, reusing the saved calendar result. A refusal ends the script.
        </p>
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <>
      <Setup />
      <HardCases />
      <CodeMode />
      <Architecture />

      <section id="observability" aria-labelledby="trace-title">
        <div className="bv-inner split">
          <div>
            <h2 id="trace-title">Did the carrier really say Friday?</h2>
            <p className="lead">
              Follow order 4821 through three turns. The order tool finds tracking
              ID TN-64. The carrier tool gives the date. Compare it with the final reply.
            </p>
            <p>
              OpenTelemetry groups model and tool calls by turn. You can exclude
              prompts, arguments and results while keeping timing and errors.
            </p>
            <Link className="guide" href="/docs/integrations/opentelemetry">Set up tracing →</Link>
          </div>
          <TraceFlow />
        </div>
      </section>

      <section id="plugins" aria-labelledby="plugins-title">
        <div className="bv-inner split">
          <div id="resources">
            <h2 id="plugins-title">Build on the core.</h2>
            <p className="lead">
              Run the quick start, then add a plugin to your Controller.
              Write your own to connect an internal service or check a tool call before it runs.
            </p>
            <div className="actions">
              <Link className="primary" href="/docs/quick-start">Quick start →</Link>
              <Link className="guide" href="/docs/reference/agent">API reference →</Link>
              <a className="guide" href={GITHUB}>GitHub ↗</a>
            </div>
            <p className="version">Open source under Apache 2.0. The API can change during 0.x.</p>
          </div>
          <nav className="packages" aria-label="Official packages">
            <h3>Official packages</h3>
            {["Tools", "Observability", "Storage"].map(group => (
              <div key={group}>
                <strong>{group}</strong>
                {PLUGINS.filter(p => p.category === group).map(({ id, guide, icon }) => (
                  <Link key={id} href={guide}>
                    <svg viewBox="0 0 16 16" aria-hidden><path fill="currentColor" fillRule="evenodd" d={icon} /></svg>
                    @beavory/{id} <span aria-hidden>→</span>
                  </Link>
                ))}
              </div>
            ))}
            <div className="actions">
              <Link className="guide" href="/plugins">All plugins →</Link>
              <Link className="guide" href="/docs/plugins/authoring">Write a plugin →</Link>
            </div>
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
