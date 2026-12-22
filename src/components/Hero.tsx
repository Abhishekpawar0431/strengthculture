"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/config/content";
import { images, site } from "@/config/site";
import { cn } from "@/lib/cn";
import { BarbellPlate } from "./ui/BarbellPlate";
import { localityLabel } from "@/lib/business";

const ease = [0.22, 1, 0.36, 1] as const;

/** Under "reduce motion" the same animations run instantly. They are never removed: the server renders
 *  the starting state, so dropping them would leave the hero invisible for those visitors. */
const instant = { duration: 0 };

export function Hero() {
  const reduce = useReducedMotion();

  const line = (i: number) => ({
    initial: { y: "105%" },
    animate: { y: "0%" },
    transition: reduce ? instant : { duration: 1, delay: 0.25 + i * 0.12, ease },
  });

  const fade = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: reduce ? instant : { duration: 0.8, delay, ease },
  });

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className={cn("relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink", !site.showPhotos && "grain")}
    >
      {site.showPhotos ? (
        <>
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={reduce ? instant : { duration: 1.8, ease }}
      >
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%] brightness-[1.18] contrast-[1.05] md:object-[50%_45%]"
        />
      </motion.div>
      {/* Legibility: an even dark layer over the whole photo, then a scrim that darkens the lower part where the headline sits */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/50" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#080808_0%,rgba(8,8,8,0.7)_26%,rgba(8,8,8,0.05)_60%,rgba(8,8,8,0.45)_100%)]"
      />
        </>
      ) : (
        /* No-photo hero: the headline is the visual. A large, cropped plate drawn in
           thin dark-grey lines sits to the right (above the headline on phones). */
        <motion.div
          aria-hidden
          className="absolute -z-10 text-[#262626] max-md:-right-[62vw] max-md:top-[7svh] max-md:w-[128vw] md:max-lg:-right-[44vw] md:max-lg:top-[5svh] md:max-lg:w-[96vw] lg:-right-[10vw] lg:top-1/2 lg:h-[118%] lg:-translate-y-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduce ? instant : { duration: 1.6, delay: 0.2, ease }}
        >
          <BarbellPlate className="aspect-square h-auto w-full lg:h-full lg:w-auto" />
        </motion.div>
      )}

      <div className="shell pb-8 pt-36 md:pb-12">
        <motion.p {...fade(0.1)} className="label mb-6 text-white/70 md:mb-8">
          Strength training gym{localityLabel && ` · ${localityLabel}`}
        </motion.p>

        <h1 id="hero-title" className="display text-[clamp(3.4rem,8.4vw,9.25rem)] text-white">
          {hero.lines.map((text, i) => (
            <span key={text} className={i === 1 ? "block overflow-hidden md:pl-[min(11vw,8rem)]" : "block overflow-hidden"}>
              <motion.span className="block pb-[0.04em]" {...line(i)}>
                {text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          {...fade(0.85)}
          className="mt-10 grid gap-8 border-t border-white/15 pt-7 md:mt-14 md:grid-cols-12 md:items-end"
        >
          <p className="max-w-[46ch] text-[1.02rem] leading-relaxed text-white/75 md:col-span-6 lg:col-span-5">
            {hero.intro}
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end lg:col-span-7">
            <Link href="/#programs" className="btn btn-outline">
              Explore programs
            </Link>
            <Link href="/#membership" className="btn btn-primary">
              Join the culture
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
