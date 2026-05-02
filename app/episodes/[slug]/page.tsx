import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { episodes } from "@/content/episodes";
import { ScrollFade } from "@/components/scroll-fade";
import { EpisodeCard } from "@/components/episode-card";

export function generateStaticParams() {
  return episodes.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ep = episodes.find((e) => e.slug === slug);
  if (!ep) return {};
  return {
    title: ep.title,
    description: ep.summary,
  };
}

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

export default async function EpisodeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ep = episodes.find((e) => e.slug === slug);
  if (!ep) notFound();

  const idx = episodes.findIndex((e) => e.slug === slug);
  const next = episodes[idx + 1];
  const prev = idx > 0 ? episodes[idx - 1] : null;

  return (
    <>
      {/* HERO */}
      <section className="border-b">
        <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            <Link href="/episodes" className="hover:text-signal">
              ← All episodes
            </Link>
            <span className="h-px w-8 bg-border" />
            <span className="text-signal">EP · {ep.number}</span>
            <span className="h-px w-8 bg-border" />
            <span>{ep.duration}</span>
            <span className="h-px w-8 bg-border" />
            <span>{dateFmt.format(new Date(ep.publishedAt))}</span>
          </div>

          <h1 className="mt-8 font-display text-4xl font-extrabold leading-[0.98] tracking-tightest sm:text-5xl lg:text-6xl text-balance">
            {ep.title}
          </h1>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-signal-soft">
              <span className="font-display text-sm font-extrabold text-signal">
                {ep.guest
                  .split(" ")
                  .map((s) => s[0])
                  .slice(0, 2)
                  .join("")}
              </span>
            </div>
            <div>
              <p className="font-display text-base font-extrabold tracking-tighter">
                {ep.guest}
              </p>
              <p className="text-sm text-muted">{ep.guestRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* PLAYER PLACEHOLDER */}
      <section className="border-b">
        <div className="mx-auto max-w-5xl px-6 py-12 lg:px-10">
          <div className="relative aspect-video overflow-hidden rounded-2xl border bg-elevated">
            <div className="absolute inset-0 grid-lines opacity-30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <button
                type="button"
                className="flex h-20 w-20 items-center justify-center rounded-full bg-signal text-bg transition-transform hover:scale-105"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                Episode {ep.number} · Press play
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {ep.topics.map((t) => (
              <span
                key={t}
                className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* DESCRIPTION */}
      <section className="border-b">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <ScrollFade>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                About this episode
              </p>
            </ScrollFade>
            <div className="space-y-8">
              <ScrollFade>
                <p className="font-display text-2xl font-extrabold leading-snug tracking-tighter text-balance lg:text-3xl">
                  {ep.summary}
                </p>
              </ScrollFade>
              <ScrollFade delay={0.1}>
                <p className="text-base text-muted leading-relaxed lg:text-lg">
                  {ep.description}
                </p>
              </ScrollFade>
            </div>
          </div>
        </div>
      </section>

      {/* PREV / NEXT */}
      <section className="border-b">
        <div className="mx-auto grid max-w-5xl gap-px overflow-hidden rounded-none bg-border sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/episodes/${prev.slug}`}
              className="group flex flex-col gap-2 bg-bg p-8 transition-colors hover:bg-surface/60"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                ← Newer · EP {prev.number}
              </span>
              <span className="font-display text-lg font-extrabold tracking-tighter text-balance">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div className="bg-bg p-8" />
          )}
          {next && (
            <Link
              href={`/episodes/${next.slug}`}
              className="group flex flex-col gap-2 bg-bg p-8 text-right transition-colors hover:bg-surface/60"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                Older · EP {next.number} →
              </span>
              <span className="font-display text-lg font-extrabold tracking-tighter text-balance">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
