import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Typographic logo. Swap for an <Image> of the real logo when available
 * (keep the height around 36–40px in the header).
 */
export function Wordmark({ className }: { className?: string }) {
  const [top, bottom] = site.wordmark;
  return (
    <span className={cn("flex items-center gap-2.5 leading-none", className)}>
      <span aria-hidden className="block h-8 w-[3px] bg-white" />
      <span className="font-display font-black uppercase">
        <span className="block text-[0.95rem] tracking-[0.06em] text-white/80">{top}</span>
        <span className="block text-[1.45rem] tracking-[0.02em] text-white">{bottom}</span>
      </span>
    </span>
  );
}
