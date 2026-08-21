import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/properties";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/property/${property.id}`}
      className="group block overflow-hidden rounded-xl border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-[0_20px_45px_-20px_rgba(32,26,25,0.3)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-heading text-[10px] uppercase tracking-[0.14em] text-ink backdrop-blur">
          {property.status}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-maroon/85 px-2.5 py-1 font-heading text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur">
          {property.category}
        </span>
      </div>

      <div className="p-4">
        <p className="font-heading text-[10px] uppercase tracking-[0.14em] text-stone">
          {property.area}, {property.city}
        </p>
        <h3 className="mt-1.5 font-display text-lg leading-snug text-ink">{property.title}</h3>
        <p className="mt-2 font-heading text-sm font-semibold text-maroon">{property.price}</p>

        <div className="mt-3 flex items-center gap-3 border-t border-line pt-3 font-heading text-xs text-stone">
          <span>{property.size}</span>
          {property.beds > 0 && <span>{property.beds} Beds</span>}
          <span>{property.baths} Baths</span>
        </div>
      </div>
    </Link>
  );
}
