import Link from "next/link";
import { Footer } from "@/components/ui/sections";
import SiteShell from "@/components/ui/site-shell";
import WorkflowExplorer from "@/components/ui/workflow-explorer";
import { pageMetadata, SITE_URL } from "@/lib/metadata";
import "@/components/ui/home.css";

export const metadata = pageMetadata(
  "/",
  "Beavory | AI agents for your company’s own systems",
  "Run AI agents in your own infrastructure. Your rules decide what they may do, your people approve what matters, and your team can trace model and tool calls.",
);

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Beavory",
  url: SITE_URL,
  inLanguage: "en",
  description: metadata.description,
  publisher: { "@type": "Organization", name: "Beavory", url: SITE_URL },
};

const WORK = [
  ["Customer support", "Find a duplicate charge and prepare a refund.", "A lead approves amounts over the team limit.", "/docs/agents/tools",
    "M3 4h18v13H9l-6 4z M8 9h8 M8 13h4"],
  ["Finance", "Match an invoice to the order and flag differences.", "A manager decides whether to pay.", "/docs/graph",
    "M5 2h9l5 5v15H5z M14 2v6h5 M9 13h6 M9 17h4"],
  ["Logistics", "Find delayed orders and compare new routes.", "A dispatcher chooses the carrier and cost.", "/docs/graph/state-and-nodes",
    "M2 5h12v12H8 M4 17H2V5 M14 9h5l3 4v4h-2 M14 17h2 M8 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0 M20 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0"],
  ["Human resources", "Answer leave questions from your handbook.", "HR reviews requests for exceptions.", "/docs/rag",
    "M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2 M16 3a4 4 0 0 1 0 8 M19 14a5 5 0 0 1 3 5v2"],
  ["Engineering", "Compare error logs with recent releases.", "An engineer approves a rollback.", "/docs/plugins/workspace-tools",
    "M3 4h18v16H3z M7 9l3 3-3 3 M13 15h4"],
];

const CONTROLS = [
  ["Data location", "Run agents on your Node.js servers. Save work in your PostgreSQL, MongoDB or libSQL database. Your model provider receives the text you send it.", "/docs/storage",
    "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0"],
  ["Access", "Use your sign-in provider or API keys. Your developers set the scope that keeps conversations separate by user or team.", "/docs/server/auth",
    "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3"],
  ["Approvals", "Choose which actions must wait for a person. With a database, the approval request survives a restart.", "/docs/sessions/suspend-and-resume",
    "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a5 5 0 0 1 5-5h3 M14 18l2 2 5-6"],
  ["Command limits", "Run commands in a separate Docker sandbox for each user. Limit memory, CPU and the domains each sandbox can reach.", "/docs/plugins/sandbox",
    "M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10"],
  ["Tracing", "Trace model and tool calls with OpenTelemetry. Compare what a tool returned with what the agent told a customer.", "/docs/integrations/opentelemetry",
    "M3 3v14h6 M3 6h6 M9 3h12v6H9z M9 14h8v6H9z"],
  ["Recovery", "After a crash, work resumes at the last saved step. Finished steps stay done. For an interrupted action, Beavory asks your code what happened.", "/docs/sessions/errors-and-retries",
    "M3 4v6h6 M3 10a9 9 0 1 1 1 7 M12 7v5l3 2"],
];

function Icon({ path }: { path: string }) {
  return <svg className="work-icon" aria-hidden width="22" height="22" viewBox="0 0 24 24"><path d={path} /></svg>;
}

