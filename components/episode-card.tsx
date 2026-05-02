import Link from "next/link";
import { CursorGlow } from "@/components/cursor-glow";
import { cn } from "@/lib/cn";
import type { Episode } from "@/content/episodes";

export function EpisodeCard({ episode, featured = false }: { episode: Episode; featured?: boolean }) {
  return (
    <Link href={`/episodes/${episode.slug}`} className="block">
      <CursorGlow
        className={cn(
          "h-full rounded-2xl border bg-surface/40 p-6 transition-all duration-300 hover:border-signal/40 hover:-translate-y-0.5",
          featured && "p-8"
        )}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
            EP · {episode.number}
          </span>
          <span className="h-px flex-1 bg-border" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            {episode.duration}
          </span>
        </div>

        <h3
          className={cn(
            "mt-6 font-display font-extrabold leading-tight tracking-tighter text-balance",
            featured ? "text-2xl" : "text-lg"
          )}
        >
          {episode.title}
        </h3>

        <p className="mt-4 text-sm text-muted leading-relaxed line-clamp-3">
          {episode.summary}
        </p>

        <div className="mt-6 flex items-center gap-3 border-t pt-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-signal-soft">
            <span className="font-display text-xs font-extrabold text-signal">
              {episode.guest
                .split(" ")
                .map((s) => s[0])
                .slice(0, 2)
                .join("")}
            </span>
          </div>
          <div className="flex-1 leading-tight">
            <p className="text-sm font-medium">{episode.guest}</p>
            <p className="text-xs text-faint">{episode.guestRole}</p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
            Watch →
          </span>
        </div>
      </CursorGlow>
    </Link>
  );
}
