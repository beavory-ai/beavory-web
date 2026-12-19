import { pageMetadata, SITE_URL } from "@/lib/metadata";
import { GITHUB } from "@/lib/site";
import Backdrop from "@/components/ui/backdrop";
import Hero from "@/components/ui/hero";
import { Capabilities, Footer } from "@/components/ui/sections";
import SiteShell from "@/components/ui/site-shell";

export const metadata = pageMetadata(
  "/",
  "Tessar | Run AI agents in production",
  "Build AI agents with Tessar’s open-source TypeScript SDK. Connect tools and data, require human approval, recover saved work and trace runs with OpenTelemetry.",
);

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Tessar",
  url: SITE_URL,
  inLanguage: "en",
  description: metadata.description,
  about: {
    "@type": "SoftwareSourceCode",
    name: "Tessar",
    programmingLanguage: "TypeScript",
    codeRepository: GITHUB,
  },
};

// Shell padding (14px) + nav (12px padding top and bottom + 62px logo) = 100px above the hero.
const FIRST_SCREEN = "relative isolate -mx-[14px] -mt-[100px] flex min-h-svh flex-col py-[100px]";

export default function Home() {
  return (
    <SiteShell backdrop={false}>
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
        <div className={FIRST_SCREEN}>
          <Backdrop />
          <Hero />
        </div>
        <Capabilities />
      </main>
      <Footer backdrop={false} />
    </SiteShell>
  );
}
