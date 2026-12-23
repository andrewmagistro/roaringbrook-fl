import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Markdown from "@/components/markdown";
import CtaBand from "@/components/cta-band";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | Roaring Brook Title & Escrow`,
    description: post.description,
    alternates: { canonical: `/resources/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${SITE_URL}/resources/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const others = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const url = `${SITE_URL}/resources/${post.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        mainEntityOfPage: url,
        url,
        inLanguage: "en-US",
        articleSection: post.category,
        author: { "@id": `${SITE_URL}/about#chris-kimler` },
        publisher: { "@id": `${SITE_URL}/#business` },
        isPartOf: { "@id": `${SITE_URL}/resources#blog` },
        about: { "@type": "Thing", name: post.category },
        spatialCoverage: { "@type": "State", name: "Florida" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <section className="relative overflow-hidden bg-brand">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="container relative mx-auto max-w-3xl px-6 py-20 md:py-24">
          <Link href="/resources" className="inline-flex items-center gap-2 text-sm text-cream/70 hover:text-cream">
            <ArrowLeft className="h-4 w-4" /> All resources
          </Link>
          <div className="mt-8">
            <p className="eyebrow text-cream/70">
              <span className="h-1 w-1 rounded-full bg-gold" /> {post.category}
            </p>
          </div>
          <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-cream md:text-5xl">{post.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-cream/75">{post.description}</p>
          <p className="mt-8 text-sm text-cream/60">
            By <Link href="/about" className="text-cream underline underline-offset-4">Christopher R. Kimler, Esq.</Link>, attorney and title agent
            {" · "}
            {formatDate(post.updated ?? post.date)} · {post.readingMinutes} min read
          </p>
        </div>
      </section>

      <article className="bg-background py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-6">
          <Markdown source={post.body} />
          <p className="mt-14 border-t border-border pt-6 text-sm leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">Disclaimer:</strong> This article is general information about
            Florida real estate and title insurance. It is not legal advice, and reading it does not create an
            attorney-client relationship. Laws, rates and local customs change, and every transaction is different. For
            advice on your situation, <Link href="/contact" className="text-navy underline underline-offset-4">contact us</Link> or
            call <a href="tel:3214980135" className="text-navy underline underline-offset-4">(321) 498-0135</a>.
          </p>
        </div>
      </article>

      {others.length > 0 && (
        <section className="bg-cream/60 py-16">
          <div className="container mx-auto max-w-7xl px-6">
            <h2 className="font-serif text-3xl tracking-tight text-ink">Keep reading</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {others.map((p) => (
                <Link key={p.slug} href={`/resources/${p.slug}`} className="rounded-[1.4rem] border border-border bg-card p-6 transition-colors hover:border-navy/30">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/70">{p.category}</p>
                  <h3 className="mt-3 font-serif text-xl leading-snug text-ink">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
