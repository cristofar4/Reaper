import { cn } from "@/lib/utils";

type SectionLabelProps = {
  index?: string;
  children: React.ReactNode;
  className?: string;
};

export function SectionLabel({ index, children, className }: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="h-px w-10 bg-gradient-to-r from-plasma to-transparent" />
      {index && (
        <span className="font-mono text-xs text-plasma/60">{index}</span>
      )}
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.35em] text-plasma/90">
        {children}
      </span>
    </div>
  );
}
