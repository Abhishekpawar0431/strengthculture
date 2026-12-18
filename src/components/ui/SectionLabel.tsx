import { cn } from "@/lib/cn";

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("label flex items-center gap-3", className)}>
      <span aria-hidden className="h-px w-8 bg-white" />
      {children}
    </p>
  );
}
