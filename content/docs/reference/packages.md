---
title: Packages
description: Every published Tessar package, what it provides, and its entry points.
---

Install only what your application uses. Core stays minimal; everything else is a package or plugin. Each package has its own version.

## Core and runtime

| Package | Provides | Entries |
| --- | --- | --- |
| `@tessar/core` | Agents, Controllers, Sessions, messages, tools, hooks, state, checkpoints and in-memory storage. | `.`, `./tool`, `./plugin` (Node plugin discovery and npm management), `./testing`, `./testing/storage-conformance` |
| `@tessar/server` | Runtime registration, HTTP and SSE APIs, and application adapters. See [HTTP API](/docs/reference/http-api). | `.`, `./fastify`, `./express`, `./hono` |
| `@tessar/client` | Typed HTTP and SSE client for browsers and Node.js. See [Call a server from a client](/docs/client). | `.` |
| `@tessar/cli` | `tessar new`, `tessar generate` and `tessar graph`. See [Scaffold a project with the CLI](/docs/cli). | binary |

## Models and tools

| Package | Provides | Entries |
| --- | --- | --- |
| `@tessar/openai` | OpenAI Responses, Chat Completions and embedding models. | `.` |
| `@tessar/rag` | Document reading and structure-aware chunking. See [Retrieve with RAG](/docs/rag) and the [RAG reference](/docs/reference/rag). | `.` |
| `@tessar/graph` | Graph workflows: typed state, conditional and parallel steps, node-level suspend and resume, and stored runs. See [Build workflows with graphs](/docs/graph). | `.`, `./testing` (store conformance suite) |
| `@tessar/typesafe` | Typed inference with retries, cancellation and optional record persistence. See [Make decisions with TypeSafe](/docs/typesafe) and the [TypeSafe reference](/docs/reference/typesafe). | `.` |
| `@tessar/workspace` | Local file and shell tools. See [Give an agent workspace tools](/docs/plugins/workspace-tools). | `.` |
| `@tessar/code-mode` | Code Mode: the model writes one script that calls many tools, and finds them with `codemode.search` and `codemode.describe`. See [Code Mode](/docs/plugins/code-mode). | `.` |
| `@tessar/sandbox` | The `Sandbox` interface, `LocalSandbox` and `DockerSandbox` for Workspace commands and Code Mode scripts. See [Sandbox](/docs/plugins/sandbox). | `.`, `./testing` (sandbox conformance suite) |

## Plugins and observability

| Package | Provides | Entries |
| --- | --- | --- |
| `@tessar/logger` | Structured logging with console and file transports. | `.` |
| `@tessar/opentelemetry` | OpenTelemetry tracing with OTLP, Langfuse and Laminar adapters. See [Trace executions with OpenTelemetry](/docs/integrations/opentelemetry). | `.` |

## Storage

Pass your own connection to a backend. See [Persist conversations](/docs/integrations/storage).

| Package | Backend | Entries |
| --- | --- | --- |
| `@tessar/libsql` | libSQL | `.`, `./vector`, `./graph` |
| `@tessar/postgresql` | PostgreSQL | `.`, `./vector`, `./graph` |
| `@tessar/mongodb` | MongoDB | `.`, `./vector`, `./graph` |

The `./vector` entry adds vector and BM25 search. The `./graph` entry adds a graph run store for `@tessar/graph`; see [Store runs](/docs/graph#store-runs).

## Authentication

Each provider plugs into the server `auth` option. See [Authenticate server requests](/docs/server/auth).

| Package | Provider |
| --- | --- |
| `@tessar/auth-api-key` | API keys |
| `@tessar/auth-jwt` | JSON Web Tokens |
| `@tessar/auth-clerk` | Clerk |
| `@tessar/auth-better-auth` | better-auth |
| `@tessar/auth-google` | Google |
