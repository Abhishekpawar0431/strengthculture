import Image from "next/image";
import { images } from "@/config/site";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./ui/SectionLabel";
import { PlaceholderTag } from "./ui/Placeholder";

/** Layout per tile: an editorial, uneven grid rather than a uniform one. */
const layout = [
  "col-span-2 aspect-[4/5] md:col-span-7 md:row-span-2 md:aspect-auto",
  "col-span-1 aspect-[3/4] md:col-span-5 md:aspect-[16/10]",
  "col-span-1 aspect-[3/4] md:col-span-5 md:aspect-[16/10]",
  "col-span-2 aspect-[16/10] md:col-span-8 md:aspect-[21/9]",
  "col-span-2 aspect-[16/10] md:col-span-4 md:aspect-auto",
];

const sizes = [
  "(min-width: 768px) 56vw, 100vw",
  "(min-width: 768px) 40vw, 50vw",
  "(min-width: 768px) 40vw, 50vw",
  "(min-width: 768px) 64vw, 100vw",
  "(min-width: 768px) 32vw, 100vw",
];

export function Gallery() {
  const usingPlaceholders = images.gallery.some((g) => g.placeholder);

  return (
    <section aria-labelledby="gallery-title" className="border-t border-rule bg-ink py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Inside the gym</SectionLabel>
            <h2 id="gallery-title" className="display h-md mt-6">
              The floor
            </h2>
          </div>
          {usingPlaceholders && (
            <p className="flex items-center gap-2 text-sm text-dim">
              <PlaceholderTag>Placeholder photos</PlaceholderTag>
              Replace with photos of your own gym.
            </p>
          )}
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-2 md:mt-14 md:grid-cols-12 md:gap-3">
          {images.gallery.map((img, i) => (
            <li key={img.src} className={cn("group relative overflow-hidden bg-coal", layout[i % layout.length])}>
              <figure className="h-full w-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={sizes[i % sizes.length]}
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <figcaption className="absolute bottom-0 left-0 bg-ink/85 px-3 py-2">
                  <span className="label text-white/85">{img.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
