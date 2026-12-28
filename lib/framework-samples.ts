// (docs)/agents/index.md and quick-start.md. Assumes the two OpenAI environment variables.
export const agent = `import { Agent } from "@beavory/core";
import { OpenAIChat } from "@beavory/openai";

const agent = new Agent({
  id: "support",
  model: new OpenAIChat({
    apiKey: process.env.OPENAI_API_KEY!,
    model: process.env.OPENAI_MODEL!,
  }),
  instructions: "Draft short replies.",
});

const result = await agent.generate(
  "Thank Sam for the report."
);
console.log(result.error ?? result.text);`;

// (docs)/agents/index.md and graph/state-and-nodes.md. Assumes agent from above.
export const script = `// Reuse the support agent from agent.ts.
async function draft(question: string, signal?: AbortSignal) {
  const result = await agent.generate(question, { signal });
  if (result.status !== "completed") {
    throw new Error(result.error?.message ?? result.status);
  }
  return result.text;
}

console.log(await draft("Can I change my order?"));`;

// (docs)/storage.md and sessions/index.md. Assumes agent from above.
export const conversation = `import { Controller } from "@beavory/core";
import { LibsqlStoragePlugin } from "@beavory/libsql";
import Database from "libsql";

// Same agent, now with a database.
const database = new Database("./state.db");
const controller = new Controller({
  id: "support-app", agent,
  plugins: [new LibsqlStoragePlugin({ database })],
});
await controller.initialize();
const session = await controller.createSession({
  threadId: "ticket-42", scope: { userId: "sam" },
});
// Subscribe here to read the reply.
await session.followUp("Can I change my order?");
// Dispose the controller and close the database at shutdown.`;

// (docs)/graph/state-and-nodes.md. Assumes draft above and your saveDraft(text: string): Promise<void>.
export const graph = `import { END, Graph, last } from "@beavory/graph";
import { z } from "zod";

// Reuse draft from the script and your own saveDraft.
const reply = new Graph({
  id: "reply",
  state: {
    question: last(z.string()),
    text: last(z.string().optional()),
  },
})
  .node("write", async (s, ctx) => ({
    text: await draft(s.question, ctx.signal),
  }))
  .node("save", async s => { await saveDraft(s.text!); })
  .start("write")
  .edge("write", "save")
  .edge("save", END);`;

// (docs)/server/index.md, server/standalone.md, graph/server-and-cli.md and graph/storage.md.
// Assumes the controller and reply definitions above, without their example calls.
export const server = `import { MemoryGraphStore } from "@beavory/graph";
import { Beavory } from "@beavory/server";

// Reuse the controller and graph. The server starts the Controller.
const api = new Beavory({
  controllers: [controller],
  graphs: [{ graph: reply, store: new MemoryGraphStore() }],
});

const server = await api.listen();
console.log(server.url);
// Await server.shutdown() when your app exits.`;

// (docs)/sessions/suspend-and-resume.md and sessions/index.md. Assumes an initialized
// persistent controller with refund_order (boolean response), savedSessionId and userId
// strings, and your askManager(question: string): Promise<boolean> for an authorized reviewer.
export const approval = `// refund_order called context.suspend({ question }).
// Restore with the same database, agent ID and connectionId.
const session = await controller.getSession(savedSessionId, {
  scope: { userId },
});
if (!session) throw new Error("Session not found");

const interrupt = session.state.get().interrupt;
if (interrupt?.definitionId !== "refund_order" ||
    !interrupt.payload?.question) {
  throw new Error("No refund awaiting approval");
}

// Your UI asks the manager about this exact request.
const approved = await askManager(interrupt.payload.question);
await session.resume({ interrupt, value: approved });`;

// (docs)/agents/tools.md, recovery. Assumes createTool from @beavory/core/tool,
// z from zod and your payments service. charge({ amountCents: number, idempotencyKey: string })
// resolves to { id: string }. findCharge(key: string) resolves to that charge,
// null for confirmed absence or undefined if the outcome cannot be established.
export const payment = `// Imports and your payments service omitted.
const chargeOrder = createTool({
  name: "charge_order", description: "Charge an order.",
  inputSchema: z.object({ amountCents: z.number().int() }),
  recovery: {
    idempotencyKey: (_input, { id }) => id,
    reconcile: async ({ key }) => {
      const charge = await payments.findCharge(key);
      if (charge === undefined) return { status: "unknown" };
      if (charge === null) return { status: "safeToRetry" };
      return { status: "completed", output: charge.id };
    },
  },
  execute: async ({ amountCents }, ctx) => {
    const charge = await payments.charge({
      amountCents, idempotencyKey: ctx.toolExecutionId,
    });
    return charge.id;
  },
});`;

// plugins/workspace-tools/index.md. Assumes an unregistered agent and a unique
// userId string from your authentication layer.
export const sandbox = `import { Controller } from "@beavory/core";
import { DockerSandbox } from "@beavory/sandbox";
import { WorkspacePlugin } from "@beavory/workspace";

// Use your agent and the signed-in user's ID.
const workspace = new WorkspacePlugin({
  sandbox: ({ scope }) =>
    new DockerSandbox({ name: String(scope.userId) }),
});
const controller = new Controller({
  id: "workspace", agent, plugins: [workspace],
});
await controller.initialize();
const session = await controller.createSession({
  scope: { userId },
});`;

// plugins/code-mode/index.md and suspend-and-resume.md. Assumes CodeModePlugin from
// @beavory/code-mode and the listEvents and sendEmail tools from the quickstart.
export const codeMode = `// Controller plugin. Imports and other tools omitted.
new CodeModePlugin({
  tools: { calendar: [listEvents], mail: [sendEmail] },
  requireApproval: ["mail.sendEmail"],
})`;

// plugins/code-mode/index.md and scripts.md. Async function body supplied to codemode.
// Assumes the quickstart namespaces and tool signatures, already discovered by the model.
export const modelScript = `// After tool discovery, inside the async script.
const events = await calendar.listEvents({ date: "2026-12-18" });
const morning = events.filter(e => e.start < "12:00");
return await mail.sendEmail({
  to: "ana@example.com", subject: "Morning",
  body: morning.map(e => e.title).join(", "),
});`;

// plugins/code-mode/index.md. JSON response with the quickstart sendEmail result and no logs.
export const mailResult = `{"result":{"sent":true},"logs":[]}`;
