# Beavory website

Run `pnpm install --frozen-lockfile` and `pnpm dev`, then open [localhost:3000](http://localhost:3000).

The homepage and plugin marketplace share the components in `components/ui/`. The [Paddle kit](docs/design/beavory/README.md) lists the assets used by the site and the variants kept for design work.

## Docs content

Pages come from `../tessar/examples/guide`. After changing them there, run `pnpm sync-docs` here and commit `content/docs`.

## Deploy to Cloudflare

The site is a static export (`output: "export"` writes `out/`), served as Cloudflare Workers static assets; see `wrangler.jsonc`. Redirects live in `public/_redirects`, and search loads a prebuilt index from `/api/search.json`.

```bash
pnpm exec wrangler login   # once per machine
pnpm run cf:preview        # build, then serve out/ locally with wrangler dev
pnpm run cf:deploy         # build, then upload out/ with wrangler deploy
```

Use `pnpm run` for these scripts: `pnpm deploy` is a built-in pnpm command.
