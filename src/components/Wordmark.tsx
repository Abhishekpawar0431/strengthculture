import Image from "next/image";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/** Logo symbol cut from public/brand/logo-source.jpg at its own pixel size (78 × 131); only ever shown smaller. */
const symbol = { src: "/brand/logo-symbol.png", width: 78, height: 131 };

/**
 * Header and footer logo. With `showLogo` the shield-and-sword symbol sits left of the text;
 * without it, the original text-only logo with its thin vertical rule.
 * The text is followed by a space so its accessible name reads "The Strength Culture".
 */
export function Wordmark({ className }: { className?: string }) {
  const [top, bottom] = site.wordmark;
  return (
    <span className={cn("flex items-center leading-none", site.showLogo ? "gap-3" : "gap-2.5", className)}>
      {site.showLogo ? (
        <Image
          src={symbol.src}
          width={symbol.width}
          height={symbol.height}
          alt=""
          priority
          className="h-[34px] w-auto md:h-10"
        />
      ) : (
        <span aria-hidden className="block h-8 w-[3px] bg-white" />
      )}
      <span className="font-display font-black uppercase">
        <span className="block text-[0.95rem] tracking-[0.06em] text-white/80">{top}</span>{" "}
        <span className="block text-[1.45rem] tracking-[0.02em] text-white">{bottom}</span>
      </span>
    </span>
  );
}
