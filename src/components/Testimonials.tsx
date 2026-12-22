import { publishedTestimonials as testimonials } from "@/lib/business";
import { SectionLabel } from "./ui/SectionLabel";

/** Shows only real member quotes (placeholder: false); hidden entirely until there is one. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  const [lead, ...rest] = testimonials;

  return (
    <section aria-labelledby="stories-title" className="bg-ink py-24 md:py-36">
      <div className="shell grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel>Member stories</SectionLabel>
          <h2 id="stories-title" className="sr-only">
            Member stories
          </h2>
        </div>

        <div className="md:col-span-9">
          <figure>
            <blockquote className="font-display text-[clamp(2rem,4.4vw,4rem)] font-bold uppercase leading-[0.98] text-white">
              <p>{lead.quote}</p>
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-semibold">{lead.name}</span>
              <span className="text-mute">{lead.detail}</span>
            </figcaption>
          </figure>

          {rest.length > 0 && (
            <div className="mt-16 grid gap-10 border-t border-rule pt-10 md:grid-cols-2">
              {rest.map((t, i) => (
                <figure key={i}>
                  <blockquote className="text-lg leading-relaxed text-white/85">
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                    <span className="font-semibold">{t.name}</span>
                    <span className="text-mute">{t.detail}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
