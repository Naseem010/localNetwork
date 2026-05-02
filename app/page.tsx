import Link from "next/link";
import { NodeGrid } from "@/components/node-grid";
import { LetterStagger } from "@/components/letter-stagger";
import { ScrollFade } from "@/components/scroll-fade";
import { Marquee } from "@/components/marquee";
import { EventCard } from "@/components/event-card";
import { EpisodeCard } from "@/components/episode-card";
import { site } from "@/content/site";
import { upcomingEvents, pastEvents, nextEvent } from "@/content/events";
import { episodes } from "@/content/episodes";
import { archetypes } from "@/content/community";
import { articles } from "@/content/articles";

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default function HomePage() {
  const homeEpisodes = episodes.slice(0, 3);
  const homeUpcoming = upcomingEvents.slice(0, 3);
  const homeRecap = pastEvents.slice(0, 2);
  const homeReads = articles.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b">
        <NodeGrid className="absolute inset-0 h-full w-full opacity-70" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/40 to-bg pointer-events-none"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 sm:pt-28 lg:px-10 lg:pb-32 lg:pt-36">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal animate-pulse-slow" />
            Pan-India · est. 2026 · v01
          </div>

          <h1 className="mt-8 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tightest text-balance">
            <LetterStagger text="Local in every city." />
            <br />
            <span className="text-signal">
              <LetterStagger text="Networked across all of them." delay={0.4} />
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg text-muted leading-relaxed">
            A network of builders, designers, founders, and engineers across
            India. We meet in cities, ship in public, and write what we learn.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/join"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              Join the network
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border bg-surface/60 px-6 py-3 text-sm font-medium hover:border-signal/40"
            >
              See upcoming events
            </Link>
          </div>

          {/* NEXT EVENT CARD */}
          {nextEvent && (
            <ScrollFade delay={0.8} className="mt-16 max-w-2xl">
              <Link
                href={`/events/${nextEvent.slug}`}
                className="group block rounded-2xl border bg-surface/70 p-6 backdrop-blur-sm transition-all hover:border-signal/40"
              >
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                  </span>
                  Next up · RSVP open
                </div>
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-xs text-muted">
                      {dateFmt.format(new Date(nextEvent.date))} · {nextEvent.time} · {nextEvent.city}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tighter text-balance">
                      {nextEvent.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal whitespace-nowrap">
                    Reserve →
                  </span>
                </div>
              </Link>
            </ScrollFade>
          )}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[1fr_2fr] lg:gap-24">
            <ScrollFade>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                01 · Manifesto
              </p>
              <p className="mt-3 font-display text-sm text-muted">A short note.</p>
            </ScrollFade>
            <div className="space-y-8">
              {site.manifesto.map((line, i) => (
                <ScrollFade key={i} delay={i * 0.1}>
                  <p className="font-display text-2xl font-extrabold leading-tight tracking-tighter text-balance lg:text-3xl">
                    {line}
                  </p>
                </ScrollFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                02 · Upcoming
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl">
                What's next
              </h2>
            </div>
            <Link
              href="/events"
              className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-signal hover:text-ink sm:inline-flex"
            >
              All events →
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {homeUpcoming.map((event, i) => (
              <ScrollFade key={event.slug} delay={i * 0.08}>
                <EventCard event={event} />
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHETYPES MARQUEE */}
      <section className="border-b bg-surface/30 py-16 lg:py-20">
        <ScrollFade>
          <div className="mx-auto mb-10 max-w-7xl px-6 lg:px-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              03 · The network
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl text-balance max-w-2xl">
              Who's actually here
            </h2>
          </div>
        </ScrollFade>
        <Marquee>
          {archetypes.map((a) => (
            <div key={a.label} className="flex items-center gap-4">
              <span className="font-display text-3xl font-extrabold tracking-tighter md:text-5xl">
                {a.label}
              </span>
              <span className="text-faint">·</span>
            </div>
          ))}
        </Marquee>
        <Marquee speed="slow" className="mt-6">
          {archetypes.slice().reverse().map((a) => (
            <div key={a.label} className="flex items-center gap-4">
              <span className="font-display text-2xl font-extrabold tracking-tighter text-muted md:text-3xl">
                {a.description}
              </span>
              <span className="text-faint">·</span>
            </div>
          ))}
        </Marquee>
        <ScrollFade>
          <div className="mx-auto mt-12 max-w-7xl px-6 lg:px-10">
            <Link
              href="/community"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal hover:text-ink"
            >
              See the network →
            </Link>
          </div>
        </ScrollFade>
      </section>

      {/* EPISODES */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                04 · Episodes
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl">
                Long-form conversations
              </h2>
            </div>
            <Link
              href="/episodes"
              className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-signal hover:text-ink sm:inline-flex"
            >
              All episodes →
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {homeEpisodes.map((ep, i) => (
              <ScrollFade key={ep.slug} delay={i * 0.08}>
                <EpisodeCard episode={ep} />
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* RECAPS / ARCHIVE TEASER */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr] lg:gap-20">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                05 · Archive
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl text-balance">
                Recently in the room
              </h2>
              <p className="mt-5 max-w-md text-sm text-muted leading-relaxed">
                Recaps, photos, and the conversations that didn't make it to a
                clean recording. Everything we've ever done is in the archive.
              </p>
              <Link
                href="/events?filter=past"
                className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal hover:text-ink"
              >
                Browse the archive →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {homeRecap.map((event, i) => (
                <ScrollFade key={event.slug} delay={i * 0.08}>
                  <EventCard event={event} />
                </ScrollFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                06 · Journal
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl">
                Reading
              </h2>
            </div>
            <Link
              href="/journal"
              className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-signal hover:text-ink sm:inline-flex"
            >
              All writing →
            </Link>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-3">
            {homeReads.map((article, i) => (
              <ScrollFade key={article.slug} delay={i * 0.08} className="bg-bg">
                <Link
                  href={`/journal/${article.slug}`}
                  className="flex h-full flex-col p-7 transition-colors hover:bg-surface/60"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal">
                    {article.category}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-extrabold leading-tight tracking-tighter text-balance">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                    <span>{dateFmt.format(new Date(article.publishedAt))}</span>
                    <span>{article.readingTime}</span>
                  </div>
                </Link>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* JOIN CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-30" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 py-32 lg:px-10 lg:py-44">
          <ScrollFade>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              07 · Open door
            </p>
            <h2 className="mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-tightest sm:text-6xl lg:text-7xl text-balance max-w-4xl">
              The network is{" "}
              <span className="text-signal">open</span>.
              <br />
              Show up.
            </h2>
            <p className="mt-8 max-w-xl text-lg text-muted leading-relaxed">
              No tiers, no application form for most things, no fees for events
              within reason. If you build, design, fund, or write — you're already
              in. We just need to know you exist.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                Join the network
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border bg-surface/60 px-7 py-3.5 text-sm font-medium hover:border-signal/40"
              >
                Start a chapter in your city
              </Link>
            </div>
          </ScrollFade>
        </div>
      </section>
    </>
  );
}
