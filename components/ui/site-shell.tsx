import Link from "next/link";
import type { ReactNode } from "react";
import { ANNOUNCEMENT } from "@/lib/announcement";
import Ask from "./ask";
import Nav from "./nav";
import "./site.css";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="site-shell">
      <Nav />
      {ANNOUNCEMENT && (
        <aside className="announcement" aria-label="Announcement">
          <p>{ANNOUNCEMENT.text} <Link href={ANNOUNCEMENT.href}>{ANNOUNCEMENT.link}</Link></p>
        </aside>
      )}
      {children}
      <Ask />
    </div>
  );
}
