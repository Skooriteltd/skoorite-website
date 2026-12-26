import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { faqs, whatsappHref } from "@/data/content";
import { JsonLd, PageIntro } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "Straight answers to common questions about Skoorite's automation, AI, custom software services, timelines, and working process.";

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
        actions={
          <>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnSolid}
            >
              Ask us on WhatsApp
              <ArrowRight className="size-4" />
            </a>
            <Link to="/contact" className={btnGhost}>
              Send a project brief
            </Link>
          </>
        }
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

        <section className="mt-16 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">Still have a question?</p>
              <h2 className="display-md mt-3 text-paper">Ask us about your specific workflow.</h2>
              <p className="mt-3 max-w-xl text-paper/80">
                Message us directly on WhatsApp or send a short project brief. We reply within one working day.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={btnLight}
              >
                Discuss your project
                <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" className={btnLine}>
                Send a project brief
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
