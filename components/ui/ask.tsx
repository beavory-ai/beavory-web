import Image from "next/image";
import Link from "next/link";

const QUESTIONS = [
  ["Where does our data live?", "/docs/storage"],
  ["How does a person approve an action?", "/docs/sessions/suspend-and-resume"],
  ["What happens when a server goes down?", "/docs/sessions/errors-and-retries"],
  ["How do I run my first agent?", "/docs/quick-start"],
];

// Only the interface: no assistant answers yet, so the questions lead to the docs.
export default function Ask() {
  return (
    <>
      <button type="button" className="ask-open" popoverTarget="ask">
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24"><path d="M3 4h18v13H9l-6 4z M8 9h8 M8 13h4" /></svg>
        Ask Beavory
      </button>
      <div id="ask" popover="auto" role="dialog" aria-labelledby="ask-title">
        <header>
          <Image src="/logo/beavory-paddle-yellow.svg" alt="" width={28} height={28} />
          <h2 id="ask-title">Ask Beavory</h2>
          <small>Coming soon</small>
          <button type="button" popoverTarget="ask" popoverTargetAction="hide" aria-label="Close">
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24"><path d="M6 6l12 12 M18 6 6 18" /></svg>
          </button>
        </header>
        <div className="ask-messages">
          <p>The assistant cannot answer yet. These pages cover what people ask first.</p>
          <ul>
            {QUESTIONS.map(([question, href]) => (
              <li key={href}><Link href={href}>{question}</Link></li>
            ))}
          </ul>
        </div>
        <div className="ask-composer">
          <textarea rows={2} disabled aria-label="Your question" placeholder="Ask about Beavory" />
          <button type="button" disabled aria-label="Send">
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24"><path d="M12 20V4 M5 11l7-7 7 7" /></svg>
          </button>
        </div>
      </div>
    </>
  );
}
