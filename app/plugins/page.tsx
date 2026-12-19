import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import Catalog from "./catalog";
import { CoreDiagram } from "@/components/ui/pixel-art";
import { Footer } from "@/components/ui/sections";
import SiteShell from "@/components/ui/site-shell";

export const metadata = pageMetadata(
  "/plugins",
  "Plugin marketplace | Tessar",
  "Browse, install and download Tessar plugins for workspace tools, code execution, logging and storage.",
);

export default function Plugins() {
  return (
    <SiteShell backdrop={false}>
      <main className="-mx-[14px] flex-1 bg-black">
        <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-10">
          <div className="flex items-center justify-between gap-10 py-14">
            <div>
              <p className="mb-6 text-xs tracking-[0.16em] text-[#ff8957] uppercase">✦ Official plugins</p>
              <h1 className="font-display text-[clamp(46px,6vw,88px)] font-medium uppercase leading-[0.94] tracking-tight">
                Plugin <span className="text-accent">marketplace</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-6 text-fg/70">
                Choose a plugin for your Controller. Follow its setup guide to register
                tools, log agent runs or save conversation history.
              </p>
            </div>
            <div className="hidden w-60 shrink-0 lg:block"><CoreDiagram /></div>
          </div>
          <Catalog />
          <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-fg/15 pt-10">
            <h2 className="font-display text-4xl uppercase">Need something different?</h2>
            <Link className="text-xs tracking-widest text-[#ff8957] uppercase hover:text-white" href="/docs/plugins/authoring">
              Build your own plugin ↗
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </SiteShell>
  );
}
