import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { EpisodeCard } from "@/components/episode-card";
import { ScrollFade } from "@/components/scroll-fade";
import { episodes } from "@/content/episodes";

export const metadata: Metadata = {
  title: "Episodes",
  description: "Long-form conversations with people building things across India.",
};

export default function EpisodesPage() {
  const [latest, ...rest] = episodes;

  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Episodes"
        title="Long-form, on the record."
        subtitle="Recorded conversations with the people building, designing, and funding what comes next. Released roughly every two weeks."
      />

      {/* FEATURED */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Latest
          </p>
          <ScrollFade className="mt-6">
            <Link
              href={`/episodes/${latest.slug}`}
              className="group grid gap-10 rounded-3xl border bg-surface/40 p-8 transition-colors hover:border-signal/40 lg:grid-cols-[1.1fr_2fr] lg:p-10"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-elevated">
                <div className="absolute inset-0 grid-lines opacity-30" />
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                    EP · {latest.number}
                  </span>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-signal text-bg transition-transform group-hover:scale-110">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {latest.duration}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tighter text-balance lg:text-4xl">
                  {latest.title}
                </h2>
                <p className="mt-4 text-base text-muted leading-relaxed">
                  {latest.summary}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-signal-soft">
                    <span className="font-display text-xs font-extrabold text-signal">
                      {latest.guest
                        .split(" ")
                        .map((s) => s[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{latest.guest}</p>
                    <p className="text-xs text-faint">{latest.guestRole}</p>
                  </div>
                </div>
              </div>
            </Link>
          </ScrollFade>
        </div>
      </section>

      {/* GRID */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Archive
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((ep, i) => (
              <ScrollFade key={ep.slug} delay={Math.min(i * 0.05, 0.4)}>
                <EpisodeCard episode={ep} />
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* SUBSCRIBE */}
      <section className="border-b bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <p className="max-w-md font-display text-2xl font-extrabold tracking-tighter text-balance">
              New episode every other Tuesday. Subscribe wherever.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Spotify", "Apple Podcasts", "YouTube", "RSS"].map((p) => (
                <Link
                  key={p}
                  href="#"
                  className="rounded-full border bg-bg px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] hover:border-signal/50 hover:text-signal"
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
