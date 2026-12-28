import {
  ActionBarPrimitive, AssistantRuntimeProvider, AuiIf, ComposerPrimitive, MessagePrimitive,
  ThreadPrimitive, useLocalRuntime, type ChatModelAdapter, type TextMessagePartProps,
} from "@assistant-ui/react";
import "./ask.css";

const QUESTIONS = [
  ["Where does our data live?", "/docs/storage"],
  ["How does a person approve an action?", "/docs/sessions/suspend-and-resume"],
  ["What happens when a server goes down?", "/docs/sessions/errors-and-retries"],
  ["How do I run my first agent?", "/docs/quick-start"],
];

// Connect the Beavory agent here when it is available.
const adapter: ChatModelAdapter | null = process.env.NODE_ENV === "development" ? {
  async *run(options) {
    const { sampleAnswer } = await import("./ask-sample");
    yield* sampleAnswer(options);
  },
} : null;

function AnswerText({ text }: TextMessagePartProps) {
  return text.split(/```[^\n]*\n([\s\S]*?)(?:```|$)/g).map((part, index) =>
    index % 2 ? <pre key={index} tabIndex={0} aria-label="Code example"><code>{part}</code></pre>
      : <span key={index}>{part.replace(/^\n+|\n+$/g, "")}</span>,
  );
}

export default function AskPanel() {
  const runtime = useLocalRuntime(adapter ?? { run: async () => { throw new Error("Assistant unavailable"); } });

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <ThreadPrimitive.Root className="ask-thread">
        <ThreadPrimitive.Viewport className="ask-messages" role="log" aria-live="polite" tabIndex={0} aria-label="Conversation">
          <AuiIf condition={s => s.thread.isEmpty}>
            <h3>Welcome to Beavory</h3>
            <p>{process.env.NODE_ENV === "development"
              ? "Try a sample question, or type “code” for a long example or “error” to test retry."
              : "The assistant is coming soon. Choose a question to open the relevant guide."}</p>
            <ul>
              {QUESTIONS.map(([question, href]) => (
                <li key={href}>
                  {adapter
                    ? <ThreadPrimitive.Suggestion prompt={question} send>{question}</ThreadPrimitive.Suggestion>
                    : <a href={href}>{question}<span aria-hidden>→</span></a>}
                </li>
              ))}
            </ul>
          </AuiIf>
          <ThreadPrimitive.Messages>
            {({ message }) => message.role === "user" ? (
              <MessagePrimitive.Root className="ask-question">
                <span className="sr-only">You</span>
                <MessagePrimitive.Parts />
              </MessagePrimitive.Root>
            ) : (
              <MessagePrimitive.Root className="ask-answer" aria-atomic="true"
                aria-busy={message.status?.type === "running"}>
                <strong>Beavory</strong>
                <MessagePrimitive.Parts components={{ Text: AnswerText }} />
                {message.status?.type === "running" && <small>Writing…</small>}
                {message.status?.type === "incomplete" && message.status.reason === "cancelled" && <small>Stopped</small>}
                <MessagePrimitive.Error>
                  <p>Couldn’t finish this answer. <ActionBarPrimitive.Reload>Retry</ActionBarPrimitive.Reload></p>
                </MessagePrimitive.Error>
                {message.content.some(part => part.type === "source" && part.url?.startsWith("/docs/")) && (
                  <div className="ask-sources">
                    Sources
                    {message.content.map(part => part.type === "source" && part.url?.startsWith("/docs/") &&
                      <a key={part.id} href={part.url}>{part.title ?? part.url}</a>)}
                  </div>
                )}
              </MessagePrimitive.Root>
            )}
          </ThreadPrimitive.Messages>
        </ThreadPrimitive.Viewport>
        <ComposerPrimitive.Root className="ask-composer">
          <ComposerPrimitive.Input autoFocus={!!adapter} disabled={!adapter} maxRows={4} cancelOnEscape={false}
            aria-label="Your question" placeholder={adapter ? "Ask about Beavory" : "Chat is unavailable"} />
          <AuiIf condition={s => !s.thread.isRunning}>
            <ComposerPrimitive.Send disabled={!adapter} aria-label="Send">
              <svg aria-hidden width="20" height="20" viewBox="0 0 24 24"><path d="M12 20V4 M5 11l7-7 7 7" /></svg>
            </ComposerPrimitive.Send>
          </AuiIf>
          <AuiIf condition={s => s.thread.isRunning}>
            <ComposerPrimitive.Cancel aria-label="Stop writing">
              <svg aria-hidden width="20" height="20" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" /></svg>
            </ComposerPrimitive.Cancel>
          </AuiIf>
        </ComposerPrimitive.Root>
      </ThreadPrimitive.Root>
    </AssistantRuntimeProvider>
  );
}
