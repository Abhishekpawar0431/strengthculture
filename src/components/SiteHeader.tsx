"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/config/content";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const wa = whatsappLink();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Background lives on its own layer: a backdrop-filter on <header> would trap the fixed mobile menu inside it */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-0 h-[var(--header-h)] border-b transition-[background-color,border-color] duration-300",
          scrolled || open ? "border-white/10 bg-ink/95 backdrop-blur-sm" : "border-transparent",
        )}
      />
      <div className="shell relative flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/#top" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="label relative py-2 text-white/75 transition-colors hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#membership" className="btn btn-primary hidden min-h-[2.75rem] px-5 sm:inline-flex">
            Join now
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.5} /> : <Menu className="h-6 w-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-ink lg:hidden"
          >
            <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-6">
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-white/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="display flex items-baseline justify-between py-4 text-[2.6rem] text-white"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 grid gap-3">
                <Link href="/#membership" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                  Join now
                </Link>
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full">
                    Message us on WhatsApp
                  </a>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
