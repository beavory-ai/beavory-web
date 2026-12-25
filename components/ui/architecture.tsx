export default function Architecture() {
  return (
    <figure className="architecture-map dotted">
      <svg viewBox="0 0 520 358" aria-hidden fill="none">
        <rect x="22" y="80" width="476" height="176" rx="18" fill="var(--bv-surface)" stroke="var(--bv-border-strong)" strokeDasharray="4 5" />
        <g className="wires">
          <path id="connections" d="M260 56V104Q260 126 238 126H124Q103 126 103 144 M156 178H202 M318 178H364 M126 290V212 M260 212V290 M394 290V212" />
          <use href="#connections" className="moving" />
        </g>
        <g className="map-nodes">
          <rect x="186" y="8" width="148" height="48" rx="10" />
          <rect x="50" y="144" width="106" height="68" rx="10" />
          <rect x="364" y="144" width="106" height="68" rx="10" />
          <rect x="202" y="144" width="116" height="68" rx="10" className="agent-node" />
          <rect x="27" y="290" width="466" height="56" rx="10" />
        </g>
        <g textAnchor="middle">
          <text x="260" y="38">Your app</text>
          <text x="100" y="114" className="map-label">Controller</text>
          <text x="103" y="184">Session</text>
          <text x="260" y="184">Agent</text>
          <text x="417" y="184">Tools</text>
          <text x="260" y="324">Plugins</text>
          <text x="126" y="324" className="map-label">Storage</text>
          <text x="394" y="324" className="map-label">Workspace</text>
        </g>
      </svg>
      <figcaption>One Controller owns one Agent. Sessions keep conversations separate.</figcaption>
    </figure>
  );
}
