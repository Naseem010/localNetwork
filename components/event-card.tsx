import Link from "next/link";
import { CursorGlow } from "@/components/cursor-glow";
import { cn } from "@/lib/cn";
import type { Event } from "@/content/events";

export function EventCard({ event, variant = "default" }: { event: Event; variant?: "default" | "compact" }) {
  const dateObj = new Date(event.date);
  const day = dateObj.getDate().toString().padStart(2, "0");
  const month = dateObj.toLocaleString("en", { month: "short" }).toUpperCase();

  return (
    <Link href={`/events/${event.slug}`} className="block">
      <CursorGlow
        className={cn(
          "rounded-2xl border bg-surface/50 p-6 transition-all duration-300 hover:border-signal/40 hover:-translate-y-0.5",
          variant === "compact" && "p-5"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-extrabold leading-none tracking-tighter">
              {day}
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                {month}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                {event.time}
              </span>
            </div>
          </div>
          <span
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em]",
              event.status === "upcoming"
                ? "border-signal/40 text-signal"
                : "border-faint text-faint"
            )}
          >
            {event.series}
          </span>
        </div>

        <h3 className="mt-5 font-display text-lg font-extrabold leading-snug tracking-tighter text-balance">
          {event.title}
        </h3>

        {variant === "default" && (
          <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
            {event.description}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between border-t pt-4 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="text-muted">
            {event.city} · {event.venue.split(",")[0]}
          </span>
          <span className="text-signal">
            {event.status === "upcoming" ? "RSVP →" : "Recap →"}
          </span>
        </div>
      </CursorGlow>
    </Link>
  );
}
