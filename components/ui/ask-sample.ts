import type { ChatModelRunOptions, ChatModelRunResult } from "@assistant-ui/react";

let failedId: string | undefined;

export async function* sampleAnswer({ messages, abortSignal }: ChatModelRunOptions): AsyncGenerator<ChatModelRunResult> {
  const message = messages.at(-1)!;
  const part = message.content[0];
  const question = part?.type === "text" ? part.text : "";

  if (/^error$/i.test(question.trim()) && failedId !== message.id) {
    failedId = message.id;
    yield { status: { type: "incomplete", reason: "error", error: "Sample failure" } };
    return;
  }

  let answer = "Start with one tool that reads an order. Try it with a test order before adding any tools that can change a payment.";
  const sources = [["Quick start", "/docs/quick-start"]];
  if (/data/i.test(question)) {
    answer = "Save conversations in your PostgreSQL, MongoDB or libSQL database. Your model provider receives the text you send it.";
    sources.unshift(["Storage", "/docs/storage"]);
  } else if (/approve/i.test(question)) {
    answer = "Pause before the refund and ask a support lead to approve it. Save the request in a database so it survives a restart.";
    sources.unshift(["Suspend and resume", "/docs/sessions/suspend-and-resume"]);
  } else if (/server/i.test(question)) {
    answer = "Work resumes from the last saved step. Finished steps stay done. If a payment was interrupted, Beavory asks your code what happened.";
    sources.unshift(["Errors and retries", "/docs/sessions/errors-and-retries"]);
  } else if (/code|first agent/i.test(question)) {
    answer += "\n\nHere’s a sample question for an order lookup.\n\n" +
      "```ts\nconst result = await agent.generate(\"Which items in order 8841 were charged twice, and when was each charge made?\");\nconsole.log(result.error ?? result.text);\n```" +
      "\n\nCheck the order number and the charge dates against your test data. Try a second order with no duplicate charges. Then try an order that doesn’t exist." +
      "\n\nFor each case, compare the tool call with the answer. Look for missing details before giving the agent more work.";
    sources.push(["Tools", "/docs/agents/tools"]);
  }

  for (let end = 0; end < answer.length; end += 12) {
    await new Promise(resolve => setTimeout(resolve, 140));
    if (abortSignal.aborted) return;
    yield { content: [{ type: "text", text: answer.slice(0, end + 12) }] };
  }
  yield {
    content: [
      { type: "text", text: answer },
      ...sources.map(([title, url]) => ({ type: "source", sourceType: "url", id: url, title, url } as const)),
    ],
  };
}
