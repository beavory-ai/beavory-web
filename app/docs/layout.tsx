import { DocsLayout } from "fumadocs-ui/layouts/notebook";
import { GITHUB } from "@/lib/site";
import { source } from "@/lib/source";
import { LogoMark } from "@/components/ui/logo";

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="fd-docs-tessera">
      <DocsLayout
      tree={source.getPageTree()}
      githubUrl={GITHUB}
      nav={{ mode: "auto", title: <LogoMark size={46} /> }}
      links={[
        { text: "Getting Started", url: "/docs/getting-started", active: "nested-url" },
        { text: "Concepts", url: "/docs/concepts", active: "nested-url" },
        { text: "Guides", url: "/docs/guides", active: "nested-url" },
        { text: "Reference", url: "/docs/reference", active: "nested-url" },
      ]}
      themeSwitch={{ enabled: false }}
    >
      {children}
    </DocsLayout>
    </div>
  );
}
