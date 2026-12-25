---
title: Agents overview
description: "What an Agent is, a first agent with a tool, how a run works and how it ends."
---

An Agent uses a model and your tools to finish an open-ended task. You give it a goal; it decides which tools to call, reads their results, and keeps going until the model gives a final answer or a limit stops it. Each of these runs is an **execution**.

An Agent runs on its own. It needs no server, database or setup step, so you can call it from a script, a CLI command or a request handler. When you need conversations that last, storage or plugins, you add them around the same Agent.

## Quickstart

A tool is a typed function the model can call. This agent answers with a tool that looks up an order:

```ts
// agent.ts
import { Agent } from "@beavory/core";
import { defineTool } from "@beavory/core/tool";
import { OpenAIChat } from "@beavory/openai";
import { z } from "zod";

const getOrder = defineTool({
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
if (result.status !== "completed") throw new Error(result.error?.message ?? result.status);
for (const message of result.messages)
  for (const part of message.content)
    if (part.type === "text") console.log(part.text); // "Order 42 has shipped and should arrive on Friday."
```

Run it with `node --env-file=.env agent.ts` in a project set up as in [Installation](/docs/installation).

When `generate()` runs, Beavory sends the model your instructions, the question and a description of `get_order`. The model can't look the order up itself, so it answers with a request to call `get_order` with `{ "orderId": "42" }`. Beavory checks those arguments against `inputSchema`, runs `execute`, and sends the model the result. Now the model has what it needs and answers in text. A response without tool calls ends the execution, and `generate()` returns.

