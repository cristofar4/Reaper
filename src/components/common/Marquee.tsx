import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  reverse?: boolean;
  separator?: React.ReactNode;
};

export function Marquee({
  items,
  className,
  reverse = false,
  separator,
}: MarqueeProps) {
  const content = [...items, ...items];
  return (
    <div className={cn("group flex overflow-hidden mask-fade-x", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center gap-10 pr-10",
          reverse ? "animate-marquee [animation-direction:reverse]" : "animate-marquee",
        )}
      >
        {content.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-2xl font-medium tracking-tight text-foreground/40 transition-colors hover:text-plasma md:text-3xl">
              {item}
            </span>
            {separator ?? (
              <span className="h-1.5 w-1.5 rounded-full bg-plasma/40" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
