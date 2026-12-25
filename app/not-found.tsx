import Link from "next/link";
import SiteShell from "@/components/ui/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <main className="px-8 py-24 text-center">
        <h1>404 · Page not found</h1>
        <Link href="/" className="mt-8 inline-block underline">Back home</Link>
      </main>
    </SiteShell>
  );
}
