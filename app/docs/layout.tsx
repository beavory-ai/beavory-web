import { DocsLayout } from "fumadocs-ui/layouts/notebook";
import { GITHUB } from "@/lib/site";
import { sidebarTree } from "@/lib/source";
import { Wordmark } from "@/components/ui/logo";
import DocsTabs from "@/components/ui/docs-tabs";

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout
      tree={sidebarTree}
      githubUrl={GITHUB}
      nav={{ mode: "auto", title: <Wordmark /> }}
      tabs={false}
      links={[{ type: "custom", children: <DocsTabs /> }]}
      themeSwitch={{ mode: "light-dark-system" }}
    >
      {children}
    </DocsLayout>
  );
}
