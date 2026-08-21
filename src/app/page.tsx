import Image from "next/image";
import Link from "next/link";
import ImageMarquee from "@/components/ImageMarquee";
import HeroSlideshow from "@/components/HeroSlideshow";
import SearchFilters from "@/components/SearchFilters";
import PropertyCard from "@/components/PropertyCard";
import Reveal from "@/components/Reveal";
import { properties } from "@/lib/properties";
import { neighborhoods, insights } from "@/lib/data";

const stats = [
  { value: "40+", label: "Years in Lahore" },
  { value: "1,200+", label: "Addresses Placed" },
  { value: "96%", label: "Referral Rate" },
  { value: "18", label: "Neighbourhoods Covered" },
];

const features = [
  {
    title: "Personally Inspected",
    body: "Every listing is walked through by an advisor before it reaches a client. Photos never substitute for the visit.",
  },
  {
    title: "Verified Paperwork",
    body: "Title, transfer history, and utility status are checked before a property is shown, not after an offer is made.",
  },
  {
    title: "Private Introductions",
    body: "Off-market addresses are shared first with clients we already know, ahead of any public listing.",
  },
  {
    title: "One Advisor, Start to Close",
    body: "The person who shows you the property is the same person who manages the paperwork through to transfer.",
  },
];

const testimonials = [
  {
    quote:
      "They understood exactly what our family needed and never once pushed a listing that didn't fit.",
    name: "F. Chaudhry",
    role: "Buyer, DHA Phase 6",
  },
  {
    quote:
      "The valuation was precise and the sale closed inside three weeks, with no surprises at transfer.",
    name: "M. Tariq",
    role: "Seller, DHA Phase 8",
  },
  {
    quote:
      "Every viewing was scheduled around our time, not theirs. That's rare in this market.",
    name: "S. Kiyani",
    role: "Tenant, Gulberg",
  },
  {
    quote:
      "We saw four properties in one afternoon and had a clear recommendation by evening.",
    name: "A. Farooq",
    role: "Buyer, DHA 9 Town",
  },
];

