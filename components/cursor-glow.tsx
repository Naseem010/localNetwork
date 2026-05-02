"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function CursorGlow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
      className={cn(
        "group relative overflow-hidden",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
        "before:bg-[radial-gradient(280px_circle_at_var(--mx)_var(--my),var(--signal-soft),transparent_70%)]",
        className
      )}
    >
      {children}
    </div>
  );
}
