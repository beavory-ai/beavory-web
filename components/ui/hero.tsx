import { highlight } from "fumadocs-core/highlight";
import Link from "next/link";
import CopyExample from "./copy-example";

const EXAMPLE = `import { Agent } from "@beavory/core";
import { createTool } from "@beavory/core/tool";
import { OpenAIChat } from "@beavory/openai";
import { z } from "zod";

const getOrder = createTool({
  name: "get_order",
  description: "Look up an order by its number.",
  inputSchema: z.object({ orderId: z.string() }),
  execute: ({ orderId }) => ({ orderId, status: "shipped" }),
});

const support = new Agent({
  id: "support",
  model: new OpenAIChat({
    apiKey: process.env.OPENAI_API_KEY!,
    model: process.env.OPENAI_MODEL!,
  }),
  instructions: "Use get_order to check orders.",
  tools: { get_order: getOrder },
});

const result = await support.generate("Where is order 42?");
if (result.status !== "completed") {
  throw new Error(result.error?.message ?? result.status);
}
for (const message of result.messages) {
  for (const part of message.content) {
    if (part.type === "text") console.log(part.text);
  }
}`;

export default async function Hero() {
  const example = await highlight(EXAMPLE, {
    lang: "ts",
    components: {
      pre: ({ children }) => <pre tabIndex={0} aria-label="TypeScript example">{children}</pre>,
    },
  });

  return (
    <section id="overview" aria-labelledby="overview-title">
      <div className="bv-inner">
        <div className="split">
          <div>
            <h1 id="overview-title">Small core. Modular agents.</h1>
            <p className="lead">
              Build AI agents in Node.js with Beavory. Connect a model to your
              functions, then add plugins for storage, logging or workspace access.
            </p>
            <div className="actions">
              <Link className="primary" href="/docs/quick-start">Get started <span aria-hidden>→</span></Link>
              <Link className="secondary" href="/plugins">View plugins</Link>
            </div>
            <nav className="topics" aria-label="On this page">
              <a href="#build">What you can build</a>
              <a href="#architecture">Architecture</a>
              <a href="#observability">Observability</a>
              <a href="#plugins">Plugins</a>
              <a href="#resources">Resources</a>
            </nav>
          </div>
          <div className="example">
            <div className="example-title">
              <span><b>TS</b> agent.ts</span>
              <CopyExample code={EXAMPLE} />
            </div>
            {example}
            <Link href="/docs/installation">Install packages and set up your API key <span aria-hidden>→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
