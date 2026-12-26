import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/data/content";
import { JsonLd, PageIntro } from "@/components/site/chrome";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "Straight answers to common questions about Skoorite: services for businesses and individuals, when we use rules vs AI, industries served, and how projects start.";

export const Route = createFileRoute("/faq")({
  head: () => pageMeta("FAQ — Straight answers from Skoorite", description, "/faq"),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <PageIntro
        kicker="Before the first call"
        title="Straight answers."
        lede="Common questions about what Skoorite builds, who we work with, and what happens after you get in touch."
      />
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <dl className="divide-y divide-line border-y border-line">
          {faqs.map((item) => (
            <div key={item.q} className="grid gap-3 py-7 lg:grid-cols-12">
              <dt className="font-display text-2xl text-ink lg:col-span-5">{item.q}</dt>
              <dd className="leading-7 text-muted lg:col-span-7">{item.a}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-14 flex flex-col items-start gap-5 rounded-3xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-display text-3xl text-ink">Have a question specific to your workflow?</h2>
            <p className="mt-2 max-w-xl text-muted">
              Send us a short description of what you are trying to automate or build. We reply within one working day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className={btnSolid}>
              Scope your project
              <ArrowRight className="size-4" />
            </Link>
            <Link to="/approach" className={btnGhost}>
              Our approach
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
