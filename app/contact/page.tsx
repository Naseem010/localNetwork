import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ScrollFade } from "@/components/scroll-fade";
import { ContactForm } from "./contact-form";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with LocalNetwork — partnerships, press, or just to say hi.",
};

const CHANNELS = [
  { label: "General", email: site.contact.general, note: "Just saying hi, asking questions, etc." },
  { label: "Partnerships", email: site.contact.partnerships, note: "Venue, research, or community partner inquiries." },
  { label: "Press", email: site.contact.press, note: "Media kit, interviews, comment requests." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="06"
        eyebrow="Contact"
        title="Write to us."
        subtitle="No press team, no PR firm, no \"hi@\" black hole. Real people read every email and reply within a couple of working days."
      />

      <section className="border-b">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:px-10 lg:py-28">
          {/* LEFT — channels */}
          <div className="space-y-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              Direct lines
            </p>
            {CHANNELS.map((c, i) => (
              <ScrollFade key={c.label} delay={i * 0.06}>
                <div className="border-t pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal">
                    {c.label}
                  </p>
                  <a
                    href={`mailto:${c.email}`}
                    className="mt-2 block font-display text-xl font-extrabold tracking-tighter hover:text-signal"
                  >
                    {c.email}
                  </a>
                  <p className="mt-1 text-sm text-muted">{c.note}</p>
                </div>
              </ScrollFade>
            ))}

            <ScrollFade>
              <div className="rounded-2xl border bg-surface/40 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  Office (kind of)
                </p>
                <p className="mt-3 font-display text-lg font-extrabold tracking-tighter">
                  We don't have one.
                </p>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  LocalNetwork operates remotely across India. If you want to meet
                  in person, come to an event — we're easier to find there than at
                  any address.
                </p>
              </div>
            </ScrollFade>
          </div>

          {/* RIGHT — form */}
          <ScrollFade>
            <ContactForm />
          </ScrollFade>
        </div>
      </section>
    </>
  );
}
