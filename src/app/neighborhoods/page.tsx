import Image from "next/image";
import Reveal from "@/components/Reveal";
import { MapPin } from "lucide-react";
import { neighborhoods } from "@/lib/data";

export const metadata = { title: "Communities | Luxe Estate" };

export default function NeighborhoodsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">Communities</p>
      <h1 className="mt-2 max-w-2xl font-display text-4xl text-ink md:text-5xl">
        Buyers don&apos;t just choose a house.
      </h1>
      <p className="mt-4 max-w-xl text-stone">
        Each neighbourhood we cover has its own rhythm, price history, and
        lifestyle. Here is what to expect from each one.
      </p>

      <div className="mt-12 grid gap-10">
        {neighborhoods.map((n, i) => (
          <Reveal key={n.id} delay={i * 0.05}>
            <div
              id={n.id}
              className="grid scroll-mt-28 gap-6 overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-2"
            >
              <div className="relative aspect-[16/10] md:aspect-auto">
                <Image
                  src={n.image}
                  alt={n.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl text-ink">{n.name}</h2>
                  <span className="font-heading text-xs uppercase tracking-[0.14em] text-maroon">
                    {n.avgPrice}
                  </span>
                </div>
                <p className="mt-1 font-heading text-xs uppercase tracking-[0.16em] text-stone">
                  {n.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-stone">{n.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {n.lifestyle.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-cream px-4 py-1.5 font-heading text-xs text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${n.name}, Lahore, Pakistan`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-1.5 font-heading text-xs uppercase tracking-[0.16em] text-maroon hover:text-ink"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Get Directions
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
