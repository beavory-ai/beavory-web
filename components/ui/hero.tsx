import { highlight } from "fumadocs-core/highlight";
import Link from "next/link";
import { agent } from "@/lib/framework-samples";
import CopyExample from "./copy-example";

export async function Example({ code, title, lang = "ts" }: {
  code: string;
  title: string;
  lang?: "ts" | "js";
}) {
  const example = await highlight(code, {
    lang,
    components: {
      pre: ({ children }) => <pre tabIndex={0} aria-label={title}>{children}</pre>,
    },
  });

  return (
    <div className="example">
      <div className="example-title">
        <span><b>{lang === "ts" ? "TS" : "JS"}</b> {title}</span>
        <CopyExample code={code} />
      </div>
      {example}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="overview" aria-labelledby="overview-title">
      <div className="bv-inner split">
        <div>
          <h1 id="overview-title">TypeScript agents that can resume.</h1>
          <p className="lead">
            Start with one call in Node.js. Add storage to keep a refund
            approval open across restarts. If a payment is interrupted, your
            code decides whether it’s safe to retry.
          </p>
          <div className="actions">
            <Link className="primary" href="/docs/quick-start">Get started <span aria-hidden>→</span></Link>
            <a className="secondary" href="#cases">See the hard cases ↓</a>
          </div>
          <nav className="topics" aria-label="On this page">
            <a href="#build">Setup</a>
            <a href="#code-mode">Code Mode</a>
            <a href="#architecture">Architecture</a>
            <a href="#observability">Tracing</a>
            <a href="#plugins">Plugins</a>
          </nav>
        </div>
        <div className="source-panel">
          <Example code={agent} title="agent.ts" />
          <Link href="/docs/installation">Install packages and set up your API key →</Link>
        </div>
      </div>
    </section>
  );
}
