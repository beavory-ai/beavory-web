import assert from "node:assert/strict";
import { constants, copyFileSync, existsSync, globSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";

// Next 16.4 on Windows exports nested segment paths, but the router requests dotted filenames.
for (const file of globSync("**/__next.*/**/*.txt", { cwd: "out" })) {
  const start = file.indexOf("__next.");
  const name = file.slice(0, start) + file.slice(start).replaceAll(sep, ".");
  const source = join("out", file);
  const target = join("out", name);
  if (!existsSync(target)) copyFileSync(source, target, constants.COPYFILE_EXCL);
  assert.deepEqual(readFileSync(target), readFileSync(source), name);
}
