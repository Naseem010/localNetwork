"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

const ARCHETYPES = [
  "Builder",
  "Designer",
  "Founder",
  "Researcher",
  "Operator",
  "Student",
  "Writer",
  "Investor",
];

const CITIES = [
  "Bengaluru",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Other",
];

export function JoinForm() {
  const [submitted, setSubmitted] = useState(false);
  const [archetype, setArchetype] = useState<string>("Builder");
  const [city, setCity] = useState<string>("Bengaluru");

  if (submitted) {
    return (
      <div className="rounded-3xl border bg-surface/40 p-10 lg:p-14">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-signal-soft">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-signal">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tighter text-balance">
          You're in.
        </h3>
        <p className="mt-4 max-w-md text-muted leading-relaxed">
          We'll email you the day before our next event in {city}. You'll see it
          before it goes public on the site.
        </p>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
          Welcome to the network.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-3xl border bg-surface/40 p-8 lg:p-12"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
        Tell us about yourself
      </p>
      <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tighter text-balance">
        Five fields. Two minutes. No interview.
      </h3>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Field label="Full name">
          <input
            required
            type="text"
            placeholder="Aanya Mehra"
            className="w-full rounded-full border bg-bg px-5 py-3.5 text-sm placeholder:text-faint outline-none focus:border-signal"
          />
        </Field>
        <Field label="Email">
          <input
            required
            type="email"
            placeholder="you@domain.com"
            className="w-full rounded-full border bg-bg px-5 py-3.5 text-sm placeholder:text-faint outline-none focus:border-signal"
          />
        </Field>
      </div>

      <div className="mt-8">
        <Label>Closest city</Label>
        <div className="mt-3 flex flex-wrap gap-2">
          {CITIES.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => setCity(c)}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
                city === c
                  ? "border-signal bg-signal-soft text-signal"
                  : "text-muted hover:text-ink"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <Label>What kind of work?</Label>
        <div className="mt-3 flex flex-wrap gap-2">
          {ARCHETYPES.map((a) => (
            <button
              type="button"
              key={a}
              onClick={() => setArchetype(a)}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
                archetype === a
                  ? "border-signal bg-signal-soft text-signal"
                  : "text-muted hover:text-ink"
              )}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <Label>What are you working on right now?</Label>
        <textarea
          rows={4}
          placeholder="One paragraph is fine. We read every entry."
          className="mt-3 w-full rounded-2xl border bg-bg px-5 py-4 text-sm placeholder:text-faint outline-none focus:border-signal"
        />
      </div>

      <button
        type="submit"
        className="mt-10 w-full rounded-full bg-ink px-6 py-4 font-medium text-bg transition-opacity hover:opacity-85 lg:w-auto lg:px-10"
      >
        Join the network →
      </button>
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
        We respond within 48 hours.
      </p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
      {children}
    </span>
  );
}
