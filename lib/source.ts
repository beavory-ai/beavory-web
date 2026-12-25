import { loader } from "fumadocs-core/source";
import { withMethods } from "./method-tree";
import { remarkMdxFiles, remarkMdxMermaid, remarkSteps } from "fumadocs-core/mdx-plugins";
import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";
import { remarkAlerts } from "./remark-alerts.mjs";

const docs = defineDocs({
  dir: "content/docs",
  docs: {
    // Plain Markdown that GitHub shows too: `files` and `mermaid` blocks, `### 1. Title` headings and `> [!NOTE]` quotes.
    mdxOptions: applyMdxPreset({ remarkPlugins: [remarkMdxFiles, remarkMdxMermaid, remarkSteps, remarkAlerts] }),
  },
});

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});

const REFERENCE = "/docs/reference/";
const tocs = new Map(source.getPages().map((page) => [page.url, page.data.toc]));
const tree = source.getPageTree();

const withSidebarNames = <T extends typeof tree>(root: T): T => ({
  ...root,
  children: withMethods(root.children, (url) => (url.startsWith(REFERENCE) ? tocs.get(url) ?? [] : [])),
  // Fumadocs keeps the pages outside every root folder, here the Docs tab, in a tree of their own.
  ...(root.fallback && { fallback: withSidebarNames(root.fallback) }),
});

/** The sidebar tree: Reference pages open to their methods. Use `source.getPageTree()` where only pages count. */
export const sidebarTree = withSidebarNames(tree);
