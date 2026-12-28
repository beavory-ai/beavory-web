import { Fragment } from "react";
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

const TEAM_SETUPS = [
  {
    team: "Support", title: "A duplicate charge", href: "/docs/agents/tools", guide: "Connect tools",
    icon: "M3 4h18v13H9l-6 4z M8 9h8 M8 13h4",
    input: "“I paid twice for order 8841.”", task: "Match both charges to the order and prepare a refund.",
    person: "Support lead", decision: "Review the €84 refund because it exceeds the €50 limit.",
    output: "The customer gets a refund and a confirmation email.",
    systems: ["Order system", "Payments", "Support inbox"],
  },
  {
    team: "Finance", title: "An invoice mismatch", href: "/docs/graph", guide: "Build a workflow",
    icon: "M5 2h9l5 5v15H5z M14 2v6h5 M9 13h6 M9 17h4",
    input: "A supplier sends a €4,300 invoice for a €4,000 order.", task: "Compare the amounts and check the supplier’s bank details.",
    person: "Finance manager", decision: "Decide whether to accept the €300 difference.",
    output: "Accounting records the approved invoice for payment.",
    systems: ["Purchasing", "Supplier records", "Accounting"],
  },
  {
    team: "Logistics", title: "A delayed shipment", href: "/docs/graph/state-and-nodes", guide: "Set up parallel checks",
    icon: "M2 5h12v12H8 M4 17H2V5 M14 9h5l3 4v4h-2 M14 17h2 M8 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0 M20 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
    input: "A carrier reports a two-day delay.", task: "Find affected orders and compare delivery dates and rates.",
    person: "Dispatcher", decision: "Choose a replacement carrier and approve the cost.",
    output: "The new booking is confirmed and customers get revised dates.",
    systems: ["Order system", "Carrier rates", "Booking system"],
  },
  {
    team: "Human resources", title: "A leave exception", href: "/docs/rag", guide: "Use your documents",
    icon: "M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2 M16 3a4 4 0 0 1 0 8 M19 14a5 5 0 0 1 3 5v2",
    input: "“Can I carry over unused leave past March?”", task: "Find the policy and compare the request with the leave balance.",
    person: "HR manager", decision: "Decide whether to grant an extension.",
    output: "The employee gets the decision and the relevant policy.",
    systems: ["Handbook", "Leave records", "HR inbox"],
  },
  {
    team: "Engineering", title: "A checkout failure", href: "/docs/plugins/workspace-tools", guide: "Use workspace tools",
    icon: "M3 4h18v16H3z M7 9l3 3-3 3 M13 15h4",
    input: "An alert reports failed checkouts after a release.", task: "Compare logs with recent releases and flag the likely cause.",
    person: "On-call engineer", decision: "Review the evidence and approve a rollback.",
    output: "The deployment tool restores the prior release and the team gets a report.",
    systems: ["Monitoring", "Release logs", "Deployment tool"],
  },
];

const PERSON = "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a5 5 0 0 1 5-5h3 M14 18l2 2 5-6";
const SERVER = "M3 4h18v6H3z M3 14h18v6H3z M7 7h1 M7 17h1";
const APPS = "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z";
const DATABASE = "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0";
const MONITOR = "M2 12h5l3-8 4 16 3-8h5";
const SANDBOX = "M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10";

function Icon({ path }: { path: string }) {
  return <svg className="work-icon" aria-hidden width="22" height="22" viewBox="0 0 24 24"><path d={path} /></svg>;
}

