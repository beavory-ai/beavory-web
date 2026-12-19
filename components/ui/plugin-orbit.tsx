import { CoreDiagram } from "./pixel-art";
import Link from "next/link";

const EXTENSIONS = [
  ["Context", "/docs/plugins/plugins-and-hooks", "M1 2h14v10H8v2H6v1H4v-3H1zM3 4v6h10V4zM5 6h6v2H5z"],
  ["Tools", "/docs/tools", "M2 1h3v4h3V1h3v6H9v2H7v6H5V9H3V7H2zM12 8h3v7h-3z"],
  ["Providers", "/docs/reference/model-provider", "M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z"],
  ["Your plugin", "/docs/plugins/authoring", "M7 1h2v6h6v2H9v6H7V9H1V7h6z"],
  ["Storage", "/docs/integrations/storage", "M1 1h14v4H1zM1 6h14v4H1zM1 11h14v4H1zM3 2v2h2V2zM3 7v2h2V7zM3 12v2h2v-2z"],
  ["Policies", "/docs/plugins/examples", "M2 1h12v10h-2v2h-2v2H6v-2H4v-2H2zM4 3v7h2v2h4v-2h2V3zM7 5h2v5H7z"],
];

export default function PluginOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg">
      <CoreDiagram />
      {EXTENSIONS.map(([title, href, icon], i) => {
        const angle = i * 2 * Math.PI / EXTENSIONS.length;
        return (
          <Link
            key={href}
            href={href}
            style={{ left: `${50 - 40 * Math.cos(angle)}%`, top: `${50 - 38.5 * Math.sin(angle)}%` }}
            className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 bg-black px-1 py-2 text-[10px] whitespace-nowrap hover:text-accent focus-visible:outline-accent sm:text-xs"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-7 fill-fg group-hover:fill-accent motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 sm:size-9" shapeRendering="crispEdges">
              <path d={icon} fillRule="evenodd" />
            </svg>
            {title}
          </Link>
        );
      })}
    </div>
  );
}
