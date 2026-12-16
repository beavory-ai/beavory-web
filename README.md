This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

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
