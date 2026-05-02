"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "ok">("idle");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!email.includes("@")) return;
        setState("ok");
        setTimeout(() => {
          setState("idle");
          setEmail("");
        }, 2400);
      }}
      className="mt-3 flex max-w-sm items-center gap-0 overflow-hidden rounded-full border bg-bg pl-5 pr-1.5"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@domain.com"
        className="flex-1 bg-transparent py-3 text-sm text-ink placeholder:text-faint outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-ink px-4 py-2 text-xs font-medium text-bg transition-opacity hover:opacity-85"
      >
        {state === "ok" ? "Subscribed ✓" : "Subscribe"}
      </button>
    </form>
  );
}
