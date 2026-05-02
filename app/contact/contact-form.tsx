"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

const TOPICS = [
  { id: "general", label: "Just saying hi" },
  { id: "partner", label: "Partnership" },
  { id: "press", label: "Press / Media" },
  { id: "chapter", label: "Start a chapter" },
  { id: "speak", label: "Speak at an event" },
];

export function ContactForm() {
  const [topic, setTopic] = useState("general");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-3xl border bg-surface/40 p-10 lg:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
          Received
        </p>
        <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tighter">
          We got it.
        </h3>
        <p className="mt-4 max-w-md text-muted leading-relaxed">
          We read every message. Expect a reply within 2-3 business days. If it's
          urgent and you haven't heard back, write again — we drop things, sorry.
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
        What's this about?
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTopic(t.id)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
              topic === t.id
                ? "border-signal bg-signal-soft text-signal"
                : "text-muted hover:text-ink"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Your name
          </span>
          <input
            required
            type="text"
            className="mt-2 w-full rounded-full border bg-bg px-5 py-3.5 text-sm outline-none focus:border-signal"
          />
        </label>
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Email
          </span>
          <input
            required
            type="email"
            className="mt-2 w-full rounded-full border bg-bg px-5 py-3.5 text-sm outline-none focus:border-signal"
          />
        </label>
      </div>

      <label className="mt-8 block">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
          Message
        </span>
        <textarea
          rows={6}
          required
          placeholder="Tell us as much or as little as you need."
          className="mt-2 w-full rounded-2xl border bg-bg px-5 py-4 text-sm placeholder:text-faint outline-none focus:border-signal"
        />
      </label>

      <button
        type="submit"
        className="mt-10 w-full rounded-full bg-ink px-6 py-4 font-medium text-bg transition-opacity hover:opacity-85 lg:w-auto lg:px-10"
      >
        Send →
      </button>
    </form>
  );
}
