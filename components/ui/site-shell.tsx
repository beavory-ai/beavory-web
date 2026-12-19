import type { ReactNode } from "react";
import Backdrop from "@/components/ui/backdrop";
import Nav from "@/components/ui/nav";

export default function SiteShell({ children, backdrop = true }: { children: ReactNode; backdrop?: boolean }) {
  return (
    <>
      <div className="frame" />
      <div className="site-shell relative isolate flex min-h-svh flex-col p-[14px]">
        {backdrop && <Backdrop />}
        <Nav />
        {children}
      </div>
    </>
  );
}
