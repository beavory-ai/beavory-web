import type { Metadata } from "next";

export const SITE_URL = new URL(process.env.BEAVORY_SITE_URL ?? "https://beavory.beavory.workers.dev").origin;
const SOCIAL_IMAGE = {
  url: `${SITE_URL}/beavory-social.png`,
  width: 1200,
  height: 630,
  alt: "Beavory — Open-source TypeScript framework for AI agents",
};

export function pageMetadata(path: string, title: string, description?: string): Metadata {
  const url = new URL(path, SITE_URL).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Beavory", url, title, description, images: [SOCIAL_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SOCIAL_IMAGE] },
  };
}