function TeamSetups() {
  return (
    <fieldset className="setups">
      <legend className="sr-only">Choose a team</legend>
      {TEAM_SETUPS.map(({ team, title, icon, href, guide, input, task, person, decision, output, systems }, index) => (
        <Fragment key={team}>
          <label>
            <input className="sr-only" type="radio" name="team" defaultChecked={index === 0}
              aria-controls={`setup-${index}`} aria-describedby={`case-${index}`} />
            <Icon path={icon} />{team}
          </label>
          <figure id={`setup-${index}`}>
            <figcaption>
              <h3 id={`case-${index}`}>Example · {title}</h3>
              <Link className="guide" href={href}>{guide} →</Link>
            </figcaption>
            <div className="responsibilities">
              <div><strong><Icon path="M3 5h18v14H3z M3 6l9 7 9-7" />What comes in</strong><p>{input}</p></div>
              <div><strong><Icon path="M12 2v4 M4 6h16v14H4z M9 11v3 M15 11v3 M1 12h3 M20 12h3" />Agent</strong><p>{task}</p></div>
              <svg className="team-art" viewBox="0 0 240 240" fill="none" aria-hidden>
                <path d="M0 58H26L76 108M240 58h-26l-50 50M0 182h26l50-50m164 50h-26l-50-50" stroke="var(--bv-border-strong)" />
                <circle cx="120" cy="120" r="100" stroke="var(--bv-border-strong)" strokeDasharray="2 6" />
                <use href="#pedestal" x="40" y="90" />
                <use href="#pedestal" x="40" y="76" />
                <path d="M50 115 120 80l70 35-70 35Z" fill="var(--bv-slate-800)" />
                <path d={icon} transform="matrix(2.2 1.1 -2.2 1.1 120 89)" stroke="var(--bv-code-value)" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
              <div><strong><Icon path={PERSON} />{person}</strong><p>{decision}</p></div>
              <div><strong><Icon path="M21 12a9 9 0 1 1-9-9 M8 11l4 4 9-10" />What goes out</strong><p>{output}</p></div>
            </div>
            <div className="systems">
              <strong>Your systems</strong>
              {systems.map(system => <span key={system}><Icon path={SERVER} />{system}</span>)}
            </div>
          </figure>
        </Fragment>
      ))}
    </fieldset>
  );
}

