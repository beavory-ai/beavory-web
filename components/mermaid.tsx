import { renderMermaidSVG } from "beautiful-mermaid";
import { parseChart, trimHeight } from "@/lib/graph-run.mjs";
import { GraphRun } from "./graph-run";
import "./graph-run.css";

const WEB_FONT = /@import url\([^)]*\);/;
const PADDING = 12;
const FLOWCHART = /^flowchart /;
const COLORS = {
  bg: "var(--color-fd-background)",
  fg: "var(--color-fd-foreground)",
  line: "var(--color-fd-muted-foreground)",
  muted: "var(--color-fd-muted-foreground)",
  accent: "var(--color-fd-primary)",
  surface: "var(--color-fd-card)",
  border: "var(--color-fd-border)",
};

/** Draws a `mermaid` block while the site builds. A block with example runs becomes one you can step through. */
export function Mermaid({ chart }: { chart: string }) {
  const { caption, source, runs } = parseChart(chart);
  const drawn = renderMermaidSVG(source, { ...COLORS, font: "Inter", padding: PADDING, transparent: true }).replace(WEB_FONT, "");
  const svg = FLOWCHART.test(source) ? trimHeight(drawn, PADDING) : drawn;
  if (runs.length) return <GraphRun svg={svg} caption={caption} runs={runs} />;
  return (
    <div
      role="img"
      aria-label={caption}
      className="graph-run not-prose my-6 overflow-x-auto rounded-xl border bg-fd-card/40 p-4"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
