import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GITHUB_BLOB = "https://github.com/beavory-ai/beavory/blob/main/";
const DOCS_BASE = "/docs";
const GUIDE_REPO_PREFIX = "examples/guide/";
const DEFAULT_SOURCE = "../tessar/examples/guide";
const DEFAULT_TARGET = "content/docs";
const ROOT_README = "README.md";
const ROOT_README_URL = DOCS_BASE; // the root README is not copied; the docs home replaces it
// The guide's docs/ section is served at /docs, so it is written to a Fumadocs group folder, which adds no URL segment.
const DOCS_SECTION = /^docs(\/|$)/;
const DOCS_GROUP = "(docs)$1";
const FRONTMATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n/;
// A page whose frontmatter names `readme: <repo path>` shows that package README as its body.
const README_FIELD = /^readme:\s*(\S+)\s*$/m;

const FENCE = /^\s*(```|~~~)/;
// Alternation: inline code spans are matched first so they are copied through untouched.
const LINK = /(`+)[^`]*?\1|\[([^\]]*)\]\(([^)\s#]+)(#[^)\s]*)?\)/g;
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
        if (text === undefined || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("/")) return whole;
        const repoPath = path.posix.join(GUIDE_REPO_PREFIX, dir, target);
        // Only guide pages become site links; any other repository file opens on GitHub.
        if (!repoPath.startsWith(GUIDE_REPO_PREFIX) || !repoPath.endsWith(".md")) {
          return `[${text}](${GITHUB_BLOB}${repoPath}${anchor})`;
        }
        const rel = repoPath.slice(GUIDE_REPO_PREFIX.length);
        if (!existsSync(path.join(root, rel))) {
          throw new Error(`${fromFile}: link target ${target} not found in guide`);
        }
        if (rel === ROOT_README) return `[${text}](${ROOT_README_URL}${anchor})`;
        const page = rel.replace(/\.md$/, "").replace(/(^|\/)index$/, "").replace(DOCS_SECTION, "");
        return `[${text}](${DOCS_BASE}${page ? "/" + page : ""}${anchor})`;
      });
    })
    .join("\n");
}

async function page(text, rel, source) {
  const frontmatter = FRONTMATTER.exec(text)?.[0];
  const readme = frontmatter && README_FIELD.exec(frontmatter)?.[1];
  if (!readme) return rewriteLinks(dropTitle(text), rel, source);
  const repoRoot = path.resolve(source, path.posix.relative(GUIDE_REPO_PREFIX, "."));
  const body = await readFile(path.join(repoRoot, readme), "utf8");
  return rewriteLinks(dropTitle(`${frontmatter}\n${body}`), path.posix.relative(GUIDE_REPO_PREFIX, readme), source);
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
    const out = path.join(target, rel.replace(DOCS_SECTION, DOCS_GROUP));
    await mkdir(path.dirname(out), { recursive: true });
    const text = await readFile(abs, "utf8");
    await writeFile(out, isMd ? await page(text, rel, source) : text);
    if (isMd) pages++;
  }
  return { pages };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { pages } = await syncDocs(process.argv[2] ?? DEFAULT_SOURCE, DEFAULT_TARGET);
  console.log(`synced ${pages} pages`);
}
