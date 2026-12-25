import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/notebook/page";
import { findNeighbour } from "fumadocs-core/page-tree";
import mdxComponents from "@/lib/mdx-components";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/metadata";
import { source } from "@/lib/source";

export const dynamicParams = false;

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: PageProps<"/docs/[[...slug]]">) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();

  const section = page.url.startsWith("/docs/reference/") ? "API Reference" : "Docs";
  return pageMetadata(page.url, `${page.data.title} | Beavory ${section}`, page.data.description);
}

export default function Page({ params }: PageProps<"/docs/[[...slug]]">) {
  return (
    <Suspense
      fallback={
        <DocsPage>
          <DocsBody>
            <p role="status">Loading documentation…</p>
          </DocsBody>
        </DocsPage>
      }
    >
      <DocContent params={params} />
    </Suspense>
  );
}

async function DocContent({ params }: Pick<PageProps<"/docs/[[...slug]]">, "params">) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage toc={page.data.toc} footer={{ items: findNeighbour(source.getPageTree(), page.url) }}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}
