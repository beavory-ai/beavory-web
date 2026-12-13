import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GITHUB_BLOB = "https://github.com/tessar-ai/tessar/blob/main/";
const DOCS_BASE = "/docs";
const GUIDE_REPO_PREFIX = "examples/guide/";
const DEFAULT_SOURCE = "../tessar/examples/guide";
const DEFAULT_TARGET = "content/docs";
const ROOT_README = "README.md";
const ROOT_README_URL = `${DOCS_BASE}/getting-started`; // the root README is not copied; this page replaces it

const FENCE = /^\s*(```|~~~)/;
// Alternation: inline code spans are matched first so they are copied through untouched.
const LINK = /(`+)[^`]*?\1|\[([^\]]*)\]\(([^)\s#]+\.md)(#[^)\s]*)?\)/g;
// The docs layout renders the frontmatter title, so the body's leading H1 (kept for GitHub) is dropped.
const LEADING_H1 = /^(---\r?\n[\s\S]*?\r?\n---\r?\n)(?:[ \t]*\r?\n)*# [^\r\n]*\r?\n(?:[ \t]*\r?\n)?/;

export const dropTitle = (markdown) => markdown.replace(LEADING_H1, "$1\n");

export function rewriteLinks(markdown, fromFile, root) {
  const dir = path.posix.dirname(fromFile);
  let fence = null;
  return markdown
    .split("\n")
    .map((line) => {
      const m = FENCE.exec(line);
      if (fence) {
        if (m && m[1] === fence) fence = null;
        return line;
      }
      if (m) {
        fence = m[1];
        return line;
      }
      return line.replace(LINK, (whole, _tick, text, target, anchor = "") => {
        if (text === undefined || /^[a-z][a-z0-9+.-]*:/i.test(target)) return whole;
        const rel = path.posix.join(dir, target);
        if (rel.startsWith("..")) {
          const repoPath = path.posix.join(GUIDE_REPO_PREFIX, dir, target);
          return `[${text}](${GITHUB_BLOB}${repoPath}${anchor})`;
        }
        if (!existsSync(path.join(root, rel))) {
          throw new Error(`${fromFile}: link target ${target} not found in guide`);
        }
        if (rel === ROOT_README) return `[${text}](${ROOT_README_URL}${anchor})`;
        const page = rel.replace(/\.md$/, "").replace(/(^|\/)index$/, "");
        return `[${text}](${DOCS_BASE}${page ? "/" + page : ""}${anchor})`;
      });
    })
    .join("\n");
}

export async function syncDocs(source, target) {
  await rm(target, { recursive: true, force: true });
  await mkdir(target, { recursive: true });
  let pages = 0;
  for (const entry of await readdir(source, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const abs = path.join(entry.parentPath, entry.name);
    const rel = path.relative(source, abs).split(path.sep).join("/");
    const isMd = rel.endsWith(".md");
    if (rel === ROOT_README || !(isMd || entry.name === "meta.json")) continue;
    const out = path.join(target, rel);
    await mkdir(path.dirname(out), { recursive: true });
    const text = await readFile(abs, "utf8");
    await writeFile(out, isMd ? rewriteLinks(dropTitle(text), rel, source) : text);
    if (isMd) pages++;
  }
  return { pages };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { pages } = await syncDocs(process.argv[2] ?? DEFAULT_SOURCE, DEFAULT_TARGET);
  console.log(`synced ${pages} pages`);
}
