import { createMDX } from "fumadocs-mdx/next";

/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  redirects: async () => [
    { source: "/docs/plugins", destination: "/docs/plugins/plugins-and-hooks", permanent: false },
    { source: "/docs/integrations", destination: "/docs/integrations/openai", permanent: false },
    { source: "/docs/reference", destination: "/docs/reference/agent", permanent: false },
    // Pages moved when the docs split into Docs, Integrations and Reference.
    { source: "/docs/getting-started", destination: "/docs", permanent: true },
    { source: "/docs/getting-started/:page", destination: "/docs/:page", permanent: true },
    { source: "/docs/concepts", destination: "/docs/agents", permanent: true },
    { source: "/docs/concepts/plugins-and-hooks", destination: "/docs/plugins/plugins-and-hooks", permanent: true },
    { source: "/docs/concepts/:page", destination: "/docs/:page", permanent: true },
    { source: "/docs/guides", destination: "/docs/server", permanent: true },
    { source: "/docs/guides/workspace-tools", destination: "/docs/plugins/workspace-tools", permanent: true },
    { source: "/docs/guides/auth", destination: "/docs/server/auth", permanent: true },
    { source: "/docs/integrations/auth", destination: "/docs/server/auth", permanent: true },
    { source: "/docs/guides/:page(storage|opentelemetry)", destination: "/docs/integrations/:page", permanent: true },
    { source: "/docs/guides/:page", destination: "/docs/:page", permanent: true },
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
