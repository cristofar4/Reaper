import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      <path
        d="M20 2 L36 11 L36 29 L20 38 L4 29 L4 11 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        className="opacity-40"
      />
      <path
        d="M20 9 L29 14 L29 24 M20 9 L11 14 L11 26 L20 31"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="2.4" fill="currentColor" />
      <path
        d="M29 24 L20 20 L29 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-90"
      />
    </svg>
  );
}
