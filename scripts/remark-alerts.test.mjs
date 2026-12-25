import assert from "node:assert/strict";
import { test } from "node:test";
import { remarkAlerts } from "../lib/remark-alerts.mjs";

const quote = (value) => ({ type: "root", children: [{ type: "blockquote", children: [{ type: "paragraph", children: [{ type: "text", value }] }] }] });

test("turns a GitHub alert into a callout without its marker", () => {
  const tree = quote("[!WARNING]\nBe careful.");
  remarkAlerts()(tree);
  const [callout] = tree.children;
  assert.equal(callout.name, "Callout");
  assert.equal(callout.attributes[0].value, "warn");
  assert.equal(callout.children[0].children[0].value, "Be careful.");
});

test("leaves an ordinary quote alone", () => {
  const tree = quote("Someone said this.");
  remarkAlerts()(tree);
  assert.deepEqual(tree, quote("Someone said this."));
});
