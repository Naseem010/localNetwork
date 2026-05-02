import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ScrollFade } from "@/components/scroll-fade";
import { JoinForm } from "./join-form";

export const metadata: Metadata = {
  title: "Join",
  description:
    "Join LocalNetwork — the pan-India tech community. No tiers, no fees, no application bullshit.",
};

const PERKS = [
  {
    n: "01",
    title: "Early RSVP for events",
    body: "You see new events 72 hours before they go public. RSVP before the room fills.",
  },
  {
    n: "02",
    title: "Members-only dispatches",
    body: "Monthly notes from the editorial. Smaller writing, faster — not the public journal.",
  },
  {
    n: "03",
    title: "City sub-networks",
    body: "Local channels for your city — coffee meets, micro-events, hyperlocal posts.",
  },
  {
    n: "04",
    title: "Founders Table consideration",
    body: "Founders can apply for the monthly off-record dinner once they're in the network.",
  },
];

const FAQ = [
  {
    q: "What does it cost?",
    a: "Nothing. Most events are free. Workshops sometimes have a nominal cost to cover materials. Members get the same access as anyone else — we don't gate by tier.",
  },
  {
    q: "Is there an application or interview?",
    a: "No. You fill out the form, we add you to the network. We read every entry but the bar is just \"are you serious about your work\" — not credentials.",
  },
  {
    q: "What if I'm not in one of the six cities?",
    a: "Pick \"Other\" on the form. If we have a small group in your city we'll connect you. If we don't, you can still get every dispatch and watch the episodes.",
  },
  {
    q: "How often do you email?",
    a: "Once a month, usually a Tuesday. We don't blast and we don't \"automate engagement.\" If we email you twice in a week something has gone deeply wrong.",
  },
  {
    q: "Can I bring a friend to an event?",
    a: "Most events, yes — they just need to be on the network. Send them the join page first. The Founders Table is the only application-gated event.",
  },
];

export default function JoinPage() {
  return (
    <>
      <PageHeader
        index="05"
        eyebrow="Join"
        title="The door is open."
        subtitle="No tiers, no fees, no application interview, no \"thought leader\" pre-qualification. If you build, design, fund, write, or research — fill out the form."
      />

      {/* PERKS */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            What you get
          </p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((p, i) => (
              <ScrollFade key={p.n} delay={i * 0.05} className="bg-bg">
                <div className="flex h-full flex-col gap-3 p-7 transition-colors hover:bg-surface/60">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
                    {p.n}
                  </span>
                  <h3 className="font-display text-xl font-extrabold tracking-tighter text-balance">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{p.body}</p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="border-b">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-10 lg:py-24">
          <ScrollFade>
            <JoinForm />
          </ScrollFade>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[1fr_2fr] lg:gap-24">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                FAQ
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl text-balance">
                The honest version.
              </h2>
            </div>
            <div className="divide-y rounded-2xl border bg-bg">
              {FAQ.map((item) => (
                <details key={item.q} className="group p-6">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 list-none">
                    <p className="font-display text-lg font-extrabold tracking-tighter text-balance">
                      {item.q}
                    </p>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-signal transition-transform group-open:rotate-45">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-sm text-muted leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
