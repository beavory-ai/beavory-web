import { DocsLayout } from "fumadocs-ui/layouts/notebook";
import { GITHUB } from "@/lib/site";
import { source } from "@/lib/source";
import { LogoMark } from "@/components/ui/logo";
import DocsTabs from "@/components/ui/docs-tabs";

// Tabs share the header row; the sidebar still shows only the current tab's pages.
export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="fd-docs-tessera">
      <DocsLayout
      tree={source.getPageTree()}
      githubUrl={GITHUB}
      nav={{ mode: "auto", title: <LogoMark size={46} /> }}
      tabs={false}
      links={[{ type: "custom", children: <DocsTabs /> }]}
      themeSwitch={{ enabled: false }}
    >
      {children}
    </DocsLayout>
    </div>
  );
}
