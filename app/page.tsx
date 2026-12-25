import Link from "next/link";
import { Footer } from "@/components/ui/sections";
import SiteShell from "@/components/ui/site-shell";
import WorkflowExplorer from "@/components/ui/workflow-explorer";
import { pageMetadata, SITE_URL } from "@/lib/metadata";
import "@/components/ui/home.css";

export const metadata = pageMetadata(
  "/",
  "Beavory | AI agents for the work your teams repeat",
  "Beavory agents answer questions, route requests, act in your systems, coordinate approvals and produce reports. See a job from start to finish.",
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

const ACTIVITY = [
  ["Request read", "Agent", "M3 5h18v14H3z M3 6l9 7 9-7"],
  ["Two payments found", "System", "M3 8h15v12H3z M3 12h15 M6 4h15v12"],
  ["Support lead approved", "Person", "M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 21v-2a5 5 0 0 1 5-5h4 M14 16l3 3 5-6"],
  ["€84 refunded", "System", "M9 4 3 10l6 6 M3 10h12a6 6 0 0 1 0 12"],
  ["Reply sent", "System", "M3 10 21 3l-7 18-3-8z M11 13 21 3"],
];

const WORK = [
  ["Answer", "Find the answer in your documents and reply in a conversation that remembers.",
    "Customer questions, staff policy questions, product search", "/docs/rag",
    "M3 4h18v13H9l-6 4z M8 9h8 M8 13h4"],
  ["Decide", "Sort each request, and hand it to a person when the agent is not sure.",
    "Inbox triage, lead routing, ticket priority", "/docs/typesafe",
    "M12 21v-5a5 5 0 0 0-5-5H4 M4 11l4-4 M4 11l4 4 M12 16V9a4 4 0 0 1 4-4h5 M17 2l4 3-4 4"],
  ["Act", "Use the systems you already run. Every input is checked before an action starts.",
    "Refunds, bookings, record updates", "/docs/agents/tools",
    "M14 2 4 14h7l-1 8 10-12h-7z"],
  ["Coordinate", "Run a process across several steps, systems and people, for as long as it takes.",
    "Invoice approval, employee onboarding, incident response", "/docs/graph",
    "M9 2h6v6H9z M2 16h6v6H2z M16 16h6v6h-6z M12 8v4 M5 16v-4h14v4"],
  ["Produce", "Work with files and run commands, in a sandbox when you need one.",
    "Reports, code changes, data clean-up", "/docs/plugins/workspace-tools",
    "M5 2h9l5 5v15H5z M14 2v6h5 M9 13h6 M9 17h4"],
];

const QUESTIONS = [
  [
    "The server goes down halfway?",
    "Work continues from the last saved step. A step that finished never runs again, so a refund is not paid twice. If a step was cut off, Beavory asks your code what happened, or stops instead of guessing.",
    "/docs/sessions/errors-and-retries",
  ],
  [
    "A decision needs a person?",
    "The agent asks and waits, for a minute or a week. The question survives a restart when you connect a database.",
    "/docs/sessions/suspend-and-resume",
  ],
  [
    "The agent is not sure?",
    "Your code sets how sure is sure enough. Everything below that goes to a person.",
    "/docs/graph/state-and-nodes#routing",
  ],
  [
    "Someone asks why?",
    "Trace every model call and every action, and see what the answer was based on.",
    "/docs/integrations/opentelemetry",
  ],
];

export default function Home() {
  return (
    <SiteShell>
      <main className="bv-homepage business">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
        <section id="overview" aria-labelledby="overview-title">
          <div className="bv-inner split">
            <div>
              <h1 id="overview-title">AI agents that finish the job.</h1>
              <p className="lead">
                Beavory runs agents that look things up, act in your systems and ask your people before it matters.
                If a server goes down, the work continues from the last saved step.
              </p>
              <div className="actions">
                <a className="primary" href="#work">See what it can do <span aria-hidden>↓</span></a>
                <Link className="secondary" href="/framework">Explore the framework</Link>
              </div>
            </div>
            <figure className="refund">
              <figcaption>
                <span>Example · Order 8841</span>
                <strong>Refund request</strong>
                <span className="resolved">✓ Complete</span>
              </figcaption>
              <ol>
                {ACTIVITY.map(([action, actor, icon]) => (
                  <li key={action}>
                    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24"><path d={icon} /></svg>
                    {action}
                    <span>{actor}</span>
                  </li>
                ))}
              </ol>
            </figure>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="bv-inner">
            <h2 id="work-title">One foundation for the work your teams repeat.</h2>
            {WORK.map(([kind, meaning, jobs, href, icon]) => (
              <Link key={kind} href={href}>
                <h3><svg aria-hidden width="24" height="24" viewBox="0 0 24 24"><path d={icon} /></svg>{kind}</h3>
                <p>{meaning}</p>
                <span>{jobs}</span>
                <span aria-hidden>→</span>
              </Link>
            ))}
            <p>Combine them in one agent, or start with one.</p>
          </div>
        </section>

        <WorkflowExplorer />

        <section id="why" aria-labelledby="why-title">
          <div className="bv-inner why-content">
            <h2 id="why-title">Built for the day something goes wrong.</h2>
            <div className="questions">
              {QUESTIONS.map(([question, answer, href]) => (
                <Link key={href} href={href}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                  <span aria-hidden>→</span>
                </Link>
              ))}
            </div>
            <ul>
              <li>Runs in your own Node.js application</li>
              <li>Saves to your PostgreSQL, MongoDB or libSQL</li>
              <li>Works with the model provider you choose</li>
              <li>Open source under Apache 2.0</li>
            </ul>
            <p>Text you send to a model provider goes to that provider.</p>
          </div>
        </section>

        <section id="start" aria-labelledby="start-title">
          <div className="bv-inner">
            <h2 id="start-title">Start with one job.</h2>
            <ol>
              <li>
                <h3>Pick work that repeats</h3>
                <p>Choose a task with clear steps and a clear end, such as refund requests.</p>
              </li>
              <li>
                <h3>Keep a person in charge</h3>
                <p>Let the agent prepare everything and your team approve the last step.</p>
              </li>
              <li>
                <h3>Widen it when you trust it</h3>
                <p>Raise the limits, then add the next job on the same foundation.</p>
              </li>
            </ol>
            <div className="actions">
              <Link className="primary" href="/docs/quick-start">Get started <span aria-hidden>→</span></Link>
              <Link className="secondary" href="/framework">Explore the framework</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </SiteShell>
  );
}
