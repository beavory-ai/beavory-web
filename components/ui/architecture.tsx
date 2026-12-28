import Link from "next/link";

// The top face projects a 24 × 24 icon onto the same grid as the home illustrations.
export function Plate({ icon }: { icon: string }) {
  return (
    <g stroke="var(--bv-slate-500)" strokeLinejoin="round">
      <path d="M-88 0v14l88 44 88-44V0" fill="var(--bv-slate-800)" />
      <path d="M0 44v14l88-44V0" fill="var(--bv-code)" />
      <path d="M0-44 88 0 0 44-88 0Z" fill="var(--bv-slate-900)" />
      <path d="M-74 14l8 4m5 2.5 8 4" stroke="var(--bv-code-value)" strokeWidth="3" />
      <path d={icon} transform="matrix(2.2 1.1 -2.2 1.1 0 -26.4)" fill="none"
        stroke="var(--bv-code-value)" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

const layers = [
  ["Your code", "Define the tools, check who can use them and handle side effects in your own services.", "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"],
  ["Controller and Sessions", "One Controller owns one Agent. Create separate Sessions for each conversation and set the scope for each user or team.", "M2 3h14v10H8l-5 4v-4H2zM19 9h3v10h-2v3l-4-3h-6v-3"],
  ["Agent core", "The Agent calls the model, checks each tool’s input, runs your function and returns its result to the model.", "M3 12l9-9 9 9-9 9zM9 12l3-3 3 3-3 3z"],
  ["Plugins", "Add tools, save checkpoints or export traces through hooks on the Controller.", "M6 3v6m12-6v6M3 9h18v3a9 8 0 0 1-18 0zM12 20v3"],
  ["Model provider", "The model adapter sends requests to your chosen provider. Text in those requests goes to that provider.", "M6 18a5 5 0 1 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8H6z"],
];

export default function Architecture() {
  return (
    <section id="architecture" aria-labelledby="architecture-title">
      <div className="bv-inner split">
        <div>
          <h2 id="architecture-title">What runs where?</h2>
          <p className="lead">
            An Agent works on its own. Add a Controller when you need
            conversations or plugins that live beyond one call.
          </p>
          <div className="actions">
            <Link className="guide" href="/docs/agents">Agent loop →</Link>
            <Link className="guide" href="/docs/controller">Controller lifecycle →</Link>
          </div>
        </div>
        <figure className="layers">
          <dl>
            {layers.map(([title, detail, icon]) => (
              <div key={title}>
                <dt>
                  <svg viewBox="0 0 212 104" aria-hidden>
                    <g transform="translate(98 45)"><Plate icon={icon} /></g>
                    <path d="M186 50h24" stroke="var(--bv-link)" />
                    <circle cx="209" cy="50" r="3" fill="var(--bv-link)" />
                  </svg>
                  {title}
                </dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <figcaption>Example setup with a Controller</figcaption>
        </figure>
      </div>
    </section>
  );
}
