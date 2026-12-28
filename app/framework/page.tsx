import Hero from "@/components/ui/hero";
import { Capabilities, Footer } from "@/components/ui/sections";
import SiteShell from "@/components/ui/site-shell";
import { pageMetadata, SITE_URL } from "@/lib/metadata";
import { GITHUB } from "@/lib/site";
import "@/components/ui/framework.css";

export const metadata = pageMetadata(
  "/framework",
  "Beavory | Open-source TypeScript framework for AI agents",
  "Build TypeScript agents in Node.js. See how Beavory handles interrupted payments, approvals across restarts, per-user sandboxes and tool calls in Code Mode.",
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
