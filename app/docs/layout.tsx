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
      tabMode="navbar"
      themeSwitch={{ enabled: false }}
    >
      {children}
    </DocsLayout>
    </div>
  );
}
