"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type PhotoProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * next/image wrapper that degrades gracefully. If the remote image can't be
 * loaded (offline, blocked, 403), it swaps to an intentional dark "visual
 * offline" panel instead of a broken-image icon — keeping every layout
 * premium even with no network access to the image host.
 */
export function Photo({ src, alt, sizes, priority, className }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-grid-sm">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(61,240,228,0.06),transparent_70%)]" />
        <span className="relative font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground/50">
          // visual offline
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
