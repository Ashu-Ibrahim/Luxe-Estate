import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { insights } from "@/lib/data";

export const metadata = { title: "Insights | Luxe Estate" };

export default function InsightsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <p className="font-heading text-xs uppercase tracking-[0.2em] text-maroon">Insights</p>
      <h1 className="mt-2 max-w-2xl font-display text-4xl text-ink md:text-5xl">
        Market notes and design guidance.
      </h1>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {insights.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.06}>
            <Link
              href={`/insights/${post.slug}`}
              className="group block overflow-hidden rounded-2xl border border-line bg-paper"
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
              <div className="p-6">
                <p className="font-heading text-[11px] uppercase tracking-[0.16em] text-maroon">
                  {post.category} &middot; {post.readTime}
                </p>
                <h2 className="mt-2 font-display text-lg text-ink">{post.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">{post.excerpt}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