- `result.messages` holds the messages the execution produced: the tool call, its result and the final answer. See [Read the output](/docs/agents/messages#read-the-output).
- `result.status` says how the execution ended: `"completed"` here. See [How an execution runs](#how-an-execution-runs) for the others.
- The model sees each tool under its key in `tools` (here `get_order`), with its `description` and `inputSchema`. Arguments that don't match the schema go back to the model as an error, so it can try again. See [Tools](/docs/agents/tools).

## When to use an Agent

Use an Agent when the steps aren't known in advance: the model decides what to call and when it is done.

| You need | Use |
| --- | --- |
| One question in, one answer out: a script, a CLI command, one request in your handler | The Agent directly, as above |
| A conversation that remembers earlier messages, storage that survives a restart, plugins | The same Agent inside a [Controller with Sessions](/docs/controller) |
| Fixed steps you decide in code, such as research, then summarize, then wait for approval | A [Graph](/docs/graph) whose steps call Agents |
| One typed decision, such as a category or a yes/no | [TypeSafe](/docs/typesafe) |

## How an execution runs

An execution is a loop of **turns**. In each turn, Beavory sends the model a request with the instructions, the conversation so far and the descriptions of all tools, and the model responds. If the response asks for tools, Beavory runs them, adds their results to the conversation and starts the next turn. If it asks for none, the execution is complete.

```text
input -> turn 1: model asks for get_order -> run get_order
      -> turn 2: model answers in text    -> completed
```

The model decides how many turns it needs. A simple question takes one turn; a research task can take dozens. An execution ends in one of these ways:

| `status` | When | What you have |
| --- | --- | --- |
| `"completed"` | The model answered without asking for more tools | The answer is the last message in `messages` |
| `"stopped"` | A [limit](/docs/agents/limits#limit-how-long-a-run-can-go) was reached, by default 32 turns, 64 model requests or 128 tool calls, or a plugin stopped it | The work so far; `messages` may end without an answer |
| `"suspended"` | A tool is [waiting for a person](/docs/agents/suspend-and-resume#ask-from-a-tool) | `result.interrupt` holds the question; answer it with `agent.generate({ resume: { interrupt, value } })` |
| `"cancelled"` | Someone [cancelled](/docs/agents/cancel#cancel-an-execution) the execution | The work done before the cancel |
| `"failed"` | The model provider failed (for example a rate limit), a plugin failed, or the model sent an invalid response | `result.error` describes it |
| `"interrupted"` | The execution stopped while a tool was running, and whether the tool's action happened is unknown | `result.error` describes it; [recover](/docs/agents/recovery) the execution |

`generate()` returns in all of these cases, including provider failures, so always check `result.status` before you use the answer. It throws only when nothing ran or the outcome couldn't be recorded: an invalid option, a `signal` that was already aborted, or Beavory unable to start or record the execution (for example `StorageUnavailable`). [Handle a failed execution](/docs/agents/errors-and-retries#handle-a-failed-execution) shows how to handle both.

A tool that throws does not fail the execution. The model receives the error message as the tool's result and can try something else or explain the problem to the user; see [Handle errors](/docs/agents/tools/errors#handle-errors).

Each `generate()` or `stream()` call starts a new conversation. The model doesn't see earlier calls unless you pass their messages in, or use a [Session](/docs/sessions), which keeps the history for you. See [Continue a conversation](/docs/agents/messages#continue-a-conversation).

## Get the answer: generate or stream

`generate()` waits for the execution to end and returns the result. `stream()` runs the same execution and gives you its events while it happens:

```ts
import { text } from "@beavory/core";

// Wait for the result:
const result = await support.generate("Where is order 42?");
if (result.status !== "completed") console.error(result.status, result.error?.message);

// Or show the answer as it is written:
for await (const event of support.stream("Where is order 42?")) {
  if (event.type === text.delta) process.stdout.write(event.payload.delta);
}
```

| | `generate()` | `stream()` |
| --- | --- | --- |
| Returns | A promise of the result | An async iterable of events, right away |
| You see | The end result: `status`, `messages`, `usage` | Text as it is written, tool calls and progress, then `stream.end` with the same result |
| Use it for | Scripts, jobs, API handlers that answer once | Terminals and UIs where a person watches, or code that reacts to a step |

Both start the execution immediately and accept the same options. `generate()` is a stream that Beavory reads for you. See [Streaming](/docs/agents/streaming) for the events and their order.

## In this section

| Page | What it covers |
| --- | --- |
| [Instructions](/docs/agents/instructions) | Tell the Agent who it is and how to use its tools, as one text or as ordered sections. |
| [Models](/docs/agents/models) | Choose the Agent's model, and use another model or other options for one call. |
| [Results and messages](/docs/agents/messages) | Read the answer, usage and status of a run, and pass earlier messages to continue a conversation. |
| [Tools](/docs/agents/tools) | Give the Agent functions to call: schemas, errors, parallel calls, progress and hooks. |
| [Streaming](/docs/agents/streaming) | Show text, tool calls and progress while the Agent works, from events or from snapshots. |
| [Structured output](/docs/agents/structured-output) | Get a typed, validated JSON answer by passing a Zod schema to one call. |
| [Suspend and resume](/docs/agents/suspend-and-resume) | Pause a run to ask a person, then continue it with the answer. |
| [Signals](/docs/agents/signals) | Give a running Agent new information without starting over. |
| [Limits](/docs/agents/limits) | Cap the turns, model requests and tool calls of a run, and handle a run that was stopped. |
| [Cancel a run](/docs/agents/cancel) | Stop a run from a button, a timeout or a closed request, and what happens to a tool that is running. |
| [Errors and retries](/docs/agents/errors-and-retries) | Know what a failed run returns, and continue it from where it failed. |
| [Recover after a crash](/docs/agents/recovery) | Continue a run that was cut off when your process stopped. |
| [Request data](/docs/agents/request-context) | Pass the user, plan or tenant of a request to tools and plugins, without showing it to the model. |
| [Scripts and request handlers](/docs/agents/scripts-and-handlers) | Create one Agent and use it for every request of your own server. |

## Expand your Agent

| Goal | Start here |
| --- | --- |
| Give the Agent functions to call | [Tools](/docs/agents/tools) |
| Check the per-request `context` your hooks read | [Pass request data to hooks](/docs/plugins/plugins-and-hooks/prompts-and-input#pass-request-data-to-hooks) (`contextSchema`) |
| Show text and tool progress as they happen | [Streaming](/docs/agents/streaming) |
| Get the answer as typed, validated JSON | [Structured output](/docs/agents/structured-output) |
| Keep a conversation across messages and restarts | [Sessions](/docs/sessions) |
| Pause for a person's approval, then continue | [Ask the user before continuing](/docs/agents/suspend-and-resume#ask-from-a-tool) |
| Cap a run, stop it or send it new information | [Limits](/docs/agents/limits), [Cancel a run](/docs/agents/cancel), [Signals](/docs/agents/signals) |
| Validate what a tool returns | [Check results with an output schema](/docs/agents/tools/input-and-results#check-results-with-an-output-schema) |
| Give the Agent many tools without filling its context | [Code Mode](/docs/plugins/code-mode) |
| Let the Agent read and edit files or run commands | [Workspace tools](/docs/plugins/workspace-tools) and [Sandbox](/docs/plugins/sandbox) |
| Log, trace, approve or block actions with hooks | [Plugins and hooks](/docs/plugins/plugins-and-hooks) |
| Search your documents | [RAG](/docs/rag) |
| Get a typed decision back, such as a category or a route | [TypeSafe](/docs/typesafe) |
| Run several steps and Agents in a fixed order | [Graphs](/docs/graph) |
| Serve the Agent over HTTP | [Server](/docs/server) |
| Test an Agent without a real model | [Reference: Testing](/docs/reference/testing) |

Every option and method is in the [Agent reference](/docs/reference/agent).
