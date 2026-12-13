# Tessar website and docs — design

Status: approved in conversation on 2026-12-11.

## Intent

Tessar needs a public site: a landing page that explains what Tessar is and gets a
TypeScript developer to a working agent quickly, and documentation that stays true to
the code. The docs have one source: the guides in the Tessar repository. The site
renders those same files.

Audience: TypeScript developers deciding whether to build CLI agents or app-embedded
agents with Tessar, then the same people looking things up while building.

## Goals

- Rewrite every guide in `tessar/examples/guide/` into a framework-style docs set:
  Getting Started, Concepts, Guides, Reference.
- The guides stay plain Markdown with `title`/`description` frontmatter, readable on
  GitHub and on the site. No site-only MDX components inside them.
- `tessar-app` copies the guides in with `pnpm sync-docs` and commits the copy, so the
  site builds and deploys without the Tessar repo.
- A new landing page in the "Tessera" direction at `/tessera`.
- Docs styled with the same tokens and fonts.

## Non-goals

- No pages for `/plugins`, `/community`, `/models`, `/integrations`, `/reference` as
  separate sections; nav links point into the docs or are removed.
- No versioned docs, no i18n (English only), no blog.
- No changes to Tessar's code.

## Anti-goals

- Do not delete or rewrite the current landing page (`/`, `components/ui/*`). It stays
  for comparison. Only its broken imports are repaired.
- The site must not look like a copy of the reference screenshot (`image.png`) or of
  any other company's site.
- Two diverging copies of the docs.

## Approaches considered (sync)

- **A. Sync script in tessar-app (chosen).** Copies guides into `content/docs/`.
  Standalone build; the copy can lag until re-synced.
- B. Fumadocs reads `../tessar/examples/guide` directly. No copy, but builds need both
  repositories side by side and Turbopack may refuse files outside the project root.
- C. Move the site into the Tessar monorepo. Never diverges, but adds Next/React/Tailwind
  to an SDK workspace and retires this repository.

## Docs structure (in `tessar/examples/guide/`)

```
getting-started/  index (Introduction) · installation · quick-start
concepts/         agents · tools · streaming · sessions-and-threads · plugins-and-hooks · state-and-checkpoints
guides/           server · client · auth · storage · cli · rag · opentelemetry · typesafe · workspace-tools
reference/        events-and-hooks · decisions · errors · http-api · packages
```

- Concepts explain one idea with a short example; Guides are task-oriented; Reference is
  for lookup.
- Content comes from the current guides, the root and package READMEs,
  `docs/plugin-authoring.md`, and the Vietnamese `docs/plugin-api-and-events.md`
  (rewritten in English). Overlaps between agent/stream/sessions are resolved.
- Each folder has a `meta.json` (title, page order) that Fumadocs reads; GitHub ignores it.
- Links between guides are relative `.md` links so they work on GitHub; the sync step
  makes them work on the site.
- Every link into `examples/guide/*.md` from READMEs and docs in the Tessar repo is
  updated to the new paths.
- All examples must match the current API (agent-scoped HTTP routes, `links.sessions`,
  `session.model.changed`, `tool.end` with `error`, decisions without stream/turn `deny`).

## Landing page "Tessera" (`/tessera`)

Subject: tessera, the tile of a mosaic. A small core; everything else is a piece that
fits in.

- Colour: grout `#1E1D1B` (background), tile `#2C2A27` (surfaces), chalk `#EDEBE7`
  (text), stone `#8F8780` (muted), ember `#F05A1E` (core: what the runtime does, primary
  action), lapis `#3D5AFE` (plugins: what plugins add). Colour carries meaning.
- Type: Bricolage Grotesque for headings and body, sentence case; Geist Mono only for code.
- Layout: left-aligned, on a visible 24px tile grid. No rounded shadowed cards.
- Hero (the one bold element): left, headline "Anything can be a plugin.", one line of
  description, copyable install command, Get started and GitHub. Right, an event mosaic:
  tiles light up in the order of a real Tessar stream's events; ember tiles are core
  events, lapis tiles are a plugin acting (`tool.before` → deny). A caption shows the
  current event name. Respects `prefers-reduced-motion` (static final frame).
- Sections: a runnable ~15-line agent with a tool; Agent → Controller → Session as a
  numbered sequence (it is one); packages as mosaic tiles (core ember, plugins lapis);
  footer with Docs, GitHub, licence.
- Responsive to mobile, visible keyboard focus, sufficient contrast.

## Left to the builder

- Fumadocs/Next 16 specifics (read `node_modules/next/dist/docs/` first, per AGENTS.md).
- Whether the sync step converts `.md` to `.mdx` and how it rewrites links and escapes
  MDX-sensitive text.
- Restoring docs search, and the exact event sequence used by the hero.
