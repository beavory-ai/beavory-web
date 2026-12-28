---
title: Packages
description: Every published Beavory package, what it provides, and its entry points.
---

Install only what your application uses. Core stays minimal; everything else is a package or plugin. Each package has its own version.

## Core and runtime

| Package | Provides | Entries |
| --- | --- | --- |
| `@beavory/core` | Agents, Controllers, Sessions, messages, tools, hooks, state, checkpoints and in-memory storage. | `.`, `./tool`, `./plugin` (Node plugin discovery and npm management), `./testing`, `./testing/storage-conformance` |
| `@beavory/server` | Runtime registration, HTTP and SSE APIs, and application adapters. See [HTTP API](/docs/reference/http-api). | `.`, `./fastify`, `./express`, `./hono` |
| `@beavory/client` | Typed HTTP and SSE client for browsers and Node.js. See [Call a server from a client](/docs/client). | `.` |
| `@beavory/cli` | `beavory new`, `beavory generate` and `beavory graph`. See [Scaffold a project with the CLI](/docs/cli). | binary |

## Models and tools

| Package | Provides | Entries |
| --- | --- | --- |
| `@beavory/openai` | OpenAI Responses, Chat Completions and embedding models. | `.` |
| `@beavory/rag` | Document reading and structure-aware chunking. See [Retrieve with RAG](/docs/rag) and the [RAG reference](/docs/reference/rag). | `.` |
| `@beavory/graph` | Graph workflows: typed state, conditional and parallel steps, node-level suspend and resume, and stored runs. See [Build workflows with graphs](/docs/graph). | `.`, `./testing` (store conformance suite) |
| `@beavory/typesafe` | Typed inference with retries, cancellation and optional record persistence. See [Make decisions with TypeSafe](/docs/typesafe) and the [TypeSafe reference](/docs/reference/typesafe). | `.` |
| `@beavory/workspace` | Local file and shell tools. See [Give an agent workspace tools](/docs/plugins/workspace-tools). | `.` |
| `@beavory/code-mode` | Code Mode: the model writes one script that calls many tools, and finds them with `codemode.search` and `codemode.describe`. See [Code Mode](/docs/plugins/code-mode). | `.` |
| `@beavory/sandbox` | The `Sandbox` interface, `LocalSandbox` and `DockerSandbox` for Workspace commands and Code Mode scripts, and `DockerSandboxProvider` for one sandbox per user. See [Sandbox](/docs/plugins/sandbox). | `.`, `./testing` (sandbox conformance suite) |

## Plugins and observability

| Package | Provides | Entries |
| --- | --- | --- |
| `@beavory/logger` | Structured logging with console and file transports. | `.` |
| `@beavory/opentelemetry` | OpenTelemetry tracing with OTLP, Langfuse and Laminar adapters. See [Trace executions with OpenTelemetry](/docs/integrations/opentelemetry). | `.` |

## Storage

Pass your own connection to a backend. See [Persist conversations](/docs/integrations/storage).

| Package | Backend | Entries |
| --- | --- | --- |
| `@beavory/libsql` | libSQL | `.`, `./vector`, `./graph` |
| `@beavory/postgresql` | PostgreSQL | `.`, `./vector`, `./graph` |
| `@beavory/mongodb` | MongoDB | `.`, `./vector`, `./graph` |

The `./vector` entry adds vector and BM25 search. The `./graph` entry adds a graph run store for `@beavory/graph`; see [Store runs](/docs/graph/storage#use-a-graph-store).

## Authentication

Each provider plugs into the server `auth` option. See [Authenticate server requests](/docs/server/auth).

| Package | Provider |
| --- | --- |
| `@beavory/auth-api-key` | API keys |
| `@beavory/auth-jwt` | JSON Web Tokens |
| `@beavory/auth-clerk` | Clerk |
| `@beavory/auth-better-auth` | better-auth |
| `@beavory/auth-google` | Google |
