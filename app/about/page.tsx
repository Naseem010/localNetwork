import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ScrollFade } from "@/components/scroll-fade";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "What LocalNetwork is, why it exists, and who's behind it.",
};

const VALUES = [
  {
    n: "01",
    title: "Builders, not broadcasters.",
    body: "We invite the people doing the work, not the people performing it. The room is built around shipping.",
  },
  {
    n: "02",
    title: "Cities over capitals.",
    body: "Every Indian city has its own gravity. We move toward the work, not toward a fixed coordinate on a map.",
  },
  {
    n: "03",
    title: "Slow, on purpose.",
    body: "We grow at the speed of trust. No growth-hacks, no fake scarcity, no \"viral launch\". Just one room at a time.",
  },
  {
    n: "04",
    title: "Free of obligation.",
    body: "We don't take sponsor briefs. Our events have no logos. Our writing has no advertisers. The network owes nothing.",
  },
];

const TEAM = [
  { name: "Vidushi R.", role: "Editorial · Bengaluru" },
  { name: "Kabir S.", role: "Programming · Mumbai" },
  { name: "Anaya M.", role: "Community · Delhi NCR" },
  { name: "Nikhil P.", role: "Production · Hyderabad" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="00"
        eyebrow="About"
        title="A network for the people doing the work."
        subtitle="LocalNetwork is a pan-India community for builders, designers, founders, and engineers — connecting through events, episodes, and conversations across cities."
      />

      {/* MANIFESTO */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[1fr_2fr] lg:gap-24">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                01 · Manifesto
              </p>
              <p className="mt-3 text-sm text-muted">A short note from the editorial.</p>
            </div>
            <div className="space-y-8">
              {site.manifesto.map((line, i) => (
                <ScrollFade key={i} delay={i * 0.08}>
                  <p className="font-display text-2xl font-extrabold leading-tight tracking-tighter text-balance lg:text-3xl">
                    {line}
                  </p>
                </ScrollFade>
              ))}
              <ScrollFade delay={0.4}>
                <Link
                  href="/journal/why-we-built-this"
                  className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal hover:text-ink"
                >
                  Read the long version →
                </Link>
              </ScrollFade>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-14">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              02 · Values
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl text-balance max-w-2xl">
              Four things we won't compromise on.
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <ScrollFade key={v.n} delay={i * 0.06} className="bg-bg">
                <div className="flex h-full flex-col gap-3 p-8 transition-colors hover:bg-surface/60 lg:p-10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
                    {v.n}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold tracking-tighter text-balance">
                    {v.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{v.body}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[1fr_2fr] lg:gap-24">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                03 · The team
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl text-balance">
                A small group of people across four cities.
              </h2>
              <p className="mt-6 max-w-md text-sm text-muted leading-relaxed">
                LocalNetwork is run by a handful of full-time editors and a
                rotating set of contributors who help with programming and
                production in their cities.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
              {TEAM.map((p, i) => (
                <ScrollFade key={p.name} delay={i * 0.06} className="bg-bg">
                  <div className="flex flex-col gap-3 p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-signal-soft">
                      <span className="font-display text-sm font-extrabold text-signal">
                        {p.name
                          .split(" ")
                          .map((s) => s[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-xl font-extrabold tracking-tighter">
                      {p.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {p.role}
                    </p>
                  </div>
                </ScrollFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
            {[
              { k: "06", v: "Cities" },
              { k: "32", v: "Events run" },
              { k: "12", v: "Episodes published" },
              { k: "1.4k", v: "Members in network" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-5xl font-extrabold tracking-tightest lg:text-6xl">
                  {s.k}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-display text-4xl font-extrabold tracking-tighter sm:text-5xl text-balance">
              Want to start a chapter in your city?
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg hover:opacity-85"
            >
              Write to us →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
