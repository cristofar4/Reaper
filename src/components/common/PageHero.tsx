import { AnimatedText } from "@/components/common/AnimatedText";
import { SectionLabel } from "@/components/common/SectionLabel";
import { Reveal } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  index: string;
  title: string;
  description: string;
  meta?: string;
  className?: string;
};

export function PageHero({
  eyebrow,
  index,
  title,
  description,
  meta,
  className,
}: PageHeroProps) {
  return (
    <header
      className={cn(
        "relative flex min-h-[68vh] items-end overflow-hidden pb-16 pt-40",
        className,
      )}
    >
      {/* Animated backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-plasma/10 blur-[140px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          background:
            "conic-gradient(from 200deg at 70% 30%, transparent, rgba(61,240,228,0.6), transparent 40%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto w-full max-w-[1440px] px-6">
        <div className="flex items-center justify-between">
          <SectionLabel index={index} className="mb-8">
            {eyebrow}
          </SectionLabel>
          {meta && (
            <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground md:block">
              {meta}
            </span>
          )}
        </div>

        <AnimatedText
          text={title}
          onScroll={false}
          className="max-w-5xl font-display text-5xl font-bold leading-[0.95] tracking-tight text-balance md:text-8xl"
        />

        <Reveal delay={0.3}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {description}
          </p>
        </Reveal>
      </div>
    </header>
  );
}
