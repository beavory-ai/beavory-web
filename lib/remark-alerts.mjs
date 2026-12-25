const TYPES = { NOTE: "info", TIP: "idea", IMPORTANT: "info", WARNING: "warn", CAUTION: "error" };
const MARKER = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/;

/** Turns GitHub alerts (`> [!NOTE]`) into Fumadocs callouts, so the guide reads well on both sites. */
export function remarkAlerts() {
  return function visit(node) {
    for (const child of node.children ?? []) {
      visit(child);
      const text = child.type === "blockquote" && child.children[0]?.children?.[0];
      const marker = text && text.type === "text" && MARKER.exec(text.value);
      if (!marker) continue;
      text.value = text.value.slice(marker[0].length);
      child.type = "mdxJsxFlowElement";
      child.name = "Callout";
      child.attributes = [{ type: "mdxJsxAttribute", name: "type", value: TYPES[marker[1]] }];
    }
  };
}
