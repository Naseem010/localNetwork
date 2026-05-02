import { LetterStagger } from "@/components/letter-stagger";
import { cn } from "@/lib/cn";

export function PageHeader({
  index,
  eyebrow,
  title,
  subtitle,
  className,
}: {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <header className={cn("relative border-b", className)}>
      <div className="absolute inset-0 grid-lines opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
          <span>{index}</span>
          <span className="h-px w-10 bg-border" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tightest text-balance sm:text-6xl lg:text-7xl">
          <LetterStagger text={title} />
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-lg text-muted leading-relaxed">{subtitle}</p>
        )}
      </div>
    </header>
  );
}
