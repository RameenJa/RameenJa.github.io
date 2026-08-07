import type { Metadata } from "next";
import { Bodoni_Moda, Archivo } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Grain from "@/components/Grain";
import ScrollProgress from "@/components/ScrollProgress";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { contentIsReal, person, siteUrl } from "@/content/site";

// Didone display against a newsprint grotesque. Two families, real contrast axis.
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${person.name} — ${person.roles.join(" & ")}`,
    template: `%s — ${person.name}`,
  },
  description: person.strapline,
  openGraph: {
    title: `${person.name} — ${person.roles.join(" & ")}`,
    description: person.strapline,
    url: siteUrl,
    siteName: person.name,
    images: [{ url: "/photos/headshots/headshot-01.jpg", width: 1000, height: 1500 }],
    type: "profile",
  },
  twitter: { card: "summary_large_image" },
  // Not indexable until the placeholder credits and stock photography are
  // replaced. See `contentIsReal` in content/site.ts.
  robots: contentIsReal
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${archivo.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[500] focus:rounded focus:bg-[var(--color-accent-ink)] focus:px-4 focus:py-2 focus:text-[var(--color-espresso)]"
        >
          Skip to content
        </a>
        <Grain />
        <ScrollProgress />
        <CustomCursor />
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
