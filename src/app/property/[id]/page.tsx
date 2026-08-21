import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { getPropertyById, properties } from "@/lib/properties";
import { neighborhoods, getAgentById } from "@/lib/data";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = getPropertyById(id);
  return { title: property ? `${property.title} | Luxe Estate` : "Property | Luxe Estate" };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) notFound();

  const neighborhood = neighborhoods.find((n) => n.id === property.neighborhoodId);
  const agent = getAgentById(property.agentId);
  const related = properties.filter((p) => p.id !== property.id && p.neighborhoodId === property.neighborhoodId).slice(0, 3);

  const stats = [
    ...(property.beds > 0 ? [{ label: "Beds", value: String(property.beds) }] : []),
    { label: "Baths", value: String(property.baths) },
    { label: "Size", value: property.size },
    { label: "Type", value: property.category },
  ];

  return (
    <div>
      {/* SECTION 1: Hero display */}
      <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
        <Image
          src={property.gallery[0]}
          alt={property.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-charcoal/35" />

        <div className="absolute inset-0 flex flex-col justify-end px-6 pb-14 md:px-10 md:pb-20">
          <div className="mx-auto w-full max-w-7xl">
            <Link
              href="/listings"
              className="font-heading text-xs uppercase tracking-[0.16em] text-white/70 hover:text-white"
            >
              &larr; Back to Listings
            </Link>
            <h1 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] text-white md:text-6xl">
              {property.title}
            </h1>
            <p className="mt-3 font-heading text-sm uppercase tracking-[0.16em] text-maroon-pale">
              {property.area}, {property.city}, {property.price}
            </p>
            <button
              type="button"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-heading text-[13px] uppercase tracking-[0.16em] text-white backdrop-blur transition-colors hover:border-white"
            >
              Take 360&deg; Tour
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: Quick stats & overview */}
      <Reveal>
        <section className="border-b border-line bg-cream">
          <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
            <div className="flex flex-wrap gap-x-10 gap-y-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl text-ink">{s.value}</p>
                  <p className="font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-3xl font-display text-xl italic leading-relaxed text-ink/80">
              {property.tagline}.
            </p>
          </div>
        </section>
      </Reveal>

      {/* SECTION 3: Gallery */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">Gallery</p>
          <h2 className="mt-2 font-display text-3xl text-ink">A closer look</h2>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
            <div className="relative col-span-2 row-span-2 aspect-[4/3] overflow-hidden rounded-2xl md:aspect-auto">
              <Image
                src={property.gallery[0]}
                alt={`${property.title} main view`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {property.gallery.slice(1).map((src, i) => (
              <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={src}
                  alt={`${property.title} view ${i + 2}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-line bg-cream p-8 text-center">
            <p className="font-heading text-xs uppercase tracking-[0.16em] text-stone">
              Interactive Floor Plan, Available on Request
            </p>
            <p className="mt-2 text-sm text-stone/80">
              Ask your advisor for the full 2D/3D floor plan set during a private
              viewing.
            </p>
          </div>

          <div className="mt-10 max-w-3xl">
            <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
              Description
            </p>
            <p className="mt-3 text-base leading-relaxed text-stone">
              {property.description}
            </p>
          </div>
        </section>
      </Reveal>

      {/* SECTION 4: Amenities */}
      <Reveal>
        <section className="border-y border-line bg-cream py-16">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
              Amenities & Features
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink">
              Built for how you&apos;ll actually live
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {property.amenities.map((a) => (
                <div
                  key={a}
                  className="flex items-center gap-3 rounded-xl border border-line bg-white px-5 py-4"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-maroon" />
                  <span className="font-heading text-sm text-ink">{a}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 5: Neighborhood & map */}
      {neighborhood && (
        <Reveal>
          <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
            <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
              Neighbourhood
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink">{neighborhood.name}</h2>
            <p className="mt-3 max-w-2xl text-stone">{neighborhood.description}</p>

            <div className="mt-8 grid gap-6 md:grid-cols-[1.3fr_1fr]">
              <div className="overflow-hidden rounded-2xl border border-line">
                <iframe
                  src={`https://www.google.com/maps?q=${encodeURIComponent(`${neighborhood.name}, Lahore, Pakistan`)}&output=embed`}
                  title={`Map of ${neighborhood.name}`}
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                  Nearby
                </p>
                {neighborhood.lifestyle.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-line bg-cream px-5 py-3 font-heading text-sm text-ink"
                  >
                    {item}
                  </div>
                ))}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${neighborhood.name}, Lahore, Pakistan`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-heading text-[13px] uppercase tracking-[0.16em] text-maroon hover:text-ink"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Get Directions to {neighborhood.name}
                </a>
                <Link
                  href="/neighborhoods"
                  className="font-heading text-[13px] uppercase tracking-[0.16em] text-maroon hover:text-ink"
                >
                  Explore {neighborhood.name} &rarr;
                </Link>
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* SECTION 5.5: Related properties */}
      {related.length > 0 && (
        <Reveal>
          <section className="border-t border-line bg-cream py-16">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
                Also in {property.area}
              </p>
              <h2 className="mt-2 font-display text-3xl text-ink">Related addresses</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/property/${p.id}`}
                    className="group block overflow-hidden rounded-xl border border-line bg-white"
                  >
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-lg text-ink">{p.title}</h3>
                      <p className="mt-1 font-heading text-sm text-maroon">{p.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* SECTION 6: Contact agent & booking */}
      <section className="border-t border-line bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              {agent && (
                <>
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                    <Image src={agent.photo} alt={agent.name} fill sizes="64px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-white">{agent.name}</p>
                    <p className="font-heading text-xs uppercase tracking-[0.16em] text-maroon-pale">
                      {agent.role}
                    </p>
                  </div>
                </>
              )}
            </div>

            <form className="grid w-full gap-3 md:w-auto md:grid-cols-[1fr_1fr_1fr_auto]">
              <input
                type="text"
                placeholder="Name"
                className="rounded-full border border-line-dark bg-charcoal-soft px-5 py-3 font-heading text-sm text-white outline-none placeholder:text-white/40 focus:border-maroon-pale"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="rounded-full border border-line-dark bg-charcoal-soft px-5 py-3 font-heading text-sm text-white outline-none placeholder:text-white/40 focus:border-maroon-pale"
              />
              <input
                type="date"
                className="rounded-full border border-line-dark bg-charcoal-soft px-5 py-3 font-heading text-sm text-white outline-none focus:border-maroon-pale"
              />
              <button
                type="submit"
                className="rounded-full bg-maroon px-6 py-3 font-heading text-[13px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-maroon-soft"
              >
                Request Private Showing
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
