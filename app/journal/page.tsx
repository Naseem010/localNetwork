import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ScrollFade } from "@/components/scroll-fade";
import { articles } from "@/content/articles";

export const metadata: Metadata = {
  title: "Journal",
  description: "Essays, recaps, field notes, and interviews from LocalNetwork.",
};

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default function JournalPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Journal"
        title="Things we've written down."
        subtitle="Essays, recaps from events, field notes from cities we've visited, and the occasional long interview. We publish when we have something to say."
      />

      {/* FEATURED */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Featured · {featured.category}
          </p>
          <ScrollFade>
            <Link
              href={`/journal/${featured.slug}`}
              className="group mt-6 block rounded-3xl border bg-surface/40 p-8 transition-colors hover:border-signal/40 lg:p-12"
            >
              <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-[0.98] tracking-tightest text-balance lg:text-6xl">
                {featured.title}
              </h2>
              <p className="mt-6 max-w-2xl text-lg text-muted leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4 border-t pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                <span>{featured.author}</span>
                <span>·</span>
                <span>{dateFmt.format(new Date(featured.publishedAt))}</span>
                <span>·</span>
                <span>{featured.readingTime}</span>
                <span className="ml-auto text-signal">Read →</span>
              </div>
            </Link>
          </ScrollFade>
        </div>
      </section>

      {/* GRID */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            More writing
          </p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-2">
            {rest.map((a, i) => (
              <ScrollFade key={a.slug} delay={Math.min(i * 0.06, 0.4)} className="bg-bg">
                <Link
                  href={`/journal/${a.slug}`}
                  className="group flex h-full flex-col p-8 transition-colors hover:bg-surface/60 lg:p-10"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
                    {a.category}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tighter text-balance lg:text-3xl">
                    {a.title}
                  </h3>
                  <p className="mt-4 text-sm text-muted leading-relaxed line-clamp-3 flex-1">
                    {a.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                    <span>{dateFmt.format(new Date(a.publishedAt))}</span>
                    <span>{a.readingTime}</span>
                  </div>
                </Link>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
