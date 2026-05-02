import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-6 lg:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
          ERR · 404 · Signal lost
        </p>
        <h1 className="mt-6 font-display text-6xl font-extrabold leading-[0.95] tracking-tightest sm:text-7xl lg:text-8xl text-balance">
          This signal didn't reach.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted leading-relaxed">
          The page you were looking for either moved, was retired, or never
          existed. The rest of the network is alive and well.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg hover:opacity-85"
          >
            ← Home
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center rounded-full border bg-surface/60 px-6 py-3 text-sm font-medium hover:border-signal/40"
          >
            See what's live
          </Link>
        </div>
      </div>
    </section>
  );
}
