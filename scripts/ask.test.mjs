import assert from "node:assert/strict";
import { test } from "node:test";
import { sampleAnswer } from "../components/ui/ask-sample.ts";

test("the sample fails once, streams on retry and stops on cancellation", async () => {
  const controller = new AbortController();
  const run = () => sampleAnswer({
    messages: [{ id: "question", content: [{ type: "text", text: "error" }] }],
    abortSignal: controller.signal,
  });
  assert.equal((await run().next()).value.status.reason, "error");
  const retry = run();
  assert.equal((await retry.next()).value.content[0].type, "text");
  controller.abort();
  assert.equal((await retry.next()).done, true);
});
