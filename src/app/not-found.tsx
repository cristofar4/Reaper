import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/common/Logo";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-plasma/10 blur-[120px]" />

      <div className="relative">
        <span className="text-plasma">
          <Logo className="mx-auto h-12 w-12" />
        </span>
        <h1 className="mt-8 font-display text-8xl font-bold tracking-tighter text-gradient-plasma md:text-9xl">
          404
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Signal Lost · Coordinates Not Found
        </p>
        <p className="mx-auto mt-6 max-w-md text-muted-foreground">
          This sector is outside our operational range. Let&apos;s get you back
          to known airspace.
        </p>
        <Link
          href="/"
          className="group mt-10 inline-flex items-center gap-3 border border-plasma/40 bg-plasma/5 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-plasma transition-all duration-300 hover:bg-plasma hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Return to base
        </Link>
      </div>
    </div>
  );
}
