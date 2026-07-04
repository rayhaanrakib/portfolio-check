import { cn } from "@/lib/utils";

interface SectionLabelProps {
  number: string;
  label: string;
  className?: string;
}

export function SectionLabel({ number, label, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "section-eyebrow flex items-center gap-3 mb-6 md:mb-8",
        className
      )}
    >
      <span className="text-text-muted">//</span>
      <span className="tabular-nums">{number}</span>
      <span className="text-text-secondary">{label}</span>
    </div>
  );
}
