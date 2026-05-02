import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/content/articles";
import { ScrollFade } from "@/components/scroll-fade";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt };
}

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

function renderParagraph(line: string, idx: number) {
  // basic markdown-lite: **bold**
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p key={idx} className="text-lg text-ink/85 leading-[1.85]">
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-display font-extrabold tracking-tighter text-ink">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  );
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  const idx = articles.findIndex((x) => x.slug === slug);
  const more = articles.filter((_, i) => i !== idx).slice(0, 2);

  return (
    <>
      {/* HERO */}
      <article>
        <header className="border-b">
          <div className="mx-auto max-w-3xl px-6 py-20 lg:px-10 lg:py-28">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              <Link href="/journal" className="hover:text-signal">
                ← Journal
              </Link>
              <span className="h-px w-8 bg-border" />
              <span className="text-signal">{a.category}</span>
            </div>

            <h1 className="mt-8 font-display text-4xl font-extrabold leading-[0.98] tracking-tightest sm:text-5xl lg:text-6xl text-balance">
              {a.title}
            </h1>

            <p className="mt-6 text-xl text-muted leading-relaxed lg:text-2xl text-balance">
              {a.excerpt}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-signal-soft">
                  <span className="font-display text-[10px] font-extrabold text-signal">
                    {a.author
                      .split(" ")
                      .map((s) => s[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </span>
                <span className="text-ink/80">{a.author}</span>
              </div>
              <span>·</span>
              <span>{dateFmt.format(new Date(a.publishedAt))}</span>
              <span>·</span>
              <span>{a.readingTime}</span>
            </div>
          </div>
        </header>

        {/* BODY */}
        <div className="border-b">
          <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-24">
            <div className="space-y-7">
              {a.body.map((line, i) => renderParagraph(line, i))}
            </div>

            <div className="mt-16 flex flex-wrap gap-2 border-t pt-8">
              {a.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* MORE */}
      {more.length > 0 && (
        <section className="border-b">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              Keep reading
            </p>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-2">
              {more.map((m) => (
                <Link
                  key={m.slug}
                  href={`/journal/${m.slug}`}
                  className="group flex h-full flex-col bg-bg p-8 transition-colors hover:bg-surface/60 lg:p-10"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
                    {m.category}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tighter text-balance">
                    {m.title}
                  </h3>
                  <p className="mt-4 text-sm text-muted leading-relaxed line-clamp-3">
                    {m.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
