import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { dropTitle, rewriteLinks, syncDocs } from "./sync-docs.mjs";

async function tree(files) {
  const root = await mkdtemp(join(tmpdir(), "sync-docs-"));
  for (const f of files) {
    await mkdir(join(root, f, ".."), { recursive: true });
    await writeFile(join(root, f), "x");
  }
  return root;
}

test("rewrites a sibling link with anchor", async () => {
  const root = await tree(["concepts/tools.md", "concepts/agents.md"]);
  assert.equal(
    rewriteLinks("[t](./tools.md#exclusive)", "concepts/agents.md", root),
    "[t](/docs/concepts/tools#exclusive)",
  );
});

test("maps index.md to its folder", async () => {
  const root = await tree(["concepts/index.md", "guides/server.md"]);
  assert.equal(
    rewriteLinks("[c](../concepts/index.md)", "guides/server.md", root),
    "[c](/docs/concepts)",
  );
});

test("points links outside the guide root at GitHub", async () => {
  const root = await tree(["guides/server.md"]);
  assert.equal(
    rewriteLinks("[r](../../../packages/server/README.md)", "guides/server.md", root),
    "[r](https://github.com/beavory-ai/beavory/blob/main/packages/server/README.md)",
  );
});

test("leaves code fences, absolute URLs and pure anchors alone", async () => {
  const root = await tree(["a.md"]);
  const md = "```ts\n[x](a.md)\n```\n[u](https://x.dev) [h](#top) `[y](a.md)`\n";
  assert.equal(rewriteLinks(md, "a.md", root), md);
});

test("throws on a missing guide", async () => {
  const root = await tree(["concepts/agents.md"]);
  assert.throws(
    () => rewriteLinks("[m](./nope.md)", "concepts/agents.md", root),
    (e) => e.message.includes("concepts/agents.md") && e.message.includes("nope.md"),
  );
});

test("syncDocs copies md and meta.json, skips the root README, and clears stale pages", async () => {
  const src = await tree(["README.md", "meta.json", "a/meta.json", "a/x.md"]);
  const target = await tree(["old.md"]);
  assert.deepEqual(await syncDocs(src, target), { pages: 1 });
  const out = (await readdir(target, { recursive: true })).map((p) => p.replaceAll("\\", "/")).sort();
  assert.deepEqual(out, ["a", "a/meta.json", "a/x.md", "meta.json"]);
});

test("maps links to the root README to the docs home", async () => {
  const root = await tree(["README.md", "concepts/agents.md"]);
  assert.equal(rewriteLinks("[i](../README.md)", "concepts/agents.md", root), "[i](/docs)");
  assert.equal(rewriteLinks("[i](./README.md#packages)", "index.md", root), "[i](/docs#packages)");
});

test("serves the docs section at the docs root", async () => {
  const root = await tree(["docs/index.md", "docs/agents.md", "reference/agent.md"]);
  assert.equal(rewriteLinks("[a](../docs/agents.md#ids)", "reference/agent.md", root), "[a](/docs/agents#ids)");
  assert.equal(rewriteLinks("[h](./index.md)", "docs/agents.md", root), "[h](/docs)");
});

test("maps links from outside the guide back into it", async () => {
  const root = await tree(["docs/tools.md"]);
  assert.equal(
    rewriteLinks("[t](../../examples/guide/docs/tools.md)", "../../packages/core/README.md", root),
    "[t](/docs/tools)",
  );
  assert.equal(
    rewriteLinks("[s](../server/README.md)", "../../packages/core/README.md", root),
    "[s](https://github.com/beavory-ai/beavory/blob/main/packages/server/README.md)",
  );
  assert.equal(
    rewriteLinks("[p](tool-approval.ts)", "../plugins/README.md", root),
    "[p](https://github.com/beavory-ai/beavory/blob/main/examples/plugins/tool-approval.ts)",
  );
});

test("syncDocs writes the docs section into a URL-less group folder", async () => {
  const src = await tree(["meta.json", "docs/meta.json", "docs/index.md"]);
  const target = await tree([]);
  await syncDocs(src, target);
  const out = (await readdir(target, { recursive: true })).map((p) => p.replaceAll("\\", "/")).sort();
  assert.deepEqual(out, ["(docs)", "(docs)/index.md", "(docs)/meta.json", "meta.json"]);
});

test("syncDocs fills a readme page from the package README", async () => {
  const repo = await mkdtemp(join(tmpdir(), "sync-docs-repo-"));
  const guide = join(repo, "examples", "guide");
  await mkdir(join(guide, "docs"), { recursive: true });
  await mkdir(join(guide, "integrations"), { recursive: true });
  await mkdir(join(repo, "packages", "openai"), { recursive: true });
  await writeFile(join(guide, "docs", "tools.md"), "x");
  await writeFile(
    join(guide, "integrations", "openai.md"),
    "---\ntitle: OpenAI\nreadme: packages/openai/README.md\n---\n\n# OpenAI\n\nSee the README.\n",
  );
  await writeFile(
    join(repo, "packages", "openai", "README.md"),
    "# @beavory/openai\n\nUse [tools](../../examples/guide/docs/tools.md).\n",
  );
  const target = await tree([]);
  await syncDocs(guide, target);
  const page = await readFile(join(target, "integrations", "openai.md"), "utf8");
  assert.equal(page, "---\ntitle: OpenAI\nreadme: packages/openai/README.md\n---\n\nUse [tools](/docs/tools).\n");
});

test("drops the first body H1 after frontmatter, with LF or CRLF, and keeps later headings", () => {
  const lf = "---\ntitle: Errors\n---\n\n# Errors\n\nBody\n\n# Later\n## Sub\n";
  assert.equal(dropTitle(lf), "---\ntitle: Errors\n---\n\nBody\n\n# Later\n## Sub\n");
  const crlf = lf.replaceAll("\n", "\r\n");
  assert.doesNotMatch(dropTitle(crlf), /# Errors/);
  assert.match(dropTitle(crlf), /^---\r\ntitle: Errors\r\n---\r\n\n?Body/);
  const noH1 = "---\ntitle: X\n---\n\n## Section\n";
  assert.equal(dropTitle(noH1), noH1);
});
