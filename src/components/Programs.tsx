"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { programs, type Program } from "@/config/content";
import { site } from "@/config/site";
import { selectInterest } from "@/lib/interest";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./ui/SectionLabel";

function AskLink({ program, className = "btn btn-quiet min-h-0 py-1" }: { program: Program; className?: string }) {
  return (
    <Link href="/#contact" onClick={() => selectInterest(program.name)} className={className}>
      Ask about {program.name.toLowerCase()}
    </Link>
  );
}

export function Programs() {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const baseId = useId();
  const current = programs[active];

  return (
    <section id="programs" aria-labelledby="programs-title" className="border-t border-rule bg-ink py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel>Training programs</SectionLabel>
            <h2 id="programs-title" className="display h-lg mt-7">
              Six ways in.
              <br />
              One standard.
            </h2>
          </div>
          <p className="max-w-[42ch] text-mute md:col-span-4 md:col-start-9">
            Every program is coached, progressive and written around a clear goal. Pick the one that fits where you are now
            — you can change direction as you get stronger.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          {/* Index */}
          <ul className="md:col-span-7" aria-label="Programs">
            {programs.map((p, i) => {
              const isActive = i === active;
              const isOpen = openMobile === i;
              const panelId = `${baseId}-panel-${i}`;
              return (
                <li key={p.id} className="border-t border-rule last:border-b">
                  {/* Desktop row: hover/focus swaps the image panel */}
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group hidden w-full items-baseline justify-between gap-6 py-5 text-left md:flex"
                  >
                    <span
                      className={cn(
                        "display text-[clamp(2.4rem,4.6vw,4.6rem)] transition-colors duration-300",
                        isActive ? "text-white" : "text-white/50 group-hover:text-white/75",
                      )}
                    >
                      {p.name}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "h-3 w-3 shrink-0 bg-white transition-transform duration-300",
                        isActive ? "scale-100" : "scale-0",
                      )}
                    />
                  </button>

                  {/* Mobile row: accordion */}
                  <button
                    type="button"
                    onClick={() => setOpenMobile(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left md:hidden"
                  >
                    <span className={cn("display text-[2.35rem] transition-colors", isOpen ? "text-white" : "text-white/55")}>
                      {p.name}
                    </span>
                    <Plus
                      aria-hidden
                      strokeWidth={1.5}
                      className={cn("h-6 w-6 shrink-0 transition-transform duration-300", isOpen && "rotate-45 text-white")}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden md:hidden"
                      >
                        <div className="pb-8">
                          {site.showPhotos && (
                            <div className="relative mb-5 aspect-[16/11] overflow-hidden bg-coal">
                              <Image src={p.image.src} alt={p.image.alt} fill sizes="100vw" className="object-cover" />
                            </div>
                          )}
                          <p className="text-mute">{p.summary}</p>
                          <p className="mt-3 text-sm text-white">
                            <span className="label mr-2 text-white/60">For</span>
                            {p.forWho}
                          </p>
                          <div className="mt-5">
                            <AskLink program={p} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Sticky preview panel (desktop): a text panel without photos, the photo panel with them */}
          {!site.showPhotos ? (
            <div className="hidden md:col-span-5 md:block">
              <div aria-live="polite" className="sticky top-[calc(var(--header-h)+2rem)] border-t-2 border-white pt-8">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.id}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="label text-white/50">
                      {String(active + 1).padStart(2, "0")} / {String(programs.length).padStart(2, "0")}
                    </p>
                    <h3 className="display mt-5 text-[clamp(2.5rem,3.8vw,3.75rem)]">{current.name}</h3>
                    <p className="mt-6 max-w-[44ch] text-[1.1rem] leading-relaxed text-white/85">{current.summary}</p>
                    <p className="mt-8 border-t border-rule pt-5 text-[0.95rem] text-mute">
                      <span className="label mr-2 text-white/60">For</span>
                      {current.forWho}
                    </p>
                    <AskLink program={current} className="btn btn-outline mt-8" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          ) : (
          <div className="hidden md:col-span-5 md:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-coal">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.id}
                    className="absolute inset-0"
                    initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={current.image.src}
                      alt={current.image.alt}
                      fill
                      sizes="(min-width: 768px) 40vw, 0px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                {/* Preload the rest so swaps are instant */}
                <div aria-hidden className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
                  {programs.map((p) =>
                    p.id === current.id ? null : (
                      <Image key={p.id} src={p.image.src} alt="" width={640} height={800} loading="lazy" />
                    ),
                  )}
                </div>
              </div>
              <div aria-live="polite" className="mt-6 max-w-[48ch]">
                <p className="text-[1.02rem] leading-relaxed text-white/85">{current.summary}</p>
                <p className="mt-3 text-sm text-mute">
                  <span className="label mr-2 text-white/60">For</span>
                  {current.forWho}
                </p>
                <div className="mt-6">
                  <AskLink program={current} />
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
