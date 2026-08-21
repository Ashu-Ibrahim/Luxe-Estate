"use client";

import { useState } from "react";

const steps = ["Property", "Details", "Contact"];

export default function SellForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-maroon placeholder:text-stone-light";

  if (submitted) {
    return (
      <div className="rounded-2xl border border-maroon/40 bg-paper p-10 text-center">
        <p className="font-display text-2xl text-maroon">Thank you</p>
        <p className="mt-2 text-sm text-stone">
          A consignment specialist will review your submission and reach out
          within two business days.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-line bg-paper p-8 md:p-10">
      <div className="flex items-center gap-3">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-3">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-heading text-xs ${
                i <= step ? "bg-maroon text-white" : "bg-cream text-stone-light"
              }`}
            >
              {i + 1}
            </div>
            <span
              className={`hidden font-heading text-xs uppercase tracking-[0.14em] sm:block ${
                i <= step ? "text-ink" : "text-stone-light"
              }`}
            >
              {label}
            </span>
            {i < steps.length - 1 && <div className="h-px flex-1 bg-line" />}
          </div>
        ))}
      </div>

      <form
        className="mt-8 grid gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (step < steps.length - 1) {
            setStep(step + 1);
          } else {
            setSubmitted(true);
          }
        }}
      >
        {step === 0 && (
          <>
            <label className="block">
              <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                Property Address
              </span>
              <input required className={inputClass} type="text" placeholder="Street, phase, city" />
            </label>
            <label className="block">
              <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                Property Type
              </span>
              <select className={inputClass} defaultValue="Villa">
                <option>Villa</option>
                <option>Apartment</option>
                <option>Penthouse</option>
                <option>Commercial</option>
                <option>Plot</option>
              </select>
            </label>
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                  Size
                </span>
                <input required className={inputClass} type="text" placeholder="e.g. 1 Kanal" />
              </label>
              <label className="block">
                <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                  Expected Price
                </span>
                <input required className={inputClass} type="text" placeholder="PKR" />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                Notes for our team
              </span>
              <textarea className={inputClass} rows={3} placeholder="Anything an advisor should know before the first call" />
            </label>
          </>
        )}

        {step === 2 && (
          <>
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
          </>
        )}

        <div className="mt-2 flex items-center justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="font-heading text-xs uppercase tracking-[0.16em] text-stone hover:text-ink"
            >
              &larr; Back
            </button>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="rounded-full bg-maroon px-8 py-3 font-heading text-[13px] uppercase tracking-[0.16em] text-cream transition-colors hover:bg-maroon-soft"
          >
            {step < steps.length - 1 ? "Continue" : "Submit for Review"}
          </button>
        </div>
      </form>
    </div>
  );
}
