import PropertyCard from "@/components/PropertyCard";
import SearchFilters from "@/components/SearchFilters";
import Reveal from "@/components/Reveal";
import { properties } from "@/lib/properties";

export const metadata = {
  title: "Listings | Luxe Estate",
};

type SearchParams = {
  status?: string;
  type?: string;
  area?: string;
};

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const filtered = properties.filter((p) => {
    if (params.status && p.status !== params.status) return false;
    if (params.type && p.category !== params.type) return false;
    if (params.area && p.area !== params.area) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
        Listings
      </p>
      <h1 className="mt-2 font-display text-4xl text-ink">
        Every address, currently available
      </h1>
      <p className="mt-3 max-w-xl text-stone">
        Refine by status, type, or neighbourhood. Every listing shown here has
        been physically inspected within the last 30 days.
      </p>

      <div className="mt-10">
        <SearchFilters />
      </div>

      <p className="mt-10 font-heading text-xs uppercase tracking-[0.16em] text-stone">
        {filtered.length} {filtered.length === 1 ? "Result" : "Results"}
      </p>

      {filtered.length > 0 ? (
        <Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </Reveal>
      ) : (
        <div className="mt-6 rounded-2xl border border-line bg-cream p-12 text-center">
          <p className="font-display text-xl text-ink">No addresses match yet</p>
          <p className="mt-2 text-sm text-stone">
            Try widening your filters, or contact an advisor for off-market
            options.
          </p>
        </div>
      )}
    </div>
  );
}
