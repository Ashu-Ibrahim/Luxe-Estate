import Image from "next/image";
import Link from "next/link";
import { properties } from "@/lib/properties";

export default function ImageMarquee() {
  const items = [...properties, ...properties];

  return (
    <div className="relative overflow-hidden border-y border-line bg-paper py-4">
      <div className="marquee-track flex w-max gap-4">
        {items.map((property, i) => (
          <Link
            key={`${property.id}-${i}`}
            href={`/property/${property.id}`}
            className="group relative h-40 w-64 shrink-0 overflow-hidden rounded-xl md:h-52 md:w-80"
          >
            <Image
              src={property.image}
              alt={property.title}
              fill
              sizes="320px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={i < 3}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="absolute inset-x-3 bottom-3 font-heading text-xs uppercase tracking-[0.14em] text-white opacity-0 transition-opacity group-hover:opacity-100">
              {property.title}
            </span>
          </Link>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-paper to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper to-transparent md:w-32" />
    </div>
  );
}
