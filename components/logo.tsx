import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="LocalNetwork home"
      className={cn(
        "group inline-flex items-center gap-3 font-display font-extrabold tracking-tighter",
        className
      )}
    >
      <svg
        width="28"
        height="32"
        viewBox="0 0 28 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path
          d="M9 3 L4 3 L4 29 L9 29"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-signal"
        />
        <path
          d="M19 9 L15 9 L15 23 L19 23"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-ink/40"
        />
        <circle
          cx="24"
          cy="5"
          r="2.6"
          fill="currentColor"
          className="text-signal animate-pulse-slow origin-center"
        />
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] tracking-tighter">LOCAL</span>
          <span className="text-[15px] tracking-[0.18em] font-normal opacity-60">
            NETWORK
          </span>
        </span>
      )}
    </Link>
  );
}

export function MonogramMark({ className }: { className?: string }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="10"
        fill="var(--signal-soft)"
        stroke="var(--border)"
        strokeWidth="1"
      />
      <path
        d="M13 14 L13 34 L25 34"
        stroke="var(--ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M24 22 L24 34 M24 22 L34 34 M34 22 L34 34"
        stroke="var(--signal)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
