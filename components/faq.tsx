"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/faqs";



function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
      >
        <span className="text-ink font-medium text-sm md:text-base leading-snug group-hover:text-navy transition-colors">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 mt-0.5"
        >
          <ChevronDown className="h-5 w-5 text-navy/50" />
        </motion.div>
      </button>

      {/* Answer stays in the HTML when collapsed so search engines and AI crawlers can read it */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden" aria-hidden={!open}>
          <p className="text-muted-foreground text-sm leading-relaxed pb-5 whitespace-pre-line">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState(faqs[0].category);

  return (
    <section id="faq" className="py-28 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow text-navy/70 mb-4">
            <span className="h-1 w-1 rounded-full bg-gold" /> Common questions
          </p>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight text-ink leading-[1.05]">
            Title insurance, <span className="italic text-navy">explained</span>.
          </h2>
          <p className="mt-4 text-ink-soft text-lg">
            Everything you need to know about title insurance and closings. Can't
            find your answer?{" "}
            <a href="/contact" className="text-navy underline underline-offset-4 hover:text-navy-light">
              Contact us directly.
            </a>
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8 items-start">
          {/* Category tabs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
          >
            {faqs.map(({ category }) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex-shrink-0 text-left px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-navy text-cream shadow-soft"
                    : "bg-card text-navy hover:bg-navy/[0.06] border border-border"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Questions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-card rounded-[1.6rem] border border-border p-6 md:p-8 shadow-soft"
          >
            {faqs.map(({ category, questions }) => (
              <div key={category} hidden={category !== activeCategory}>
                <h3 className="sr-only">{category}</h3>
                {questions.map(({ q, a }) => (
                  <FAQItem key={q} q={q} a={a} />
                ))}
              </div>
            ))}

            {/* CTA at bottom */}
            <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Still have questions? We're happy to help.
              </p>
              <div className="flex gap-3">
                <a
                  href="tel:3214980135"
                  className="text-sm font-medium text-navy hover:text-navy-light underline underline-offset-4 transition-colors"
                >
                  Call Us
                </a>
                <span className="text-muted-foreground">·</span>
                <a
                  href="/contact"
                  className="text-sm font-medium text-navy hover:text-navy-light underline underline-offset-4 transition-colors"
                >
                  Contact Form
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
