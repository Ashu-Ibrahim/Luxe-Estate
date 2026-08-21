import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const values = [
  {
    title: "Verified, always",
    body: "Every listing is inspected in person and cross-checked against title documents before it is published.",
  },
  {
    title: "By appointment",
    body: "Viewings are scheduled around the client, not the agent, with a single point of contact throughout.",
  },
  {
    title: "No hard sell",
    body: "We advise against a purchase as readily as we recommend one, because the relationship outlasts the deal.",
  },
];

const timeline = [
  { year: "1985", label: "Founded", body: "Started as a two-person practice above a shop in DHA Phase 1." },
  { year: "1998", label: "First 100 Files", body: "Crossed one hundred completed transactions, mostly by referral." },
  { year: "2011", label: "Commercial Desk Opens", body: "Added a dedicated advisor for commercial and office frontage." },
  { year: "2019", label: "Rentals & Leasing", body: "Launched a leasing desk for penthouses and executive housing." },
  { year: "2026", label: "Today", body: "Eighteen neighbourhoods covered, still run as a private office." },
];

const stats = [
  { value: "40+", label: "Years in Lahore" },
  { value: "1,200+", label: "Addresses Placed" },
  { value: "96%", label: "Referral Rate" },
  { value: "18", label: "Neighbourhoods Covered" },
];

export const metadata = { title: "Our Story | Luxe Estate" };

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">Our Story</p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-ink md:text-6xl">
          Four decades of knowing this city, block by block.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-stone">
          Luxe Estate began as a small family practice in DHA Phase 1 and has
          grown into a private advisory serving buyers, sellers, and investors
          across Lahore&apos;s established neighbourhoods, without ever
          losing the door-to-door knowledge that started it.
        </p>
      </section>

      <Reveal>
        <section className="relative h-[50vh] min-h-[360px] w-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=2000&auto=format&fit=crop"
            alt="Interior of a Luxe Estate showcase property"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/25" />
        </section>
      </Reveal>

      <Reveal>
        <section className="border-b border-line bg-cream py-16">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <p className="font-display text-3xl text-maroon md:text-4xl">{stat.value}</p>
                  <p className="mt-2 font-heading text-xs uppercase tracking-[0.16em] text-stone">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid gap-6 md:grid-cols-3">
              {values.map((v) => (
                <div key={v.title} className="rounded-2xl border border-line bg-white p-8">
                  <h2 className="font-display text-xl text-maroon">{v.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-stone">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-y border-line bg-charcoal py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon-pale">
              Our History
            </p>
            <h2 className="mt-2 font-display text-3xl text-white">Four decades, five milestones</h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-line-dark bg-charcoal-soft p-6 transition-transform duration-300 hover:-translate-y-1.5 hover:border-maroon-pale/40">
                    <p className="font-display text-3xl text-maroon-pale">{item.year}</p>
                    <p className="mt-3 font-heading text-xs uppercase tracking-[0.16em] text-white">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
                A Note From the Founder
              </p>
              <blockquote className="mt-4 font-display text-2xl italic leading-relaxed text-ink">
                &ldquo;We have always measured success by the second and third
                referral from a family, not the first sale.&rdquo;
              </blockquote>
              <p className="mt-4 font-heading text-sm text-stone">
                M. Yousaf Shafi, Founder
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop"
                alt="Luxe Estate office"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-t border-line bg-cream py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">
              The Team
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink">Your points of contact</h2>
            <p className="mt-3 max-w-xl text-stone">
              Three advisors cover our current phases and categories, each
              with a defined area of focus rather than a generic portfolio.
            </p>
            <Link
              href="/agents"
              className="mt-6 inline-block font-heading text-[13px] uppercase tracking-[0.16em] text-maroon hover:text-ink"
            >
              Meet the Advisors &rarr;
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
