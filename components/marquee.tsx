import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Marquee({
  children,
  className,
  speed = "normal",
}: {
  children: ReactNode;
  className?: string;
  speed?: "slow" | "normal" | "fast";
}) {
  const duration = speed === "slow" ? "60s" : speed === "fast" ? "25s" : "40s";
  return (
    <div className={cn("relative overflow-hidden mask-fade-r", className)}>
      <div
        className="flex w-max animate-marquee"
        style={{ animationDuration: duration }}
      >
        <div className="flex shrink-0 items-center gap-12 pr-12">{children}</div>
        <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