function Station({ icon }: { icon: string }) {
  return (
    <svg className="station-art" viewBox="0 0 100 80" aria-hidden fill="none">
      <use href="#pedestal" transform="translate(2 23) scale(.6)" />
      <path d={icon} transform="translate(24 0) scale(2.15)" fill="var(--bv-surface)"
        stroke="var(--bv-text)" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function Boundary() {
  return (
    <figure className="boundary">
      <figcaption>Example · Inside your company</figcaption>
      <div className="company">
        <div className="stations">
          <div>
            <Station icon={APPS} />
            <h3>Your apps</h3>
            <p>Use your sign-in provider. Developers separate conversations by user or team.</p>
            <Link href="/docs/server/auth">Access</Link>
          </div>
          <div>
            <Station icon={PERSON} />
            <h3>Your people</h3>
            <p>Refunds can wait for a lead’s approval. With a database, the request survives a restart.</p>
            <Link href="/docs/sessions/suspend-and-resume">Approvals</Link>
          </div>
          <div>
            <Station icon={SERVER} />
            <h3>Your systems</h3>
            <p>Tools check inputs before calling the order system or payment service.</p>
          </div>
        </div>
        <div className="runtime">
          <h3><Icon path={SERVER} />Agents on your Node.js servers</h3>
          <div>
            <p>After a crash, work resumes at the last saved step. Finished steps stay done. For an interrupted action, Beavory asks your code what happened.</p>
            <Link href="/docs/sessions/errors-and-retries">Recovery</Link>
          </div>
        </div>
        <div className="stations">
          <div>
            <Station icon={DATABASE} />
            <h3>Your database</h3>
            <p>Save work in your own PostgreSQL, MongoDB or libSQL database.</p>
            <Link href="/docs/storage">Data location</Link>
          </div>
          <div>
            <Station icon={SANDBOX} />
            <h3>Docker sandbox</h3>
            <p>Limit CPU, memory and reachable domains in each user’s sandbox.</p>
            <Link href="/docs/plugins/sandbox">Command limits</Link>
          </div>
          <div>
            <Station icon={MONITOR} />
            <h3>Your monitoring</h3>
            <p>Trace model and tool calls with OpenTelemetry.</p>
            <Link href="/docs/integrations/opentelemetry">Tracing</Link>
          </div>
        </div>
      </div>
      <div className="provider">
        <svg aria-hidden viewBox="0 0 120 80" fill="none" stroke="var(--bv-border-strong)" strokeLinejoin="round">
          <path d="M10 47 60 22l50 25v8L60 80 10 55Z" fill="var(--bv-raised)" />
          <path d="M10 47 60 22l50 25-50 25Z" fill="var(--bv-surface)" />
          <path d="M40 49a14 14 0 0 1-1-28 21 21 0 0 1 41 5 12 12 0 1 1 0 23Z" fill="var(--bv-raised)" stroke="var(--bv-text)" strokeWidth="2" />
          <path d="M46 36h7l5-10 6 16 4-6h7" stroke="var(--bv-link)" strokeWidth="2" />
        </svg>
        <h3>Model provider</h3>
        <p>The provider receives the text you send it.</p>
        <blockquote>“I paid twice for order 8841.”</blockquote>
      </div>
    </figure>
  );
}

const PILOT = [
  {
    stage: "Test one refund", icon: DATABASE,
    company: "Pick a past double charge and agree on the correct refund.",
    developers: "Connect test orders and a payment tool that moves no money.",
    beavory: "Checks tool inputs and traces calls with OpenTelemetry.",
  },
  {
    stage: "Pilot with support", icon: TEAM_SETUPS[0].icon,
    company: "Name a reviewer for refunds over €50. Decide when to allow live payments.",
    developers: "Add the approval rule and database. Test a restart during review.",
    beavory: "Saves the pending question and resumes from the last saved step.",
  },
  {
    stage: "Bring in finance", icon: TEAM_SETUPS[1].icon,
    company: "Review refund traces and choose which invoice exceptions need approval.",
    developers: "Connect accounting and set a separate conversation scope for finance.",
    beavory: "Runs order and supplier checks in parallel and waits for approval.",
  },
];

function PilotPlan() {
  return (
    <div className="pilot">
      {PILOT.map(({ stage, icon, company, developers, beavory }, index) => (
        <div key={stage}>
          <h3>
            <svg viewBox="0 0 160 130" aria-hidden fill="none">
              <use href="#pedestal" y="34" />
              {index >= 1 && <use href="#pedestal" y="17" />}
              {index === 2 && <use href="#pedestal" />}
              <path d={icon} transform={`matrix(2 1 -2 1 80 ${49 - index * 17})`} stroke="var(--bv-link)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
            {stage}
          </h3>
          <dl>
            <dt>Company decisions</dt><dd>{company}</dd>
            <dt>Developer tasks</dt><dd>{developers}</dd>
            <dt>Beavory’s role</dt><dd>{beavory}</dd>
          </dl>
        </div>
      ))}
    </div>
  );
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
            <svg aria-hidden width="0" height="0" className="absolute">
              <defs>
                <g id="pedestal" stroke="var(--bv-border-strong)" strokeLinejoin="round">
                  <path d="M4 39 80 1l76 38v14L80 91 4 53Z" fill="var(--bv-raised)" />
                  <path d="M80 77v14l76-38V39Z" fill="var(--bv-border)" />
                  <path d="M4 39 80 1l76 38-76 38Z" fill="var(--bv-surface)" />
                  <path d="M17 52l14 7" stroke="var(--bv-link)" strokeWidth="2.5" />
                </g>
              </defs>
            </svg>
            <h2 id="work-title">What can your teams hand over?</h2>
            <TeamSetups />
          </div>
        </section>

        <WorkflowExplorer />

        <section id="why" aria-labelledby="why-title">
          <div className="bv-inner">
            <h2 id="why-title">Where your controls apply</h2>
            <Boundary />
          </div>
        </section>

        <section id="start" aria-labelledby="start-title">
          <div className="bv-inner">
            <h2 id="start-title">From one refund to a second team</h2>
            <PilotPlan />
            <div className="actions">
              <Link className="primary" href="/docs/quick-start">Get started <span aria-hidden>→</span></Link>
              <Link className="secondary" href="/framework">Explore the framework</Link>
              <p>Beavory is at version 0.x. The API can still change.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </SiteShell>
  );
}
