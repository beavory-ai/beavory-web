import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "../public/web/beavory.css";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Beavory | Open-source TypeScript framework for AI agents",
  description: "Build AI agents for Node.js apps and command-line tools. Add plugins, save conversations and trace agent runs.",
  icons: { icon: { url: "/icons/favicon.svg", type: "image/svg+xml" } },
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="en" className={`${inter.variable} ${manrope.variable} antialiased`} suppressHydrationWarning>
    <body className="flex min-h-svh flex-col" suppressHydrationWarning>
      <RootProvider
        theme={{ attribute: ["class", "data-theme"] }}
        search={{ options: { type: "static", api: "/api/search.json" } }}
      >
        {children}
      </RootProvider>
    </body>
  </html>
);

export default RootLayout;
