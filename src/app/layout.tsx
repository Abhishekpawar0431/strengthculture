import type { Metadata, Viewport } from "next";
import "./globals.css";
import { display, sans } from "./fonts";
import { site } from "@/config/site";
import { localityLabel } from "@/lib/business";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileCtaBar } from "@/components/MobileCtaBar";

/* Local search: once the city (and area) are set in the site config, they are
   added to the title, description and keywords. */
const city = site.contact.address.city;
const area = site.contact.address.area;
const title = `${site.name} — Strength Training Gym${localityLabel ? ` in ${localityLabel}` : ""}`;
const description = localityLabel ? `${site.description} Visit us in ${localityLabel}.` : site.description;
const keywords = [
  ...site.keywords,
  ...(city ? [`gym in ${city}`, `strength training in ${city}`, `personal trainer in ${city}`] : []),
  ...(area ? [`gym in ${area}`, `gym near ${area}`] : []),
];
const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name} — Built by strength. Defined by discipline.`,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description,
  keywords,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Built by strength. Defined by discipline.`,
    description,
    locale: site.locale,
    url: "/",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  // demoMode: keep the concept site out of search results until the gym approves it.
  robots: site.demoMode ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileCtaBar />
      </body>
    </html>
  );
}
