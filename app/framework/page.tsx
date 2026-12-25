import Hero from "@/components/ui/hero";
import { Capabilities, Footer } from "@/components/ui/sections";
import SiteShell from "@/components/ui/site-shell";
import { pageMetadata, SITE_URL } from "@/lib/metadata";
import { GITHUB } from "@/lib/site";

export const metadata = pageMetadata(
  "/framework",
  "Beavory | Open-source TypeScript framework for AI agents",
  "Build AI agents with Beavory’s open-source TypeScript framework. Connect tools and data, require human approval, recover saved work and trace runs with OpenTelemetry.",
);

const framework = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Beavory",
  url: new URL("/framework", SITE_URL).href,
  description: metadata.description,
  programmingLanguage: "TypeScript",
  codeRepository: GITHUB,
};

export default function Framework() {
  return (
    <SiteShell>
      <main className="bv-homepage framework">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(framework).replace(/</g, "\\u003c") }} />
        <Hero />
        <Capabilities />
      </main>
      <Footer />
    </SiteShell>
  );
}
