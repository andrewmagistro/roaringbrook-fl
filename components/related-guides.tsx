import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllPosts } from "@/lib/posts";

/** A short row of links from a main page into the most relevant Resources articles. */
export default function RelatedGuides({ slugs, title = "Helpful guides" }: { slugs: string[]; title?: string }) {
  const all = getAllPosts();
  const posts = slugs.map((s) => all.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
  if (posts.length === 0) return null;
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-3xl tracking-tight text-ink md:text-4xl">{title}</h2>
          <Link href="/resources" className="text-sm font-semibold text-navy underline underline-offset-4">
            All resources
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/resources/${p.slug}`}
              className="group flex items-start justify-between gap-4 rounded-[1.4rem] border border-border bg-card p-6 transition-colors hover:border-navy/30"
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-navy/70">{p.category}</span>
                <span className="mt-2 block font-serif text-xl leading-snug text-ink group-hover:text-navy">{p.title}</span>
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-navy transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