function ApprovalExample() {
  return (
    <figure className="approval">
      <figcaption>Example · Refund approval</figcaption>
      <svg viewBox="0 -8 320 480" aria-hidden strokeLinejoin="round" strokeLinecap="round" fill="none">
        <defs>
          <path id="plate" d="M24 0Q16 -4 24 -8L131 -62Q141 -67 151 -62L258 -8Q266 -4 258 0L151 54Q141 59 131 54Z" />
          <g id="layer" stroke="var(--bv-border-strong)">
            <path fill="var(--bv-raised)" d="M20 -4v14q0 2 4 4l107 54q10 5 20 0l107 -54q4 -2 4 -4V-4" />
            <path fill="var(--bv-border)" stroke="none" d="M141 56v14q5 0 10 -2l107 -54q4 -2 4 -4V-4Z" />
            <use href="#plate" fill="var(--bv-surface)" />
            <path d="M36 0l91 46m28 0 91 -46M36 -8l91 -46m28 0 91 46" stroke="var(--bv-border)" />
          </g>
          <g id="leader" stroke="var(--bv-border-strong)">
            <path d="M210 0h110" />
            <circle cx="210" r="4" fill="var(--bv-surface)" />
          </g>
        </defs>
        <path d="M20 60v330M262 60v330M141 9v430" stroke="var(--bv-border-strong)" strokeDasharray="3 5" />
        <use href="#layer" y="392" />
        <use href="#layer" y="374" />
        <path d="M42 390l24 12m-24 6 24 12" stroke="var(--bv-link)" strokeWidth="3" />
        <g transform="translate(141 376) scale(1 .55)" stroke="var(--bv-link)" strokeWidth="4">
          <ellipse cy="-14" rx="34" ry="14" />
          <path d="M-34 -14v30a34 14 0 0 0 68 0v-30M-34 1a34 14 0 0 0 68 0" />
        </g>
        <use href="#layer" y="280" />
        <g transform="translate(141 274) scale(1 .6)" stroke="var(--bv-text)" strokeWidth="4">
          <circle cx="-12" cy="-14" r="14" />
          <path d="M-43 26q2 -24 31 -24 18 0 24 9" />
          <path d="M11 -6l11 11 23 -25" stroke="var(--bv-link)" strokeWidth="6" />
        </g>
        <use href="#layer" y="170" />
        <use href="#plate" y="170" fill="var(--bv-slate-800)" stroke="var(--bv-border-strong)" />
        <g transform="translate(141 165) scale(1 .65)" stroke="var(--bv-code-value)" strokeWidth="4">
          <path d="M0 -39l40 15v13q0 30 -40 49 -40 -19 -40 -49v-13Z" />
          <path d="M-16 -6l12 12 21 -21" />
        </g>
        <use href="#layer" y="60" />
        <g transform="matrix(1 .5 -1 .5 141 55)" stroke="var(--bv-text)" strokeWidth="3">
          <path d="M-24 -33h32l16 16v50h-48Z M8 -33v16h16 M-13 -5h26 M-13 6h26 M-13 17h13" />
        </g>
        <use href="#leader" y="55" />
        <use href="#leader" y="165" />
        <use href="#leader" y="275" />
        <use href="#leader" y="385" />
      </svg>
      <ol>
        <li><strong>Request</strong>Two charges of €84</li>
        <li><strong>Your rule</strong>Over €50 needs review</li>
        <li><strong>Approval</strong>Support lead signs off</li>
        <li><strong>Saved step</strong>€84 refunded once</li>
      </ol>
    </figure>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <main className="bv-homepage business">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
        <section id="overview" aria-labelledby="overview-title">
          <div className="bv-inner split">
            <div>
              <h1 id="overview-title">Hand off the work.<br />Keep control.</h1>
              <p className="lead">
                Run AI agents on your own servers with Beavory. Let them check invoices, handle refunds and answer questions.
                You decide when they need a person’s approval.
              </p>
              <div className="actions">
                <a className="primary" href="#work">Explore use cases <span aria-hidden>↓</span></a>
                <a className="secondary" href="#why">Review controls</a>
              </div>
              <p className="license">Open source · Apache 2.0 · TypeScript for Node.js</p>
            </div>
            <ApprovalExample />
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="bv-inner">
            <h2 id="work-title">What can your teams hand over?</h2>
            <table aria-label="Example tasks and decisions by team">
              <thead>
                <tr><th>Team</th><th>The agent’s work</th><th>The human decision</th></tr>
              </thead>
              <tbody>
                {WORK.map(([team, task, decision, href, icon]) => (
                  <tr key={team}>
                    <th scope="row">
                      <Link href={href}><Icon path={icon} />{team}<span aria-hidden>→</span></Link>
                    </th>
                    <td>{task}</td>
                    <td>{decision}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a className="guide" href="#workflows">Follow an example ↓</a>
          </div>
        </section>

        <WorkflowExplorer />

        <section id="why" aria-labelledby="why-title">
          <div className="bv-inner">
            <h2 id="why-title">How you control each agent</h2>
            <div className="controls">
              {CONTROLS.map(([title, detail, href, icon]) => (
                <Link key={href} href={href}>
                  <h3><Icon path={icon} />{title}<span aria-hidden>→</span></h3>
                  <p>{detail}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="start" aria-labelledby="start-title">
          <div className="bv-inner split">
            <div>
              <h2 id="start-title">Start with one<br />refund request.</h2>
              <p className="lead">Replay a past case with test payments. See where the agent stops and what your team can verify.</p>
              <div className="actions">
                <Link className="primary" href="/docs/quick-start">Get started <span aria-hidden>→</span></Link>
                <Link className="secondary" href="/framework">Explore the framework</Link>
              </div>
              <p className="license">Beavory is at version 0.x. The API can still change.</p>
            </div>
            <ol>
              <li>
                <h3>Set the limit</h3>
                <p>Ask support to choose which refunds need approval and who can give it.</p>
              </li>
              <li>
                <h3>Connect a test order</h3>
                <p>Connect a test database and a tool to look up charges. Tools check their inputs before they run.</p>
              </li>
              <li>
                <h3>Test the handoff</h3>
                <p>Try an amount over the limit. Check the trace, restart the server and confirm the request still waits for approval.</p>
              </li>
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </SiteShell>
  );
}
