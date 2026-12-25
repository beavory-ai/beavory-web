import assert from "node:assert/strict";
import { test } from "node:test";
import { highlight, parseChart, trimHeight } from "../lib/graph-run.mjs";

const chart = `%% Two branches of different lengths.
%% run Example
%% step load | text = "hi" | Loads.
%% step translate, spellcheck | text = "hi"; log = ["a"] | Together.
%% step review | text = "hi" | Waits.
%% step publish | text = "hi" | Both done.
%% end done | text = "hi" | Completed.
flowchart LR
  load --> translate`;
const edges = [["start", "load"], ["load", "translate"], ["load", "spellcheck"], ["translate", "review"], ["review", "join"], ["spellcheck", "join"], ["join", "publish"], ["publish", "done"]];

test("reads the runs from the comments and leaves the plain graph", () => {
  const { caption, source, runs } = parseChart(chart);
  assert.equal(caption, "Two branches of different lengths.");
  assert.equal(source, "flowchart LR\n  load --> translate");
  assert.deepEqual(runs[0].frames[1], { kind: "step", nodes: ["translate", "spellcheck"], state: ['text = "hi"', 'log = ["a"]'], note: "Together." });
  assert.throws(() => parseChart("flowchart LR\n  a --> b"), /what it shows/);
  assert.throws(() => parseChart("%% Caption\n%% stp a | | x\nflowchart LR"), /Not a run/);
});

test("a fan-in waits until every branch has finished", () => {
  const { frames } = parseChart(chart).runs[0];
  const together = highlight(frames, 1, edges);
  assert.deepEqual([together.nodes.translate, together.nodes.spellcheck, together.nodes.join], ["active", "active", undefined]);
  const waiting = highlight(frames, 2, edges);
  assert.deepEqual([waiting.nodes.review, waiting.nodes.join, waiting.arrows["spellcheck>join"], waiting.arrows["review>join"]], ["active", "waiting", "active", undefined]);
  const joined = highlight(frames, 3, edges);
  assert.deepEqual([joined.nodes.join, joined.nodes.publish, joined.arrows["join>publish"]], ["done", "active", "active"]);
});

test("only the chosen branch is highlighted", () => {
  const branch = [["start", "price"], ["price", "review"], ["price", "ship"], ["review", "ship"]];
  const step = (...nodes) => ({ kind: "step", nodes });
  assert.equal(highlight([step("price"), step("ship")], 1, branch).arrows["price>review"], undefined);
  const large = highlight([step("price"), step("review"), step("ship")], 2, branch).arrows;
  assert.deepEqual(large, { "start>price": "done", "price>review": "done", "review>ship": "active" });
});

test("cuts the empty space below the lowest box or arrow", () => {
  const svg = (points) => `<svg viewBox="0 0 90 80" width="90" height="80"><polyline class="edge" points="${points}" /><rect x="12" y="12" width="60" height="30" /></svg>`;
  assert.match(trimHeight(svg("0,20 5,20"), 12), /viewBox="0 0 90 54" width="90" height="54"/);
  assert.match(trimHeight(svg("0,20 5,60"), 12), /viewBox="0 0 90 72" width="90" height="72"/);
});
