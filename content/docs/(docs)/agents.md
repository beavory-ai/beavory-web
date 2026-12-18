---
title: Agents
description: What an Agent is, a complete agent with a tool, when to use an Agent instead of a Session or a Graph, and where to go next.
---

An Agent uses a model and your tools to finish an open-ended task. You give it a goal; it decides which tools to call, reads their results, and keeps going until the model gives a final answer or a limit stops it. Each of these runs is an **execution**.

An Agent runs on its own. It needs no server, database or setup step, so you can call it from a script, a CLI command or a request handler. When you need conversations that last, storage or plugins, you add them around the same Agent.

## Quickstart

A tool is a typed function the model can call. This agent answers with a tool that looks up an order:

```ts
// agent.ts
import { Agent } from "@tessar/core";
import { createTool } from "@tessar/core/tool";
import { OpenAIChat } from "@tessar/openai";
import { z } from "zod";

const getOrder = createTool({
  name: "get_order",
  description: "Look up an order by its number.",
  inputSchema: z.object({ orderId: z.string() }),
  execute: ({ orderId }) => ({ orderId, status: "shipped", eta: "Friday" }),
});

export const support = new Agent({
  id: "support",
  model: new OpenAIChat({ apiKey: process.env.OPENAI_API_KEY!, model: process.env.OPENAI_MODEL! }),
  instructions: "You answer questions about orders. Use get_order to check an order.",
  tools: { get_order: getOrder },
});

const result = await support.generate("Where is order 42?");
console.log(result.status); // "completed"
for (const message of result.output)
  for (const part of message.content)
    if (part.type === "text") console.log(part.text); // "Order 42 has shipped and should arrive on Friday."
```

Run it with `node --env-file=.env agent.ts` in a project set up as in [Installation](/docs/installation).

- `result.output` holds the messages the execution produced: the tool call, its result and the final answer.
- `result.status` is `"completed"`, `"stopped"` when a [limit](/docs/executions#limit-how-long-a-run-can-go) ended it, or `"suspended"` when a tool is [waiting for a person](/docs/tools#ask-the-user-before-continuing). A failed execution throws.
- The model sees each tool under its key in `tools` (here `get_order`), with its `description` and `inputSchema`. Arguments that don't match the schema go back to the model as an error, so it can try again. See [Tools](/docs/tools).

## When to use an Agent

Use an Agent when the steps aren't known in advance: the model decides what to call and when it is done.

| You need | Use |
| --- | --- |
| One question in, one answer out: a script, a CLI command, one request in your handler | The Agent directly, as above |
| A conversation that remembers earlier messages, storage that survives a restart, plugins | The same Agent inside a [Controller with Sessions](/docs/controller) |
| Fixed steps you decide in code, such as research, then summarize, then wait for approval | A [Graph](/docs/graph) whose steps call Agents |

## Use your Agent

Call `generate()` to wait for the whole answer, or `stream()` to show it as it arrives:

```ts
import { text } from "@tessar/core";

for await (const event of support.stream("Where is order 42?")) {
  if (event.type === text.delta) process.stdout.write(event.payload.delta);
}
```

Both run the same execution. `stream()` yields events for text, tool calls and the end of the run; see [Streaming](/docs/streaming).

## Expand your Agent

| Goal | Start here |
| --- | --- |
| Give the Agent functions to call | [Tools](/docs/tools) |
| Show text and tool progress as they happen | [Streaming](/docs/streaming) |
| Keep a conversation across messages and restarts | [Sessions and threads](/docs/sessions-and-threads) |
| Pause for a person's approval, then continue | [Tools: ask the user before continuing](/docs/tools#ask-the-user-before-continuing) |
| Write instructions, set limits, cancel a run or send it new information | [Control executions](/docs/executions) |
| Validate what a tool returns | [Tools: return a result](/docs/tools#return-a-result) |
| Give the Agent many tools without filling its context | [Code Mode](/docs/plugins/code-mode) |
| Let the Agent read and edit files or run commands | [Workspace tools](/docs/plugins/workspace-tools) and [Sandbox](/docs/plugins/sandbox) |
| Log, trace, approve or block actions with hooks | [Plugins and hooks](/docs/plugins/plugins-and-hooks) |
| Search your documents | [RAG](/docs/rag) |
| Get a typed decision back, such as a category or a route | [TypeSafe](/docs/typesafe) |
| Run several steps and Agents in a fixed order | [Graphs](/docs/graph) |
| Serve the Agent over HTTP | [Server](/docs/server) |
| Test an Agent without a real model | [Reference: Testing](/docs/reference/testing) |

Every option and method is in the [Agent reference](/docs/reference/agent).
