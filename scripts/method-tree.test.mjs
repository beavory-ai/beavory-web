import test from "node:test";
import assert from "node:assert/strict";
import { methodNodes, withMethods } from "../lib/method-tree.ts";

const h = (depth, title, url = "#" + title.toLowerCase().replace(/[^\w]/g, "")) => ({ depth, title: { props: { children: [title] } }, url });
const names = (nodes) => nodes.map((n) => (n.type === "folder" ? [n.name, names(n.children)] : n.name));

test("lists methods with a dot, functions without one, and skips other headings", () => {
  const toc = [h(2, "Constructor"), h(3, "buildInstruction()"), h(2, "Methods"), h(3, "generate()"), h(3, "Notes"), h(2, "model"), h(3, "model.get()")];
  const nodes = methodNodes(toc, "/docs/reference/agent");
  assert.deepEqual(names(nodes), ["buildInstruction()", ".generate()", ".model.get()"]);
  assert.equal(nodes[1].url, "/docs/reference/agent#generate");
});

test("groups by class when a page documents several, and keeps the anchors of repeated names", () => {
  const toc = [h(2, "AgentClient"), h(3, "info()"), h(3, "sessions"), h(4, "sessions.get()"), h(2, "ThreadClient"), h(3, "info()", "#info-1")];
  const nodes = methodNodes(toc, "/c");
  assert.deepEqual(names(nodes), [["AgentClient", [".info()", ".sessions.get()"]], ["ThreadClient", [".info()"]]]);
  assert.equal(nodes[1].children[0].url, "/c#info-1");
});

test("lists constructors without a dot", () => {
  const toc = [h(2, "OpenAIChat"), h(3, "new OpenAIChat()"), h(3, "models()"), h(2, "new OpenAIPlugin()")];
  assert.deepEqual(names(methodNodes(toc, "/o")), ["new OpenAIPlugin()", ["OpenAIChat", ["new OpenAIChat()", ".models()"]]]);
});

test("leaves pages without methods and separators unchanged", () => {
  const nodes = [{ type: "separator", name: "Core" }, { type: "page", name: "Errors", url: "/e" }];
  assert.deepEqual(withMethods(nodes, () => [h(2, "Sources")]), nodes);
});

test("shortens the first page of a group to Overview", () => {
  const nodes = [{ type: "folder", name: "Agents", children: [{ type: "page", name: { props: { children: "Agents overview" } }, url: "/a" }, { type: "page", name: "Tools", url: "/t" }] }];
  assert.deepEqual(names(withMethods(nodes, () => [])), [["Agents", ["Overview", "Tools"]]]);
});