export default function Home() {
  const heroProperty = properties[0];

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[86vh] min-h-[600px] w-full overflow-hidden bg-charcoal">
          <HeroSlideshow />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/85 via-charcoal/25 to-maroon-deep/30" />

          <div className="absolute inset-0 flex flex-col justify-end px-6 pb-20 md:px-10 md:pb-24">
            <div className="mx-auto w-full max-w-7xl">
              <Reveal>
                <p className="font-heading text-xs uppercase tracking-[0.3em] text-maroon-pale">
                  Lahore, Est. 1985
                </p>
                <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] text-white md:text-7xl">
                  Where Lahore&apos;s finest
                  <br />
                  <span className="italic text-maroon-pale">addresses</span> begin.
                </h1>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">
                  A private estate house representing DHA&apos;s most distinguished
                  residences, penthouses, and commercial addresses.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/listings"
                    className="rounded-full bg-white px-7 py-3.5 font-heading text-[13px] uppercase tracking-[0.16em] text-maroon transition-colors hover:bg-maroon-pale"
                  >
                    View Listings
                  </Link>
                  <Link
                    href={`/property/${heroProperty.id}`}
                    className="rounded-full border border-white/50 px-7 py-3.5 font-heading text-[13px] uppercase tracking-[0.16em] text-white backdrop-blur transition-colors hover:border-white"
                  >
                    Take a Tour
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        <ImageMarquee />
      </section>

      {/* Search */}
      <section className="border-b border-line bg-cream py-16">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <SearchFilters />
        </div>
      </section>

      {/* About the brand */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
                The Brand
              </p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-4xl">
                Estate advisory, practised like a private office.
              </h2>
              <p className="mt-5 max-w-lg text-stone">
                We represent a small number of addresses at a time, each one
                inspected personally before it ever reaches a client. It is
                slower than a typical brokerage, and it is why our clients
                keep coming back for their next move.
              </p>
              <p className="mt-4 max-w-lg text-stone">
                Founded in 1985 as a two-person practice in DHA Phase 1, Luxe
                Estate now works across eighteen neighbourhoods in Lahore
                while keeping every file with a single named advisor.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-block font-heading text-[13px] uppercase tracking-[0.16em] text-maroon hover:text-ink"
              >
                Read Our Story &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-line bg-cream p-6">
                  <p className="font-display text-3xl text-maroon">{stat.value}</p>
                  <p className="mt-1 font-heading text-[11px] uppercase tracking-[0.16em] text-stone">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Why Luxe Estate */}
      <Reveal>
        <section className="border-y border-line bg-charcoal py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon-pale">
              Why Luxe Estate
            </p>
            <h2 className="mt-2 max-w-xl font-display text-3xl text-white">
              What a private estate house actually does differently.
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f) => (
                <div key={f.title} className="rounded-2xl border border-line-dark p-6">
                  <h3 className="font-display text-lg text-maroon-pale">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Featured listings */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
                Featured
              </p>
              <h2 className="mt-2 font-display text-3xl text-ink">
                This week&apos;s distinguished addresses
              </h2>
            </div>
            <Link
              href="/listings"
              className="font-heading text-[13px] uppercase tracking-[0.16em] text-stone hover:text-maroon"
            >
              View All Listings &rarr;
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>
      </Reveal>

      {/* Neighborhoods teaser */}
      <Reveal>
        <section className="border-y border-line bg-cream py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
              Communities
            </p>
            <h2 className="mt-2 max-w-xl font-display text-3xl text-ink">
              Buyers don&apos;t just choose a house. They choose a
              neighbourhood.
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {neighborhoods.map((n) => (
                <Link
                  key={n.id}
                  href={`/neighborhoods#${n.id}`}
                  className="group block overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                    <Image
                      src={n.image}
                      alt={n.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/0 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-display text-lg text-white">{n.name}</p>
                      <p className="mt-1 text-xs text-white/70">{n.tagline}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <Link
              href="/neighborhoods"
              className="mt-8 inline-block font-heading text-[13px] uppercase tracking-[0.16em] text-maroon hover:text-ink"
            >
              Explore All Communities &rarr;
            </Link>
          </div>
        </section>
      </Reveal>

      {/* Testimonials */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
            Client Notes
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink">
            What it&apos;s like to work with us
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-line bg-cream p-6">
                <blockquote className="font-display text-base italic leading-relaxed text-ink/80">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 font-heading text-xs uppercase tracking-[0.16em] text-maroon">
                  {t.name}
                  <span className="block text-stone">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Insights teaser */}
      <Reveal>
        <section className="border-t border-line bg-cream py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
                  Insights
                </p>
                <h2 className="mt-2 font-display text-3xl text-ink">
                  Market notes and design guidance
                </h2>
              </div>
              <Link
                href="/insights"
                className="font-heading text-[13px] uppercase tracking-[0.16em] text-stone hover:text-maroon"
              >
                Read All Insights &rarr;
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {insights.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  href={`/insights/${post.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-line bg-white"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-heading text-[11px] uppercase tracking-[0.16em] text-maroon">
                      {post.category}, {post.readTime}
                    </p>
                    <h3 className="mt-2 font-display text-lg text-ink">{post.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* CTA */}
      <section className="bg-maroon">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <h2 className="font-display text-3xl text-white md:text-4xl">
              Ready to see it in person?
            </h2>
            <p className="mt-3 max-w-lg text-white/75">
              Book a private viewing with an advisor who knows the phase, the
              paperwork, and the price history.
            </p>
          </div>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-full bg-white px-8 py-4 font-heading text-[13px] uppercase tracking-[0.16em] text-maroon transition-colors hover:bg-cream"
          >
            Request a Viewing
          </Link>
        </div>
      </section>
    </div>
  );
}
