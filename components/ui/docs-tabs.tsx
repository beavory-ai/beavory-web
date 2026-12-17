"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Each tab is a root folder in content/docs; Docs owns every /docs page the others do not.
const TABS = [
  { title: "Docs", url: "/docs", section: "" },
  { title: "Plugins", url: "/docs/plugins/plugins-and-hooks", section: "/docs/plugins" },
  { title: "Integrations", url: "/docs/integrations/openai", section: "/docs/integrations" },
  { title: "Reference", url: "/docs/reference/agent", section: "/docs/reference" },
];

const inSection = (pathname: string, section: string) =>
  pathname === section || pathname.startsWith(section + "/");

export default function DocsTabs() {
  const pathname = usePathname();
  const active = TABS.find((tab) => tab.section && inSection(pathname, tab.section)) ?? TABS[0];

  return (
    <nav aria-label="Documentation sections" className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {TABS.map((tab) => (
        <Link
          key={tab.url}
          href={tab.url}
          aria-current={tab === active ? "page" : undefined}
          className="text-sm text-fd-muted-foreground transition-colors hover:text-fd-accent-foreground aria-[current=page]:text-fd-primary"
        >
          {tab.title}
        </Link>
      ))}
    </nav>
  );
}
