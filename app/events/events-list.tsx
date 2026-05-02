"use client";

import { useState, useMemo } from "react";
import { EventCard } from "@/components/event-card";
import { ScrollFade } from "@/components/scroll-fade";
import { cn } from "@/lib/cn";
import type { Event } from "@/content/events";

type Filter = "upcoming" | "past" | "all";
type Series = "all" | Event["series"];

const SERIES_OPTIONS: Series[] = [
  "all",
  "Cognition",
  "Build Night",
  "Founders Table",
  "Workshop",
];

export function EventsList({ events }: { events: Event[] }) {
  const [filter, setFilter] = useState<Filter>("upcoming");
  const [series, setSeries] = useState<Series>("all");

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (filter !== "all" && e.status !== filter) return false;
      if (series !== "all" && e.series !== series) return false;
      return true;
    });
  }, [events, filter, series]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
      {/* FILTER BAR */}
      <div className="mb-12 flex flex-col gap-6 border-b pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-1 rounded-full border bg-surface/40 p-1">
          {(["upcoming", "past", "all"] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                filter === f
                  ? "bg-ink text-bg"
                  : "text-muted hover:text-ink"
              )}
            >
              {f === "upcoming" ? "Upcoming" : f === "past" ? "Past" : "All"}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
            Series:
          </span>
          {SERIES_OPTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSeries(s)}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
                series === s
                  ? "border-signal text-signal"
                  : "text-muted hover:text-ink"
              )}
            >
              {s === "all" ? "All" : s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-surface/30 p-16 text-center">
          <p className="font-display text-2xl font-extrabold tracking-tighter">
            Nothing here yet.
          </p>
          <p className="mt-3 text-sm text-muted">
            Try a different filter — or check back, we add things weekly.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event, i) => (
            <ScrollFade key={event.slug} delay={Math.min(i * 0.05, 0.4)}>
              <EventCard event={event} />
            </ScrollFade>
          ))}
        </div>
      )}
    </section>
  );
}
