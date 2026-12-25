import assert from "node:assert/strict";
import { test } from "node:test";
import { WORKFLOWS } from "../lib/workflows.ts";

test("the explorer covers all four jobs", () => {
  assert.deepEqual(WORKFLOWS.map(job => job.industry), ["Online retail", "Finance", "Logistics", "Software teams"]);
});

for (const { industry, nodes, edges, steps } of WORKFLOWS) {
  test(`${industry} has a connected workflow with a human decision`, () => {
    const ids = new Set(nodes.map(node => node.id));
    assert.equal(ids.size, nodes.length);
    for (const { source, target } of edges) {
      assert.ok(ids.has(source) && ids.has(target), `${source} to ${target}`);
    }
    const event = nodes.find(node => node.kind === "event");
    assert.ok(event);
    const reached = new Set([event.id]);
    for (const id of reached) {
      for (const { source, target } of edges) {
        if (source === id) reached.add(target);
      }
    }
    assert.deepEqual(reached, ids);
    const outages = steps.filter(step => step.kind === "outage");
    const recoveries = steps.filter(step => step.kind === "recovery");
    const retail = industry === "Online retail";
    assert.equal(outages.length, retail ? 1 : 0);
    assert.equal(recoveries.length, retail ? 1 : 0);
    if (retail) {
      const index = steps.indexOf(outages[0]);
      assert.match(steps[index - 1].text, /refunds €84/);
      assert.equal(steps[index + 1], recoveries[0]);
      assert.equal(steps[index + 2].kind, "result");
      assert.equal(outages[0].column, steps[index + 2].column);
      assert.equal(recoveries[0].column, outages[0].column);
    }
    assert.ok(steps.some(step => step.kind === "person"));
    for (const step of steps) {
      assert.ok(step.nodes.length && step.nodes.every(id => ids.has(id)));
    }
  });
}
