import { cn } from "@/lib/cn";

/** Visible marker on any content that still needs real gym information. */
export function PlaceholderTag({ className, children = "Placeholder" }: { className?: string; children?: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap border border-dashed border-white/60 px-1.5 py-0.5 align-middle font-sans text-[0.62rem] font-semibold uppercase leading-none tracking-[0.14em] text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}
