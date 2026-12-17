import { createMDX } from "fumadocs-mdx/next";

/** @type {import("next").NextConfig} */
const nextConfig = {
  // Plain HTML in out/, deployed as Cloudflare Workers static assets; redirects live in public/_redirects.
  output: "export",
  // No server means no /_next/image optimizer; images are served as the files in public/.
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX()(nextConfig);
