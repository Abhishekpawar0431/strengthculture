import Link from "next/link";
import { nav } from "@/config/content";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/whatsapp";
import { addressIsComplete, addressLines } from "@/lib/business";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  const c = site.contact;
  const social = site.social.filter((s) => s.href);
  const wa = whatsappLink();
  const year = new Date().getFullYear();

  return (
    <footer className={cn("border-t border-rule pb-28 pt-20 md:pb-10", site.showPhotos ? "bg-coal" : "bg-ink")}>
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark />
            <p className="mt-6 max-w-[34ch] text-mute">
              A strength gym for people who train with intent. Coached programs, honest standards and a floor that&apos;s
              ready when you are.
            </p>
            <Link href="/#membership" className="btn btn-primary mt-8">
              Join now
            </Link>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
            <h2 className="label text-white/60">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/85 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="label text-white/60">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-white/85">
              {c.phone && (
                <li>
                  <a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`} className="hover:text-white">
                    {c.phone}
                  </a>
                </li>
              )}
              {c.email && (
                <li>
                  <a href={`mailto:${c.email}`} className="break-all hover:text-white">
                    {c.email}
                  </a>
                </li>
              )}
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    WhatsApp
                  </a>
                </li>
              )}
              <li>
                <Link href="/#contact" className="hover:text-white">
                  {addressIsComplete ? addressLines[0] : "Address and hours"}
                </Link>
              </li>
            </ul>
          </div>

          {social.length > 0 && (
            <div className="md:col-span-2">
              <h2 className="label text-white/60">Follow</h2>
              <ul className="mt-4 space-y-2.5">
                {social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/*
          Faint wordmark, sized to the footer content width. The viewBox is the measured ink box of
          "STRENGTH CULTURE" in Big Shoulders Display 800 at 1000px (x 15.6 to 6528.4, 812.5 above to
          15.6 below the baseline), plus 40 units above and below. textLength pins the advance width,
          so a late-loading or fallback font is fitted to the same width instead of spilling out.
        */}
        <svg
          aria-hidden
          focusable="false"
          viewBox="15.625 -852.5 6512.75 908.125"
          className="mt-20 block h-auto w-full select-none overflow-visible text-white/[0.06] md:mt-24"
        >
          <text
            x="0"
            y="0"
            textLength="6550.5"
            lengthAdjust="spacingAndGlyphs"
            fill="currentColor"
            fontSize="1000"
            className="font-display font-extrabold"
          >
            STRENGTH CULTURE
          </text>
        </svg>

        <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-6 text-sm text-dim sm:flex-row sm:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {site.name}. All rights reserved.
              {site.established && ` Est. ${site.established}.`}
            </p>
            {site.demoMode && <p>Concept website, not the official site.</p>}
          </div>
          <a href="#main" className="hover:text-white">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
