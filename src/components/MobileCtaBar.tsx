"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/**
 * Small-screen conversion bar. Appears once the hero is out of view and
 * steps aside while the membership or contact sections are on screen.
 */
export function MobileCtaBar() {
  const [visible, setVisible] = useState(false);
  const wa = whatsappLink();
  const tel = site.contact.phone.replace(/[^\d+]/g, "");

  useEffect(() => {
    const hero = document.getElementById("top");
    const hideFor = ["membership", "contact"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!hero) return;

    const state = { heroVisible: true, ctaSectionVisible: false };
    const visibleSections = new Set<Element>();
    const update = () => setVisible(!state.heroVisible && !state.ctaSectionVisible);

    const heroObs = new IntersectionObserver(([entry]) => {
      state.heroVisible = entry.isIntersecting;
      update();
    }, { threshold: 0.05 });
    const sectionObs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visibleSections.add(e.target);
        else visibleSections.delete(e.target);
      }
      state.ctaSectionVisible = visibleSections.size > 0;
      update();
    }, { rootMargin: "0px 0px -40% 0px" });

    heroObs.observe(hero);
    hideFor.forEach((el) => sectionObs.observe(el));
    return () => {
      heroObs.disconnect();
      sectionObs.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-3 backdrop-blur-sm transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <div className="flex gap-2">
        <Link href="/#membership" tabIndex={visible ? 0 : -1} className="btn btn-primary flex-1">
          Join now
        </Link>
        {tel && (
          <a
            href={`tel:${tel}`}
            tabIndex={visible ? 0 : -1}
            aria-label={`Call ${site.name}`}
            className="btn btn-outline w-12 shrink-0 px-0"
          >
            <Phone aria-hidden className="h-5 w-5" strokeWidth={1.75} />
          </a>
        )}
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={visible ? 0 : -1}
            aria-label="Message us on WhatsApp"
            className="btn btn-outline w-12 shrink-0 px-0"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        )}
      </div>
    </div>
  );
}
