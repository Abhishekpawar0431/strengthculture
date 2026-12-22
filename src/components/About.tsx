import Image from "next/image";
import { about } from "@/config/content";
import { images, site } from "@/config/site";
import { SectionLabel } from "./ui/SectionLabel";
import { RevealImage } from "./ui/RevealImage";

/** No-photo layout: full-width type, with the three principles set large. */
function AboutText() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-coal py-24 md:py-36">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <SectionLabel>About {site.name}</SectionLabel>
            <h2 id="about-title" className="display h-lg mt-7 max-w-[14ch]">
              {about.heading}
            </h2>
          </div>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-mute md:col-span-4 md:col-start-9 md:pt-16">
            {about.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        <ol className="mt-16 border-t border-white/20 md:mt-24">
          {about.principles.map((item, i) => (
            <li
              key={item.term}
              className="grid gap-3 border-b border-white/20 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-11"
            >
              <span className="label text-white/45 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display text-[clamp(2.3rem,5.4vw,5.25rem)] md:col-span-7">{item.term}</h3>
              <p className="max-w-[38ch] text-[1.02rem] leading-relaxed text-mute md:col-span-4">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  if (!site.showPhotos) return <AboutText />;
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-ink py-24 md:py-36">
      <div className="shell grid gap-14 md:grid-cols-12 md:gap-8">
        {/* Image stack — sits left, breaks the grid with an overlapping detail */}
        <div className="relative md:col-span-6 lg:col-span-6">
          <RevealImage className="relative aspect-[4/5] w-[86%] overflow-hidden bg-coal md:w-full">
            <Image
              src={images.aboutMain.src}
              alt={images.aboutMain.alt}
              fill
              sizes="(min-width: 768px) 46vw, 86vw"
              className="object-cover object-[40%_50%]"
            />
          </RevealImage>
          <div className="absolute -bottom-10 right-0 aspect-[3/4] w-[44%] overflow-hidden border-[6px] border-ink bg-coal md:-bottom-16 md:-right-12 md:w-[42%] lg:-right-20">
            <Image
              src={images.aboutDetail.src}
              alt={images.aboutDetail.alt}
              fill
              sizes="(min-width: 768px) 20vw, 44vw"
              className="object-cover object-[35%_50%]"
            />
          </div>
        </div>

        <div className="pt-6 md:col-span-5 md:col-start-8 md:pt-24">
          <SectionLabel>About {site.name}</SectionLabel>
          <h2 id="about-title" className="display h-md mt-7 max-w-[14ch]">
            {about.heading}
          </h2>
          <div className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-mute">
            {about.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <dl className="mt-12 border-t border-rule">
            {about.principles.map((item) => (
              <div key={item.term} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-6">
                <dt className="font-display text-xl font-bold uppercase tracking-wide text-white">{item.term}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-mute">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
