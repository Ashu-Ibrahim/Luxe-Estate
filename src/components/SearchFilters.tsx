"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchFilters() {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (category) params.set("type", category);
    if (area) params.set("area", area);
    router.push(`/listings${params.toString() ? `?${params.toString()}` : ""}`);
  }

  const selectClass =
    "w-full appearance-none rounded-full border border-line bg-cream px-5 py-3 font-heading text-sm text-ink outline-none transition-colors focus:border-maroon";

  return (
    <form
      onSubmit={handleSearch}
      className="grid gap-4 rounded-2xl border border-line bg-white p-6 shadow-[0_25px_60px_-25px_rgba(32,26,25,0.22)] md:grid-cols-[1fr_1fr_1fr_auto] md:items-end md:p-8"
    >
      <label className="block">
        <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
          Status
        </span>
        <select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Any Status</option>
          <option>For Sale</option>
          <option>For Rent</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
          Property Type
        </span>
        <select className={selectClass} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Any Type</option>
          <option>Villa</option>
          <option>Apartment</option>
          <option>Penthouse</option>
          <option>Commercial</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
          Neighbourhood
        </span>
        <select className={selectClass} value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">Any Neighbourhood</option>
          <option>DHA Phase 6</option>
          <option>DHA Phase 7</option>
          <option>DHA Phase 8</option>
          <option>DHA Phase 4</option>
          <option>DHA 9 Town</option>
          <option>Gulberg</option>
        </select>
      </label>

      <button
        type="submit"
        className="rounded-full bg-maroon px-8 py-3 font-heading text-[13px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-maroon-soft"
      >
        Search
      </button>
    </form>
  );
}
