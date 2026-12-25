import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";
import { source } from "@/lib/source";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/framework", "/plugins", ...source.getPages().map((page) => page.url)];
  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
