import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import RelatedGuides from "@/components/related-guides";
import FAQ from "@/components/faq";
import { faqs } from "@/lib/faqs";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.flatMap(({ questions }) =>
    questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    }))
  ),
};

export const metadata: Metadata = {
  title: "Florida Title Insurance FAQs: Costs, Closings & Coverage | Roaring Brook",
  alternates: { canonical: "/faq" },
  description:
    "Common questions about title insurance, escrow, closing costs, and the Florida closing process.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Common questions"
        title="Title work,"
        italic="explained plainly."
        intro="Title insurance confuses almost everyone. Here are the questions we get asked most, answered the way we'd explain them to a neighbor."
      />
      <FAQ />
      <RelatedGuides slugs={["florida-title-insurance-rates-explained", "what-is-a-title-search-florida", "selling-inherited-property-in-florida"]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
