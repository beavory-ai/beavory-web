const COMMENT = /^%% (.+)$/;
const FRAME = /^(step|pause|answer|end) (.+?) \| (.*?) \| (.+)$/;
const START = "start";
const JOIN = /^join/;

/**
 * Reads a `mermaid` block. Comment lines carry what a drawing cannot show, so GitHub still draws the plain graph:
 * `%% what it shows`, then for each example run `%% run name` and its `%% step nodes | field = value; ... | note`.
 * `pause` is a step that waits for a person, `answer` is that step once answered and `end` names the final node.
 */
export function parseChart(chart) {
  const lines = chart.split(/\r?\n/);
  const comments = lines.flatMap((line) => COMMENT.exec(line)?.[1] ?? []);
  const [caption, ...rest] = comments;
  if (!caption) throw new Error(`A mermaid block needs a first line "%% what it shows": ${chart.slice(0, 80)}`);
  const runs = [];
  for (const line of rest) {
    if (line.startsWith("run ")) {
      runs.push({ name: line.slice(4), frames: [] });
      continue;
    }
    const match = FRAME.exec(line);
    if (!match || !runs.length) throw new Error(`Not a run, step, pause, answer or end line: ${line}`);
    const [, kind, nodes, state, note] = match;
    runs.at(-1).frames.push({ kind, nodes: nodes.split(", "), state: state ? state.split("; ") : [], note });
  }
  return { caption, source: lines.filter((line) => !COMMENT.test(line)).join("\n"), runs };
}

/** Cuts the empty space that beautiful-mermaid leaves below a graph drawn from left to right. */
export function trimHeight(svg, padding) {
  const boxes = [...svg.matchAll(/<rect [^>]*?\by="([\d.]+)"[^>]*? height="([\d.]+)"/g)].map(([, y, height]) => Number(y) + Number(height));
  const lines = [...svg.matchAll(/<polyline [^>]*?\bpoints="([^"]+)"/g)].flatMap(([, points]) => points.split(" ").map((point) => Number(point.split(",")[1])));
  const height = Math.max(...boxes, ...lines) + padding;
  return svg.replace(/(viewBox="0 0 [\d.]+ )[\d.]+(" width="[\d.]+" height=")[\d.]+/, `$1${height}$2${height}`);
}

/**
 * The state of each node and edge at `index`: active now, done before, or neither. Edges are "from>to".
 * @param {{ kind: string, nodes: string[] }[]} frames
 * @param {number} index
 * @param {(string | undefined)[][]} edges
 * @returns {{ nodes: Record<string, string>, arrows: Record<string, string> }}
 */
export function highlight(frames, index, edges) {
  const nodes = {}, arrows = {};
  const ran = new Set([START]);
  let before = [START];
  for (let i = 0; i <= index; i++) {
    const state = i < index ? "done" : frames[i].kind === "pause" ? "paused" : "active";
    const now = frames[i].nodes;
    for (const [from, to] of edges) {
      const arrived = JOIN.test(from) ? now.includes(to) : now.includes(to) && before.includes(from);
      // A fan-in's arrow is reached as soon as its source has run, while the others may still be running.
      const waiting = JOIN.test(to) && before.includes(from);
      if (!arrived && !waiting) continue;
      arrows[`${from}>${to}`] = i < index ? "done" : "active";
      if (JOIN.test(to)) nodes[to] = edges.every(([source, target]) => target !== to || ran.has(source)) ? "done" : "waiting";
    }
    for (const node of now) nodes[node] = state;
    for (const node of now) ran.add(node);
    before = now;
  }
  nodes[START] = "done";
  return { nodes, arrows };
}
