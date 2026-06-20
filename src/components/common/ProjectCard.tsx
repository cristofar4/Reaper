import Link from "next/link";
import { Photo } from "@/components/common/Photo";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<Project["status"], string> = {
  Operational: "text-plasma border-plasma/40 bg-plasma/10",
  "In Trials": "text-amber-glow border-amber-glow/40 bg-amber-glow/10",
  Classified: "text-signal border-signal/40 bg-signal/10",
  Development: "text-muted-foreground border-white/20 bg-white/5",
};

export function ProjectCard({
  project,
  className,
  href = "/projects",
}: {
  project: Project;
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col overflow-hidden border border-white/10 bg-ink-900/40 transition-colors duration-500 hover:border-plasma/30",
        className,
      )}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br",
            // gradient fallback so the panel reads even if the image fails
            "from-plasma-700/20 to-ink",
          )}
        />
        <Photo
          src={project.image}
          alt={project.name}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover opacity-70 mix-blend-luminosity transition-all duration-700 group-hover:scale-105 group-hover:opacity-90 group-hover:mix-blend-normal"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

        {/* Status badge */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span
            className={cn(
              "flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em]",
              STATUS_STYLES[project.status],
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {project.status}
          </span>
        </div>

        {/* Codename overlay */}
        <div className="absolute bottom-4 left-4">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-plasma/80">
            {project.year} · {project.category}
          </p>
          <h3 className="font-display text-3xl font-bold tracking-tight text-foreground">
            {project.codename}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          {project.name}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground/90">
          {project.summary}
        </p>
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
          {project.stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-lg font-bold text-foreground">
                {s.value}
              </div>
              <div className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-plasma opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View program
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
