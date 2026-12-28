import Link from "next/link";
import { Footer } from "@/components/ui/sections";
import SiteShell from "@/components/ui/site-shell";
import WorkflowExplorer from "@/components/ui/workflow-explorer";
import { pageMetadata, SITE_URL } from "@/lib/metadata";
import "@/components/ui/home.css";

export const metadata = pageMetadata(
  "/",
  "Beavory | AI agents for your company’s own systems",
  "Run AI agents in your own infrastructure. Your rules decide what they may do, your people approve what matters, and your team can trace every step.",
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
  ["Over €50, needs approval", "Your rule", "M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5z M12 8v5 M12 16v.01"],
  ["Support lead approved", "Person", "M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 21v-2a5 5 0 0 1 5-5h4 M14 16l3 3 5-6"],
  ["€84 refunded, reply sent", "System", "M9 4 3 10l6 6 M3 10h12a6 6 0 0 1 0 12"],
];

const WORK = [
  ["Customer support", "Answers from your own help documents, and settles requests within the limits you set.",
    "Refunds, order questions, ticket routing", "/docs/agents/tools",
    "M3 4h18v13H9l-6 4z M8 9h8 M8 13h4"],
  ["Finance", "Reads each document, checks it against your records and asks a manager before it books.",
    "Invoice approval, expense checks, payment matching", "/docs/graph",
    "M5 2h9l5 5v15H5z M14 2v6h5 M9 13h6 M9 17h4"],
  ["Operations", "Runs a process across several systems and people, for as long as it takes.",
    "Supplier changes, incident response, bookings", "/docs/graph/state-and-nodes",
    "M9 2h6v6H9z M2 16h6v6H2z M16 16h6v6h-6z M12 8v4 M5 16v-4h14v4"],
  ["People", "Finds the answer in your policies, and passes on what a person should handle.",
    "Policy questions, onboarding, leave requests", "/docs/rag",
    "M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2 M16 3a4 4 0 0 1 0 8 M19 14a5 5 0 0 1 3 5v2"],
  ["Engineering", "Works with files and runs commands in a sandbox, away from your servers’ own files.",
    "Reports, code checks, data clean-up", "/docs/plugins/workspace-tools",
    "M3 4h18v16H3z M7 9l3 3-3 3 M13 15h4"],
];

const QUESTIONS = [
  [
    "Where does our data live?",
    "In your own PostgreSQL, MongoDB or libSQL database. Agents run in your own Node.js servers.",
    "/docs/storage",
  ],
  [
    "Who can reach what?",
    "People sign in through the provider you already use. Each person’s conversations are kept apart.",
    "/docs/server/auth",
  ],
  [
    "Who approves an action?",
    "You choose which actions wait for a person. The agent waits for a minute or a week, and a saved question survives a restart.",
    "/docs/sessions/suspend-and-resume",
  ],
  [
    "What if a server goes down?",
    "Work continues from the last saved step. If an action was cut off, Beavory asks your code what happened instead of guessing.",
    "/docs/sessions/errors-and-retries",
  ],
  [
    "Can we see why it did that?",
    "Trace every model call and every action with OpenTelemetry, in the monitoring tool you already have.",
    "/docs/integrations/opentelemetry",
  ],
  [
    "Is it safe to let it run code?",
    "Commands can run in a Docker sandbox for each person, with limits on memory and the sites it can reach.",
    "/docs/plugins/sandbox",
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
              <h1 id="overview-title">Put AI agents to work under your rules.</h1>
              <p className="lead">
                Beavory runs agents inside your own infrastructure. They handle a request from start to finish,
                stop where your people must approve, and let your team trace every step.
              </p>
              <div className="actions">
                <a className="primary" href="#work">See it by team <span aria-hidden>↓</span></a>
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
            <h2 id="work-title">One foundation for every team.</h2>
            {WORK.map(([kind, meaning, jobs, href, icon]) => (
              <Link key={kind} href={href}>
                <h3><svg aria-hidden width="24" height="24" viewBox="0 0 24 24"><path d={icon} /></svg>{kind}</h3>
                <p>{meaning}</p>
                <span>{jobs}</span>
                <span aria-hidden>→</span>
              </Link>
            ))}
            <p>Each team gets its own agents and limits. Your engineers build them all on the same framework.</p>
          </div>
        </section>

        <WorkflowExplorer />

        <section id="why" aria-labelledby="why-title">
          <div className="bv-inner why-content">
            <h2 id="why-title">Ready for the questions your security team will ask.</h2>
            <div className="questions">
              {QUESTIONS.map(([question, answer, href]) => (
                <Link key={href} href={href}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                  <span aria-hidden>→</span>
                </Link>
              ))}
            </div>
            <p>
              Open source under Apache 2.0, with the model provider you choose. Text you send to a model provider goes to that provider.
            </p>
          </div>
        </section>

        <section id="start" aria-labelledby="start-title">
          <div className="bv-inner">
            <h2 id="start-title">Start with one process.</h2>
            <ol>
              <li>
                <h3>Run a pilot</h3>
                <p>Choose one process with clear steps and a clear end, such as refund requests.</p>
              </li>
              <li>
                <h3>Review it with your teams</h3>
                <p>Let the agent prepare everything while people approve. Check the traces with security and operations.</p>
              </li>
              <li>
                <h3>Roll it out</h3>
                <p>Raise the limits as trust grows, then bring the next team onto the same foundation.</p>
              </li>
            </ol>
            <p>Beavory is at version 0.x, so its API can still change between releases.</p>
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
