---
title: Packages
description: Every published Tessar package, what it provides, and its entry points.
---

Install only what your application uses. Core stays minimal; everything else is a package or plugin. Each package has its own version.

## Core and runtime

| Package | Provides | Entries |
| --- | --- | --- |
| `@tessar/core` | Agents, Controllers, Sessions, messages, tools, hooks, state, checkpoints and in-memory storage. | `.`, `./tool`, `./plugin` (Node plugin discovery and npm management), `./testing`, `./testing/storage-conformance` |
| `@tessar/server` | Runtime registration, HTTP and SSE APIs, and application adapters. See [HTTP API](/docs/reference/http-api). | `.`, `./self-host`, `./fastify`, `./express`, `./hono` |
| `@tessar/client` | Typed HTTP and SSE client for browsers and Node.js. See [Call a server from a client](/docs/guides/client). | `.` |
| `@tessar/cli` | `tessar new`, `tessar generate` and `tessar dev`. See [Scaffold a project with the CLI](/docs/guides/cli). | binary |

## Models and tools

| Package | Provides | Entries |
| --- | --- | --- |
| `@tessar/openai` | OpenAI Responses, Chat Completions and embedding models. | `.` |
| `@tessar/rag` | Document reading and structure-aware chunking. See [Retrieve with RAG](/docs/guides/rag). | `.` |
| `@tessar/typesafe` | Typed inference with retries, cancellation and optional record persistence. See [Make decisions with TypeSafe](/docs/guides/typesafe). | `.` |
| `@tessar/workspace` | Local file and shell tools. See [Give an agent workspace tools](/docs/guides/workspace-tools). | `.` |

## Plugins and observability

| Package | Provides | Entries |
| --- | --- | --- |
| `@tessar/logger` | Structured logging with console and file transports. | `.` |
| `@tessar/opentelemetry` | OpenTelemetry tracing with OTLP, Langfuse and Laminar adapters. See [Trace executions with OpenTelemetry](/docs/guides/opentelemetry). | `.` |

## Storage

Pass your own connection to a backend. See [Persist conversations](/docs/guides/storage).

| Package | Backend | Entries |
| --- | --- | --- |
| `@tessar/libsql` | libSQL | `.`, `./vector` |
| `@tessar/postgresql` | PostgreSQL | `.`, `./vector` |
| `@tessar/mongodb` | MongoDB | `.`, `./vector` |

The `./vector` entry adds vector and BM25 search.

## Authentication

Each provider plugs into the server `auth` option. See [Authenticate server requests](/docs/guides/auth).

| Package | Provider |
| --- | --- |
| `@tessar/auth-api-key` | API keys |
| `@tessar/auth-jwt` | JSON Web Tokens |
| `@tessar/auth-clerk` | Clerk |
| `@tessar/auth-better-auth` | better-auth |
| `@tessar/auth-google` | Google |
