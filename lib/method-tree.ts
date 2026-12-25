import type { ReactNode } from "react";
import type { Folder, Item, Node } from "fumadocs-core/page-tree";

type Heading = { title: ReactNode; url: string; depth: number };

const METHOD = /^(new )?[\w.]+\(\)$/;
const CLASS = /^[A-Z]\w*$/;
const GENERIC = new Set(["Methods", "Constructor", "Testing"]);

/** Fumadocs gives a heading as a React element; this is its text. */
function textOf(node: ReactNode): string {
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) return textOf((node.props as { children?: ReactNode }).children);
  return typeof node === "string" ? node : "";
}

/** The sidebar entries of a reference page: its `name()` headings, grouped by class when the page documents several. */
export function methodNodes(toc: readonly Heading[], pageUrl: string): Node[] {
  const flat: Item[] = [];
  const groups = new Map<string, Folder>();
  const path: { title: string; depth: number }[] = [];
  for (const heading of toc) {
    while (path.length && path[path.length - 1].depth >= heading.depth) path.pop();
    const title = textOf(heading.title);
    if (METHOD.test(title)) {
      const parents = path.map((parent) => parent.title);
      const group = parents.findLast((name) => CLASS.test(name) && !GENERIC.has(name));
      const member = group !== undefined || parents.some((name) => name === "Methods" || /^[a-z][\w.]*$/.test(name));
      const item: Item = { type: "page", name: member && !title.startsWith("new ") ? `.${title}` : title, url: pageUrl + heading.url };
      if (group === undefined) flat.push(item);
      else {
        if (!groups.has(group)) groups.set(group, { type: "folder", name: group, children: [] });
        groups.get(group)!.children.push(item);
      }
    }
    path.push({ title, depth: heading.depth });
  }
  if (groups.size === 1 && flat.length === 0) return [...groups.values()][0].children;
  return [...flat, ...groups.values()];
}

/** Turns each page with methods into a folder that lists them, and shortens "Agents overview" to "Overview"; every other node stays as it is. */
export function withMethods(nodes: readonly Node[], tocOf: (url: string) => readonly Heading[]): Node[] {
  return nodes.map((node) => {
    if (node.type === "folder") return { ...node, children: withMethods(node.children, tocOf) };
    if (node.type !== "page") return node;
    if (textOf(node.name).endsWith(" overview")) return { ...node, name: "Overview" };
    const children = methodNodes(tocOf(node.url), node.url);
    return children.length ? { type: "folder", name: node.name, index: node, children } : node;
  });
}
