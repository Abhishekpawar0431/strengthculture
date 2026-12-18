import Image from "next/image";
import Link from "next/link";
import { trainers } from "@/config/site";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./ui/SectionLabel";
import { PlaceholderTag } from "./ui/Placeholder";

export function Trainers() {
  const anyPlaceholder = trainers.some((t) => t.placeholder);

  return (
    <section id="trainers" aria-labelledby="trainers-title" className="bg-ink py-24 md:py-36">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel>Trainers</SectionLabel>
            <h2 id="trainers-title" className="display h-lg mt-7">
              Coached, not just supervised.
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8 md:pt-14">
            <p className="text-mute">
              Our coaches write the programs and run the floor. Ask any of them for a form check — that&apos;s what
              they&apos;re here for.
            </p>
            {anyPlaceholder && (
              <p className="mt-4 text-sm text-dim">
                <PlaceholderTag className="mr-2" />
                Coach names, photos and bios are added in the site config.
              </p>
            )}
          </div>
        </div>

        <ul className="mt-16 grid gap-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-8">
          {trainers.map((t, i) => (
            <li key={`${t.role}-${i}`} className={cn("group", i === 1 && "lg:mt-24", i === 2 && "lg:mt-10")}>
              <article>
                <div className="relative aspect-[4/5] overflow-hidden bg-coal">
                  <Image
                    src={t.image.src}
                    alt={t.image.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4 border-t border-rule pt-4">
                  <div>
                    <p className="label text-white/70">{t.role}</p>
                    <h3 className="mt-2 font-display text-[2rem] font-extrabold uppercase leading-none">{t.name}</h3>
                  </div>
                  {t.placeholder && <PlaceholderTag className="mt-1 shrink-0" />}
                </div>
                <p className="mt-3 text-sm text-white/70">{t.focus.join(", ")}</p>
                <p className="mt-3 max-w-[40ch] text-[0.95rem] leading-relaxed text-mute">{t.bio}</p>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-rule pt-8">
          <p className="max-w-[44ch] text-white/85">Want a coach in your corner? Personal training starts with a conversation.</p>
          <Link href="/#contact" className="btn btn-outline">
            Talk to a coach
          </Link>
        </div>
      </div>
    </section>
  );
}
