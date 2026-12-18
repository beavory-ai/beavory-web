---
title: Introduction
description: What Tessar is, a first agent in a few lines, and where to go next for each thing you want to build.
---

Tessar is a TypeScript SDK for building agents: command-line agents, and agents that run inside your own application. The core is small. It runs the agent loop (call the model, run the tools it asks for, feed the results back) and handles messages, hooks, state and checkpoints. Everything else, such as storage, tracing and workspace tools, is a separate package or plugin that you add when you need it.

Tessar is an early 0.x SDK, so APIs can change between releases.

## A first agent

```ts
import { Agent } from "@tessar/core";
import { OpenAIChat } from "@tessar/openai";

const agent = new Agent({
  id: "assistant",
  model: new OpenAIChat({
    apiKey: process.env.OPENAI_API_KEY!,
    model: process.env.OPENAI_MODEL!,
  }),
  instructions: "Answer in one sentence.",
});

const result = await agent.generate("What does an agent loop do?");
console.log(result.status); // "completed"
```

The [quick start](/docs/quick-start) turns this into a runnable project with a tool.

## How the pieces fit

Start with the smallest piece and add the next one only when you need it:

- An **Agent** holds a model, instructions and tools, and runs on its own. It is enough for a script or a single request.
- A **Controller** wraps one Agent and adds plugins and storage.
- A **Session**, created by a Controller, is a conversation that continues: it keeps history in a **Thread** and queues follow-up messages.
- A **Graph** wires Agents and plain TypeScript steps into a workflow with typed state.

[Agents](/docs/agents#choose-agent-controller-and-session-or-graph) explains when to move from one to the next.

## Where to go next

| Goal | Start here |
| --- | --- |
| Set up a project by hand | [Installation](/docs/installation) |
| Run your first agent with a tool | [Quick start](/docs/quick-start) |
| Generate a project and files | [CLI](/docs/cli) |
| Configure an Agent: instructions, limits, models | [Agents](/docs/agents) |
| Give the model functions to call | [Tools](/docs/tools) |
| Show output as it arrives | [Streaming](/docs/streaming) |
| Add plugins and storage to an Agent | [Controller](/docs/controller) |
| Hold a conversation that continues | [Sessions and threads](/docs/sessions-and-threads) |
| Pause for a person and resume later | [State and checkpoints](/docs/state-and-checkpoints) |
| Run a multi-step workflow | [Graphs](/docs/graph) |
| Search your documents | [RAG](/docs/rag) |
| Classify or route with typed answers | [TypeSafe](/docs/typesafe) |
| Serve agents over HTTP | [Server](/docs/server) |
| Call a server from a browser or Node.js | [Client](/docs/client) |
| Write a plugin or hook | [Plugins and hooks](/docs/plugins/plugins-and-hooks) |
| Let an agent read, edit and run commands in a project | [Workspace tools](/docs/plugins/workspace-tools) |
| Let the model call many tools from one script | [Code Mode](/docs/plugins/code-mode) |
| Run commands in a process or container sandbox | [Sandbox](/docs/plugins/sandbox) |
| Log events | [Logger](/docs/plugins/logger) |
| Use OpenAI models | [OpenAI](/docs/integrations/openai) |
| Keep conversations in a database | [Storage](/docs/integrations/storage) |
| Trace runs | [OpenTelemetry](/docs/integrations/opentelemetry) |
| Look up a class, option or event | [Reference: Agent](/docs/reference/agent), [Events and hooks](/docs/reference/events-and-hooks) |
| See every package | [Reference: Packages](/docs/reference/packages) |
