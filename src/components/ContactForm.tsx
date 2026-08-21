"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sent");
  }

  const inputClass =
    "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-maroon placeholder:text-stone-light";

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-maroon/40 bg-paper p-8">
        <p className="font-display text-xl text-maroon">Message sent</p>
        <p className="mt-2 text-sm text-stone">
          An advisor will get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
            Full Name
          </span>
          <input required className={inputClass} type="text" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
            Phone
          </span>
          <input required className={inputClass} type="tel" placeholder="+92 3xx xxxxxxx" />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
          Email
        </span>
        <input required className={inputClass} type="email" placeholder="you@example.com" />
      </label>

      <label className="block">
        <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
          Preferred Viewing Date
        </span>
        <input className={inputClass} type="date" />
      </label>

      <label className="block">
        <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
          What are you looking for?
        </span>
        <textarea
          required
          className={inputClass}
          rows={4}
          placeholder="Tell us about the address, phase, or budget in mind"
        />
      </label>

      <button
        type="submit"
        className="w-fit rounded-full bg-maroon px-8 py-3 font-heading text-[13px] uppercase tracking-[0.16em] text-cream transition-colors hover:bg-maroon-soft"
      >
        Send Message
      </button>
    </form>
  );
}
