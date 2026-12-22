"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/config/content";
import { images } from "@/config/site";
import { localityLabel } from "@/lib/business";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const line = (i: number) =>
    reduce
      ? {}
      : {
          initial: { y: "105%" },
          animate: { y: "0%" },
          transition: { duration: 1, delay: 0.25 + i * 0.12, ease },
        };

  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.8, delay, ease } };

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        {...(reduce
          ? {}
          : { initial: { scale: 1.06, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 1.8, ease } })}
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
      {/* Legibility scrim — darkens the lower third where the headline sits */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#080808_0%,rgba(8,8,8,0.7)_26%,rgba(8,8,8,0.05)_60%,rgba(8,8,8,0.45)_100%)]"
      />

      <div className="shell pb-8 pt-36 md:pb-12">
        <motion.p {...fade(0.1)} className="label mb-6 text-white/70 md:mb-8">
          Strength training gym{localityLabel && ` · ${localityLabel}`}
        </motion.p>

        <h1 id="hero-title" className="display text-[clamp(3.4rem,10.4vw,11.5rem)] text-white">
          {hero.lines.map((text, i) => (
            <span key={text} className={i === 1 ? "block overflow-hidden md:pl-[11vw]" : "block overflow-hidden"}>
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
