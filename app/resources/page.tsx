import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import CtaBand from "@/components/cta-band";
import { formatDate, getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Florida Title Insurance & Closing Guides | Roaring Brook Title & Escrow",
  description:
    "Plain-English guides to Florida title insurance, closing costs, title searches, wire fraud, FSBO sales and probate property, written by an attorney-owned title agency in Melbourne, FL.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const posts = getAllPosts();
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/resources#blog`,
    name: "Roaring Brook Title & Escrow Resources",
    url: `${SITE_URL}/resources`,
    publisher: { "@id": `${SITE_URL}/#business` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/resources/${p.slug}`,
      datePublished: p.date,
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Florida title and closings,"
        italic="explained plainly."
        intro="Guides for buyers, sellers, realtors and lenders, written by an attorney-owned title agency. If you don't see your question here, call us. We'd rather explain it than have you guess."
      />
      <section className="bg-background py-20 md:py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/resources/${p.slug}`}
                className="group flex flex-col rounded-[1.6rem] border border-border bg-card p-7 transition-colors duration-300 hover:border-navy/30"
              >
                <p className="eyebrow text-navy/70">
                  <span className="h-1 w-1 rounded-full bg-gold" /> {p.category}
                </p>
                <h2 className="mt-4 font-serif text-2xl leading-snug tracking-tight text-ink group-hover:text-navy">
                  {p.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{p.description}</p>
                <div className="mt-6 flex items-center justify-between text-xs text-ink-soft">
                  <span>
                    {formatDate(p.date)} · {p.readingMinutes} min read
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-navy transition-transform duration-300 group-hover:rotate-45" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
    </>
  );
}
