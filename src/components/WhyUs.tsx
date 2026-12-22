import Image from "next/image";
import { whyUs } from "@/config/content";
import { images, site } from "@/config/site";
import { SectionLabel } from "./ui/SectionLabel";

/** No-photo layout: the one white section on the page, strong type and thin rules. */
function WhyUsText() {
  return (
    <section aria-labelledby="why-title" className="on-light bg-white py-24 text-ink md:py-36">
      <div className="shell">
        <SectionLabel className="text-ink/60" lineClassName="bg-ink">
          Why choose us
        </SectionLabel>
        <h2 id="why-title" className="display h-lg mt-7 max-w-[16ch]">
          {whyUs.heading}
        </h2>

        <ul className="mt-16 border-t-2 border-ink md:mt-20">
          {whyUs.points.map((point) => (
            <li key={point.title} className="grid gap-3 border-b border-ink/15 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9">
              <h3 className="font-display text-[clamp(1.9rem,3.4vw,3.1rem)] font-extrabold uppercase leading-[0.95] md:col-span-6">
                {point.title}
              </h3>
              <p className="max-w-[46ch] text-[1.02rem] leading-relaxed text-ink/70 md:col-span-5 md:col-start-8">{point.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhyUs() {
  if (!site.showPhotos) return <WhyUsText />;
  return (
    <section aria-labelledby="why-title" className="bg-coal">
      {/* Full-bleed image band with the heading set into it */}
      <div className="relative isolate h-[58svh] min-h-[22rem] overflow-hidden md:h-[64vh]">
        <Image
          src={images.whyBand.src}
          alt={images.whyBand.alt}
          fill
          sizes="100vw"
          className="-z-20 object-cover object-[50%_60%] grayscale"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#141414_2%,rgba(20,20,20,0.6)_45%,rgba(20,20,20,0.15))]" />
        <div className="shell flex h-full flex-col justify-end pb-10 md:pb-14">
          <SectionLabel className="text-white/70">Why choose us</SectionLabel>
          <h2 id="why-title" className="display h-lg mt-6 max-w-[16ch]">
            {whyUs.heading}
          </h2>
        </div>
      </div>

      <div className="shell pb-24 pt-10 md:pb-32 md:pt-14">
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {whyUs.points.map((point, i) => (
            <li key={point.title} className={i === 0 ? "border-t-2 border-white pt-5" : "border-t border-white/20 pt-5"}>
              <h3 className="font-display text-[1.6rem] font-bold uppercase leading-[1.02] tracking-wide">{point.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{point.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
