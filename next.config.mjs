import { createMDX } from "fumadocs-mdx/next";

/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  redirects: async () => [
    { source: "/docs", destination: "/docs/getting-started", permanent: false },
    { source: "/docs/concepts", destination: "/docs/concepts/agents", permanent: false },
    { source: "/docs/guides", destination: "/docs/guides/server", permanent: false },
    { source: "/docs/reference", destination: "/docs/reference/events-and-hooks", permanent: false },
  ],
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
