import Link from "next/link";
import { MonogramMark } from "@/components/logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { site } from "@/content/site";

const COL_NAV = [
  {
    title: "Network",
    links: [
      { href: "/events", label: "Events" },
      { href: "/episodes", label: "Episodes" },
      { href: "/community", label: "Community" },
      { href: "/journal", label: "Journal" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/join", label: "Join us" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: site.social.twitter, label: "Twitter / X", external: true },
      { href: site.social.instagram, label: "Instagram", external: true },
      { href: site.social.linkedin, label: "LinkedIn", external: true },
      { href: site.social.github, label: "GitHub", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
          <div>
            <MonogramMark className="mb-6" />
            <p className="max-w-sm font-display text-2xl font-extrabold leading-tight tracking-tighter text-balance">
              {site.tagline}
            </p>
            <p className="mt-6 max-w-sm text-sm text-muted leading-relaxed">
              A pan-India network of people building things — connecting cities,
              founders, designers, and engineers through events and conversations.
            </p>

            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                Subscribe — monthly dispatch
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COL_NAV.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  {col.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-ink/80 transition-colors hover:text-signal"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-ink/80 transition-colors hover:text-signal"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono uppercase tracking-[0.18em]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle mr-2 animate-pulse-slow" />
            {site.locationLine}
          </div>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
            <span>© {new Date().getFullYear()} LocalNetwork</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
