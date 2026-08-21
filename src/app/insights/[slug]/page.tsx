import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getInsightBySlug, insights } from "@/lib/data";

export function generateStaticParams() {
  return insights.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  return { title: post ? `${post.title} | Luxe Estate` : "Insights | Luxe Estate" };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <Link
        href="/insights"
        className="font-heading text-xs uppercase tracking-[0.16em] text-stone hover:text-maroon"
      >
        &larr; Back to Insights
      </Link>

      <p className="mt-6 font-heading text-xs uppercase tracking-[0.16em] text-maroon">
        {post.category} &middot; {post.readTime}
      </p>
      <h1 className="mt-2 font-display text-3xl leading-tight text-ink md:text-4xl">
        {post.title}
      </h1>
      <p className="mt-3 font-heading text-xs uppercase tracking-[0.16em] text-stone">
        {new Date(post.date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
        <Image src={post.image} alt={post.title} fill sizes="768px" className="object-cover" />
      </div>

      <div className="mt-10 space-y-6">
        {post.body.map((paragraph, i) => (
          <p key={i} className="text-base leading-relaxed text-stone">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
