# Tessar website and docs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite Tessar's guides as framework-style docs that the site renders, and add the "Tessera" landing page at `/tessera` beside the current one.

**Architecture:** Guides live in `C:\workspace\tessar\examples\guide\` as plain Markdown in four folders with Fumadocs `meta.json` files. `tessar-app` copies them into `content/docs/` with `pnpm sync-docs`, rewriting relative links; Fumadocs (which loads `.md` natively) renders them. The landing page is a new route with its own components and scoped tokens.

**Tech Stack:** Next.js 16.4 (App Router, Turbopack), Fumadocs (core 16, mdx 15, ui via `@fumadocs/base-ui`), Tailwind 4, React 19, Node `node:test` for the sync script.

**Spec:** `docs/superpowers/specs/2026-12-11-tessar-site-design.md` (in tessar-app).

## Global Constraints

- Read `node_modules/next/dist/docs/` for any Next API you touch (tessar-app `AGENTS.md`).
- Docs are English, plain Markdown (`.md`), each with `title` and `description` frontmatter; no MDX components or JSX inside guides.
- Links between guides are relative `.md` links (they must work on GitHub).
- Every code example matches the current API: HTTP sessions under `/api/agents/:agentId/sessions`, records under `/api/agents/:agentId/records/:namespace`, `links.sessions` on agent descriptors, `PUT …/model`, `PUT …/model/effort`, `PUT …/thread`, `PATCH …/threads/:id`, `DELETE …/threads/:id?permanent=true`; client `agent.sessions.create/get/list`, `agent.records.*`; events `state.changed`, `session.model.changed`, `session.thread.switched`, `session.input.queued`, `session.input.discarded`; `tool.end` carries `error`; `tool.error` does not exist; `stream.before` and `turn.decision` have no `deny`; tools may set `exclusive: true`.
- Do not change the current landing page (`app/page.tsx`, `components/ui/*`) except repairing its broken imports.
- Tessera palette: grout `#1E1D1B`, tile `#2C2A27`, chalk `#EDEBE7`, stone `#8F8780`, ember `#F05A1E` (core), lapis `#3D5AFE` (plugins). Fonts: Bricolage Grotesque (headings and body, sentence case), Geist Mono (code only).
- No ALL-CAPS labels, no rounded shadowed cards, no per-section entrance animations on `/tessera`.
- Do not commit until the user approves committing; then commit per task with Conventional Commit messages.
- Run tessar-app commands from `C:\workspace\tessar-app`, Tessar commands from `C:\workspace\tessar`.

## Review Focus

- A link inside a fenced code block (` ```ts … [x](a.md) … ``` `) must stay untouched — test in Task 2.
- Links with anchors and to `index.md` (`../concepts/index.md#hooks`) map to `/docs/concepts#hooks` — test in Task 2.
- A relative link that leaves the guide root (`../../packages/server/README.md`) becomes a GitHub URL; one to a missing guide fails the sync naming file and target — tests in Task 2.
- Re-running the sync after a guide is deleted upstream leaves no stale page — test in Task 2.
- `/tessera` at 360px width and with `prefers-reduced-motion: reduce`: hero stacks, mosaic shows a static frame, nothing overflows, focus rings visible — checks in Task 8.

---

### Task 1: Repair the current landing page and restore search (tessar-app)

**Files:**
- Modify: `components/ui/site-shell.tsx:2-3`
- Restore: `app/api/search/route.ts` (`git checkout -- app/api/search/route.ts`; content is `createFromSource(source)` from `fumadocs-core/search/server`)

- [ ] **Step 1:** Run `pnpm build`. Expected: FAIL resolving `@/components/backdrop`.
- [ ] **Step 2:** Change the imports to `@/components/ui/backdrop` and `@/components/ui/nav`; restore the search route.
- [ ] **Step 3:** Run `pnpm build`. Expected: PASS; `/` renders as before and `/api/search` exists in the route list.
- [ ] **Step 4:** Commit `fix: repair landing imports and restore docs search` (when commits are approved).

### Task 2: Docs sync script (tessar-app)

**Files:**
- Create: `scripts/sync-docs.mjs`, `scripts/sync-docs.test.mjs`
- Modify: `package.json` scripts: `"sync-docs": "node scripts/sync-docs.mjs"`, `"test": "node --test scripts/"`

**Interfaces:**
- Produces: `export function rewriteLinks(markdown: string, fromFile: string, root: string): string` (paths relative to `root`, POSIX separators) and `export async function syncDocs(source: string, target: string): Promise<{ pages: number }>`. CLI: `node scripts/sync-docs.mjs [source]`, default source `../tessar/examples/guide`, target `content/docs`.
- Constants: `GITHUB_BLOB = "https://github.com/tessar-ai/tessar/blob/main/"`, `DOCS_BASE = "/docs"`, guide root inside the repo `examples/guide/`.

- [ ] **Step 1: Write the failing tests** in `scripts/sync-docs.test.mjs` with `node:test` and `node:assert/strict`:
  - `rewrites a sibling link with anchor`: `rewriteLinks("[t](./tools.md#exclusive)", "concepts/agents.md", root)` → `"[t](/docs/concepts/tools#exclusive)"`.
  - `maps index.md to its folder`: from `guides/server.md`, `[c](../concepts/index.md)` → `[c](/docs/concepts)`.
  - `points links outside the guide root at GitHub`: from `guides/server.md`, `[r](../../../packages/server/README.md)` → `[r](https://github.com/tessar-ai/tessar/blob/main/packages/server/README.md)`.
  - `leaves code fences, absolute URLs and pure anchors alone`: input with a ```` ```ts ```` fence containing `[x](a.md)`, plus `[u](https://x.dev)` and `[h](#top)`, is returned unchanged.
  - `throws on a missing guide`: `[m](./nope.md)` from `concepts/agents.md` throws an error whose message contains `concepts/agents.md` and `nope.md`.
  - `syncDocs copies md and meta.json, skips the root README, and clears stale pages`: temp source with `README.md`, `meta.json`, `a/meta.json`, `a/x.md`; target pre-seeded with `old.md`; after sync target has `meta.json`, `a/meta.json`, `a/x.md`, and neither `README.md` nor `old.md`; returns `{ pages: 1 }`.
- [ ] **Step 2:** Run `pnpm test`. Expected: FAIL (module not found).
- [ ] **Step 3:** Implement both functions. Rewrite only inline `[text](target)` links outside fenced code; a target is rewritten when it ends in `.md` (optionally `#anchor`); existence is checked against the source tree; `syncDocs` empties `target` first, then copies.
- [ ] **Step 4:** Run `pnpm test`. Expected: 6 passing.
- [ ] **Step 5:** Commit `feat(docs): sync guides from the Tessar repository`.

### Task 3: Getting Started and the guide skeleton (tessar)

**Files (in `examples/guide/`):**
- Create: `meta.json` (`{"pages":["getting-started","concepts","guides","reference"]}`), `getting-started/meta.json` (`{"title":"Getting Started","defaultOpen":true,"pages":["index","installation","quick-start"]}`), `getting-started/index.md`, `getting-started/installation.md`, `getting-started/quick-start.md`, and `meta.json` for `concepts`, `guides`, `reference` listing the page slugs from the spec in spec order.
- Modify: `README.md` (becomes a table of contents of the four sections with relative links; not synced).
- Sources: root `README.md` (install, first agent), current `README.md`, `agent.md`.

- [ ] **Step 1:** Write the three pages. Introduction: what Tessar is, Agent → Controller → Session as the growth path, package map in one table. Installation: Node ≥24.22.1, packages, `.env`. Quick start: a runnable agent with one `createTool` tool, `generate` then `stream`.
- [ ] **Step 2:** From tessar-app run `pnpm sync-docs`. Expected: no error (links to not-yet-written pages are written only in later tasks).
- [ ] **Step 3:** Run `pnpm build` in tessar-app. Expected: PASS; `/docs` shows Getting Started with three pages.
- [ ] **Step 4:** Commit in tessar `docs(guide): getting started section`.

### Task 4: Concepts (tessar)

**Files:** Create `examples/guide/concepts/{agents,tools,streaming,sessions-and-threads,plugins-and-hooks,state-and-checkpoints}.md`.
Sources: `agent.md`, `tools.md`, `stream.md`, `sessions.md`, `plugins.md`, `docs/plugin-authoring.md`, `packages/core/README.md`.

- [ ] **Step 1:** Write each page: one idea, why it exists, a short example, links to the matching Guide/Reference. Resolve overlaps: agents owns execution options and limits; streaming owns events and state snapshots; sessions-and-threads owns Controller, Session, Thread, model selection and follow-up queue; plugins-and-hooks owns hook kinds and decision rules (`deny` only on `tool.before` and operation gates); tools owns `exclusive`, suspension and resume.
- [ ] **Step 2:** `pnpm sync-docs` then `pnpm build` in tessar-app. Expected: both PASS.
- [ ] **Step 3:** Commit `docs(guide): concepts section`.

### Task 5: Guides (tessar)

**Files:** Create `examples/guide/guides/{server,client,auth,storage,cli,rag,opentelemetry,typesafe,workspace-tools}.md`.
Sources: the same-named current guides, `packages/*/README.md`, `plugins/workspace/README.md`, `docs/workspace-sandbox-code-mode.md`, `integrations/auth/*/README.md`.

- [ ] **Step 1:** Write each as a task walkthrough (goal, steps with code, what to check). Server and client use the agent-scoped routes and `agent.sessions` from Global Constraints; workspace-tools states `exec_command` is opt-in and lists the inherited env.
- [ ] **Step 2:** `pnpm sync-docs` then `pnpm build`. Expected: PASS.
- [ ] **Step 3:** Commit `docs(guide): guides section`.

### Task 6: Reference, remove the flat guides, fix inbound links (tessar)

**Files:**
- Create: `examples/guide/reference/{events-and-hooks,decisions,errors,http-api,packages}.md`.
- Delete: the 14 flat files `examples/guide/{agent,auth,cli,client,errors,opentelemetry,plugins,rag,server,sessions,storage,stream,tools,typesafe}.md`.
- Modify: every Markdown file that links to them (found with `grep -rln "examples/guide/\|guide/[a-z-]*\.md" --include=*.md . | grep -v node_modules | grep -v benchmark/results | grep -v docs/superpowers`), including root `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, package/plugin/integration READMEs and `docs/*.md`.
- Sources: `docs/plugin-api-and-events.md` (Vietnamese; rewrite in English), `errors.md`, `packages/server/src/http/openapi.ts` route list, `packages/server/README.md`.

- [ ] **Step 1:** Write the five pages. events-and-hooks: the main flow and one table per event family (name, kind, payload). decisions: allowed values per decision hook (`stream.before`: allow/stop/suspend; `tool.before`: allow/deny/stop/suspend; `turn.decision`: allow/continue/stop/suspend; `model.select`; operation gates), merge rule (stop/deny end the chain; a plain allow keeps an earlier choice). http-api: the route table per verb.
- [ ] **Step 2:** Delete the flat files and update inbound links.
- [ ] **Step 3:** Verify: the grep above returns only links to existing files; `pnpm sync-docs` and `pnpm build` in tessar-app PASS.
- [ ] **Step 4:** Commit `docs(guide): reference section and new guide layout`.

### Task 7: Tessera tokens, fonts and docs styling (tessar-app)

**Files:**
- Modify: `app/layout.tsx` (add `Bricolage_Grotesque` from `next/font/google` as `--font-bricolage`; keep the existing fonts for `/`).
- Modify: `app/globals.css` (add `--color-grout`, `--color-tile`, `--color-chalk`, `--color-stone`, `--color-ember`, `--color-lapis`, `--font-sans-tessera` in `@theme inline`; map Fumadocs `--color-fd-*` inside `.dark` to them for docs). Existing `--color-bg…--color-accent` stay unchanged.
- Modify: `app/docs/layout.tsx` links to `Getting Started` `/docs`, `Concepts` `/docs/concepts`, `Guides` `/docs/guides`, `Reference` `/docs/reference` (remove `/models`, `/integrations`).

- [ ] **Step 1:** Apply the token and layout changes.
- [ ] **Step 2:** `pnpm build`. Expected: PASS. In `pnpm dev`, `/docs` uses Bricolage and the grout/tile palette, links resolve, search returns results for "session"; `/` is unchanged.
- [ ] **Step 3:** Commit `feat(site): tessera tokens and docs styling`.

### Task 8: Tessera landing page (tessar-app)

**Files:**
- Create: `app/tessera/page.tsx`, `components/tessera/events.ts`, `components/tessera/event-mosaic.tsx` (client), `components/tessera/hero.tsx`, `components/tessera/install-command.tsx` (client, copy button), `components/tessera/sections.tsx` (code sample, growth path, packages, footer).

**Interfaces:**
- `events.ts` exports `type MosaicEvent = { type: string; origin: "core" | "plugin" }` and `const STREAM_EVENTS: readonly MosaicEvent[]` in this order: `input.prepare, stream.started, input.received, stream.before, turn.start, model.select, context.prepare, model.start, model.response, message.committed, model.end, tool.prepare, tool.before (plugin), tool.end, turn.end, turn.decision, stream.end`. Only `tool.before` is `plugin`; its caption reads `tool.before ← policy plugin: deny`.
- `EventMosaic` renders a canvas tile grid (24px tiles, reuse the cell/noise approach of `components/ui/pixel-vortex.tsx` by copying, not importing), lighting one tile per event at ~400ms steps, ember for core, lapis for plugin, and a live caption (`aria-live="polite"`). With `prefers-reduced-motion: reduce` it draws the final frame once.
- Copy: headline "Anything can be a plugin."; description "A small agent core in TypeScript. Plug in the rest."; install command `npm install @tessar/core @tessar/openai zod`; buttons "Get started" (`/docs`) and "View on GitHub" (`GITHUB` from `lib/site.ts`). Growth path items numbered 1–3: Agent, Controller, Session. Package tiles from an updated `packages` list in a new `components/tessera/packages.ts` (core, openai, server, client, opentelemetry, rag, typesafe, logger, workspace, libsql, postgresql, mongodb; `origin` core or plugin). Do not edit `lib/site.ts` (the old page uses it).

- [ ] **Step 1:** Build the components and route per the interfaces and Global Constraints.
- [ ] **Step 2:** `pnpm build`. Expected: PASS with `/tessera` listed.
- [ ] **Step 3:** Visual check in `pnpm dev` with screenshots at 1440×900 and 360×780: hero stacks on mobile, no horizontal overflow, code block scrolls inside itself, tab order reaches copy, Get started, GitHub with visible focus; emulate `prefers-reduced-motion: reduce` and confirm a static mosaic. Critique against the spec, remove one decorative element if anything competes with the mosaic.
- [ ] **Step 4:** Commit `feat(site): tessera landing page`.
