import { cn } from "@/lib/cn";

export function SectionLabel({
  children,
  className,
  lineClassName = "bg-white",
}: {
  children: React.ReactNode;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <p className={cn("label flex items-center gap-3", className)}>
      <span aria-hidden className={cn("h-px w-8", lineClassName)} />
      {children}
    </p>
  );
}
