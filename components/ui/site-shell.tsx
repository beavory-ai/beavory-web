import type { ReactNode } from "react";
import Nav from "./nav";
import "./site.css";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="site-shell">
      <Nav />
      {children}
    </div>
  );
}
