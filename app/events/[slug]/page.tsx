import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { events } from "@/content/events";
import { ScrollFade } from "@/components/scroll-fade";
import { EventCard } from "@/components/event-card";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return {};
  return {
    title: event.title,
    description: event.description,
  };
}

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric",
});

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) notFound();

  const related = events
    .filter((e) => e.slug !== event.slug && e.series === event.series)
    .slice(0, 3);

  const isUpcoming = event.status === "upcoming";

  return (
    <>
      {/* HERO */}
      <section className="relative border-b">
        <div className="absolute inset-0 grid-lines opacity-20" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            <Link href="/events" className="hover:text-signal">
              ← All events
            </Link>
            <span className="h-px w-8 bg-border" />
            <span>{event.series}</span>
            <span className="h-px w-8 bg-border" />
            <span
              className={
                isUpcoming ? "text-signal" : "text-faint"
              }
            >
              {isUpcoming ? "RSVP open" : "Past event"}
            </span>
          </div>

          <h1 className="mt-8 max-w-4xl font-display text-4xl font-extrabold leading-[0.98] tracking-tightest sm:text-5xl lg:text-6xl text-balance">
            {event.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-muted leading-relaxed">
            {event.description}
          </p>

          <div className="mt-12 grid gap-8 border-t pt-10 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                When
              </p>
              <p className="mt-2 font-display text-lg font-extrabold tracking-tighter">
                {dateFmt.format(new Date(event.date))}
              </p>
              <p className="font-mono text-xs text-muted">{event.time}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                Where
              </p>
              <p className="mt-2 font-display text-lg font-extrabold tracking-tighter">
                {event.city}
              </p>
              <p className="text-xs text-muted">{event.venue}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                Capacity
              </p>
              <p className="mt-2 font-display text-lg font-extrabold tracking-tighter">
                {event.capacity} seats
              </p>
              <p className="text-xs text-muted">By RSVP only</p>
            </div>
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="border-b">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[2fr_1fr] lg:gap-20 lg:px-10 lg:py-28">
          {/* LEFT */}
          <div className="space-y-16">
            <ScrollFade>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                What to expect
              </p>
              <p className="mt-6 font-display text-2xl font-extrabold leading-snug tracking-tighter text-balance lg:text-3xl">
                {event.longDescription}
              </p>
            </ScrollFade>

            {event.agenda.length > 0 && (
              <ScrollFade>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  Agenda
                </p>
                <ul className="mt-6 divide-y rounded-2xl border bg-surface/30">
                  {event.agenda.map((row) => (
                    <li
                      key={row.time}
                      className="flex items-baseline gap-6 px-6 py-4"
                    >
                      <span className="w-16 font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
                        {row.time}
                      </span>
                      <span className="flex-1 text-sm">{row.item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollFade>
            )}

            {event.speakers.length > 0 && (
              <ScrollFade>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  Speakers
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {event.speakers.map((s) => (
                    <div
                      key={s.name}
                      className="flex items-center gap-3 rounded-xl border bg-surface/30 p-4"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-signal-soft">
                        <span className="font-display text-xs font-extrabold text-signal">
                          {s.name
                            .split(" ")
                            .map((p) => p[0])
                            .slice(0, 2)
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{s.name}</p>
                        <p className="text-xs text-muted">{s.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollFade>
            )}
          </div>

          {/* RIGHT — RSVP CARD */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border bg-surface/40 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                {isUpcoming ? "Reserve a seat" : "This event has passed"}
              </p>
              <p className="mt-3 font-display text-2xl font-extrabold tracking-tighter text-balance">
                {isUpcoming
                  ? "Free for the network. Apply for a seat."
                  : "Browse photos and the recap in the journal."}
              </p>
              {isUpcoming ? (
                <form
                  action="#"
                  className="mt-6 space-y-3"
                  // simple non-functional placeholder — real apps wire to a backend
                >
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-full border bg-bg px-4 py-3 text-sm placeholder:text-faint outline-none focus:border-signal"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full rounded-full border bg-bg px-4 py-3 text-sm placeholder:text-faint outline-none focus:border-signal"
                  />
                  <textarea
                    placeholder="What are you working on these days?"
                    rows={3}
                    className="w-full rounded-2xl border bg-bg px-4 py-3 text-sm placeholder:text-faint outline-none focus:border-signal"
                  />
                  <button
                    type="button"
                    className="w-full rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg hover:opacity-85"
                  >
                    Apply for RSVP
                  </button>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                    We confirm within 48 hours.
                  </p>
                </form>
              ) : (
                <Link
                  href="/journal"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg"
                >
                  Read the recap →
                </Link>
              )}

              <div className="mt-6 flex flex-wrap gap-2 border-t pt-5">
                {event.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="border-b">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              More from the {event.series} series
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
