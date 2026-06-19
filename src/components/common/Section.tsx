import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  full?: boolean;
};

export function Section({
  children,
  id,
  className,
  containerClassName,
  full = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative py-24 md:py-32", className)}
    >
      <div
        className={cn(
          !full && "mx-auto max-w-[1440px] px-6",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
