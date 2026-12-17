import Hero from "@/components/ui/hero";
import { CallToAction, Footer, HowItRuns } from "@/components/ui/sections";
import SiteShell from "@/components/ui/site-shell";

// Shell padding (14px) + nav (12px padding top and bottom + 62px logo) = 100px above the hero.
const FIRST_SCREEN = "flex min-h-[calc(100svh-100px)] flex-col";

export default function Home() {
  return (
    <SiteShell>
      <div className={FIRST_SCREEN}>
        <Hero />
      </div>
      <HowItRuns />
      <CallToAction />
      <Footer />
    </SiteShell>
  );
}
