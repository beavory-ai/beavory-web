import { loader } from "fumadocs-core/source";
import { withMethods } from "./method-tree";
import { defineDocs } from "fumadocs-mdx/macro";

const docs = defineDocs({ dir: "content/docs" });

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});

const REFERENCE = "/docs/reference/";
const tocs = new Map(source.getPages().map((page) => [page.url, page.data.toc]));
const tree = source.getPageTree();

/** The sidebar tree: Reference pages open to their methods. Use `source.getPageTree()` where only pages count. */
export const sidebarTree = {
  ...tree,
  children: withMethods(tree.children, (url) => (url.startsWith(REFERENCE) ? tocs.get(url) ?? [] : [])),
};
