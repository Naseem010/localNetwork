import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ScrollFade } from "@/components/scroll-fade";
import { Marquee } from "@/components/marquee";
import { archetypes, featuredMembers, partners } from "@/content/community";

export const metadata: Metadata = {
  title: "Community",
  description: "The people who make LocalNetwork — builders, designers, founders, students.",
};

const CITIES = ["Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Pune", "Chennai"];

const TESTIMONIALS = [
  {
    quote:
      "Finally a community in India that doesn't feel like a sponsored event. I leave every Cognition with three follow-up calls scheduled.",
    name: "Aanya Mehra",
    role: "Co-founder, Sift AI",
  },
  {
    quote:
      "Build Night is the only place I've found where I can sit next to a Razorpay engineer and a college junior and they're both shipping the same evening.",
    name: "Karthik B.",
    role: "Founder, Floc Labs",
  },
  {
    quote:
      "The episodes alone changed how I think about Indian product writing. The events are a bonus.",
    name: "Devika Suresh",
    role: "PM, Linear (India)",
  },
];

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Community"
        title="The people who make this real."
        subtitle="LocalNetwork is its members. We don't have a content team or a marketing budget — we have ~1,400 people across six cities who show up, ship things, and tell other people about it."
      />

      {/* CITIES */}
      <section className="border-b bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Six cities, one network
          </p>
          <Marquee className="mt-8" speed="slow">
            {CITIES.map((c) => (
              <div key={c} className="flex items-center gap-6">
                <span className="font-display text-5xl font-extrabold tracking-tightest md:text-7xl">
                  {c}
                </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-signal">
                  <circle cx="12" cy="12" r="6" />
                </svg>
              </div>
            ))}
          </Marquee>
        </div>
      </section>

      {/* ARCHETYPES */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-14">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              01 · Who's here
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl text-balance max-w-2xl">
              Eight kinds of people. One conversation.
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-2 lg:grid-cols-4">
            {archetypes.map((a, i) => (
              <ScrollFade key={a.label} delay={i * 0.04} className="bg-bg">
                <div className="flex h-full flex-col gap-3 p-7 transition-colors hover:bg-surface/60">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="font-display text-2xl font-extrabold tracking-tighter">
                    {a.label}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">{a.description}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED MEMBERS */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                02 · Featured members
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl">
                A handful of voices.
              </h2>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredMembers.map((m, i) => (
              <ScrollFade key={m.handle} delay={Math.min(i * 0.05, 0.4)}>
                <div className="group flex h-full flex-col rounded-2xl border bg-surface/40 p-6 transition-all hover:border-signal/40 hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-signal-soft">
                      <span className="font-display text-xs font-extrabold text-signal">
                        {m.name
                          .split(" ")
                          .map((s) => s[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                      {m.city}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-lg font-extrabold tracking-tighter">
                    {m.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {m.role}
                  </p>
                  <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
                    {m.bio}
                  </p>
                  <p className="mt-5 border-t pt-4 font-mono text-[11px] tracking-[0.04em] text-signal">
                    {m.handle}
                  </p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-b bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            03 · In their words
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <ScrollFade key={t.name} delay={i * 0.08}>
                <figure className="flex h-full flex-col rounded-2xl border bg-bg p-7">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-signal opacity-60">
                    <path d="M3 21c3 0 7-1 7-8V5h-7v8h4M14 21c3 0 7-1 7-8V5h-7v8h4" />
                  </svg>
                  <blockquote className="mt-5 font-display text-lg font-extrabold leading-snug tracking-tighter text-balance flex-1">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-6 border-t pt-4">
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      {t.role}
                    </p>
                  </figcaption>
                </figure>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                04 · Partners
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl text-balance">
                The orgs that make rooms possible.
              </h2>
              <p className="mt-6 max-w-md text-sm text-muted leading-relaxed">
                We don't take sponsor briefs, but we do partner — for venues,
                research access, and city-by-city operations. None of these
                relationships shape our editorial.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {partners.map((p, i) => (
                <ScrollFade key={p.name} delay={i * 0.04}>
                  <div className="flex items-center justify-between rounded-2xl border bg-surface/30 px-5 py-4">
                    <p className="font-display text-base font-extrabold tracking-tighter">
                      {p.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      {p.category}
                    </p>
                  </div>
                </ScrollFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <ScrollFade>
            <h2 className="max-w-3xl font-display text-5xl font-extrabold leading-[0.95] tracking-tightest sm:text-6xl text-balance">
              The door's open.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted leading-relaxed">
              No application, no tier, no tax. Drop your name and we'll add you to the
              network — first event in your city, you'll hear from us.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bg hover:opacity-85"
              >
                Join the network
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border bg-surface/60 px-7 py-3.5 text-sm font-medium hover:border-signal/40"
              >
                Become a partner
              </Link>
            </div>
          </ScrollFade>
        </div>
      </section>
    </>
  );
}
