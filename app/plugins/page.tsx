import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import SiteShell from "@/components/ui/site-shell";
import { Footer } from "@/components/ui/sections";
import Catalog from "./catalog";

export const metadata = pageMetadata(
  "/plugins",
  "Plugin marketplace | Beavory",
  "Browse, install and download Beavory plugins for workspace tools, code execution, logging and storage.",
);

export default function Plugins() {
  return (
    <SiteShell>
      <main className="bv-inner py-16">
        <p className="eyebrow">Beavory / Plugins</p>
        <h1>Plugin marketplace</h1>
        <p className="lead mb-10">
          Choose a plugin for your Controller. Follow its setup guide to register
          tools, log agent runs or save conversation history.
        </p>
        <Catalog />
        <Link className="guide mt-12" href="/docs/plugins/authoring">Build your own plugin →</Link>
      </main>
      <Footer />
    </SiteShell>
  );
}
