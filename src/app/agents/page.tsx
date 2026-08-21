import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { agents } from "@/lib/data";
import { properties } from "@/lib/properties";

export const metadata = { title: "Our Advisors | Luxe Estate" };

export default function AgentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">Our Advisors</p>
      <h1 className="mt-2 max-w-2xl font-display text-4xl text-ink md:text-5xl">
        The people behind every introduction.
      </h1>
      <p className="mt-4 max-w-xl text-stone">
        Three advisors, three areas of focus. Every listing has one named
        point of contact from the first viewing to the final transfer.
      </p>

      <div className="mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent, i) => {
          const listingCount = properties.filter((p) => p.agentId === agent.id).length;
          return (
            <Reveal key={agent.id} delay={i * 0.06}>
              <div className="overflow-hidden rounded-xl border border-line bg-white">
                <div className="relative aspect-[1/1]">
                  <Image
                    src={agent.photo}
                    alt={agent.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h2 className="font-display text-lg text-ink">{agent.name}</h2>
                  <p className="font-heading text-[10px] uppercase tracking-[0.16em] text-maroon">
                    {agent.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{agent.bio}</p>
                  <p className="mt-3 font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                    {agent.focus}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                    <Link
                      href={`/listings`}
                      className="font-heading text-[11px] uppercase tracking-[0.16em] text-maroon hover:text-ink"
                    >
                      {listingCount} Listings
                    </Link>
                    <a
                      href={`tel:${agent.phone}`}
                      className="font-heading text-[11px] uppercase tracking-[0.16em] text-ink hover:text-maroon"
                    >
                      Call
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
